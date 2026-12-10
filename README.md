# EventHub – Event Management Platform

<p align="center">
  <strong>A Full-Stack Event Management & Registration Platform</strong>
</p>

EventHub is a full-stack web application designed to simplify event creation, discovery, and management. It allows users to create and manage events through an intuitive dashboard, explore available events, and manage ticket categories.

Built with React.js, NestJS, TypeScript, PostgreSQL, and TypeORM.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Application Screenshots](#application-screenshots)
- [Database Schema](#database-schema)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [API Modules](#api-modules)
- [Security](#security)
- [Assumptions](#assumptions)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Project Overview

EventHub provides an organized platform for managing events.

The application includes a React-based frontend and a NestJS backend connected to a PostgreSQL database.

The main objective is to provide a centralized platform where users can:

- Register and log in.
- Create and manage events.
- Explore available events.
- Search for events.
- View event details.
- Create and manage ticket categories.
- Edit existing events through a dashboard.

## Features

### Authentication
- User registration and login.
- Password hashing.
- JWT-based authentication.
- Cookie-based authentication.
- Protected backend routes.

### Event Management
- Create new events.
- View all available events.
- Search events.
- View individual event details.
- Edit existing events.
- Manage personal events through the dashboard.

### Ticket Management
- Create multiple ticket categories.
- Set ticket prices.
- Configure ticket quantities.
- Display ticket information.

### Dashboard
- Dedicated event management dashboard.
- View events created by the logged-in user.
- Access event editing functionality.
- Manage existing events.

### User Interface
- Modern and responsive interface.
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
| Node.js | JavaScript runtime |
| NestJS | Backend framework |
| TypeScript | Backend programming |
| TypeORM | Database ORM |
| PostgreSQL | Relational database |
| JWT | Authentication |
| Git & GitHub | Version control |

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

### 1. Start Page

![Start Page](screenshots/StartPage.png)

### 2. Home Page

![Home Page](screenshots/HomePage.png)

### 3. Home Page – Alternative View

![Home Page 2](screenshots/HomePage2.png)

### 4. Login Page

![Login Page](screenshots/LoginPage.png)

### 5. Signup Page

![Signup Page](screenshots/SignUpPage.png)

### 6. Dashboard

![Dashboard](screenshots/DashboardPage.png)

### 7. Create Event

![Create Event](screenshots/CreateEventModal.png)

### 8. My Events

![My Events](screenshots/MyEventsPage.png)

### 9. Search Events

![Search Events](screenshots/SearchEventPage.png)

### 10. View All Events

![View All Events](screenshots/ViewAllEvent.png)

### 11. Event Details

![Event Details](screenshots/ViewDetailsPage.png)

---

## Database Schema

EventHub uses PostgreSQL as its relational database and TypeORM for database management.

The database contains the following main tables:

| Table | Description |
|---|---|
| users | Stores user account information |
| events | Stores event details |
| ticket_type | Stores ticket categories and capacity |
| bookings | Stores booking information |
| bookingitems | Stores individual booking items |
| migrations | Tracks database migrations |

### Entity Relationship Diagram

![EventHub Database ER Diagram](docs/database-erd.png)

---

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/yash5180/Event-Management-Hub-Website.git

cd Event-Management-Hub-Website
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd EventHub-Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` and configure your PostgreSQL credentials.

Start the backend:

```bash
npm run start:dev
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend:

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

---

## Environment Variables

### Backend

Create `EventHub-Backend/.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
```

### Frontend

Create `EventHub-Frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

**Important:** Never commit actual `.env` files, passwords, database credentials, or JWT secrets to GitHub.

Use the provided `.env.example` files as configuration templates.

---

## API Modules

The NestJS backend is organized into modular components:

| Module | Responsibility |
|---|---|
| Auth | User authentication |
| User | User management |
| Event | Event creation, retrieval, searching and editing |
| Ticket Type | Ticket category management |
| Booking | Booking management |
| Booking Item | Individual booking item management |

---

## Security

- Passwords are hashed before storage.
- JWT-based authentication.
- HTTP-only cookie-based authentication.
- Protected backend routes.
- Environment variables for sensitive configuration.
- Server-side request validation.

---

## Assumptions

- Each registered user manages events associated with their own account.
- Event information is stored in PostgreSQL.
- Ticket categories belong to individual events.
- The backend handles authentication and event data access.

---

## Future Improvements

- Advanced event landing page builder.
- Dynamic registration form builder.
- Automated registration confirmation emails.
- Participant management and CSV export.
- Event analytics and registration charts.
- QR-code-based event tickets.
- Platform administration dashboard.

---

## Author

**Yash Arora**

BE – Computer Science and Engineering

GitHub: [yash5180](https://github.com/yash5180)

Project Repository: [Event Management Hub Website](https://github.com/yash5180/Event-Management-Hub-Website)

---

## License

Developed as part of a full-stack development hiring assignment for Addon Shareware Private Limited.