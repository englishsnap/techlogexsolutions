import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Clock3,
  Lightbulb,
  Network,
} from "lucide-react";

import {
  featuredInsightData,
  insightsArticlesData,
} from "../data/insightsData";

import "./InsightsArticles.css";

const visualIcons = {
  research: Brain,
  technology: Lightbulb,
  strategy: Network,
};

const InsightsArticles = () => {
  const featured = featuredInsightData;

  return (
    <section className="insights-articles" id="insights-content">
      <div className="insights-articles-container">
        {/* Section heading */}
        <div className="insights-articles-heading">
          <div>
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              EXPLORE OUR THINKING
            </div>

            <h2 className="insights-articles-title">
              Ideas Worth
              <span> Exploring.</span>
            </h2>
          </div>

          <p className="insights-articles-intro">
            A collection of perspectives, ideas, and knowledge designed to
            encourage curiosity and inspire better thinking.
          </p>
        </div>

        {/* Featured article */}
        <div className="insights-featured-card">
          <div className="insights-featured-visual">
            <div className="featured-visual-grid" />

            <div className="featured-visual-top">
              <span>FEATURED PERSPECTIVE</span>
              <span>INSIGHT / 001</span>
            </div>

            <div className="featured-visual-center">
              <div className="featured-orbit featured-orbit-one" />
              <div className="featured-orbit featured-orbit-two" />

              <div className="featured-visual-icon">
                <BookOpen size={42} strokeWidth={1.2} />
              </div>

              <div className="featured-visual-text">
                <span>{featured.visualLabel}</span>
                <strong>{featured.visualTitle}</strong>
                <small>{featured.visualDescription}</small>
              </div>
            </div>

            <div className="featured-visual-bottom">
              <span>IDEAS / RESEARCH / PERSPECTIVES</span>
              <span>01 — 03</span>
            </div>
          </div>

          <div className="insights-featured-content">
            <span className="insights-article-category">
              {featured.category}
            </span>

            <h3>{featured.title}</h3>

            <p>{featured.description}</p>

            <div className="insights-article-meta">
              <span>
                <Clock3 size={15} />
                {featured.readingTime}
              </span>

              <span className="insights-preview-label">
                EDITORIAL PREVIEW
              </span>
            </div>

            <div className="insights-featured-footer">
              <span>FEATURED INSIGHT</span>
              <div className="insights-featured-arrow">
                <ArrowUpRight size={21} />
              </div>
            </div>
          </div>
        </div>

        {/* Article cards heading */}
        <div className="insights-list-heading">
          <div>
            <span className="insights-list-eyebrow">MORE TO EXPLORE</span>
            <h3>Latest Perspectives</h3>
          </div>

          <span className="insights-list-count">
            03 <span>/ ARTICLES</span>
          </span>
        </div>

        {/* Article cards */}
        <div className="insights-articles-grid">
          {insightsArticlesData.map((article) => {
            const ArticleIcon = visualIcons[article.visualType];

            return (
              <article className="insights-article-card" key={article.id}>
                <div
                  className={`insights-article-visual ${article.visualType}`}
                >
                  <div className="article-visual-top">
                    <span>{article.visualLabel}</span>
                    <span>TECHLOGEX / INSIGHTS</span>
                  </div>

                  <div className="article-visual-icon">
                    {ArticleIcon && <ArticleIcon size={39} strokeWidth={1.2} />}
                  </div>

                  <div className="article-visual-bottom">
                    <span>KNOWLEDGE SERIES</span>
                    <span>0{article.id}</span>
                  </div>
                </div>

                <div className="insights-article-content">
                  <span className="insights-article-category">
                    {article.category}
                  </span>

                  <h4>{article.title}</h4>

                  <p>{article.description}</p>

                  <div className="insights-article-card-footer">
                    <span>
                      <Clock3 size={14} />
                      {article.readingTime}
                    </span>

                    <span className="article-preview-status">
                      PREVIEW
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InsightsArticles;