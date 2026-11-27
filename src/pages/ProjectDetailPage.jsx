import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { projects } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams();

  // Match project by slug, alias, or id
  const project = projects.find(
    (p) =>
      p.slug === slug ||
      (p.aliases && p.aliases.includes(slug)) ||
      p.id === slug
  );

  const currentIndex = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!project) {
    return (
      <div className="project-not-found-container">
        <div className="project-not-found-card">
          <AlertCircle size={40} className="text-orange" />
          <h2>Project Not Found</h2>
          <p>The requested project ("{slug}") could not be found.</p>
          <Link to="/projects" className="btn-explore-project mt-4">
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="project-detail-wrapper">
      <div className="detail-container">
        
        {/* ================= 1. BACK TO PROJECTS ================= */}
        <div className="detail-back-bar">
          <Link to="/projects" className="detail-back-link">
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* ================= 2, 3, 4. TITLE, INTRO, CATEGORY & ROLE ================= */}
        <header className="detail-header-block">
          <div className="detail-meta-tags-row">
            <span className="detail-num-tag">{project.number}</span>
            <span className="detail-category-tag">{project.category}</span>
            <span className="detail-role-tag">Role: {project.role}</span>
          </div>

          <h1 className="detail-page-title">{project.title}</h1>

          <p className="detail-page-intro">
            {project.shortDescription}
          </p>

          {/* ================= 9. LIVE & GITHUB ACTION BUTTONS ================= */}
          <div className="detail-action-buttons">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-detail-action primary"
              >
                <ExternalLink size={15} />
                <span>Visit Live Website</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-detail-action secondary"
              >
                <Github size={15} />
                <span>GitHub Repository</span>
              </a>
            )}

            {!project.liveUrl && (
              <span className="detail-private-badge">
                Internal Enterprise Architecture (Confidential Environment)
              </span>
            )}
          </div>
        </header>

        {/* ================= PROJECT SCREENSHOT ================= */}
        <div className="detail-single-screenshot-frame">
          <img
            src={project.image}
            alt={`${project.title} interface screenshot`}
            className="detail-single-screenshot"
          />
        </div>

        {/* ================= 5. ABOUT THE PROJECT ================= */}
        <section className="detail-card-section">
          <h2 className="detail-section-title">About the Project</h2>
          <p className="detail-section-paragraph">{project.about}</p>
        </section>

        {/* ================= 6. KEY FEATURES ================= */}
        <section className="detail-card-section">
          <h2 className="detail-section-title">Key Features</h2>
          <ul className="detail-bullet-list">
            {project.keyFeatures.map((feat, idx) => (
              <li key={idx} className="detail-bullet-item">
                <CheckCircle2 size={16} className="bullet-icon text-orange" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ================= 7. MY CONTRIBUTION / IMPLEMENTATION ================= */}
        <section className="detail-card-section">
          <h2 className="detail-section-title">My Contribution / Implementation</h2>
          <ul className="detail-bullet-list">
            {project.myContribution.map((contrib, idx) => (
              <li key={idx} className="detail-bullet-item">
                <span className="bullet-check text-orange">✔</span>
                <span>{contrib}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ================= 8. TECHNOLOGIES USED ================= */}
        <section className="detail-card-section">
          <h2 className="detail-section-title">Technologies Used</h2>
          <div className="detail-tech-tags-wrap">
            {project.technologies.map((tech) => (
              <span key={tech} className="detail-tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* ================= 10. PREV / NEXT NAVIGATION ================= */}
        <nav className="detail-nav-pagination" aria-label="Project pagination">
          <Link to={`/projects/${prevProject.slug}`} className="pagination-link prev">
            <span className="pagination-sub">Previous</span>
            <span className="pagination-name">← {prevProject.title}</span>
          </Link>

          <Link to="/projects" className="pagination-center-pill">
            All Projects
          </Link>

          <Link to={`/projects/${nextProject.slug}`} className="pagination-link next">
            <span className="pagination-sub">Next</span>
            <span className="pagination-name">{nextProject.title} →</span>
          </Link>
        </nav>

      </div>
    </div>
  );
}
