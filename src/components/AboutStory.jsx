import {
  ArrowUpRight,
  Check,
  Compass,
  Lightbulb,
  Search,
} from "lucide-react";

import { aboutStoryData } from "../data/aboutData";
import "./AboutStory.css";

const AboutStory = () => {
  return (
    <section className="about-story-section" id="our-story">
      <div className="about-story-container">

        <div className="about-story-layout">

          {/* Story Content */}
          <div className="about-story-content">

            <span className="section-eyebrow">
              <span className="eyebrow-line"></span>
              {aboutStoryData.eyebrow}
            </span>

            <h2>{aboutStoryData.title}</h2>

            <div className="about-story-paragraphs">
              {aboutStoryData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about-story-highlights">
              {aboutStoryData.highlights.map((highlight) => (
                <div className="about-story-highlight" key={highlight}>
                  <span>
                    <Check size={14} />
                  </span>

                  <p>{highlight}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Story Visual */}
          <div className="about-story-visual">

            <div className="story-visual-top">
              <span>
                <span className="story-status-dot"></span>
                {aboutStoryData.visualLabel}
              </span>

              <span>02 / 06</span>
            </div>

            <div className="story-visual-main">

              <div className="story-visual-circle circle-one"></div>
              <div className="story-visual-circle circle-two"></div>
              <div className="story-visual-circle circle-three"></div>

              <div className="story-visual-center">
                <Compass size={49} strokeWidth={1.2} />
              </div>

              <div className="story-floating-icon story-icon-one">
                <Search size={20} />
              </div>

              <div className="story-floating-icon story-icon-two">
                <Lightbulb size={20} />
              </div>

              <div className="story-visual-connection"></div>

            </div>

            <div className="story-visual-bottom">
              <div>
                <h3>{aboutStoryData.visualTitle}</h3>
                <p>{aboutStoryData.visualDescription}</p>
              </div>

              <ArrowUpRight size={22} />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutStory;