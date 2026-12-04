import React from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  Layers,
  BookOpen,
  MapPin,
  Github,
  Linkedin
} from "lucide-react";
import { personalInfo } from "../data/personal";

export default function HomePage() {
  return (
    <div className="homepage-wrapper">
      {/* Background Decorative Patterns (Pure CSS) */}
      <div className="hero-bg-shapes" aria-hidden="true">
        <div className="bg-shape-glow-left"></div>
        <div className="bg-shape-glow-right"></div>
        <div className="bg-dots-pattern"></div>
      </div>

      <div className="hero-content-container">
        {/* ================= HERO TWO-COLUMN GRID ================= */}
        <section className="hero-grid-section">
          
          {/* LEFT COLUMN: Narrative & Call to Actions */}
          <div className="hero-left-col">
            
            {/* Developer Pill Badge */}
            <div className="hero-pill-badge">
              <span className="pill-orange-dot"></span>
              <span className="pill-badge-label">Full Stack Developer</span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-primary-heading">
              Hi, I'm Deepak<span className="orange-dot">.</span>
              <span className="heading-second-line">
                I build for the web<span className="orange-dot">.</span>
              </span>
            </h1>

            {/* Role Title */}
            <h2 className="hero-role-accent">
              Full Stack Developer
            </h2>

            {/* Description */}
            <p className="hero-lead-text">
              From mechanical engineering and CNC machine operation & programming to software development. I build practical web applications with <strong>JavaScript</strong> and the <strong>MERN</strong> stack.
            </p>

            {/* Action Buttons */}
            <div className="hero-buttons-row">
              <Link to="/projects" className="btn-navy-primary">
                <span>Explore my work</span>
                <span className="btn-arrow-symbol">→</span>
              </Link>

              <Link to="/about" className="btn-outline-secondary">
                <span>My journey</span>
              </Link>
            </div>

            {/* Social Profile Links */}
            <div className="hero-socials-row">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="hero-social-item"
                aria-label="GitHub Profile"
              >
                <Github size={20} className="hero-social-icon" />
                <span className="hero-social-text">GitHub</span>
              </a>

              <span className="hero-social-separator" aria-hidden="true">|</span>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero-social-item"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} className="hero-social-icon" />
                <span className="hero-social-text">LinkedIn</span>
              </a>
            </div>

          </div>

          {/* RIGHT COLUMN: Visual Showcase & Portrait */}
          <div className="hero-right-col">
            
            {/* 1. Decorative Curved Line (SVG ~70% circular arc) */}
            <div className="decorative-arc-wrapper" aria-hidden="true">
              <svg
                className="hero-decorative-arc"
                viewBox="0 0 650 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 50 440 A 285 285 0 1 1 565 220"
                  stroke="#FFD5A6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* 2. Partially Visible Oversized Orange Circle (#FFD5A6) */}
            <div className="hero-partial-orange-circle" aria-hidden="true"></div>

            {/* 3. Real Cutout Portrait Image (Face, Shoulders, Upper Body - Hands Cropped) */}
            <div className="portrait-image-frame">
              <img
                src="/deepak-bust.png"
                alt="Deepak - Full Stack Developer"
                className="portrait-person-img"
              />
            </div>

            {/* 4. Floating Developer Card (Upper Right) */}
            <div className="floating-dev-badge">
              <div className="floating-icon-wrap">
                <Code2 size={16} className="text-orange-code" />
              </div>
              <div className="floating-badge-body">
                <span className="floating-badge-heading">Building</span>
                <ul className="floating-badge-bullets">
                  <li><span className="bullet-dot">•</span> Learning</li>
                  <li><span className="bullet-dot">•</span> Improving</li>
                </ul>
              </div>
            </div>

            {/* 5. Location Tag (Middle Right) */}
            <div className="floating-location-tag">
              <MapPin size={16} className="location-pin-symbol" />
              <div className="location-info-stack">
                <span className="location-pre">Based in</span>
                <span className="location-name">{personalInfo.location || "Kerala, India"}</span>
              </div>
            </div>

          </div>

        </section>

        {/* ================= BOTTOM HIGHLIGHT SECTION ================= */}
        <section className="bottom-highlights-wrapper">
          <div className="bottom-highlights-card">
            
            {/* Column 1: Full Stack JavaScript */}
            <div className="highlight-column">
              <div className="highlight-icon-bubble">
                <Code2 size={24} className="highlight-icon-svg" />
              </div>
              <div className="highlight-column-text">
                <h3 className="highlight-column-title">Full Stack JavaScript</h3>
                <p className="highlight-column-desc">
                  Building scalable web applications with modern JavaScript.
                </p>
              </div>
            </div>

            {/* Column 2: MERN Stack Projects */}
            <div className="highlight-column">
              <div className="highlight-icon-bubble">
                <Layers size={24} className="highlight-icon-svg" />
              </div>
              <div className="highlight-column-text">
                <h3 className="highlight-column-title">MERN Stack Projects</h3>
                <p className="highlight-column-desc">
                  Hands-on projects using MongoDB, Express.js, React & Node.js.
                </p>
              </div>
            </div>

            {/* Column 3: Continuous Learning */}
            <div className="highlight-column">
              <div className="highlight-icon-bubble">
                <BookOpen size={24} className="highlight-icon-svg" />
              </div>
              <div className="highlight-column-text">
                <h3 className="highlight-column-title">Continuous Learning</h3>
                <p className="highlight-column-desc">
                  Always learning, improving, and building better every day.
                </p>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
