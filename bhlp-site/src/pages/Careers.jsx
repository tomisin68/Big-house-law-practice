import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Clock, Briefcase, Heart, Zap, Users, BookOpen } from 'lucide-react';
import './Careers.css';

const POSITIONS = [
  {
    title: 'Graduate Trainee — Legal',
    type: 'Full-time',
    location: 'Nigeria',
    dept: 'General Practice',
    desc: 'Join our graduate trainee programme and gain hands-on exposure across our practice areas — including corporate, commercial, sports, and entertainment law. Ideal for recently called lawyers with a passion for excellence.',
    reqs: ['Called to the Nigerian Bar (2023 or later)', 'Strong academic record', 'Exceptional written and verbal communication', 'Commercial awareness and curiosity'],
  },
  {
    title: 'Legal Intern',
    type: 'Internship',
    location: 'Nigeria',
    dept: 'General Practice',
    desc: 'Our internship programme offers law students and recent graduates real exposure to legal practice across our core sectors. You will support ongoing matters, conduct legal research, and develop core legal skills.',
    reqs: ['Law student (300 level and above) or recent graduate', 'Strong research and writing skills', 'Attention to detail and work ethic', 'Interest in commercial law'],
  },
];

const PERKS = [
  { icon: Zap, title: 'Real Exposure', desc: 'Work on live matters from day one — not just administrative tasks.' },
  { icon: Heart, title: 'Supportive Culture', desc: 'A happy workplace built on collaboration, respect, and shared ambition.' },
  { icon: BookOpen, title: 'Continuous Learning', desc: 'Regular training, mentorship, and knowledge-sharing sessions.' },
  { icon: Users, title: 'Great Team', desc: 'Work alongside experienced, passionate legal professionals.' },
];

export default function Careers() {
  return (
    <main className="careers-page">
      {/* Hero */}
      <section className="careers-hero">
        <div className="careers-hero__bg">
          <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1800&q=80" alt="" />
          <div className="careers-hero__overlay" />
        </div>
        <div className="container careers-hero-content">
          <span className="section-eyebrow">Join the Team</span>
          <h1 className="section-heading">Build Your Career at <em>Big House</em></h1>
          <p className="careers-hero__sub">
            We're looking for talented, ambitious people who want to grow in a dynamic, client-focused law firm.
          </p>
        </div>
      </section>

      {/* Culture */}
      <section className="culture-section">
        <div className="container culture-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="culture-text"
          >
            <span className="section-eyebrow">Our Culture</span>
            <h2 className="section-heading">A <em>Happy Place</em> to Work</h2>
            <div className="divider-gold" />
            <p>
              At Big House, we believe great legal work comes from a team that is supported, challenged, and happy. We foster an environment where every team member is valued, heard, and given real opportunities to grow.
            </p>
            <p>
              We work hard, we celebrate wins, and we invest in each other. Whether you are just starting your legal career or looking for a firm that moves at the pace of your ambition — Big House is the place for you.
            </p>
          </motion.div>
          <motion.div
            className="culture-img"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80" alt="Team culture" />
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="perks-section">
        <div className="container">
          <span className="section-eyebrow">Why Big House?</span>
          <h2 className="section-heading" style={{ marginBottom: '52px' }}>What We <em>Offer</em></h2>
          <div className="perks-grid">
            {PERKS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={i}
                  className="perk-card"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <div className="perk-icon"><Icon size={22} /></div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="roles-section">
        <div className="container">
          <span className="section-eyebrow">Open Positions</span>
          <h2 className="section-heading" style={{ marginBottom: '52px' }}>Current <em>Opportunities</em></h2>
          <div className="roles-list">
            {POSITIONS.map((pos, i) => (
              <motion.div
                key={i}
                className="role-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="role-card__header">
                  <div>
                    <div className="role-tags">
                      <span className="role-tag role-tag--type">
                        <Clock size={11} /> {pos.type}
                      </span>
                      <span className="role-tag">
                        <MapPin size={11} /> {pos.location}
                      </span>
                      <span className="role-tag">
                        <Briefcase size={11} /> {pos.dept}
                      </span>
                    </div>
                    <h3 className="role-card__title">{pos.title}</h3>
                  </div>
                  <a
                    href="mailto:bighouselawpractice@gmail.com?subject=Application: {pos.title}"
                    className="btn-gold"
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
                <p className="role-desc">{pos.desc}</p>
                <div className="role-reqs">
                  <h4>Requirements</h4>
                  <ul>
                    {pos.reqs.map((r, j) => (
                      <li key={j}>{r}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Speculative */}
      <section className="speculative-section">
        <div className="container speculative-inner">
          <div>
            <span className="section-eyebrow">Don't See a Fit?</span>
            <h2 className="section-heading">Send a <em>Speculative</em> Application</h2>
            <p className="speculative-text">
              We are always interested in hearing from exceptional people. If you are passionate about commercial law and believe you would be a great addition to the Big House team, reach out directly.
            </p>
            <a
              href="mailto:bighouselawpractice@gmail.com?subject=Speculative Application"
              className="btn-gold"
            >
              <span>Send Your CV</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
