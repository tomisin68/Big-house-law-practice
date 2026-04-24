import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import './Insights.css';

const CATEGORIES = ['All', 'Startup Library', 'Sports, Entertainment & Technology', 'Regulatory News', 'Commercial Clinic'];

const POSTS = [
  {
    category: 'Sports, Entertainment & Technology',
    title: 'Understanding Player Transfer Agreements: What Athletes and Clubs Need to Know',
    excerpt: 'International player transfers involve complex legal documentation, regulatory compliance, and multi-party negotiations. Here\'s what every party needs to understand before signing.',
    date: 'April 2026',
    readTime: '6 min read',
    img: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=700&q=80',
  },
  {
    category: 'Startup Library',
    title: 'How to Structure Your Startup for Investment: A Legal Primer',
    excerpt: 'Before approaching investors, your startup\'s legal structure must be airtight. This guide covers entity types, shareholder agreements, and what investors look for in a clean cap table.',
    date: 'April 2026',
    readTime: '8 min read',
    img: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=700&q=80',
  },
  {
    category: 'Regulatory News',
    title: 'Fintech Market Entry into Nigeria: Navigating the CBN Regulatory Framework',
    excerpt: 'Foreign fintech companies looking to enter Nigeria face a complex web of CBN regulations, licensing requirements, and compliance obligations. Here\'s what you need to know.',
    date: 'March 2026',
    readTime: '7 min read',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80',
  },
  {
    category: 'Sports, Entertainment & Technology',
    title: 'Music Contracts Decoded: Key Clauses Every Artist Should Know',
    excerpt: 'Record label agreements are notoriously complex. From 360 deals to royalty splits, understanding these clauses before you sign can mean the difference between a good deal and a terrible one.',
    date: 'March 2026',
    readTime: '9 min read',
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=700&q=80',
  },
  {
    category: 'Commercial Clinic',
    title: 'Due Diligence in Real Estate: A Step-by-Step Guide for Buyers',
    excerpt: 'Purchasing property without thorough legal due diligence is one of the most costly mistakes buyers make. Here is a comprehensive checklist for protecting your investment.',
    date: 'February 2026',
    readTime: '5 min read',
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=80',
  },
  {
    category: 'Startup Library',
    title: 'What Is a Shareholders\' Agreement and Why Your Business Needs One',
    excerpt: 'Many business owners skip this critical document until a dispute arises — and by then, it\'s too late. A well-drafted shareholders\' agreement protects all parties and prevents costly litigation.',
    date: 'January 2026',
    readTime: '6 min read',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80',
  },
];

export default function Insights() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? POSTS
    : POSTS.filter(p => p.category === activeCategory || p.category.includes(activeCategory.split(' ')[0]));

  return (
    <main className="insights-page">
      {/* Hero */}
      <section className="insights-hero">
        <div className="insights-hero__bg">
          <img src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=1800&q=80" alt="" />
          <div className="insights-hero__overlay" />
        </div>
        <div className="container insights-hero-content">
          <span className="section-eyebrow">Knowledge Hub</span>
          <h1 className="section-heading">Insights &amp; <em>Resources</em></h1>
          <p className="insights-hero__sub">
            Legal intelligence from the Big House team — covering sports, entertainment, technology, fintech, and commercial law.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="insights-filters">
        <div className="container">
          <div className="filter-tabs">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-tab ${activeCategory === cat ? 'filter-tab--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="insights-grid-section">
        <div className="container">
          <div className="insights-grid">
            {filtered.map((post, i) => (
              <motion.article
                key={i}
                className={`insight-card ${i === 0 && activeCategory === 'All' ? 'insight-card--featured' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                layout
              >
                <div className="insight-card__img">
                  <img src={post.img} alt={post.title} />
                  <div className="insight-card__img-overlay" />
                </div>
                <div className="insight-card__body">
                  <div className="insight-card__meta">
                    <span className="insight-category">
                      <Tag size={11} />
                      {post.category}
                    </span>
                    <span className="insight-date">
                      <Calendar size={11} />
                      {post.date}
                    </span>
                    <span className="insight-readtime">{post.readTime}</span>
                  </div>
                  <h2 className="insight-card__title">{post.title}</h2>
                  <p className="insight-card__excerpt">{post.excerpt}</p>
                  <button className="insight-card__link">
                    <span>Read Article</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container newsletter-inner">
          <div>
            <span className="section-eyebrow">Stay Informed</span>
            <h2 className="section-heading">Legal Insights to <em>Your Inbox</em></h2>
            <p className="newsletter-text">
              Subscribe to receive curated legal updates, regulatory news, and sector insights from the Big House team.
            </p>
          </div>
          <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
            <div className="newsletter-form__row">
              <input
                type="email"
                placeholder="Your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="btn-gold">
                <span>Subscribe</span>
                <ArrowRight size={15} />
              </button>
            </div>
            <p className="newsletter-legal">
              No spam. Unsubscribe at any time. By subscribing you agree to our Privacy Policy.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
