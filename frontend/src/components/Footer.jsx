
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* COMPANY DETAILS */}
        <div className="footer-column footer-about">
          <h2>USR BUILDERS</h2>
          <h3>Building Quality. Earning Trust.</h3>
          <p>
            Construction, residential projects, and renovation work.
            Committed to quality workmanship and customer satisfaction.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/promoters">Promoters</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/projects">Our Projects</Link></li>
            <li><Link to="/why-choose-us">Why Choose Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <ul className="footer-services">
            <li>Residential Construction</li>
            <li>Building Renovation</li>
            <li>Civil Engineering Services</li>
            <li>Quality Workmanship</li>
            <li>On-Time Delivery</li>
          </ul>
        </div>

        {/* CONTACT DETAILS */}
        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>

          <p>
            <strong>Proprietor</strong><br />
            Uma Sundarapandiyan
          </p>

          <p>
            <strong>Civil Engineer</strong><br />
            Ramkalyan<br />
            B.Tech (Civil Engineering)
          </p>

          <p>
            <strong>Phone</strong><br />
            <a href="tel:+919865763470">+91 98657 63470</a><br />
            <a href="tel:+919976067769">+91 99760 67769</a>
          </p>

          <p>
            <strong>Email</strong><br />
            <a href="mailto:ram840718@gmail.com">
              ram840718@gmail.com
            </a>
          </p>

          <a
            href="https://wa.me/919865763470"
            target="_blank"
            rel="noreferrer"
            className="footer-whatsapp"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} USR Builders. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
