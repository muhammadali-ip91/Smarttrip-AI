# 👥 Team Members & Responsibilities

## Project: SmartTrip AI – An AI-Powered Trip Planner

**Academic Institution**: PAF-IAST — Department of Software Engineering  
**Program**: BS Software Engineering — 6th Semester  
**Semester**: Spring 2025

---

## Team Roster

### 1. **Hamza Rafique** — Project Manager & Frontend Developer
**Registration Number**: B23F0001SE024

#### Responsibilities
- **Project Management**
  - Oversee project timeline and deliverables
  - Coordinate team meetings and standups
  - Risk management and escalation
  - Scope management and approval workflows
  - Documentation and reporting

- **Frontend Development**
  - Design and implement React components
  - Develop all UI pages (Login, Register, Dashboard, Trip Detail, Profile, Home)
  - Integrate Tailwind CSS design system
  - Implement client-side routing with React Router v7
  - Build responsive layouts for mobile, tablet, desktop
  - Optimize frontend performance (code splitting, lazy loading)

#### Key Deliverables
- Project charter and requirements document
- React SPA with all 6 pages functional
- Design system and component library (Tailwind CSS)
- Frontend deployment to Vercel
- User documentation and demo script

#### Technologies
- React 19, TypeScript, Vite, Tailwind CSS, React Router
- Lucide React, Chart.js, Leaflet.js

---

### 2. **Hamza Nadir** — Backend Developer (Spring Boot)
**Registration Number**: B23F0001SE022

#### Responsibilities
- **Backend Architecture & Development**
  - Design and implement Spring Boot REST API structure
  - Develop core service layer (business logic)
  - Implement Spring Data MongoDB repositories
  - Build all REST controller endpoints
  - Manage Spring Boot configuration and bean definitions
  - Performance optimization and caching strategies

- **WebSocket & Real-Time Features**
  - Configure Spring WebSocket with STOMP
  - Implement real-time collaboration endpoints
  - Build message broker for trip sharing
  - Handle concurrent user synchronization

- **Testing & Quality**
  - Write unit tests (JUnit 5, Mockito)
  - Perform integration testing
  - Debug and fix backend issues

#### Key Deliverables
- Spring Boot application (Java 17, Maven)
- Complete REST API (20+ endpoints)
- WebSocket configuration and messaging
- Unit test suite with 80%+ code coverage
- Swagger/Springdoc API documentation

#### Technologies
- Java 17, Spring Boot 3.5, Maven
- Spring Security, Spring Data MongoDB, Spring WebSocket
- JUnit 5, Mockito

---

### 3. **Muhammad Ali** — AI / API Integration Specialist
**Registration Number**: B23F0001SE004

#### Responsibilities
- **Artificial Intelligence Integration**
  - Integrate Google Gemini API for itinerary generation
  - Develop AI chat assistant backend
  - Implement smart recommendation engine
  - Optimize prompt engineering for best results
  - Handle API rate limiting and caching

- **External API Integrations**
  - OpenWeatherMap API integration (weather data)
  - Leaflet.js + OpenStreetMap integration (maps)
  - OSRM routing engine integration (route optimization)
  - Nominatim geocoding service (location search)

- **Frontend-Backend Integration**
  - Coordinate API contracts with frontend developer
  - Test API endpoints with Postman
  - Debug integration issues
  - Optimize API response handling

#### Key Deliverables
- Gemini API integration with prompt templates
- Weather integration module
- Map and route visualization
- API testing collection (Postman)
- Performance benchmarks for AI features
- API integration documentation

#### Technologies
- Google Gemini API, OpenWeatherMap API
- Leaflet.js, OpenStreetMap, OSRM
- RestTemplate/WebClient (Spring HTTP clients)
- Postman API Testing

---

### 4. **Ubaid Ullah Khan** — Database & Authentication Developer
**Registration Number**: B23F0241SE042

#### Responsibilities
- **Database Design & Management**
  - Design MongoDB schema (collections and indexing)
  - Optimize database queries and performance
  - Implement data cleanup and retention policies
  - Monitor database storage usage
  - Manage MongoDB Atlas free tier account

- **Authentication & Security**
  - Implement JWT token generation and validation
  - Build Spring Security configuration
  - Develop JwtAuthenticationFilter
  - Implement CustomUserDetailsService
  - Setup role-based access control (RBAC)

- **Database Operations**
  - Create Spring Data MongoDB repositories
  - Implement entity relationships and indexing
  - Database migration and version control
  - Backup and disaster recovery procedures

#### Key Deliverables
- MongoDB Atlas setup and configuration
- Database schema documentation with ERD
- Spring Security configuration
- JWT implementation (jjwt library)
- 10 Spring Data repositories
- Database indexing strategy
- Authentication flow documentation

#### Technologies
- MongoDB Atlas (Free Tier), 3-node Replica Set
- Spring Data MongoDB, Spring Security
- JWT (jjwt library)
- MongoDB Compass (visualization)

---

### 5. **Wasif Ali** — Testing & Deployment Engineer
**Registration Number**: B23F0001SE012

#### Responsibilities
- **Automated Testing**
  - Write end-to-end tests with Cypress
  - Create backend API test suites (Postman, JUnit)
  - Frontend component and integration testing
  - Performance and load testing
  - Test coverage reporting

- **Deployment & DevOps**
  - Deploy Spring Boot backend to Render (free tier)
  - Deploy React frontend to Vercel (free tier)
  - Configure CI/CD pipelines
  - Manage environment variables
  - Production monitoring and logging

- **Quality Assurance**
  - Test all features against requirements
  - Cross-browser and cross-device testing
  - Security testing and vulnerability checks
  - Performance optimization

#### Key Deliverables
- E2E test suite (Cypress) with 100+ test cases
- Backend API test collection (Postman, JUnit)
- Deployment documentation and runbooks
- CI/CD pipeline configuration
- Test coverage report (80%+ target)
- Production deployment URLs
- Monitoring and alerting setup

#### Technologies
- Cypress E2E Testing, JUnit 5, Mockito
- Postman API Testing
- Render (Backend Hosting), Vercel (Frontend Hosting)
- Docker, Git CI/CD
- Sentry/Datadog (monitoring)

---

## Team Structure & Communication

### Weekly Sync Meetings
- **Day**: Every Monday & Thursday
- **Duration**: 30-45 minutes
- **Format**: Video call (Zoom/Teams)
- **Agenda**: Progress updates, blockers, coordination

### Collaboration Tools
- **Repository**: GitHub (version control, PR reviews)
- **Project Management**: Trello/Notion (task tracking)
- **Communication**: Slack/Discord (instant messaging)
- **Documentation**: Google Docs/GitHub Wiki
- **Design**: Figma (UI/UX mockups)

### Code Review Process
1. Developer pushes feature branch to GitHub
2. Creates pull request with description
3. At least one team member reviews code
4. Feedback incorporated, approved, and merged to `develop`
5. Merged to `main` after testing

### Agile Sprint Planning
- **Sprint Duration**: 1 week
- **Daily Standup**: 15 minutes (async Slack updates)
- **Sprint Review**: End of week demo
- **Sprint Retrospective**: Process improvements

---

## Responsibilities Matrix

| Task | Hamza R. | Hamza N. | Muhammad A. | Ubaid U. | Wasif A. |
|------|----------|----------|-------------|----------|----------|
| **Project Management** | Lead | Support | - | - | - |
| **Frontend Development** | Lead | - | Support | - | - |
| **Backend Development** | - | Lead | Support | Support | - |
| **Database Design** | - | Support | - | Lead | - |
| **Authentication** | - | Support | - | Lead | - |
| **AI Integration** | Support | - | Lead | - | - |
| **API Integration** | Support | - | Lead | - | - |
| **Testing** | Support | Support | Support | Support | Lead |
| **Deployment** | Support | Support | - | - | Lead |
| **Documentation** | Lead | Support | - | - | Support |
| **Security Audit** | Support | - | - | Lead | Support |

---

## Contact Information

| Name | Role | GitHub | Email |
|------|------|--------|-------|
| Hamza Rafique | Project Manager & Frontend Dev | @hamza-rafique | hamza.rafique@student.edu |
| Hamza Nadir | Backend Developer | @hamza-nadir | hamza.nadir@student.edu |
| Muhammad Ali | AI / API Specialist | @muhammad-ali | muhammad.ali@student.edu |
| Ubaid Ullah Khan | Database & Auth Dev | @ubaid-khan | ubaid.khan@student.edu |
| Wasif Ali | Testing & Deployment | @wasif-ali | wasif.ali@student.edu |

---

## Knowledge Base & Skills

### Frontend Skills
- React.js, TypeScript, Tailwind CSS, Vite
- Responsive design, Component architecture
- State management (Context API), Hooks
- API integration, HTTP clients
- Testing (Jest, React Testing Library, Cypress)

### Backend Skills
- Java 17, Spring Boot 3.5, Maven
- RESTful API design, SOLID principles
- Spring Security, JWT, OAuth2
- Relational & NoSQL databases
- Unit testing, Mockito, JUnit 5
- WebSocket, real-time communication

### Database Skills
- MongoDB, schema design, indexing
- Data modeling, relationships
- Query optimization, aggregation pipelines
- Backup, recovery, monitoring

### DevOps & Deployment
- Git, GitHub, version control
- CI/CD pipelines, Docker
- Cloud hosting (Render, Vercel)
- Environment variables, secrets management

### Testing & QA
- E2E testing (Cypress)
- API testing (Postman, REST Assured)
- Unit testing (JUnit, Mockito)
- Test coverage analysis
- Performance testing

---

## Professional Development

### Training & Resources
- Spring Boot Bootcamp (Udemy/Coursera)
- React Advanced Patterns (Frontend Masters)
- MongoDB University (free tier)
- Google AI Studio (Gemini API experimentation)
- OWASP Security Best Practices

### Certifications Targeted
- AWS Associate Developer
- Spring Professional Certification
- CertifiedReactDeveloper

---

**Team Document Version**: 1.0  
**Last Updated**: May 3, 2026  
**Status**: Active Development
