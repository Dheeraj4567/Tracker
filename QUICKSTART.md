# Quick Start Guide - Gym Tracker

Get up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- Supabase account (free tier works)

## Quick Setup

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Mobile
cd ../mobile
npm install

# Web
cd ../web
npm install
```

### 2. Set Up Supabase

1. Create project at [supabase.com](https://supabase.com)
2. Go to SQL Editor
3. Copy & paste contents of `backend/src/config/database.sql`
4. Click "Run"

### 3. Configure Environment

**Backend:**
```bash
cd backend
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```env
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-anon-key
JWT_SECRET=any-random-string-here
```

**Mobile:**
```bash
cd mobile
cp .env.example .env
```

Edit `.env`:
```env
API_BASE_URL=http://localhost:3000/api/v1
```

**Web:**
```bash
cd web
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

### 4. Start Everything

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Mobile:**
```bash
cd mobile
npm start
```
Then press `w` for web, `i` for iOS, or `a` for Android

**Terminal 3 - Web:**
```bash
cd web
npm run dev
```

## Test It Out

1. Open http://localhost:3001 in browser
2. Click "Sign Up"
3. Create account: test@example.com / password123
4. Start tracking your fitness!

## Next Steps

- Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup
- Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- See [README.md](README.md) for full documentation

## Troubleshooting

**Backend won't start:**
- Check Supabase credentials in `.env`
- Ensure port 3000 is available

**Mobile can't connect:**
- For Android emulator, use `http://10.0.2.2:3000/api/v1`
- For physical device, use your computer's IP

**Database errors:**
- Re-run the database.sql script
- Check Supabase dashboard for errors

## Support

- GitHub Issues: Report bugs
- Email: support@gymtracker.com

Happy tracking! 🏋️‍♂️
