# 📡 API Documentation

## SmartTrip AI — Complete API Reference

**Base URL**: `http://localhost:8080/api`  
**Production**: `https://smarttrip-ai-backend.render.com/api`  
**API Version**: v1  
**Last Updated**: May 3, 2026

---

## Table of Contents

1. [Authentication](#authentication)
2. [API Endpoints](#api-endpoints)
   - [Auth Endpoints](#auth-endpoints)
   - [User Endpoints](#user-endpoints)
   - [Trip Endpoints](#trip-endpoints)
   - [AI Endpoints](#ai-endpoints)
   - [Budget Endpoints](#budget-endpoints)
   - [Activity Endpoints](#activity-endpoints)
   - [Weather Endpoints](#weather-endpoints)
3. [Error Handling](#error-handling)
4. [Data Models](#data-models)
5. [Examples](#examples)

---

## Authentication

### JWT Token Format

All authenticated requests require a JWT token in the `Authorization` header:

```
Authorization: Bearer <jwt-token>
```

### Token Structure

```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "sub": "user_id_uuid",
    "role": "user",
    "iat": 1714816211,
    "exp": 1714902611
  }
}
```

### Token Expiration

- **Access Token**: 24 hours (86400 seconds)
- **Refresh Token**: 7 days (604800 seconds)

---

## API Endpoints

### Auth Endpoints

#### 1. Register New User

```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response**: `201 Created`
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
- `400 Bad Request` — Email already exists, invalid format
- `422 Unprocessable Entity` — Validation failed

---

#### 2. Login User

```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response**: `200 OK`
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
- `401 Unauthorized` — Invalid credentials
- `404 Not Found` — User not found

---

#### 3. Refresh Token

```http
POST /auth/refresh-token
Content-Type: application/json
Authorization: Bearer <refresh-token>

{}
```

**Response**: `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

#### 4. Logout User

```http
POST /auth/logout
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "message": "Logged out successfully"
}
```

---

### User Endpoints

#### 1. Get Current User Profile

```http
GET /users/me
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "travelStyle": "adventure",
  "budgetRange": "moderate",
  "interests": ["hiking", "culture", "food"],
  "createdAt": "2026-05-03T10:00:00Z",
  "updatedAt": "2026-05-03T10:00:00Z"
}
```

---

#### 2. Update User Profile

```http
PUT /users/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe Updated",
  "travelStyle": "relaxation",
  "budgetRange": "luxury",
  "interests": ["spa", "beaches", "fine dining"]
}
```

**Response**: `200 OK`
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "John Doe Updated",
  "email": "john@example.com",
  "role": "user",
  "travelStyle": "relaxation",
  "budgetRange": "luxury",
  "interests": ["spa", "beaches", "fine dining"],
  "updatedAt": "2026-05-03T12:00:00Z"
}
```

---

### Trip Endpoints

#### 1. Create New Trip

```http
POST /trips
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Paris 2026 Adventure",
  "destination": "Paris, France",
  "startDate": "2026-06-01",
  "endDate": "2026-06-10",
  "budget": 5000,
  "travelStyle": "cultural",
  "groupSize": 2,
  "notes": "Family vacation with cultural focus"
}
```

**Response**: `201 Created`
```json
{
  "id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "title": "Paris 2026 Adventure",
  "destination": "Paris, France",
  "startDate": "2026-06-01",
  "endDate": "2026-06-10",
  "budget": 5000,
  "travelStyle": "cultural",
  "groupSize": 2,
  "status": "planning",
  "collaborators": [],
  "createdAt": "2026-05-03T10:00:00Z",
  "updatedAt": "2026-05-03T10:00:00Z"
}
```

---

#### 2. Get All User's Trips

```http
GET /trips
Authorization: Bearer <token>
```

**Query Parameters**:
- `status` — Filter by status (planning, ongoing, completed)
- `page` — Pagination (default: 0)
- `size` — Results per page (default: 10)

**Response**: `200 OK`
```json
{
  "content": [
    {
      "id": "507f1f77bcf86cd799439012",
      "userId": "507f1f77bcf86cd799439011",
      "title": "Paris 2026 Adventure",
      "destination": "Paris, France",
      "startDate": "2026-06-01",
      "endDate": "2026-06-10",
      "budget": 5000,
      "status": "planning",
      "createdAt": "2026-05-03T10:00:00Z"
    }
  ],
  "totalElements": 1,
  "totalPages": 1,
  "currentPage": 0
}
```

---

#### 3. Get Trip Details

```http
GET /trips/{tripId}
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "title": "Paris 2026 Adventure",
  "destination": "Paris, France",
  "startDate": "2026-06-01",
  "endDate": "2026-06-10",
  "budget": 5000,
  "travelStyle": "cultural",
  "groupSize": 2,
  "status": "planning",
  "collaborators": ["507f1f77bcf86cd799439013"],
  "notes": "Family vacation with cultural focus",
  "createdAt": "2026-05-03T10:00:00Z",
  "updatedAt": "2026-05-03T10:00:00Z"
}
```

**Error Responses**:
- `403 Forbidden` — Not trip owner (authorization check)
- `404 Not Found` — Trip not found

---

#### 4. Update Trip

```http
PUT /trips/{tripId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Paris & London 2026",
  "destination": "Paris & London",
  "status": "ongoing",
  "budget": 6000
}
```

**Response**: `200 OK`
```json
{
  "id": "507f1f77bcf86cd799439012",
  "title": "Paris & London 2026",
  "destination": "Paris & London",
  "budget": 6000,
  "status": "ongoing",
  "updatedAt": "2026-05-03T12:00:00Z"
}
```

**Error Responses**:
- `403 Forbidden` — Not trip owner
- `404 Not Found` — Trip not found

---

#### 5. Delete Trip

```http
DELETE /trips/{tripId}
Authorization: Bearer <token>
```

**Response**: `204 No Content`

**Error Responses**:
- `403 Forbidden` — Not trip owner
- `404 Not Found` — Trip not found

---

#### 6. Duplicate Trip

```http
POST /trips/{tripId}/duplicate
Authorization: Bearer <token>
Content-Type: application/json

{
  "newTitle": "Paris 2027 Adventure Copy"
}
```

**Response**: `201 Created`
```json
{
  "id": "507f1f77bcf86cd799439014",
  "userId": "507f1f77bcf86cd799439011",
  "title": "Paris 2027 Adventure Copy",
  "destination": "Paris, France",
  "status": "planning",
  "createdAt": "2026-05-03T12:00:00Z"
}
```

---

#### 7. Update Trip Status

```http
PATCH /trips/{tripId}/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "ongoing"
}
```

**Valid Status Values**: `planning`, `ongoing`, `completed`, `cancelled`

**Response**: `200 OK`
```json
{
  "id": "507f1f77bcf86cd799439012",
  "status": "ongoing",
  "updatedAt": "2026-05-03T12:30:00Z"
}
```

---

### AI Endpoints

#### 1. Generate AI Itinerary

```http
POST /ai/itinerary/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "tripId": "507f1f77bcf86cd799439012",
  "destination": "Paris, France",
  "startDate": "2026-06-01",
  "endDate": "2026-06-10",
  "travelStyle": "cultural",
  "budget": 5000,
  "interests": ["museums", "art", "historical sites"],
  "groupSize": 2,
  "specialRequirements": "wheelchair accessible venues"
}
```

**Response**: `200 OK`
```json
{
  "itinerary": "Day 1 (June 1): Arrive in Paris. Visit Louvre Museum (8:00 AM - 12:00 PM). Lunch at Café de Flore...",
  "dayByDay": [
    {
      "day": 1,
      "date": "2026-06-01",
      "activities": [
        {
          "time": "08:00 AM",
          "activity": "Visit Louvre Museum",
          "location": "Paris, France",
          "duration": "4 hours"
        }
      ]
    }
  ],
  "estimatedBudget": {
    "accommodation": 1500,
    "food": 1200,
    "activities": 1500,
    "transport": 800
  }
}
```

**Error Responses**:
- `400 Bad Request` — Missing required fields
- `429 Too Many Requests` — Gemini API rate limit exceeded
- `503 Service Unavailable` — External API unreachable

---

#### 2. Send Chat Message

```http
POST /ai/chat
Authorization: Bearer <token>
Content-Type: application/json

{
  "tripId": "507f1f77bcf86cd799439012",
  "message": "What should I do on a rainy day in Paris?"
}
```

**Response**: `201 Created`
```json
{
  "id": "507f1f77bcf86cd799439015",
  "tripId": "507f1f77bcf86cd799439012",
  "userMessage": "What should I do on a rainy day in Paris?",
  "aiResponse": "Here are some great indoor activities for a rainy day in Paris:\n\n1. Louvre Museum - One of the world's largest and most famous museums...",
  "timestamp": "2026-05-03T10:00:00Z"
}
```

---

#### 3. Get Chat History

```http
GET /ai/chat/{tripId}
Authorization: Bearer <token>
```

**Query Parameters**:
- `page` — Pagination (default: 0)
- `size` — Results per page (default: 50)

**Response**: `200 OK`
```json
{
  "content": [
    {
      "id": "507f1f77bcf86cd799439015",
      "tripId": "507f1f77bcf86cd799439012",
      "userMessage": "What should I do on a rainy day in Paris?",
      "aiResponse": "Here are some great indoor activities...",
      "timestamp": "2026-05-03T10:00:00Z"
    }
  ],
  "totalElements": 5,
  "totalPages": 1,
  "currentPage": 0
}
```

**Error Responses**:
- `403 Forbidden` — Not trip owner
- `404 Not Found` — Trip not found

---

#### 4. Get AI Recommendations

```http
POST /ai/recommendations
Authorization: Bearer <token>
Content-Type: application/json

{
  "destination": "Paris, France",
  "userInterests": ["museums", "fine dining", "photography"],
  "budget": 5000,
  "travelStyle": "cultural"
}
```

**Response**: `200 OK`
```json
{
  "recommendations": [
    {
      "type": "restaurant",
      "name": "L'Astrance",
      "description": "3-star Michelin restaurant specializing in modern French cuisine",
      "location": "Rue de Falguière, Paris",
      "estimatedCost": 300,
      "rating": 4.8
    },
    {
      "type": "attraction",
      "name": "Musée de Montmartre",
      "description": "Museum showcasing the history and art of Montmartre",
      "location": "Montmartre, Paris",
      "estimatedCost": 10,
      "rating": 4.6
    }
  ]
}
```

---

### Budget Endpoints

#### 1. Add Expense

```http
POST /budget/expenses
Authorization: Bearer <token>
Content-Type: application/json

{
  "tripId": "507f1f77bcf86cd799439012",
  "category": "food",
  "description": "Dinner at Le Jules Verne",
  "amount": 150.50,
  "currency": "EUR",
  "date": "2026-06-05"
}
```

**Valid Categories**: `accommodation`, `food`, `transport`, `activities`, `shopping`, `other`

**Response**: `201 Created`
```json
{
  "id": "507f1f77bcf86cd799439016",
  "tripId": "507f1f77bcf86cd799439012",
  "category": "food",
  "description": "Dinner at Le Jules Verne",
  "amount": 150.50,
  "currency": "EUR",
  "date": "2026-06-05",
  "createdAt": "2026-05-03T10:00:00Z"
}
```

---

#### 2. Get Trip Expenses

```http
GET /budget/expenses/{tripId}
Authorization: Bearer <token>
```

**Query Parameters**:
- `category` — Filter by category
- `page` — Pagination
- `size` — Results per page

**Response**: `200 OK`
```json
{
  "expenses": [
    {
      "id": "507f1f77bcf86cd799439016",
      "tripId": "507f1f77bcf86cd799439012",
      "category": "food",
      "description": "Dinner at Le Jules Verne",
      "amount": 150.50,
      "currency": "EUR",
      "date": "2026-06-05"
    }
  ],
  "totalSpent": 150.50,
  "byCategory": {
    "food": 150.50,
    "accommodation": 0,
    "transport": 0
  }
}
```

---

#### 3. Delete Expense

```http
DELETE /budget/expenses/{expenseId}
Authorization: Bearer <token>
```

**Response**: `204 No Content`

---

#### 4. Get Total Spent

```http
GET /budget/total-spent/{tripId}
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "tripId": "507f1f77bcf86cd799439012",
  "totalBudget": 5000,
  "totalSpent": 2150.75,
  "remaining": 2849.25,
  "spentPercentage": 43,
  "byCategory": {
    "accommodation": 600,
    "food": 1150.75,
    "transport": 400,
    "activities": 0,
    "shopping": 0,
    "other": 0
  }
}
```

---

#### 5. Create Budget Allocation

```http
POST /budget/allocations
Authorization: Bearer <token>
Content-Type: application/json

{
  "tripId": "507f1f77bcf86cd799439012",
  "category": "food",
  "allocatedAmount": 1500
}
```

**Response**: `201 Created`
```json
{
  "id": "507f1f77bcf86cd799439017",
  "tripId": "507f1f77bcf86cd799439012",
  "category": "food",
  "allocatedAmount": 1500,
  "spent": 150.50,
  "remaining": 1349.50
}
```

---

#### 6. Get Budget Allocations

```http
GET /budget/allocations/{tripId}
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "allocations": [
    {
      "id": "507f1f77bcf86cd799439017",
      "category": "food",
      "allocatedAmount": 1500,
      "spent": 150.50,
      "remaining": 1349.50,
      "percentageUsed": 10
    }
  ],
  "totalAllocated": 5000,
  "totalSpent": 2150.75,
  "totalRemaining": 2849.25
}
```

---

### Weather Endpoints

#### 1. Get Current Weather

```http
GET /weather/{location}
Authorization: Bearer <token>
```

**Parameters**:
- `location` — City name (e.g., "Paris") or coordinates

**Response**: `200 OK`
```json
{
  "location": "Paris, France",
  "temperature": 22.5,
  "temperatureUnit": "°C",
  "condition": "Partly Cloudy",
  "humidity": 65,
  "windSpeed": 12,
  "windSpeedUnit": "km/h",
  "uvIndex": 6,
  "timestamp": "2026-05-03T10:00:00Z"
}
```

---

#### 2. Get 5-Day Weather Forecast

```http
GET /weather/{location}/forecast
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "location": "Paris, France",
  "forecast": [
    {
      "date": "2026-05-04",
      "tempMin": 18,
      "tempMax": 24,
      "condition": "Sunny",
      "precipitation": 0,
      "humidity": 60,
      "windSpeed": 10
    },
    {
      "date": "2026-05-05",
      "tempMin": 16,
      "tempMax": 20,
      "condition": "Rainy",
      "precipitation": 15,
      "humidity": 75,
      "windSpeed": 15
    }
  ]
}
```

---

## Error Handling

### Standard Error Response

```json
{
  "timestamp": "2026-05-03T10:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "details": [
    "Email is invalid",
    "Password must be at least 8 characters"
  ],
  "path": "/api/auth/register"
}
```

### HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 204 | No Content | Request successful, no content returned |
| 400 | Bad Request | Invalid request data |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | Authorized but not permitted (e.g., not trip owner) |
| 404 | Not Found | Resource not found |
| 422 | Unprocessable Entity | Validation error |
| 429 | Too Many Requests | Rate limit exceeded (API quota) |
| 500 | Internal Server Error | Server error |
| 503 | Service Unavailable | External service unavailable |

---

## Data Models

### User Model

```json
{
  "id": "string (UUID)",
  "name": "string",
  "email": "string",
  "password": "string (hashed)",
  "role": "user | admin",
  "travelStyle": "adventure | relaxation | cultural | luxury",
  "budgetRange": "budget | moderate | comfortable | luxury",
  "interests": ["string"],
  "avatar": "string (URL)",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Trip Model

```json
{
  "id": "string (UUID)",
  "userId": "string (user's ID)",
  "title": "string",
  "destination": "string",
  "startDate": "YYYY-MM-DD",
  "endDate": "YYYY-MM-DD",
  "budget": "number",
  "travelStyle": "string",
  "groupSize": "number",
  "status": "planning | ongoing | completed | cancelled",
  "collaborators": ["string (user IDs)"],
  "notes": "string",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Expense Model

```json
{
  "id": "string (UUID)",
  "tripId": "string (trip's ID)",
  "userId": "string (user's ID)",
  "category": "accommodation | food | transport | activities | shopping | other",
  "description": "string",
  "amount": "number",
  "currency": "string (ISO 4217)",
  "date": "YYYY-MM-DD",
  "createdAt": "ISO 8601 timestamp"
}
```

---

## Examples

### Example 1: Complete User Flow

```bash
# 1. Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "SecurePassword123!"
  }'

# Response: { token: "...", refreshToken: "..." }
# Save tokens

# 2. Create Trip
curl -X POST http://localhost:8080/api/trips \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Paris Adventure",
    "destination": "Paris, France",
    "startDate": "2026-06-01",
    "endDate": "2026-06-10",
    "budget": 5000,
    "travelStyle": "cultural"
  }'

# Response: { id: "trip_id", ... }
# Save trip_id

# 3. Generate Itinerary
curl -X POST http://localhost:8080/api/ai/itinerary/generate \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tripId": "trip_id",
    "destination": "Paris, France",
    "startDate": "2026-06-01",
    "endDate": "2026-06-10"
  }'

# Response: { itinerary: "...", dayByDay: [...] }

# 4. Get Weather
curl -X GET "http://localhost:8080/api/weather/Paris" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Response: { temperature: 22.5, condition: "Sunny", ... }
```

---

## Interactive API Testing

### Using Swagger UI

1. Open http://localhost:8080/swagger-ui.html
2. Click on endpoint you want to test
3. Click "Try it out"
4. Enter parameters
5. Click "Execute"

### Using Postman

1. Import API collection (if available)
2. Set Authorization header with JWT token
3. Test endpoints one by one
4. Save responses for reference

---

**API Version**: 1.0  
**Last Updated**: May 3, 2026  
**Status**: Production-Ready
