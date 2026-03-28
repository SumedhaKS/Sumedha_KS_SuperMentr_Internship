import { useState } from 'react'
import './Page.css'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (form.name && form.email && form.message) setSubmitted(true)
  }

  return (
    <div className="page">
      <div className="page-content">
        <h1>Contact</h1>
        {submitted ? (
          <div className="success-box">✅ Message sent! We'll get back to you soon.</div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
            <textarea name="message" placeholder="Your Message" rows={5} value={form.message} onChange={handleChange} required />
            <button type="submit">Send Message</button>
          </form>
        )}
      </div>
    </div>
  )
}
