# MVC Refactor — Task API

The Task API refactored into a clean MVC (Model-View-Controller) structure.

## Folder Structure

```
MVC-Refactor/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   └── Task.js            # Mongoose schema
├── controllers/
│   └── taskController.js  # Business logic
├── routes/
│   └── taskRoutes.js      # Route definitions
├── index.js               # App entry point
├── .env
└── package.json
```

## MVC Breakdown

| Layer | File | Responsibility |
|-------|------|----------------|
| **Model** | `models/Task.js` | Schema + data shape |
| **Controller** | `controllers/taskController.js` | Business logic for each route |
| **Route** | `routes/taskRoutes.js` | Maps HTTP methods to controller functions |
| **Config** | `config/db.js` | DB connection logic, separated from entry point |

## Setup

```bash
npm install
npm run dev
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/status` | Update status only |
| DELETE | `/api/tasks/:id` | Delete task |
