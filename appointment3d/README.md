# AppointX 3D - Online Appointment Website

A premium 3D animated appointment booking system for doctors, hair salons, companies, dentists, spas, fitness, legal and banking appointments.

## Features

- 3D animated landing page with premium glassmorphism UI
- Navbar with login button
- Only logged-in users can create appointments
- User profile section with name, photo initials, email, DOB and mobile number
- Category suggestions on landing screen
- Home search bar and category dropdown
- Provider listing inside selected category
- Appointment form with name, mobile number, email and category
- Token generation with date, time and month
- Appointment status update: created, pending and done
- Category-wise appointment history
- Rating and feedback system
- Review form and testimonial section
- Instant appointment option using mock prepayment
- Large dummy provider and appointment data
- Frontend: Next.js + TypeScript
- Backend: Python FastAPI
- Database: MongoDB using Motor async driver

## Project Structure

```text
appointment3d/
  frontend/        Next.js TypeScript app
  backend/         FastAPI app with MongoDB routes
  docker-compose.yml
  README.md
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open: `http://localhost:3000`

## Run Backend

Start MongoDB first, or use Docker Compose.

```bash
cd backend
python -m venv venv
venv\Scripts\activate     # Windows
# source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at: `http://localhost:8000`

API docs: `http://localhost:8000/docs`

## Seed Dummy Data

```bash
cd backend
python -m app.seed
```

## Run MongoDB with Docker

```bash
docker compose up -d mongo
```

## Demo Login

The frontend demo accepts any login details. The backend has real register/login routes if you want to connect the frontend forms fully.

## Environment Files

Copy examples:

```bash
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```
