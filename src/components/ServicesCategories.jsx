import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Compass,
  Search,
} from "lucide-react";

import { serviceCategoriesData } from "../data/servicesData";
import "./ServicesCategories.css";

const categoryIcons = [
  Search,
  Compass,
  BarChart3,
  BrainCircuit,
];

const ServicesCategories = () => {
  return (
    <section className="services-categories-section">
      <div className="services-categories-container">
        {/* Section heading */}
        <div className="services-categories-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line"></span>
            {serviceCategoriesData.eyebrow}
          </span>

          <div className="services-categories-heading-content">
            <h2>{serviceCategoriesData.title}</h2>

            <p>{serviceCategoriesData.description}</p>
          </div>
        </div>

        {/* Service cards */}
        <div className="services-categories-grid">
          {serviceCategoriesData.categories.map((category, index) => {
            const Icon = categoryIcons[index];

            return (
              <article
                className="service-category-card"
                key={category.number}
              >
                <div className="service-category-card-top">
                  <span className="service-category-number">
                    {category.number}
                  </span>

                  <div className="service-category-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>

                  <ArrowUpRight
                    className="service-category-arrow"
                    size={21}
                  />
                </div>

                <div className="service-category-content">
                  <span className="service-category-short-title">
                    {category.shortTitle}
                  </span>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>
                </div>

                <div className="service-category-divider"></div>

                <div className="service-category-list">
                  <span className="service-category-list-label">
                    KEY SERVICES
                  </span>

                  {category.services.map((service) => (
                    <div
                      className="service-category-list-item"
                      key={service}
                    >
                      <span className="service-category-list-dot"></span>
                      <span>{service}</span>
                    </div>
                  ))}
                </div>

                <div className="service-category-keywords">
                  {category.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="services-categories-footer">
          <span className="services-footer-line"></span>

          <p>{serviceCategoriesData.bottomNote}</p>

          <span className="services-footer-line"></span>
        </div>
      </div>
    </section>
  );
};

export default ServicesCategories;