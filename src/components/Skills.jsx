import React, { useState } from 'react';
import { Layout, Server, Database, Settings, Check } from 'lucide-react';
import './Skills.css';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: <Layout size={18} /> },
    { id: 'backend', name: 'Backend', icon: <Server size={18} /> },
    { id: 'database', name: 'Databases', icon: <Database size={18} /> },
    { id: 'tools', name: 'DevOps & Tools', icon: <Settings size={18} /> },
  ];

  const skillData = {
    frontend: [
      { name: 'React.js & Next.js', level: 90 },
      { name: 'JavaScript (ES6+) & TypeScript', level: 92 },
      { name: 'HTML5 & CSS3', level: 95 },
      { name: 'Tailwind CSS / Material UI', level: 88 },
    ],
    backend: [
      { name: 'PHP & Laravel Framework', level: 92 },
      { name: 'Node.js & Express', level: 85 },
      { name: 'REST APIs & GraphQL', level: 90 },
      { name: 'WebSockets & Live Communication', level: 80 },
      { name: 'MVC & Microservices Architecture', level: 88 },
    ],
    database: [
      { name: 'MySQL', level: 90 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 80 },
      { name: 'Query Optimization & Indexing', level: 85 },
    ],
    tools: [
      { name: 'Git & GitHub Version Control', level: 92 },
      { name: 'Postman API Testing', level: 90 },
      { name: 'Docker Containers & VPS Deployment', level: 75 },
      { name: 'Stripe, Razorpay & Firebase Integration', level: 85 },
    ],
  };

  const techStack = [
    {
      category: 'Backend',
      items: [
        { name: 'PHP & Laravel', icon: '🔺' },
        { name: 'CodeIgniter Framework', icon: '🔥' },
        { name: 'RESTful APIs', icon: '🔌' },
        { name: 'Node.js', icon: '💚' }
      ]
    },
    {
      category: 'Frontend',
      items: [
        { name: 'React.js', icon: '⚛️' },
        { name: 'JavaScript & TypeScript', icon: '🔷' },
        { name: 'Tailwind CSS / Material UI', icon: '🎨' },
        { name: 'HTML5 & CSS3', icon: '🌐' }
      ]
    },
    {
      category: 'Databases',
      items: [
        { name: 'MySQL Database', icon: '🗄️' },
        { name: 'PostgreSQL Database', icon: '🐘' },
        { name: 'MongoDB', icon: '🍃' },
        { name: 'Query Optimization', icon: '⚡' }
      ]
    },
    {
      category: 'Tools & DevOps',
      items: [
        { name: 'Git & GitHub Control', icon: '🔀' },
        { name: 'Postman API Testing', icon: '💻' },
        { name: 'Stripe & Razorpay Setup', icon: '💳' }
      ]
    }
  ];

  const services = [
    {
      title: 'E-Commerce Development',
      desc: 'Building high-performance e-commerce platforms with custom checkout flows and backend sync.',
      features: ['Stripe & Razorpay Setup', 'Cart & Inventory Systems', 'Admin Dashboard Tools', 'SEO-friendly Storefronts']
    },
    {
      title: 'Business Management Systems',
      desc: 'Developing specialized internal portals, CRM engines, and resource organizers for businesses.',
      features: ['Role-based Permissions', 'Audit Logs & Reporting', 'Import/Export Pipelines', 'Custom Automation Rules']
    },
    {
      title: 'Custom API Architectures',
      desc: 'Designing scalable and secure REST/GraphQL endpoints with complete schema documentation.',
      features: ['JWT/OAuth Auth Setup', 'Rate Limiting & Caching', 'Postman Specs Provided', 'Database Locking Transactions']
    },
    {
      title: 'Database Design & Optimizations',
      desc: 'Restructuring relational and non-relational database architectures for speed and resilience.',
      features: ['Complex Query Tuning', 'Custom Indexing Strategies', 'Redis & Cache Layers', 'Data Migration Pipelines']
    },
    {
      title: 'Real-Time Web Applications',
      desc: 'Creating live data sync applications using WebSocket pipelines and high-efficiency state pools.',
      features: ['Socket.io & Pusher Setup', 'Live Notifications', 'Parallel Lock Handling', 'Low Latency Updates']
    },
    {
      title: 'Responsive Frontend Solutions',
      desc: 'Developing premium, component-driven client interfaces optimized for mobile and desktop screens.',
      features: ['React & Next.js Stacks', 'Vivid Styling Systems', 'Search Engine Optimization', 'Fast Lighthouse Scores']
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="section-title-wrapper">
        <span className="section-subtitle">My Skill Set</span>
        <h2 className="section-title">Technical Expertise</h2>
        <div className="title-underline"></div>
      </div>

      <div className="skills-container">
        {/* Category Tabs */}
        <div className="skills-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`skills-tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Display Grid */}
        <div className="skills-display-card glass-card">
          <div className="skills-grid" key={activeTab}>
            {skillData[activeTab].map((skill, index) => (
              <div key={index} className="skill-progress-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar-bg">
                  <div 
                    className="skill-bar-fill" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech Stack Directory */}
      <div className="tech-directory-section">
        <h3 className="sub-section-title">Technologies I Work With</h3>
        <div className="tech-directory-grid">
          {techStack.map((col, idx) => (
            <div key={idx} className="tech-col-card glass-card">
              <span className="tech-col-label">{col.category}</span>
              <div className="tech-items-list">
                {col.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="tech-item-row">
                    <span className="tech-item-icon">{item.icon}</span>
                    <span className="tech-item-name">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Professional Services */}
      <div className="services-section">
        <h3 className="sub-section-title">Professional Services</h3>
        <div className="services-grid">
          {services.map((service, idx) => (
            <div key={idx} className="service-card glass-card">
              <h4 className="service-card-title">{service.title}</h4>
              <p className="service-card-desc">{service.desc}</p>
              <ul className="service-bullets">
                {service.features.map((feat, featIdx) => (
                  <li key={featIdx} className="service-bullet-item">
                    <span className="bullet-check"><Check size={12} /></span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
