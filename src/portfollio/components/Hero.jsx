import React from 'react'
import "./Hero.scss"

const Hero = ({ setShowContact }) => {
  return (
   <section className="hero">

  <div className="hero-left">

    <p className="hero-subtitle">
      FULL STACK DEVELOPER
    </p>

    <h1>
      <span>Digital Developer</span>
    </h1>

    <p className="hero-description">
      I build modern, scalable and high-performance web applications
      using React.js, Node.js, MongoDB and modern UI technologies.
    </p>

    <div className="hero-buttons">

      <button className="primary-btn">
        <a href="https://github.com/dhirajsingh2525?tab=repositories"  target="_blank">
        Explore Projects
        </a>
      </button>

      <button
            className="secondary-btn"
            onClick={() => setShowContact(true)}
          >
            Contact Me
          </button>
    </div>

  </div>

  {/* Right Side */}
  <div className="hero-right">

    <div className="image-wrapper">

      <img
        src="/img.png"
        alt="developer"
      />

      <div className="gold-circle"></div>
      <div className="cyan-circle"></div>

    </div>

  </div>

</section>
  )
}

export default Hero