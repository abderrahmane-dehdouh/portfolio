import { useEffect, useRef } from 'react';
import { projectsData } from '../data/projects';
import './Projects.css';

const Projects = () => {
  const projectsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (projectsRef.current) {
      const items = projectsRef.current.querySelectorAll('.project-item');
      items.forEach((item) => observer.observe(item));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section projects" ref={projectsRef}>
      <div className="container">
        <div className="section-title">
          <h2>Featured Projects</h2>
          <p>Selected works from my portfolio</p>
        </div>

        <div className="projects-list">
          {projectsData.map((project, index) => (
            <div 
              key={project.id} 
              className={`project-item ${index % 2 === 1 ? 'reversed' : ''}`}
            >
              <div className="project-visual">
                <div className="laptop-mockup">
                  <div className="laptop-screen">
                    <div className="screen-content">
                      <img src={project.image} alt={project.name} loading="lazy" />
                      <div className="image-overlay">
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="view-btn">
                          View Live
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="laptop-base">
                    <div className="laptop-trackpad"></div>
                  </div>
                </div>
              </div>

              <div className="project-info">
                <span className="project-id">0{index + 1}</span>
                <h3 className="project-title">{project.name}</h3>
                <div className="project-tech-stack">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Live Demo
                  </a>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

