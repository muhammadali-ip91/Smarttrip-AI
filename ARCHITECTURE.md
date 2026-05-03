# 🏛️ System Architecture

## Overview

SmartTrip AI is a modern, full-stack web application built with a clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer (Browser)                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React 19 SPA (TypeScript + Tailwind CSS + Vite)    │   │
│  │  • Authentication (Login, Register, Profile)         │   │
│  │  • Dashboard (Trip Management)                       │   │
│  │  • Trip Planning (AI Itinerary, Budget, Chat)       │   │
│  │  • Maps & Route Visualization (Leaflet.js)          │   │
│  │  • Real-time Collaboration (WebSocket)              │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              ↓ (HTTP/WebSocket)
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway & Security                    │
│  • CORS Configuration (Tailored to frontend domain)         │
│  • JWT Authentication Filter                                │
│  • Spring Security Configuration                            │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   Application Server Layer                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Java Spring Boot 3.5 (Java 17) on Tomcat 10        │   │
│  │                                                       │   │
│  │  Controllers (REST Endpoints)                        │   │
│  │  ├─ AuthController (register, login, refresh)       │   │
│  │  ├─ UserController (profile management)             │   │
│  │  ├─ TripController (CRUD operations)                │   │
│  │  ├─ AIController (itinerary, chat, recommendations) │   │
│  │  ├─ BudgetController (expenses, allocations)        │   │
│  │  ├─ ActivityController (activities per day)         │   │
│  │  └─ WeatherController (forecast data)               │   │
│  │                                                       │   │
│  │  Services (Business Logic)                          │   │
│  │  ├─ AuthService (JWT token generation)              │   │
│  │  ├─ UserService (profile CRUD, preferences)         │   │
│  │  ├─ TripService (trip logic + ownership checks)     │   │
│  │  ├─ AIService (Gemini API integration)              │   │
│  │  ├─ BudgetService (expense tracking)                │   │
│  │  ├─ WeatherService (OpenWeatherMap integration)     │   │
│  │  └─ ChatService (conversation history)              │   │
│  │                                                       │   │
│  │  Security Layer                                       │   │
│  │  ├─ JwtTokenProvider (token generation/validation)   │   │
│  │  ├─ JwtAuthenticationFilter (token extraction)       │   │
│  │  ├─ CustomUserDetailsService (principal lookup)      │   │
│  │  └─ SecurityConfig (bean definitions)                │   │
│  │                                                       │   │
│  │  WebSocket Configuration                            │   │
│  │  ├─ WebSocketConfig (STOMP broker setup)            │   │
│  │  └─ MessageController (pub/sub endpoints)           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                     Data Access Layer                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Spring Data MongoDB Repositories                    │   │
│  │  ├─ UserRepository                                   │   │
│  │  ├─ TripRepository (indexed by userId)              │   │
│  │  ├─ ActivityRepository (indexed by tripId)          │   │
│  │  ├─ ItineraryRepository                             │   │
│  │  ├─ ExpenseRepository (indexed by tripId)           │   │
│  │  ├─ BudgetAllocationRepository                      │   │
│  │  ├─ ChatMessageRepository                           │   │
│  │  ├─ RecommendationRepository                        │   │
│  │  ├─ TripCollaboratorRepository                      │   │
│  │  └─ WeatherCacheRepository                          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              ↓ (MongoDB Driver)
┌─────────────────────────────────────────────────────────────┐
│                    Database Layer                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  MongoDB Atlas (Free Tier - 3-node Replica Set)     │   │
│  │  Region: AP_SOUTH_1 (AWS Mumbai)                    │   │
│  │  Collections (Indexed Documents):                    │   │
│  │  ├─ users (auth, profile data)                      │   │
│  │  ├─ trips (trip metadata, status)                   │   │
│  │  ├─ activities (per-trip activities)                │   │
│  │  ├─ itineraries (day-by-day plans)                  │   │
│  │  ├─ expenses (transaction logs)                     │   │
│  │  ├─ budget_allocations (category budgets)           │   │
│  │  ├─ chat_messages (conversation history)            │   │
│  │  ├─ recommendations (AI suggestions)                │   │
│  │  ├─ trip_collaborators (sharing metadata)           │   │
│  │  └─ weather_cache (cached forecast data)            │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### Frontend Components Hierarchy

```
App.tsx (Root)
├── AuthContext.Provider
├── Router (React Router v7)
│   ├── ProtectedRoute
│   │   ├── Dashboard.tsx
│   │   ├── Profile.tsx
│   │   ├── TripDetail.tsx
│   │   └── (other protected pages)
│   ├── Login.tsx
│   ├── Register.tsx
│   └── Home.tsx (landing page)
│
├── Global Styling
│   ├── index.css (Design System)
│   └── Tailwind CSS Configuration
│
└── API Layer
    ├── axios.ts (HTTP Client with JWT Interceptor)
    └── API Hooks (useAuth, useTrips, useBudget, etc.)
```

### Backend Layers

#### Layer 1: REST Controllers
```
AuthController
├── POST /api/auth/register
├── POST /api/auth/login
├── POST /api/auth/refresh-token
└── POST /api/auth/logout

TripController
├── GET /api/trips (list user's trips)
├── GET /api/trips/{id} (get trip details)
├── POST /api/trips (create new trip)
├── PUT /api/trips/{id} (update trip)
├── DELETE /api/trips/{id} (delete trip)
├── POST /api/trips/{id}/duplicate (clone trip)
└── PATCH /api/trips/{id}/status (change status)

AIController
├── POST /api/ai/itinerary/generate (Gemini API)
├── POST /api/ai/chat (save chat message)
├── GET /api/ai/chat/{tripId} (get chat history)
└── POST /api/ai/recommendations (AI suggestions)

BudgetController
├── GET /api/budget/expenses/{tripId}
├── POST /api/budget/expenses (add expense)
├── DELETE /api/budget/expenses/{id}
├── GET /api/budget/total-spent/{tripId}
├── GET /api/budget/allocations/{tripId}
├── POST /api/budget/allocations (create budget category)
└── PUT /api/budget/allocations/{id} (update allocation)

WeatherController
├── GET /api/weather/{location} (current weather)
└── GET /api/weather/{location}/forecast (5-day forecast)
```

#### Layer 2: Service Layer
```
AuthService
├── register(email, password, name)
├── login(email, password)
├── validateToken(token)
└── refreshToken(token)

TripService
├── createTrip(userId, tripData)
├── getTripForUser(tripId, userId) [OWNERSHIP CHECK]
├── updateTrip(tripId, userId, updates)
├── deleteTrip(tripId, userId)
├── duplicateTrip(tripId, userId)
└── listUserTrips(userId)

AIService
├── generateItinerary(tripData)
├── chat(message, tripId, userId)
├── getRecommendations(location, preferences)
└── cacheResponse(key, response)

BudgetService
├── addExpense(tripId, userId, expenseData)
├── deleteExpense(id, userId)
├── getTotalSpent(tripId, userId)
├── createAllocation(tripId, userId, category, amount)
├── updateAllocation(id, userId, updates)
└── deleteAllocation(id, userId)

WeatherService
├── getCurrentWeather(location)
├── get5DayForecast(location)
└── cacheWeatherData(location, data)
```

#### Layer 3: Security Layer
```
JwtTokenProvider
├── generateToken(userId, roles)
├── validateToken(token)
├── getClaimsFromToken(token)
└── extractUserId(token)

JwtAuthenticationFilter
├── doFilterInternal(request, response, chain)
├── extractTokenFromRequest(request)
└── createAuthenticationFromToken(token)

CustomUserDetailsService
├── loadUserByUsername(email)
└── loadUserById(userId)

SecurityConfig
├── filterChain(httpSecurity)
├── passwordEncoder()
└── corsConfigurationSource()
```

#### Layer 4: Data Access Layer (Repositories)
```
@Repository
UserRepository extends MongoRepository<User, String>
├── findByEmail(email)
├── findById(id)
└── save(user)

@Repository
TripRepository extends MongoRepository<Trip, String>
├── findByUserId(userId) [@Indexed]
├── findById(id)
├── save(trip)
└── deleteById(id)

[Similar pattern for other repositories]
```

---

## Database Schema (MongoDB Collections)

### Users Collection
```json
{
  "_id": "user_id_uuid",
  "email": "user@example.com",
  "password": "hashed_bcrypt_password",
  "name": "User Name",
  "role": "user",
  "travelStyle": "adventure",
  "budgetRange": "moderate",
  "interests": ["hiking", "culture", "food"],
  "avatar": "url_to_avatar",
  "createdAt": "2026-05-03T10:00:00Z",
  "updatedAt": "2026-05-03T10:00:00Z"
}
```

### Trips Collection
```json
{
  "_id": "trip_id_uuid",
  "userId": "user_id_uuid",
  "title": "Paris 2026 Adventure",
  "destination": "Paris, France",
  "startDate": "2026-06-01",
  "endDate": "2026-06-10",
  "budget": 5000,
  "travelStyle": "cultural",
  "groupSize": 2,
  "status": "planning",
  "collaborators": ["user_id_2", "user_id_3"],
  "createdAt": "2026-05-03T10:00:00Z",
  "updatedAt": "2026-05-03T10:00:00Z",
  "notes": "Trip notes and descriptions"
}
```

### Expenses Collection
```json
{
  "_id": "expense_id_uuid",
  "tripId": "trip_id_uuid",
  "userId": "user_id_uuid",
  "category": "food",
  "description": "Dinner at Le Jules Verne",
  "amount": 150.50,
  "currency": "EUR",
  "date": "2026-06-05T19:30:00Z",
  "createdAt": "2026-05-03T10:00:00Z"
}
```

### Chat Messages Collection
```json
{
  "_id": "message_id_uuid",
  "tripId": "trip_id_uuid",
  "userId": "user_id_uuid",
  "content": "What's the best restaurant near the Eiffel Tower?",
  "role": "user",
  "timestamp": "2026-05-03T10:00:00Z"
}
```

---

## API Flow Diagrams

### Authentication Flow

```
User                Browser                    Backend                MongoDB
  │                   │                          │                      │
  ├─ Register Form ──→│                          │                      │
  │                   ├─ POST /api/auth/register │                      │
  │                   │─────────────────────────→│                      │
  │                   │                          ├─ Hash Password      │
  │                   │                          ├─ Save User ────────→│
  │                   │                          │←────── User Created ┤
  │                   │←─ 201 Created ──────────┤                      │
  │                   │    { token, userId }    │                      │
  │  ← Token Saved ───│                          │                      │
  │   (localStorage)   │                          │                      │

User                Browser                    Backend                MongoDB
  │                   │                          │                      │
  ├─ Login Form ─────→│                          │                      │
  │                   ├─ POST /api/auth/login   │                      │
  │                   │─────────────────────────→│                      │
  │                   │                          ├─ Find User ────────→│
  │                   │                          │←────── User Found ┤
  │                   │                          ├─ Verify Password   │
  │                   │                          ├─ Generate JWT      │
  │                   │←─ 200 OK ───────────────┤                      │
  │                   │    { token, userId }    │                      │
  │  ← Token Saved ───│                          │                      │
```

### Trip Ownership Check Flow

```
User                Frontend                    Backend                MongoDB
  │                   │                          │                      │
  ├─ Request Trip ───→│                          │                      │
  │                   ├─ GET /api/trips/123 ───→│                      │
  │                   │    (+ JWT Token)         │                      │
  │                   │                          ├─ Extract UserId     │
  │                   │                          │   from JWT Token    │
  │                   │                          ├─ Call TripService   │
  │                   │                          │   .getTripForUser() │
  │                   │                          ├─ Fetch Trip ──────→│
  │                   │                          │←────── Trip Found ┤
  │                   │                          ├─ Check: trip.userId │
  │                   │                          │    == requesting    │
  │                   │                          │       userId?       │
  │                   │                          │    ✓ YES ──────────→│
  │                   │←─ 200 OK ───────────────┤                      │
  │                   │    { tripData }         │                      │
  │  ← Display Trip ──│                          │                      │
  │
  │                   [ATTACK SCENARIO]         │                      │
  │ ├─ Try Different  │                          │                      │
  │ │  User's Trip ID │                          │                      │
  │ │ ─────────────→├─ GET /api/trips/456 ────→│                      │
  │ │ (+ Different JWT│    (+ Different JWT)    │                      │
  │ │   Token)        │                          ├─ Check: trip.userId │
  │ │                 │                          │    == requesting    │
  │ │                 │                          │       userId?       │
  │ │                 │                          │    ✗ NO ───────────┤
  │ │                 │←─ 403 Forbidden ───────┤                      │
  │ │                 │    (Ownership Check)    │                      │
  │ └─ Error Message ←│                          │                      │
```

### AI Itinerary Generation Flow

```
User                Frontend                    Backend                 Gemini API
  │                   │                          │                          │
  ├─ Click "Generate" │                          │                          │
  │   Itinerary       │                          │                          │
  │                   ├─ POST /api/ai/itinerary/generate
  │                   │─────────────────────────→│                          │
  │                   │    { tripData }          │                          │
  │                   │                          ├─ Prepare Prompt         │
  │                   │                          ├─ Call AIService         │
  │                   │                          ├─ Gemini API Call ─────→│
  │                   │                          │                          │
  │                   │                          │←────── AI Response ────┤
  │                   │                          │   (Day-by-day plan)     │
  │                   │                          ├─ Parse Response         │
  │                   │                          ├─ Cache Result           │
  │                   │←─ 200 OK ────────────────┤                          │
  │                   │    { itinerary }        │                          │
  │  ← Display ───────│                          │                          │
  │    Itinerary      │                          │                          │
```

### Real-Time Collaboration Flow (WebSocket)

```
User A              Browser A           Tomcat           Message Broker       Browser B           User B
  │                   │                   │                    │                  │                 │
  ├─ Edit Itinerary ─→│                   │                    │                  │                 │
  │                   ├─ WebSocket ──────→│                    │                  │                 │
  │                   │   (STOMP)         │                    │                  │                 │
  │                   │   /app/trips/123  ├─ Broadcast ────────┤                  │                 │
  │                   │   { update }      │   to subscribed    ├─ WebSocket ─────→│                 │
  │                   │                   │   clients          │                  ├─ Notify User B ┤
  │                   │                   │                    │                  │                 │
  │                   │                   │                    │                  │ Itinerary Updated!
```

---

## Security Architecture

### Authentication & Authorization

1. **User Registration**
   - Password hashed using BCrypt
   - JWT token generated and returned
   - User role defaults to "user" (can be upgraded to "admin" by admin)

2. **JWT Token Structure**
   ```
   Header: { "alg": "HS256", "typ": "JWT" }
   Payload: { "sub": "userId", "roles": ["user"], "iat": 1234567890, "exp": 1234671490 }
   Signature: HMAC-SHA256(base64(header) + "." + base64(payload), secret)
   ```

3. **Token Validation**
   - Extracted from `Authorization: Bearer <token>` header
   - Validated by JwtAuthenticationFilter
   - UserId extracted and attached to SecurityContext
   - Checked on every protected endpoint

4. **Ownership Checks**
   - Service layer validates resource ownership before operations
   - Example: `TripService.getTripForUser(tripId, userId)` returns 403 if mismatch
   - Applied to: Trip GET/PUT/DELETE, Budget CRUD, Chat History

### Secret Management

**Current Status** ⚠️ (Needs Hardening)
- API keys stored in `application.properties` (should move to environment variables)
- Keys: MongoDB URI, JWT Secret, Gemini API Key, Weather API Key

**Production Recommendation**
- Use environment variables: `${MONGO_URI:default}`, `${JWT_SECRET:default}`
- Store secrets in secure vaults (AWS Secrets Manager, Azure Key Vault)
- Rotate keys on schedule (monthly minimum)

### CORS Configuration

- Frontend domain restricted in SecurityConfig
- Headers whitelisted: `Authorization`, `Content-Type`
- Credentials allowed for session-based auth
- Preflight requests handled automatically

### Input Validation

- All request DTOs validated with `@Valid` annotation
- Custom validators for domain-specific rules
- Sanitization of user input before database storage
- SQL injection protection via parameterized queries (MongoDB)

---

## Performance Optimizations

### Frontend
- Code splitting with React lazy loading
- Image optimization with Vite
- Caching strategy with axios interceptors
- Virtual scrolling for large lists

### Backend
- Database indexing on frequently queried fields (userId, tripId)
- Response caching for AI calls (Redis or in-memory)
- Connection pooling with MongoDB driver
- Lazy initialization of beans in Spring Boot

### Database
- Compound indexes for common queries
- Document denormalization where appropriate
- TTL indexes for cache expiration
- Regular data cleanup policies

---

## Monitoring & Logging

### Application Logs
- Spring Boot logger configured via `application.properties`
- Log levels: DEBUG (dev), INFO (prod)
- Logs include: Request IDs, user IDs, execution times, errors

### Metrics to Track
- API response times (p50, p99)
- Error rates by endpoint
- Database query performance
- JWT token validation rate

### Alerts
- Gemini API rate limit approaching
- Database storage nearing limits (512 MB)
- Server response time degradation
- Unexpected error spikes

---

## Disaster Recovery

### Data Backup
- MongoDB Atlas automatic daily backups (free tier)
- Restore points available for 7 days
- Manual export to S3 monthly

### High Availability
- 3-node MongoDB replica set (automatic failover)
- Spring Boot can scale horizontally
- Stateless design allows multi-instance deployment

### Failure Scenarios
| Scenario | Impact | Recovery |
|----------|--------|----------|
| MongoDB node failure | Database temporarily unavailable | Automatic failover to replica |
| API rate limit hit | AI features unavailable | Cached responses, user notification |
| Network partition | WebSocket disconnection | Automatic reconnection with exponential backoff |
| Spring Boot crash | API unavailable | Automatic restart (Render/K8s) |

---

**Architecture Version**: 1.0  
**Last Updated**: May 3, 2026  
**Status**: Production-Ready (with noted security improvements)
