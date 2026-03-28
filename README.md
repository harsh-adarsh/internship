# MERN Stack Task Management System

A full-stack, secure task management web application built as an internship assignment. This project demonstrates proficiency in building robust REST APIs, modern frontend interfaces, and implementing secure Role-Based Access Control (RBAC) using JSON Web Tokens (JWT).

## 📁 Project Structure

This repository is organized into three main directories:

- `/backend` - The Node.js and Express server handling the API, database connectivity, and authentication.
- `/frontend` - The React application (bootstrapped with Vite) containing the user interface.
- `/docs` - Contains the exported Postman collection JSON file for testing the API endpoints.

## 🛠 Tech Stack

- **MongoDB Atlas**: Cloud NoSQL database for flexible data storage.
- **Express.js**: Backend web application framework for Node.js.
- **React (Vite)**: Fast, modern frontend library with Context API for state management.
- **Node.js**: JavaScript runtime environment powering the backend.
- **Tailwind CSS**: Utility-first CSS framework for a custom, clean UI design.

## ✨ Key Features

- **Secure User Authentication**: Encrypted password storage using `bcrypt` and stateless session management via JWT.
- **Role-Based Access Control (RBAC)**: Distinct permissions for `user` and `admin` roles. 
  - *Users* can only view and manage their personal tasks.
  - *Admins* have a global workspace to view and moderate tasks from all users.
- **Full CRUD Operations**: Users can seamlessly Create, Read, Update, and Delete tasks.
- **RESTful API Architecture**: Logically organized endpoints (`/api/auth`, `/api/tasks`) designed to cleanly support future API Versioning workflows.
- **Responsive & Minimalist UI**: Clean dashboard interface completely handcrafted without relying on heavy UI component libraries.

## 🚀 Setup Instructions

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js installed
- A MongoDB Atlas account (or local MongoDB server)

### 1. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   - Locate the `.env.example` file and rename it to `.env` (or create a new `.env` file).
   - Open `.env` and paste your specific MongoDB Atlas connection string along with a `JWT_SECRET`:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/taskapp?retryWrites=true&w=majority
   JWT_SECRET=supersecretjwtkey_change_me_in_production
   ```
4. Start the server:
   ```bash
   node server.js
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173/`.

## 📖 API Documentation

The complete API documentation is available as a Postman collection. 
Navigate to the `/docs` folder within the project and import the JSON file directly into your Postman workspace to easily explore and test all available endpoints.

---

## 🏗 Scalability & Future Improvements

While this architecture serves perfectly as a foundational application, bridging it to a production-grade enterprise system requires strategic scaling techniques. Here is my approach to scaling this system as traffic grows:

1. **Database Indexing**: As the `tasks` collection scales linearly to millions of documents, querying user-specific data will naturally slow down. I would assign Mongoose Indexes to key queried fields (e.g., `Task.index({ user: 1, status: 1 })`) to perform searches exponentially faster.
2. **Redis Caching**: To reduce redundant MongoDB lookups for data that rarely changes, I would implement an in-memory Redis cache. Caching the "All Tasks" payload for Admins or caching recently validated JWT payloads drastically minimizes database overhead.
3. **Dockerization**: To eliminate the "it works on my machine" discrepancy and accelerate onboarding, I would wrap both the frontend and backend architectures inside separate Docker containers using `Dockerfiles` and `docker-compose.yml`. This creates identical, isolated environments globally.
4. **Load Balancing**: An immense spike in user traffic could crash a single Node.js instance. To mitigate this horizontal bottleneck, I would deploy multiple instances of the backend backend server and position an NGINX Load Balancer ahead of them. This balances incoming HTTP requests concurrently, keeping server latency minimal and consistently reliable.
