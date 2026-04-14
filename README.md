# Blog Application

A full-stack blog platform built with React, Spring Boot, and MongoDB.

## Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Java Spring Boot (Maven)
- **Database:** MongoDB

## Quick Start with Docker Compose

```bash
docker-compose up --build
```

This starts all three services:
- **Frontend:** http://localhost (port 80)
- **Backend API:** http://localhost:8080
- **MongoDB:** localhost:27017

## Manual Setup

### Backend

```bash
cd backend
export MONGODB_URI=mongodb://localhost:27017/blogdb
mvn spring-boot:run
```

### Frontend

```bash
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Get all posts |
| GET | /api/posts/:id | Get single post |
| POST | /api/posts | Create post |
| PUT | /api/posts/:id | Update post |
| DELETE | /api/posts/:id | Delete post |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/blogdb` |
| `VITE_API_URL` | Backend API URL for frontend | `http://localhost:8080/api` |
