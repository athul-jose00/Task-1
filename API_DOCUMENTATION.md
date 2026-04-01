# API Documentation

## Overview

This API provides authentication and basic arithmetic operations. All arithmetic endpoints require JWT authentication.

## Base URL

```
http://localhost:3000
```

## Getting Started

### Prerequisites

- Node.js installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory with:

```
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=1h
PORT=3000
```

3. Start the server:

```bash
npm start
```

The server will start on `http://localhost:3000`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header as:

```
Authorization: Bearer <your_jwt_token>
```

---

## General Endpoints

### GET /

Check if the API is running.

**Response (200):**

```
RapidRise Task 1 API is Running
```

## Authentication Endpoints

### POST /api/auth/login

Authenticate a user and receive a JWT token.

**Request Body:**

```json
{
  "username": "admin",
  "password": "pass1234"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**

- **400 Bad Request:** Missing username or password
  ```json
  {
    "message": "Username and password are required"
  }
  ```
- **401 Unauthorized:** Invalid credentials
  ```json
  {
    "message": "Invalid credentials"
  }
  ```
- **500 Internal Server Error:** Server error
  ```json
  {
    "message": "Internal Server Error"
  }
  ```

---

## Arithmetic Endpoints

All arithmetic endpoints require authentication. Include the JWT token in the Authorization header.

### POST /api/arithmetic/add

Perform addition of two numbers.

**Headers:**

```
Authorization: Bearer <your_jwt_token>
```

**Request Body:**

```json
{
  "num1": 5,
  "num2": 3
}
```

**Success Response (200):**

```json
{
  "operation": "addition",
  "result": 8,
  "performedBy": "admin"
}
```

### POST /api/arithmetic/subtract

Perform subtraction of two numbers (num1 - num2).

**Headers:**

```
Authorization: Bearer <your_jwt_token>
```

**Request Body:**

```json
{
  "num1": 10,
  "num2": 4
}
```

**Success Response (200):**

```json
{
  "operation": "subtraction",
  "result": 6,
  "performedBy": "admin"
}
```

### POST /api/arithmetic/multiply

Perform multiplication of two numbers.

**Headers:**

```
Authorization: Bearer <your_jwt_token>
```

**Request Body:**

```json
{
  "num1": 6,
  "num2": 7
}
```

**Success Response (200):**

```json
{
  "operation": "multiplication",
  "result": 42,
  "performedBy": "admin"
}
```

### POST /api/arithmetic/divide

Perform division of two numbers (num1 / num2).

**Headers:**

```
Authorization: Bearer <your_jwt_token>
```

**Request Body:**

```json
{
  "num1": 15,
  "num2": 3
}
```

**Success Response (200):**

```json
{
  "operation": "division",
  "result": 5,
  "performedBy": "admin"
}
```

**Error Response for Division by Zero (400):**

```json
{
  "message": "Division by zero is not allowed"
}
```

### Common Error Responses for Arithmetic Endpoints

**Missing Fields (400):**

```json
{
  "message": "Both num1 and num2 are required"
}
```

**Missing or Invalid Token (401/403):**

```json
{
  "message": "Access Token missing"
}
```

```json
{
  "message": "Invalid or expired token"
}
```

**Server Error (500):**

```json
{
  "message": "Internal Server Error"
}
```

---

## Usage Examples

### 1. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "pass1234"}'
```

### 2. Perform Addition (with token)

```bash
curl -X POST http://localhost:3000/api/arithmetic/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"num1": 5, "num2": 3}'
```

---

## Notes

- All requests should have `Content-Type: application/json` header
- Numbers in arithmetic operations are converted to JavaScript numbers
- JWT tokens expire after 1 hour by default (configurable via JWT_EXPIRES_IN environment variable)
- The API runs on port 3000 by default (configurable via PORT environment variable)</content>
