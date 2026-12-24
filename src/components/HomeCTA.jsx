import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { homeCTAData } from "../data/homeCTA";
import "./HomeCTA.css";

const HomeCTA = () => {
  return (
    <section className="home-cta-section">
      <div className="home-cta-container">

        <div className="home-cta-card">

          {/* Background Effects */}
          <div className="cta-glow cta-glow-one"></div>
          <div className="cta-glow cta-glow-two"></div>

          <div className="cta-content">

            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {homeCTAData.eyebrow}
            </span>

            <div className="cta-sparkle">
              <Sparkles size={24} />
            </div>

            <h2>{homeCTAData.title}</h2>

            <p>{homeCTAData.description}</p>

            <div className="cta-buttons">

              <Link to="/contact" className="cta-primary-button">
                {homeCTAData.primaryButton}
                <ArrowRight size={18} />
              </Link>

              <Link to="/services" className="cta-secondary-button">
                {homeCTAData.secondaryButton}
                <ArrowUpRight size={17} />
              </Link>

            </div>

            <span className="cta-note">
              {homeCTAData.note}
            </span>

          </div>

          {/* Decorative Visual */}
          <div className="cta-visual">
            <div className="cta-visual-ring ring-one"></div>
            <div className="cta-visual-ring ring-two"></div>
            <div className="cta-visual-ring ring-three"></div>

            <div className="cta-visual-center">
              <Sparkles size={40} strokeWidth={1.3} />
            </div>

            <span className="cta-visual-label">
              {homeCTAData.visualLabel}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HomeCTA;