import React from "react";
import { Target } from "lucide-react";

export default function MyGoalCard() {
  return (
    <div className="about-goal-card">
      <div className="goal-icon-badge">
        <Target size={28} className="goal-target-icon" />
      </div>
      <h3 className="about-card-heading goal-heading">My Goal</h3>
      <p className="goal-desc-text">
        To become a skilled Full Stack Developer and contribute to meaningful real-world projects while continuously improving my skills and knowledge.
      </p>
    </div>
  );
}
