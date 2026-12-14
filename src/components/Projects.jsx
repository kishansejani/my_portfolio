import React, { useState } from 'react';
import { ExternalLink, ShoppingBag, Activity, Briefcase, Cpu, Layers } from 'lucide-react';
import './Projects.css';

const Github = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'ecommerce', 'healthcare', 'crm', 'manufacturing'];

  const projectsList = [
    {
      title: 'Adlink Services',
      description: 'Multi-service classifieds marketplace supporting buying, selling, car sales listings, and professional directory services.',
      icon: <ShoppingBag size={24} className="proj-icon" />,
      tags: ['React', 'Laravel', 'MySQL', 'Stripe'],
      category: 'ecommerce',
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Kedila Fashion Store',
      description: 'Premium clothing store for men, women, and wedding apparel collections, with size matching recommendations and online payments.',
      icon: <ShoppingBag size={24} className="proj-icon" />,
      tags: ['React', 'Laravel', 'MySQL', 'Razorpay'],
      category: 'ecommerce',
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Synergy Hospital Portal',
      description: 'Integrated healthcare portal coordinating patient appointment schedules, doctor directories, and OPD status tracking.',
      icon: <Activity size={24} className="proj-icon" />,
      tags: ['React', 'CodeIgniter', 'MySQL'],
      category: 'healthcare',
      github: 'https://github.com',
      demo: 'https://synergyhospital.co.in/',
      image: '/synergy.png'
    },
    {
      title: 'Nag India Tracking',
      description: 'Enterprise manufacturing workflow tracker coordinating raw materials logs, assembly lines, and supplier dispatches.',
      icon: <Cpu size={24} className="proj-icon" />,
      tags: ['React', 'CodeIgniter', 'MySQL', 'Bootstrap'],
      category: 'manufacturing',
      github: 'https://github.com',
      demo: 'https://nagindia.com/',
      image: '/nag.png'
    },
    {
      title: 'Medora India Car Rental',
      description: 'Automobile dealership booking system and rental management database tracking vehicle availability, rent transactions, and customer bookings.',
      icon: <Layers size={24} className="proj-icon" />,
      tags: ['Laravel', 'MySQL', 'RESTful APIs'],
      category: 'crm',
      github: 'https://github.com',
      demo: 'https://medoraindia.com/',
      image: '/medora.png'
    },
    {
      title: 'Perfume Brand CRM',
      description: 'Specialized CRM dashboard for perfume retail brands managing customer loyalty programs, stock, and distributor sales.',
      icon: <Layers size={24} className="proj-icon" />,
      tags: ['React', 'Laravel API', 'MySQL'],
      category: 'crm',
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Excel India Industrial Tool',
      description: 'Advanced tool tracking system built for Excel India to log industrial tooling inventory, usage, and calibration cycles.',
      icon: <Cpu size={24} className="proj-icon" />,
      tags: ['React', 'CodeIgniter', 'MySQL'],
      category: 'manufacturing',
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Career Professional Club',
      description: 'Study networking and community platform hosting educational resources, student directory, registration boards, and consultancies.',
      icon: <Briefcase size={24} className="proj-icon" />,
      tags: ['React.js', 'Laravel API', 'MySQL'],
      category: 'crm',
      github: 'https://github.com',
      demo: 'https://professionalcareerclub.com/',
      image: '/career_club.png'
    },
    {
      title: 'Grocery Selling System',
      description: 'Scalable grocery storefront catalog managing real-time stock levels, item categories, cart calculations, and receipt deliveries.',
      icon: <ShoppingBag size={24} className="proj-icon" />,
      tags: ['React', 'Laravel API', 'MySQL'],
      category: 'ecommerce',
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Choice Matching Fashion',
      description: 'Online boutique storefront featuring smart color-matching recommendations, invoice builders, and product categories.',
      icon: <ShoppingBag size={24} className="proj-icon" />,
      tags: ['React', 'Laravel API', 'RazorPay'],
      category: 'ecommerce',
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const filteredProjects = filter === 'all'
    ? projectsList
    : projectsList.filter(proj => proj.category === filter);

  return (
    <section id="projects" className="section-padding">
      <div className="section-title-wrapper">
        <span className="section-subtitle">Selected Work</span>
        <h2 className="section-title">Recent Projects</h2>
        <div className="title-underline"></div>
      </div>

      {/* Filter Tabs */}
      <div className="projects-filter-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-tab-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all'
              ? 'All Work'
              : cat === 'ecommerce'
                ? 'E-Commerce'
                : cat === 'healthcare'
                  ? 'Healthcare'
                  : cat === 'crm'
                    ? 'CRM'
                    : cat === 'manufacturing'
                      ? 'Manufacturing'
                      : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <div key={index} className="project-card glass-card animate-fade-in-up">
            {project.image && (
              <div className="project-image-container">
                <img src={project.image} alt={project.title} className="project-card-image" />
              </div>
            )}

            <div className="project-header">
              <div className="project-icon-box">
                {project.icon}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="proj-link" aria-label="GitHub Repo">
                  <Github size={18} />
                </a>
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="proj-link" aria-label="Live Demo">
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>

            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
            </div>

            <div className="project-tags">
              {project.tags.map((tag, i) => (
                <span key={i} className="project-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
