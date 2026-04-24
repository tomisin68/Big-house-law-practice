import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, Share2, Rss, ArrowUpRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <img src="/bh.png" alt="Big House Law Practice" width={110} height={84} />
          <p className="footer__tagline">
            Client First.<br />Results Always.
          </p>
          <p className="footer__desc">
            A commercial law practice with strong positioning in sports, entertainment, and technology — operating across Nigeria and the United Kingdom.
          </p>
          <div className="footer__socials">
            <a href="#" aria-label="LinkedIn" className="social-icon"><Globe size={16} /></a>
            <a href="#" aria-label="Twitter / X" className="social-icon"><Share2 size={16} /></a>
            <a href="#" aria-label="Instagram" className="social-icon"><Rss size={16} /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Practice Areas</h4>
          <ul>
            <li><Link to="/practice-areas">Sports Ecosystem</Link></li>
            <li><Link to="/practice-areas">Entertainment & Music</Link></li>
            <li><Link to="/practice-areas">Technology & Fintech</Link></li>
            <li><Link to="/practice-areas">Corporate & Commercial</Link></li>
            <li><Link to="/practice-areas">Real Estate</Link></li>
            <li><Link to="/practice-areas">Family Law</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">The Firm</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/team">Our Team</Link></li>
            <li><Link to="/insights">Insights</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Get In Touch</h4>
          <ul className="footer__contact-list">
            <li>
              <Phone size={14} className="footer__contact-icon" />
              <a href="tel:+2347037931163">+234 703 793 1163</a>
            </li>
            <li>
              <Mail size={14} className="footer__contact-icon" />
              <a href="mailto:bighouselawpractice@gmail.com">bighouselawpractice@gmail.com</a>
            </li>
          </ul>
          <Link to="/contact" className="footer__consult-btn">
            <span>Book a Consultation</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>&copy; {year} Big House Law Practice. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Disclaimer</a>
          <a href="#">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
