import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <div className="projects-page-wrapper">
      <div className="projects-container">
        
        {/* ================= HEADER ================= */}
        <header className="projects-header">
          <div className="projects-pill-badge">
            <span className="pill-orange-dot"></span>
            <span className="pill-badge-label">Projects</span>
          </div>

          <h1 className="projects-main-title">
            From ideas to applications, built one project at a time<span className="orange-dot">.</span>
          </h1>

          <p className="projects-header-desc">
            A collection of web applications built with JavaScript, React, Node.js, and cloud services.
          </p>
        </header>

        {/* ================= 2-COLUMN UNIFORM PROJECT GRID ================= */}
        <section className="projects-uniform-grid" aria-label="Projects List">
          {projects.map((project) => (
            <article key={project.id} className="project-grid-card" aria-label={project.title}>
              
              {/* 1. Project Screenshot */}
              <div className="project-card-image-box">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="project-card-img"
                  loading="lazy"
                />
                {/* 2. Project Number Badge */}
                <span className="project-card-num-badge">{project.number}</span>
              </div>

              {/* Card Body */}
              <div className="project-card-body">
                
                {/* 4. Short Category Label */}
                <span className="project-card-category">{project.category}</span>

                {/* 3. Project Title */}
                <h2 className="project-card-title">
                  <Link to={`/projects/${project.slug}`} className="project-title-link">
                    {project.title}
                  </Link>
                </h2>

                {/* 5. One Short Description (Max 2 lines) */}
                <p className="project-card-summary">
                  {project.shortDescription}
                </p>

                {/* 6. Explore Project Button (Aligned to Bottom) */}
                <div className="project-card-footer">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="btn-explore-project"
                    aria-label={`Explore ${project.title}`}
                  >
                    <span>Explore Project</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>

              </div>

            </article>
          ))}
        </section>

      </div>
    </div>
  );
}
