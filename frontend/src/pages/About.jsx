
function About() {
  return (
    <main className="about-page">
      <div className="about-hero">
        <p className="section-label">ABOUT USR BUILDERS</p>

        <h1>
          Building Quality.
          <br />
          <span>Earning Trust.</span>
        </h1>

        <p className="about-hero-text">
          USR Builders provides residential construction,
          building renovation, and civil engineering services
          with a commitment to quality and customer satisfaction.
        </p>
      </div>

      <div className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
            alt="Modern residential building"
            loading="lazy"
          />
        </div>

        <div className="about-text">
          <p className="section-label">WHO WE ARE</p>

          <h2>Creating Better Spaces for a Better Future</h2>

          <p>
            USR Builders is dedicated to delivering reliable
            construction solutions through quality workmanship,
            modern designs, and professional service.
          </p>

          <p>
            We undertake residential construction, commercial
            construction, building renovation, and civil
            engineering work. Every project receives attention
            to detail, quality standards, and customer requirements.
          </p>

          <div className="about-values">
            <div>
              <h3>Our Mission</h3>
              <p>
                To deliver quality construction solutions
                that meet customer needs and expectations.
              </p>
            </div>

            <div>
              <h3>Our Vision</h3>
              <p>
                To build lasting spaces through quality,
                trust, and dependable service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;
