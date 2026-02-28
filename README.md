# Feedback System

## Overview

A full-stack feedback management application designed for users to submit comments about various services or facilities. Administrators can review, manage, and analyze feedback through a specialized dashboard.

## Features

### Backend

- User registration and login with JWT authentication.
- Role-based access control (regular user vs. admin).
- CRUD operations for feedback entries.
- Admin activity logging and dashboard statistics (total users, feedback counts, average ratings, etc.).
- Protected routes with middleware for authentication and authorization.

### Frontend

- React-based single-page application built with Vite.
- Authentication pages for login and registration with role selection.
- User dashboard for creating and viewing personal feedback.
- Admin dashboard displaying key statistics and access to all feedback.
- Reusable components and protected routes based on user roles.

## Tech Stack

- **Backend:** Node.js, Express, MySQL (using mysql2).
- **Frontend:** React, React Router, Vite, ESLint.
- **Authentication:** JWT (jsonwebtoken) and bcryptjs for password hashing.
- **Miscellaneous:** dotenv for environment management, multer for file handling (if used), cors.

## Setup Instructions

### Backend

1. Navigate to the backend folder:
   ```bash
   cd BACKEND
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` (if provided) or include:
   ```env
   DB_HOST=your_db_host
   DB_USER=your_db_user
   DB_PASS=your_db_password
   DB_NAME=your_db_name
   JWT_SECRET=your_jwt_secret
   ADMIN_SECRET=your_admin_secret
   ```
4. Set up the database using `Config/schema.sql`.
5. Start the server in development mode:
   ```bash
   npm run dev
   ```

### Frontend

1. Navigate to the frontend project:
   ```bash
   cd FRONTEND/feedback
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the local Vite server (usually `http://localhost:5173`).

## Environment Variables

Both backend and frontend may rely on environment variables such as:

- `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME` – database connection
- `JWT_SECRET` – key used for signing tokens
- `ADMIN_SECRET` – secret code for registering admins

## Database

The SQL schema for required tables is located in `BACKEND/Config/schema.sql`. Use this file to initialize your MySQL database.

## API Endpoints

Here are some of the key API routes exposed by the backend:

- POST `/api/users/register` – register a new user (admin registration requires admin secret).
- POST `/api/users/login` – authenticate and receive a JWT token.
- GET `/api/users` – retrieve all users (admin only).
- GET `/api/users/:id` – retrieve user by ID.
- PUT `/api/users/:id` – update a user.
- DELETE `/api/users/:id` – delete a user.
- GET `/api/feedback` – retrieve feedback (admin sees all, users see their own).
- POST `/api/feedback` – create new feedback.
- PUT `/api/feedback/:id` – update feedback.
- DELETE `/api/feedback/:id` – delete feedback.
- GET `/api/admin/stats` – dashboard statistics (admin only).

## Contributing

Feel free to fork the repository, create issues, and submit pull requests. Ensure any new code follows the existing style and is properly tested.

## License

This project is open-source and available under the MIT License.
