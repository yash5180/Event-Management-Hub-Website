# EventHub – Event Management & Registration Platform

A full-stack event management platform that allows organizations to create, manage, and publish events while providing users with an easy way to discover events and register for them.

Built using **React.js, NestJS, PostgreSQL, and TypeORM**.

---

## 1. Project Overview

EventHub is a full-stack web application designed to simplify event management and registration.

Organizations can create and manage events through a dedicated dashboard. The platform provides event discovery, event details, ticket categories, and event management functionality.

The project focuses on building a practical application with a structured backend, reusable frontend components, authentication, and database management.

## 2. Tech Stack

### Frontend
- React.js
- JavaScript
- CSS Modules
- Material UI
- Axios
- React Router DOM

### Backend
- Node.js
- NestJS
- TypeScript
- TypeORM
- REST APIs
- JWT Authentication

### Database
- PostgreSQL

### Development Tools
- Visual Studio Code
- Postman
- Git & GitHub
- pgAdmin

## 3. Features

### Authentication
- User registration and login.
- Password hashing.
- JWT-based authentication.
- Protected application routes.

### Event Management
- Create new events.
- View all available events.
- Search events.
- View individual event details.
- Edit existing events.
- Manage events through a dashboard.

### Ticket Management
- Create ticket categories.
- Configure ticket prices and quantities.
- Display ticket information.

### Dashboard
- Dedicated event management dashboard.
- View events created by the logged-in user.
- Access event editing functionality.
- Manage personal events.

### User Interface
- Responsive interface.
- Reusable React components.
- Event cards and previews.
- Form-based event creation and editing.

> Update this feature list to reflect the exact functionality available in your final deployed version.

## 4. Project Structure

```text
Event-Management-Hub-Website/
│
├── EventHub-Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── css/
│   │   ├── images/
│   │   ├── api/
│   │   └── App.jsx
│   ├── package.json
│   └── .env.example
│
├── EventHub-Backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── user/
│   │   ├── event/
│   │   ├── ticket_type/
│   │   ├── booking/
│   │   └── app.module.ts
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/yash5180/Event-Management-Hub-Website.git
```

```bash
cd Event-Management-Hub-Website
```

### Step 2: Backend setup

```bash
cd EventHub-Backend
npm install
```

Create a `.env` file using the `.env.example` template.

Configure your PostgreSQL database credentials and JWT secret.

Start the backend:

```bash
npm run start:dev
```

### Step 3: Frontend setup

Open another terminal:

```bash
cd EventHub-Frontend
npm install
```

Create a `.env` file using the frontend `.env.example` template.

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 6. Environment Variables

### Backend `.env.example`

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=eventhub

JWT_SECRET=your_jwt_secret
```

### Frontend `.env.example`

```env
VITE_API_URL=http://localhost:3000
```

The actual variable names must match those used in your application.

**Important:** Never commit your actual `.env` files, database passwords, JWT secrets, or API keys to GitHub.

## 7. Database

EventHub uses PostgreSQL as its relational database and TypeORM for entity management and database operations.

The database contains entities for managing users, events, ticket types, and booking-related information.

Add your final database ER diagram here:

`docs/database-erd.png`

## 8. API Overview

The backend exposes REST APIs for application functionality.

| Module | Responsibility |
|---|---|
| Authentication | Registration and login |
| Users | User information |
| Events | Create, retrieve, search and edit events |
| Ticket Types | Manage event ticket categories |
| Bookings | Manage booking-related operations |

Refer to the backend source code for the exact API routes and request formats.

## 9. Test Credentials

For evaluation, provide a demo account below.

| Field | Value |
|---|---|
| Email | Add demo email |
| Password | Add demo password |
| Account type | Organization / User |

Provide credentials for an account that has been tested and can be accessed by the reviewer.

## 10. Assumptions

- Each registered user manages events associated with their own account.
- Event data is stored in PostgreSQL.
- The backend is responsible for authentication and data access.
- Ticket categories are associated with their respective events.

## 11. Future Improvements

- Advanced landing page builder.
- Dynamic registration form builder.
- Automated registration confirmation emails.
- Participant CSV export.
- Event analytics and registration charts.
- QR-code-based event tickets.
- Platform administration dashboard.

## 12. Author

**Yash Arora**

Computer Science & Engineering Graduate

GitHub: https://github.com/yash5180

---

## License

This project was developed as part of a fresher hiring assignment for Addon Shareware Private Limited.
