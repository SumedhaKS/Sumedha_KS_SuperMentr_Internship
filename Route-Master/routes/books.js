const express = require('express')
const router = express.Router()
const Book = require('../models/Book')

// GET /api/books - get all books (with author populated)
router.get('/', async (req, res) => {
  try {
    const { genre, author } = req.query
    const filter = {}
    if (genre) filter.genre = new RegExp(genre, 'i')
    if (author) filter.author = author

    const books = await Book.find(filter).populate('author', 'name email').sort({ createdAt: -1 })
    res.json({ success: true, count: books.length, data: books })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/books/:id - get single book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('author', 'name email nationality')
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' })
    res.json({ success: true, data: book })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/books - create book
router.post('/', async (req, res) => {
  try {
    const book = await Book.create(req.body)
    res.status(201).json({ success: true, data: book })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
})

// PUT /api/books/:id - update book
router.put('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' })
    res.json({ success: true, data: book })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
})

// DELETE /api/books/:id - delete book
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id)
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' })
    res.json({ success: true, message: 'Book deleted successfully' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
