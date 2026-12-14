import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle, Plus, Minus } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "What is your primary tech stack?",
      answer: "I specialize in the Laravel ecosystem for secure backends, and React / Next.js for high-fidelity frontends. I work with MySQL, PostgreSQL, MongoDB, and Redis."
    },
    {
      question: "Do you offer freelance and contract services?",
      answer: "Yes, I am available for freelance projects, MVP development, and contract-based team extensions. I work on hourly rates or fixed budgets."
    },
    {
      question: "Where are you based and how do we communicate?",
      answer: "I am based in Gujarat, India (IST timezone). I communicate via Email, WhatsApp, Slack, and Google Meet to keep projects moving smoothly."
    },
    {
      question: "Do you provide post-project support?",
      answer: "Absolutely! I offer custom maintenance packages that cover bug fixes, security patches, performance scaling, and feature updates."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Server returned an error.');
      }
    } catch (err) {
      console.warn('Backend server not reachable. Falling back to mailto.');
      
      // Fallback: Open mailto link so it works even if static
      const mailtoLink = `mailto:kishanpatel4594@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Kishan,\n\nMy name is ${formData.name} (${formData.email}).\n\n${formData.message}`)}`;
      
      window.location.href = mailtoLink;
      
      setStatus('success'); // Mark success because the fallback email client was opened
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="section-title-wrapper">
        <span className="section-subtitle">Let's Connect</span>
        <h2 className="section-title">Get In Touch</h2>
        <div className="title-underline"></div>
      </div>

      <div className="contact-grid">
        {/* Contact Info Cards */}
        <div className="contact-info">
          <div className="info-card glass-card">
            <div className="info-icon-box">
              <Mail size={22} />
            </div>
            <div className="info-text">
              <h4>Email Me</h4>
              <a href="mailto:kishanpatel4594@gmail.com" className="info-link">
                kishanpatel4594@gmail.com
              </a>
            </div>
          </div>

          <div className="info-card glass-card">
            <div className="info-icon-box">
              <Phone size={22} />
            </div>
            <div className="info-text">
              <h4>Call / WhatsApp</h4>
              <a href="tel:9879639459" className="info-link">
                +91 9879639459
              </a>
            </div>
          </div>

          <div className="info-card glass-card">
            <div className="info-icon-box">
              <MapPin size={22} />
            </div>
            <div className="info-text">
              <h4>Location</h4>
              <p className="info-val">Ahmedabad, Gujarat, India</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-container glass-card">
          {status === 'success' ? (
            <div className="status-message success-state">
              <CheckCircle2 size={48} className="status-icon success" />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
              <button className="glow-btn" onClick={() => setStatus('idle')}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Kishan, I'd like to talk about..."
                  rows="5"
                  required
                ></textarea>
              </div>

              {status === 'error' && (
                <div className="form-error">
                  <AlertCircle size={18} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="glow-btn submit-btn"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <>
                    Sending... <Loader2 size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Accordion Section */}
      <div className="faq-section">
        <h3 className="faq-section-title">Frequently Asked Questions</h3>
        <div className="faq-grid">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`faq-item glass-card ${openFaq === idx ? 'open' : ''}`}>
              <button className="faq-question-btn" onClick={() => toggleFaq(idx)}>
                <span>{faq.question}</span>
                <span className="faq-icon-wrapper">
                  {openFaq === idx ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
