
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Lightbulb,
  ChartNoAxesCombined,
  Cpu,
} from "lucide-react";

import { Link } from "react-router-dom";

import { servicesData } from "../data/services";
import "./HomeServices.css";

const iconMap = {
  research: Search,
  strategy: Lightbulb,
  analytics: ChartNoAxesCombined,
  technology: Cpu,
};

const HomeServices = () => {
  const { section, services, footer } = servicesData;

  return (
    <section className="home-services" id="expertise">

      {/* Background */}
      <div className="services-background">
        <div className="services-glow"></div>
      </div>

      <div className="services-container">

        {/* Section Heading */}
        <div className="services-heading">

          <div className="services-heading-content">

            <div className="services-eyebrow">
              <span></span>
              {section.eyebrow}
            </div>

            <h2 className="services-title">
              {section.title}
              <span>{section.highlightedTitle}</span>
            </h2>

          </div>

          <p className="services-description">
            {section.description}
          </p>

        </div>

        {/* Services Grid */}
        <div className="services-grid">

          {services.map((service) => {

            const Icon = iconMap[service.icon];

            return (
              <article
                className={`service-card service-${service.accent}`}
                key={service.number}
              >

                <div className="service-card-top">

                  <div className="service-icon">
                    {Icon && <Icon size={25} strokeWidth={1.7} />}
                  </div>

                  <span className="service-number">
                    / {service.number}
                  </span>

                </div>

                <div className="service-category">
                  {service.category}
                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                {/* Capabilities */}
                <div className="service-capabilities">

                  {service.capabilities.map((capability) => (
                    <div
                      className="service-capability"
                      key={capability}
                    >
                      <span></span>
                      {capability}
                    </div>
                  ))}

                </div>

                {/* Service Link */}
                <Link
                  to={`/services/${service.slug}`}
                  className="service-link"
                  aria-label={`Explore ${service.title}`}
                >
                  <span>Explore Service</span>
                  <ArrowUpRight size={19} />
                </Link>

                <div className="service-card-accent"></div>

              </article>
            );
          })}

        </div>

        {/* Section Bottom */}
        <div className="services-bottom">

          <span className="services-bottom-label">
            {section.bottomLabel}
          </span>

          <div className="services-bottom-line"></div>

          <span className="services-bottom-count">
            04 / 04
          </span>

        </div>

        {/* Contact CTA */}
        <div className="services-cta">

          <div className="services-cta-content">

            <span>{footer.label}</span>

            <h3>{footer.title}</h3>

          </div>

          <Link
            to={footer.path}
            className="services-cta-button"
          >
            {footer.button}
            <ArrowRight size={19} />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default HomeServices;
