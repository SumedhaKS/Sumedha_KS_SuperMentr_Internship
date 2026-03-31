const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const taskRoutes = require('./routes/taskRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3002

app.use(express.json())

// Routes
app.use('/api/tasks', taskRoutes)

// Home
app.get('/', (req, res) => {
  res.json({
    message: 'Task API — MVC Structure',
    structure: {
      models: 'models/Task.js',
      controllers: 'controllers/taskController.js',
      routes: 'routes/taskRoutes.js',
      config: 'config/db.js',
    },
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`MVC Task API running at http://localhost:${PORT}`)
  })
})
