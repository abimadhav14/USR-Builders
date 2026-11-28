
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EnquiryForm from "./components/EnquiryForm";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ProjectDetails from "./pages/ProjectDetails";

// PROMOTERS PAGE
function Promoters() {
  return (
    <main className="page-section">
      <section className="about-section">
        <p className="section-label">OUR PROMOTERS</p>
        <h2>Meet the People Behind USR Builders</h2>
        <p>
          Our leadership is committed to quality construction,
          professional service and customer satisfaction.
        </p>

        <div className="team-container">
          <div className="team-card">
            <h3>Uma Sundarapandiyan</h3>
            <p>Proprietor</p>
          </div>

          <div className="team-card">
            <h3>Ramkalyan</h3>
            <p>Civil Engineer</p>
            <p>B.Tech (Civil Engineering)</p>
          </div>
        </div>
      </section>
    </main>
  );
}

// WHY CHOOSE US PAGE
function WhyChooseUs() {
  return (
    <main className="page-section">
      <section className="about-section">
        <p className="section-label">WHY CHOOSE US</p>
        <h2>Building with Quality and Trust</h2>
        <p>
          At USR Builders, we focus on delivering reliable
          construction solutions with quality workmanship
          and customer satisfaction.
        </p>

        <div className="team-container">
          <div className="team-card">
            <h3>Quality Workmanship</h3>
            <p>We focus on quality in every stage of construction.</p>
          </div>

          <div className="team-card">
            <h3>Experienced Team</h3>
            <p>Professional attention to every project.</p>
          </div>

          <div className="team-card">
            <h3>On-Time Delivery</h3>
            <p>We value your time and project commitments.</p>
          </div>

          <div className="team-card">
            <h3>Customer Satisfaction</h3>
            <p>Your requirements and satisfaction matter to us.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

// CONTACT PAGE
function Contact() {
  return (
    <main className="page-section">
      <EnquiryForm />
    </main>
  );
}

// APP CONTENT
function AppContent() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/promoters" element={<Promoters />} />

        <Route path="/services" element={<Services />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/projects/:id" element={<ProjectDetails />} />

        <Route path="/why-choose-us" element={<WhyChooseUs />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/admin" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return <AppContent />;
}

export default App;
