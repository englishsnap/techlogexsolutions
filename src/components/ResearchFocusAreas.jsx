import {
  TrendingUp,
  Building2,
  Cpu,
  ChartNoAxesCombined,
  ArrowUpRight,
  ScanSearch,
} from "lucide-react";

import { researchFocusData } from "../data/researchData";
import "./ResearchFocusAreas.css";

const iconMap = {
  TrendingUp,
  Building2,
  Cpu,
  ChartNoAxesCombined,
};

const ResearchFocusAreas = () => {
  const { eyebrow, title, highlightedTitle, description, areas } =
    researchFocusData;

  return (
    <section className="research-focus-section" id="research-focus">
      <div className="research-focus-container">
        {/* Section Heading */}
        <div className="research-focus-heading">
          <div className="research-focus-eyebrow">
            <span className="eyebrow-line"></span>
            <span>{eyebrow}</span>
          </div>

          <div className="research-focus-heading-content">
            <h2 className="research-focus-title">
              {title}
              <span>{highlightedTitle}</span>
            </h2>

            <p className="research-focus-description">{description}</p>
          </div>
        </div>

        {/* Research Cards */}
        <div className="research-focus-grid">
          {areas.map((area) => {
            const Icon = iconMap[area.icon];

            return (
              <article className="research-focus-card" key={area.number}>
                <div className="research-focus-card-top">
                  <span className="research-focus-number">
                    / {area.number}
                  </span>

                  <div className="research-focus-icon">
                    {Icon && <Icon size={27} strokeWidth={1.5} />}
                  </div>
                </div>

                <div className="research-focus-card-content">
                  <span className="research-focus-tag">{area.tag}</span>

                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </div>

                <div className="research-focus-topics">
                  {area.topics.map((topic, index) => (
                    <span className="research-focus-topic" key={index}>
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="research-focus-card-footer">
                  <div className="research-focus-card-indicator">
                    <ScanSearch size={15} />
                    <span>RESEARCH DOMAIN</span>
                  </div>

                  <ArrowUpRight
                    className="research-focus-arrow"
                    size={21}
                  />
                </div>

                <div className="research-focus-card-glow"></div>
              </article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="research-focus-bottom">
          <span className="research-focus-bottom-line"></span>
          <p>
            Every meaningful discovery begins with the right question.
          </p>
          <span className="research-focus-bottom-line"></span>
        </div>
      </div>
    </section>
  );
};

export default ResearchFocusAreas;