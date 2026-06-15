import React from "react";
import "./About.scss";

const About = () => {
  return (
    <section className="about">
      {/* LEFT */}

      <div className="about-left">
        <div className="about-image-wrapper">
          <img src="/img.png" alt="developer" />

          <div className="experience-card">
            <h2>1+</h2>

            <p>
              Years Of <br /> Experience
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT */}

      <div className="about-right">
        <p className="about-small-title">ABOUT ME</p>

        <h1>
          Passionate Full Stack
          <span>Developer</span>
        </h1>

        <p className="about-description">
          I’m a modern web developer passionate about building scalable,
          responsive and user-friendly web applications using React.js, Node.js,
          MongoDB and modern frontend technologies.
          <br />
          <br />I love creating premium UI designs, smooth user experiences and
          high-performance full stack apps.
        </p>

        {/* INFO CARDS */}

        <div className="about-cards">
          <div className="about-card">
            <h2>70+</h2>

            <p>
              Completed <br />
              Projects
            </p>
          </div>

          <div className="about-card">
            <h2>10+</h2>

            <p>
              Technologies <br />
              Learned
            </p>
          </div>

          <div className="about-card">
            <h2>100%</h2>

            <p>
              Responsive <br />
              Designs
            </p>
          </div>
        </div>

        {/* BUTTON */}

        <button className="about-btn">
          <a href="/cv.pdf" download="Dhiraj_CV.pdf">
            Download CV
          </a>
        </button>
      </div>
    </section>
  );
};

export default About;
