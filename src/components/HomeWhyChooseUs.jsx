import {
  ArrowUpRight,
  Check,
  Lightbulb,
  Microscope,
  Target,
  Workflow,
} from "lucide-react";

import { whyChooseUsData } from "../data/whyChooseUs";
import "./HomeWhyChooseUs.css";

const icons = [Microscope, Lightbulb, Workflow, Target];

const HomeWhyChooseUs = () => {
  return (
    <section className="why-choose-section">
      <div className="why-choose-container">

        {/* Section Heading */}
        <div className="why-choose-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line"></span>
            {whyChooseUsData.eyebrow}
          </span>

          <h2>{whyChooseUsData.title}</h2>

          <p>{whyChooseUsData.description}</p>
        </div>

        <div className="why-choose-layout">

          {/* Advantages */}
          <div className="why-choose-list">
            {whyChooseUsData.advantages.map((item, index) => {
              const Icon = icons[index];

              return (
                <div className="why-choose-item" key={item.number}>
                  <div className="why-item-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <div className="why-item-content">
                    <div className="why-item-number">
                      {item.number}
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight
                    className="why-item-arrow"
                    size={20}
                  />
                </div>
              );
            })}
          </div>

          {/* Visual Panel */}
          <div className="why-visual-panel">
            <div className="why-visual-top">
              <span className="why-visual-label">
                <span className="why-status-dot"></span>
                {whyChooseUsData.visualLabel}
              </span>

              <span className="why-visual-index">TL / 09</span>
            </div>

            <div className="why-visual-orbit">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="orbit orbit-three"></div>

              <div className="orbit-center">
                <Microscope size={42} strokeWidth={1.2} />
                <span>INTELLIGENCE</span>
              </div>

              <div className="orbit-node orbit-node-one">
                <Lightbulb size={17} />
              </div>

              <div className="orbit-node orbit-node-two">
                <Target size={17} />
              </div>

              <div className="orbit-node orbit-node-three">
                <Workflow size={17} />
              </div>
            </div>

            <div className="why-visual-copy">
              <h3>{whyChooseUsData.visualTitle}</h3>
              <p>{whyChooseUsData.visualDescription}</p>
            </div>

            <div className="why-stats-grid">
              {whyChooseUsData.stats.map((stat) => (
                <div className="why-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="why-panel-footer">
              <span>
                <Check size={15} />
                Built Around Better Decisions
              </span>

              <span>09 — 10</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeWhyChooseUs;