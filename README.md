# Auth App

A full-stack authentication app with React frontend and Express backend.

## Setup

### Database

1. Create MySQL database and run the schema:

```bash
mysql -u root -p < backend/schema.sql
```

Or run the SQL manually in MySQL Workbench or another client.

### Backend

```bash
cd backend
npm install
# Update backend/.env with your DB credentials and JWT_SECRET
npm start
```

Runs on http://localhost:3010

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Features

- **Register** – Create account (username, email, password)
- **Login** – Sign in with email/password, receive JWT
- **Home** – Protected page showing welcome message when logged in
- **Logout** – Clear session and redirect to login

## API Endpoints

| Method | Endpoint  | Description                    |
|--------|-----------|--------------------------------|
| POST   | /auth/register | Create new user             |
| POST   | /auth/login    | Login, returns JWT & user  |
