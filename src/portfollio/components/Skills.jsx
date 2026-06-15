import React from "react";
import "./Skills.scss";

const Skills = () => {
  const frontendSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Next.js",
    "SCSS",
  ];

  const backendSkills = [
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST API",
    "JWT Auth",
    "Socket.IO",
  ];

  const stateSkills = [
    "Redux Toolkit",
    "React Redux",
    "Zustand",
    "Context API",
    "Axios",
    "LocalStorage",
  ];

  return (
    <section className="skills">
      {/* TOP TITLE */}

      <div className="skills-title">
        <p className="small-title">MY TECH STACK</p>

        <h1>
          Skills & <span>Technologies</span>
        </h1>
      </div>

      {/* SKILL CARDS */}

      <div className="skills-container">
        {/* FRONTEND */}

        <div className="skill-card">
          <div className="card-glow"></div>

          <h2>Frontend Tech</h2>

          <div className="skill-buttons">
            {frontendSkills.map((skill, index) => (
              <button key={index}>{skill}</button>
            ))}
          </div>
        </div>

        {/* BACKEND */}

        <div className="skill-card">
          <div className="card-glow"></div>

          <h2>Backend Tech</h2>

          <div className="skill-buttons">
            {backendSkills.map((skill, index) => (
              <button key={index}>{skill}</button>
            ))}
          </div>
        </div>

        {/* STATE MANAGEMENT */}

        <div className="skill-card">
          <div className="card-glow"></div>

          <h2>State Management</h2>

          <div className="skill-buttons">
            {stateSkills.map((skill, index) => (
              <button key={index}>{skill}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
