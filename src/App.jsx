import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Services from './components/Services'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css'

function App() {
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

    document.querySelectorAll('section').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      {/* Background gradient effect */}
      <div className="bg-gradient-radial"></div>
      
      {/* Fixed Navigation */}
      <Navbar />
      
      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <Services />
        <Projects />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-tertiary)',
        fontSize: '0.9rem'
      }}>
        <p>© {new Date().getFullYear()} Abderrahmane Dehdouh. Built with React & ❤️</p>
      </footer>
    </div>
  )
}

export default App
