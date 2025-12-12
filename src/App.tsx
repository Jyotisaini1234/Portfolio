import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code, Database, Server, Globe, ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import './App.scss';


export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    frontend: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS'],
    backend: ['Java', 'Spring boot', 'RESTful APIs'],
    database: ['MongoDB', 'MySQL'],
    tools: ['Git & GitHub', 'VS Code', 'Postman', 'npm']
  };

  const projects = [
    {
      title: 'Hotel & Tour Management System',
      description: 'Complete hotel booking and tour management platform with user authentication, booking system, and admin dashboard.',
      tech: ['React', 'Java', 'Spring boot','MongoDB', 'REST API'],
      features: ['Real-time booking', 'User dashboard', 'Admin panel']
    },
    {
      title: 'Travel Booking Platform',
      description: 'Modern travel booking website with destination search, package management, and user reviews.',
      tech: ['TypeScript', 'SCSS', 'MySQL'],
      features: ['Search & Filter', 'Booking System', 'Review System', 'Responsive Design']
    }
  ];

  const scrollToSection = (id:string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="portfolio-container">
      {/* Navigation */}
      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="nav-inner">
            <div className="logo">Portfolio </div>
            
            <div className="nav-menu">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button key={item} onClick={() => scrollToSection(item)} className={activeSection === item ? 'active' : ''}  >{item} </button>))}  </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="mobile-menu-button">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="mobile-menu">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button  key={item} onClick={() => scrollToSection(item)} > {item}  </button>  ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1> Full Stack Developer </h1>
          <p className="hero-subtitle">Building modern web applications with React, Java & MongoDB</p>
          <div className="social-links">
            <a href="https://github.com/Jyotisaini1234" target="_blank" rel="noopener noreferrer"><Github size={24} /></a>
            <a href="https://linkedin.com/in/jyotisaini" target="_blank" rel="noopener noreferrer"> <Linkedin size={24} /></a>
            <a href="mailto:jyotisaini5614@gmail.com"><Mail size={24} />  </a>
          </div>
          <button onClick={() => scrollToSection('projects')} className="scroll-indicator">  <ChevronDown size={32} />  </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-content">
          <h2>About Me</h2>
          <div className="about-card">
            <p>
              I'm a passionate Full Stack Developer with expertise in building modern web applications. 
              I have hands-on experience in developing hotel and tour management systems, implementing 
              complete booking solutions with secure payment integration and intuitive user interfaces. 
              My strength lies in creating scalable applications using React, Java, and MongoDB, 
              combined with a deep understanding of database design and API development.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="skills-content">
          <h2>Skills & Technologies</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="skill-card">
                <div className="skill-header">
                  {category === 'frontend' && <Code />}
                  {category === 'backend' && <Server />}
                  {category === 'database' && <Database />}
                  {category === 'tools' && <Globe />}
                  <h3>{category}</h3>
                </div>
                <ul>
                  {items.map((skill) => (
                    <li key={skill}><span></span>  {skill} </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="projects-content">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                <h3 className="project-title">  {project.title}  </h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-section">
                  <h4>Technologies:</h4>
                  <div className="tech-tags">
                    {project.tech.map((tech) => (<span key={tech}>{tech} </span>
                    ))}
                  </div>
                </div>
                <div className="features-section">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}> <span></span>{feature} </li>
                    ))}
                  </ul>
                </div>
                <button className="view-project"> View Project <ExternalLink size={16} /> </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="contact-content">
          <h2>Get In Touch</h2>
          <p className="contact-subtitle"> I'm always open to discussing new projects, creative ideas, or opportunities.  </p>
          <div className="contact-buttons">
            <a href="mailto:jyotisaini5614@gmail.com" className="email-btn"> <Mail size={20} />Send Email  </a>
            <a href="https://github.com/Jyotisaini1234" target="_blank" rel="noopener noreferrer" className="github-btn"><Github size={20} />View GitHub </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Jyoti Saini . Built with React & SCSS</p>
      </footer>
    </div>
  );
}
