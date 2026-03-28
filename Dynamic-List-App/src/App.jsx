import { useState } from 'react'
import './App.css'

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React Hooks', done: false },
    { id: 2, text: 'Build a dynamic list app', done: false },
  ])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  function addTask() {
    if (!input.trim()) {
      setError('Task cannot be empty.')
      return
    }
    setError('')
    setTasks(prev => [...prev, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') addTask()
  }

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'completed') return t.done
    return true
  })

  const completedCount = tasks.filter(t => t.done).length

  return (
    <div className="app">
      <h1>Dynamic List App</h1>
      <p className="subtitle">{tasks.length} tasks · {completedCount} completed</p>

      <div className="input-row">
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={e => { setInput(e.target.value); setError('') }}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTask}>Add</button>
      </div>
      {error && <p className="error">{error}</p>}

      <div className="filters">
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty">No tasks here.</p>
      ) : (
        <ul className="task-list">
          {filtered.map(task => (
            <li key={task.id} className={`task-item ${task.done ? 'done' : ''}`}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span className="task-text">{task.text}</span>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>✕</button>
            </li>
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <button className="clear-btn" onClick={() => setTasks(prev => prev.filter(t => !t.done))}>
          Clear Completed
        </button>
      )}
    </div>
  )
}
