import React from 'react';
import { ShieldCheck, Cpu, Database, Award, Briefcase, User } from 'lucide-react';
import './About.css';

export default function About() {
  const anchors = [
    {
      icon: <Cpu size={22} />,
      title: 'Frontend Precision',
      desc: 'Developing pixel-perfect React systems with responsive layouts, smooth styling architectures, and client state caching.'
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'Scalable Architecture',
      desc: 'Building secure Laravel & Node backends with structured API routers, validation pipelines, and middle-tier security layers.'
    },
    {
      icon: <Database size={22} />,
      title: 'Database Performance',
      desc: 'Optimizing complex MySQL, MongoDB, and PostgreSQL databases using custom indexes, query caching, and clean schema relations.'
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="section-title-wrapper">
        <span className="section-subtitle">Profile Overview</span>
        <h2 className="section-title">About Me</h2>
        <div className="title-underline"></div>
      </div>

          <div className="about-grid">
        <div className="about-bio glass-card">
          <div className="bio-header">
            <h3>Full-Stack Developer & Systems Strategist</h3>
          </div>
          <p className="bio-paragraph">
            I am a results-driven <strong className="violet-strong">Full Stack Engineer</strong> specializing in modern javascript ecosystems (MERN stack) and enterprise PHP (Laravel) architectures. I enjoy solving complex performance problems and designing interfaces that feel simple and natural to interact with.
          </p>
          <p className="bio-paragraph">
            Over the past few years, I have built highly scalable web products, integrated payment processors, structured live websocket syncs, and worked on modular systems that enable rapid developer iterations.
          </p>
          
          <div className="details-list">
            <div className="details-item">
              <span className="details-label">Base Location:</span>
              <span className="details-value">Ahmedabad - Gujarat, India</span>
            </div>
            <div className="details-item">
              <span className="details-label">Direct Email:</span>
              <a href="mailto:kishanpatel4594@gmail.com" className="details-value link">kishanpatel4594@gmail.com</a>
            </div>
            <div className="details-item">
              <span className="details-label">Phone Hotline:</span>
              <a href="tel:9879639459" className="details-value link">+91 9879639459</a>
            </div>
          </div>
        </div>

        <div className="about-anchors-container">
          <h3 className="anchors-title">Core Product Anchors</h3>
          <div className="anchors-grid">
            {anchors.map((anchor, idx) => (
              <div key={idx} className="anchor-card glass-card">
                <div className="anchor-icon-wrapper">
                  {anchor.icon}
                </div>
                <div className="anchor-info">
                  <h4>{anchor.title}</h4>
                  <p>{anchor.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Stats Grid */}
      <div className="about-stats-grid">
        <div className="stat-card glass-card">
          <span className="stat-number gradient-text">2+</span>
          <span className="stat-label">Years of Experience</span>
        </div>
        <div className="stat-card glass-card">
          <span className="stat-number gradient-text">20+</span>
          <span className="stat-label">Projects Completed</span>
        </div>
        <div className="stat-card glass-card">
          <span className="stat-number gradient-text">100%</span>
          <span className="stat-label">Client Satisfaction</span>
        </div>
        <div className="stat-card glass-card">
          <span className="stat-number gradient-text">99.9%</span>
          <span className="stat-label">Service Uptime</span>
        </div>
      </div>
    </section>
  );
}
