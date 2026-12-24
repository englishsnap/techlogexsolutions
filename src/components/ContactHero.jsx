import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Radio,
} from "lucide-react";

import {
  contactHeroData,
  contactInfoData,
} from "../data/contactData";

import "./ContactHero.css";

const iconMap = {
  phone: Phone,
  mail: Mail,
  "map-pin": MapPin,
};

const ContactHero = () => {
  const data = contactHeroData;

  return (
    <section className="contact-hero">
      <div className="contact-hero-container">
        {/* Heading */}
        <div className="contact-hero-heading">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            {data.eyebrow}
          </div>

          <h1 className="contact-hero-title">
            {data.title}
            <span>{data.highlightedTitle}</span>
          </h1>

          <p className="contact-hero-description">
            {data.description}
          </p>
        </div>

        {/* Main content */}
        <div className="contact-hero-content">
          <div className="contact-info-heading">
            <span>GET IN TOUCH</span>
            <h2>We'd Love to Hear From You.</h2>
            <p>
              Choose the most convenient way to reach our team.
            </p>
          </div>

          <div className="contact-info-grid">
            {contactInfoData.map((item) => {
              const ItemIcon = iconMap[item.icon];

              return (
                <article className="contact-info-card" key={item.id}>
                  <div className="contact-info-card-top">
                    <div className="contact-info-icon">
                      <ItemIcon size={23} strokeWidth={1.5} />
                    </div>

                    <span>{item.type}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <div className="contact-info-details">
                    {item.details.map((detail, index) => (
                      <div
                        className="contact-info-detail"
                        key={index}
                      >
                        <span>{detail.label}</span>

                        {detail.href ? (
                          <a href={detail.href}>
                            {detail.value}
                            <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <p>{detail.value}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom visual strip */}
          <div className="contact-hero-footer">
            <div className="contact-hero-status">
              <span className="contact-status-dot" />
              <span>OPEN FOR NEW CONVERSATIONS</span>
            </div>

            <div className="contact-hero-footer-message">
              <Radio size={17} />
              <span>{data.visualDescription}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;