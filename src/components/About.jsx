import { motion } from 'framer-motion'

const interests = ['IoT systems', 'AI research', 'Web development', 'User experience']

function About() {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <span className="section-label">About</span>
        <h2>Student developer with a focus on real-world solutions.</h2>
      </div>

      <div className="about-grid">
        <motion.div
          className="glass-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p>
            I&apos;m a student developer passionate about designing smart systems and web experiences. My projects blend hardware, software,
            and clean interfaces to solve everyday problems and support civic innovation.
          </p>
          <p>
            I enjoy learning modern frameworks, prototyping IoT solutions, and building AI-powered tools that feel polished and useful.
          </p>
        </motion.div>

        <div className="interests">
          {interests.map((item) => (
            <motion.div
              key={item}
              className="interest-chip"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
