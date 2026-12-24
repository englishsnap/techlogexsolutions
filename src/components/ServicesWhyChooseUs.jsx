import {
  Microscope,
  Layers3,
  ScanSearch,
  Target,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { servicesWhyChooseUsData } from "../data/servicesData";
import "./ServicesWhyChooseUs.css";

const featureIcons = [
  Microscope,
  Layers3,
  ScanSearch,
  Target,
];

const ServicesWhyChooseUs = () => {
  return (
    <section className="services-why-section">
      <div className="services-why-container">
        <div className="services-why-layout">
          {/* Left content */}
          <div className="services-why-content">
            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {servicesWhyChooseUsData.eyebrow}
            </span>

            <h2>{servicesWhyChooseUsData.title}</h2>

            <p className="services-why-description">
              {servicesWhyChooseUsData.description}
            </p>

            <div className="services-why-features">
              {servicesWhyChooseUsData.features.map((feature, index) => {
                const Icon = featureIcons[index];

                return (
                  <article
                    className="services-why-feature"
                    key={feature.number}
                  >
                    <div className="why-feature-icon">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>

                    <div className="why-feature-content">
                      <div className="why-feature-top">
                        <span>{feature.number}</span>
                        <span>{feature.keyword}</span>
                      </div>

                      <h3>{feature.title}</h3>

                      <p>{feature.description}</p>
                    </div>

                    <ArrowUpRight
                      className="why-feature-arrow"
                      size={19}
                    />
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right visual */}
          <div className="services-why-visual">
            <div className="why-visual-glow"></div>

            <div className="why-visual-top">
              <span>
                <span className="why-visual-status"></span>
                {servicesWhyChooseUsData.visualLabel}
              </span>

              <Sparkles size={18} />
            </div>

            <div className="why-visual-center">
              <div className="why-visual-ring why-ring-one"></div>
              <div className="why-visual-ring why-ring-two"></div>
              <div className="why-visual-ring why-ring-three"></div>

              <div className="why-visual-core">
                <span>TL</span>
                <small>INSIGHT</small>
              </div>

              <div className="why-visual-orbit-dot why-dot-one"></div>
              <div className="why-visual-orbit-dot why-dot-two"></div>
              <div className="why-visual-orbit-dot why-dot-three"></div>
            </div>

            <div className="why-visual-bottom">
              <span className="why-visual-caption">
                {servicesWhyChooseUsData.visualCaption}
              </span>

              <h3>{servicesWhyChooseUsData.visualHeading}</h3>

              <p>{servicesWhyChooseUsData.visualDescription}</p>

              <div className="why-visual-keywords">
                {servicesWhyChooseUsData.visualKeywords.map(
                  (keyword, index) => (
                    <span key={keyword}>
                      <small>0{index + 1}</small>
                      {keyword}
                    </span>
                  )
                )}
              </div>
            </div>

            <span className="why-visual-number">
              {servicesWhyChooseUsData.visualNumber}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesWhyChooseUs;