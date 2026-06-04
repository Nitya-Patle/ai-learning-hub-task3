import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { 
  Moon, Sun, Brain, MessageSquare, MonitorPlay, Code, Briefcase, X
} from 'lucide-react';
import './index.css';

import { LanguageProvider, useLanguage } from './LanguageContext';
import CoursePage from './components/CoursePage';
import Scholarships from './components/Scholarships';
import AITools from './components/AITools';
import CareerRoadmaps from './components/CareerRoadmaps';
import Quiz from './components/Quiz';
import { ResourceLibrary, SuccessStories, InteractiveMap, Volunteer, FAQ } from './components/MiscSections';

// --- Sub-components ---

const ThemeToggle = ({ theme, toggleTheme }) => (
  <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
  </button>
);

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your AI Guide. How can I help you find a course or career path today?", isBot: true }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { text: input, isBot: false }]);
    setInput("");

    // Simulate bot response after a short delay
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "That's a great question! Since this is a demo environment for the project, I don't have a backend to process that yet. But I recommend checking out our Digital Literacy course!", isBot: true }]);
    }, 1000);
  };

  return (
    <div className="chatbot-widget">
      <div className={`chatbot-window ${!isOpen ? 'hidden' : ''}`}>
        <div className="chatbot-header">
          <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <Brain size={20} />
            <span style={{fontWeight: '600'}}>AI Assistant</span>
          </div>
          <button onClick={() => setIsOpen(false)} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer'}}>
            <X size={20} />
          </button>
        </div>
        <div className="chatbot-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{
              background: msg.isBot ? 'var(--bg-primary)' : 'var(--primary-color)',
              color: msg.isBot ? 'var(--text-primary)' : 'white',
              padding: '0.75rem',
              borderRadius: '0.5rem',
              border: msg.isBot ? '1px solid var(--border-color)' : 'none',
              width: '85%',
              alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
              fontSize: '0.9rem'
            }}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="chatbot-input">
          <input 
            type="text" 
            className="form-input" 
            placeholder="Type a message..." 
            style={{flex: 1}} 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="btn btn-primary" style={{padding: '0.5rem 1rem'}} onClick={handleSend}>Send</button>
        </div>
      </div>
      <button className="chatbot-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Open Chat">
        <MessageSquare size={24} />
      </button>
    </div>
  );
};

const Navbar = ({ theme, toggleTheme }) => {
  const { lang, toggleLanguage, t } = useLanguage();
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <Brain size={28} color="var(--primary-color)" />
          <span>AI Learning Hub</span>
        </Link>
        <div className="nav-links">
          <a href="/#about" className="nav-link">{t('nav', 'about')}</a>
          <a href="/#programs" className="nav-link">{t('nav', 'programs')}</a>
          <a href="/#scholarships" className="nav-link">{t('nav', 'scholarships')}</a>
          <a href="/#tools" className="nav-link">{t('nav', 'tools')}</a>
          <a href="/#contact" className="nav-link">{t('nav', 'contact')}</a>
        </div>
        <div className="nav-actions">
          <button onClick={toggleLanguage} className="btn btn-secondary" style={{padding: '0.4rem 1rem', fontSize: '0.875rem', borderColor: 'var(--primary-color)', color: 'var(--primary-color)'}}>
            {lang === 'en' ? 'HIN' : 'ENG'}
          </button>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </nav>
  );
};

// Custom Typewriter Hook
const useTypewriter = (text, speed = 50) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);
    
    return () => clearInterval(typingInterval);
  }, [text, speed]);
  
  return displayText;
};

const Hero = () => {
  const { t } = useLanguage();
  const titleText = t('hero', 'title');
  const typedTitle = useTypewriter(titleText, 40);

  return (
    <section className="hero container" id="home">
      <div className="hero-content">
        <div className="hero-text animate-fade-in">
          <h1 style={{minHeight: '120px'}}>{typedTitle}<span style={{animation: 'pulse 1s infinite'}}>|</span></h1>
          <p style={{fontSize: '1.25rem', marginTop: '1.5rem'}}>
            {t('hero', 'subtitle')}
          </p>
          <div className="hero-buttons">
            <Link to="/course/digital-literacy" className="btn btn-primary">{t('hero', 'btnStart')}</Link>
            <a href="#programs" className="btn btn-secondary">{t('hero', 'btnExplore')}</a>
          </div>
        </div>
        <div className="hero-image animate-fade-in" style={{animationDelay: '0.2s'}}>
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students learning" style={{borderRadius: 'var(--radius-xl)'}} />
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const { t } = useLanguage();
  return (
    <section className="section container" id="about">
      <div className="text-center" style={{maxWidth: '800px', margin: '0 auto', marginBottom: '4rem'}}>
        <h2 style={{marginBottom: '1rem'}}>{t('about', 'title')}</h2>
        <p>{t('about', 'desc')}</p>
      </div>
      <div className="grid grid-cols-3">
        <div className="card text-center">
          <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)'}}>
            <MonitorPlay size={48} />
          </div>
          <h3>{t('about', 'digital')}</h3>
          <p>{t('about', 'digitalDesc')}</p>
        </div>
        <div className="card text-center">
          <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--secondary-color)'}}>
            <Brain size={48} />
          </div>
          <h3>{t('about', 'ai')}</h3>
          <p>{t('about', 'aiDesc')}</p>
        </div>
        <div className="card text-center">
          <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-color)'}}>
            <Briefcase size={48} />
          </div>
          <h3>{t('about', 'career')}</h3>
          <p>{t('about', 'careerDesc')}</p>
        </div>
      </div>
    </section>
  );
};

const ImpactDashboard = () => {
  return (
    <section className="section" style={{backgroundColor: 'var(--bg-secondary)'}}>
      <div className="container">
        <h2 style={{marginBottom: '3rem', textAlign: 'center'}}>Our Impact</h2>
        <div className="grid grid-cols-4">
          <div className="metric-card">
            <div className="metric-number">5,000+</div>
            <div>Students Reached</div>
          </div>
          <div className="metric-card">
            <div className="metric-number">100+</div>
            <div>Villages Connected</div>
          </div>
          <div className="metric-card">
            <div className="metric-number">50+</div>
            <div>Workshops Conducted</div>
          </div>
          <div className="metric-card">
            <div className="metric-number">200+</div>
            <div>Learning Resources</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Programs = () => {
  const { t } = useLanguage();
  const programs = [
    { title: t('programs', 'digital'), icon: <MonitorPlay />, desc: t('programs', 'digitalDesc'), link: '/course/digital-literacy' },
    { title: t('programs', 'ai'), icon: <Brain />, desc: t('programs', 'aiDesc'), link: '/course/ai-fundamentals' },
    { title: t('programs', 'career'), icon: <Briefcase />, desc: t('programs', 'careerDesc'), link: '/course/career' },
    { title: t('programs', 'coding'), icon: <Code />, desc: t('programs', 'codingDesc'), link: '/course/coding' }
  ];

  return (
    <section className="section container" id="programs">
      <h2 style={{marginBottom: '3rem', textAlign: 'center'}}>{t('programs', 'title')}</h2>
      <div className="grid grid-cols-4">
        {programs.map((prog, idx) => (
          <div className="card" key={idx}>
            <div style={{color: 'var(--primary-color)', marginBottom: '1rem'}}>{React.cloneElement(prog.icon, { size: 32 })}</div>
            <h3 style={{fontSize: '1.25rem'}}>{prog.title}</h3>
            <p style={{fontSize: '0.875rem', marginBottom: '1.5rem'}}>{prog.desc}</p>
            <Link to={prog.link} className="btn btn-secondary" style={{width: '100%', padding: '0.5rem', textAlign: 'center'}}>{t('programs', 'learnMore')}</Link>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="nav-logo" style={{marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <Brain size={28} color="var(--primary-color)" />
              <span style={{fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--text-primary)'}}>AI Learning Hub</span>
            </div>
            <p style={{fontSize: '0.875rem'}}>{t('footer', 'tagline')}</p>
          </div>
          <div>
            <div className="footer-title">{t('footer', 'quickLinks')}</div>
            <div className="footer-links">
              <a href="#about">About Us</a>
              <a href="#programs">Programs</a>
              <a href="#events">Events</a>
              <a href="#volunteer">Volunteer</a>
            </div>
          </div>
          <div>
            <div className="footer-title">{t('footer', 'resources')}</div>
            <div className="footer-links">
              <a href="#">Study Notes</a>
              <a href="#">Video Tutorials</a>
              <a href="#scholarships">Scholarships</a>
              <a href="#tools">AI Tools</a>
            </div>
          </div>
          <div>
            <div className="footer-title">{t('footer', 'contactUs')}</div>
            <div className="footer-links">
              <span style={{color: 'var(--text-secondary)'}}>Email: nityapatle6@gmail.com</span>
              <span style={{color: 'var(--text-secondary)'}}>Phone: 8080089759</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} AI Learning Hub. All rights reserved. <br/>
          <span style={{color: 'var(--primary-color)', fontWeight: '600', marginTop: '0.5rem', display: 'inline-block'}}>Designed and Built by Nitya Patle</span>
        </div>
      </div>
    </footer>
  );
};

const Home = () => (
  <>
    <Hero />
    <About />
    <ImpactDashboard />
    <Programs />
    <Scholarships />
    <AITools />
    <CareerRoadmaps />
    <Quiz />
    <ResourceLibrary />
    <SuccessStories />
    <InteractiveMap />
    <Volunteer />
    <FAQ />
  </>
);

function AppContent() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course/:id" element={<CoursePage />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
