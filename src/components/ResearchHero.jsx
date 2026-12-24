import { ArrowDown, ArrowUpRight, Microscope } from "lucide-react";
import { Link } from "react-router-dom";

import { researchHeroData } from "../data/researchData";
import "./ResearchHero.css";

const ResearchHero = () => {
  const {
    eyebrow,
    title,
    highlightedTitle,
    description,
    primaryButton,
    secondaryButton,
    visualLabel,
    visualDescription,
    researchStats,
  } = researchHeroData;

  return (
    <section className="research-hero">
      <div className="research-hero-grid"></div>
      <div className="research-hero-glow research-hero-glow-one"></div>
      <div className="research-hero-glow research-hero-glow-two"></div>

      <div className="research-hero-container">
        {/* Left Content */}
        <div className="research-hero-content">
          <div className="research-hero-eyebrow">
            <span className="eyebrow-line"></span>
            <span>{eyebrow}</span>
          </div>

          <h1 className="research-hero-title">
            {title}
            <span>{highlightedTitle}</span>
          </h1>

          <p className="research-hero-description">{description}</p>

          <div className="research-hero-actions">
            <a
              href="#research-focus"
              className="research-hero-btn research-hero-btn-primary"
            >
              {primaryButton}
              <ArrowDown size={17} />
            </a>

            <Link
              to="/contact"
              className="research-hero-btn research-hero-btn-secondary"
            >
              {secondaryButton}
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="research-hero-bottom">
            <span className="research-hero-bottom-line"></span>
            <span>Curiosity creates possibilities.</span>
          </div>
        </div>

        {/* Right Visual */}
        <div className="research-hero-visual">
          <div className="research-visual-orbit research-visual-orbit-one"></div>
          <div className="research-visual-orbit research-visual-orbit-two"></div>
          <div className="research-visual-orbit research-visual-orbit-three"></div>

          <div className="research-visual-center">
            <div className="research-visual-center-inner">
              <Microscope size={46} strokeWidth={1.1} />
              <span>RESEARCH</span>
            </div>
          </div>

          <div className="research-visual-dot research-dot-one"></div>
          <div className="research-visual-dot research-dot-two"></div>
          <div className="research-visual-dot research-dot-three"></div>

          <div className="research-visual-card research-visual-card-top">
            <span className="research-visual-card-index">01 / INSIGHT</span>
            <span className="research-visual-card-text">
              Discover the unknown
            </span>
          </div>

          <div className="research-visual-card research-visual-card-bottom">
            <span className="research-visual-card-index">02 / ANALYSIS</span>
            <span className="research-visual-card-text">
              Turn knowledge into clarity
            </span>
          </div>

          <div className="research-visual-caption">
            <span className="research-caption-indicator"></span>
            <div>
              <span className="research-caption-label">{visualLabel}</span>
              <p>{visualDescription}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Research Stats */}
      <div className="research-hero-stats">
        {researchStats.map((stat) => (
          <div className="research-hero-stat" key={stat.number}>
            <span className="research-stat-number">{stat.number}</span>
            <span className="research-stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ResearchHero;