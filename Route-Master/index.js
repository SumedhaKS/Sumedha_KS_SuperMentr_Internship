const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

const authorRoutes = require('./routes/authors')
const bookRoutes = require('./routes/books')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Routes
app.use('/api/authors', authorRoutes)
app.use('/api/books', bookRoutes)

// Home
app.get('/', (req, res) => {
  res.json({
    message: 'Bookstore API',
    routes: {
      authors: '/api/authors',
      books: '/api/books',
    },
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// Connect to MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`Bookstore API running at http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
    process.exit(1)
  })
