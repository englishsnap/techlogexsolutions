import {
  Compass,
  Lightbulb,
  Rocket,
  Search,
  ShieldCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";

import { aboutValuesData } from "../data/aboutData";
import "./AboutValues.css";

const iconMap = {
  Lightbulb,
  ShieldCheck,
  Search,
  Users,
  Rocket,
  Compass,
};

const AboutValues = () => {
  return (
    <section className="about-values-section">
      <div className="about-values-container">
        <div className="about-values-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line"></span>
            {aboutValuesData.eyebrow}
          </span>

          <h2>{aboutValuesData.title}</h2>

          <p>{aboutValuesData.description}</p>
        </div>

        <div className="about-values-grid">
          {aboutValuesData.values.map((value) => {
            const Icon = iconMap[value.icon];

            return (
              <article className="about-value-card" key={value.number}>
                <div className="about-value-card-top">
                  <span className="about-value-number">
                    {value.number}
                  </span>

                  <div className="about-value-icon">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>
                </div>

                <h3>{value.title}</h3>

                <p>{value.description}</p>

                <div className="about-value-card-bottom">
                  <span>OUR PRINCIPLE</span>
                  <ArrowUpRight size={19} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;