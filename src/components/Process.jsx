import React from 'react';
import './Process.css';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Define Goal',
      desc: 'Collaborating to extract exact business objectives, module requirements, target audience, and scope specifications.'
    },
    {
      num: '02',
      title: 'Architect Schema',
      desc: 'Creating database schemas (Laravel Migrations, MongoDB models), API documentation, and layout wireframes.'
    },
    {
      num: '03',
      title: 'Build System',
      desc: 'Writing clean code in React, styling responsive views, and programming efficient backend endpoints.'
    },
    {
      num: '04',
      title: 'Regression Test',
      desc: 'Performing API validations in Postman, testing database queries, and checking cross-browser viewports.'
    },
    {
      num: '05',
      title: 'Deploy & Support',
      desc: 'Launching to host staging environments, setting up SMTP parameters, and implementing updates.'
    }
  ];

  return (
    <section id="process" className="section-padding">
      <div className="section-title-wrapper">
        <span className="section-subtitle">Methodology</span>
        <h2 className="section-title">My Collaboration Process</h2>
        <div className="title-underline"></div>
      </div>

      <div className="process-grid">
        {steps.map((step, idx) => (
          <div key={idx} className="process-card glass-card">
            <div className="process-num-wrapper">
              <span className="process-num">{step.num}</span>
            </div>
            <h3 className="process-card-title">{step.title}</h3>
            <p className="process-card-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
