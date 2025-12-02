import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Twitter, Mail } from 'lucide-react'
import profileImg from '../assets/profile.jpg';

const Hero = ({ setActiveSection }) => {
  const socialLinks = [
    { icon: <Github size={20} />, url: "https://github.com/Harish90090", label: "GitHub" },
    { icon: <Linkedin size={20} />, url: "https://www.linkedin.com/in/harish-t-9a2181309/", label: "LinkedIn" },
    { icon: <Twitter size={20} />, url: "https://twitter.com/", label: "Twitter" },
    { icon: <Mail size={20} />, url: "mailto:harishachar9090@gmail.com", label: "Email" }
  ]

  return (
    <div className="hero-section">
      <div className="hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-text">
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Hi, I'm <span className="gradient-text">Harish T</span>
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Full Stack Developer & Problem Solver
            </motion.p>
            
            <motion.p 
              className="hero-description"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Full Stack Developer experience in MERN STACK , MYSQL dedicated to develop and implementing responsive and scalable 
WEB APPS.
            </motion.p>

            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <button 
                className="btn btn-primary"
                onClick={() => setActiveSection('Projects')}
              >
                View My Work
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => setActiveSection('Contact')}
              >
                Get In Touch
              </button>
            </motion.div>

            <motion.div 
              className="social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="image-container">
              <img 
                src={profileImg} 
                alt="- Full Stack Developer"
                className="profile-image"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'block'
                }}
              />
              <div className="image-glow"></div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          onClick={() => setActiveSection('about')}
        >
          <ChevronDown size={24} />
        </motion.div>
      </div>
    </div>
  )
}

export default Hero