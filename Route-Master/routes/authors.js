const express = require('express')
const router = express.Router()
const Author = require('../models/Author')

// GET /api/authors - get all authors
router.get('/', async (req, res) => {
  try {
    const authors = await Author.find().sort({ createdAt: -1 })
    res.json({ success: true, count: authors.length, data: authors })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/authors/:id - get single author
router.get('/:id', async (req, res) => {
  try {
    const author = await Author.findById(req.params.id)
    if (!author) return res.status(404).json({ success: false, message: 'Author not found' })
    res.json({ success: true, data: author })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/authors - create author
router.post('/', async (req, res) => {
  try {
    const author = await Author.create(req.body)
    res.status(201).json({ success: true, data: author })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
})

// PUT /api/authors/:id - update author
router.put('/:id', async (req, res) => {
  try {
    const author = await Author.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!author) return res.status(404).json({ success: false, message: 'Author not found' })
    res.json({ success: true, data: author })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
})

// DELETE /api/authors/:id - delete author
router.delete('/:id', async (req, res) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id)
    if (!author) return res.status(404).json({ success: false, message: 'Author not found' })
    res.json({ success: true, message: 'Author deleted successfully' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
