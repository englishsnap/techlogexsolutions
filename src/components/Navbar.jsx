
import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import { navbarData } from "../data/Navbar.js";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="tl-navbar">
        <div className="tl-navbar-container">

          {/* Brand */}
          <Link
            to={navbarData.brand.homeLink}
            className="navbar-brand"
            onClick={closeMenu}
          >
            <div className="brand-symbol">
              <span className="brand-symbol-inner">T</span>
              <span className="brand-symbol-dot"></span>
            </div>

            <div className="brand-content">
              <div className="brand-name">
                {navbarData.brand.name}
                <span>{navbarData.brand.highlight}</span>
              </div>

              <div className="brand-tagline">
                {navbarData.brand.tagline}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-navigation">
            {navbarData.navigation.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `nav-link-custom ${isActive ? "active" : ""}`
                }
              >
                {item.label}
                <span className="nav-link-indicator"></span>
              </NavLink>
            ))}
          </div>

          {/* Desktop Contact Button */}
          <div className="navbar-actions">
            <Link
              to={navbarData.contactButton.path}
              className="navbar-contact-btn"
            >
              {navbarData.contactButton.label}
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`mobile-navigation ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-navigation-inner">

          <div className="mobile-menu-label">
            NAVIGATION
            <span></span>
          </div>

          {navbarData.navigation.map((item, index) => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenu}
              style={{ "--menu-index": index }}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
            >
              <span>{item.label}</span>
              <ChevronRight size={18} />
            </NavLink>
          ))}

          <Link
            to={navbarData.contactButton.path}
            className="mobile-contact-btn"
            onClick={closeMenu}
          >
            Let's Start a Conversation
            <ArrowUpRight size={18} />
          </Link>

          <div className="mobile-menu-footer">
            <span>TECHLOGEX SOLUTIONS</span>
            <span>RESEARCH & INTELLIGENCE</span>
          </div>

        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <div
        className={`mobile-menu-backdrop ${menuOpen ? "visible" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </header>
  );
};

export default Navbar;
