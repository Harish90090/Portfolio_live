import { motion } from 'framer-motion'
import { Code2, Brain, Users, Rocket } from 'lucide-react'

const About = () => {
  const engineeringThoughts = [
    {
      icon: <Code2 size={32} />,
      title: "Clean Code Philosophy",
      description: "Writing code that humans can understand is as important as writing code that machines can execute. Maintainability and readability are non-negotiable in quality software development."
    },
    {
      icon: <Brain size={32} />,
      title: "Problem Solving Mindset",
      description: "Every complex problem can be broken down into smaller, manageable solutions. The key is understanding the root cause, not just treating symptoms."
    },
    {
      icon: <Users size={32} />,
      title: "User-Centric Approach",
      description: "Great software solves real problems for real people. Empathy is our most powerful tool in creating solutions that truly matter and make a difference."
    },
    {
      icon: <Rocket size={32} />,
      title: "Continuous Innovation",
      description: "The technology landscape evolves rapidly, and so must we. Learning never stops - it's what keeps us relevant and innovative in this dynamic field."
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
        About Me
      </motion.h2>

      <div className="about-content">
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Building the Future, One Line at a Time</h3>
          <p>
            I'm a passionate Full Stack Developer Currently pursueing my degree at Mysuru royal institute of technology creating 
            digital solutions that make a difference. My journey in tech started with 
            curiosity and has evolved into a career dedicated to building exceptional 
            software that solves real-world problems.
          </p>
          <p>
            I specialize in modern web technologies including React, Node.js, Python, 
            and cloud platforms. But beyond technical skills, I believe in the power 
            of collaboration, continuous learning, and creating products that truly 
            serve their purpose while maintaining clean, efficient codebases.
          </p>
          
          <div className="stats-grid">
            
          </div>
        </motion.div>

        <motion.div 
          className="engineering-thoughts"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Engineering Philosophy</h3>
          <div className="thoughts-grid">
            {engineeringThoughts.map((thought, index) => (
              <motion.div
                key={index}
                className="thought-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
              >
                <div className="thought-icon">
                  {thought.icon}
                </div>
                <h4>{thought.title}</h4>
                <p>{thought.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About