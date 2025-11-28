# Hotel Ausia Management System - Complete Setup Guide

This guide will walk you through setting up the Hotel Ausia Management System from scratch.

## Prerequisites

Before you begin, ensure you have:

- Node.js 18 or higher installed
- Git installed
- A Firebase account
- A Vercel account (for deployment)
- Basic knowledge of React and Next.js

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <your-repository-url>
cd Hotel-Ausia

# Install dependencies
npm install
```

## Step 2: Firebase Setup

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: "hotel-ausia-management"
4. Disable Google Analytics (optional)
5. Click "Create Project"

### 2.2 Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** provider
3. Click "Save"

### 2.3 Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode**
4. Select your region (closest to Pakistan: `asia-south1` Mumbai)
5. Click "Enable"

### 2.4 Deploy Security Rules

1. Copy the rules from `firestore.rules` in the project
2. Go to Firestore Database > **Rules** tab
3. Replace the existing rules with the project rules
4. Click "Publish"

### 2.5 Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click the web icon (`</>`) to add a web app
4. Register app with nickname: "Hotel Ausia Web"
5. Copy the configuration object

## Step 3: Environment Configuration

Create a `.env.local` file in the project root:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Application Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Selenium Service (for police portal automation)
SELENIUM_SERVICE_URL=http://localhost:4444
```

Replace the placeholder values with your actual Firebase configuration.

## Step 4: Create First User

Since this is an employer-only system, you need to manually create the first user:

### Method 1: Firebase Console

1. Go to **Authentication** > **Users**
2. Click "Add user"
3. Enter email and password
4. Click "Add user"

### Method 2: Firebase CLI

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Create user programmatically (optional script)
```

## Step 5: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Test the Application

1. Go to `/login`
2. Enter the credentials you created
3. You should be redirected to `/dashboard`

## Step 6: Configure Hotel Data

### 6.1 Create Hotel Document

In Firestore Console, create the following structure:

```
hotels/
  └── default-hotel-id/
      ├── name: "Hotel Ausia"
      ├── address: "I/8-4 Faizabad, Islamabad, Pakistan"
      ├── rooms: ["101", "102", "201", ..., "505"]
      ├── createdAt: <Timestamp>
      └── updatedAt: <Timestamp>
```

### 6.2 Create User Profile

```
users/
  └── <your-firebase-uid>/
      ├── email: "your@email.com"
      ├── role: "manager"
      ├── hotelId: "default-hotel-id"
      ├── createdAt: <Timestamp>
      └── updatedAt: <Timestamp>
```

## Step 7: Deploy to Vercel

### 7.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 7.2 Login to Vercel

```bash
vercel login
```

### 7.3 Link Project

```bash
vercel link
```

Follow the prompts to create or link to an existing Vercel project.

### 7.4 Add Environment Variables

```bash
# Add Firebase variables to Vercel
vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
vercel env add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
vercel env add NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
vercel env add NEXT_PUBLIC_FIREBASE_APP_ID
```

Or add them via Vercel Dashboard:

1. Go to your project settings
2. Navigate to **Environment Variables**
3. Add each variable for all environments (Production, Preview, Development)

### 7.5 Deploy

```bash
vercel --prod
```

Your application will be deployed and you'll receive a production URL.

## Step 8: Set Up GitHub CI/CD (Optional)

### 8.1 Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 8.2 Add GitHub Secrets

Go to your repository settings > Secrets and variables > Actions

Add the following secrets:

- `VERCEL_TOKEN`: Get from [Vercel Account Settings](https://vercel.com/account/tokens)
- `VERCEL_ORG_ID`: Found in Vercel project settings
- `VERCEL_PROJECT_ID`: Found in Vercel project settings
- All Firebase environment variables

### 8.3 Enable GitHub Actions

The workflow file is already set up in `.github/workflows/deploy.yml`. Push to main branch to trigger automatic deployment.

## Step 9: Police Portal Automation Setup (Advanced)

See [SELENIUM_SETUP.md](./SELENIUM_SETUP.md) for detailed instructions on setting up the police portal automation.

Quick start with Docker:

```bash
docker run -d -p 4444:4444 selenium/standalone-chrome:latest
```

Update your `.env.local`:

```env
SELENIUM_SERVICE_URL=http://localhost:4444
```

## Step 10: Data Migration (If You Have Existing Excel Data)

### 10.1 Prepare Excel Data

Place your existing Excel files in the `Excel Files` folder (already done).

### 10.2 Create Import Script (Future Enhancement)

A data import feature will be added to import historical Excel data into Firestore.

## Verification Checklist

After setup, verify the following:

- [ ] Login page works with your credentials
- [ ] Dashboard displays correctly
- [ ] Can navigate to Room Sales page
- [ ] Can navigate to Financials page
- [ ] Can navigate to Guests page
- [ ] Can add a new guest entry
- [ ] Can navigate to Analytics page
- [ ] Can navigate to Police Portal settings
- [ ] Can navigate to Settings page
- [ ] Can log out successfully

## Common Issues and Solutions

### Issue: "Firebase not configured" error

**Solution:** Ensure all Firebase environment variables are set correctly in `.env.local`

### Issue: Build fails on Vercel

**Solution:** Check that all environment variables are added in Vercel project settings

### Issue: Can't log in

**Solution:**

1. Verify user exists in Firebase Authentication
2. Check Firebase project ID in environment variables
3. Ensure Firestore security rules are deployed

### Issue: Pages are blank after login

**Solution:** Check browser console for errors. Usually means Firebase configuration is incorrect.

### Issue: Data not saving

**Solution:**

1. Check Firestore security rules
2. Verify hotel document exists with correct hotelId
3. Check network tab for API errors

## Performance Optimization

### Enable Firestore Indexes

For better query performance, create indexes:

1. Go to Firestore > Indexes
2. Add composite indexes for:
   - Collection: `hotels/{hotelId}/guests`
     - Fields: `hotelId ASC`, `createdAt DESC`
   - Collection: `hotels/{hotelId}/dailyFinancials/{year}/{month}`
     - Fields: `hotelId ASC`, `date ASC`

### Enable Caching

The application uses Firebase local persistence by default. No additional configuration needed.

## Backup Strategy

### Automated Backups

Set up Firestore automatic backups:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Schedule exports
gcloud firestore export gs://your-backup-bucket
```

### Manual Backups

Use the Firestore export feature in Firebase Console:

1. Go to Firestore Database
2. Click on the three dots menu
3. Select "Export data"

## Monitoring and Analytics

### Firebase Analytics (Optional)

Enable Firebase Analytics for usage tracking:

1. Go to Project Settings > Integrations
2. Enable Google Analytics
3. Link to an Analytics property

### Error Tracking

Consider adding Sentry for error monitoring:

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

## Support and Maintenance

### Regular Updates

```bash
# Check for dependency updates
npm outdated

# Update dependencies
npm update

# Test after updates
npm run build
npm run dev
```

### Security

- Regularly review and update Firestore security rules
- Monitor Firebase Authentication logs
- Keep dependencies updated
- Review access logs in Vercel

## Next Steps

1. **Customize the application:**

   - Update hotel name and address in settings
   - Adjust room numbers if different
   - Customize province/district lists

2. **Set up police portal automation:**

   - Follow [SELENIUM_SETUP.md](./SELENIUM_SETUP.md)
   - Test with dummy data first
   - Configure credentials securely

3. **Train staff:**

   - Create user guides for data entry
   - Document daily workflows
   - Set up support processes

4. **Scale as needed:**
   - Add more users via Firebase Authentication
   - Implement role-based access control
   - Add employee accounts with limited permissions

## Getting Help

- Check the [README.md](../README.md) for feature overview
- Review [SELENIUM_SETUP.md](./SELENIUM_SETUP.md) for automation
- Create an issue on GitHub for bugs
- Contact the development team for support

---

**Congratulations!** Your Hotel Ausia Management System is now set up and ready to use. 🎉

