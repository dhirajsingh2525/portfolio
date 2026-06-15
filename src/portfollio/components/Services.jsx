import React from 'react'
import "./Services.scss"

const Services = () => {
  return (
<section className="services" id="services">

  <div className="section-title">

    <p className="small-title">
      WHAT I PROVIDE
    </p>

    <h2>
      My <span>Services</span>
    </h2>

  </div>

  <div className="services-container">

    {/* Card 1 */}
    <div className="service-card">

      <div className="service-icon">
        💻
      </div>

      <h3>
        Frontend Development
      </h3>

      <p>
        Creating responsive and modern user interfaces using
        React.js, SCSS and modern frontend technologies.
      </p>

    </div>

    {/* Card 2 */}
    <div className="service-card">

      <div className="service-icon">
        ⚙️
      </div>

      <h3>
        Backend Development
      </h3>

      <p>
        Building scalable REST APIs with Node.js, Express.js
        and MongoDB database integration.
      </p>

    </div>

    {/* Card 3 */}
    <div className="service-card">

      <div className="service-icon">
        🚀
      </div>

      <h3>
        Full Stack Apps
      </h3>

      <p>
        Developing complete MERN stack applications with
        authentication and modern architecture.
      </p>

    </div>

    {/* Card 4 */}
    <div className="service-card">

      <div className="service-icon">
        📱
      </div>

      <h3>
        Responsive Design
      </h3>

      <p>
        Designing mobile-friendly and fully responsive layouts
        for all screen sizes and devices.
      </p>

    </div>

    {/* Card 5 */}
    <div className="service-card">

      <div className="service-icon">
        🔐
      </div>

      <h3>
        Authentication System
      </h3>

      <p>
        Implementing secure login systems using JWT,
        protected routes and user authorization.
      </p>

    </div>

    {/* Card 6 */}
    <div className="service-card">

      <div className="service-icon">
        🌐
      </div>

      <h3>
        API Integration
      </h3>

      <p>
        Connecting frontend applications with REST APIs,
        Axios and third-party services.
      </p>

    </div>

  </div>

</section>
  )
}

export default Services;