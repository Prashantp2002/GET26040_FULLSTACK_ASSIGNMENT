# Insurance Policy Management System

A full-stack **Insurance Policy Management System** built using the **MERN Stack** (MongoDB, Express.js, React, Node.js). The application provides separate **Admin** and **Agent** portals for managing insurance policies, customers, and agents through secure role-based authentication.

---

## Features

### Admin Module
- Secure Admin Login
- Dashboard with business statistics
- Create and Manage Agents
- View Agent Details
- Activate / Deactivate Agents
- View and Manage Customers
- View Customer Details
- Manage Insurance Policies

### Agent Module
- Secure Agent Login
- Dashboard
- Customer Management (Create, View, Update)
- Issue Insurance Policies
- View Customer Policies

---

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Hook Form

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Cookie Parser

---

## Project Structure

```text
insurance-policy-management/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── scripts/
│   │   └── seed.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

---

# Installation

## 1. Clone the Repository

```bash
git clone <repository-url>
cd GET26040_FULLSTACK_ASSIGNMENT
```

---

## 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the **backend** folder using the values below.

```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/insurance_policy_db

JWT_SECRET=your_jwt_secret_here

COOKIE_EXPIRY_MINUTES=15

CLIENT_ORIGIN=http://localhost:5173
```

---

## 3. Seed Demo Users

Run the following command to create demo Admin and Agent accounts.

```bash
npm run seed
```

---

## 4. Start Backend

```bash
npm run dev
```

Backend will run at:

```
http://localhost:5000
```

---

## 5. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

# Demo Login Credentials

## Admin

| Field | Value |
|-------|-------|
| Email | `admin@insurance.com` |
| Password | `Admin@123` |

---

## Agent

| Field | Value |
|-------|-------|
| Email | `priya.agent@insurance.com` |
| Password | `Agent@123` |

---

# Available Modules

## Authentication
- Admin Login
- Agent Login
- JWT Authentication
- Protected Routes
- Role-Based Authorization

---

## Admin Module

- Dashboard
- Agent Management
- Agent Details
- Customer Management
- Customer Details
- Policy Management
- Activate / Deactivate Agents

---

## Agent Module

- Dashboard
- Customer Management
- Customer Details
- Edit Customer
- Issue Policy
- Customer Policy History

---

# API Overview

## Authentication

```http
POST   /api/auth/login
GET    /api/auth/me
POST   /api/auth/logout
```

## Admin

```http
GET     /api/admin/dashboard

GET     /api/admin/agents
POST    /api/admin/agents
GET     /api/admin/agents/:id
PATCH   /api/admin/agents/:id/status

GET     /api/admin/customers
GET     /api/admin/customers/:id

GET     /api/admin/policies
PATCH   /api/admin/policies/:id/status
```

## Agent

```http
GET     /api/agent/dashboard

GET     /api/agent/customers
POST    /api/agent/customers

GET     /api/agent/customers/:id
PUT     /api/agent/customers/:id

POST    /api/agent/customers/:id/policies
GET     /api/agent/customers/:id/policies
```

---

# Security Features

- JWT Authentication
- Password Hashing using bcryptjs
- HTTP Only Cookies
- Protected Routes
- Role-Based Access Control
- Secure Password Storage

---

# Environment Variables

Create a `.env` file inside the **backend** folder.

```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/insurance_policy_db

JWT_SECRET=your_jwt_secret_here

COOKIE_EXPIRY_MINUTES=15

CLIENT_ORIGIN=http://localhost:5173
```

---

# Author

**Prashant Prajapati**

---

# License

This project was developed as part of a **Full Stack Development Assignment**.
