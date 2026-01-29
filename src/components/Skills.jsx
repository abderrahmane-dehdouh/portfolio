import { useEffect, useRef } from 'react';
import './Skills.css';

const Skills = () => {
  const skillsRef = useRef(null);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: "💻",
      skills: [
        { name: "React", level: 90, icon: "⚛️" },
        { name: "JavaScript", level: 85, icon: "🟨" },
        { name: "HTML5/CSS3", level: 95, icon: "🎨" },
        { name: "Blade", level: 90, icon: "🐘" },
        { name: "Tailwind CSS", level: 80, icon: "🌊" },
        { name: "TypeScript", level: 75, icon: "📘" }
      ]
    },
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: [
        { name: "Laravel", level: 90, icon: "🐘" },
        { name: "PHP", level: 85, icon: "🐘" },
        { name: "Node.js", level: 70, icon: "🟢" },
        { name: "MySQL", level: 80, icon: "🗄️" },
        { name: "REST APIs", level: 90, icon: "🔌" }
      ]
    },
    {
      title: "Tools & DevOps",
      icon: "🛠️",
      skills: [
        { name: "Git/GitHub", level: 85, icon: "🐙" },
        { name: "Docker", level: 60, icon: "🐳" },
        { name: "AWS", level: 50, icon: "☁️" },
        { name: "VS Code", level: 95, icon: "📝" },
        { name: "Figma", level: 70, icon: "🎨" }
      ]
    }
  
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-skill');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      const bars = skillsRef.current.querySelectorAll('.skill-progress-fill');
      bars.forEach((bar) => observer.observe(bar));
      
      const cards = skillsRef.current.querySelectorAll('.skill-card');
      cards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section skills" ref={skillsRef}>
      <div className="container">
        <div className="section-title">
          <h2>Technical Skills</h2>
          <p>My technical expertise and proficiency levels</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-card glass-card">
              <div className="skill-header">
                <span className="skill-icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skill-items">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-tag">
                    <span className="skill-emoji">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Floating Tech Stack Animation */}
        <div className="tech-orbit-container">
          <div className="orbit-center">
            <span>Full Stack</span>
          </div>
          <div className="orbit-ring ring-1">
            <div className="orbit-item item-1">React</div>
            <div className="orbit-item item-2">Laravel</div>
            <div className="orbit-item item-3">Blade</div>
          </div>
          <div className="orbit-ring ring-2">
            <div className="orbit-item item-4">Node</div>
            <div className="orbit-item item-5">SQL</div>
            <div className="orbit-item item-6">AWS</div>
            <div className="orbit-item item-7">Git</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
