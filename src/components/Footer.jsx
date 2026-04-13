import { Github, Linkedin } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p>Follow along for updates and internship-ready projects.</p>
        </div>
        <div className="footer-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} Bharath Kulal. Built for student portfolios.</div>
    </footer>
  )
}

export default Footer
