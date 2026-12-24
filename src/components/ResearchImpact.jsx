import {
  Eye,
  Compass,
  Target,
  ArrowUpRight,
  Activity,
  Sparkles,
} from "lucide-react";

import { researchImpactData } from "../data/researchData";
import "./ResearchImpact.css";

const impactIcons = [Eye, Compass, Target];

const ResearchImpact = () => {
  const { eyebrow, title, highlightedTitle, description, impacts, visual } =
    researchImpactData;

  return (
    <section className="research-impact-section">
      <div className="research-impact-container">
        {/* Section Heading */}
        <div className="research-impact-heading">
          <div className="research-impact-eyebrow">
            <span className="eyebrow-line"></span>
            <span>{eyebrow}</span>
          </div>

          <h2 className="research-impact-title">
            {title}
            <span>{highlightedTitle}</span>
          </h2>

          <p className="research-impact-description">{description}</p>
        </div>

        <div className="research-impact-layout">
          {/* Impact Cards */}
          <div className="research-impact-list">
            {impacts.map((impact, index) => {
              const Icon = impactIcons[index];

              return (
                <article className="research-impact-card" key={impact.number}>
                  <div className="research-impact-card-top">
                    <span className="research-impact-number">
                      / {impact.number}
                    </span>

                    <div className="research-impact-icon">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>
                  </div>

                  <div className="research-impact-card-content">
                    <span className="research-impact-label">
                      {impact.label}
                    </span>

                    <h3>{impact.title}</h3>

                    <p>{impact.description}</p>
                  </div>

                  <div className="research-impact-card-footer">
                    <span>RESEARCH VALUE</span>
                    <ArrowUpRight size={19} />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Insight Visual Panel */}
          <div className="research-impact-visual">
            <div className="research-impact-visual-grid"></div>

            <div className="research-impact-visual-top">
              <div className="research-impact-visual-status">
                <span></span>
                <span>{visual.topLabel}</span>
              </div>

              <Activity size={19} />
            </div>

            <div className="research-impact-visual-main">
              <div className="research-impact-orbit">
                <div className="research-impact-orbit-ring research-impact-orbit-one"></div>
                <div className="research-impact-orbit-ring research-impact-orbit-two"></div>
                <div className="research-impact-orbit-ring research-impact-orbit-three"></div>

                <div className="research-impact-orbit-center">
                  <Sparkles size={37} strokeWidth={1.3} />
                  <span>INSIGHT</span>
                </div>

                <span className="research-impact-orbit-point impact-point-one"></span>
                <span className="research-impact-orbit-point impact-point-two"></span>
                <span className="research-impact-orbit-point impact-point-three"></span>
              </div>

              <div className="research-impact-visual-copy">
                <h3>
                  {visual.title}
                  <span>{visual.highlightedTitle}</span>
                </h3>

                <p>{visual.description}</p>
              </div>
            </div>

            <div className="research-impact-data">
              {visual.dataPoints.map((point) => (
                <div className="research-impact-data-item" key={point.value}>
                  <span>{point.value}</span>
                  <p>{point.label}</p>
                </div>
              ))}
            </div>

            <div className="research-impact-visual-footer">
              <span className="research-impact-footer-line"></span>
              <span>{visual.footer}</span>
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="research-impact-bottom">
          <span className="research-impact-bottom-mark">“</span>
          <p>
            Better understanding creates the foundation for better
            possibilities.
          </p>
          <span className="research-impact-bottom-line"></span>
        </div>
      </div>
    </section>
  );
};

export default ResearchImpact;