
import About from "./About";
import Services from "./Services";
import Projects from "./Projects";
import EnquiryForm from "../components/EnquiryForm";

function Home() {
  return (
    <main>

      {/* HOME SECTION */}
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
            <a href="#projects" className="btn btn-primary">
              Explore Projects
            </a>

            <a href="#contact" className="btn btn-secondary">
              Contact Us
            </a>
          </div>

          <div className="hero-highlights">
            <span>⌂ Residential Projects</span>
            <span>✓ Quality Workmanship</span>
            <span>◆ Renovation Work</span>
          </div>

        </div>
      </section>

      {/* VISION SECTION */}
      <section className="vision-section" id="about">
        <p className="section-label">OUR VISION</p>

        <h2>Building Spaces. Creating Possibilities.</h2>

        <p>
          At USR Builders, we believe every building tells a story.
          We provide residential construction, building renovation,
          and civil engineering services. Our focus is on quality
          workmanship, attention to detail, on-time delivery,
          and customer satisfaction.
        </p>
      </section>

      {/* ABOUT */}
      <About />

      {/* SERVICES */}
      <section id="services">
        <Services />
      </section>

      {/* PROJECTS */}
      <Projects />

      {/* CUSTOMER ENQUIRY FORM */}
      <EnquiryForm />

    </main>
  );
}

export default Home;
