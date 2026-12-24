import { ArrowUpRight, Lightbulb, Network, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { insightsCTAData } from "../data/insightsData";

import "./InsightsCTA.css";

const InsightsCTA = () => {
  const data = insightsCTAData;

  return (
    <section className="insights-cta">
      <div className="insights-cta-container">
        <div className="insights-cta-card">
          {/* Background effects */}
          <div className="insights-cta-grid" />
          <div className="insights-cta-glow" />

          {/* Left content */}
          <div className="insights-cta-content">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              {data.eyebrow}
            </div>

            <h2 className="insights-cta-title">
              {data.title}
              <span>{data.highlightedTitle}</span>
            </h2>

            <p className="insights-cta-description">
              {data.description}
            </p>

            <div className="insights-cta-actions">
              <Link to="/research" className="insights-cta-primary">
                {data.primaryButton}
                <ArrowUpRight size={18} />
              </Link>

              <Link to="/contact" className="insights-cta-secondary">
                {data.secondaryButton}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          {/* Right visual */}
          <div className="insights-cta-visual">
            <div className="insights-cta-orbit orbit-one" />
            <div className="insights-cta-orbit orbit-two" />
            <div className="insights-cta-orbit orbit-three" />

            <div className="insights-cta-center">
              <div className="insights-cta-center-glow" />
              <Lightbulb size={48} strokeWidth={1.1} />
            </div>

            <div className="insights-cta-node node-one">
              <Network size={20} strokeWidth={1.3} />
            </div>

            <div className="insights-cta-node node-two">
              <Sparkles size={20} strokeWidth={1.3} />
            </div>

            <div className="insights-cta-node node-three">
              <Lightbulb size={19} strokeWidth={1.3} />
            </div>

            <div className="insights-cta-visual-label">
              <span>{data.visualLabel}</span>
              <p>{data.visualDescription}</p>
            </div>
          </div>

          {/* Bottom statement */}
          <div className="insights-cta-bottom">
            <span>{data.bottomText}</span>
            <span>TECHLOGEX / INSIGHTS</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsightsCTA;