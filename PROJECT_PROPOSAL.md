# PROJECT PROPOSAL

## SmartTrip AI – An AI-Powered Trip Planner Web Application

A comprehensive web application leveraging Artificial Intelligence to simplify travel planning

**PAF-IAST — Department of Software Engineering**  
**BS Software Engineering — 6th Semester**  
**Spring 2025**

---

## 1. Project Title

**SmartTrip AI – An AI-Powered Trip Planner Web Application**

A comprehensive web application that leverages artificial intelligence to simplify travel planning by generating personalized itineraries, suggesting activities, optimizing routes, and providing smart travel recommendations.

---

## 2. Team Members

| # | Name | Registration Number | Role |
|---|------|-------------------|------|
| 1 | Hamza Rafique | B23F0001SE024 | Project Manager & Frontend Developer |
| 2 | Hamza Nadir | B23F0001SE022 | Backend Developer (Spring Boot) |
| 3 | Muhammad Ali | B23F0001SE004 | AI / API Integration Specialist |
| 4 | Ubaid Ullah Khan | B23F0241SE042 | Database & Authentication Developer |
| 5 | Wasif Ali | B23F0001SE012 | Testing & Deployment Engineer |

---

## 3. Problem Statement

Travel planning in today's digital era remains a fragmented, time-consuming, and overwhelming process. When planning a trip, travelers are forced to navigate across multiple disconnected platforms to manage various aspects of their journey, including:

- **Destination Research** across travel blogs, review sites, and forums
- **Accommodation Booking** through hotel and rental platforms
- **Activity Discovery** on separate tourism websites
- **Route Planning** using map applications
- **Budget Management** through spreadsheets or separate financial apps
- **Collaboration** with travel companions via messaging apps

### Critical Problems This Scattered Approach Creates:

1. **Information Overload**: Travelers are bombarded with excessive, unfiltered information from dozens of sources, making decision-making difficult and stressful.

2. **Lack of Personalization**: Most existing platforms provide generic recommendations that do not account for individual preferences, travel styles, dietary restrictions, mobility needs, or budget constraints.

3. **Inefficient Route Planning**: Without intelligent optimization, travelers often create itineraries with backtracking, wasted commute time, and poorly sequenced activities.

4. **Budget Uncertainty**: Without a centralized expense tracking system tied to the itinerary, travelers frequently overspend or underestimate costs, leading to financial stress during trips.

5. **Collaboration Challenges**: Group travel planning is particularly difficult because there is no unified platform where all members can contribute, edit, and agree on a shared plan in real time.

6. **Fragmented Booking Experience**: Switching between multiple apps and websites to book hotels, tickets, and activities increases the chance of errors, double bookings, and missed reservations.

### Who It Affects

This problem impacts a broad range of users, including:
- Solo travelers
- Families
- Group tourists
- Business travelers
- Digital nomads
- Travel agencies

**Industry Insight**: According to research, the average traveler visits over 38 websites before making a booking decision, highlighting the severity of fragmentation in the travel planning process.

---

## 4. Proposed Solution

**SmartTrip AI** is a full-stack web application that centralizes the entire travel planning workflow into a single intelligent platform. By integrating artificial intelligence at its core, SmartTrip AI transforms the traditionally chaotic planning process into a streamlined, personalized, and collaborative experience.

### Main Objectives

1. **Centralize Travel Planning**: Provide a unified platform where users can research, plan, organize, budget, collaborate, and book — all in one place — eliminating the need to switch between multiple applications.

2. **AI-Powered Personalization**: Leverage Google Gemini API to generate highly personalized itineraries based on user preferences such as travel style (adventure, relaxation, cultural), budget range, dietary needs, mobility requirements, group size, and trip duration.

3. **Intelligent Route Optimization**: Integrate Leaflet.js with OpenStreetMap to visualize destinations on interactive maps and optimize daily routes, minimizing travel time between locations and maximizing the number of experiences within each day.

4. **Smart Recommendations**: Use AI to provide context-aware suggestions for restaurants, attractions, hidden gems, and activities based on the user's location, time of day, weather conditions, and personal interests.

5. **Conversational Travel Assistant**: Offer an AI-powered chat assistant that allows users to ask natural language questions such as *'What should I do on a rainy day in Paris?'* and receive instant, relevant responses.

6. **Budget Management & Transparency**: Provide a built-in budget tracker that allows users to set trip budgets, allocate funds to categories, log expenses, and view real-time spending analytics.

7. **Real-Time Collaboration**: Enable trip sharing and real-time collaborative editing using Spring WebSocket (STOMP) so that group travelers can co-plan itineraries, vote on activities, and stay synchronized.

8. **Booking Integration**: Aggregate booking links from popular platforms (hotels, flights, experiences) directly within the itinerary, allowing users to make reservations without leaving the application.

9. **Weather-Aware Planning**: Integrate real-time and forecast weather data into itineraries so users can plan outdoor/indoor activities accordingly and receive proactive notifications about weather changes.

10. **Accessibility & Responsiveness**: Design the application with a responsive, mobile-friendly interface accessible to users with varying levels of technical expertise across different devices.

### How It Works (User Flow)

1. User signs up and creates a profile with travel preferences (JWT-authenticated via Spring Security)
2. User creates a new trip by specifying destination, dates, budget, and interests
3. The AI engine (Google Gemini API) generates a personalized itinerary with day-by-day plans
4. User customizes the itinerary using drag-and-drop, manual edits, or AI chat suggestions
5. The system provides smart recommendations and route optimization on an interactive Leaflet.js map
6. User tracks expenses against the set budget in real time via the Spring Boot backend
7. User shares the trip with companions; collaborative editing is powered by Spring WebSocket
8. User accesses booking links and weather updates directly from the dashboard
9. User exports or prints the finalized itinerary as a PDF (generated server-side via iText)

---

## 5. Key Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | **Secure User Authentication & Profile Management** | Users register, log in, and manage profiles using Spring Security with JWT tokens. Profiles store travel preferences, past trips, and personal settings. Supports email/password and Google OAuth2 login. |
| 2 | **Trip Creation, Editing & Centralized Dashboard** | Users create multiple trips with destination(s), travel dates, and preferences. A centralized dashboard displays upcoming, ongoing, and past trips with options to edit, delete, or duplicate itineraries. |
| 3 | **AI-Based Personalized Itinerary Generation** | Using the Google Gemini API, the system generates complete day-by-day itineraries tailored to the user's interests, budget, travel style, group size, and trip duration. Users can regenerate or fine-tune suggestions with a single click. |
| 4 | **Smart Recommendations Engine** | The AI engine provides context-aware recommendations for restaurants, attractions, local experiences, and hidden gems based on the user's current location, time of day, weather, and stated preferences. |
| 5 | **Interactive Route & Map Planning (Leaflet.js + OpenStreetMap)** | An embedded interactive map visualizes all planned locations per day. The system optimizes routes using OSRM to minimize travel time and provides directions, distance estimates, and travel mode options — fully open-source, no API billing required. |
| 6 | **AI Chat Assistant for Conversational Travel Support** | A built-in chat interface allows users to interact with an AI travel assistant powered by Google Gemini in natural language. Users can ask for suggestions, itinerary modifications, local tips, or general travel-related questions. |
| 7 | **Budget Management & Expense Tracking Module** | Users set an overall trip budget and allocate amounts to categories (accommodation, food, transport, activities, shopping). The module tracks planned vs. actual expenses and provides visual analytics using Chart.js charts. |
| 8 | **Booking & Reservation Link Integration** | Itinerary items integrate external booking links for hotels, flights, tours, and restaurant reservations, allowing users to access relevant booking platforms directly without leaving the application. |
| 9 | **Trip Sharing & Real-Time Collaboration** | Users invite travel companions via email or shareable links. Collaborators can view, edit, and comment on the itinerary in real time using WebSocket (STOMP over SockJS), facilitating seamless group planning. |
| 10 | **Weather Integration & Notifications System** | Real-time and 5-day forecast weather data (OpenWeatherMap API free tier) is displayed alongside daily itineraries. Users receive proactive notifications about significant weather changes that may affect planned activities. |
| 11 | **Trip Export & Offline Access** | Users export finalized itineraries as PDF documents for offline access during travel. Exports include day-wise plans, maps, booking confirmations, budget summaries, and important contact information (generated via iText/JasperReports on the backend). |
| 12 | **Responsive & Mobile-Friendly Design** | The entire application is built with a responsive design using React.js and Tailwind CSS, ensuring a seamless and consistent experience across desktops, tablets, and mobile devices. |

---

## 6. Technology Stack

The following technology stack has been selected with a focus on **cost-effectiveness** (all free tiers), **scalability**, and **academic learning value**. The backend has been migrated from Node.js/Express to Java Spring Boot to align with enterprise standards, provide stronger type safety, and leverage native WebSocket and Spring Security support.

| Category | Technology | Justification |
|----------|-----------|--------------|
| **Frontend** | React.js (v19) | A widely adopted, component-based JavaScript library ideal for building dynamic and responsive single-page applications. Its virtual DOM ensures fast rendering with an extensive ecosystem of libraries. |
| **CSS Framework** | Tailwind CSS (v4) | A utility-first CSS framework enabling rapid UI development with consistent styling. Fully open-source and produces highly optimized production builds. |
| **Frontend Tooling** | Vite (v8) | A modern, blazingly-fast build tool and development server that provides hot module replacement (HMR) and optimized production builds for React applications. |
| **Backend** | Java Spring Boot (v3.5) | Spring Boot provides a production-ready, convention-over-configuration framework for building RESTful APIs. Combined with Spring Security, Spring Data MongoDB, and WebSocket support, it offers a robust, scalable, and enterprise-grade backend with strong type safety and extensive community support. |
| **Backend Runtime** | Java 17 (OpenLogic/LTS) | Long-term support JDK with modern language features, improved performance, and enterprise-grade reliability. |
| **Build Tool** | Maven (v3.8+) | Apache Maven is the standard Java build and dependency management tool. Used to manage Spring Boot dependencies, run tests, and package the application as an executable JAR. |
| **Data Access** | Spring Data MongoDB | Spring Data MongoDB provides a powerful repository abstraction layer over MongoDB, eliminating boilerplate code while supporting complex queries and flexible document structures. |
| **Database** | MongoDB Atlas (Free Tier) | MongoDB's document-oriented NoSQL structure is well-suited for storing flexible and hierarchical travel data. The free tier provides 512 MB storage with a 3-node replica set, which is sufficient for the project scope. |
| **Authentication** | Spring Security + JWT | Spring Security provides enterprise-grade security with JWT-based stateless authentication, role-based access control, and OAuth2 integration for Google sign-in — without any third-party auth service dependency. |
| **JWT Library** | io.jsonwebtoken (jjwt v0.12.6) | A production-grade JWT library providing secure token generation, validation, and claims processing. |
| **AI Engine** | Google Gemini API (Free Tier) | Provides powerful AI capabilities for itinerary generation, smart recommendations, and conversational chat assistance. The free tier offers 60 requests/min and 1,500 requests/day — sufficient for development and demonstration. |
| **Maps & Geolocation** | Leaflet.js (v5.0) + OpenStreetMap | Leaflet.js is a lightweight, open-source JavaScript library for interactive maps. Combined with OpenStreetMap, it provides mapping, markers, routing, and geolocation features without any API key or billing requirements. |
| **Route Optimization** | OSRM (via OpenStreetMap) | A free, open-source routing engine providing driving, walking, and cycling directions. Integrates seamlessly with Leaflet.js and OpenStreetMap for route optimization. |
| **Weather Data** | OpenWeatherMap API (Free) | Provides reliable real-time weather data and 5-day forecasts for any global location. Free tier allows 1,000 API calls per day — sufficient for development and moderate usage. |
| **Real-Time Comms** | WebSocket (STOMP + SockJS) | Spring Boot natively supports WebSocket with STOMP messaging protocol and SockJS fallback, enabling real-time bidirectional communication for collaborative trip editing — no additional library required. |
| **HTTP Client** | Spring WebClient / RestTemplate | Spring's modern HTTP client for making synchronous and asynchronous API calls to external services (Gemini, Weather API). |
| **Charts & Analytics** | Chart.js (v4.0) | Free, open-source charting library used on the frontend for visualizing budget analytics, expense breakdowns, and spending trends. |
| **Icons** | Lucide React (v1.14) | A modern, consistent icon library with 500+ hand-crafted React components for intuitive UI elements. |
| **API Testing** | Postman + JUnit 5 + Mockito | Postman for manual API endpoint testing. JUnit 5 and Mockito for unit and integration testing of Spring Boot service and controller layers. |
| **API Documentation** | springdoc-openapi (Swagger UI) | Automatic API documentation generation with interactive Swagger UI, eliminating the need to maintain documentation manually. |
| **Frontend Hosting** | Vercel (Free Tier) | Optimized hosting for React.js applications with automatic CI/CD deployments from GitHub, global CDN distribution, and an excellent free tier. |
| **Backend Hosting** | Render (Free Tier) | Developer-friendly cloud hosting for Spring Boot backends with automatic deployments from Git repositories, environment variable support, and Docker-based deployment. |
| **Version Control** | Git + GitHub | Git provides distributed version control for tracking code changes. GitHub serves as the central repository hosting platform with branch strategies, pull requests, and code reviews. |
| **Testing** | JUnit 5, Mockito, Cypress, Vitest | JUnit 5 and Mockito handle Spring Boot unit and integration testing. Cypress and Vitest provide end-to-end and component testing for the React frontend. |

---

## 7. Project Plan & Timeline (6-Week Schedule)

### Week 1: Project Setup, Planning & Design

| Task | Responsible | Deliverables |
|------|-------------|--------------|
| Finalize project requirements and scope | Project Manager | Requirements document |
| Set up GitHub repository with branch strategy | All Members | Repository with README, .gitignore, branch rules |
| Design system architecture (React frontend, Spring Boot backend, MongoDB, APIs) | All Members | Architecture diagram |
| Create wireframes and UI/UX mockups (Figma) | Frontend Developer | Wireframes for all major screens |
| Design database schema (MongoDB collections + Spring Data entities) | Database Developer | Schema document + entity diagram |
| Set up development environments: Spring Initializr, Maven, React boilerplate | All Members | Running boilerplate for frontend and backend |
| Configure free tier accounts (MongoDB Atlas, Gemini API, OpenWeatherMap) | AI/API Specialist | All API keys configured in environment variables |

### Week 2: Core Backend & Authentication

| Task | Responsible | Deliverables |
|------|-------------|--------------|
| Initialize Spring Boot project with Maven: Web, Security, Data MongoDB, WebSocket starters | Backend Developer | Running Spring Boot server with package structure |
| Set up MongoDB Atlas free cluster and configure Spring Data MongoDB connection | Database Developer | Connected cloud database (3-node replica set) |
| Implement user registration and login APIs using Spring Security + JWT | Database & Auth Developer | Working auth endpoints (register, login, refresh token) |
| Build user profile management APIs (CRUD) with Spring Data | Backend Developer | Profile REST endpoints |
| Implement trip creation, editing, and deletion APIs (Spring REST Controllers) | Backend Developer | Trip CRUD endpoints |
| Begin frontend: React app setup, Tailwind CSS, React Router, global layout | Frontend Developer | React app with navigation and layout |
| Write Postman collection for all Week 2 APIs | Testing Engineer | Postman test collection for auth and trip APIs |

### Week 3: AI Integration & Frontend Development

| Task | Responsible | Deliverables |
|------|-------------|--------------|
| Integrate Google Gemini API in Spring Boot Service layer for itinerary generation | AI/API Specialist | Working AI itinerary generation REST endpoint |
| Build AI chat assistant backend endpoint using Gemini via Spring Service | AI/API Specialist | Chat API endpoint |
| Develop frontend: Login, Registration, and Dashboard pages | Frontend Developer | Functional auth and dashboard UI |
| Develop frontend: Trip creation form and trip detail page | Frontend Developer | Trip creation and detail views |
| Connect frontend authentication with Spring Security JWT endpoints | Frontend & Backend Developers | End-to-end auth flow working |
| Write JUnit 5 + Mockito unit tests for auth and trip service layers | Testing Engineer | Unit test suite for auth and trip services |

### Week 4: Maps, Weather, Budget & Recommendations

| Task | Responsible | Deliverables |
|------|-------------|--------------|
| Integrate Leaflet.js + OpenStreetMap for interactive maps on the frontend | AI/API Specialist | Embedded map with markers and routes |
| Implement route optimization using OSRM via Spring Boot proxy endpoint | AI/API Specialist | Optimized route display on map |
| Integrate OpenWeatherMap API via Spring Boot RestTemplate/WebClient | AI/API Specialist | Weather display on itinerary pages |
| Build budget management and expense tracking REST APIs in Spring Boot | Backend Developer | Budget CRUD and analytics endpoints |
| Develop frontend: Budget tracker with Chart.js visualizations | Frontend Developer | Budget UI with charts |
| Develop frontend: Map view and weather display components | Frontend Developer | Map and weather UI components |
| Develop frontend: AI chat interface | Frontend Developer | Chat UI with message history |
| Implement smart recommendations API using Gemini in Spring Service | AI/API Specialist | Recommendations REST endpoint |

### Week 5: Collaboration, Booking, Notifications & Integration

| Task | Responsible | Deliverables |
|------|-------------|--------------|
| Implement trip sharing and collaboration backend using Spring WebSocket (STOMP + SockJS) | Backend Developer | WebSocket config and sharing endpoints |
| Build real-time collaboration message broker for shared trip editing | Backend Developer | Real-time sync for shared trips |
| Integrate booking/reservation links within itinerary items | AI/API Specialist | Booking links on itinerary items |
| Implement server-side notifications system (weather alerts, reminders via Spring Scheduler) | Backend Developer | Notification service |
| Develop frontend: Collaboration UI, sharing modal, notifications | Frontend Developer | Collaboration and notification UI |
| Implement trip export to PDF using iText on the Spring Boot backend | Backend Developer | PDF export feature (server-generated) |
| Comprehensive API testing with Postman | Testing Engineer | Full Postman test collection |

### Week 6: Testing, Bug Fixing, Deployment & Documentation

| Task | Responsible | Deliverables |
|------|-------------|--------------|
| End-to-end testing with Cypress (all user flows) | Testing Engineer | E2E test suite with reports |
| Unit and integration testing for Spring Boot service/controller layers | Testing Engineer & Backend Developer | Full JUnit test suite with coverage report |
| Unit testing for all React frontend components | Testing Engineer & Frontend Developer | Component test suite |
| Bug identification, tracking, and fixing | All Members | Bug-free application |
| Performance optimization (Spring Boot lazy init, React code splitting, lazy loading) | Frontend & Backend Developers | Optimized application |
| Dockerize Spring Boot backend and deploy to Render (free tier) | Testing & Deployment Engineer | Live backend URL |
| Deploy React frontend to Vercel (free tier) | Testing & Deployment Engineer | Live frontend URL |
| Configure environment variables and production MongoDB Atlas connection | Database Developer | Production-ready configuration |
| Prepare project documentation (README, user guide, Swagger API docs via springdoc) | Project Manager | Complete documentation |
| Final demo preparation and presentation rehearsal | All Members | Demo-ready application |

---

## 8. Risks & Challenges

| # | Risk / Challenge | Impact | Likelihood | Mitigation Strategy |
|---|------------------|--------|-----------|-------------------|
| 1 | **Google Gemini API Rate Limits** | AI features may be temporarily unavailable if free tier limits (60 req/min, 1,500 req/day) are exceeded. | Medium | Implement response caching to avoid redundant API calls. Add request queuing and rate limiting in a Spring Boot filter. Display cached results when API limits are reached. Design fallback static recommendations. |
| 2 | **Render Free Tier Sleep Mode** | Backend server sleeps after 15 minutes of inactivity, causing slow initial response (~30-second cold start) for the Spring Boot JAR. | Medium | Implement a keep-alive ping using a free cron-job.org job. Optimize Spring Boot startup time with lazy initialization. Add frontend loading indicators to handle initial delay gracefully. |
| 3 | **MongoDB Atlas Free Tier Storage Limit** | 512 MB storage limit may be reached if data is not managed properly. | Low | Implement data cleanup policies for old/unused trips. Optimize document structure to minimize storage. Monitor Atlas dashboard. Implement pagination for large datasets. |
| 4 | **Data Security & Privacy Concerns** | User personal data, trip details, and preferences could be compromised if not properly secured. | High | Use HTTPS everywhere. Implement Spring Security with JWT for stateless, secure authentication. Validate and sanitize all inputs. Follow OWASP best practices. Store secrets in environment variables (not in source code). |
| 5 | **Real-Time Collaboration Complexity** | Synchronizing edits among multiple users in real time can introduce conflicts and bugs. | Medium | Use Spring WebSocket with STOMP for reliable message routing. Implement optimistic locking with @Version on JPA entities. Start with basic sharing and iterate toward full real-time editing. Test thoroughly with concurrent users. |
| 6 | **OpenStreetMap / OSRM Limitations** | OpenStreetMap may have less detailed data in some regions. OSRM routing may be less accurate in certain areas. | Low–Med | Test with target destinations during development. Provide manual route-editing options for users. Use Nominatim (free geocoding) with proper attribution. |
| 7 | **Tight 6-Week Timeline** | The scope is ambitious; there is a risk of incomplete features or poor quality if time is not managed well. | High | Follow agile methodology with weekly sprints and clear deliverables. Prioritize core features (MVP first). Use daily standups for progress tracking. Maintain a backlog for non-essential features. |
| 8 | **Team Member Availability & Coordination** | Conflicting schedules or uneven workload distribution may delay progress. | Medium | Assign clear roles and responsibilities. Use project management tools (Trello/Notion). Conduct weekly stand-up meetings. Maintain shared documentation on GitHub. |
| 9 | **Spring Boot Learning Curve** | Team members transitioning from Node.js/Express to Spring Boot may face a steeper initial learning curve. | Medium | Leverage existing Spring Boot experience of backend developer. Use Spring Initializr for quick bootstrapping. Follow official Spring documentation and guides. Pair-program complex service layers. |
| 10 | **Cross-Browser & Device Compatibility** | The application may behave differently across browsers and screen sizes. | Low–Med | Use Tailwind CSS for consistent responsive styling. Test on Chrome, Firefox, Safari, and Edge. Apply responsive design principles and test on mobile devices. |
| 11 | **Scope Creep** | Additional feature requests during development can derail the timeline and quality. | Medium | Strictly adhere to the approved feature list. Document new ideas in a 'Future Enhancements' backlog. Evaluate new requests against timeline feasibility before accepting. |

---

## 9. References

1. React.js Documentation – https://react.dev/
2. Tailwind CSS Documentation – https://tailwindcss.com/docs
3. Vite Documentation – https://vitejs.dev/
4. Spring Boot Documentation – https://docs.spring.io/spring-boot/docs/current/reference/html/
5. Spring Security Documentation – https://docs.spring.io/spring-security/reference/
6. Spring Data MongoDB Documentation – https://docs.spring.io/spring-data/mongodb/docs/current/reference/html/
7. Spring WebSocket Documentation – https://docs.spring.io/spring-framework/docs/current/reference/html/web.html#websocket
8. Google Gemini API Documentation – https://ai.google.dev/docs
9. MongoDB Atlas Documentation – https://www.mongodb.com/docs/atlas/
10. Leaflet.js Documentation – https://leafletjs.com/reference.html
11. OpenStreetMap – https://www.openstreetmap.org/
12. OSRM (Open Source Routing Machine) – https://project-osrm.org/
13. OpenWeatherMap API Documentation – https://openweathermap.org/api
14. springdoc-openapi (Swagger for Spring Boot) – https://springdoc.org/
15. JUnit 5 Documentation – https://junit.org/junit5/docs/current/user-guide/
16. Mockito Documentation – https://site.mockito.org/
17. Cypress E2E Testing – https://docs.cypress.io/
18. Vercel Deployment – https://vercel.com/docs
19. Render Cloud Hosting – https://render.com/docs
20. Maven Build Tool – https://maven.apache.org/guides/

---

**Document Version**: 1.0  
**Last Updated**: May 3, 2026  
**Status**: Active Development (Week 2+)
