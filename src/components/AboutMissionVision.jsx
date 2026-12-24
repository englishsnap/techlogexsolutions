import {
  ArrowUpRight,
  Compass,
  Eye,
  Target,
} from "lucide-react";

import { aboutMissionVisionData } from "../data/aboutData";
import "./AboutMissionVision.css";

const AboutMissionVision = () => {
  const { mission, vision } = aboutMissionVisionData;

  return (
    <section className="about-mission-section">
      <div className="about-mission-container">
        <div className="about-mission-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line"></span>
            {aboutMissionVisionData.eyebrow}
          </span>

          <h2>{aboutMissionVisionData.title}</h2>

          <p>{aboutMissionVisionData.description}</p>
        </div>

        <div className="about-mission-grid">
          <article className="mission-vision-card mission-card">
            <div className="mission-card-top">
              <span className="mission-card-number">{mission.number}</span>
              <div className="mission-card-icon">
                <Target size={25} strokeWidth={1.5} />
              </div>
            </div>

            <span className="mission-card-label">{mission.label}</span>

            <h3>{mission.title}</h3>

            <p className="mission-card-description">
              {mission.description}
            </p>

            <div className="mission-card-divider"></div>

            <ul>
              {mission.points.map((point) => (
                <li key={point}>
                  <span className="mission-point-dot"></span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mission-card-decoration">
              <Compass size={150} strokeWidth={0.6} />
            </div>

            <ArrowUpRight className="mission-card-arrow" size={21} />
          </article>

          <article className="mission-vision-card vision-card">
            <div className="mission-card-top">
              <span className="mission-card-number">{vision.number}</span>
              <div className="mission-card-icon">
                <Eye size={25} strokeWidth={1.5} />
              </div>
            </div>

            <span className="mission-card-label">{vision.label}</span>

            <h3>{vision.title}</h3>

            <p className="mission-card-description">
              {vision.description}
            </p>

            <div className="mission-card-divider"></div>

            <ul>
              {vision.points.map((point) => (
                <li key={point}>
                  <span className="mission-point-dot"></span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mission-card-decoration">
              <Eye size={150} strokeWidth={0.6} />
            </div>

            <ArrowUpRight className="mission-card-arrow" size={21} />
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutMissionVision;