import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.scss";

const Navbar = ({ setActiveSection,setShowContact }) => {

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    {
      name: "Home",
      value: "home"
    },

    {
      name: "Services",
      value: "services"
    },

    {
      name: "About",
      value: "about"
    },

    {
      name: "Skills",
      value: "skills"
    },

    {
      name: "Projects",
      value: "projects"
    },
  ];

  const handleSection = (section) => {

    setActiveSection(section);

    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="navbar-container">

        {/* Logo */}
        <div
          className="logo"
          onClick={() => handleSection("home")}
        >
          <span className="black">Dhiraj</span>
          <span className="blue">.dev</span>
        </div>

        {/* Desktop Menu */}
        <ul className="nav-links">

          {navLinks.map((link, index) => (

            <li
              key={index}
              onClick={() => handleSection(link.value)}
            >
              {link.name}
            </li>

          ))}

        </ul>

        {/* Contact Button */}
        <button
        className="contact-btn"
        onClick={() => setShowContact(true)}
      >
        Contact
      </button>

        {/* Mobile Menu Button */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <X size={30} /> : <Menu size={30} />}

        </button>
      </div>

      {/* Mobile Menu */}

      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>

        <ul>

          {navLinks.map((link, index) => (

            <li
              key={index}
              onClick={() => handleSection(link.value)}
            >
              {link.name}
            </li>

          ))}

          <button className="mobile-contact-btn">
            Contact
          </button>

        </ul>

      </div>

    </nav>
  );
};

export default Navbar;