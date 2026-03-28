import { useState } from 'react'
import './App.css'

function getPasswordStrength(password) {
  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  if (password.length >= 12) score++
  if (score <= 1) return { label: 'Weak', color: '#e74c3c', width: '25%' }
  if (score <= 2) return { label: 'Fair', color: '#f39c12', width: '50%' }
  if (score <= 3) return { label: 'Good', color: '#3498db', width: '75%' }
  return { label: 'Strong', color: '#27ae60', width: '100%' }
}

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const strength = form.password ? getPasswordStrength(form.password) : null

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required.'
    else if (form.name.trim().length < 3) errs.name = 'Name must be at least 3 characters.'
    else if (!/^[a-zA-Z\s]+$/.test(form.name)) errs.name = 'Name can only contain letters.'

    if (!form.email.trim()) errs.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email.'

    if (!form.password) errs.password = 'Password is required.'
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.'
    else if (!/[A-Z]/.test(form.password)) errs.password = 'Include at least one uppercase letter.'
    else if (!/[0-9]/.test(form.password)) errs.password = 'Include at least one number.'

    if (!form.confirm) errs.confirm = 'Please confirm your password.'
    else if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.'

    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="card">
        <div className="success">
          <span className="success-icon">✅</span>
          <h2>Account Created!</h2>
          <p>Welcome, {form.name.split(' ')[0]}! Your account has been created successfully.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h1>Sign Up</h1>
      <p className="subtitle">Create your account below</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label>Full Name</label>
          <input
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? 'invalid' : form.name ? 'valid' : ''}
          />
          {errors.name && <span className="err">{errors.name}</span>}
        </div>

        <div className="field">
          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? 'invalid' : form.email ? 'valid' : ''}
          />
          {errors.email && <span className="err">{errors.email}</span>}
        </div>

        <div className="field">
          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Min 8 characters"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? 'invalid' : form.password ? 'valid' : ''}
          />
          {form.password && strength && (
            <div className="strength-bar">
              <div className="strength-fill" style={{ width: strength.width, background: strength.color }} />
            </div>
          )}
          {form.password && strength && (
            <span className="strength-label" style={{ color: strength.color }}>
              {strength.label} password
            </span>
          )}
          {errors.password && <span className="err">{errors.password}</span>}
        </div>

        <div className="field">
          <label>Confirm Password</label>
          <input
            name="confirm"
            type="password"
            placeholder="Repeat your password"
            value={form.confirm}
            onChange={handleChange}
            className={errors.confirm ? 'invalid' : form.confirm ? 'valid' : ''}
          />
          {errors.confirm && <span className="err">{errors.confirm}</span>}
        </div>

        <button type="submit">Create Account</button>
      </form>
    </div>
  )
}
