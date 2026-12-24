import {
  ArrowUpRight,
  BrainCircuit,
  Lightbulb,
  Search,
} from "lucide-react";

import { servicesOverviewData } from "../data/servicesData";
import "./ServicesOverview.css";

const pillarIcons = [Search, BrainCircuit, Lightbulb];

const ServicesOverview = () => {
  return (
    <section
      className="services-overview-section"
      id="services-overview"
    >
      <div className="services-overview-container">
        <div className="services-overview-layout">
          {/* Left Content */}

          <div className="services-overview-content">
            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {servicesOverviewData.eyebrow}
            </span>

            <h2>{servicesOverviewData.title}</h2>

            <p className="services-overview-description">
              {servicesOverviewData.description}
            </p>

            <div className="services-overview-pillars">
              {servicesOverviewData.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index];

                return (
                  <article
                    className="services-overview-pillar"
                    key={pillar.number}
                  >
                    <div className="overview-pillar-icon">
                      <Icon size={23} strokeWidth={1.5} />
                    </div>

                    <div className="overview-pillar-content">
                      <div className="overview-pillar-top">
                        <span>{pillar.number}</span>
                        <span>{pillar.keyword}</span>
                      </div>

                      <h3>{pillar.title}</h3>
                      <p>{pillar.description}</p>
                    </div>

                    <ArrowUpRight
                      className="overview-pillar-arrow"
                      size={19}
                    />
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Visual */}

          <div className="services-overview-visual">
            <div className="overview-visual-glow"></div>

            <div className="overview-visual-top">
              <span>
                <span className="overview-status-dot"></span>
                {servicesOverviewData.visualLabel}
              </span>
              <span>03 / 03</span>
            </div>

            <div className="overview-visual-center">
              <div className="overview-visual-orbit overview-orbit-one"></div>
              <div className="overview-visual-orbit overview-orbit-two"></div>
              <div className="overview-visual-orbit overview-orbit-three"></div>

              <div className="overview-visual-core">
                <BrainCircuit size={43} strokeWidth={1.2} />
              </div>

              <div className="overview-orbit-point point-one"></div>
              <div className="overview-orbit-point point-two"></div>
              <div className="overview-orbit-point point-three"></div>
            </div>

            <div className="overview-visual-bottom">
              <h3>{servicesOverviewData.visualTitle}</h3>
              <p>{servicesOverviewData.visualDescription}</p>

              <div className="overview-visual-steps">
                {servicesOverviewData.visualSteps.map((step, index) => (
                  <div key={step}>
                    <span>0{index + 1}</span>
                    <strong>{step}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;