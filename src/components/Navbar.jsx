import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Projects", path: "/projects" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <nav className="site-navbar">
      {/* Brand Monogram */}
      <Link to="/" className="site-logo" aria-label="Deepak Home" onClick={() => setMobileMenuOpen(false)}>
        <span className="brand-logo-mark">
          <span className="brand-letter-d">D</span>
          <span className="brand-dot-orange"></span>
        </span>
      </Link>

      {/* Desktop Navigation Links */}
      <div className="site-nav-links">
        {navLinks.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) => `site-nav-item ${isActive ? "active" : ""}`}
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Resume CTA - Opens resume in new tab to view directly */}
      <div className="nav-actions-desktop">
        <a 
          href="/resume.pdf" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="site-resume-btn"
          title="View Resume"
        >
          <FileText size={15} />
          <span>Resume</span>
        </a>
      </div>

      {/* Mobile Hamburger Toggle */}
      <button 
        type="button" 
        className="mobile-menu-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle navigation menu"
      >
        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-dropdown-menu">
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => `mobile-nav-item ${isActive ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <a 
            href="/resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-resume-btn" 
            onClick={() => setMobileMenuOpen(false)}
          >
            <FileText size={15} />
            <span>View Resume</span>
          </a>
        </div>
      )}
    </nav>
  );
}
