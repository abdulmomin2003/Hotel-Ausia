# Police Portal Automation - Selenium Setup Guide

This document explains how to set up and deploy the Selenium automation service for automatic guest submission to the Islamabad Police HotelEye portal.

## Overview

The police portal automation requires a separate service that runs Selenium WebDriver to:

- Navigate to hoteleye.islamabadpolice.gov.pk
- Log in with stored credentials
- Fill the guest entry form with data from Firestore
- Submit the form and capture confirmation/errors
- Update guest status in the database

## Architecture Options

### Option 1: Docker Selenium Grid (Recommended for Development)

**Pros:**

- Easy to set up locally
- Good for development and testing
- Isolated browser environment

**Setup:**

1. **Install Docker** (if not already installed)

2. **Run Selenium Standalone Chrome:**

```bash
docker run -d -p 4444:4444 --name selenium-chrome selenium/standalone-chrome:latest
```

3. **Verify it's running:**

```bash
curl http://localhost:4444/status
```

4. **Update environment variable:**

```env
SELENIUM_SERVICE_URL=http://localhost:4444
```

### Option 2: Dedicated Microservice (Recommended for Production)

Create a separate Node.js/Python service that handles automation.

**Tech Stack:**

- Node.js with Selenium WebDriver
- Express.js for REST API
- Docker for deployment
- Message queue for job processing (optional but recommended)

**Basic Structure:**

```
selenium-service/
├── src/
│   ├── server.js           # Express server
│   ├── automation/
│   │   ├── policePortal.js # Police portal automation logic
│   │   └── browser.js      # WebDriver setup
│   ├── queue/
│   │   └── jobProcessor.js # Job queue handler
│   └── config/
│       └── firebase.js     # Firebase admin SDK
├── Dockerfile
├── package.json
└── README.md
```

**Implementation Example (Node.js):**

```javascript
// src/automation/policePortal.js
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

class PolicePortalAutomation {
  constructor(seleniumUrl) {
    this.seleniumUrl = seleniumUrl;
  }

  async submitGuest(guestData, credentials) {
    const options = new chrome.Options();
    options.addArguments("--headless");
    options.addArguments("--no-sandbox");
    options.addArguments("--disable-dev-shm-usage");

    const driver = await new Builder()
      .forBrowser("chrome")
      .usingServer(this.seleniumUrl)
      .setChromeOptions(options)
      .build();

    try {
      // Navigate to portal
      await driver.get("https://hoteleye.islamabadpolice.gov.pk");

      // Login
      await driver
        .findElement(By.name("username"))
        .sendKeys(credentials.username);
      await driver
        .findElement(By.name("password"))
        .sendKeys(credentials.password);
      await driver.findElement(By.css('button[type="submit"]')).click();

      // Wait for redirect
      await driver.wait(until.urlContains("/dashboard"), 10000);

      // Navigate to guest entry form
      await driver.get(
        "https://hoteleye.islamabadpolice.gov.pk/hotel/addwatchentries"
      );

      // Fill form
      await driver
        .findElement(By.name("data[gue_cnic]"))
        .sendKeys(guestData.cnic);
      await driver
        .findElement(By.name("data[gue_name_guest]"))
        .sendKeys(guestData.name);
      await driver
        .findElement(By.name("data[gue_father_name]"))
        .sendKeys(guestData.fatherName);

      // Select gender
      const genderSelect = await driver.findElement(
        By.name("data[gue_gender]")
      );
      await genderSelect
        .findElement(By.xpath(`//option[text()='${guestData.gender}']`))
        .click();

      // Continue filling other fields...
      await driver
        .findElement(By.name("data[gue_p_address]"))
        .sendKeys(guestData.permanentAddress);

      // Select province
      const provinceSelect = await driver.findElement(
        By.name("data[gue_p_province]")
      );
      await provinceSelect
        .findElement(
          By.xpath(`//option[text()='${guestData.permanentProvince}']`)
        )
        .click();

      // Wait for districts to load
      await driver.sleep(1000);

      // Select district
      const districtSelect = await driver.findElement(
        By.name("data[gue_p_district]")
      );
      await districtSelect
        .findElement(
          By.xpath(`//option[text()='${guestData.permanentDistrict}']`)
        )
        .click();

      // Fill remaining fields...
      if (guestData.cellPhone) {
        await driver
          .findElement(By.name("data[gue_cell_no]"))
          .sendKeys(guestData.cellPhone);
      }

      // Room number
      await driver
        .findElement(By.name("data[gue_room_no]"))
        .sendKeys(guestData.roomNumber);

      // Accompanying guests
      await driver
        .findElement(By.name("data[gue_male]"))
        .sendKeys(guestData.accompanyingGuests.male.toString());
      await driver
        .findElement(By.name("data[gue_female]"))
        .sendKeys(guestData.accompanyingGuests.female.toString());
      await driver
        .findElement(By.name("data[gue_childern]"))
        .sendKeys(guestData.accompanyingGuests.children.toString());

      // Submit form
      await driver.findElement(By.css("button.btn-primary")).click();

      // Wait for success message or error
      await driver.wait(until.elementLocated(By.css(".alert")), 10000);

      const alertElement = await driver.findElement(By.css(".alert"));
      const alertText = await alertElement.getText();

      return {
        success:
          alertText.includes("success") || alertText.includes("submitted"),
        message: alertText,
      };
    } catch (error) {
      console.error("Automation error:", error);
      return {
        success: false,
        error: error.message,
      };
    } finally {
      await driver.quit();
    }
  }
}

module.exports = PolicePortalAutomation;
```

**API Endpoint:**

```javascript
// src/server.js
const express = require("express");
const PolicePortalAutomation = require("./automation/policePortal");

const app = express();
app.use(express.json());

const automation = new PolicePortalAutomation(process.env.SELENIUM_SERVICE_URL);

app.post("/api/submit-guest", async (req, res) => {
  try {
    const { guestData, credentials } = req.body;

    const result = await automation.submitGuest(guestData, credentials);

    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Selenium service running on port ${PORT}`);
});
```

**Dockerfile:**

```dockerfile
FROM node:18

# Install Chrome and ChromeDriver dependencies
RUN apt-get update && apt-get install -y \
    wget \
    gnupg \
    ca-certificates \
    && wget -q -O - https://dl-ssl.google.com/linux/linux_signing_key.pub | apt-key add - \
    && echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google-chrome.list \
    && apt-get update \
    && apt-get install -y google-chrome-stable \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3001

CMD ["node", "src/server.js"]
```

### Option 3: Serverless Functions (AWS Lambda / Vercel Functions)

**Pros:**

- No server management
- Pay per execution
- Auto-scaling

**Cons:**

- Cold start delays
- Execution time limits
- Requires headless browser layer (Playwright/Puppeteer)

**Recommended tool:** Playwright (lighter than Selenium for serverless)

```javascript
// api/submit-guest.js (Vercel Function)
import { chromium } from "playwright-core";
import chromiumMin from "@sparticuz/chromium-min";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const browser = await chromium.launch({
    args: chromiumMin.args,
    executablePath: await chromiumMin.executablePath(),
    headless: true,
  });

  try {
    const page = await browser.newPage();
    // Automation logic here...

    return res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  } finally {
    await browser.close();
  }
}
```

## Deployment

### Development

```bash
cd selenium-service
npm install
npm run dev
```

### Production (Docker)

```bash
docker build -t hotel-ausia-selenium .
docker run -p 3001:3001 -e SELENIUM_SERVICE_URL=http://selenium-grid:4444 hotel-ausia-selenium
```

### Production (Docker Compose)

```yaml
version: "3.8"

services:
  selenium-grid:
    image: selenium/standalone-chrome:latest
    ports:
      - "4444:4444"
    shm_size: 2gb

  automation-service:
    build: ./selenium-service
    ports:
      - "3001:3001"
    environment:
      - SELENIUM_SERVICE_URL=http://selenium-grid:4444
      - FIREBASE_CREDENTIALS=${FIREBASE_CREDENTIALS}
    depends_on:
      - selenium-grid
```

## Integration with Main Application

Update the police portal page to call the automation service:

```typescript
// app/dashboard/police-portal/page.tsx
const handleSubmitGuest = async (guestId: string) => {
  try {
    const response = await fetch("/api/police-submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guestId }),
    });

    const result = await response.json();

    if (result.success) {
      alert("Guest submitted successfully to police portal!");
    } else {
      alert(`Submission failed: ${result.error}`);
    }
  } catch (error) {
    console.error("Submission error:", error);
  }
};
```

## Security Considerations

1. **Credentials Storage:**

   - Store encrypted in Firestore
   - Use environment variables for encryption keys
   - Implement key rotation

2. **API Security:**

   - Add authentication middleware
   - Use Firebase Auth tokens
   - Rate limiting

3. **Network Security:**
   - Run automation service in private network
   - Use VPN for production police portal access
   - Implement IP whitelisting if required

## Monitoring & Logging

1. **Implement logging:**

   - Request/response logs
   - Error tracking (Sentry)
   - Performance metrics

2. **Set up alerts:**
   - Failed submission alerts
   - Service downtime alerts
   - Rate limit alerts

## Testing

```javascript
// __tests__/policePortal.test.js
describe("Police Portal Automation", () => {
  it("should successfully submit guest data", async () => {
    const automation = new PolicePortalAutomation(SELENIUM_URL);
    const result = await automation.submitGuest(mockGuestData, mockCredentials);
    expect(result.success).toBe(true);
  });

  it("should handle invalid credentials", async () => {
    // Test error handling
  });
});
```

## Troubleshooting

### Issue: Selenium Grid not responding

**Solution:** Restart Docker container

```bash
docker restart selenium-chrome
```

### Issue: Form submission times out

**Solution:** Increase timeout values and check network connectivity

### Issue: Element not found errors

**Solution:** Update selectors if police portal UI has changed

## Next Steps

1. Set up development environment with Docker Selenium
2. Implement automation service with proper error handling
3. Add job queue for batch processing (Bull/Redis)
4. Deploy to production with monitoring
5. Set up automated testing
6. Document any portal changes or updates

## Additional Resources

- [Selenium Documentation](https://www.selenium.dev/documentation/)
- [Playwright Documentation](https://playwright.dev/)
- [Docker Selenium](https://github.com/SeleniumHQ/docker-selenium)

