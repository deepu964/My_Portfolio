import React from "react";

export default function TechnologiesCard() {
  const technologies = [
    {
      name: "JavaScript",
      icon: (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M6.5 17.5c.5.8 1.2 1.3 2.1 1.3 1.2 0 1.9-.6 1.9-1.9v-6.4h-1.8v6.4c0 .5-.2.8-.7.8-.4 0-.7-.2-.9-.6l-.6.4zm8.2-.1c.6.9 1.4 1.4 2.5 1.4 1.3 0 2.2-.7 2.2-1.8 0-1.2-.8-1.7-2.1-2.2-1.3-.5-1.7-.8-1.7-1.4 0-.5.4-1 1.4-1 .8 0 1.3.3 1.7.9l.6-.4c-.5-.8-1.3-1.2-2.3-1.2-1.4 0-2.1.8-2.1 1.7 0 1.1.7 1.6 1.9 2.1 1.3.5 1.9.9 1.9 1.6 0 .7-.6 1.1-1.5 1.1-.9 0-1.6-.4-2-1.1l-.5.4z"
            fill="#000000"
          />
        </svg>
      )
    },
    {
      name: "Node.js",
      icon: (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2.5l11.7 6.75v13.5L16 29.5 4.3 22.75V9.25L16 2.5z"
            fill="#339933"
          />
          <path
            d="M16 11.2a4.8 4.8 0 100 9.6 4.8 4.8 0 000-9.6zm0 7.8a3 3 0 110-6 3 3 0 010 6z"
            fill="#FFFFFF"
          />
        </svg>
      )
    },
    {
      name: "Express.js",
      icon: (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="6" fill="#18181B" />
          <text
            x="50%"
            y="54%"
            dominantBaseline="middle"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      )
    },
    {
      name: "MongoDB",
      icon: (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2.5C16 2.5 9 10.5 9 18a7 7 0 0013.8 1.8A6.8 6.8 0 0023 18c0-7.5-7-15.5-7-15.5z"
            fill="#47A248"
          />
          <path
            d="M16 2.5v27c-.3 0-.6-.1-.8-.3-.5-.4-.7-1.1-.7-1.7v-7.5c0-4 1.5-8 1.5-17.5z"
            fill="#499D4A"
          />
        </svg>
      )
    },
    {
      name: "React",
      icon: (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="6" fill="#20232A" />
          <ellipse cx="16" cy="16" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="4"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="4"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <circle cx="16" cy="16" r="2" fill="#61DAFB" />
        </svg>
      )
    },
    {
      name: "HTML",
      icon: (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <path d="M5.5 3.5l2 22.5 8.5 2.5 8.5-2.5 2-22.5h-21z" fill="#E34F26" />
          <path d="M16 5.5v21l6.7-1.9 1.6-19.1H16z" fill="#EF652A" />
          <path
            d="M16 10h-5.2l.3 3.5H16v-3.5zm0 6h-3.3l.3 3.5h3v-3.5zm0 5.4l-.1.1-2.4-.7-.2-1.8H8.5l.3 3.5 7.2 2v-3.1zm5.2-11.4H16v3.5h4.9l-.4 4.5H16v3.5h3.2l-.3 3.8-2.9.8v3.1l7.2-2 1-13.4z"
            fill="#FFFFFF"
          />
        </svg>
      )
    },
    {
      name: "CSS",
      icon: (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <path d="M5.5 3.5l2 22.5 8.5 2.5 8.5-2.5 2-22.5h-21z" fill="#1572B6" />
          <path d="M16 5.5v21l6.7-1.9 1.6-19.1H16z" fill="#33A9DC" />
          <path
            d="M16 10H10.8l.3 3.5H16v-3.5zm0 6H12.7l.3 3.5h3v-3.5zm0 5.4l-.1.1-2.4-.7-.2-1.8H8.5l.3 3.5 7.2 2v-3.1zm5.2-11.4H16v3.5h4.9l-.4 4.5H16v3.5h3.2l-.3 3.8-2.9.8v3.1l7.2-2 1-13.4z"
            fill="#FFFFFF"
          />
        </svg>
      )
    },
    {
      name: "Git & GitHub",
      icon: (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="6" fill="#181717" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 6.5C10.75 6.5 6.5 10.75 6.5 16c0 4.2 2.73 7.76 6.51 9.02.48.09.65-.21.65-.46 0-.23-.01-.98-.01-1.78-2.64.57-3.2-.64-3.2-.64-.43-1.1-.1.06-1.06-1.35-1.06-.87-.6-.07-.58.07-.58.96.07 1.47 1 1.47 1 .86 1.46 2.25 1.04 2.8.8.09-.62.34-1.04.61-1.28-2.11-.24-4.33-1.05-4.33-4.7 0-1.04.37-1.89.98-2.56-.1-.24-.43-1.21.09-2.52 0 0 .8-.26 2.63.98.76-.21 1.58-.32 2.39-.32.81 0 1.63.11 2.39.32 1.83-1.24 2.63-.98 2.63-.98.52 1.31.19 2.28.1 2.52.61.67.98 1.52.98 2.56 0 3.66-2.22 4.45-4.34 4.69.35.3.66.89.66 1.8 0 1.3-.01 2.35-.01 2.67 0 .26.17.56.66.46 3.78-1.26 6.5-4.82 6.5-9.02 0-5.25-4.25-9.5-9.5-9.5z"
            fill="#FFFFFF"
          />
        </svg>
      )
    }
  ];

  return (
    <div className="about-tech-card">
      <h3 className="about-card-heading">Technologies I've Learned</h3>
      <div className="about-tech-grid">
        {technologies.map((tech) => (
          <div key={tech.name} className="tech-badge-box" title={tech.name}>
            <div className="tech-icon-container">{tech.icon}</div>
            <span className="tech-badge-label">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
