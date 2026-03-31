const Task = require('../models/Task')

// GET /api/tasks
const getAllTasks = async (req, res) => {
  try {
    const { status, priority } = req.query
    const filter = {}
    if (status) filter.status = status
    if (priority) filter.priority = priority

    const tasks = await Task.find(filter).sort({ createdAt: -1 })
    res.json({ success: true, count: tasks.length, data: tasks })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

// GET /api/tasks/:id
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' })
    res.json({ success: true, data: task })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

// POST /api/tasks
const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body)
    res.status(201).json({ success: true, data: task })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

// PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' })
    res.json({ success: true, data: task })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

// PATCH /api/tasks/:id/status
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body
    if (!status) return res.status(400).json({ success: false, message: 'Status is required' })

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' })
    res.json({ success: true, data: task })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

// DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id)
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' })
    res.json({ success: true, message: 'Task deleted successfully' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
}
