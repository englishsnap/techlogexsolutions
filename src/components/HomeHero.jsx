
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MoveDown,
} from "lucide-react";

import { homeData } from "../data/home";
import "./HomeHero.css";

const HomeHero = () => {
  const { hero } = homeData;

  return (
    <section className="home-hero">

      {/* Background Effects */}
      <div className="hero-background">
        <div className="hero-grid"></div>
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>
      </div>

      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="hero-title">
            {hero.title}
            <span className="hero-highlight">
              {hero.highlightedTitle}
            </span>
          </h1>

          <p className="hero-description">
            {hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">

            <Link
              to={hero.primaryButton.path}
              className="hero-btn-primary"
            >
              {hero.primaryButton.label}
              <ArrowUpRight size={19} />
            </Link>

            <Link
              to={hero.secondaryButton.path}
              className="hero-btn-secondary"
            >
              {hero.secondaryButton.label}
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Hero Stats */}
          <div className="hero-stats">

            {hero.stats.map((stat, index) => (
              <div className="hero-stat" key={stat.label}>

                <div className="hero-stat-number">
                  {stat.number}
                </div>

                <div className="hero-stat-label">
                  {stat.label}
                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Right Visual */}
        <div className="hero-visual">

          <div className="visual-top-label">
            <span className="visual-indicator"></span>
            {hero.visual.label}
          </div>

          <div className="visual-stage">

            {/* Orbital Rings */}
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            {/* Central Core */}
            <div className="visual-core">
              <div className="core-inner">
                <span className="core-symbol">T</span>
                <span className="core-label">
                  {hero.visual.centerLabel}
                </span>
                <span className="core-sub-label">
                  {hero.visual.centerSubLabel}
                </span>
              </div>
            </div>

            {/* Orbit Nodes */}
            <div className="orbit-node node-one">
              <span></span>
            </div>

            <div className="orbit-node node-two">
              <span></span>
            </div>

            <div className="orbit-node node-three">
              <span></span>
            </div>

            <div className="orbit-node node-four">
              <span></span>
            </div>

            {/* Floating Information Cards */}
            <div className="visual-card visual-card-top">
              <span className="visual-card-icon">01</span>
              <div>
                <strong>Research</strong>
                <small>Explore possibilities</small>
              </div>
            </div>

            <div className="visual-card visual-card-bottom">
              <span className="visual-card-icon">02</span>
              <div>
                <strong>Intelligence</strong>
                <small>Discover meaningful insights</small>
              </div>
            </div>

          </div>

          <div className="visual-bottom-label">
            <span>{hero.visual.coordinates}</span>
            <span>{hero.visual.status}</span>
          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll">
        <MoveDown size={16} />
        <span>SCROLL TO EXPLORE</span>
      </div>

      {/* Decorative Bottom Line */}
      <div className="hero-bottom-line"></div>

    </section>
  );
};

export default HomeHero;
