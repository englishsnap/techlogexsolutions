import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Orbit,
} from "lucide-react";

import { Link } from "react-router-dom";

import { researchCTAData } from "../data/researchData";
import "./ResearchCTA.css";

const ResearchCTA = () => {
  const {
    eyebrow,
    title,
    highlightedTitle,
    description,
    primaryButton,
    secondaryButton,
    visualLabel,
    visualDescription,
    bottomText,
  } = researchCTAData;

  return (
    <section className="research-cta-section">
      <div className="research-cta-grid"></div>

      <div className="research-cta-glow research-cta-glow-one"></div>
      <div className="research-cta-glow research-cta-glow-two"></div>

      <div className="research-cta-container">
        <div className="research-cta-card">
          {/* Decorative Visual */}
          <div className="research-cta-visual">
            <div className="research-cta-orbit research-cta-orbit-one"></div>
            <div className="research-cta-orbit research-cta-orbit-two"></div>
            <div className="research-cta-orbit research-cta-orbit-three"></div>

            <div className="research-cta-center">
              <div className="research-cta-center-inner">
                <Sparkles size={38} strokeWidth={1.3} />
                <span>DISCOVER</span>
              </div>
            </div>

            <span className="research-cta-orbit-dot research-cta-dot-one"></span>
            <span className="research-cta-orbit-dot research-cta-dot-two"></span>
            <span className="research-cta-orbit-dot research-cta-dot-three"></span>

            <div className="research-cta-floating-icon">
              <Orbit size={23} />
            </div>

            <div className="research-cta-visual-caption">
              <span className="research-cta-caption-indicator"></span>
              <div>
                <span>{visualLabel}</span>
                <p>{visualDescription}</p>
              </div>
            </div>
          </div>

          {/* CTA Content */}
          <div className="research-cta-content">
            <div className="research-cta-eyebrow">
              <span className="eyebrow-line"></span>
              <span>{eyebrow}</span>
            </div>

            <h2 className="research-cta-title">
              {title}
              <span>{highlightedTitle}</span>
            </h2>

            <p className="research-cta-description">{description}</p>

            <div className="research-cta-actions">
              <Link
                to="/contact"
                className="research-cta-btn research-cta-btn-primary"
              >
                {primaryButton}
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/services"
                className="research-cta-btn research-cta-btn-secondary"
              >
                {secondaryButton}
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="research-cta-bottom-note">
              <span></span>
              <p>{bottomText}</p>
            </div>
          </div>
        </div>

        <div className="research-cta-footer">
          <span>RESEARCH / DISCOVERY / POSSIBILITY</span>
          <span>THE JOURNEY CONTINUES <ArrowUpRight size={14} /></span>
        </div>
      </div>
    </section>
  );
};

export default ResearchCTA;