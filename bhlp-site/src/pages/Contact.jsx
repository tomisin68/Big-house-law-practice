import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Globe, Clock, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const AREAS = [
  'Sports Law',
  'Entertainment & Music',
  'Technology & Fintech',
  'Corporate & Commercial',
  'Real Estate',
  'Family Law',
  'Other',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', area: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero__bg">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&q=80" alt="" />
          <div className="contact-hero__overlay" />
        </div>
        <div className="container contact-hero-content">
          <span className="section-eyebrow">Get In Touch</span>
          <h1 className="section-heading">Let's Start a <em>Conversation</em></h1>
          <p className="contact-hero__sub">
            Book a consultation or enquire about our services. Our team will respond promptly.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="container contact-grid">
          {/* Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="contact-info__title">How to <em>Reach Us</em></h2>
            <div className="divider-gold" />

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><Phone size={18} /></div>
                <div>
                  <div className="contact-detail-label">Phone</div>
                  <a href="tel:+2347037931163" className="contact-detail-value">+234 703 793 1163</a>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><Mail size={18} /></div>
                <div>
                  <div className="contact-detail-label">Email</div>
                  <a href="mailto:bighouselawpractice@gmail.com" className="contact-detail-value">
                    bighouselawpractice@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><Globe size={18} /></div>
                <div>
                  <div className="contact-detail-label">Jurisdictions</div>
                  <div className="contact-detail-value">Nigeria &amp; United Kingdom</div>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><Clock size={18} /></div>
                <div>
                  <div className="contact-detail-label">Response Time</div>
                  <div className="contact-detail-value">Within 24 business hours</div>
                </div>
              </div>
            </div>

            <div className="contact-positioning">
              <blockquote>"Client First. Results Always."</blockquote>
              <p>Every matter is treated with the highest level of care, confidentiality, and professionalism.</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {submitted ? (
              <div className="form-success">
                <CheckCircle size={48} className="text-gold" />
                <h3>Message Received</h3>
                <p>Thank you for reaching out. A member of the Big House team will be in touch within 24 business hours.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3 className="form-title">Book a Consultation</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+234 000 000 0000"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="area">Practice Area</label>
                    <select
                      id="area"
                      name="area"
                      value={form.area}
                      onChange={handleChange}
                    >
                      <option value="">Select an area</option>
                      {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Matter *</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Briefly describe your legal matter or what you need assistance with..."
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <p className="form-disclaimer">
                  All information submitted is treated as strictly confidential and is solely for the purpose of assessing your legal matter.
                </p>

                <button type="submit" className="btn-gold form-submit">
                  <span>Submit Enquiry</span>
                  <Send size={15} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
