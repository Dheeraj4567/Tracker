# Gym Tracker - Comprehensive Fitness Application

A full-stack gym tracking application with cross-platform support for iOS, Android, and Web. Track your weight, meals, workouts, and daily steps with beautiful analytics and insights.

## 🚀 Features

- **Weight Tracking** - Log weight with trend analysis and goal tracking
- **Indian Meal Protein Tracking** - 50+ Indian meals database with nutrition info
- **Step Tracking** - Google Fit OAuth integration with daily goals
- **Calorie Burn Calculation** - BMR calculation and exercise tracking
- **Analytics Dashboard** - Daily, weekly, and monthly statistics
- **Cross-Platform** - iOS, Android, and Web support
- **Modern UI** - Claude-inspired design system

## 📁 Project Structure

```
tracker124/
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── config/         # Supabase, DB config, logger
│   │   ├── routes/         # API endpoints
│   │   ├── controllers/    # Business logic
│   │   ├── middleware/     # Auth, validation, error handling
│   │   ├── models/         # Database schemas
│   │   ├── services/       # Core services (calorie calculation)
│   │   └── utils/          # Utility functions
│   ├── .env.example
│   └── package.json
├── mobile/                  # React Native (Expo)
│   ├── src/
│   │   ├── screens/        # UI screens
│   │   ├── components/     # Reusable components
│   │   ├── navigation/     # Navigation setup
│   │   ├── services/       # API calls
│   │   ├── store/          # Zustand state management
│   │   ├── theme/          # Design system
│   │   └── utils/          # Helper functions
│   ├── app.json
│   └── package.json
├── web/                     # React web app (Vite)
│   ├── src/
│   │   ├── pages/          # Route pages
│   │   ├── components/     # UI components
│   │   ├── services/       # API integration
│   │   ├── styles/         # Tailwind CSS
│   │   ├── store/          # Zustand state
│   │   └── utils/          # Utilities
│   └── package.json
└── README.md
```

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** PostgreSQL + Supabase
- **Authentication:** JWT + bcrypt
- **APIs:** Google Fit API, USDA FoodData Central

### Mobile (iOS & Android)
- **Framework:** React Native 0.73
- **Platform:** Expo 50
- **Navigation:** React Navigation 6
- **State:** Zustand
- **Charts:** React Native Chart Kit

### Web
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State:** Zustand
- **Charts:** Recharts

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm 9+
- PostgreSQL (or Supabase account)
- Google Cloud Console account (for Google Fit API)
- Expo CLI (for mobile development)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

**Environment Variables:**
```
NODE_ENV=development
PORT=3000
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
JWT_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Database Setup

1. Create a Supabase project at https://supabase.com
2. Run the SQL schema in `backend/src/config/database.sql`
3. Seed Indian meals data from `backend/src/config/indian-meals-seed.json`

**To seed Indian meals:**
```bash
# Run in Supabase SQL Editor or psql
# Copy contents of indian-meals-seed.json and insert into indian_meals_db table
```

### Mobile Setup

```bash
cd mobile
npm install
cp .env.example .env
# Edit .env with API URL
npm start
```

**Run on devices:**
```bash
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web browser
```

### Web Setup

```bash
cd web
npm install
cp .env.example .env
# Edit .env with API URL
npm run dev
```

Access at http://localhost:3001

## 🗄 Database Schema

### Tables
- `users` - User accounts
- `weight_logs` - Weight tracking data
- `meals` - Meal logs with nutrition
- `workout_sessions` - Exercise logs
- `daily_stats` - Aggregated daily data
- `indian_meals_db` - Indian meals database (50+ meals)
- `user_goals` - User fitness goals
- `google_fit_tokens` - OAuth tokens

## 🔐 Authentication

JWT-based authentication with:
- Signup with email/password
- Login with JWT token
- Token refresh mechanism
- Protected routes on all platforms

## 📱 API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Create account
- `POST /api/v1/auth/login` - Login
- `GET /api/v1/auth/me` - Get current user

### Weight Tracking
- `POST /api/v1/weight` - Log weight
- `GET /api/v1/weight` - Get weight logs
- `GET /api/v1/weight/analytics` - Weight analytics

### Meal Tracking
- `POST /api/v1/meals` - Log meal
- `GET /api/v1/meals` - Get meals
- `GET /api/v1/meals/nutrition-summary` - Daily nutrition
- `GET /api/v1/meals/indian-meals` - Search Indian meals

### Workout Tracking
- `POST /api/v1/workouts` - Log workout
- `GET /api/v1/workouts` - Get workouts
- `POST /api/v1/workouts/calculate-calories` - Calculate burn

### Step Tracking
- `GET /api/v1/steps` - Get step data
- `POST /api/v1/steps/sync` - Sync steps
- `GET /api/v1/steps/analytics` - Step analytics

### Analytics
- `GET /api/v1/analytics/dashboard` - Dashboard data
- `GET /api/v1/analytics/weekly` - Weekly stats
- `GET /api/v1/analytics/monthly` - Monthly stats

### Google Fit
- `GET /api/v1/google-fit/auth` - Get auth URL
- `POST /api/v1/google-fit/sync` - Sync data

## 🎨 Design System

### Colors
- **Primary:** #3B82F6 (Blue)
- **Secondary:** #8B5CF6 (Purple)
- **Success:** #10B981 (Green)
- **Warning:** #F59E0B (Amber)
- **Error:** #EF4444 (Red)

### Typography
- **Font:** System font stack
- **Sizes:** 12px - 36px
- **Weights:** 400, 500, 600, 700

### Spacing
- Base unit: 8px
- Scale: xs(4), sm(8), md(16), lg(24), xl(32)

## 🔄 State Management

Using Zustand for lightweight, scalable state:
- Authentication state
- User preferences
- Cached API data
- UI state

## 📊 Analytics Features

- Daily summary dashboard
- Weekly trend charts
- Monthly progress reports
- Weight change tracking
- Protein/calorie goal tracking
- Step count analytics

## 🌐 Google Fit Integration

1. Create project in Google Cloud Console
2. Enable Fitness API
3. Create OAuth 2.0 credentials
4. Configure redirect URIs
5. Add credentials to `.env`

**OAuth Scopes:**
- `fitness.activity.read`

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev     # Start with nodemon
npm test        # Run tests
npm run lint    # Lint code
```

### Mobile Development
```bash
cd mobile
npm start       # Start Expo
npm run ios     # Run iOS
npm run android # Run Android
```

### Web Development
```bash
cd web
npm run dev     # Start Vite dev server
npm run build   # Production build
npm run preview # Preview production build
```

## 🧪 Testing

```bash
# Backend
cd backend && npm test

# Mobile
cd mobile && npm test

# Web
cd web && npm test
```

## 📦 Deployment

### Backend
- Deploy to Railway, Render, or Heroku
- Set environment variables
- Connect to Supabase database

### Mobile
- Build with EAS Build (Expo)
- Submit to App Store / Play Store

### Web
- Build: `npm run build`
- Deploy to Vercel, Netlify, or Cloudflare Pages

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Supabase for database and authentication
- Google Fit API for step tracking
- USDA FoodData Central for nutrition data
- Claude for design inspiration

## 📧 Support

For support, email support@gymtracker.com or open an issue.

## 🗺 Roadmap

- [ ] Meal photo recognition
- [ ] Workout video tutorials
- [ ] Social features and challenges
- [ ] Apple Health integration
- [ ] Wearable device sync
- [ ] AI-powered meal suggestions
- [ ] Progress photos with AI analysis
- [ ] Nutrition recommendations
- [ ] Custom workout plans
- [ ] Meal planning feature

## 📱 Screenshots

(Add screenshots of mobile and web app here)

---

**Built with ❤️ for fitness enthusiasts**
