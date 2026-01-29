import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="4" y="8" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2"/>
          <path d="M4 16H44" stroke="currentColor" strokeWidth="2"/>
          <circle cx="10" cy="12" r="1.5" fill="currentColor"/>
          <circle cx="15" cy="12" r="1.5" fill="currentColor"/>
          <circle cx="20" cy="12" r="1.5" fill="currentColor"/>
          <path d="M12 24L18 30L32 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Web Application Development",
      description: "Building full-featured web applications from concept to deployment. Scalable architecture, clean code, and modern best practices."
    },
    {
      id: 2,
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <path d="M24 4L8 12V22C8 32 16 40 24 44C32 40 40 32 40 22V12L24 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M24 16V28M18 22H30" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "Laravel Backend Development",
      description: "Robust and secure backend systems with Laravel. RESTful APIs, authentication, database design, and server-side logic."
    },
    {
      id: 3,
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="6" width="36" height="36" rx="4" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 18H32M16 24H32M16 30H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4"/>
        </svg>
      ),
      title: "React Frontend Development",
      description: "Modern, responsive user interfaces with React. Component-based architecture, state management, and seamless user experiences."
    },
    {
      id: 4,
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="12" cy="24" r="6" stroke="currentColor" strokeWidth="2"/>
          <circle cx="36" cy="24" r="6" stroke="currentColor" strokeWidth="2"/>
          <path d="M18 24H30" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 18V12M12 12H18M12 12L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M36 30V36M36 36H30M36 36L28 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "API Integration",
      description: "Seamless integration with third-party services and APIs. Payment gateways, social media, cloud services, and custom integrations."
    }
  ];

  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-title">
          <h2>Services</h2>
        </div>

        <div className="services-list">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className="service-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
              <div className="service-action">
                <span className="service-number">0{service.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
