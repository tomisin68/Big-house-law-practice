import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle } from 'lucide-react';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const VALUES = [
  { title: 'Client-Centric', desc: "Every decision, strategy, and action is driven by what best serves our clients' interests." },
  { title: 'Results-Focused', desc: 'Strong emphasis on achieving practical, measurable outcomes — not just legal theory.' },
  { title: 'Excellence & Precision', desc: 'Work that reflects depth, clarity, and uncompromising attention to detail.' },
  { title: 'Integrity', desc: 'The highest ethical standards maintained in all engagements, without exception.' },
  { title: 'Innovation', desc: 'Solutions that remain relevant within fast-evolving sectors and markets.' },
  { title: 'Commercial Awareness', desc: 'Legal advice grounded in business reality and practical commercial outcomes.' },
];

const TRANSACTIONS = [
  {
    sector: 'Music / Entertainment',
    title: 'International Record Label Deal',
    desc: 'Represented a Nigerian recording artist in a contractual arrangement with an international record label, successfully negotiating and structuring the deal to ensure full protection of the client\'s commercial and intellectual property interests.',
  },
  {
    sector: 'Sports',
    title: 'International Arbitration — Athletes',
    desc: 'Acted for Nigerian athletes based abroad in multiple dispute resolution proceedings before ad hoc arbitral bodies, providing strategic representation and achieving favourable outcomes.',
  },
  {
    sector: 'Sports',
    title: 'Spain-Based Football Scouting Organisation',
    desc: 'Advised a Spain-based football scouting organisation on a series of transactions relating to the identification and international transfer of players.',
  },
  {
    sector: 'Sports',
    title: 'International Scouting Competition',
    desc: 'Transaction advisors to an international scouting competition involving top global scouts — structuring participation frameworks, contractual documentation, and regulatory advisory.',
  },
  {
    sector: 'Real Estate',
    title: 'Multi-Million Naira Property Transaction',
    desc: 'Transaction advisors in a high-value property deal, providing end-to-end legal support including due diligence, documentation, and deal structuring.',
  },
  {
    sector: 'Fintech',
    title: 'Canadian Fintech — Nigeria Market Entry',
    desc: 'Advised a Canadian fintech company on its expansion into Nigeria, providing regulatory guidance, market entry structuring, and compliance advisory.',
  },
  {
    sector: 'Litigation',
    title: '20+ Court Proceedings',
    desc: 'Successfully represented clients in over twenty court proceedings across Nigeria, consistently securing favourable outcomes in complex legal disputes.',
  },
];

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-hero-content > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.9, ease: 'power3.out', delay: 0.2 }
      );

      gsap.utils.toArray('.reveal-fade').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' } }
        );
      });

      gsap.utils.toArray('.value-chip').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.9, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, delay: i * 0.06, ease: 'back.out(1.4)',
            scrollTrigger: { trigger: el, start: 'top 90%' } }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__bg">
          <img src="https://images.unsplash.com/photo-1577415124269-fc1140a69e91?w=1800&q=80" alt="" />
          <div className="about-hero__overlay" />
        </div>
        <div className="container about-hero-content">
          <span className="section-eyebrow">About the Firm</span>
          <h1 className="section-heading">
            A Firm Built<br />on <em>Purpose</em>
          </h1>
          <p className="about-hero__sub">
            Founded in 2025 to redefine what a commercial law firm can be — client-first, results-driven, and deeply rooted in the sectors shaping tomorrow.
          </p>
        </div>
      </section>

      {/* Founding Story */}
      <section className="story-section">
        <div className="container story-grid">
          <motion.div
            className="story-img"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <img src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800&q=80" alt="Law firm" />
            <div className="story-img__badge">
              <span className="badge-year">2025</span>
              <span className="badge-label">Year Founded</span>
            </div>
          </motion.div>
          <div className="story-text">
            <span className="section-eyebrow reveal-fade">Our Founding Story</span>
            <h2 className="section-heading reveal-fade">
              Built to <em>Bridge</em> the Gap
            </h2>
            <div className="divider-gold reveal-fade" />
            <p className="reveal-fade">
              Big House Law Practice was founded in 2025 out of a clear need to build a law firm that is truly client-centric and results-driven. After gaining experience within traditional legal structures, the firm was established to offer a more responsive, commercially aware, and solution-oriented approach to legal services.
            </p>
            <p className="reveal-fade">
              Big House was created to bridge the gap between legal advice and practical business outcomes — with a strong focus on sectors shaping the future, including sports, entertainment, and technology.
            </p>
            <div className="story-positioning reveal-fade">
              <blockquote>"Client First. Results Always."</blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mvv-section">
        <div className="container">
          <div className="mvv-grid">
            {[
              {
                label: 'Our Mission',
                title: 'Why We Exist',
                text: 'To deliver client-focused legal solutions through advocacy with prestige and the consistent provision of high-quality, commercially sound services.',
              },
              {
                label: 'Our Vision',
                title: 'Where We\'re Headed',
                text: 'To become a leading modern law practice known for excellence, innovation, and impact across emerging and high-growth sectors.',
              },
              {
                label: 'Our Positioning',
                title: 'How We Operate',
                text: 'Client First. Results Always. — A mantra that runs through every engagement, every strategy, and every outcome we deliver for our clients.',
              },
            ].map((m, i) => (
              <motion.div
                key={i}
                className="mvv-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
              >
                <span className="section-eyebrow">{m.label}</span>
                <h3 className="mvv-title">{m.title}</h3>
                <p className="mvv-text">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-detail-section">
        <div className="container">
          <div className="values-detail-header">
            <span className="section-eyebrow reveal-fade">What Drives Us</span>
            <h2 className="section-heading reveal-fade">Our Core <em>Values</em></h2>
          </div>
          <div className="values-detail-grid">
            {VALUES.map((v, i) => (
              <div key={i} className="value-chip">
                <CheckCircle size={18} className="value-chip__icon" />
                <div>
                  <h4 className="value-chip__title">{v.title}</h4>
                  <p className="value-chip__desc">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record */}
      <section className="track-section">
        <div className="container">
          <div className="track-header">
            <span className="section-eyebrow reveal-fade">Our Track Record</span>
            <h2 className="section-heading reveal-fade">Notable <em>Transactions</em></h2>
            <p className="track-intro reveal-fade">
              In under 12 months, Big House Law Practice has advised and represented clients across a range of high-value, cross-sector engagements.
            </p>
          </div>
          <div className="track-list">
            {TRANSACTIONS.map((t, i) => (
              <motion.div
                key={i}
                className="track-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
              >
                <div className="track-item__sector">{t.sector}</div>
                <div className="track-item__body">
                  <h4 className="track-item__title">{t.title}</h4>
                  <p className="track-item__desc">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Jurisdictions */}
      <section className="jurisdiction-section">
        <div className="container jurisdiction-grid">
          <div className="reveal-fade">
            <span className="section-eyebrow">Where We Operate</span>
            <h2 className="section-heading">Nigeria &amp; <em>United Kingdom</em></h2>
            <p className="jurisdiction-text">
              Our operational presence spans two countries across two continents, giving our clients seamless legal support with genuine cross-border expertise. We serve clients in fintech, real estate, sports, entertainment, technology, and maritime sectors.
            </p>
            <Link to="/contact" className="btn-gold reveal-fade">
              <span>Engage Our Services</span>
              <ArrowRight size={15} />
            </Link>
          </div>
          <motion.div
            className="jurisdiction-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" alt="Global presence" />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
