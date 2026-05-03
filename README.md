# 🌍 SmartTrip AI

## An AI-Powered Trip Planner Web Application

A comprehensive full-stack web application that leverages **Google Gemini AI** to simplify travel planning by generating personalized itineraries, suggesting activities, optimizing routes, and providing smart travel recommendations.

[![Status](https://img.shields.io/badge/Status-Active%20Development-blue)]()
[![License](https://img.shields.io/badge/License-MIT-green)]()
[![Version](https://img.shields.io/badge/Version-1.0-brightgreen)]()
[![Team](https://img.shields.io/badge/Team-5%20Members-blueviolet)]()

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Team](#team)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

Travel planning is fragmented. Travelers visit an average of **38 different websites** before making a booking decision, navigating between accommodation sites, activity platforms, map applications, and budget trackers.

**SmartTrip AI** solves this by centralizing the entire travel planning workflow into a single intelligent platform. Users can:

✅ Generate AI-powered personalized itineraries  
✅ Track budgets and expenses in real-time  
✅ Collaborate with travel companions in real-time  
✅ View interactive maps and optimized routes  
✅ Get weather-aware activity suggestions  
✅ Chat with an AI travel assistant  
✅ Access booking links without leaving the app  

### Problem Statement
1. **Information Overload** — Too many sources, too much choice paralysis
2. **Lack of Personalization** — Generic recommendations don't fit individual needs
3. **Inefficient Planning** — Manual route planning, backtracking, wasted time
4. **Budget Uncertainty** — Overspending without centralized tracking
5. **Collaboration Challenges** — No unified platform for group trip planning
6. **Fragmented Booking** — Switching between apps increases errors

### Solution Approach
- **Unified Platform** — All trip planning in one place
- **AI-Powered** — Personalized suggestions based on user preferences
- **Real-Time Collaboration** — Group editing with WebSocket sync
- **Smart Recommendations** — Context-aware suggestions (location, weather, time)
- **Budget Management** — Full expense tracking and analytics
- **Responsive Design** — Works seamlessly on mobile, tablet, desktop

---

## ✨ Key Features

| # | Feature | Description | Status |
|---|---------|-------------|--------|
| 1 | **Secure Authentication** | JWT-based login/register with Spring Security | ✅ Done |
| 2 | **Trip Management** | Create, edit, delete, duplicate trips | ✅ Done |
| 3 | **AI Itinerary Generation** | Gemini API generates personalized day-by-day plans | ✅ Done |
| 4 | **AI Chat Assistant** | Real-time chat for travel questions and suggestions | ✅ Done |
| 5 | **Smart Recommendations** | AI-powered activity, restaurant, attraction suggestions | ✅ Done |
| 6 | **Interactive Maps** | Leaflet.js + OpenStreetMap with markers and routes | ✅ Done |
| 7 | **Route Optimization** | OSRM integration for efficient daily routes | 🔄 In Progress |
| 8 | **Budget Tracking** | Expense logging and budget analytics with Chart.js | ✅ Done |
| 9 | **Weather Integration** | Real-time weather + 5-day forecast via OpenWeatherMap | ✅ Done |
| 10 | **Real-Time Collaboration** | WebSocket (STOMP) for group trip editing | 🔄 In Progress |
| 11 | **Trip Sharing** | Share trips with travel companions via links | 🔄 In Progress |
| 12 | **PDF Export** | Generate offline itineraries as PDF | ⏳ Planned |

---

## 🏗️ Technology Stack

### Frontend
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **UI Framework** | React | 19 | Component-based SPA |
| **Language** | TypeScript | 6 | Type-safe JavaScript |
| **Build Tool** | Vite | 8 | Fast dev server & production build |
| **Styling** | Tailwind CSS | 4 | Utility-first CSS framework |
| **Routing** | React Router | v7 | Client-side navigation |
| **HTTP Client** | Axios | 1.16 | API requests with interceptors |
| **Icons** | Lucide React | 1.14 | 500+ consistent icons |
| **Maps** | Leaflet.js | 5.0 | Interactive mapping |
| **Charts** | Chart.js | 4.0 | Budget visualization |
| **Real-Time** | SockJS + STOMP | Latest | WebSocket communication |

### Backend
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Runtime** | Java | 17 LTS | Application runtime |
| **Framework** | Spring Boot | 3.5.14 | REST API & config |
| **Build Tool** | Maven | 3.8+ | Dependency management |
| **Web Server** | Tomcat | 10.1.54 | Application container |
| **ORM** | Spring Data MongoDB | Latest | Database access layer |
| **Security** | Spring Security | 6.2+ | Authentication & authorization |
| **JWT** | jjwt | 0.12.6 | Token generation & validation |
| **HTTP Client** | RestTemplate / WebClient | Built-in | External API calls |
| **Real-Time** | Spring WebSocket | 6.2+ | Bidirectional messaging |
| **API Docs** | springdoc-openapi | Latest | Auto-generated Swagger UI |
| **Testing** | JUnit 5, Mockito | Latest | Unit & integration tests |

### Database
| Component | Technology | Tier | Details |
|-----------|-----------|------|---------|
| **Database** | MongoDB Atlas | Free (512 MB) | NoSQL document store |
| **Cluster** | 3-node Replica Set | Free | HA & automatic failover |
| **Region** | AWS ap-south-1 | Mumbai | Low latency for South Asia |
| **Backup** | Automated Daily | Free | 7-day restore window |

### External APIs
| Service | API | Free Tier | Use Case |
|---------|-----|----------|----------|
| **AI Engine** | Google Gemini | 60 req/min, 1.5k/day | Itinerary generation, chat, recommendations |
| **Weather** | OpenWeatherMap | 1,000 calls/day | Current weather + 5-day forecast |
| **Maps** | Leaflet.js + OpenStreetMap | Unlimited | Interactive mapping, no billing |
| **Routing** | OSRM | Free | Route optimization |
| **Geocoding** | Nominatim | Free | Location search |

### Deployment
| Component | Platform | Tier | Details |
|-----------|----------|------|---------|
| **Frontend** | Vercel | Free | Auto-deploy from GitHub, CDN |
| **Backend** | Render | Free | Docker deployment, env variables |
| **Repository** | GitHub | Free | Version control, CI/CD |
| **Monitoring** | TBD | Free | Logging, error tracking |

---

## 📁 Project Structure

```
smarttrip-ai/
│
├── 📄 README.md                          ← You are here
├── 📄 PROJECT_PROPOSAL.md                ← Full project specification
├── 📄 ARCHITECTURE.md                    ← System design & flows
├── 📄 TEAM.md                            ← Team members & roles
├── 📄 SETUP.md                           ← Detailed setup instructions
├── 📄 API_DOCUMENTATION.md               ← API endpoints reference
│
├── 📁 backend/                           ← Spring Boot REST API
│   ├── pom.xml                           ← Maven dependencies
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/smarttrip/smarttrip_ai/
│   │   │   │   ├── SmarttripAiApplication.java
│   │   │   │   ├── config/               ← Spring configuration
│   │   │   │   │   ├── AppConfig.java
│   │   │   │   │   ├── CorsConfig.java
│   │   │   │   │   ├── SecurityConfig.java
│   │   │   │   │   └── WebSocketConfig.java
│   │   │   │   ├── controller/           ← REST endpoints
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   ├── UserController.java
│   │   │   │   │   ├── TripController.java
│   │   │   │   │   ├── AIController.java
│   │   │   │   │   ├── BudgetController.java
│   │   │   │   │   ├── ActivityController.java
│   │   │   │   │   └── WeatherController.java
│   │   │   │   ├── service/              ← Business logic
│   │   │   │   │   ├── AuthService.java
│   │   │   │   │   ├── UserService.java
│   │   │   │   │   ├── TripService.java (ownership checks)
│   │   │   │   │   ├── AIService.java
│   │   │   │   │   ├── BudgetService.java
│   │   │   │   │   ├── WeatherService.java
│   │   │   │   │   └── ChatService.java
│   │   │   │   ├── model/                ← MongoDB entities
│   │   │   │   │   ├── User.java
│   │   │   │   │   ├── Trip.java
│   │   │   │   │   ├── Activity.java
│   │   │   │   │   ├── Itinerary.java
│   │   │   │   │   ├── Expense.java
│   │   │   │   │   ├── ChatMessage.java
│   │   │   │   │   ├── Recommendation.java
│   │   │   │   │   ├── BudgetAllocation.java
│   │   │   │   │   ├── TripCollaborator.java
│   │   │   │   │   └── WeatherCache.java
│   │   │   │   ├── repository/           ← Data access layer
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   ├── TripRepository.java
│   │   │   │   │   ├── ActivityRepository.java
│   │   │   │   │   ├── ItineraryRepository.java
│   │   │   │   │   ├── ExpenseRepository.java
│   │   │   │   │   ├── ChatMessageRepository.java
│   │   │   │   │   ├── RecommendationRepository.java
│   │   │   │   │   ├── BudgetAllocationRepository.java
│   │   │   │   │   ├── TripCollaboratorRepository.java
│   │   │   │   │   └── WeatherCacheRepository.java
│   │   │   │   ├── security/             ← JWT & auth
│   │   │   │   │   ├── JwtTokenProvider.java
│   │   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   │   └── CustomUserDetailsService.java
│   │   │   │   ├── dto/                  ← Request/response DTOs
│   │   │   │   │   ├── request/
│   │   │   │   │   └── response/
│   │   │   │   └── exception/            ← Error handling
│   │   │   │       └── GlobalExceptionHandler.java
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties ← Config & API keys
│   │   │
│   │   └── test/                         ← JUnit tests
│   │       └── java/com/smarttrip/smarttrip_ai/
│   │           └── SmarttripAiApplicationTests.java
│   │
│   └── target/                           ← Compiled classes & JAR
│
├── 📁 frontend/                          ← React SPA
│   ├── package.json                      ← npm dependencies
│   ├── tsconfig.json                     ← TypeScript config
│   ├── vite.config.ts                    ← Vite build config
│   ├── tailwind.config.js                ← Tailwind CSS config
│   ├── eslint.config.js                  ← Linting rules
│   │
│   ├── index.html                        ← HTML entry point
│   │
│   ├── src/
│   │   ├── main.tsx                      ← React app root
│   │   ├── App.tsx                       ← Route configuration
│   │   ├── index.css                     ← Global styles & design system
│   │   │
│   │   ├── pages/                        ← Page components
│   │   │   ├── Home.tsx                  ← Landing page
│   │   │   ├── Login.tsx                 ← Login form
│   │   │   ├── Register.tsx              ← Registration form
│   │   │   ├── Dashboard.tsx             ← Trip management
│   │   │   ├── Profile.tsx               ← User settings
│   │   │   └── TripDetail.tsx            ← Trip planning interface
│   │   │
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx           ← Global auth state
│   │   │
│   │   ├── api/
│   │   │   └── axios.ts                  ← HTTP client with JWT
│   │   │
│   │   ├── types/
│   │   │   └── index.ts                  ← TypeScript interfaces
│   │   │
│   │   └── assets/                       ← Images, icons, fonts
│   │
│   ├── public/                           ← Static assets
│   │
│   └── node_modules/                     ← npm packages
│
└── 📁 docs/                              ← Additional documentation
    ├── SETUP_WINDOWS.md
    ├── SETUP_MAC.md
    ├── SETUP_LINUX.md
    ├── API_EXAMPLES.md
    ├── TROUBLESHOOTING.md
    └── DEPLOYMENT_GUIDE.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **Java 17** LTS
- **Maven** 3.8+
- **Git** for version control
- **MongoDB Atlas Account** (free tier)
- **Google Gemini API Key** (free tier)
- **OpenWeatherMap API Key** (free tier)

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-org/smarttrip-ai.git
cd smarttrip-ai
```

### 2️⃣ Backend Setup

```bash
cd backend

# Configure environment variables
# Edit src/main/resources/application.properties
# Set:
# - spring.data.mongodb.uri=<your-mongodb-atlas-uri>
# - app.security.jwt.secret=<your-jwt-secret>
# - app.gemini.api-key=<your-gemini-api-key>
# - app.weather.api-key=<your-openweathermap-key>

# Start the backend server
mvn spring-boot:run

# Server runs on http://localhost:8080
# Swagger UI: http://localhost:8080/swagger-ui.html
```

### 3️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# App runs on http://localhost:5173
```

### 4️⃣ Verify Everything is Running

- Backend API: GET http://localhost:8080/swagger-ui.html
- Frontend SPA: Open http://localhost:5173 in browser
- Create test account and explore features!

---

## 📚 Documentation

### Main Documentation Files

- **[PROJECT_PROPOSAL.md](./PROJECT_PROPOSAL.md)** — Complete project specification, requirements, timeline, risks
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — System design, data models, API flows, security architecture
- **[TEAM.md](./TEAM.md)** — Team members, roles, responsibilities, and contact info
- **[SETUP.md](./SETUP.md)** — Detailed step-by-step setup for all platforms
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** — Complete API endpoint reference

### Additional Guides

- **Backend Development**
  - `backend/README.md` — Backend-specific setup
  - Spring Boot docs: https://docs.spring.io/spring-boot/docs/current/reference/html/
  - Spring Security: https://docs.spring.io/spring-security/reference/

- **Frontend Development**
  - `frontend/README.md` — Frontend-specific setup
  - React docs: https://react.dev/
  - Tailwind CSS: https://tailwindcss.com/docs

- **Deployment**
  - Vercel Frontend: https://vercel.com/docs
  - Render Backend: https://render.com/docs
  - Docker Setup: See `SETUP.md`

---

## 👥 Team

| Name | Role | GitHub |
|------|------|--------|
| **Hamza Rafique** | Project Manager & Frontend Developer | @hamza-rafique |
| **Hamza Nadir** | Backend Developer (Spring Boot) | @hamza-nadir |
| **Muhammad Ali** | AI / API Integration Specialist | @muhammad-ali |
| **Ubaid Ullah Khan** | Database & Authentication Developer | @ubaid-khan |
| **Wasif Ali** | Testing & Deployment Engineer | @wasif-ali |

👉 **[View Full Team Details →](./TEAM.md)**

---

## 🌐 Deployment

### Live URLs (When Deployed)

| Environment | URL | Status |
|-------------|-----|--------|
| **Frontend (Vercel)** | https://smarttrip-ai.vercel.app | 🔄 In Progress |
| **Backend (Render)** | https://smarttrip-ai-backend.render.com | 🔄 In Progress |
| **API Docs** | https://smarttrip-ai-backend.render.com/swagger-ui.html | 🔄 In Progress |

### Deployment Steps

#### Deploy Backend to Render

```bash
cd backend
# Create Render account at render.com
# Connect GitHub repo
# Set environment variables in Render dashboard
# Deploy triggers automatically on git push
```

#### Deploy Frontend to Vercel

```bash
cd frontend
# Connect GitHub repo to Vercel
# Vercel auto-detects React/Vite project
# Deploy triggers automatically on git push
```

👉 **[View Full Deployment Guide →](./SETUP.md#deployment)**

---

## 🔐 Security

### Current Implementation ✅
- JWT-based stateless authentication
- Spring Security with role-based access control
- Ownership checks on all sensitive operations (Trip, Budget, Chat)
- HTTPS enforced in production
- Input validation and sanitization
- CORS configuration

### Security Best Practices 🔒

⚠️ **Recommended Improvements for Production**
1. Move API keys from `application.properties` to environment variables
2. Use HTTPS everywhere
3. Implement rate limiting on API endpoints
4. Add request/response logging for auditing
5. Use HttpOnly cookies for JWT (instead of localStorage)
6. Implement refresh token rotation
7. Add OWASP security headers (CSP, HSTS, X-Frame-Options)
8. Regular security audits and penetration testing

👉 **[View Security Details →](./ARCHITECTURE.md#security-architecture)**

---

## 📊 Project Status

### Completed ✅
- [x] Project planning and proposal
- [x] Team setup and role assignment
- [x] Technology stack selection
- [x] GitHub repository setup
- [x] Backend: Spring Boot project with all endpoints
- [x] Backend: MongoDB integration
- [x] Backend: JWT authentication
- [x] Backend: Ownership checks (authorization)
- [x] Frontend: React SPA with all 6 pages
- [x] Frontend: Modern design system (Tailwind CSS)
- [x] Frontend: API integration
- [x] Frontend: Real-time WebSocket connection
- [x] AI: Gemini API integration
- [x] Maps: Leaflet.js + OpenStreetMap
- [x] Weather: OpenWeatherMap integration

### In Progress 🔄
- [ ] WebSocket real-time collaboration testing
- [ ] Trip sharing and invitations
- [ ] Advanced route optimization
- [ ] Performance optimization
- [ ] End-to-end testing with Cypress
- [ ] Load testing and benchmarks

### Planned ⏳
- [ ] PDF export functionality
- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Advanced analytics
- [ ] Booking integration
- [ ] Machine learning for better recommendations

---

## 🐛 Troubleshooting

### Common Issues

**Backend won't start?**
- Ensure MongoDB Atlas connection string is correct
- Check Java 17 is installed: `java -version`
- Verify Maven is installed: `mvn -version`
- Check port 8080 is not in use

**Frontend shows blank page?**
- Ensure backend is running on :8080
- Check browser console for errors (F12)
- Clear browser cache: `Ctrl+Shift+Delete`
- Verify npm dependencies installed: `npm install`

**API calls failing?**
- Check JWT token in localStorage (F12 → Application tab)
- Verify CORS configuration allows frontend domain
- Check backend logs for detailed error messages
- Ensure all API keys are set in `application.properties`

👉 **[View Full Troubleshooting Guide →](./docs/TROUBLESHOOTING.md)**

---

## 📝 Contributing

### Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** (code, tests, docs)

3. **Commit with clear messages**
   ```bash
   git commit -m "feat: add new feature description"
   ```

4. **Push and create Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Code review** — At least 2 team members approve

6. **Merge to `develop` branch**

7. **Weekly merge to `main`** after all tests pass

### Coding Standards

- **Backend**: Follow Google Java Style Guide
- **Frontend**: Use Prettier for formatting, ESLint for linting
- **Commits**: Use conventional commits (feat:, fix:, docs:, test:)
- **Testing**: 80%+ code coverage target
- **Documentation**: Update README for new features

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- **PAF-IAST Department** for project support
- **Google Gemini API** for AI capabilities
- **OpenWeatherMap** for weather data
- **OpenStreetMap & Leaflet.js** for mapping
- **MongoDB Atlas** for database infrastructure
- **Vercel & Render** for free hosting tiers

---

## 📞 Contact & Support

**Questions?** Reach out to:
- **Project Lead**: Hamza Rafique (@hamza-rafique)
- **Tech Lead**: Hamza Nadir (@hamza-nadir)
- **Create an Issue**: https://github.com/your-org/smarttrip-ai/issues

---

## 🎉 Getting Started

1. **Read the docs** — Start with [PROJECT_PROPOSAL.md](./PROJECT_PROPOSAL.md)
2. **Setup locally** — Follow [SETUP.md](./SETUP.md)
3. **Explore the code** — Check [ARCHITECTURE.md](./ARCHITECTURE.md)
4. **Join the team** — Check [TEAM.md](./TEAM.md) for communication channels

**Let's build something amazing together! 🚀**

---

**Last Updated**: May 3, 2026  
**Version**: 1.0  
**Status**: Active Development  
**Semester**: Spring 2026 (PAF-IAST)
