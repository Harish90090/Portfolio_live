import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "Edu - Portal",
      description: "An edu-portal that enables seamless communication between students and teachers for better learning support",
      technologies: ["JS", "Express", "Socketio", "HTML", "CSS"],
      
      githubUrl: "https://github.com/Harish90090/Edu-portal",
      featured: true
    },
    {
      title: "Chat Application",
      description: "A real-time chat application built with Flask, MySQL, and React for seamless user communication.",
      technologies: ["Vite React", "Express", "Socket.io", "PostgreSQL", "Rest API"],
      
      githubUrl: "https://github.com/Harish90090/ChatApplication",
      featured: true
    },
    {
      title: "Write - Board",
      description: "A collaborative digital write board that allows users to create, edit, and share notes in real time.",
      technologies: ["HTML", "CSS", "JS", "Express", "Rest Api"],
      
      githubUrl: "https://github.com/Harish90090/Write-Board",
      featured: false
    },
    {
      title: "Phishing Detector",
      description: "An intelligent phishing detector that analyzes messages and links to identify and prevent online scams.",
      technologies: ["Django", "HTML", "Python",  "JS","CSS"],
      
      githubUrl: "https://github.com/Harish90090/Phishing-detector-main",
      featured: false
    }
  ]

  return (
    <div className="section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
          >
            <div className="project-image">
              <div style={{ 
                background: `linear-gradient(135deg, ${project.featured ? '#667eea' : '#f093fb'} 0%, ${project.featured ? '#764ba2' : '#f5576c'} 100%)`,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '3rem'
              }}>
                {project.title.charAt(0)}
              </div>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="project-links">
               
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <Github size={16} />
                  Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="more-projects"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginTop: '3rem' }}
      >
        <button className="btn btn-secondary">
         <a href = "https://github.com/Harish90090">View All Projects</a> 
          <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
        </button>
      </motion.div>
    </div>
  )
}

export default Projects