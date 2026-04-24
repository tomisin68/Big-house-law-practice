import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Trophy, Music, Cpu, Scale, Building2, Users, Globe, Briefcase, ArrowRight
} from 'lucide-react';
import './PracticeAreas.css';

gsap.registerPlugin(ScrollTrigger);

const AREAS = [
  {
    id: 'sports',
    icon: Trophy,
    title: 'Sports Ecosystem',
    tagline: 'Where athletes and organisations find their edge.',
    summary: 'Big House offers comprehensive legal support across the entire sports ecosystem — from athlete representation and transfer advisory to dispute resolution and regulatory compliance.',
    details: [
      'Athlete representation and contract structuring',
      'International player transfers and documentation',
      'Dispute resolution before arbitral bodies (ad hoc and institutional)',
      'Football scouting organisations and academy governance',
      'Sponsorship and endorsement agreements',
      'Sports governance and regulatory advisory',
    ],
    img: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=900&q=80',
    sectors: ['Athletes', 'Clubs', 'Agents', 'Scouts', 'Academies'],
  },
  {
    id: 'entertainment',
    icon: Music,
    title: 'Entertainment & Music',
    tagline: 'Protecting artists. Structuring deals. Securing rights.',
    summary: 'From recording contracts to intellectual property protection, Big House provides artists and entertainment businesses with expert legal counsel that understands the creative industry.',
    details: [
      'Record label contract negotiation and review',
      'Intellectual property protection and licensing',
      'Music publishing agreements',
      'Talent and management contracts',
      'Film and media production agreements',
      'Brand partnerships and commercial rights',
    ],
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80',
    sectors: ['Artists', 'Labels', 'Managers', 'Producers', 'Studios'],
  },
  {
    id: 'technology',
    icon: Cpu,
    title: 'Technology & Fintech',
    tagline: 'Legal intelligence for the digital economy.',
    summary: 'We advise technology companies, fintech startups, and digital platforms on regulatory compliance, market entry, and the commercial transactions that drive growth in fast-moving sectors.',
    details: [
      'Fintech regulatory advisory and licensing',
      'Market entry structuring for foreign companies',
      'Data protection and compliance',
      'Technology contracts and SaaS agreements',
      'Startup legal structuring and investment documentation',
      'Cross-border payment and remittance advisory',
    ],
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80',
    sectors: ['Startups', 'Fintech', 'SaaS', 'Platforms', 'Investors'],
  },
  {
    id: 'corporate',
    icon: Scale,
    title: 'Corporate & Commercial',
    tagline: 'Commercially sound. Legally watertight.',
    summary: 'Our corporate and commercial practice provides businesses at every stage with the legal infrastructure they need — from incorporation to complex cross-border transactions.',
    details: [
      'Business structuring and incorporation',
      'Mergers, acquisitions, and joint ventures',
      'Cross-border commercial transactions',
      'Corporate governance and compliance',
      'Commercial contracts and documentation',
      'Regulatory filings and advisory',
    ],
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80',
    sectors: ['SMEs', 'Corporates', 'NGOs', 'Multinationals'],
  },
  {
    id: 'realestate',
    icon: Building2,
    title: 'Real Estate',
    tagline: 'High-value transactions. End-to-end legal support.',
    summary: 'We provide comprehensive legal advisory on real estate transactions — ensuring deals are properly structured, documented, and executed from due diligence to closing.',
    details: [
      'Property acquisition and sale documentation',
      'Due diligence and title investigation',
      'Lease agreements and tenancy arrangements',
      'Real estate development advisory',
      'Mortgage and financing documentation',
      'Joint venture and co-ownership structuring',
    ],
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80',
    sectors: ['Buyers', 'Sellers', 'Developers', 'Investors'],
  },
  {
    id: 'family',
    icon: Users,
    title: 'Family Law',
    tagline: 'Sensitive. Client-first. Solutions-driven.',
    summary: 'Big House approaches family law with sensitivity and professionalism — providing discreet legal support across domestic and international family matters.',
    details: [
      'Matrimonial and divorce proceedings',
      'Child custody and guardianship',
      'Prenuptial and postnuptial agreements',
      'Estate planning and succession advisory',
      'Wills and probate',
      'Cross-border family law matters',
    ],
    img: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=900&q=80',
    sectors: ['Individuals', 'Families', 'Estates'],
  },
];

export default function PracticeAreas() {
  const [active, setActive] = useState(AREAS[0].id);
  const pageRef = useRef(null);
  const activeArea = AREAS.find(a => a.id === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pa-hero-content > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', delay: 0.2 }
      );
      gsap.utils.toArray('.reveal-up').forEach(el => {
        gsap.fromTo(el, { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="practice-page">
      {/* Hero */}
      <section className="pa-hero">
        <div className="pa-hero__bg">
          <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1800&q=80" alt="" />
          <div className="pa-hero__overlay" />
        </div>
        <div className="container pa-hero-content">
          <span className="section-eyebrow">What We Do</span>
          <h1 className="section-heading">Practice <em>Areas</em></h1>
          <p className="pa-hero__sub">
            Specialised legal expertise across the sectors that define modern commerce — delivered with precision and commercial insight.
          </p>
        </div>
      </section>

      {/* Interactive Areas */}
      <section className="pa-detail-section">
        <div className="container">
          <div className="pa-detail-grid">
            {/* Sidebar */}
            <nav className="pa-sidebar">
              {AREAS.map(area => {
                const Icon = area.icon;
                return (
                  <button
                    key={area.id}
                    className={`pa-sidebar-btn ${active === area.id ? 'pa-sidebar-btn--active' : ''}`}
                    onClick={() => setActive(area.id)}
                  >
                    <Icon size={18} className="pa-sidebar-icon" />
                    <span>{area.title}</span>
                    <ArrowRight size={14} className="pa-sidebar-arrow" />
                  </button>
                );
              })}
            </nav>

            {/* Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="pa-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <div className="pa-content__img">
                  <img src={activeArea.img} alt={activeArea.title} />
                </div>
                <div className="pa-content__body">
                  <span className="section-eyebrow">{activeArea.tagline}</span>
                  <h2 className="pa-content__title">{activeArea.title}</h2>
                  <p className="pa-content__summary">{activeArea.summary}</p>
                  <div className="pa-content__services">
                    <h4>What We Offer</h4>
                    <ul>
                      {activeArea.details.map((d, i) => (
                        <li key={i}>
                          <ArrowRight size={13} className="text-gold" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pa-content__sectors">
                    <span className="sectors-label">Who We Serve:</span>
                    {activeArea.sectors.map(s => (
                      <span key={s} className="sector-tag">{s}</span>
                    ))}
                  </div>
                  <Link to="/contact" className="btn-gold">
                    <span>Enquire About This Service</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Overview grid */}
      <section className="pa-grid-section">
        <div className="container">
          <span className="section-eyebrow reveal-up">All Practice Areas</span>
          <h2 className="section-heading reveal-up">Full <em>Scope</em> of Services</h2>
          <div className="pa-all-grid">
            {AREAS.map((area, i) => {
              const Icon = area.icon;
              return (
                <motion.button
                  key={area.id}
                  className="pa-grid-card"
                  onClick={() => {
                    setActive(area.id);
                    document.querySelector('.pa-detail-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="pa-grid-card__icon">
                    <Icon size={26} />
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.tagline}</p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pa-cta">
        <div className="container pa-cta-inner">
          <div className="reveal-up">
            <span className="section-eyebrow">Get Started</span>
            <h2 className="section-heading">Not Sure Where to <em>Start?</em></h2>
            <p className="pa-cta-text">
              Book a consultation and our team will identify the right legal approach for your matter.
            </p>
          </div>
          <Link to="/contact" className="btn-gold reveal-up">
            <span>Book a Free Consultation</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
