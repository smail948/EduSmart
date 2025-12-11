# EduSmart API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication

### Register
- **Endpoint**: `POST /auth/register`
- **Body**:
  ```json
  {
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "STUDENT", // Optional, default: STUDENT
    "grade": "BAC_MATH" // Optional
  }
  ```
- **Response**:
  ```json
  {
    "token": "jwt_token_here",
    "user": {
      "id": "uuid",
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "STUDENT"
    }
  }
  ```

### Login
- **Endpoint**: `POST /auth/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: Same as Register.

## Content (Subjects & Lessons)

### Get All Subjects
- **Endpoint**: `GET /content/subjects`
- **Response**: Array of subjects.

### Create Subject (Admin Only)
- **Endpoint**: `POST /content/subjects`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "Mathematics",
    "gradeLevel": "BAC_MATH",
    "description": "Advanced Math",
    "icon": "math-icon"
  }
  ```

### Get Lessons by Subject
- **Endpoint**: `GET /content/lessons/:subjectId`
- **Response**: Array of lessons with summaries.

## Quizzes

### Get Quizzes by Subject
- **Endpoint**: `GET /quiz/subject/:subjectId`
- **Headers**: `Authorization: Bearer <token>`

### Submit Quiz
- **Endpoint**: `POST /quiz/submit`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "quizId": "uuid",
    "answers": {
      "question_id_1": 0, // Index of selected option
      "question_id_2": 2
    }
  }
  ```
- **Response**:
  ```json
  {
    "score": 8,
    "total": 10,
    "result": { ... }
  }
  ```

## AI Chat (SmartCoder)

### Chat
- **Endpoint**: `POST /ai/chat`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "message": "Explain the derivative of x^2",
    "context": "math lesson 1" // Optional
  }
  ```
- **Response**:
  ```json
  {
    "message": "The derivative of x^2 is 2x. This is found using the power rule..."
  }
  ```

## Admin Dashboard

### Get Stats
- **Endpoint**: `GET /admin/stats`
- **Headers**: `Authorization: Bearer <token>` (Admin only)
- **Response**:
  ```json
  {
    "counts": { "users": 100, "quizzes": 50, ... },
    "charts": { "daily": [...] }
  }
  ```
