import React from "react";
import { Quote } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="about-hero-wrapper">
      {/* Background Decorative Patterns (Pure CSS - exact from Home page) */}
      <div className="hero-bg-shapes" aria-hidden="true">
        <div className="bg-shape-glow-left"></div>
        <div className="bg-shape-glow-right"></div>
        <div className="bg-dots-pattern"></div>
      </div>

      <div className="about-hero-grid">
        {/* Left Column: Story Introduction */}
        <div className="about-hero-left">
          {/* Badge */}
          <div className="about-badge-pill">
            <span className="about-badge-dot"></span>
            <span className="about-badge-text">About Me</span>
          </div>

          {/* Main Heading */}
          <h1 className="about-main-heading">
            My journey from machines to modern{" "}
            <span className="about-highlight-orange">web applications</span>.
          </h1>

          {/* Description */}
          <p className="about-lead-desc">
            I'm Deepak, a Full Stack Developer who transitioned from Mechanical Engineering and CNC machine operation & programming into software development. Writing CNC programs sparked my interest in logic and problem-solving, leading me to build practical web applications with the MERN stack.
          </p>

          {/* Quote Box */}
          <div className="about-quote-card">
            <Quote size={20} className="about-quote-icon" />
            <p className="about-quote-content">
              "Discipline from machines, logic from code, and consistency from my journey."
            </p>
          </div>
        </div>

        {/* Right Column: Clean Portrait & Background Arc + Circle (no floating badges) */}
        <div className="hero-right-col about-hero-right-custom">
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
        </div>
      </div>
    </section>
  );
}
