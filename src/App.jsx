import { useState } from 'react'
import './App.css'
import project1Image from './assets/projects/project1.png'
import project2Image from './assets/projects/project2.png'
import project3Image from './assets/projects/project3.png'


function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [currentProject, setCurrentProject] = useState(0)

  // Portfolio data - you can customize this
  const portfolioData = {
    name: "Seoyeon Jang",
    title: "Deployment Strategist",
    email: "yeoyoo0408@gmail.com",
    phone: "+82 10 4495 3995",

    about: {
      summary: "Strategic operator who translates complex operational challenges into deployable solutions at the intersection of technology and business. Four years deploying AI solutions across government, healthcare, and manufacturing, turning ambiguous stakeholder needs into actionable requirements that deliver measurable impact.",
      highlights: [
        "Led public sector digital transformation through AI-powered solutions worth ₩2.8Bn",
        "Leveraged platform capabilities—from competition infrastructure for algorithm evaluation to RAG chatbot apps for enterprise search—to solve operational challenges across industry and public sector",
        "Delivered market intelligence through structured data synthesis"
      ]
    },

    projects: [
      {
        title: "Bid Proposal for Government Agency Data Analysis Project",
        client: "National Information Society Agency (NIA)",
        description: "Analyzed RFP to determine proposal priorities and key points, visualizing project execution strategy, applied technologies and features, etc.",
        image: project1Image,
        impact: [
          "Secured contract by achieving a perfect score of 100 points in overall evaluation",
          "Generated 10.6% increase in sales compared to the previous period (as of Sep. 2025)",
        ],
        tags: ["Strategy", "Public sector", "Data Analytics", "Proposals"]
      },
      {
        title: "Planning and Development of a RAG-based Enterprise Chatbot",
        client: "Pharmaceutical, accounting, and smart farm sectors",
        description: "Transformed enterprise knowledge management through RAG-based AI solutions",
        image: project2Image,
        impact: [
          "Secured 3 B2B contracts within 6 months of launch",
          "Conducted customized chatbot PoC based on client data",
          "Communication and schedule management across tech and business teams"
        ],
        tags: ["Product Design", "Stakeholder Management", "PoC", "Collaboration"]
      },
      {
        title: "Learning by Builiding",
        client: "Palantir Learn",
        description: "100% completion of Speedrun Courses along with hands-on practice on Foundry",
        image: project3Image,
        impact: [
          "Understanding the Structure of Foundry, AIP, and Ontology",
          "Built a notional workflow using core Foundry apps",
          "Created a personal workshop app in less than an hour"
        ],
        tags: ["Foundry", "AIP", "Ontology", "Business Development"]
      }
    ]
  }

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % portfolioData.projects.length)
  }

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + portfolioData.projects.length) % portfolioData.projects.length)
  }

  const goToProject = (index) => {
    setCurrentProject(index)
  }

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-brand">Portfolio</div>
          <div className="nav-links">
            <a onClick={() => scrollToSection('home')} className={activeSection === 'home' ? 'active' : ''}>Home</a>
            <a onClick={() => scrollToSection('about')} className={activeSection === 'about' ? 'active' : ''}>About</a>
            <a onClick={() => scrollToSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
            <a onClick={() => scrollToSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">{portfolioData.name}</h1>
          <h2 className="hero-subtitle">{portfolioData.title}</h2>
          <p className="hero-description">
            Translating abstract assignments into specific, actionable steps
          </p>
          <div className="hero-buttons">
            <button onClick={() => scrollToSection('projects')} className="btn-primary">View Projects</button>
            <button onClick={() => scrollToSection('contact')} className="btn-secondary">Get in Touch</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <p className="about-summary">{portfolioData.about.summary}</p>
            <div className="highlights">
              {portfolioData.about.highlights.map((highlight, index) => (
                <div key={index} className="highlight-item">
                  <span className="highlight-icon">✓</span>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <h2 className="section-title">Key Projects & Case Studies</h2>
          <div className="projects-carousel">
            <button className="carousel-button prev" onClick={prevProject} aria-label="Previous project">
              ‹
            </button>

            <div className="carousel-container">
              <div className="carousel-track" style={{ transform: `translateX(-${currentProject * 100}%)` }}>
                {portfolioData.projects.map((project, index) => (
                  <div key={index} className="project-card">
                    {project.image && (
                      <div className="project-image">
                        <img src={project.image} alt={project.title} />
                      </div>
                    )}
                    <div className="project-content">
                      <h3>{project.title}</h3>
                      <p className="project-client">{project.client}</p>
                      <p className="project-description">{project.description}</p>
                      <div className="project-impact">
                        <h4>Impact:</h4>
                        <ul>
                          {project.impact.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="project-tags">
                        {project.tags.map((tag, idx) => (
                          <span key={idx} className="tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="carousel-button next" onClick={nextProject} aria-label="Next project">
              ›
            </button>
          </div>

          <div className="carousel-indicators">
            {portfolioData.projects.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentProject ? 'active' : ''}`}
                onClick={() => goToProject(index)}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <p className="contact-description">
              I'm eager to empower platform users to make the best decisions with the resources at hand
            </p>
            <div className="contact-links">
              <a href={`mailto:${portfolioData.email}`} className="contact-link">
                <span className="contact-icon">✉</span>
                <span>{portfolioData.email}</span>
              </a>
              <a href={`tel:${portfolioData.phone}`} className="contact-link">
                <span className="contact-icon">📞</span>
                <span>{portfolioData.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 {portfolioData.name}. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
