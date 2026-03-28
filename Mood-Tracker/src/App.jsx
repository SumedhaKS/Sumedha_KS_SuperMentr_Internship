import { useState } from 'react'
import './App.css'

const moods = [
  { label: 'Happy', emoji: '😄', color: '#f9ca24', bg: '#fffde7' },
  { label: 'Sad', emoji: '😢', color: '#74b9ff', bg: '#e3f2fd' },
  { label: 'Angry', emoji: '😡', color: '#ff7675', bg: '#ffeaea' },
  { label: 'Anxious', emoji: '😰', color: '#a29bfe', bg: '#f0eeff' },
  { label: 'Calm', emoji: '😌', color: '#55efc4', bg: '#e8fdf5' },
  { label: 'Excited', emoji: '🤩', color: '#fd79a8', bg: '#fff0f6' },
]

const moodMessages = {
  Happy: "That's wonderful! Keep spreading the positivity! 🌟",
  Sad: "It's okay to feel sad. Take it one step at a time. 💙",
  Angry: "Take a deep breath. You've got this. 🧘",
  Anxious: "Try to ground yourself. You are safe. 🌿",
  Calm: "Peace is a superpower. Enjoy the moment. ☁️",
  Excited: "Channel that energy into something amazing! 🚀",
}

export default function App() {
  const [selectedMood, setSelectedMood] = useState(null)
  const [history, setHistory] = useState([])

  function selectMood(mood) {
    setSelectedMood(mood)
    const entry = {
      mood: mood.label,
      emoji: mood.emoji,
      time: new Date().toLocaleTimeString(),
    }
    setHistory(prev => [entry, ...prev].slice(0, 5))
  }

  return (
    <div className="app">
      <h1>Mood Tracker</h1>
      <p className="subtitle">How are you feeling today?</p>

      <div className="mood-grid">
        {moods.map((mood) => (
          <button
            key={mood.label}
            className={`mood-btn ${selectedMood?.label === mood.label ? 'active' : ''}`}
            style={{
              borderColor: mood.color,
              background: selectedMood?.label === mood.label ? mood.bg : '#fff',
            }}
            onClick={() => selectMood(mood)}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span className="mood-label">{mood.label}</span>
          </button>
        ))}
      </div>

      {selectedMood && (
        <div className="mood-result" style={{ background: selectedMood.bg, borderColor: selectedMood.color }}>
          <span className="result-emoji">{selectedMood.emoji}</span>
          <div>
            <h2>You're feeling <span style={{ color: selectedMood.color }}>{selectedMood.label}</span></h2>
            <p>{moodMessages[selectedMood.label]}</p>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="history">
          <h3>Recent Moods</h3>
          <ul>
            {history.map((entry, i) => (
              <li key={i}>
                <span>{entry.emoji} {entry.mood}</span>
                <span className="time">{entry.time}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
