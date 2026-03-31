const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

const taskRoutes = require('./routes/tasks')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

// Routes
app.use('/api/tasks', taskRoutes)

// Home
app.get('/', (req, res) => {
  res.json({
    message: 'Task Manager API',
    routes: {
      tasks: '/api/tasks',
    },
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`Task API running at http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
    process.exit(1)
  })
