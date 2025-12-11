# EduSmart - AI-Powered Educational Platform

## Overview
EduSmart is a comprehensive platform for Algerian middle and high school students (BEM + BAC), featuring AI tutoring, interactive quizzes, and progress tracking.

## Project Structure
- `server/`: Node.js + Express + Prisma Backend
- `client/`: Next.js + Tailwind Frontend
- `API_DOCUMENTATION.md`: API Endpoints Reference
- `BUSINESS_PLAN.md`: Business Model & Marketing Strategy
- `SmartCoder_Prompt.json`: AI System Prompt

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL Database

### 1. Backend Setup
```bash
cd server
# Install dependencies
npm install

# Setup Environment Variables
# Create .env file based on .env.example

# Database Setup
npx prisma generate
npx prisma db push

# Start Server
npm run dev
```

### 2. Frontend Setup
```bash
cd client
# Install dependencies
npm install

# Start Client
npm run dev
```

### 3. Access
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

## Features
- **SmartCoder AI**: Intelligent tutoring assistant.
- **Quizzes**: Auto-graded tests with explanations.
- **Dashboard**: Progress tracking and analytics.
- **Admin Panel**: Content management system.
