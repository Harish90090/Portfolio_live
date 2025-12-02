import { motion } from 'framer-motion'
import { Award, Calendar, ExternalLink } from 'lucide-react'

const Certificates = () => {
  const certificates = [
    {
      title: "AWS Cloud training Certification",
      issuer: "Amazon Web Services",
      date: "2025",
      description: "Professional level certification demonstrating expertise in designing distributed systems on AWS.",
      url: "https://www.credly.com/badges/4c99a449-f2ec-4d28-b51c-47e580801822/linked_in_profile",
      
    },
    {
      title: "AWS AI foundation Training Certification",
      issuer: "Amazon web services",
      date: "2025",
      description: "Validates skills in building scalable and highly available applications using AWS.",
      url: "https://www.credly.com/badges/dcb5b2b3-0a64-4156-89f5-77a006fb83ae/linked_in_profile",
      
    },
    {
      title: "Full Stack Web Development",
      issuer: "Internleap",
      date: "2023",
      description: "Comprehensive certification covering frontend and backend development with JavaScript stack.",
      url: "https://www.linkedin.com/posts/harish-t-9a2181309_intern-leap-web-full-stack-development-activity-7378054256861474816-8cjG?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE6DcEoB2KXXbxnyhvCA2yZmm1-7cSK0YqQ",
      
    },
    {
      title: "React Developer Certification",
      issuer: "Udemy",
      date: "2025",
      description: "Advanced React concepts including hooks, context API, and performance optimization.",
      url: "https://www.udemy.com/certificate/UC-e2a6b522-8637-4bc8-9d43-016a15ac64a3/",
      
    },
    {
      title: "Artificial intelligence",
      issuer: "Intrainz",
      date: "2024",
      description: "Building products and handson experience in Ai",
      url: "https://www.linkedin.com/posts/harish-t-9a2181309_artificial-intelligence-intrainz-activity-7378062850646274048-SLMC?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE6DcEoB2KXXbxnyhvCA2yZmm1-7cSK0YqQ",
      credentialId: "LF-NODE-567890"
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
        Certifications
      </motion.h2>

      <div className="certificates-grid">
        {certificates.map((certificate, index) => (
          <motion.div
            key={index}
            className="certificate-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
          >
            <div className="certificate-icon">
              <Award size={32} />
            </div>
            
            <h3>{certificate.title}</h3>
            <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem' }}>
              {certificate.issuer}
            </p>
            <p className="certificate-description">{certificate.description}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="certificate-date">
                <Calendar size={14} style={{ marginRight: '0.5rem' }} />
                {certificate.date}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                
              </span>
            </div>
            
            <a 
              href={certificate.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
            >
              <ExternalLink size={14} style={{ marginRight: '0.5rem' }} />
              Verify Certificate
            </a>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginTop: '3rem' }}
      >
        <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
          Continuously learning and expanding my skill set through certified programs and hands-on experience.
        </p>
      </motion.div>
    </div>
  )
}

export default Certificates