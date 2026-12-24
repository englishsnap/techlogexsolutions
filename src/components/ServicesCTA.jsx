import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { servicesCTAData } from "../data/servicesData";
import "./ServicesCTA.css";

const ServicesCTA = () => {
  return (
    <section className="services-cta-section">
      <div className="services-cta-container">
        <div className="services-cta-panel">
          {/* Background effects */}
          <div className="services-cta-glow services-cta-glow-one"></div>
          <div className="services-cta-glow services-cta-glow-two"></div>
          <div className="services-cta-grid-pattern"></div>

          {/* Main content */}
          <div className="services-cta-content">
            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {servicesCTAData.eyebrow}
            </span>

            <h2>{servicesCTAData.title}</h2>

            <p>{servicesCTAData.description}</p>

            <div className="services-cta-actions">
              <Link to="/contact" className="services-cta-primary">
                {servicesCTAData.primaryButton}
                <ArrowUpRight size={19} />
              </Link>

              <Link to="/about" className="services-cta-secondary">
                {servicesCTAData.secondaryButton}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Futuristic visual */}
          <div className="services-cta-visual">
            <div className="cta-visual-top">
              <span>
                <span className="cta-status-dot"></span>
                {servicesCTAData.visualLabel}
              </span>

              <Sparkles size={18} />
            </div>

            <div className="cta-visual-center">
              <div className="cta-visual-ring cta-ring-one"></div>
              <div className="cta-visual-ring cta-ring-two"></div>
              <div className="cta-visual-ring cta-ring-three"></div>

              <div className="cta-visual-core">
                <Sparkles size={35} strokeWidth={1.3} />
                <span>EXPLORE</span>
              </div>

              <span className="cta-orbit-point cta-point-one"></span>
              <span className="cta-orbit-point cta-point-two"></span>
              <span className="cta-orbit-point cta-point-three"></span>
            </div>

            <div className="cta-visual-bottom">
              <span>{servicesCTAData.visualStatus}</span>

              <div className="cta-visual-words">
                {servicesCTAData.visualWords.map((word, index) => (
                  <span key={word}>
                    <small>0{index + 1}</small>
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Panel footer */}
          <div className="services-cta-footer">
            <span></span>
            <p>{servicesCTAData.footerNote}</p>
            <span></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCTA;