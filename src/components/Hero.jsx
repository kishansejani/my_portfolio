import React, { useState, useEffect } from 'react';
import { Mail, Phone, ArrowRight, Terminal, CheckCircle, ShieldAlert, Cpu } from 'lucide-react';
import './Hero.css';

const Github = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const words = ['Full-Stack Developer', 'Digital Entrepreneur', 'Laravel & React Expert', 'Systems Architect'];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  
  // Interactive Terminal State
  const initialLines = [
    { type: 'cmd', text: './load_cockpit.sh' },
    { type: 'success', text: '✓ REACT CORE V19 LOADED SUCCESSFULLY' },
    { type: 'success', text: '✓ LARAVEL V11 ROUTER OPERATIONAL' },
    { type: 'success', text: '✓ DB ENGINE SECURED WITH SSL ENCRYPTION' },
    { type: 'info', text: 'ℹ READY TO DEPLOY HIGH-PERFORMANCE WEB APPS' }
  ];
  const [consoleLines, setConsoleLines] = useState(initialLines);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Typing Loop
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 35 : 70);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  // Terminal Action Handlers
  const handleSysSync = () => {
    setConsoleLines([
      { type: 'cmd', text: 'curl -s https://api.kishansejani.dev/status' },
      { type: 'info', text: 'Ping diagnostics in progress...' },
      { type: 'success', text: 'Status: 200 OK | Node Latency: 14ms' },
      { type: 'success', text: 'All microservices synced. Mail pipeline verified.' }
    ]);
  };

  const handleSkillCheck = () => {
    setConsoleLines([
      { type: 'cmd', text: 'cat ./skills.json' },
      { type: 'info', text: '{' },
      { type: 'success', text: '  "frontend": ["React", "Next.js", "TS", "CSS3"],' },
      { type: 'success', text: '  "backend": ["Node.js", "Laravel", "REST APIs"],' },
      { type: 'success', text: '  "databases": ["MySQL", "MongoDB", "PostgreSQL"]' },
      { type: 'info', text: '}' }
    ]);
  };

  const handleClear = () => {
    setConsoleLines([
      { type: 'cmd', text: 'clear' },
      { type: 'info', text: 'Console cleared. Choose a command below to run debug actions.' }
    ]);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="badge-available">
            <span className="badge-dot green-dot"></span>
            Available for Freelance Projects
          </div>

          <h1 className="hero-title">
            Kishan Sejani<br />
            <span className="gradient-text">Full Stack Developer</span>
          </h1>

          <h2 className="hero-subtitle">
            Specializing in <span className="typing-text">{words[index].substring(0, subIndex)}</span>
            <span className="cursor">_</span>
          </h2>

          <p className="hero-description">
            I craft clean, high-performance web applications, scaling both responsive interfaces and secure database-driven APIs. Focused on modular patterns, optimizations, and flawless user experiences.
          </p>

          <div className="hero-ctas">
            <a href="#projects" className="glow-btn">
              Explore Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="glow-btn-secondary">
              Get In Touch <Mail size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="mailto:kishanpatel4594@gmail.com" className="social-icon-wrapper" aria-label="Email">
              <Mail size={18} />
            </a>
            <a href="tel:9879639459" className="social-icon-wrapper" aria-label="Phone">
              <Phone size={18} />
            </a>
          </div>
        </div>

        {/* Stateful Developer Console */}
        <div className="hero-visual">
          <div className="terminal-card glass-card">
            <div className="terminal-header">
              <div className="terminal-buttons">
                <span className="term-btn close" onClick={handleClear}></span>
                <span className="term-btn minimize" onClick={handleSysSync}></span>
                <span className="term-btn expand" onClick={handleSkillCheck}></span>
              </div>
              <span className="terminal-title">kishansejani@console:~</span>
              <span className="terminal-clock">{currentTime}</span>
            </div>
            
            <div className="terminal-body">
              {consoleLines.map((line, idx) => (
                <div key={idx} className={`term-line ${line.type}`}>
                  {line.type === 'cmd' && <span className="term-prompt">user@cosmic:~$</span>}
                  {line.text}
                </div>
              ))}
            </div>

            <div className="terminal-actions-bar">
              <button className="term-action-btn" onClick={handleSkillCheck}>
                cat skills.json
              </button>
              <button className="term-action-btn" onClick={handleSysSync}>
                ping diagnostics
              </button>
              <button className="term-action-btn clear" onClick={handleClear}>
                clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
