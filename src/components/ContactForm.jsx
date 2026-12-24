
import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import emailjs from "@emailjs/browser";

import "./ContactForm.css";

const ContactForm = () => {
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formRef.current) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: "The contact form is not configured yet. Please try again later or email us directly.",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        { publicKey }
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully. Thank you for contacting us!",
      });

      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS submission error:", error);

      setStatus({
        type: "error",
        message: "We couldn't send your message right now. Please try again or contact us by email.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-form-section" id="contact-form">
      <div className="contact-form-container">
        <div className="contact-form-intro">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            SEND US A MESSAGE
          </div>

          <h2>
            Let's Start a
            <span> Conversation.</span>
          </h2>

          <p>
            Tell us a little about what you're looking for. Complete the form
            and our team will receive your message.
          </p>

          <div className="contact-form-note">
            <div className="contact-form-note-icon">
              <Send size={19} />
            </div>
            <div>
              <strong>Have something in mind?</strong>
              <span>We welcome questions, ideas, and project inquiries.</span>
            </div>
          </div>
        </div>

        <div className="contact-form-panel">
          <div className="contact-form-panel-heading">
            <div>
              <span>CONTACT FORM / 001</span>
              <h3>Send an Inquiry</h3>
            </div>
            <ArrowUpRight size={22} />
          </div>

          <form ref={formRef} onSubmit={handleSubmit}>
            <div className="contact-form-fields">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  maxLength={100}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={150}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Your phone number (optional)"
                  autoComplete="tel"
                  maxLength={30}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject *</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is your inquiry about?"
                  required
                  maxLength={150}
                />
              </div>

              <div className="contact-field contact-field-full">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="Tell us about your question, idea, or project..."
                  required
                  maxLength={5000}
                />
              </div>
            </div>

            {status.message && (
              <div
                className={`contact-form-status ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === "success" && (
                  <CheckCircle2 size={19} />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="contact-form-submit-row">
              <p>* Required fields</p>

              <button type="submit" disabled={isSending}>
                {isSending ? (
                  <>
                    <LoaderCircle className="contact-submit-spinner" size={18} />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowUpRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="contact-form-panel-footer">
            <span>TECHLOGEX / COMMUNICATION</span>
            <span>YOUR MESSAGE MATTERS</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
