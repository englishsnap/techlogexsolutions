import {
  Search,
  Database,
  BrainCircuit,
  Lightbulb,
  ArrowUpRight,
  Fingerprint,
} from "lucide-react";

import { researchCapabilitiesData } from "../data/researchData";
import "./ResearchCapabilities.css";

const capabilityIcons = [
  Search,
  Database,
  BrainCircuit,
  Lightbulb,
];

const ResearchCapabilities = () => {
  const {
    eyebrow,
    title,
    highlightedTitle,
    description,
    capabilities,
    visual,
  } = researchCapabilitiesData;

  return (
    <section className="research-capabilities-section">
      <div className="research-capabilities-container">
        {/* Heading */}
        <div className="research-capabilities-heading">
          <div className="research-capabilities-eyebrow">
            <span className="eyebrow-line"></span>
            <span>{eyebrow}</span>
          </div>

          <h2 className="research-capabilities-title">
            {title}
            <span>{highlightedTitle}</span>
          </h2>

          <p className="research-capabilities-description">
            {description}
          </p>
        </div>

        <div className="research-capabilities-layout">
          {/* Capability List */}
          <div className="research-capabilities-list">
            {capabilities.map((capability, index) => {
              const Icon = capabilityIcons[index];

              return (
                <article
                  className="research-capability-card"
                  key={capability.number}
                >
                  <div className="research-capability-top">
                    <span className="research-capability-number">
                      / {capability.number}
                    </span>

                    <div className="research-capability-icon">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>
                  </div>

                  <div className="research-capability-content">
                    <h3>{capability.title}</h3>

                    <p>{capability.description}</p>
                  </div>

                  <div className="research-capability-keywords">
                    {capability.keywords.map((keyword) => (
                      <span key={keyword}>{keyword}</span>
                    ))}
                  </div>

                  <div className="research-capability-footer">
                    <span>RESEARCH CAPABILITY</span>
                    <ArrowUpRight size={18} />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Research Visual */}
          <div className="research-capabilities-visual">
            <div className="research-capabilities-visual-grid"></div>

            <div className="research-capabilities-visual-header">
              <span className="research-capabilities-live-dot"></span>
              <span>{visual.label}</span>
              <span className="research-capabilities-visual-index">
                SYS / 04
              </span>
            </div>

            <div className="research-cycle">
              <div className="research-cycle-ring research-cycle-ring-one"></div>
              <div className="research-cycle-ring research-cycle-ring-two"></div>
              <div className="research-cycle-ring research-cycle-ring-three"></div>

              <div className="research-cycle-center">
                <Fingerprint size={43} strokeWidth={1.2} />
                <span>RESEARCH</span>
                <small>INTELLIGENCE SYSTEM</small>
              </div>

              {visual.stages.map((stage, index) => (
                <div
                  className={`research-cycle-stage research-cycle-stage-${index + 1}`}
                  key={stage}
                >
                  <span className="research-cycle-stage-number">
                    0{index + 1}
                  </span>
                  <span>{stage}</span>
                </div>
              ))}
            </div>

            <div className="research-capabilities-visual-bottom">
              <div>
                <span className="research-visual-bottom-label">
                  {visual.title}
                </span>
                <p>{visual.description}</p>
              </div>

              <div className="research-visual-bottom-icon">
                <ArrowUpRight size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchCapabilities;