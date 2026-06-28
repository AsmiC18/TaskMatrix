# TaskTracker — MERN Stack Task Management App

A full-stack Task Tracker built with **MongoDB, Express, React, and Node.js**.

## Features

- ✅ Create, View, Update & Delete tasks (full CRUD)
- 🔴🟡🟢 Priority levels (High / Medium / Low)
- 📅 Due date tracking with overdue & due-soon indicators
- 🔍 Filter by status (All / Pending / Completed) and priority
- ↕️ Sort by Newest, Oldest, or Priority
- 📊 Live stats dashboard (total, pending, completed, high-priority)
- 🔔 Toast notifications for every action
- ✔️ Client-side & server-side form validation
- 📱 Fully responsive UI

## Project Structure

```
TaskTracker/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── server.js
│   ├── package.json
│   └── .env          ← create this (see below)
└── frontend/
    ├── src/
    │   ├── components/   ← reusable UI components
    │   ├── hooks/        ← custom React hooks
    │   └── pages/        ← page-level components
    ├── index.html
    ├── package.json
    └── .env          ← create this (see below)
```

## Setup & Run Locally

### 1. Clone / unzip the project

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `/backend`:
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/tasktracker
PORT=5000
```

> Get a free MongoDB cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)

Start the backend:
```bash
npm start
# or for auto-reload during development:
npm run dev
```

The API will run at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in `/frontend`:
```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (supports `?status`, `?priority`, `?sort`) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/toggle` | Toggle completed status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/stats` | Get task statistics |

## Deployment

### Backend → Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo, set **Root Directory** to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variable: `MONGO_URI = <your Atlas URI>`

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect your repo, set **Root Directory** to `frontend`
3. Add environment variable: `VITE_API_URL = https://your-render-url.onrender.com/api`
4. Deploy!

## Tech Stack

- **Frontend**: React 18, Vite, CSS Modules, react-icons
- **Backend**: Node.js, Express 4, Mongoose
- **Database**: MongoDB Atlas
