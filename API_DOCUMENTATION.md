# API Documentation - Gym Tracker

Base URL: `http://localhost:3000/api/v1`

## Authentication

All authenticated endpoints require the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

### POST /auth/signup
Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "phone": "1234567890" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt_token"
  }
}
```

### POST /auth/login
Login to existing account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "jwt_token"
  }
}
```

### GET /auth/me
Get current user information. *Requires authentication*

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "phone": "1234567890",
      "preferences": {},
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

## Weight Tracking

### POST /weight
Log a weight entry. *Requires authentication*

**Request Body:**
```json
{
  "weight": 75.5,
  "date": "2024-01-01", // optional, defaults to today
  "notes": "Morning weight" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "Weight logged successfully",
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "weight": 75.5,
    "date": "2024-01-01",
    "notes": "Morning weight",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### GET /weight
Get weight logs. *Requires authentication*

**Query Parameters:**
- `startDate` (optional): Filter from this date
- `endDate` (optional): Filter to this date
- `limit` (optional): Number of records (default: 30)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "weight": 75.5,
      "date": "2024-01-01",
      "notes": "Morning weight",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### GET /weight/analytics
Get weight analytics. *Requires authentication*

**Response:**
```json
{
  "success": true,
  "data": {
    "currentWeight": 75.5,
    "startWeight": 80.0,
    "weightChange": -4.5,
    "averageWeight": "77.25",
    "targetWeight": 70.0,
    "weeklyGoal": -0.5,
    "logs": [...]
  }
}
```

## Meal Tracking

### POST /meals
Log a meal. *Requires authentication*

**Request Body:**
```json
{
  "meal_name": "Chicken Tikka",
  "protein_g": 26.8,
  "calories": 160,
  "carbs_g": 3.2, // optional
  "fat_g": 5.6, // optional
  "meal_type": "lunch", // breakfast, lunch, dinner, snack
  "date": "2024-01-01", // optional
  "indian_meal_flag": true, // optional
  "notes": "Homemade" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "Meal logged successfully",
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "meal_name": "Chicken Tikka",
    "protein_g": 26.8,
    "calories": 160,
    "meal_type": "lunch",
    "date": "2024-01-01",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### GET /meals
Get meal logs. *Requires authentication*

**Query Parameters:**
- `startDate` (optional)
- `endDate` (optional)
- `meal_type` (optional): breakfast, lunch, dinner, snack
- `limit` (optional): default 50

**Response:**
```json
{
  "success": true,
  "data": [...]
}
```

### GET /meals/nutrition-summary
Get daily nutrition summary. *Requires authentication*

**Query Parameters:**
- `date` (optional): defaults to today

**Response:**
```json
{
  "success": true,
  "data": {
    "totalProtein": 85.5,
    "totalCalories": 1850,
    "totalCarbs": 180.5,
    "totalFat": 65.2,
    "mealCount": 4,
    "proteinTarget": 150,
    "calorieTarget": 2000,
    "proteinProgress": "57.0",
    "calorieProgress": "92.5"
  }
}
```

### GET /meals/indian-meals
Search Indian meals database.

**Query Parameters:**
- `search` (optional): Search by meal name
- `cuisine` (optional): Filter by cuisine
- `region` (optional): Filter by region
- `is_vegetarian` (optional): true/false
- `limit` (optional): default 50

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "meal_name": "Chicken Tikka (100g)",
      "protein_g": 26.8,
      "calories": 160,
      "carbs_g": 3.2,
      "fat_g": 5.6,
      "cuisine": "North Indian",
      "region": "Punjab",
      "serving_size": "100g",
      "is_vegetarian": false
    }
  ]
}
```

## Workout Tracking

### POST /workouts
Log a workout. *Requires authentication*

**Request Body:**
```json
{
  "exercise_type": "Running",
  "duration": 30, // minutes
  "intensity": "moderate", // low, moderate, high, extreme
  "date": "2024-01-01", // optional
  "notes": "Morning run" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "Workout logged successfully",
  "data": {
    "id": "uuid",
    "exercise_type": "Running",
    "duration": 30,
    "calories_burned": 240,
    "intensity": "moderate",
    "date": "2024-01-01",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### POST /workouts/calculate-calories
Calculate calories burned for an exercise.

**Request Body:**
```json
{
  "exercise_type": "Running",
  "duration": 30,
  "weight": 70, // kg
  "intensity": "moderate"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "exercise_type": "Running",
    "duration": 30,
    "weight": 70,
    "intensity": "moderate",
    "calories_burned": 240
  }
}
```

## Step Tracking

### GET /steps
Get step data. *Requires authentication*

**Query Parameters:**
- `startDate` (optional)
- `endDate` (optional)
- `limit` (optional): default 30

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "2024-01-01",
      "total_steps": 8500
    }
  ]
}
```

### POST /steps/sync
Manually sync step data. *Requires authentication*

**Request Body:**
```json
{
  "steps": 8500,
  "date": "2024-01-01" // optional
}
```

### GET /steps/analytics
Get step analytics. *Requires authentication*

**Response:**
```json
{
  "success": true,
  "data": {
    "todaySteps": 8500,
    "averageSteps": 7800,
    "totalSteps": 234000,
    "stepsTarget": 10000,
    "progress": "85.0",
    "last30Days": [...]
  }
}
```

## Analytics

### GET /analytics/dashboard
Get dashboard summary. *Requires authentication*

**Response:**
```json
{
  "success": true,
  "data": {
    "today": {
      "steps": 8500,
      "protein": 85.5,
      "calories": 1850,
      "caloriesBurned": 450,
      "workoutTime": 60,
      "weight": 75.5
    },
    "goals": {
      "stepsTarget": 10000,
      "proteinTarget": 150,
      "calorieTarget": 2000,
      "targetWeight": 70
    },
    "progress": {
      "steps": "85.0",
      "protein": "57.0",
      "calories": "92.5"
    }
  }
}
```

### GET /analytics/weekly
Get weekly analytics. *Requires authentication*

### GET /analytics/monthly
Get monthly analytics. *Requires authentication*

### GET /analytics/progress
Get progress analytics. *Requires authentication*

## Google Fit Integration

### GET /google-fit/auth
Get Google OAuth URL. *Requires authentication*

**Response:**
```json
{
  "success": true,
  "data": {
    "authUrl": "https://accounts.google.com/o/oauth2/v2/auth?..."
  }
}
```

### POST /google-fit/sync
Sync data from Google Fit. *Requires authentication*

**Response:**
```json
{
  "success": true,
  "message": "Steps synced successfully",
  "data": {
    "steps": 8500
  }
}
```

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error message"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error
