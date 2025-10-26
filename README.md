# Hotel Ausia Management System

A comprehensive hotel management system built with Next.js, React, Tailwind CSS, and Firebase. This system automates daily operations including room sales tracking, financial management, guest entries, and automated submissions to the Islamabad Police HotelEye portal.

## Features

### 🏨 Core Functionality

- **Daily Room Sales Entry**: Excel-like grid interface for tracking daily room revenue across all 44 rooms
- **Financial Management**: Daily sales and expenses tracking with automatic balance calculations
- **Guest Management**: Comprehensive guest entry forms matching police portal requirements
- **Analytics Dashboard**: Monthly comparison views, revenue trends, and financial reports
- **Police Portal Integration**: Automated guest information submission to HotelEye portal (requires Selenium service)

### 🔐 Security

- Firebase Authentication for secure access
- Role-based permissions (manager/employee)
- Encrypted storage for police portal credentials
- Firestore security rules for data protection

### 📊 Data Management

- Real-time data synchronization with Firebase Firestore
- Excel export/import capabilities
- Historical data tracking
- Monthly aggregations and comparisons

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 19, Tailwind CSS 4
- **Backend**: Firebase (Authentication, Firestore)
- **Deployment**: Vercel with CI/CD via GitHub Actions
- **Automation**: Selenium WebDriver (for police portal integration)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project created
- Vercel account (for deployment)
- Git and GitHub account

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd Hotel-Ausia
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Firebase**

   - Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   - Enable Authentication (Email/Password provider)
   - Create a Firestore database
   - Copy your Firebase configuration

4. **Configure environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

5. **Deploy Firestore security rules**

   ```bash
   firebase deploy --only firestore:rules
   ```

6. **Create your first user**

   Use Firebase Console to create a user account with email/password authentication.

7. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
Hotel-Ausia/
├── app/                      # Next.js App Router pages
│   ├── dashboard/           # Protected dashboard pages
│   │   ├── room-sales/     # Daily room sales grid
│   │   ├── financials/     # Sales & expenses
│   │   ├── guests/         # Guest entries
│   │   ├── analytics/      # Analytics dashboard
│   │   ├── police-portal/  # Police portal integration
│   │   └── settings/       # Settings page
│   ├── login/              # Login page
│   ├── layout.tsx          # Root layout with AuthProvider
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles
├── components/             # Reusable React components
│   ├── DashboardLayout.tsx # Dashboard wrapper
│   └── GuestForm.tsx       # Guest entry form
├── lib/                    # Utilities and configurations
│   ├── firebase/           # Firebase setup
│   ├── contexts/           # React contexts (Auth)
│   ├── types/              # TypeScript types
│   └── constants/          # App constants
├── firestore.rules         # Firestore security rules
├── .github/workflows/      # CI/CD pipelines
└── package.json            # Dependencies
```

## Deployment

### Vercel Deployment

1. **Connect to Vercel**

   ```bash
   npm install -g vercel
   vercel login
   vercel link
   ```

2. **Set environment variables in Vercel**

   - Go to your Vercel project settings
   - Add all Firebase environment variables

3. **Deploy**
   ```bash
   vercel --prod
   ```

### GitHub Actions CI/CD

The repository includes a GitHub Actions workflow that automatically:

- Runs linting and builds on pull requests
- Deploys to Vercel on pushes to main branch

**Required GitHub Secrets:**

- `VERCEL_TOKEN`: Your Vercel authentication token
- `VERCEL_ORG_ID`: Your Vercel organization ID
- `VERCEL_PROJECT_ID`: Your Vercel project ID
- All Firebase configuration variables

## Police Portal Automation

The police portal automation requires a separate Selenium service. Options:

1. **Docker Selenium Grid** (Recommended)

   ```bash
   docker run -d -p 4444:4444 selenium/standalone-chrome
   ```

2. **Custom Selenium Service**

   - Create a separate microservice with Selenium WebDriver
   - Expose REST API for automation tasks
   - Deploy to cloud (Heroku, AWS, etc.)

3. **Serverless Functions**
   - Use Playwright or Puppeteer in serverless functions
   - Deploy to Vercel Functions or AWS Lambda

## Data Models

### Guest Entry

- CNIC, Name, Father Name, Gender, Phone
- Permanent & Temporary Address (Province, District)
- Check-in/out dates and times
- Room number
- Accompanying guests count
- Purpose of visit
- Local reference information

### Room Sales

- 44 rooms (101-511) tracked daily
- Monthly totals and averages
- Year-over-year comparisons

### Financial Data

- Daily sales and expenses
- Automatic balance calculation
- Monthly aggregations

## Room Configuration

Hotel Ausia has 44 rooms across 5 floors:

- Floor 1: 101-102 (2 rooms)
- Floor 2: 201-211 (11 rooms)
- Floor 3: 301-311 (11 rooms)
- Floor 4: 401-411 (11 rooms)
- Floor 5: 501-505 (5 rooms)

## Future Enhancements

- [ ] Mobile app version
- [ ] Guest-facing booking portal
- [ ] SMS notifications
- [ ] Multi-hotel management
- [ ] Advanced analytics with AI insights
- [ ] Automated report generation
- [ ] Integration with payment gateways
- [ ] Staff management module

## Support

For issues and questions, please create an issue in the GitHub repository.

## License

Private project - All rights reserved

---

Built with ❤️ for Hotel Ausia
