# 🛠️ Setup Guide

## SmartTrip AI — Complete Installation Guide

This guide provides step-by-step instructions for setting up SmartTrip AI on different operating systems.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Environment Configuration](#environment-configuration)
5. [Verification](#verification)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### System Requirements

#### All Platforms
- **Git** (version control) — https://git-scm.com/
- **Node.js** 18+ — https://nodejs.org/ (includes npm)
- **Java 17** LTS — https://adoptopenjdk.net/ or OpenLogic
- **Maven** 3.8+ — https://maven.apache.org/

#### Optional
- **Docker** — For containerized deployment
- **VSCode** or **IntelliJ IDEA** — Code editors
- **Postman** — API testing
- **MongoDB Compass** — Database visualization

### External Services (Free Tier)

1. **MongoDB Atlas** (Free Tier)
   - Sign up: https://www.mongodb.com/cloud/atlas
   - Create free cluster (512 MB storage)
   - Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/dbname`

2. **Google Gemini API** (Free Tier)
   - Sign up: https://ai.google.dev/
   - Create API key from https://aistudio.google.com/app/apikey
   - Free tier: 60 requests/min, 1,500 requests/day

3. **OpenWeatherMap API** (Free Tier)
   - Sign up: https://openweathermap.org/api
   - Create API key from dashboard
   - Free tier: 1,000 calls/day

### Recommended Development Tools

```bash
# Windows
- Visual Studio Code
- WSL2 (Windows Subsystem for Linux)
- Git Bash

# macOS
- Homebrew (package manager)
- Visual Studio Code
- Terminal.app or iTerm2

# Linux
- Visual Studio Code
- Terminal/Console
- Your package manager (apt, yum, etc.)
```

---

## Backend Setup

### Step 1: Install Java 17

#### Windows
```bash
# Download from https://www.adoptopenjdk.net/ (OpenLogic JDK 17)
# Run installer and follow instructions
# Verify installation
java -version

# Should output: openjdk version "17.0.x" LTS
```

#### macOS
```bash
# Using Homebrew
brew install openjdk@17

# Set as default (optional)
sudo ln -sfn $(brew --prefix)/opt/openjdk@17/libexec/openjdk.jdk \
  /Library/Java/JavaVirtualMachines/openjdk-17.jdk

# Verify
java -version
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install openjdk-17-jdk

# Verify
java -version
```

### Step 2: Install Maven 3.8+

#### Windows
```bash
# Download from https://maven.apache.org/download.cgi
# Extract to C:\tools\apache-maven-3.9.15
# Add to PATH:
#   Control Panel → System → Environment Variables
#   New System Variable: M2_HOME = C:\tools\apache-maven-3.9.15
#   Edit PATH: Add %M2_HOME%\bin

# Verify
mvn -version

# Should output: Apache Maven 3.9.x
```

#### macOS
```bash
# Using Homebrew
brew install maven

# Verify
mvn -version
```

#### Linux
```bash
sudo apt install maven

# Verify
mvn -version
```

### Step 3: Clone the Repository

```bash
git clone https://github.com/your-org/smarttrip-ai.git
cd smarttrip-ai
```

### Step 4: Configure Backend Environment

#### Create `application.properties`

```bash
cd backend
# File: src/main/resources/application.properties

# ====== MongoDB Connection ======
spring.data.mongodb.uri=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/smarttrip_db?retryWrites=true&w=majority

# ====== Server Port ======
server.port=8080

# ====== JWT Configuration ======
app.security.jwt.secret=your-super-secret-jwt-key-at-least-64-characters-long
app.security.jwt.expiration=86400000

# ====== Google Gemini API ======
app.gemini.api-key=your-google-gemini-api-key-here

# ====== OpenWeatherMap API ======
app.weather.api-key=your-openweathermap-api-key-here

# ====== Logging ======
logging.level.root=INFO
logging.level.com.smarttrip=DEBUG
```

#### Replace Placeholders

```bash
# MongoDB Atlas URI
# 1. Go to https://cloud.mongodb.com/
# 2. Cluster → Connect → Connect your application
# 3. Copy connection string
# Example: mongodb+srv://user:pass@cluster0.8m1ubuv.mongodb.net/smarttrip_db

# JWT Secret (generate random 64+ character string)
# Option 1: Use OpenSSL
openssl rand -base64 32

# Option 2: Online generator
# https://www.uuidgenerator.net/ (copy and concatenate)

# Google Gemini API Key
# 1. Go to https://aistudio.google.com/app/apikey
# 2. Click "Create API Key"
# 3. Copy the key

# OpenWeatherMap API Key
# 1. Sign up at https://openweathermap.org/api
# 2. Go to API keys page
# 3. Copy the default key
```

### Step 5: Build and Run Backend

```bash
# Navigate to backend directory
cd backend

# Download dependencies and compile
mvn clean install

# Run Spring Boot development server
mvn spring-boot:run

# ✅ Expected output:
# Started SmarttripAiApplication in 3.2 seconds
# Tomcat started on port 8080
# Root WebApplicationContext: initialization completed
```

#### Verify Backend is Running

```bash
# Test endpoint in another terminal
curl http://localhost:8080/swagger-ui.html

# Or open in browser:
# http://localhost:8080/swagger-ui.html
```

---

## Frontend Setup

### Step 1: Install Node.js & npm

#### Windows
```bash
# Download from https://nodejs.org/ (LTS version)
# Run installer and follow instructions
# Verify installation
node -v   # Should be 18+
npm -v    # Should be 8+
```

#### macOS
```bash
# Using Homebrew
brew install node

# Verify
node -v
npm -v
```

#### Linux
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs

# Verify
node -v
npm -v
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend

# Install all npm packages
npm install

# Expected: Takes 1-2 minutes
# You'll see: added XXX packages
```

### Step 3: Configure Frontend Environment

#### Create `.env.local` file

```bash
# File: frontend/.env.local

# API Backend URL
VITE_API_URL=http://localhost:8080

# Gemini API Key (optional for frontend)
# Note: Calls go through backend for security
```

### Step 4: Run Frontend Development Server

```bash
# Start Vite dev server
npm run dev

# ✅ Expected output:
# VITE v8.0.0 ready in XXX ms
# ➜ Local: http://localhost:5173/
# ➜ Press h to show help
```

#### Verify Frontend is Running

```bash
# Open in browser:
# http://localhost:5173

# Expected: SmartTrip AI landing page
```

---

## Environment Configuration

### Backend Environment Variables

Create `.env` file in `backend/` directory:

```bash
# MongoDB
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/smarttrip_db

# JWT
JWT_SECRET=your-super-secret-jwt-key-minimum-64-characters
JWT_EXPIRATION=86400000

# APIs
GEMINI_API_KEY=your-gemini-api-key
WEATHER_API_KEY=your-openweathermap-key

# Server
SERVER_PORT=8080
ENVIRONMENT=development
```

### Frontend Environment Variables

Create `.env.local` file in `frontend/` directory:

```bash
# API Configuration
VITE_API_URL=http://localhost:8080
VITE_API_TIMEOUT=10000

# Feature Flags
VITE_ENABLE_DEBUG=true
```

### Load Environment Variables

#### Backend (Spring Boot)

In `application.properties`:

```properties
spring.data.mongodb.uri=${MONGO_URI:default_value}
app.security.jwt.secret=${JWT_SECRET:default_secret}
app.gemini.api-key=${GEMINI_API_KEY:default_key}
app.weather.api-key=${WEATHER_API_KEY:default_key}
```

#### Frontend (Vite)

```typescript
// In your TypeScript files
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
const timeout = import.meta.env.VITE_API_TIMEOUT || '5000';
```

---

## Verification

### Checklist ✅

```bash
# 1. Backend Running
curl http://localhost:8080/swagger-ui.html
# Expected: Swagger UI page loads

# 2. Frontend Running
curl http://localhost:5173
# Expected: Landing page HTML

# 3. Database Connected
# Check browser at http://localhost:8080/swagger-ui.html
# Try GET /api/trips (should return empty array or user's trips)

# 4. API Endpoints Working
curl http://localhost:8080/api/health
# Expected: { "status": "UP" }

# 5. Frontend-Backend Communication
# Open http://localhost:5173 in browser
# Try to register new account
# Check network tab (F12) for successful requests
```

### Test API with Postman

1. Download Postman: https://www.postman.com/downloads/
2. Import collection: `postman-collection.json` (if available)
3. Test endpoints:
   - POST `/api/auth/register` — Create account
   - POST `/api/auth/login` — Login
   - GET `/api/trips` — List trips (with JWT token)

---

## Deployment

### Deploy Backend to Render

```bash
# 1. Create Render account
# https://render.com

# 2. Connect GitHub repository
# Dashboard → New Service → Web Service
# Select your GitHub repo

# 3. Configure Service
# Name: smarttrip-ai-backend
# Environment: Node (for Docker) or Java (if supported)
# Build Command: mvn clean install
# Start Command: java -jar target/smarttrip-ai.jar

# 4. Add Environment Variables
# Dashboard → Environment
# Add all from application.properties:
# - SPRING_DATA_MONGODB_URI
# - APP_SECURITY_JWT_SECRET
# - APP_GEMINI_API_KEY
# - APP_WEATHER_API_KEY

# 5. Deploy
# Click "Create Web Service"
# Render auto-deploys on git push
```

### Deploy Frontend to Vercel

```bash
# 1. Create Vercel account
# https://vercel.com

# 2. Import GitHub Repository
# Dashboard → Add New → Project
# Select your GitHub repo

# 3. Configure
# Framework Preset: Vite
# Build Command: npm run build (auto-detected)
# Output Directory: dist (auto-detected)

# 4. Add Environment Variables
# Settings → Environment Variables
# - VITE_API_URL = https://your-backend.render.com

# 5. Deploy
# Vercel auto-deploys on git push to main
```

### Verify Deployment

```bash
# Backend
curl https://smarttrip-ai-backend.render.com/swagger-ui.html

# Frontend
# Open https://smarttrip-ai-vercel.app in browser
```

---

## Troubleshooting

### Backend Issues

#### Java Not Found
```bash
# Install Java 17
# Verify PATH includes Java bin directory
java -version

# If still not found, set JAVA_HOME
# Windows: setx JAVA_HOME "C:\Program Files\Java\jdk-17"
# macOS/Linux: export JAVA_HOME=$(/usr/libexec/java_home -v 17)
```

#### Maven Not Found
```bash
# Install Maven 3.8+
mvn -version

# If not found, verify PATH or reinstall
```

#### Port 8080 Already in Use
```bash
# Find process using port 8080
# Windows: netstat -ano | findstr :8080
# macOS/Linux: lsof -i :8080

# Kill process
# Windows: taskkill /PID <PID> /F
# macOS/Linux: kill -9 <PID>

# Or change port in application.properties
# server.port=8081
```

#### MongoDB Connection Failed
```bash
# Verify connection string
# - Check username/password (special chars may need URL encoding)
# - Check cluster is running (MongoDB Atlas dashboard)
# - Check IP whitelist (Network Access in MongoDB Atlas)
# - Try connecting with MongoDB Compass to test URI

# Add IP to whitelist: https://cloud.mongodb.com/
# Security → Network Access → Add IP Address
# Allow from anywhere: 0.0.0.0/0 (development only!)
```

#### API Keys Invalid
```bash
# Verify API keys
# - Gemini: https://aistudio.google.com/app/apikey
# - OpenWeatherMap: https://openweathermap.org/

# Test with curl
curl -H "Authorization: Bearer YOUR_KEY" https://api.openweathermap.org/data/2.5/weather?q=London
```

### Frontend Issues

#### npm install Fails
```bash
# Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### Port 5173 Already in Use
```bash
# Change port in vite.config.ts
# Or kill process using port
# Windows: netstat -ano | findstr :5173
# macOS/Linux: lsof -i :5173
```

#### CORS Errors
```bash
# Verify backend CORS config in SecurityConfig.java
# Should allow frontend origin:
# .allowedOriginPatterns("http://localhost:5173")

# Check browser console (F12) for exact error
```

#### TypeScript Compilation Errors
```bash
# Rebuild
npm run build

# Or fix type issues
# Check tsconfig.json is correct
# Ensure all imports are resolvable
```

### General Troubleshooting

```bash
# 1. Clear Cache
# Frontend: npm cache clean --force, rm -rf .next dist build
# Backend: mvn clean

# 2. Restart Services
# Kill backend: Ctrl+C in terminal
# Kill frontend: Ctrl+C in terminal
# Restart both

# 3. Check Logs
# Backend logs: Terminal where mvn spring-boot:run runs
# Frontend logs: Browser console (F12)
# Network errors: F12 → Network tab

# 4. Verify Connectivity
# ping http://localhost:8080
# ping http://localhost:5173
# Test API: curl http://localhost:8080/health

# 5. Reset to Clean State
# Backend:
cd backend
mvn clean install
mvn spring-boot:run

# Frontend:
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## Next Steps

1. ✅ Setup complete!
2. 📖 Read [README.md](./README.md) for feature overview
3. 🏗️ Review [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
4. 👥 Check [TEAM.md](./TEAM.md) for team info
5. 📚 Explore [PROJECT_PROPOSAL.md](./PROJECT_PROPOSAL.md) for full spec
6. 🚀 Start developing!

---

## Support

**Issues?** Check [troubleshooting](#troubleshooting) or reach out to team members (see [TEAM.md](./TEAM.md))

---

**Last Updated**: May 3, 2026  
**Version**: 1.0  
**Status**: Active
