import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Multi-column grid */}
        <div className="footer-main-grid">
          {/* Column 1: Brand & Identity */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-brand" onClick={scrollToTop}>
              <img
                src="/logo.jpeg"
                alt="Qantyrix Tech LLC"
                className="footer-logo-img"
              />
            </Link>

            <p className="footer-mission-text">
              Qantyrix Tech LLC is a premier technology consultancy specializing in high-performance Data Engineering, Agentic AI, Cloud Warehousing (Snowflake, Databricks, BigQuery, AWS), and Enterprise Cybersecurity (ISO 27001, DLP, Zero-Trust).
            </p>

            <div className="footer-cert-badges">
              <span className="footer-badge">
                <ShieldCheck size={13} className="text-blue" /> ISO 27001 Lead Auditor
              </span>
              <span className="footer-badge">
                <ShieldCheck size={13} className="text-blue" /> Google Cloud Certified
              </span>
              <span className="footer-badge">
                <Sparkles size={13} className="text-blue" /> AI 201 Data Science
              </span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><a href="/#techstack">Tech Stack & Tooling</a></li>
              <li><Link to="/about">About Qantyrix</Link></li>
              <li><Link to="/founder">Leadership & Co-Founders</Link></li>
              <li><Link to="/why-us">Why Choose Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="footer-col">
            <h4 className="footer-col-title">Practice Areas</h4>
            <ul className="footer-links-list">
              <li><Link to="/services">AI</Link></li>
              <li><Link to="/services">Cybersecurity</Link></li>
              <li><Link to="/services">Data Engineering</Link></li>
              <li><Link to="/services">Data Science</Link></li>
              <li><Link to="/services">Data Analytics</Link></li>
              <li><Link to="/services">Information Security</Link></li>
            </ul>
          </div>

          {/* Column 4: Direct Leadership Contact Info */}
          <div className="footer-col">
            <h4 className="footer-col-title">Leadership</h4>
            <div className="footer-contact-items">
              <div className="footer-founder-contact-card">
                <span className="contact-founder-label">Cybersecurity & Programs:</span>
                <a href="mailto:gaurav@trehans.us" className="f-contact-link">
                  <Mail size={14} className="text-blue" />
                  <span>gaurav@trehans.us</span>
                </a>
                <a href="tel:+16177631112" className="f-contact-link">
                  <Phone size={14} className="text-blue" />
                  <span>(617)-763-1112</span>
                </a>
              </div>

              <div className="footer-founder-contact-card">
                <span className="contact-founder-label">Data & AI Architecture:</span>
                <a href="mailto:akshdashandilya@gmail.com" className="f-contact-link">
                  <Mail size={14} className="text-blue" />
                  <span>akshdashandilya@gmail.com</span>
                </a>
                <a href="tel:+19733702024" className="f-contact-link">
                  <Phone size={14} className="text-blue" />
                  <span>+1 (973) 370-2024</span>
                </a>
              </div>

              <div className="f-contact-link">
                <MapPin size={14} className="text-blue" />
                <span>East Coast US & NYC Metropolitan Area</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="copyright-text">
            © {new Date().getFullYear()} <strong>Qantyrix Tech LLC</strong>. All rights reserved. Registered in USA.
          </div>
          <div className="footer-legal-links">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Qantyrix Tech LLC ensures strict client confidentiality and non-disclosure (NDA) protection for all client datasets.'); }}>Privacy Policy</a>
            <span>•</span>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service: All engagements backed by comprehensive Service Level Agreements (SLAs).'); }}>Terms of Service</a>
            <span>•</span>
            <a href="#security" onClick={(e) => { e.preventDefault(); alert('Security: AES-256 cloud encryption, SOC2 readiness, and zero data storage without explicit permission.'); }}>Security Governance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
