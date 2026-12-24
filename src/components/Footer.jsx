
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Research", path: "/research" },
    { label: "Insights", path: "/insights" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* Top CTA */}
        <div className="footer-cta">
          <div>
            <span className="footer-eyebrow">
              HAVE AN IDEA IN MIND?
            </span>

            <h2>
              Let's Create
              <span> What's Next.</span>
            </h2>
          </div>

          <Link to="/contact" className="footer-cta-button">
            Start a Conversation
            <ArrowUpRight size={19} />
          </Link>
        </div>

        {/* Main Footer */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              TECHLOGEX
              <span> SOLUTIONS.</span>
            </Link>

            <p>
              Research, strategic thinking, and innovative solutions
              to help explore possibilities and move ideas forward.
            </p>

            <div className="footer-brand-label">
              <span className="footer-brand-dot" />
              RESEARCH / STRATEGY / INNOVATION
            </div>
          </div>

          {/* Explore Links */}
          <div className="footer-links">
            <h3>Explore</h3>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>
                    {link.label}
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>Get in Touch</h3>

            <a
              href="tel:+14314550168"
              className="footer-contact-item"
            >
              <Phone size={17} />
              <span>431-455-0168</span>
            </a>

            <a
              href="tel:+14314516175"
              className="footer-contact-item"
            >
              <Phone size={17} />
              <span>431-451-6175</span>
            </a>

            <a
              href="mailto:techlogexsolutions@gmail.com"
              className="footer-contact-item"
            >
              <Mail size={17} />
              <span>techlogexsolutions@gmail.com</span>
            </a>

            <div className="footer-contact-item footer-address">
              <MapPin size={17} />
              <span>
                PO Box 99900 RZ 278 170 STN Main
                Winkler, MB R6W0G3
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            © {currentYear} Techlogex Solutions. All rights reserved.
          </p>

          <span>
            BUILT ON IDEAS. DRIVEN BY POSSIBILITIES.
          </span>

          <Link to="/" className="footer-back-top">
            Back to Home
            <ArrowUpRight size={15} />
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
