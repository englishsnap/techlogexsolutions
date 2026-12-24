import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Lightbulb,
  Network,
} from "lucide-react";

import { insightsHeroData } from "../data/insightsData";
import "./InsightsHero.css";

const InsightsHero = () => {
  const {
    eyebrow,
    title,
    highlightedTitle,
    description,
    primaryButton,
    secondaryButton,
    visualLabel,
    visualDescription,
    visualStats,
  } = insightsHeroData;

  return (
    <section className="insights-hero">
      <div className="insights-hero-grid" />

      <div className="insights-hero-glow insights-hero-glow-one" />
      <div className="insights-hero-glow insights-hero-glow-two" />

      <div className="insights-hero-container">
        <div className="insights-hero-content">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            {eyebrow}
          </div>

          <h1 className="insights-hero-title">
            {title}
            <span>{highlightedTitle}</span>
          </h1>

          <p className="insights-hero-description">{description}</p>

          <div className="insights-hero-actions">
            <a href="#insights-content" className="insights-hero-primary">
              {primaryButton}
              <ArrowUpRight size={18} />
            </a>

            <Link to="/research" className="insights-hero-secondary">
              {secondaryButton}
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="insights-hero-bottom">
            <span className="insights-hero-bottom-line" />
            <span>Knowledge creates new possibilities</span>
          </div>
        </div>

        <div className="insights-hero-visual">
          <div className="insights-visual-top">
            <span className="insights-visual-status">
              <span />
              KNOWLEDGE SYSTEM ACTIVE
            </span>
            <span className="insights-visual-index">INSIGHT / 001</span>
          </div>

          <div className="insights-visual-orbit">
            <div className="insights-orbit orbit-one" />
            <div className="insights-orbit orbit-two" />
            <div className="insights-orbit orbit-three" />

            <div className="insights-orbit-center">
              <div className="insights-center-icon">
                <Network size={34} strokeWidth={1.3} />
              </div>
              <span>KNOWLEDGE</span>
              <small>CONNECTED THINKING</small>
            </div>

            <div className="insights-orbit-node node-one">
              <BookOpen size={19} />
            </div>

            <div className="insights-orbit-node node-two">
              <Lightbulb size={19} />
            </div>

            <div className="insights-orbit-node node-three">
              <Network size={19} />
            </div>

            <span className="insights-orbit-label label-one">
              RESEARCH
            </span>
            <span className="insights-orbit-label label-two">
              IDEAS
            </span>
            <span className="insights-orbit-label label-three">
              PERSPECTIVES
            </span>
          </div>

          <div className="insights-visual-caption">
            <div>
              <span className="insights-caption-label">{visualLabel}</span>
              <p>{visualDescription}</p>
            </div>

            <div className="insights-caption-icon">
              <ArrowUpRight size={20} />
            </div>
          </div>

          <div className="insights-hero-stats">
            {visualStats.map((stat) => (
              <div className="insights-stat" key={stat.number}>
                <span>{stat.number}</span>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#insights-content" className="insights-hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
};

export default InsightsHero;