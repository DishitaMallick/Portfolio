// src/components/Navbar.jsx

import { useState } from "react";
import "../styles/navbar.css";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "ABOUT", href: "#about" },
    { name: "WORK", href: "#projects" },
    { name: "SKILLS", href: "#skills" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="navbar glass">
      <a href="#" className="logo">
        <span className="logo-text">Dishita</span>
        <span className="logo-dot">.</span>
      </a>

      <div className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="nav-right">
        <a
          href="/Resume_frontend.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume-btn"
        >
          RESUME
        </a>

        <button
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <i className={mobileMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;