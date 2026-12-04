import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";
import { personalInfo } from "../data/personal";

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
      {/* Brand Logo */}
      <Link to="/" className="site-logo" aria-label="Deepak MV Home" onClick={() => setMobileMenuOpen(false)}>
        <svg width="28" height="28" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <path d="M13 7C13 7 18 13.5 18 22C18 30.5 13 37 13 37C13 37 8 30.5 8 22C8 13.5 13 7 13 7Z" fill="#0F172A" />
          <path d="M16 8C25 8 36 13.5 36 22C36 30.5 25 36 16 36C22 30.5 27 26.5 27 22C27 17.5 22 13.5 16 8Z" fill="#52525B" />
        </svg>
        <span className="site-logo-title">{personalInfo.fullName}</span>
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
