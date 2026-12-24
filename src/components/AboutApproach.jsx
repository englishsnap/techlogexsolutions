import {
  ArrowRight,
  BrainCircuit,
  Compass,
  Rocket,
  Search,
} from "lucide-react";

import { aboutApproachData } from "../data/aboutData";
import "./AboutApproach.css";

const iconMap = {
  Compass,
  Search,
  BrainCircuit,
  Rocket,
};

const AboutApproach = () => {
  return (
    <section className="about-approach-section">
      <div className="about-approach-container">
        <div className="about-approach-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line"></span>
            {aboutApproachData.eyebrow}
          </span>

          <h2>{aboutApproachData.title}</h2>

          <p>{aboutApproachData.description}</p>
        </div>

        <div className="about-approach-grid">
          {aboutApproachData.stages.map((stage, index) => {
            const Icon = iconMap[stage.icon];

            return (
              <article className="approach-stage" key={stage.number}>
                <div className="approach-stage-top">
                  <span className="approach-stage-number">
                    {stage.number}
                  </span>

                  <div className="approach-stage-icon">
                    <Icon size={27} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="approach-stage-connector">
                  <span className="approach-stage-dot"></span>

                  {index !== aboutApproachData.stages.length - 1 && (
                    <span className="approach-stage-line"></span>
                  )}
                </div>

                <span className="approach-stage-subtitle">
                  {stage.subtitle}
                </span>

                <h3>{stage.title}</h3>

                <p className="approach-stage-description">
                  {stage.description}
                </p>

                <div className="approach-stage-outcome">
                  <span>EXPECTED FOCUS</span>
                  <strong>{stage.outcome}</strong>
                </div>

                {index !== aboutApproachData.stages.length - 1 && (
                  <ArrowRight
                    className="approach-stage-arrow"
                    size={19}
                  />
                )}
              </article>
            );
          })}
        </div>

        <div className="about-approach-footer">
          <span className="approach-footer-line"></span>
          <p>
            A continuous journey of discovery, understanding, and progress.
          </p>
          <span className="approach-footer-line"></span>
        </div>
      </div>
    </section>
  );
};

export default AboutApproach;