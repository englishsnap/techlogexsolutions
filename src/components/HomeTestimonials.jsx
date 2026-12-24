import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Quote,
  ShieldCheck,
} from "lucide-react";

import { testimonialsData } from "../data/testimonials";
import "./HomeTestimonials.css";

const HomeTestimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = testimonialsData.testimonials;
  const activeTestimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">

        {/* Heading */}
        <div className="testimonials-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line"></span>
            {testimonialsData.eyebrow}
          </span>

          <h2>{testimonialsData.title}</h2>

          <p>{testimonialsData.description}</p>
        </div>

        {/* Testimonial Content */}
        <div className="testimonial-layout">

          <div className="testimonial-visual">
            <div className="testimonial-quote-icon">
              <Quote size={35} strokeWidth={1.5} />
            </div>

            <span className="testimonial-visual-label">
              PERSPECTIVES THAT MATTER
            </span>

            <div className="testimonial-visual-lines">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="testimonial-visual-footer">
              <span>THOUGHTFUL INSIGHTS</span>
              <span>TL / 10</span>
            </div>
          </div>

          <div className="testimonial-content">

            <div className="testimonial-card">
              <div className="testimonial-card-top">
                <span>CLIENT FEEDBACK</span>

                <span className="testimonial-count">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(testimonials.length).padStart(2, "0")}
                </span>
              </div>

              <Quote
                className="testimonial-main-quote"
                size={32}
              />

              <blockquote key={activeTestimonial.id}>
                "{activeTestimonial.quote}"
              </blockquote>

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {activeTestimonial.initials}
                </div>

                <div className="testimonial-author-info">
                  <h3>{activeTestimonial.name}</h3>
                  <p>
                    {activeTestimonial.role} ·{" "}
                    {activeTestimonial.company}
                  </p>
                </div>
              </div>

              <div className="testimonial-controls">
                <div className="testimonial-dots">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      className={
                        activeIndex === index
                          ? "testimonial-dot active"
                          : "testimonial-dot"
                      }
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-pressed={activeIndex === index}
                    />
                  ))}
                </div>

                <div className="testimonial-arrows">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous testimonial"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next testimonial"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Trust Message */}
        <div className="testimonial-trust">
          <div className="testimonial-trust-icon">
            <ShieldCheck size={24} />
          </div>

          <div>
            <span>{testimonialsData.trustLabel}</span>
            <p>{testimonialsData.trustText}</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HomeTestimonials;