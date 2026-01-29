import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-image-container">
            <div className="about-image">
              <img src="/profile-avatar.png" alt="Profile Avatar" className="profile-avatar-img" />
            </div>
            <div className="experience-badge">
              <span className="years">2+</span>
              <span className="text">Years<br/>Experience</span>
            </div>
          </div>

          <div className="about-text">
            <h3 className="about-heading">
              Full-Stack Developer based in <span className="highlight">Constantine</span>
            </h3>
            
            <p className="about-intro">
              <strong>Full-Stack Web Developer</strong> 
          Full Stack Developer with 2 years of professional experience designing and building production web applications using Laravel, PHP, and JavaScript.
              </p>
            <p>
            Specialized in backend development with strong experience in RESTful API design, authentication and authorization, and relational database modeling. Solid fullstack 
            background with frontend integration using Blade and React.
            </p>
            <p>
            Master’s graduate in Data Science and Artificial 
            Intelligence.Native Arabic speaker and fluent in  English and French. Open to full-time opportunities and relocation across Europe.
                </p>      


            <div className="about-actions">
              <a href="#contact" className="btn btn-primary">Let's Talk</a>
              <a href="#projects" className="btn btn-secondary">View Work</a>
            </div>

            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Clients</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

