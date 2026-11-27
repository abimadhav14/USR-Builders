
function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-content">

        {/* Company Branding */}
        <div className="footer-brand">
          <a href="#home" className="brand">
            <span className="brand-name">USR</span>
            <span className="brand-subtitle">BUILDERS</span>
          </a>

          <h3>Building Quality. Earning Trust.</h3>

          <p>
            Construction, Residential Projects and Renovation Work.
            Committed to quality workmanship and customer satisfaction.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-navigation">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Our Services</a>
          <a href="#projects">Our Projects</a>
          <a href="#contact">Contact Us</a>
        </div>

        {/* Services */}
        <div className="footer-services">
          <h3>Our Services</h3>
          <p>Residential Construction</p>
          <p>Building Renovation</p>
          <p>Civil Engineering Services</p>
          <p>Quality Workmanship</p>
          <p>On-Time Delivery</p>
        </div>

        {/* Contact Details */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <strong>Proprietor:</strong>
            <br />
            Uma Sundarapandiyan
          </p>

          <p>
            <strong>Civil Engineer:</strong>
            <br />
            Ramkalyan
            <br />
            B.Tech (Civil Engineering)
          </p>

          <p>
            <strong>Phone:</strong>
            <br />
            <a href="tel:+919865763470">+91 98657 63470</a>
            <br />
            <a href="tel:+919976067769">+91 99760 67769</a>
          </p>

          <p>
            <strong>Email:</strong>
            <br />
            <a href="mailto:ram840718@gmail.com">
              ram840718@gmail.com
            </a>
          </p>

          <a
            href="https://wa.me/919865763470"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} USR BUILDERS.
          All Rights Reserved.
        </p>
        <p>Building Quality. Earning Trust.</p>
      </div>

    </footer>
  );
}

export default Footer;
