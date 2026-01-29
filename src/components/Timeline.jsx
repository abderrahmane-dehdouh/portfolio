import { useEffect, useRef } from 'react';
import './Timeline.css';

const Timeline = () => {
  const timelineRef = useRef(null);

  const milestones = [
  {
    year: 'Jul 2025 – Present',
    title: 'Freelance Full Stack Developer | Laravel & JavaScript',
    description: 'Freelance full stack development using Laravel, Blade, and JavaScript. Designing relational databases, implementing backend logic, integrating REST APIs, and building responsive user interfaces.',
    icon: '💼'
  },
 
  {
    year: 'Jul 2024 – Jul 2025',
    title: 'Full Stack Developer | Laravel & JavaScript',
    description: 'Built and maintained production Laravel applications at Codev IT Consulting. Designed RESTful APIs, implemented authentication and role-based access control, and collaborated using Git.',
    icon: '🛠️'
  },
  {
    year: 'Jan 2024 – Jun 2024',
    title: 'Full Stack Developer Intern',
    description: 'Assisted in developing Laravel-based applications under senior supervision. Implemented frontend views and backend features for internal projects.',
    icon: '👨‍💻'
  },
  {
    year: 'Sep 2024 – Present',
    title: 'Core Organizing Member – WebExpo Events',
    description: 'Managed participant registration workflows and supported technical delivery, website updates, and overall event operations.',
    icon: '🌍'
  },
   {
    year: 'Sep 2023 – Nov 2025',
    title: 'Master’s Degree in Data Science & Artificial Intelligence',
    description: 'Master’s studies at Abdelhamid Mehri Constantine 2 University with a focus on data science, artificial intelligence, and advanced analytical methods.',
    icon: '🎓'
  },
  {
    year: 'Nov 2020 – Jun 2023',
    title: 'Bachelor’s Degree in Computer Science (IT)',
    description: 'Completed Bachelor’s studies at Abdelhamid Mehri Constantine 2 University, building strong foundations in computer science and information technology.',
    icon: '📘'
  }
];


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

    if (timelineRef.current) {
      const items = timelineRef.current.querySelectorAll('.timeline-item');
      items.forEach((item) => observer.observe(item));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="section timeline">
      <div className="container">
        <div className="section-title">
          <h2>My Journey</h2>
          <p>From Hello World to Full-Stack Architecture</p>
        </div>

        <div className="timeline-container" ref={timelineRef}>
          <div className="timeline-line"></div>
          
          {milestones.map((milestone, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-dot">
                <div className="dot-inner"></div>
              </div>
              <div className="timeline-content glass-card">
                <div className="timeline-year">{milestone.year}</div>
                <div className="timeline-icon">{milestone.icon}</div>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
