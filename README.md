# LSPP Website Management System

A full-stack web application developed for the **Leapfrog Student Partnership Program (LSPP)**.

This project extends the original LSPP website by integrating a backend using **Node.js**, **Express.js**, and **MongoDB**. The public website dynamically fetches data from the database, while a secure admin dashboard allows administrators to manage website content through CRUD operations.

---

## Original Website

https://studentpartner.lftechnology.com/

---

## Project Overview

The project consists of two main parts:

### Public Website

A responsive website where visitors can view information about the LSPP program, mentors, student partners, resources, highlights, and testimonials.

### Admin Dashboard

A protected dashboard where administrators can add, update, and delete website content.

CRUD operations are implemented for:

- Mentors
- Student Partners
- Resources
- Highlights
- Testimonials

---

## Features

- Responsive public LSPP website
- Secure admin login using JWT authentication
- Protected admin dashboard
- Full CRUD operations for:
  - Mentors
  - Student Partners
  - Resources
  - Highlights
  - Testimonials
- MongoDB database integration (local or Atlas)
- RESTful API using Express.js
- Dynamic data fetching with Axios

---

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer (for image uploads)

---

## Project Structure

```text
lspp/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   │   ├── public/
│   │   │   ├── admin/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   └── public/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── constants/
│   │   └── ...
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation

### Prerequisites

Make sure you have the following installed:

- Node.js (v18 or higher)
- npm
- MongoDB (running locally or a MongoDB Atlas account)

### Clone the Repository

```bash
git clone <repository-url>
cd lspp
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/lspp
JWT_SECRET=your_secret_key_here
ADMIN_EMAIL=admin@lspp.com
ADMIN_PASSWORD=admin123
```

---

## Running the Project

### Start the Backend

```bash
cd backend
npm run dev
```

The backend server runs on:
```text
http://localhost:5000
```

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

The frontend development server runs on:
```text
http://localhost:5173
```

---

## Default Admin Login

Use the following credentials to access the admin dashboard:

**Login URL**
```text
http://localhost:5173/login
```

**Email**
```text
admin@lspp.com
```

**Password**
```text
admin123
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| ------ | ---------------- | ----------- |
| POST | `/api/auth/login` | Login and obtain JWT token |

### Mentors

| Method | Endpoint | Description |
| ------ | ---------------------- | ----------- |
| GET | `/api/mentors` | Get all mentors |
| POST | `/api/mentors` | Create a mentor (Admin only, image upload) |
| PUT | `/api/mentors/:id` | Update a mentor (Admin only, image upload) |
| DELETE | `/api/mentors/:id` | Delete a mentor (Admin only) |

### Students

| Method | Endpoint | Description |
| ------ | ----------------------- | ----------- |
| GET | `/api/students` | Get all student partners |
| POST | `/api/students` | Create a student partner (Admin only, image upload) |
| PUT | `/api/students/:id` | Update a student partner (Admin only, image upload) |
| DELETE | `/api/students/:id` | Delete a student partner (Admin only) |

### Resources

| Method | Endpoint | Description |
| ------ | ------------------------ | ----------- |
| GET | `/api/resources` | Get all resources |
| POST | `/api/resources` | Create a resource (Admin only, image upload) |
| PUT | `/api/resources/:id` | Update a resource (Admin only, image upload) |
| DELETE | `/api/resources/:id` | Delete a resource (Admin only) |

### Highlights

| Method | Endpoint | Description |
| ------ | ------------------------- | ----------- |
| GET | `/api/highlights` | Get all highlights |
| POST | `/api/highlights` | Create a highlight (Admin only, image upload) |
| PUT | `/api/highlights/:id` | Update a highlight (Admin only, image upload) |
| DELETE | `/api/highlights/:id` | Delete a highlight (Admin only) |

### Testimonials

| Method | Endpoint | Description |
| ------ | ---------------------------- | ----------- |
| GET | `/api/testimonials` | Get all testimonials |
| POST | `/api/testimonials` | Create a testimonial (Admin only, image upload) |
| PUT | `/api/testimonials/:id` | Update a testimonial (Admin only, image upload) |
| DELETE | `/api/testimonials/:id` | Delete a testimonial (Admin only) |

---

## Database

The project uses **MongoDB** for data storage.

Collections:

- admins
- mentors
- students
- resources
- highlights
- testimonials

---

## License

This project was developed for educational purposes as part of a web development assignment.

All original branding, assets, and content belong to their respective owners.

---

## Acknowledgements

- Leapfrog Technology
- Leapfrog Student Partnership Program
- React
- Express.js
- MongoDB
- Tailwind CSS
- Vite
