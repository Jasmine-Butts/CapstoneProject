# CSC 490 Senior Capstone Project
## Title
READSCAPE

## Team Members
Hiwete Teshale
Huda Abu-Khass
Jasmine Butts

## About Readscape
Readscape is a web-based reading management and social discovery application that helps readers organize their books, track reading progress, and connect with other readers. Our group chose this project because book recommendations and reading records are often scattered across notes, screenshots, social media, and other applications. This makes it difficult to remember what to read next or understand how reading habits change over time. A centralized system can make reading easier to manage and provide motivation for both frequent readers and people who want to read more consistently. 

Our goal was to create a single platform where users can discover books, maintain a personal library, separate books into Want to Read, Currently Reading, and Finished categories, and view their progress. Readscape also allows readers to set goals, find friends, participate in book clubs, and ask an AI reading assistant for book suggestions or literary information. The dashboard brings the main features together instead of requiring users to navigate between unrelated tools. 

### Problem Statement
Readers often struggle to manage their reading habits across multiple platforms. Book lists, reading progress, recommendations, and community interactions are frequently scattered across different applications. 

Readscape addresses these challenges by providing a centralized platform where users can: 
- Organize their personal book collections. 
- Track reading progress and accomplishments. 
- Discover books based on personal interests. 
- Connect with other readers and reading communities. 
- Participate in reading challenges and competitions. 
- Analyze reading habits through personalized statistics. 

## Key Features
### Personal Reading Library
Organize books into personalized reading lists: 
- **Want to Read**: Books users plan to read. 
- **Currently Reading**: Books actively being read. 
- **Finished**: Books users have completed.
Additional functionality includes searching for books, saving titles, and managing reading progress. 
### Personalized AI Chatbot
Readscape integrates Google Gemini to provide intelligent reading assistance. 

Planned and implemented capabilities include: 
- Personalized book recommendations. 
- Recommendations based on reading preferences and history. 
- Conversational interactions about books and authors. 
- Reading insights and suggestions. 
- Context-aware recommendations based on user data. 
### Community & Book Clubs
Readscape aims to encourage social reading through: 
- Book club creation and membership. 
- Community discussions. 
- Reader connections and friendships. 
- Nearby book club discovery. 
- Shared reading activities. 
### Reading Analytics
Visualize personal reading activity through: - Friendly reading competitions. 
- Books completed. 
- Reading progress.  
- Reading goals.
- Genre preferences.
- Reading trends and statistics.
  
## Tech Stack
### Frontend
- React
- Javascript
- Maven
### Backend
- PostgreSQL
- Java
- Javascript
- Google Books API
- NeonDB
### Security
- Javascript
- JSON Web Token (JWT)
- Spring Boot Security
- Spring Data JPA
  
## System Architecture
<img width="1000" height="635" alt="Spring Boot Architecture Diagram" src="https://github.com/user-attachments/assets/cfa5d179-a278-45f7-b20c-5cb4fbcbe8b5" />

### Frontend
The frontend is built using React and JavaScript and provides an interactive, user-friendly interface for accessing Readscape's features. 

The frontend is responsible for: 
- User registration and login interfaces. 
- Personal reading dashboard. 
- Book searching and library management. 
- Reading progress visualization. 
- Community and book club interfaces. 
- Communication with backend REST APIs. 
- Displaying AI-generated recommendations. 
### Backend
The backend manages application logic, data processing, database operations, and external API integrations. 

The backend is responsible for: 
- Processing client requests through REST API endpoints. 
- Establishing and maintaining the PostgreSQL database connection through NeonDB. 
- Managing user information and personal reading libraries. 
- Integrating the Google Books API for book searches and metadata retrieval. 
- Supporting communication with Google Gemini. 
- Managing reading progress and analytics. 
- Maintaining data persistence and consistency. 
- Managing cached search history and cache invalidation. 
- Connect frontend pages to their corresponding backend services. 
### Security
The security layer uses Spring Security and JWT-based authentication to manage access to application resources. 

The security architecture is responsible for: 
- Authenticating users. 
- Enforcing role-based permissions. 
- Protecting restricted API endpoints. 
- Validating authentication tokens. 
- Securely managing credentials and API keys.

## Project Structure
```text
Readscape/
|
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   └── App.jsx
│   ├── package.json
│   └── ...
|
├── backend/
│   ├── src/
│   ├── package.json
│   └── ...
|
├── src/
│   └── main/
│       ├── java/
│       │   └── com/app/Readscape/
│       │       ├── controller/
│       │       ├── service/
│       │       ├── security/
│       │       ├── repository/
│       │       ├── entity/
│       │       ├── dto/
│       │       └── config/
│       └── resources/
│           └── application.properties
|
├── pom.xml
├── .env.example
├── .gitignore
└── README.md
```
## Getting Started
### Prequisites
Before running Readscape locally, ensure the following are installed or configured: 
- Node.js and npm 
- Java Development Kit (JDK) 
- Git 
- Maven or the applicable Java build tool 
- Neon PostgreSQL database 
- Google Books API access 
- Google Gemini API key
  
## Database Design
### Application Tables <br/>
<img width="836" height="912" alt="readscape_erd" src="https://github.com/user-attachments/assets/40b37cf0-d558-4a3e-a097-22c39a5afad9" /> <br/>
### Account, Security, and Catalog tables <br/>
<img width="836" height="912" alt="readscape_erd (1)" src="https://github.com/user-attachments/assets/02297ab6-3852-4bc3-af19-b92f32a8caad" /> <br/>

## Authentication & Security
Readscape implements authentication and role-based authorization to protect user accounts and application resources.
### Authentication
The system uses Spring Security and JSON Web Tokens (JWT). 

The authentication workflow is designed to: 
- Receive user credentials. 
- Validate the submitted credentials. 
- Generate an authentication token. 
- Return the token to the client. 
- Validate the token for protected requests. 
- Apply authorization rules based on user roles.

### User Roles
|       ROLE       |      RESPONSIBILITIES      |
|------------------|----------------------------|
|      Readers     | Manage books, track reading<br/>activity, and participate<br/>in communities.<br/>|
|     Moderators   | Perform authorized<br/>community moderation<br/>actions.|
|   Administrators | Manage system-level<br/>administrative functions<br/>and role assignments.|

### Security Measures
- Password hashing. 
- JWT-based authentication. 
- Role-based access control.
- Protected API endpoints. 
- Spring Security authorization filters. 
- Cross-origin resource sharing (CORS) configuration. 
- Environment-based secret management. 
- Internal API authentication for service-to-service communication. 

## Testing
Readscape's testing process focuses on functionality, reliability, security, usability, and communication between application components.

### Functional Testing
- User registration and login. 
- Book searching and retrieval. 
- Adding and removing books from personal libraries. 
- Updating reading statuses. 
- Tracking reading progress. 
- Retrieving reading statistics. 
- Navigating between application pages. 
### Backend and Integration Testing
- Database connectivity. 
- Data persistence and retrieval. 
- REST API request and response handling. 
- Google Books API integration. 
- Google Gemini API integration. 
-Frontend and backend communication. 
- Search history caching and cache invalidation. 
- Error handling for invalid requests and unavailable external services. 
### Security Testing
- Authentication token validation. 
- Password hashing in database and login. 
- Unauthorized access prevention. 
- Role-based access control. 
- Protected endpoint accessibility. 
- Handling invalid or expired authentication tokens. 
### Usability Testing
- Navigation consistency. 
- Interface responsiveness. 
- Form validation and error messages. 
- Accessibility and readability. 
- Ease of managing personal reading libraries.
  
## Limitations
- Readscape has several current limitations and areas for future improvement: 
- Depends on external APIs and their availability, request quotas, and response times. 
- Book metadata accuracy depends on information provided by the Google Books API. 
- AI-generated recommendations may occasionally be inaccurate or inconsistent with user preferences. 
- Personalized recommendations may be limited for new users with minimal reading history. 
- Large-scale performance and concurrent user testing require further evaluation. 
- Automated testing coverage can be expanded. 

Future development will focus on improving scalability, recommendation accuracy, accessibility, mobile compatibility, community engagement, and overall application reliability.
