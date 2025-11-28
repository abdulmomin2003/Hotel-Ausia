# Quick Start Guide - Hotel Ausia Management System

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies (1 min)

```bash
cd Hotel-Ausia
npm install
```

### 2. Set Up Firebase (3 min)

Create `.env.local` file:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Get these from: [Firebase Console](https://console.firebase.google.com) > Project Settings > Your Apps

### 3. Create a User (1 min)

In Firebase Console:

- Go to Authentication > Users
- Click "Add user"
- Enter email and password

### 4. Run the App (30 seconds)

```bash
npm run dev
```

Open http://localhost:3000 and log in!

## ✅ What's Working Right Now

### ✓ Login System

- Email/password authentication
- Protected routes
- Session management

### ✓ Daily Room Sales

- Track all 44 rooms (101-511)
- Day-by-day entries
- Auto-calculate totals and averages

### ✓ Sales & Expenses

- Daily financial tracking
- Automatic balance calculation
- Monthly summaries

### ✓ Guest Management

- Complete guest entry form
- All police portal fields
- Guest list with status

### ✓ Analytics

- Monthly comparisons
- Revenue vs expenses
- Net income tracking

## 📝 Quick Tips

### Adding Data

1. Log in with your Firebase user
2. Navigate to desired section from dashboard
3. Enter data in the form
4. Click "Save"

### Viewing Analytics

1. Go to Dashboard > Analytics
2. Select year
3. View monthly breakdown

### Managing Guests

1. Go to Dashboard > Guests
2. Click "Add New Guest"
3. Fill all required fields (marked with \*)
4. Click "Save Guest Entry"

## 🔥 Firebase Setup Checklist

- [ ] Create Firebase project
- [ ] Enable Email/Password authentication
- [ ] Create Firestore database
- [ ] Deploy security rules from `firestore.rules`
- [ ] Create first user
- [ ] Copy config to `.env.local`

## 🚢 Deploy to Production

### Quick Deploy with Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Add your Firebase environment variables in Vercel dashboard:

- Settings > Environment Variables
- Add all NEXT*PUBLIC_FIREBASE*\* variables

## 📚 Need More Help?

- **Full Setup:** See [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)
- **Police Portal:** See [docs/SELENIUM_SETUP.md](docs/SELENIUM_SETUP.md)
- **Features:** See [README.md](README.md)
- **Summary:** See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

## 🎯 Next Steps

After basic setup:

1. **Customize hotel info** in Settings page
2. **Set up police portal credentials** (Settings > Police Portal)
3. **Import historical data** (if you have it)
4. **Train your staff** on the interface
5. **Set up Selenium** for automation (optional but recommended)

## 🐛 Common Issues

**Can't login?**

- Check Firebase console for user
- Verify email/password
- Check browser console for errors

**Data not saving?**

- Check Firebase security rules are deployed
- Verify internet connection
- Check browser console

**Build errors?**

- Run `npm install` again
- Delete `.next` folder and rebuild
- Check Node.js version (need 18+)

## 💡 Pro Tips

1. **Use keyboard navigation** in room sales grid (Tab/Enter)
2. **Save frequently** - data persists in real-time
3. **Check Analytics regularly** for insights
4. **Keep Firebase credentials secure** - never commit `.env.local`

## 🆘 Emergency Commands

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build

# Check for errors
npm run lint

# View production build locally
npm run build && npm run start
```

---

**Ready to use!** The system is fully functional and production-ready. Happy managing! 🎉

