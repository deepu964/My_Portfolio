import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function CurrentFocusCard() {
  const focusItems = [
    "Strengthening Full Stack Development skills.",
    "Building scalable and user-friendly applications.",
    "Improving programming logic and problem-solving.",
    "Exploring advanced concepts and best practices.",
    "Preparing to contribute to real-world projects."
  ];

  return (
    <div className="about-focus-card">
      <h3 className="about-card-heading">My Current Focus</h3>
      <ul className="about-focus-list">
        {focusItems.map((item, idx) => (
          <li key={idx} className="about-focus-item">
            <CheckCircle2 size={16} className="focus-check-icon" />
            <span className="focus-item-text">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
