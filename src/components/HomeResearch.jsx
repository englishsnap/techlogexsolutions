
import {
  ArrowUpRight,
  ArrowRight,
  Clock3,
  MoveUpRight,
  Layers3,
} from "lucide-react";

import { Link } from "react-router-dom";

import { researchData } from "../data/research";
import "./HomeResearch.css";

const HomeResearch = () => {
  const { section, featured, topics, categories, footer } =
    researchData;

  return (
    <section className="home-research" id="research">

      {/* Background */}
      <div className="research-background">
        <div className="research-glow"></div>
      </div>

      <div className="research-container">

        {/* Section Heading */}
        <div className="research-heading">

          <div className="research-heading-main">

            <div className="research-eyebrow">
              <span></span>
              {section.eyebrow}
            </div>

            <h2 className="research-title">
              {section.title}
              <span>{section.highlightedTitle}</span>
            </h2>

          </div>

          <p className="research-description">
            {section.description}
          </p>

        </div>

        {/* Featured Research */}
        <article className="featured-research">

          {/* Featured Visual */}
          <div className="featured-visual">

            <div className="featured-visual-top">
              <span>{section.featuredNumber}</span>
              <Layers3 size={18} />
            </div>

            <div className="featured-visual-art">

              <div className="featured-grid"></div>

              <div className="featured-orbit featured-orbit-one"></div>
              <div className="featured-orbit featured-orbit-two"></div>
              <div className="featured-orbit featured-orbit-three"></div>

              <div className="featured-core">
                <span>{featured.imageNumber}</span>
                <small>RESEARCH</small>
              </div>

              <div className="featured-visual-caption">
                {featured.imageDescription}
              </div>

              <div className="featured-coordinate coordinate-one">
                01 / INSIGHT
              </div>

              <div className="featured-coordinate coordinate-two">
                360° / ANALYSIS
              </div>

            </div>

            <div className="featured-visual-bottom">
              <span>{featured.imageLabel}</span>
              <span>TX / RESEARCH SYSTEM</span>
            </div>

          </div>

          {/* Featured Content */}
          <div className="featured-content">

            <div className="featured-meta">

              <span className="featured-category">
                {featured.category}
              </span>

              <span>{featured.date}</span>

            </div>

            <h3>{featured.title}</h3>

            <p>{featured.description}</p>

            <div className="featured-reading-meta">
              <span>
                <Clock3 size={15} />
                {featured.readTime}
              </span>
            </div>

            <Link
              to={`/research/${featured.slug}`}
              className="featured-button"
            >
              {featured.button}
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </article>

        {/* Research Topics */}
        <div className="research-topics-heading">

          <div>
            <span className="research-small-label">
              EXPLORE OUR THINKING
            </span>

            <h3>Research Areas</h3>
          </div>

          <Link
            to="/research"
            className="research-view-all"
          >
            View All Research
            <ArrowRight size={17} />
          </Link>

        </div>

        <div className="research-topics-grid">

          {topics.map((topic) => (

            <article
              className="research-topic-card"
              key={topic.number}
            >

              <div className={`topic-visual topic-${topic.visual}`}>

                <div className="topic-visual-grid"></div>

                <div className="topic-visual-number">
                  {topic.number}
                </div>

                <div className="topic-visual-symbol">
                  {topic.visual === "market" && "↗"}
                  {topic.visual === "strategy" && "◎"}
                  {topic.visual === "technology" && "⌘"}
                </div>

                <div className="topic-visual-label">
                  {topic.category}
                </div>

              </div>

              <div className="research-topic-content">

                <div className="topic-meta">
                  <span>{topic.date}</span>
                  <span>
                    <Clock3 size={12} />
                    {topic.readTime}
                  </span>
                </div>

                <h4>{topic.title}</h4>

                <p>{topic.description}</p>

                <Link
                  to={`/research/${topic.slug}`}
                  className="topic-link"
                  aria-label={`Explore ${topic.title}`}
                >
                  Explore Perspective
                  <MoveUpRight size={17} />
                </Link>

              </div>

            </article>

          ))}

        </div>

        {/* Research Categories */}
        <div className="research-categories">

          <span className="research-small-label">
            RESEARCH FOCUS
          </span>

          <div className="research-category-list">

            {categories.map((category, index) => (
              <span
                className="research-category-item"
                key={category}
              >
                {category}
                {index !== categories.length - 1 && (
                  <span className="category-separator">/</span>
                )}
              </span>
            ))}

          </div>

        </div>

        {/* Bottom CTA */}
        <div className="research-footer">

          <div>
            <span>{footer.label}</span>
            <h3>{footer.title}</h3>
          </div>

          <Link
            to={footer.path}
            className="research-footer-button"
          >
            {footer.button}
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default HomeResearch;
