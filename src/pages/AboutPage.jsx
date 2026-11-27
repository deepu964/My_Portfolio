import React from "react";
import AboutHero from "../components/about/AboutHero";
import JourneyTimeline from "../components/about/JourneyTimeline";
import TechnologiesCard from "../components/about/TechnologiesCard";
import CurrentFocusCard from "../components/about/CurrentFocusCard";
import MyGoalCard from "../components/about/MyGoalCard";
import AboutClosing from "../components/about/AboutClosing";

export default function AboutPage() {
  return (
    <div className="about-page-wrapper">
      <div className="about-page-inner">
        {/* 1. HERO SECTION */}
        <AboutHero />

        {/* 2. CAREER JOURNEY TIMELINE */}
        <JourneyTimeline />

        {/* 3. LOWER SECTION (6fr 4fr 2fr) */}
        <section className="about-lower-grid-section">
          <div className="about-lower-grid">
            <TechnologiesCard />
            <CurrentFocusCard />
            <MyGoalCard />
          </div>
        </section>

        {/* 4. CLOSING STATEMENT */}
        <AboutClosing />
      </div>
    </div>
  );
}
