# Tracker

Tracker is a cross-platform fitness application with a Node.js and Supabase API, a React web console, and an Expo mobile client. The web application covers authentication, weight logging, meal tracking, workout sessions, analytics, and account settings.

## Features

- JWT authentication with signup, login, session verification, and logout.
- Weight ledger with validation, trend comparison, deletion, and CSV-ready history.
- Meal logging with manual macros, Indian food lookup, nutrition totals, and deletion.
- Workout logging with duration and intensity validation, calorie estimates, and session history.
- Weekly and monthly analytics with goal progress and body-composition trends.
- Responsive dark control-room interface with keyboard-visible focus states, 44-pixel minimum controls, reduced-motion support, and mobile navigation.
- Explicit loading, empty, retry, and API-error states across protected pages.

## Architecture

```text
backend/   Node.js, Express, Supabase, JWT, bcrypt, Express Validator
web/       React 18, Vite, React Router, Zustand, Tailwind CSS, Vitest
mobile/    Expo, React Native, React Navigation, Zustand
```

## Local Development

### API

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Configure `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `JWT_SECRET`, and optional Google Fit credentials in `.env`. Apply `src/config/database.sql` in Supabase and seed `src/config/indian-meals-seed.json`.

### Web

```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```

Set `VITE_API_BASE_URL` to the API origin, for example `http://localhost:3000/api/v1`.

## Commands

From `web/`:

```bash
npm run test -- --run
npm run build
npm run lint
```

From `backend/`:

```bash
npm test
npm run lint
npm start
```

From `mobile/`:

```bash
npm install
npm run lint
npm test
npm start
```

## API Overview

- `POST /api/v1/auth/signup`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `GET|POST /api/v1/weight`
- `DELETE /api/v1/weight/:id`
- `GET|POST /api/v1/meals`
- `GET /api/v1/meals/nutrition-summary`
- `GET /api/v1/meals/indian-meals`
- `DELETE /api/v1/meals/:id`
- `GET|POST /api/v1/workouts`
- `POST /api/v1/workouts/calculate-calories`
- `DELETE /api/v1/workouts/:id`
- `GET /api/v1/analytics/dashboard`
- `GET /api/v1/analytics/weekly`
- `GET /api/v1/analytics/monthly`
- `GET /api/v1/analytics/progress`
- `GET|POST /api/v1/steps`
- `GET /api/v1/google-fit/auth`
- `POST /api/v1/google-fit/sync`

## Design Language

The web console uses a charcoal base, bone text, voltage lime, and flare orange. Archivo Black provides display headings, Sora supports interface text, and IBM Plex Mono labels metadata. The layout combines layered gradients, a fixed grid, angular primary actions, and staggered row reveals.

The mobile client now provides working weight, meal, workout, analytics, profile, login, and signup screens with bounded validation, loading/error states, accessible 48-point controls, keyboard-aware forms, session recovery, and automatic sign-out after unauthorized API responses.

## Deployment

Deploy `backend/` to any Node host and set all required environment variables. Build `web/` with `npm run build` and deploy the generated `dist/` directory to Vercel or another static host; configure the production API origin in `VITE_API_BASE_URL` and add the deployed web origin to the API CORS allowlist. Build the Expo client locally or through EAS with `API_BASE_URL` set to the production API origin.
