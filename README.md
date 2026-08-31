# Healthcare Appointment System

A full-stack healthcare appointment management system for patients, doctors, and administrators, featuring appointment scheduling, medical records, notifications, authentication, and role-based access control.

## Features

### Patient

* Register and log in securely
* Book and manage appointments
* View medical records
* Receive notifications

### Doctor

* Manage appointment availability
* View and manage appointments
* View patient records
* Create and manage medical records
* Receive notifications

### Administrator

* Manage users and roles
* Manage appointments
* View appointment details
* Access administrative dashboard

## Technology Stack

**Frontend**

* React
* Vite
* JavaScript
* Tailwind CSS
* Material UI
* React Router
* Axios

**Backend**

* Node.js
* Express.js
* REST API
* JWT Authentication
* Role-Based Authorization

**Database**

* PostgreSQL
* Prisma ORM

## Getting Started

### Prerequisites

* Node.js
* npm
* PostgreSQL

### Clone the Repository

```bash
git clone https://github.com/swatisanghai/HealthcareappointmentSystem.git
cd HealthcareappointmentSystem
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder and configure your PostgreSQL database connection and JWT secret.

Then run:

```bash
npx prisma migrate dev
npm run dev
```

### Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The application will be available at the local development URL provided by Vite.

## Security

* JWT-based authentication
* Role-based access control
* Secure password hashing
* Protected API routes
* Environment variables for sensitive configuration

## Future Enhancements

* Email and SMS appointment reminders
* Advanced appointment search and filtering
* Doctor profile management
* Enhanced notification preferences
* Cloud deployment

## About

Developed as a full-stack software development project demonstrating experience with React, Node.js, Express, PostgreSQL, Prisma, REST APIs, authentication, and role-based access control.
