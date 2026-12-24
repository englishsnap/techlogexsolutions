import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Lightbulb,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

import { servicesHeroData } from "../data/servicesData";
import "./ServicesHero.css";

const ServicesHero = () => {
  return (
    <section className="services-hero-section">
      <div className="services-hero-container">
        <div className="services-hero-layout">
          {/* Left Content */}

          <div className="services-hero-content">
            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {servicesHeroData.eyebrow}
            </span>

            <h1>
              {servicesHeroData.title}
              <span>{servicesHeroData.highlightedTitle}</span>
            </h1>

            <p className="services-hero-description">
              {servicesHeroData.description}
            </p>

            <div className="services-hero-actions">
              <a href="#services-overview" className="services-hero-primary">
                {servicesHeroData.primaryButton}
                <ArrowUpRight size={18} />
              </a>

              <Link to="/contact" className="services-hero-secondary">
                {servicesHeroData.secondaryButton}
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="services-hero-scroll">
              <span className="services-scroll-icon">
                <ArrowDown size={15} />
              </span>
              <span>DISCOVER WHAT WE DO</span>
            </div>
          </div>

          {/* Right Visual */}

          <div className="services-hero-visual">
            <div className="services-visual-grid"></div>

            <div className="services-visual-orbit orbit-one"></div>
            <div className="services-visual-orbit orbit-two"></div>
            <div className="services-visual-orbit orbit-three"></div>

            <div className="services-visual-center">
              <div className="services-center-glow"></div>
              <BrainCircuit size={65} strokeWidth={1.1} />
              <span>INSIGHT ENGINE</span>
            </div>

            <div className="services-floating-card floating-card-one">
              <div className="services-floating-icon">
                <Search size={20} />
              </div>
              <div>
                <strong>Research</strong>
                <span>Explore the unknown</span>
              </div>
            </div>

            <div className="services-floating-card floating-card-two">
              <div className="services-floating-icon">
                <Lightbulb size={20} />
              </div>
              <div>
                <strong>Innovation</strong>
                <span>Imagine new possibilities</span>
              </div>
            </div>

            <div className="services-visual-caption">
              <span className="services-caption-dot"></span>
              {servicesHeroData.visualLabel}
            </div>

            <div className="services-visual-bottom">
              <span>{servicesHeroData.visualDescription}</span>
              <div className="services-visual-stats">
                {servicesHeroData.visualStats.map((stat) => (
                  <div key={stat.number}>
                    <strong>{stat.number}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;