# Hello Server

A simple Node.js + Express server with multiple routes.

## Setup

```bash
npm install
npm start
# or for dev with auto-reload:
npm run dev
```

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Hello message |
| GET | `/greet/:name` | Personalized greeting |
| GET | `/about` | App info |
| GET | `/time` | Current server time |
| GET | `/users` | Mock user list |
| GET | `/health` | Health check |
