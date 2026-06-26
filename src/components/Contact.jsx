import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Phone } from 'lucide-react';

const Github = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Simulate sending message to Sujika
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
        <p className="section-subtitle">
          Have an opportunity, a project idea, or just want to connect? Drop a message and let's build something great.
        </p>

        <div className="grid-2 contact-grid">
          {/* Contact Details Panel */}
          <div className="contact-info-panel glass-panel">
            <h3>Connect with Sujika</h3>
            <p>
              I am actively looking for full-stack developer opportunities. You can reach out directly via email or check out my work across social platforms.
            </p>

            <div className="contact-details">
              <a href="mailto:ssujika094@gmail.com" className="contact-detail-item">
                <div className="detail-icon-wrapper cyan-glow">
                  <Mail className="detail-icon" />
                </div>
                <div className="detail-text">
                  <span className="detail-label">Email Me</span>
                  <span className="detail-value">ssujika094@gmail.com</span>
                </div>
              </a>

              <a href="tel:+917904408334" className="contact-detail-item">
                <div className="detail-icon-wrapper cyan-glow" style={{ color: 'var(--color-primary)', background: 'rgba(0, 242, 254, 0.05)' }}>
                  <Phone className="detail-icon" />
                </div>
                <div className="detail-text">
                  <span className="detail-label">Call Me</span>
                  <span className="detail-value">+91 7904408334</span>
                </div>
              </a>

              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-detail-item">
                <div className="detail-icon-wrapper purple-glow">
                  <Github className="detail-icon" />
                </div>
                <div className="detail-text">
                  <span className="detail-label">GitHub Profile</span>
                  <span className="detail-value">github.com/sujika-selvaraj</span>
                </div>
              </a>

              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-detail-item">
                <div className="detail-icon-wrapper emerald-glow">
                  <Linkedin className="detail-icon" />
                </div>
                <div className="detail-text">
                  <span className="detail-label">LinkedIn</span>
                  <span className="detail-value">linkedin.com/in/sujika-selvaraj</span>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="contact-form-panel glass-panel">
            {status === 'success' ? (
              <div className="form-success-state slide-up-in">
                <CheckCircle2 className="success-icon" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out. I'll review your message and get back to you shortly.</p>
                <button className="btn btn-primary" onClick={() => setStatus('idle')}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                    placeholder="Enter your name"
                  />
                  {errors.name && <span className="error-text"><AlertCircle size={14} /> {errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'input-error' : ''}
                    placeholder="Enter your email address"
                  />
                  {errors.email && <span className="error-text"><AlertCircle size={14} /> {errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={errors.subject ? 'input-error' : ''}
                    placeholder="What is this about?"
                  />
                  {errors.subject && <span className="error-text"><AlertCircle size={14} /> {errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={errors.message ? 'input-error' : ''}
                    placeholder="Write your message here..."
                  ></textarea>
                  {errors.message && <span className="error-text"><AlertCircle size={14} /> {errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    'Sending Message...'
                  ) : (
                    <>
                      Send Message
                      <Send className="btn-icon" size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
