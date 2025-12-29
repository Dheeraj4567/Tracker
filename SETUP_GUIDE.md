# Complete Setup Guide - Gym Tracker

This guide will walk you through setting up the entire Gym Tracker application from scratch.

## Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed ([Download](https://nodejs.org/))
- npm 9+ (comes with Node.js)
- Git installed
- A Supabase account ([Sign up](https://supabase.com))
- A Google Cloud Console account ([Sign up](https://console.cloud.google.com))
- Code editor (VS Code recommended)

## Step 1: Clone the Repository

```bash
git clone <repository-url>
cd tracker124
```

## Step 2: Supabase Setup

### 2.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details
4. Wait for database to be provisioned

### 2.2 Get Your Credentials

1. Go to Settings → API
2. Copy your `Project URL`
3. Copy your `anon/public` key
4. Copy your `service_role` key (keep this secret!)

### 2.3 Set Up Database Schema

1. Go to SQL Editor in Supabase
2. Open `backend/src/config/database.sql`
3. Copy all contents
4. Paste into SQL Editor
5. Click "Run"
6. Verify all tables are created (check Table Editor)

### 2.4 Seed Indian Meals Data

1. Go to Table Editor → `indian_meals_db`
2. Open `backend/src/config/indian-meals-seed.json`
3. For each meal object, click "Insert row" and fill in the data
4. Or use a bulk import tool if available

## Step 3: Google Cloud Console Setup

### 3.1 Create a Project

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project
3. Name it "Gym Tracker" or similar

### 3.2 Enable APIs

1. Go to "APIs & Services" → "Library"
2. Search for "Fitness API"
3. Click "Enable"

### 3.3 Create OAuth Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth 2.0 Client ID"
3. Configure OAuth consent screen if prompted
4. Select "Web application"
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/v1/google-fit/callback`
   - Add your production URL when deploying
6. Save and copy Client ID and Client Secret

### 3.4 For Mobile Apps

Repeat the above but select:
- "iOS" for iOS app
- "Android" for Android app

## Step 4: Backend Setup

### 4.1 Install Dependencies

```bash
cd backend
npm install
```

### 4.2 Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
NODE_ENV=development
PORT=3000

# From Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Generate a secure random string
JWT_SECRET=your-super-secret-jwt-key

# From Google Cloud Console
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:3000/api/v1/google-fit/callback

# Get from USDA (optional)
USDA_API_KEY=your-usda-api-key

CORS_ORIGIN=http://localhost:3001,http://localhost:19006
LOG_LEVEL=info
```

### 4.3 Start the Server

```bash
npm run dev
```

Server should start on http://localhost:3000

Test health check: http://localhost:3000/health

## Step 5: Mobile App Setup

### 5.1 Install Expo CLI

```bash
npm install -g expo-cli
```

### 5.2 Install Dependencies

```bash
cd mobile
npm install
```

### 5.3 Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
# Point to your backend
API_BASE_URL=http://localhost:3000/api/v1

# Use your Google OAuth credentials
GOOGLE_CLIENT_ID=your-web-client-id.apps.googleusercontent.com
GOOGLE_ANDROID_CLIENT_ID=your-android-client-id.apps.googleusercontent.com
GOOGLE_IOS_CLIENT_ID=your-ios-client-id.apps.googleusercontent.com
```

**Important:** For iOS Simulator and Android Emulator, use:
- iOS Simulator: `http://localhost:3000/api/v1`
- Android Emulator: `http://10.0.2.2:3000/api/v1`

### 5.4 Start Expo

```bash
npm start
```

This opens Expo Dev Tools in your browser.

### 5.5 Run on Device/Emulator

**iOS:**
```bash
npm run ios
```
Requires macOS and Xcode installed

**Android:**
```bash
npm run android
```
Requires Android Studio and emulator running

**Web:**
```bash
npm run web
```

**Physical Device:**
1. Install Expo Go app from App Store/Play Store
2. Scan QR code from Expo Dev Tools

## Step 6: Web App Setup

### 6.1 Install Dependencies

```bash
cd web
npm install
```

### 6.2 Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

### 6.3 Start Development Server

```bash
npm run dev
```

Web app should open at http://localhost:3001

## Step 7: Testing the Application

### 7.1 Create a Test Account

1. Open web app or mobile app
2. Click "Sign Up"
3. Fill in details:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
4. Click "Sign Up"

### 7.2 Test Features

**Dashboard:**
- Should show today's summary (all zeros initially)

**Weight Tracking:**
- Log your current weight
- Should appear on dashboard

**Meals:**
- Search for "Chicken Tikka" in Indian meals
- Log a meal
- Check nutrition summary

**Workouts:**
- Log a workout
- Verify calories burned calculation

**Steps:**
- Manually sync steps
- View step analytics

### 7.3 Test Google Fit Integration

1. Go to Profile/Settings
2. Click "Connect Google Fit"
3. Sign in with Google
4. Grant permissions
5. Sync data
6. Verify steps appear

## Step 8: Common Issues & Solutions

### Backend won't start

**Issue:** Port 3000 already in use
**Solution:** 
```bash
# Find and kill process
lsof -i :3000
kill -9 <PID>
# Or change PORT in .env
```

**Issue:** Supabase connection error
**Solution:** Verify your `SUPABASE_URL` and keys are correct

### Mobile app won't connect to backend

**Issue:** Network request failed
**Solution:** 
- iOS Simulator: Use `http://localhost:3000`
- Android Emulator: Use `http://10.0.2.2:3000`
- Physical device: Use your computer's IP address `http://192.168.x.x:3000`

### Database errors

**Issue:** Table doesn't exist
**Solution:** Re-run the database.sql script in Supabase SQL Editor

**Issue:** Permission denied
**Solution:** Check Row Level Security policies are set up correctly

## Step 9: Development Workflow

### Backend Development

```bash
cd backend
npm run dev    # Auto-restart on changes
npm run lint   # Check code style
npm test       # Run tests
```

### Mobile Development

```bash
cd mobile
npm start      # Start Expo
npm run ios    # Test on iOS
npm run android # Test on Android
```

Press `r` in terminal to reload
Press `m` to open menu

### Web Development

```bash
cd web
npm run dev    # Hot reload enabled
npm run build  # Production build
npm run preview # Preview production build
```

## Step 10: Production Deployment

### Backend Deployment (Railway)

1. Create account at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Set root directory to `/backend`
5. Add all environment variables
6. Deploy

### Web Deployment (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. From web directory: `vercel`
3. Follow prompts
4. Add environment variables in Vercel dashboard

### Mobile Deployment

**iOS:**
1. Install EAS CLI: `npm i -g eas-cli`
2. From mobile directory: `eas build --platform ios`
3. Submit to App Store: `eas submit --platform ios`

**Android:**
1. `eas build --platform android`
2. Submit to Play Store: `eas submit --platform android`

## Step 11: Monitoring & Maintenance

### View Logs

**Backend:**
- Check `logs/` directory
- Use Supabase dashboard for database logs

**Mobile:**
- Use Expo dashboard for crash reports
- Check console output

**Web:**
- Use browser DevTools
- Check hosting platform logs

### Database Backups

1. Go to Supabase dashboard
2. Settings → Database → Backups
3. Enable daily backups

## Step 12: Getting Help

- Check documentation in README.md
- Check API_DOCUMENTATION.md
- Open an issue on GitHub
- Email support@gymtracker.com

## Next Steps

- Customize the design/branding
- Add more features
- Integrate additional APIs
- Add analytics/tracking
- Implement push notifications
- Add social features

Congratulations! Your Gym Tracker application is now set up and running! 🎉
