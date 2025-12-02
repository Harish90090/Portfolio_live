import { motion } from 'framer-motion'
import { Code, Database, Cloud, Palette, Smartphone, GitBranch } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code size={24} />,
      skills: [
        { name: "React", level: 90 },
        { name: "JavaScript", level: 95 },
        { name: "TypeScript", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Vue.js", level: 75 }
      ]
    },
    {
      title: "Backend Development",
      icon: <Database size={24} />,
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Python", level: 85 },
        { name: "Express.js", level: 88 },
        { name: "MongoDB", level: 82 },
        { name: "PostgreSQL", level: 80 },
        { name: "REST APIs", level: 92 }
      ]
    },
   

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
        Skills & Technologies
      </motion.h2>

      <div className="skills-container">
        <div className="skills-categories">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="skill-icon">
                      {category.icon}
                    </div>
                    <div>
                      <div className="skill-name">{skill.name}</div>
                      <div className="skill-level">{skill.level}%</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-visual"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="card">
            <h3>Technical Expertise</h3>
            <p>
              With a comprehensive skill set spanning frontend, backend, and DevOps, 
              I bring full-stack capabilities to every project. My focus is on creating 
              scalable, maintainable solutions using the right tools for the job.
            </p>
            <div className="tech-highlights">
              <div className="tech-highlight">
                <strong>Frontend:</strong> React, Vue, TypeScript, Modern CSS
              </div>
              <div className="tech-highlight">
                <strong>Backend:</strong> Node.js, Python, REST, GraphQL
              </div>
              <div className="tech-highlight">
                <strong>Database:</strong> MongoDB, PostgreSQL, Redis
              </div>
              <div className="tech-highlight">
              
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Skills