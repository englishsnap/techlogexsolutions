
import {
  Search,
  Brain,
  Target,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

import { homeData } from "../data/home";
import "./HomeIntro.css";

const iconMap = {
  search: Search,
  brain: Brain,
  target: Target,
};

const HomeIntro = () => {
  const { intro } = homeData;

  return (
    <section className="home-intro">

      {/* Background Effects */}
      <div className="intro-background">
        <div className="intro-glow"></div>
      </div>

      <div className="intro-container">

        {/* Introduction Main Grid */}
        <div className="intro-main-grid">

          {/* Left Content */}
          <div className="intro-content">

            <div className="intro-eyebrow">
              <span></span>
              {intro.eyebrow}
            </div>

            <h2 className="intro-title">
              {intro.title}
              <span>{intro.highlightedTitle}</span>
            </h2>

            <p className="intro-description">
              {intro.description}
            </p>

            <p className="intro-secondary-description">
              {intro.secondaryDescription}
            </p>

            <Link
              to={intro.button.path}
              className="intro-button"
            >
              {intro.button.label}
              <ArrowUpRight size={18} />
            </Link>

          </div>

          {/* Right Visual */}
          <div className="intro-visual">

            <div className="intro-visual-header">
              <span className="intro-visual-dot"></span>
              {intro.visual.topLabel}
            </div>

            <div className="intro-visual-stage">

              {/* Circular Rings */}
              <div className="intro-orbit intro-orbit-one"></div>
              <div className="intro-orbit intro-orbit-two"></div>
              <div className="intro-orbit intro-orbit-three"></div>

              {/* Center */}
              <div className="intro-center">

                <Sparkles
                  size={24}
                  className="intro-center-icon"
                />

                <span className="intro-center-number">
                  {intro.visual.centerNumber}
                </span>

                <span className="intro-center-title">
                  {intro.visual.centerTitle}
                </span>

                <span className="intro-center-description">
                  {intro.visual.centerDescription}
                </span>

              </div>

              {/* Orbit Labels */}
              {intro.visual.orbitLabels.map((label, index) => (
                <div
                  className={`intro-orbit-label intro-label-${index + 1}`}
                  key={label}
                >
                  <span></span>
                  {label}
                </div>
              ))}

            </div>

            <div className="intro-visual-footer">
              {intro.visual.bottomLabel}
            </div>

          </div>

        </div>

        {/* Philosophy Section */}
        <div className="intro-philosophy">

          <div className="philosophy-heading">

            <div>
              <div className="intro-eyebrow">
                <span></span>
                {intro.philosophy.eyebrow}
              </div>

              <h3 className="philosophy-title">
                {intro.philosophy.title}
              </h3>
            </div>

          </div>

          {/* Philosophy Cards */}
          <div className="philosophy-grid">

            {intro.philosophy.cards.map((card) => {
              const Icon = iconMap[card.icon];

              return (
                <article
                  className="philosophy-card"
                  key={card.number}
                >

                  <div className="philosophy-card-top">

                    <div className="philosophy-icon">
                      {Icon && <Icon size={23} />}
                    </div>

                    <span className="philosophy-number">
                      / {card.number}
                    </span>

                  </div>

                  <h4>{card.title}</h4>

                  <p>{card.description}</p>

                  <div className="philosophy-card-line"></div>

                </article>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default HomeIntro;
