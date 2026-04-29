# MERN Authentication System

A simple MERN authentication project with:

- User registration
- User login
- Password hashing with `bcryptjs`
- JWT token generation
- React frontend with separate signup and login pages

This project is suitable as a beginner-friendly full-stack authentication demo or mini project.

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Auth: JWT, bcryptjs

## Project Structure

```text
MERN_Project/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
└── README.md
```

## Features

- Create a new account with first name, last name, email, and password
- Log in with an existing account
- Store JWT token and user data in `localStorage`
- Validate required fields on both frontend and backend
- Return clear JSON success and error responses

## Prerequisites

Make sure these are installed before running the project:

- Node.js
- npm
- MongoDB Atlas or a local MongoDB instance

## Environment Variables

Create a file named `backend/.env` and add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

## Installation

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

## Run the Project

### Start the backend

From the `backend` folder:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### Start the frontend

From the `frontend` folder:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

Base route:

```text
http://localhost:5000/api/auth
```

Available endpoints:

- `POST /register` - Register a new user
- `POST /login` - Log in an existing user

## Example Request Bodies

### Register

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Important Notes

- The frontend currently calls the backend using a hardcoded API URL: `http://localhost:5000/api/auth`
- JWT token and user data are stored in `localStorage`
- There are currently no automated tests in this project

## Future Improvements

- Move the frontend API base URL to environment variables
- Add logout and protected routes
- Add form validation with stronger password rules
- Add automated tests for frontend and backend
- Add deployment instructions

## License

This project is for learning and academic use.
