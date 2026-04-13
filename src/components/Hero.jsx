import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin } from 'lucide-react'

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-copy">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="eyebrow"
        >
          Student Developer Portfolio
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Hi, I&apos;m <span>Bharath Kulal</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="hero-tagline"
        >
          Student Developer | IoT | AI | Web Dev
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <a className="button button-primary" href="/resume.pdf" download>
            Download Resume
            <ArrowUpRight size={16} />
          </a>
          <a className="button button-secondary" href="#contact">
            Contact Me
          </a>
        </motion.div>

        <motion.div
          className="hero-social"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="hero-card-border" />
        <div className="hero-card-content">
          <img src="/profile.jpg" alt="Bharath Kulal" className="profile-picture" />
          <div>
            <p className="profile-label">Student Developer</p>
            <h2>Building intelligent experiences with IoT, AI and web apps.</h2>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
