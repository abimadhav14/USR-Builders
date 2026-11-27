
import React from "react";

function About() {
  return (
    <section className="about-page">

      {/* ABOUT HERO */}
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

      {/* COMPANY INTRODUCTION */}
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

          {/* MISSION AND VISION */}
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

      {/* MEET OUR TEAM */}
      <div className="team-section" id="team">

        <p className="section-label">OUR TEAM</p>

        <h2>Meet the People Behind USR Builders</h2>

        <p className="team-description">
          Our team is committed to quality construction
          and delivering projects with care and responsibility.
        </p>

        <div className="team-grid">

          {/* PROPRIETOR */}
          <div className="team-card">

            <div className="team-icon">👤</div>

            <p className="team-role">PROPRIETOR</p>

            <h3>Uma Sundarapandiyan</h3>

            <p>
              Leading USR Builders with a commitment
              to quality, trust, and customer satisfaction.
            </p>

            <a href="tel:9865763470">
              ☎ 9865763470
            </a>

          </div>

          {/* ENGINEER */}
          <div className="team-card">

            <div className="team-icon">👷</div>

            <p className="team-role">ENGINEER</p>

            <h3>Ramkalyan</h3>

            <p className="team-qualification">
              B.Tech (Civil Engineering)
            </p>

            <p>
              Supporting construction projects with
              engineering knowledge and technical expertise.
            </p>

            <a href="tel:9976067769">
              ☎ 99760 67769
            </a>

            <a href="mailto:ram840718@gmail.com">
              ✉ ram840718@gmail.com
            </a>

          </div>

        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="about-bottom" id="why-choose-us">

        <p className="section-label">WHY CHOOSE US</p>

        <h2>Quality You Can Trust</h2>

        <div className="why-grid">

          <div className="why-card">
            <span>01</span>
            <h3>Quality Workmanship</h3>
            <p>
              We focus on quality materials,
              workmanship, and attention to detail.
            </p>
          </div>

          <div className="why-card">
            <span>02</span>
            <h3>On-Time Delivery</h3>
            <p>
              We value project schedules and work
              towards timely completion.
            </p>
          </div>

          <div className="why-card">
            <span>03</span>
            <h3>Customer Satisfaction</h3>
            <p>
              We prioritize customer requirements
              and aim to deliver dependable service.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default About;
