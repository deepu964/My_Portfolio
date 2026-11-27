import React from "react";
import { Quote } from "lucide-react";

export default function AboutClosing() {
  return (
    <section className="about-closing-wrapper">
      <div className="about-closing-card">
        <div className="closing-quote-icon-wrap">
          <Quote size={24} className="closing-quote-icon" />
        </div>
        <p className="closing-quote-text">
          "This journey is not about where I started, but about where I'm going and how I keep growing every day."
        </p>
      </div>
    </section>
  );
}
