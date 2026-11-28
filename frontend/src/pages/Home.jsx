
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">

      <section className="hero" id="home">
        <div className="hero-content">

          <p className="hero-label">
            WELCOME TO USR BUILDERS
          </p>

          <h1>
            Building Quality.
            <br />
            <span>Earning Trust.</span>
          </h1>

          <p className="hero-description">
            Delivering quality residential construction, building
            renovation, and civil engineering services with a
            commitment to excellence and customer satisfaction.
          </p>

          <div className="hero-buttons">
            <a href="/projects" className="btn btn-primary">
              Explore Projects
            </a>

            <a href="/contact" className="btn btn-secondary">
              Contact Us
            </a>
          </div>

          <div className="home-admin-login">
            <Link to="/admin" className="admin-login-btn">
              Admin Login
            </Link>
          </div>

        </div>
      </section>

      {/* HIGHLIGHTS BEFORE FOOTER */}
      <div className="home-bottom-highlights">
        <span>⌂ Residential Projects</span>
        <span>✓ Quality Workmanship</span>
        <span>◆ Renovation Work</span>
      </div>

    </main>
  );
}

export default Home;
