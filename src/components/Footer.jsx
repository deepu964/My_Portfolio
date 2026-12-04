import React from "react";
import { Link } from "react-router-dom";
import { Mail, FileText, ArrowUp, Github, Linkedin, ExternalLink, MapPin } from "lucide-react";
import { personalInfo } from "../data/personal";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      {/* Top Banner */}
      <div className="footer-top-banner">
        <div className="footer-banner-container">
          <div className="footer-banner-text">
            <h2>
              Ready to build something meaningful? <span>Let's connect.</span>
            </h2>
            <p>
              I am actively preparing and open for full-stack developer roles, team opportunities, and real-world software engineering collaborations.
            </p>
          </div>

          <div className="footer-banner-actions">
            <Link to="/contact" className="btn-primary-olive">
              <Mail size={16} />
              <span>Get in Touch</span>
            </Link>

            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary-outline"
              title="View Resume"
            >
              <FileText size={16} />
              <span>View Resume</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main 4-Column Grid */}
      <div className="footer-main-grid">
        {/* Column 1: Brand & Status */}
        <div className="footer-col">
          <div className="footer-brand">
            <svg width="26" height="26" viewBox="0 0 44 44" fill="none">
              <path d="M13 7C13 7 18 13.5 18 22C18 30.5 13 37 13 37C13 37 8 30.5 8 22C8 13.5 13 7 13 7Z" fill="#0F172A" />
              <path d="M16 8C25 8 36 13.5 36 22C36 30.5 25 36 16 36C22 30.5 27 26.5 27 22C27 17.5 22 13.5 16 8Z" fill="#52525B" />
            </svg>
            <span className="footer-brand-title">{personalInfo.fullName}</span>
          </div>

          <p className="footer-bio">
            Full Stack Developer with a background in mechanical engineering and CNC machine operation & programming, transitioned into web application development through rigorous self-learning.
          </p>

          <div className="footer-status-pill">
            <span className="footer-status-dot"></span>
            <span>Available for Full-Time Roles</span>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About My Journey</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Featured Projects */}
        <div className="footer-col">
          <h4>Projects</h4>
          <ul className="footer-links-list">
            <li><Link to="/projects/chronox">ChronoX Watches</Link></li>
            <li><Link to="/projects/sedx">Sedx B2B Portal</Link></li>
            <li><Link to="/projects/collabs">CollabS</Link></li>
            <li><Link to="/projects/smart-money-manager">Smart Money Manager</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact & Socials */}
        <div className="footer-col">
          <h4>Connect</h4>
          <div className="footer-contact-info">
            <a href={`mailto:${personalInfo.email}`} className="footer-contact-item">
              <Mail size={15} />
              <span>{personalInfo.email}</span>
            </a>

            <div className="footer-contact-item">
              <MapPin size={15} />
              <span>{personalInfo.location} (Open to Remote)</span>
            </div>
          </div>

          <div className="footer-social-row">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              className="social-btn-github"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>

            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-btn-linkedin"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <span>© {new Date().getFullYear()} Deepak MV. Built with React & Vite.</span>
        <button
          onClick={scrollToTop}
          className="footer-back-top"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}

