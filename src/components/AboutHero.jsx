import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Microscope,
  Network,
} from "lucide-react";

import { Link } from "react-router-dom";

import { aboutHeroData } from "../data/aboutData";
import "./AboutHero.css";

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="about-hero-container">

        {/* Breadcrumb */}
        <div className="about-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{aboutHeroData.breadcrumb}</span>
        </div>

        <div className="about-hero-layout">

          {/* Text Content */}
          <div className="about-hero-content">

            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {aboutHeroData.eyebrow}
            </span>

            <h1>
              Curiosity Drives Us.
              <span> Research Defines Us.</span>
            </h1>

            <p>{aboutHeroData.description}</p>

            <div className="about-hero-actions">
              <a href="#our-story" className="about-hero-button">
                Discover Our Story
                <ArrowDown size={17} />
              </a>

              <Link to="/contact" className="about-hero-link">
                Let's Connect
                <ArrowUpRight size={17} />
              </Link>
            </div>

          </div>

          {/* Visual */}
          <div className="about-hero-visual">

            <div className="about-visual-grid"></div>

            <div className="about-visual-orbit orbit-a"></div>
            <div className="about-visual-orbit orbit-b"></div>
            <div className="about-visual-orbit orbit-c"></div>

            <div className="about-visual-center">
              <BrainCircuit size={58} strokeWidth={1.1} />
              <span>RESEARCH INTELLIGENCE</span>
            </div>

            <div className="about-floating-icon about-icon-one">
              <Microscope size={22} />
            </div>

            <div className="about-floating-icon about-icon-two">
              <Network size={22} />
            </div>

            <div className="about-visual-bottom">
              <div>
                <span>{aboutHeroData.visualLabel}</span>
                <p>{aboutHeroData.visualDescription}</p>
              </div>

              <span className="about-visual-index">A / 01</span>
            </div>

          </div>

        </div>

        <div className="about-hero-bottom-line">
          <span>THINK DEEPER. SEE FURTHER.</span>
          <span>01 — ABOUT US</span>
        </div>

      </div>
    </section>
  );
};

export default AboutHero;