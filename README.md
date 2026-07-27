# EduForge — AI-Powered Learning Management System

A modern full-stack LMS built with **Next.js**, **FastAPI**, **Neon (PostgreSQL)**, and **Gemini AI**.

## Tech Stack

| Layer    | Technology                        |
| -------- | --------------------------------- |
| Frontend | Next.js, Tailwind CSS, shadcn/ui, Framer Motion |
| Backend  | FastAPI, SQLAlchemy, JWT Auth     |
| Database | Neon (PostgreSQL)                 |
| AI       | Gemini AI (Learning Assistant)    |
| Email    | SMTP (Gmail)                      |

## Features

- **Role-based dashboards** — Student & Instructor views
- **Course management** — Create, browse, enroll
- **AI Learning Assistant** — Real-time Q&A chatbot
- **Authentication** — JWT-based signup/login
- **Certificate-ready** — Course completion support
- **Email notifications** — Enrollment confirmation
- **Responsive design** — Mobile-first dark theme

## Project Structure

```
learning-management-system/
├── frontend/          # Next.js app
│   └── app/
│       ├── dashboard/ # User/instructor dashboard
│       ├── courses/   # Course detail pages
│       ├── login/     # Sign in
│       └── register/  # Sign up
└── backend/           # FastAPI server
    ├── routers/       # API endpoints
    ├── models/        # SQLAlchemy models
    ├── schemas/       # Pydantic schemas
    └── tests/         # Test suite
```

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- PostgreSQL (Neon connection string)

### 1. Backend Setup

```bash
cd backend
pip install -r requirements.txt

# Create .env file with:
# DATABASE_URL=postgresql://...
# SECRET_KEY=your-secret-key
# EMAIL_USER=your-email
# EMAIL_PASS=your-app-password

uvicorn main:app --reload
```

### 2. Frontend Setup

```bash
cd frontend
npm install

# Create .env.local:
# NEXT_PUBLIC_API_URL=http://localhost:8000

npm run dev
```

Visit **http://localhost:3000**

## API Endpoints

| Method | Endpoint                 | Description              |
| ------ | ------------------------ | ------------------------ |
| POST   | `/auth/register`         | Create account           |
| POST   | `/auth/login`            | Sign in                  |
| GET    | `/courses`               | List all courses         |
| GET    | `/courses/my`            | Instructor's courses     |
| GET    | `/courses/{id}`          | Course details           |
| POST   | `/courses/{id}/enroll`   | Enroll in a course       |
| POST   | `/courses/`              | Create course (instructor) |
| POST   | `/ai/chat`               | AI tutor chat            |

## Screenshots

> *Dark-themed UI with gradient accents, role-based dashboards, animated landing page, floating AI chat bubble, and responsive course detail views.*
