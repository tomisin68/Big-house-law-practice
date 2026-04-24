import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Share2, Mail, ArrowRight, GraduationCap, Award } from 'lucide-react';
import './Team.css';

gsap.registerPlugin(ScrollTrigger);

const TEAM = [
  {
    name: 'Theophilous Tokode',
    role: 'Executive Partner / Team Lead',
    calledToBar: '2024',
    university: 'Osun State University',
    qualifications: ['LL.B — Osun State University', 'B.L — Nigerian Law School'],
    speciality: ['Dispute Resolution', 'Sports Law', 'Entertainment & Technology', 'Commercial Practice'],
    bio: `Theophilous Tokode is the Executive Partner at Big House Law Practice, where he leads the firm's Nigerian office with clarity and a strong focus on client-centered, results-driven legal service. He has advised clients across multiple industries, with particular experience in technology, sports, and entertainment, as well as in handling court matters and dispute resolution.

His work spans commercial transactions, regulatory advisory, and representation of clients across various forums in Nigeria. Theophilous has developed his expertise through years of learning and practice under reputable law firms, gaining valuable exposure to both transactional and contentious work. He is known for his commercially aware approach and ability to provide practical legal solutions aligned with clients' objectives.`,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80',
    email: 'bighouselawpractice@gmail.com',
  },
  {
    name: 'Tofunmi Shopade',
    role: 'Partner — Expansion Lead, Cross-Border Practice',
    calledToBar: '2024',
    university: 'Bowen University',
    qualifications: ['LL.B — Bowen University', 'B.L — Nigerian Law School (Lagos Campus)', 'Master\'s Degree — United Kingdom'],
    speciality: ['Corporate & Commercial', 'Cross-Border Transactions', 'Business Structuring', 'International Practice'],
    bio: `Tofunmi Shopade is a Partner at Big House Law Practice, where she plays a key role in driving the firm's cross-border expansion and international practice. She advises on corporate and commercial matters, bringing a strong understanding of business structuring, transactions, and regulatory considerations.

In her role as Expansion Lead for Cross-Border Practice, she is focused on positioning the firm to support clients with interests beyond Nigeria, while facilitating seamless legal support across jurisdictions. She further holds a Master's degree from the United Kingdom, strengthening her global legal perspective and approach to cross-border transactions. She is known for her structured thinking, attention to detail, and commitment to delivering commercially sound legal solutions.`,
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&q=80',
    email: 'bighouselawpractice@gmail.com',
  },
];

export default function Team() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.team-hero-content > *',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.9, ease: 'power3.out', delay: 0.2 }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="team-page">
      {/* Hero */}
      <section className="team-hero">
        <div className="team-hero__bg">
          <img src="https://images.unsplash.com/photo-1521791055366-0d553872952f?w=1800&q=80" alt="" />
          <div className="team-hero__overlay" />
        </div>
        <div className="container team-hero-content">
          <span className="section-eyebrow">The People</span>
          <h1 className="section-heading">Meet Our <em>Team</em></h1>
          <p className="team-hero__sub">
            Experienced. Commercially aware. Deeply committed to client success.
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="team-members-section">
        <div className="container">
          {TEAM.map((member, i) => (
            <motion.div
              key={i}
              className={`team-member ${i % 2 === 1 ? 'team-member--reverse' : ''}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <div className="team-member__img-wrap">
                <motion.img
                  src={member.img}
                  alt={member.name}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="team-member__img-overlay" />
                <div className="team-member__img-badge">
                  <Award size={18} className="text-gold" />
                  <span>Called to Bar {member.calledToBar}</span>
                </div>
              </div>

              <div className="team-member__content">
                <div className="team-member__role">{member.role}</div>
                <h2 className="team-member__name">{member.name}</h2>
                <div className="divider-gold" />

                <div className="team-member__speciality">
                  {member.speciality.map(s => (
                    <span key={s} className="spec-tag">{s}</span>
                  ))}
                </div>

                <div className="team-member__bio">
                  {member.bio.split('\n\n').map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </div>

                <div className="team-member__quals">
                  <div className="quals-label">
                    <GraduationCap size={15} className="text-gold" />
                    <span>Qualifications</span>
                  </div>
                  <ul>
                    {member.qualifications.map(q => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>

                <div className="team-member__actions">
                  <a href={`mailto:${member.email}`} className="btn-gold">
                    <Mail size={15} />
                    <span>Get In Touch</span>
                  </a>
                  <a href="#" className="btn-ghost">
                    <Share2 size={15} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Join us */}
      <section className="join-section">
        <div className="container join-inner">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-eyebrow">Careers</span>
            <h2 className="section-heading">Join a Firm That <em>Invests</em> in You</h2>
            <p className="join-text">
              We are always looking for talented, ambitious legal professionals who share our values and want to grow in a dynamic, client-focused environment.
            </p>
            <Link to="/careers" className="btn-gold">
              <span>View Open Positions</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>
          <motion.div
            className="join-visual"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80" alt="Team culture" />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
