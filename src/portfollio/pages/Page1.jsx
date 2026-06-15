import React, { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";

import "./Page1.scss";

const Page1 = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [showContact, setShowContact] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case "services":
        return <Services />;
      case "about":
        return <About />;
      case "skills":
        return <Skills />;
      case "projects":
        return <Projects />;
      default:
        return <Hero setShowContact={setShowContact} />;
    }
  };

  return (
    <div className="page1">
      <Navbar
        setActiveSection={setActiveSection}
        setShowContact={setShowContact}
      />

      {renderSection()}

    
      {showContact && (
        <div className="modal-overlay" onClick={() => setShowContact(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowContact(false)}>
              ✖
            </button>

            <h2>Contact Me</h2>

            <div className="contact-item">
              📧 <span>jarihd4321@gmail.com</span>
            </div>

            <div className="contact-item">
              📱 <span>+91 7488558184</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page1;
