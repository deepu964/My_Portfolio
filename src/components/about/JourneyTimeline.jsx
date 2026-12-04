import React from "react";
import {
  Wrench,
  Cog,
  Compass,
  GraduationCap,
  Code2,
  Rocket
} from "lucide-react";

export function JourneyStep({ stepNumber, title, description, icon: Icon }) {
  return (
    <div className="journey-step-col">
      {/* Step Icon Node */}
      <div className="journey-node-wrapper">
        <div className="journey-icon-circle">
          <Icon size={24} className="journey-icon-svg" />
        </div>
        <span className="journey-step-number">{stepNumber}</span>
      </div>

      {/* Step Text Info */}
      <div className="journey-step-body">
        <h3 className="journey-step-title">{title}</h3>
        <p className="journey-step-desc">{description}</p>
      </div>
    </div>
  );
}

export default function JourneyTimeline() {
  const steps = [
    {
      stepNumber: "01",
      title: "Mechanical Engineering",
      description: "Completed my mechanical studies and built a technical foundation.",
      icon: Wrench
    },
    {
      stepNumber: "02",
      title: "CNC Operation & Programming",
      description: "Gained hands-on experience in CNC machine operation and programming, working with precision coordinates and structured logic.",
      icon: Cog
    },
    {
      stepNumber: "03",
      title: "Career Transition",
      description: "Inspired by the programming logic behind CNC machines, decided to transition into full-time software development.",
      icon: Compass
    },
    {
      stepNumber: "04",
      title: "Joined Brototype",
      description: "Started a self-learning bootcamp with weekly reviews and practical assessments.",
      icon: GraduationCap
    },
    {
      stepNumber: "05",
      title: "Consistent Learning",
      description: "Covered JavaScript, Node.js, Express, MongoDB, React and DSA through learning and practice.",
      icon: Code2
    },
    {
      stepNumber: "06",
      title: "Moving Forward",
      description: "Continuing to improve and preparing to contribute to real-world projects.",
      icon: Rocket
    }
  ];

  return (
    <section className="journey-section-wrapper">
      <div className="journey-header">
        <h2 className="journey-main-title">
          A Path of Learning, Growth & Persistence
        </h2>
      </div>

      <div className="journey-timeline-track">
        {/* Horizontal connector line for desktop */}
        <div className="journey-connecting-line" aria-hidden="true"></div>

        {/* 6 Equal Step Columns */}
        <div className="journey-steps-grid">
          {steps.map((step) => (
            <JourneyStep
              key={step.stepNumber}
              stepNumber={step.stepNumber}
              title={step.title}
              description={step.description}
              icon={step.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
