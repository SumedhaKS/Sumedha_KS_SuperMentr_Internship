# Task API

CRUD API for a task manager built with Express + MongoDB.

## Setup

```bash
npm install
npm run dev
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/tasks` | Get all tasks (supports `?status=` and `?priority=`) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/status` | Update task status only |
| DELETE | `/api/tasks/:id` | Delete task |

## Postman Testing

### Create Task
```
POST http://localhost:3001/api/tasks
Content-Type: application/json

{
  "title": "Build the API",
  "description": "Set up all CRUD endpoints",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2026-04-01"
}
```

### Filter Tasks
```
GET http://localhost:3001/api/tasks?status=pending
GET http://localhost:3001/api/tasks?priority=high
```

### Update Status
```
PATCH http://localhost:3001/api/tasks/:id/status
{ "status": "completed" }
```

## Field Reference

| Field | Type | Values |
|-------|------|--------|
| title | String | required |
| description | String | optional |
| status | String | `pending`, `in-progress`, `completed` |
| priority | String | `low`, `medium`, `high` |
| dueDate | Date | optional |
