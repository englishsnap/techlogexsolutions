import {
  Search,
  Microscope,
  ChartNoAxesCombined,
  Compass,
  Rocket,
  ArrowRight,
} from "lucide-react";

import { servicesProcessData } from "../data/servicesData";
import "./ServicesProcess.css";

const processIcons = [
  Search,
  Microscope,
  ChartNoAxesCombined,
  Compass,
  Rocket,
];

const ServicesProcess = () => {
  return (
    <section className="services-process-section">
      <div className="services-process-container">
        {/* Section heading */}
        <div className="services-process-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line"></span>
            {servicesProcessData.eyebrow}
          </span>

          <div className="services-process-heading-content">
            <h2>{servicesProcessData.title}</h2>

            <p>{servicesProcessData.description}</p>
          </div>
        </div>

        {/* Process timeline */}
        <div className="services-process-timeline">
          <div className="process-timeline-track"></div>

          {servicesProcessData.steps.map((step, index) => {
            const Icon = processIcons[index];

            return (
              <article className="process-step" key={step.number}>
                <div className="process-step-marker">
                  <span className="process-step-number">
                    {step.number}
                  </span>

                  <div className="process-step-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="process-step-content">
                  <span className="process-step-label">
                    {step.label}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>

                <div className="process-step-bottom">
                  <span>PHASE {step.number}</span>

                  {index < servicesProcessData.steps.length - 1 && (
                    <ArrowRight size={16} />
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="services-process-closing">
          <div className="process-closing-line"></div>

          <p>{servicesProcessData.closingText}</p>

          <div className="process-closing-line"></div>
        </div>
      </div>
    </section>
  );
};

export default ServicesProcess;