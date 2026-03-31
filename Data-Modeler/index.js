const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

// Import models so schemas are registered
const User = require('./models/User')
const Post = require('./models/Post')
const Comment = require('./models/Comment')
const Category = require('./models/Category')

const app = express()
const PORT = process.env.PORT || 3003

app.use(express.json())

// Show schema overview on root
app.get('/', (req, res) => {
  res.json({
    message: 'Blog Platform — Data Models',
    models: {
      User: {
        fields: ['username', 'email', 'password', 'avatar', 'bio', 'role', 'isVerified'],
        role_values: ['reader', 'author', 'admin'],
      },
      Category: {
        fields: ['name', 'slug', 'description'],
      },
      Post: {
        fields: ['title', 'slug', 'content', 'excerpt', 'coverImage', 'author', 'category', 'tags', 'status', 'views', 'likes', 'publishedAt'],
        status_values: ['draft', 'published', 'archived'],
        relations: { author: 'User', category: 'Category', likes: '[User]' },
      },
      Comment: {
        fields: ['content', 'author', 'post', 'parentComment', 'likes', 'isEdited'],
        relations: { author: 'User', post: 'Post', parentComment: 'Comment (for replies)' },
      },
    },
  })
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB')
    console.log('Schemas registered: User, Post, Comment, Category')
    app.listen(PORT, () => {
      console.log(`Data Modeler running at http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
    process.exit(1)
  })
