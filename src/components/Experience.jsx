import React from 'react';
import { Calendar, Briefcase, GraduationCap } from 'lucide-react';
import './Experience.css';

export default function Experience() {
  const experiences = [
    {
      role: 'Full Stack Developer',
      company: 'Decent Infoways',
      period: 'March 2026 - Present',
      type: 'work',
      desc: 'Developing high-performance web applications using modern stacks. Structuring scalable backend APIs and client-centric frontends.'
    },
    {
      role: 'Full Stack Engineer',
      company: 'Vinayak Web Tech, Rajkot',
      period: '2025 - 2026',
      type: 'work',
      desc: 'Engineered robust architectures in PHP Laravel and React. Optimized systems and created clean RESTful integration services.'
    },
    {
      degree: 'MCA (External)',
      institution: 'Mangalayatan University, Jabalpur',
      period: '2024 - 2026',
      type: 'edu',
      desc: 'Pursuing advanced master-level computer applications, focusing on software engineering principles and distributed databases.'
    },
    {
      degree: 'BCA',
      institution: 'Kadi Sarva Vishwavidyalaya, Gandhinagar',
      period: '2021 - 2024',
      type: 'edu',
      desc: 'Gained core foundations in computer science, system architectures, database designs, and object-oriented programming.'
    }
  ];

  return (
    <section id="experience" className="section-padding">
      <div className="section-title-wrapper">
        <span className="section-subtitle">My Path</span>
        <h2 className="section-title">Timeline & Education</h2>
        <div className="title-underline"></div>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>
        {experiences.map((item, idx) => (
          <div key={idx} className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-node">
              {item.type === 'work' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
            </div>
            
            <div className="timeline-card glass-card">
              <div className="timeline-card-header">
                <span className="timeline-period">
                  <Calendar size={14} /> {item.period}
                </span>
                <span className={`timeline-badge ${item.type}`}>
                  {item.type === 'work' ? 'Experience' : 'Education'}
                </span>
              </div>
              <h3 className="timeline-role">{item.role || item.degree}</h3>
              <h4 className="timeline-company">{item.company || item.institution}</h4>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
