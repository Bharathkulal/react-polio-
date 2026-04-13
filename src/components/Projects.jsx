import { motion } from 'framer-motion'

const projects = [
  {
    title: 'IoT Canteen Barcode System',
    description: 'A smart cafeteria checkout using barcodes, cloud monitoring and device automation to speed up order processing and inventory tracking.',
    tech: ['Arduino', 'Node.js', 'Firebase', 'React'],
  },
  {
    title: 'Civic Problem Reporting App',
    description: 'A modern reporting platform for citizens to log issues, attach media, and coordinate with local authorities in real time.',
    tech: ['React', 'Express', 'MongoDB', 'Mapbox'],
  },
  {
    title: 'Gesture Control AI System',
    description: 'An AI-powered gesture recognition prototype that controls devices and interfaces using camera input and custom training models.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask'],
  },
  {
    title: 'Campus Project Planner',
    description: 'A responsive dashboard for managing projects, deadlines, and collaboration between student teams and mentors.',
    tech: ['React', 'Tailwind', 'Node.js', 'MongoDB'],
  },
]

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-label">Projects</span>
        <h2>Selected work for internships and college showcases.</h2>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <div className="project-meta">
              <span>Project</span>
              <strong>{project.title}</strong>
            </div>
            <p>{project.description}</p>
            <div className="tech-list">
              {project.tech.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
