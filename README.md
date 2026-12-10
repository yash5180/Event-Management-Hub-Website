# EventHub – Event Management Platform

<p align="center">
  <strong>A Full-Stack Event Management & Registration Platform</strong>
</p>

<p align="center">
  A platform to create, discover, manage, and register for events.
</p>

## Live Application

- **Frontend:** https://eventhub-frontend-beta.vercel.app/
- **Backend:** https://eventhub-backend-zoz2.onrender.com
- **GitHub Repository:** https://github.com/yash5180/Event-Management-Hub-Website

## Project Overview

EventHub is a full-stack event management and registration platform designed to simplify event creation, discovery, and management.

The platform allows organizers to create and manage events through a dashboard, configure ticket categories and prices, and publish events for participants. Users can explore available events, search for events, view event details, and manage their bookings.

The application is built using React.js, NestJS, TypeScript, PostgreSQL, and TypeORM.

## Features

### 1. Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only cookie-based authentication.
- Protected backend routes.

### 2. Event Management
- Create new events.
- View all available events.
- Search events.
- View individual event details.
- Edit existing events.
- Manage personal events through the dashboard.

### 3. Ticket Management
- Create multiple ticket categories.
- Configure ticket prices.
- Set ticket quantities.
- Display available ticket information.

### 4. Booking and Registration
- Event participant registration.
- Ticket selection and booking.
- Booking and booking-item management.

### 5. Dashboard
- Dedicated event management dashboard.
- View events created by the logged-in user.
- Access event editing functionality.
- Manage existing events.

### 6. User Interface
- Responsive interface.
- Reusable React components.
- Event cards and previews.
- Form-based event creation and editing.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Frontend programming |
| CSS Modules | Component styling |
| Material UI | UI components |
| Axios | HTTP requests |
| React Router | Frontend routing |
| Redux Toolkit | State management |
| Node.js | JavaScript runtime |
| NestJS | Backend framework |
| TypeScript | Backend programming |
| TypeORM | Database ORM |
| PostgreSQL | Relational database |
| JWT | Authentication |
| bcrypt | Password hashing |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Neon PostgreSQL | Cloud database |

## Project Structure

```text
Event-Management-Hub-Website/
│
├── EventHub-Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── css/
│   │   ├── images/
│   │   ├── redux/
│   │   ├── api/
│   │   └── App.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── EventHub-Backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── user/
│   │   ├── event/
│   │   ├── ticket_type/
│   │   ├── booking/
│   │   ├── booking-item/
│   │   ├── migrations/
│   │   ├── app.module.ts
│   │   ├── data-source.ts
│   │   └── main.ts
│   ├── .env.example
│   └── package.json
│
├── docs/
│   └── database-erd.png
│
├── screenshots/
│   ├── CreateEventModal.png
│   ├── DashboardPage.png
│   ├── HomePage.png
│   ├── HomePage2.png
│   ├── LoginPage.png
│   ├── MyEventsPage.png
│   ├── SearchEventPage.png
│   ├── SignUpPage.png
│   ├── StartPage.png
│   ├── ViewAllEvent.png
│   └── ViewDetailsPage.png
│
└── README.md
```

## Application Screenshots

### Start Page
![Start Page](screenshots/StartPage.png)

### Home Page
![Home Page](screenshots/HomePage.png)

### Home Page – Alternative View
![Home Page 2](screenshots/HomePage2.png)

### Login Page
![Login Page](screenshots/LoginPage.png)

### Signup Page
![Signup Page](screenshots/SignUpPage.png)

### Dashboard
![Dashboard](screenshots/DashboardPage.png)

### Create Event
![Create Event](screenshots/CreateEventModal.png)

### My Events
![My Events](screenshots/MyEventsPage.png)

### Search Events
![Search Events](screenshots/SearchEventPage.png)

### View All Events
![View All Events](screenshots/ViewAllEvent.png)

### Event Details
![Event Details](screenshots/ViewDetailsPage.png)

## Database Schema

EventHub uses PostgreSQL as its relational database and TypeORM for database management.

The main database tables are:

| Table | Description |
|---|---|
| users | Stores user account information |
| events | Stores event details |
| ticket_type | Stores ticket categories, prices, and quantities |
| bookings | Stores booking information |
| bookingitems | Stores individual booking items |
| migrations | Tracks executed database migrations |

### Entity Relationship Diagram

![EventHub Database ER Diagram](docs/database-erd.png)

Database schema changes are managed using TypeORM migrations. Automatic schema synchronization is disabled.

## Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- PostgreSQL or a Neon PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yash5180/Event-Management-Hub-Website.git

cd Event-Management-Hub-Website
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd EventHub-Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` and configure the database connection and required credentials.

Run database migrations:

```bash
npm run migration:run
```

Start the backend development server:

```bash
npm run start:dev
```

The backend runs locally on:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd EventHub-Frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example`.

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Environment Variables

### Backend

Create `EventHub-Backend/.env`.

The backend uses the following configuration variables:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Only configure variables required by the corresponding application features.

### Frontend

Create `EventHub-Frontend/.env`.

```env
VITE_API_URL=http://localhost:3000
```

For the deployed application, the frontend uses the deployed backend URL instead.

**Important:** Never commit actual `.env` files, passwords, API secrets, database credentials, or JWT secrets to GitHub. Use the `.env.example` files as configuration templates.

## API Modules

The NestJS backend follows a modular architecture.

| Module | Responsibility |
|---|---|
| Auth | User registration and authentication |
| User | User management |
| Event | Event creation, retrieval, searching, and editing |
| Ticket Type | Ticket category management |
| Booking | Booking management |
| Booking Item | Individual booking item management |

### Main Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate an existing user |

Other event, ticket, and booking endpoints are organized within their respective backend modules.

## Deployment Architecture

The application is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |

The React frontend communicates with the NestJS backend through Axios. The backend connects to PostgreSQL using TypeORM.

Production environment variables are configured through the respective deployment platforms rather than committed to the repository.

## Security

- Passwords are hashed using bcrypt before storage.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Protected backend routes.
- Environment variables for sensitive configuration.
- Server-side request validation.
- Database schema managed through migrations.

## Testing

The following application workflows have been tested on the deployed application:

- User registration and login.
- Event creation and publishing.
- Event discovery and searching.
- Viewing event details.
- Ticket category management.
- Participant registration and booking.
- Dashboard and personal event management.

## Assumptions and Design Decisions

- Each registered user manages events associated with their own account.
- Event information is stored in PostgreSQL.
- Ticket categories belong to individual events.
- The backend handles authentication and event data access.
- Database schema changes are managed through migrations.

## Known Limitations and Future Improvements

Potential future improvements include:

- Advanced event landing page builder.
- Dynamic registration form builder.
- Automated registration confirmation emails.
- Participant management and CSV export.
- Event analytics and registration charts.
- QR-code-based event tickets.
- Platform administration dashboard.

## Demo Video

Add your 3–5 minute application demonstration video here:

https://drive.google.com/file/d/1u_QjDh6rnzz_-DL7qrsi_nMd9tU2zr3U/view?usp=drive_link

## Test Credentials

For reviewer access, provide a dedicated test account after creating it in the deployed application:

- Email: test02@gmail.com
- Password: 12345678

Do not publish your personal account credentials or production secrets.

## Author

**Yash Arora**

BE – Computer Science and Engineering

GitHub: https://github.com/yash5180

Project Repository: https://github.com/yash5180/Event-Management-Hub-Website

---

## License

Developed as part of a full-stack development hiring assignment for Addon Shareware Private Limited.
