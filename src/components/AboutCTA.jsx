import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { aboutCTAData } from "../data/aboutData";
import "./AboutCTA.css";

const AboutCTA = () => {
  return (
    <section className="about-cta-section">
      <div className="about-cta-container">
        <div className="about-cta-card">
          <div className="about-cta-glow about-cta-glow-one"></div>
          <div className="about-cta-glow about-cta-glow-two"></div>

          <div className="about-cta-content">
            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {aboutCTAData.eyebrow}
            </span>

            <h2>{aboutCTAData.title}</h2>

            <p>{aboutCTAData.description}</p>

            <div className="about-cta-actions">
              <Link to="/contact" className="about-cta-primary">
                <MessageCircle size={18} />
                {aboutCTAData.primaryButton}
                <ArrowUpRight size={18} />
              </Link>

              <Link to="/services" className="about-cta-secondary">
                {aboutCTAData.secondaryButton}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="about-cta-visual">
            <div className="about-cta-orbit orbit-outer"></div>
            <div className="about-cta-orbit orbit-middle"></div>
            <div className="about-cta-orbit orbit-inner"></div>

            <div className="about-cta-center">
              <Sparkles size={48} strokeWidth={1.2} />
            </div>

            <div className="about-cta-floating-dot dot-one"></div>
            <div className="about-cta-floating-dot dot-two"></div>
            <div className="about-cta-floating-dot dot-three"></div>

            <div className="about-cta-visual-label">
              <span className="about-cta-status-dot"></span>
              {aboutCTAData.visualStatus}
            </div>

            <span className="about-cta-visual-caption">
              {aboutCTAData.visualLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;