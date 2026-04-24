import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, Scale, Trophy, Music, Cpu, Building2, Users, Shield,
  TrendingUp, Globe, Star, ChevronRight
} from 'lucide-react';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: '25+', label: 'Clients Served', sub: 'In under 12 months' },
  { value: '20+', label: 'Court Victories', sub: 'Across Nigeria' },
  { value: '2', label: 'Countries', sub: 'Nigeria & United Kingdom' },
  { value: '100%', label: 'Client Focus', sub: 'Results always' },
];

const SERVICES = [
  { icon: Trophy, title: 'Sports Ecosystem', desc: 'Athlete representation, transfers, dispute resolution, and sports governance across international jurisdictions.' },
  { icon: Music, title: 'Entertainment & Music', desc: 'Record label negotiations, IP protection, contract structuring, and rights management for artists.' },
  { icon: Cpu, title: 'Technology & Fintech', desc: 'Regulatory advisory, market entry, compliance, and transactional support for tech-driven businesses.' },
  { icon: Scale, title: 'Corporate & Commercial', desc: 'Business structuring, cross-border transactions, and commercially sound advisory at every stage.' },
  { icon: Building2, title: 'Real Estate', desc: 'Due diligence, documentation, and deal structuring for high-value property transactions.' },
  { icon: Users, title: 'Family Law', desc: 'Sensitive, client-first legal support across domestic and international family matters.' },
];

const TRANSACTIONS = [
  { sector: 'Music', desc: 'Represented a Nigerian recording artist in negotiations with an international record label, securing full IP and commercial protection.' },
  { sector: 'Sports', desc: 'Acted for Nigerian athletes abroad in multiple arbitral proceedings, achieving favourable outcomes in international dispute resolution.' },
  { sector: 'Real Estate', desc: 'Transaction advisors in a multi-million naira property deal — end-to-end due diligence, documentation, and deal structuring.' },
  { sector: 'Fintech', desc: 'Advised a Canadian fintech company on Nigerian market entry — regulatory guidance, structuring, and compliance.' },
];

export default function Home() {
  const heroRef = useRef(null);
  const heroTextRef = useRef(null);
  const marqueeRef = useRef(null);
  const statsRef = useRef(null);
  const servicesRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('.hero-title-line', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power4.out' }, '-=0.4')
        .fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .fromTo('.hero-btns', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .fromTo('.hero-scroll-hint', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');

      // Floating shapes
      gsap.to('.shape-1', { y: -20, rotation: 5, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.shape-2', { y: 15, rotation: -3, duration: 5.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1 });
      gsap.to('.shape-3', { y: -12, x: 8, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 });

      // Marquee
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current.querySelector('.marquee-inner'), {
          x: '-50%',
          duration: 30,
          ease: 'none',
          repeat: -1,
        });
      }

      // Stats counter
      const statsSection = statsRef.current;
      if (statsSection) {
        ScrollTrigger.create({
          trigger: statsSection,
          start: 'top 75%',
          onEnter: () => {
            statsSection.querySelectorAll('.stat-number').forEach(el => {
              const target = el.dataset.target;
              const isPercent = target.includes('%');
              const isPlus = target.includes('+');
              const num = parseFloat(target);
              gsap.fromTo(el, { textContent: 0 }, {
                textContent: num,
                duration: 2,
                ease: 'power2.out',
                snap: { textContent: 1 },
                onUpdate: function () {
                  const val = Math.round(this.targets()[0].textContent);
                  el.textContent = val + (isPlus ? '+' : '') + (isPercent ? '%' : '');
                },
              });
            });
          }
        });
      }

      // Services reveal
      if (servicesRef.current) {
        gsap.fromTo(
          servicesRef.current.querySelectorAll('.service-card'),
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: servicesRef.current, start: 'top 75%' }
          }
        );
      }

      // Section headings reveal
      gsap.utils.toArray('.reveal-up').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={heroRef} className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <motion.div className="hero__bg" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1800&q=80"
            alt=""
            className="hero__bg-img"
          />
          <div className="hero__bg-overlay" />
        </motion.div>

        {/* Floating geometric shapes */}
        <div className="hero__shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>

        <motion.div className="hero__content container" style={{ opacity: heroOpacity }}>
          <div className="hero-eyebrow section-eyebrow" style={{ opacity: 0 }}>
            Established 2025 &nbsp;·&nbsp; Nigeria &amp; United Kingdom
          </div>

          <h1 className="hero__title">
            <span className="hero-title-line" style={{ opacity: 0 }}>Where Law</span>
            <span className="hero-title-line hero__title--gold" style={{ opacity: 0 }}>Meets Ambition.</span>
            <span className="hero-title-line" style={{ opacity: 0 }}>Results Always.</span>
          </h1>

          <p className="hero__sub hero-sub" style={{ opacity: 0 }}>
            Big House Law Practice is a modern commercial law firm deeply rooted in sports, entertainment, and technology — advising clients who are shaping the future.
          </p>

          <div className="hero__btns hero-btns" style={{ opacity: 0 }}>
            <Link to="/practice-areas" className="btn-gold">
              <span>Our Practice Areas</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn-ghost">
              <span>About the Firm</span>
            </Link>
          </div>
        </motion.div>

        <div className="hero__scroll-hint hero-scroll-hint" style={{ opacity: 0 }}>
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div ref={marqueeRef} className="marquee-strip">
        <div className="marquee-inner">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="marquee-track">
              {['Sports Ecosystem', 'Entertainment', 'Technology', 'Fintech', 'Real Estate', 'Family Law', 'Corporate Law', 'Dispute Resolution'].map(t => (
                <span key={t} className="marquee-item">
                  <Star size={12} className="marquee-star" /> {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── INTRO / POSITIONING ── */}
      <section className="intro-section">
        <div className="container intro-grid">
          <div className="intro-left">
            <span className="section-eyebrow reveal-up">Who We Are</span>
            <h2 className="section-heading reveal-up">
              Built for the <em>Sectors</em><br />Shaping Tomorrow
            </h2>
          </div>
          <div className="intro-right">
            <p className="intro-text reveal-up">
              Big House Law Practice was founded in 2025 out of a clear need to build a law firm that is truly client-centric and results-driven. We bridge the gap between legal advice and practical business outcomes — with a sharp focus on sectors defining the modern world.
            </p>
            <p className="intro-text reveal-up">
              Operating across Nigeria and the United Kingdom, we combine deep sector knowledge with commercial awareness to deliver legal solutions that move at the speed of our clients' ambitions.
            </p>
            <Link to="/about" className="intro-link reveal-up">
              <span>Discover Our Story</span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} className="stats-section">
        <div className="container stats-grid">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              className="stat-item"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <div className="stat-number" data-target={s.value}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-sub">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PRACTICE AREAS ── */}
      <section className="services-section">
        <div className="container">
          <div className="services-header">
            <div>
              <span className="section-eyebrow reveal-up">What We Do</span>
              <h2 className="section-heading reveal-up">Practice <em>Areas</em></h2>
            </div>
            <Link to="/practice-areas" className="btn-ghost reveal-up">
              <span>All Areas</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div ref={servicesRef} className="services-grid">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={i}
                  className="service-card"
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <div className="service-card__icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="service-card__title">{s.title}</h3>
                  <p className="service-card__desc">{s.desc}</p>
                  <Link to="/practice-areas" className="service-card__link">
                    <span>Learn more</span>
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TRANSACTIONS HIGHLIGHT ── */}
      <section className="transactions-section">
        <div className="container">
          <div className="transactions-inner">
            <div className="transactions-left">
              <span className="section-eyebrow reveal-up">Track Record</span>
              <h2 className="section-heading reveal-up">Notable <em>Matters</em></h2>
              <p className="transactions-desc reveal-up">
                In under 12 months, Big House has advised on high-value cross-sector engagements — from international recording deals to athlete representation in global arbitration.
              </p>
              <Link to="/about" className="btn-gold reveal-up">
                <span>Full Track Record</span>
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="transactions-right">
              {TRANSACTIONS.map((t, i) => (
                <motion.div
                  key={i}
                  className="transaction-item"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <div className="transaction-sector">{t.sector}</div>
                  <p className="transaction-desc">{t.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM PREVIEW ── */}
      <section className="team-preview-section">
        <div className="container">
          <div className="team-preview-header">
            <span className="section-eyebrow reveal-up">The Team</span>
            <h2 className="section-heading reveal-up">Led by <em>Excellence</em></h2>
          </div>
          <div className="team-preview-grid">
            {[
              {
                name: 'Theophilous Tokode',
                role: 'Executive Partner / Team Lead',
                speciality: 'Dispute Resolution · Sports · Technology',
                img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
              },
              {
                name: 'Tofunmi Shopade',
                role: 'Partner — Expansion Lead',
                speciality: 'Corporate & Commercial · Cross-Border Practice',
                img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
              },
            ].map((m, i) => (
              <motion.div
                key={i}
                className="team-preview-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="team-preview-card__img-wrap">
                  <img src={m.img} alt={m.name} />
                  <div className="team-preview-card__overlay" />
                </div>
                <div className="team-preview-card__info">
                  <h3>{m.name}</h3>
                  <p className="team-role">{m.role}</p>
                  <p className="team-speciality">{m.speciality}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="team-preview-cta reveal-up">
            <Link to="/team" className="btn-ghost">
              <span>Meet the Full Team</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── GLOBAL PRESENCE ── */}
      <section className="global-section">
        <div className="container global-inner">
          <motion.div
            className="global-content"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <span className="section-eyebrow">Our Reach</span>
            <h2 className="section-heading">Operating Across <em>Two Continents</em></h2>
            <p className="global-text">
              With operational presence in Nigeria and the United Kingdom, Big House Law Practice is built for clients with ambitions that cross borders. We support seamless legal coverage across jurisdictions.
            </p>
            <div className="global-flags">
              <div className="flag-item">
                <Globe size={20} className="text-gold" />
                <span>Nigeria</span>
              </div>
              <div className="flag-divider" />
              <div className="flag-item">
                <Globe size={20} className="text-gold" />
                <span>United Kingdom</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="global-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1521747116042-5a810fda9664?w=800&q=80"
              alt="Global legal practice"
            />
            <div className="global-visual__badge">
              <TrendingUp size={22} className="text-gold" />
              <span>Cross-Border<br />Expertise</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="values-section">
        <div className="container">
          <div className="values-header">
            <span className="section-eyebrow reveal-up">What Drives Us</span>
            <h2 className="section-heading reveal-up">Our Core <em>Values</em></h2>
          </div>
          <div className="values-grid">
            {[
              { icon: Users, title: 'Client-Centric', desc: "Every decision is driven by what best serves our clients' interests — without compromise." },
              { icon: TrendingUp, title: 'Results-Focused', desc: 'We measure success by practical, measurable outcomes, not just legal theory.' },
              { icon: Shield, title: 'Integrity', desc: 'The highest ethical standards in every engagement, every time.' },
              { icon: Cpu, title: 'Innovation', desc: 'Commercially aware solutions built for fast-evolving sectors and markets.' },
            ].map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={i}
                  className="value-card"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <div className="value-card__icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="value-card__title">{v.title}</h3>
                  <p className="value-card__desc">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="cta-banner__bg">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1800&q=80"
            alt=""
          />
          <div className="cta-banner__overlay" />
        </div>
        <motion.div
          className="container cta-banner__content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <h2 className="cta-banner__title">
            Ready to Work With a<br />Firm That Delivers?
          </h2>
          <p className="cta-banner__sub">
            Book a consultation with our team and take the first step toward expert, client-focused legal support.
          </p>
          <div className="cta-banner__btns">
            <Link to="/contact" className="btn-gold">
              <span>Book a Consultation</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/practice-areas" className="btn-ghost">
              <span>Explore Services</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
