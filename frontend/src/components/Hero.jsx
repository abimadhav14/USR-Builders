import React from "react";

function Hero() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="hero-label">WELCOME TO USR BUILDERS</p>

            <h1>
              Elevating Visions.
              <br />
              <span>Building Excellence.</span>
            </h1>

            <p className="hero-description">
              Creating beautiful spaces through thoughtful design, quality
              craftsmanship, and reliable construction.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>

              <a href="#contact" className="btn btn-secondary">
                Get In Touch
              </a>
            </div>

            <div className="hero-highlights">
              <div className="highlight">
                <span className="highlight-icon">⌂</span>
                <span>Quality Construction</span>
              </div>

              <div className="highlight">
                <span className="highlight-icon">✓</span>
                <span>Trusted Service</span>
              </div>

              <div className="highlight">
                <span className="highlight-icon">◆</span>
                <span>Modern Designs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="vision-section" id="about">
        <p className="section-label">OUR VISION</p>

        <h2>Building Spaces. Creating Possibilities.</h2>

        <p>
          At USR Builders, we believe every building tells a story.
          Our goal is to transform ideas into thoughtfully designed spaces
          through quality construction, attention to detail, and a commitment
          to customer satisfaction.
        </p>
      </section>

      <section className="projects-section" id="projects">
        <p className="section-label">OUR PROJECTS</p>

        <h2>Spaces That Inspire</h2>

        <p>
          Discover our vision for modern living, elegant architecture, and
          functional spaces designed to meet the needs of today.
        </p>

        <a href="#contact" className="btn btn-primary">
          Discuss Your Project
        </a>
      </section>
    </>
  );
}

export default Hero;