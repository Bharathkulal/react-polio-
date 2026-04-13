import { motion } from 'framer-motion'

const skills = ['React', 'Node.js', 'MongoDB', 'Python', 'Arduino', 'AI', 'IoT', 'CSS']

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <span className="section-label">Skills</span>
        <h2>Technical strengths that power modern solutions.</h2>
      </div>

      <motion.div
        className="skills-grid"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        {skills.map((skill) => (
          <div key={skill} className="skill-chip">
            {skill}
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default Skills
