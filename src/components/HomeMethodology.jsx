
import {
  Search,
  Microscope,
  BrainCircuit,
  Target,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";

import { Link } from "react-router-dom";

import { methodologyData } from "../data/methodology";
import "./HomeMethodology.css";

const iconMap = {
  discover: Search,
  investigate: Microscope,
  interpret: BrainCircuit,
  deliver: Target,
};

const HomeMethodology = () => {
  const { section, stages, footer } = methodologyData;

  return (
    <section className="home-methodology" id="methodology">

      <div className="methodology-background">
        <div className="methodology-glow"></div>
      </div>

      <div className="methodology-container">

        {/* Heading */}
        <div className="methodology-heading">

          <div className="methodology-heading-main">

            <div className="methodology-eyebrow">
              <span></span>
              {section.eyebrow}
            </div>

            <h2 className="methodology-title">
              {section.title}
              <span>{section.highlightedTitle}</span>
            </h2>

          </div>

          <p className="methodology-intro">
            {section.description}
          </p>

        </div>

        {/* Framework Label */}
        <div className="methodology-framework-label">
          <span>{section.label}</span>
          <span>04 STAGES / ONE FRAMEWORK</span>
        </div>

        {/* Methodology Timeline */}
        <div className="methodology-timeline">

          {stages.map((stage, index) => {

            const Icon = iconMap[stage.icon];

            return (
              <article
                className={`methodology-stage stage-${stage.accent}`}
                key={stage.number}
              >

                {/* Timeline Node */}
                <div className="methodology-node-wrapper">

                  <div className="methodology-node">
                    <span>{stage.number}</span>
                  </div>

                  {index !== stages.length - 1 && (
                    <div className="methodology-connector">
                      <span></span>
                    </div>
                  )}

                </div>

                {/* Stage Card */}
                <div className="methodology-card">

                  <div className="methodology-card-top">

                    <div className="methodology-icon">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <span className="methodology-card-number">
                      STEP / {stage.number}
                    </span>

                  </div>

                  <span className="methodology-subtitle">
                    {stage.subtitle}
                  </span>

                  <h3>{stage.title}</h3>

                  <p className="methodology-description">
                    {stage.description}
                  </p>

                  {/* Activities */}
                  <div className="methodology-activities">

                    {stage.activities.map((activity) => (

                      <div
                        className="methodology-activity"
                        key={activity}
                      >
                        <Check size={14} />
                        <span>{activity}</span>
                      </div>

                    ))}

                  </div>

                  {/* Output */}
                  <div className="methodology-output">
                    <span>KEY OUTPUT</span>
                    <strong>{stage.output}</strong>
                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* Framework Bottom */}
        <div className="methodology-bottom">

          <div className="methodology-bottom-line"></div>

          <span>FROM INITIAL QUESTION TO MEANINGFUL IMPACT</span>

          <div className="methodology-bottom-line"></div>

        </div>

        {/* CTA */}
        <div className="methodology-cta">

          <div className="methodology-cta-content">

            <span>{footer.eyebrow}</span>

            <h3>{footer.title}</h3>

            <p>{footer.description}</p>

          </div>

          <Link
            to={footer.path}
            className="methodology-cta-button"
          >
            {footer.button}
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default HomeMethodology;
