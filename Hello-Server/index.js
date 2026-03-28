const express = require('express')
const app = express()
const PORT = 3000

app.use(express.json())

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Hello from the server!',
    status: 'running',
    timestamp: new Date().toISOString()
  })
})

// Greeting route with name param
app.get('/greet/:name', (req, res) => {
  const { name } = req.params
  res.json({
    message: `Hello, ${name}! Welcome to the server.`
  })
})

// About route
app.get('/about', (req, res) => {
  res.json({
    app: 'Hello Server',
    description: 'A simple Node.js + Express server with multiple routes.',
    author: 'Sumedha K S',
    version: '1.0.0'
  })
})

// Time route
app.get('/time', (req, res) => {
  const now = new Date()
  res.json({
    message: 'Current server time',
    time: now.toLocaleTimeString(),
    date: now.toLocaleDateString(),
    iso: now.toISOString()
  })
})

// Users route - returns a mock list
app.get('/users', (req, res) => {
  const users = [
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' },
    { id: 3, name: 'Carol', role: 'user' },
  ]
  res.json({ count: users.length, users })
})

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime().toFixed(2) + 's' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    availableRoutes: ['/', '/greet/:name', '/about', '/time', '/users', '/health']
  })
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
  console.log('Available routes:')
  console.log('  GET /             - Hello message')
  console.log('  GET /greet/:name  - Personalized greeting')
  console.log('  GET /about        - App info')
  console.log('  GET /time         - Current server time')
  console.log('  GET /users        - List of users')
  console.log('  GET /health       - Health check')
})
