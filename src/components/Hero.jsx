import { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      const elements = heroRef.current.querySelectorAll('.hero-content > *');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="bg-gradient-radial"></div>
      <div className="hero-particles"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span>Available for Job offers</span>
          </div>

          <h1 className="hero-title">
            Abderrhamane <span className="gradient-text">Dehdouh</span>
           
          </h1>

          <p className="hero-subtitle">
            Full-Stack Web Developer specializing in <strong>Laravel</strong> and <strong>React</strong>.
            <br />
            Creating scalable, performant web solutions with clean code and modern UI.
          </p>

          <div className="hero-cta">
            <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
              <span>View Projects</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero-tech">
            <div className="tech-item" title="Laravel">
              <img src="/tech/laravel.svg" alt="Laravel" width="32" height="32" onError={(e) => e.target.style.display = 'none'} />
              <span>Laravel</span>
            </div>
            <div className="tech-item" title="React">
              <img src="/tech/react.svg" alt="React" width="32" height="32" onError={(e) => e.target.style.display = 'none'} />
              <span>React</span>
            </div>
            <div className="tech-item" title="JavaScript">
              <img src="/tech/js.svg" alt="JS" width="32" height="32" onError={(e) => e.target.style.display = 'none'} />
              <span>JavaScript</span>
            </div>
            <div className="tech-item" title="HTML5">
              <img src="/tech/html.svg" alt="HTML5" width="32" height="32" onError={(e) => e.target.style.display = 'none'} />
              <span>HTML5</span>
            </div>
            <div className="tech-item" title="CSS3">
              <img src="/tech/css.svg" alt="CSS3" width="32" height="32" onError={(e) => e.target.style.display = 'none'} />
              <span>CSS3</span>
            </div>
            <div className="tech-item" title="Tailwind CSS">
              <img src="/tech/tailwind.svg" alt="Tailwind" width="32" height="32" onError={(e) => e.target.style.display = 'none'} />
              <span>Tailwind</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-window">
            <div className="window-header">
              <div className="window-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <span className="window-title">portfolio.jsx</span>
            </div>
            <div className="window-content">
              <pre><code><span className="code-keyword">const</span> <span className="code-function">developer</span> = {'{'}<br/>  <span className="code-property">name</span>: <span className="code-string">'Full-Stack Developer'</span>,<br/>  <span className="code-property">skills</span>: [<span className="code-string">'Laravel'</span>, <span className="code-string">'React'</span>],<br/>  <span className="code-property">passion</span>: <span className="code-string">'Building amazing web apps'</span>,<br/>  <span className="code-property">quality</span>: <span className="code-string">'Clean & Scalable Code'</span><br/>{'}'}</code></pre>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
