import { useState } from 'react'
import { motion } from 'framer-motion'

function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus('Message sent! I will get back to you soon.')
    event.currentTarget.reset()
  }

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <span className="section-label">Contact</span>
        <h2>Let&apos;s build something great together.</h2>
      </div>

      <motion.form
        className="contact-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="field-group">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" placeholder="Your name" required />
        </div>
        <div className="field-group">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" required />
        </div>
        <div className="field-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" placeholder="Tell me about your project" required />
        </div>

        <button type="submit" className="button button-primary">
          Send Message
        </button>

        {status && <p className="form-status">{status}</p>}
      </motion.form>
    </section>
  )
}

export default Contact
