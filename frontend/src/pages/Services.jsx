
import React from "react";

const services = [
  {
    number: "01",
    title: "Residential Construction",
    description:
      "Complete residential construction solutions for comfortable, durable, and thoughtfully designed homes.",
    image:
      "https://res.cloudinary.com/e1ozb4s3/image/upload/v1795801851/photo-1600585154340-be6161a56a0c.jpg",
  },
  {
    number: "02",
    title: "Commercial Construction",
    description:
      "Construction solutions for functional commercial spaces designed around business requirements.",
    image:
      "https://res.cloudinary.com/e1ozb4s3/image/upload/v1795799546/photo-1600607687939-ce8a6c25118c.jpg",
  },
  {
    number: "03",
    title: "Building Renovation",
    description:
      "Transform existing buildings with practical improvements, quality finishing, and modern upgrades.",
    image:
      "https://res.cloudinary.com/e1ozb4s3/image/upload/v1795801929/photo-1600607687920-4e2a09cf159d.jpg",
  },
  {
    number: "04",
    title: "Civil Engineering Services",
    description:
      "Civil engineering support and construction solutions focused on quality and practical execution.",
    image:
      "https://res.cloudinary.com/e1ozb4s3/image/upload/v1795801958/photo-1504307651254-35680f356dfd.jpg",
  },
  {
    number: "05",
    title: "Quality Workmanship",
    description:
      "Careful attention to construction quality, materials, finishing, and project details.",
    image:
      "https://res.cloudinary.com/e1ozb4s3/image/upload/v1795801982/photo-1503387762-592deb58ef4e.jpg",
  },
  {
    number: "06",
    title: "On-Time Project Delivery",
    description:
      "We value project schedules and work towards completing construction projects within agreed timelines.",
    image:
      "https://res.cloudinary.com/e1ozb4s3/image/upload/v1795802008/photo-1541888946425-d81bb19240f5.jpg",
  },
];

function Services() {
  return (
    <section className="services-page">

      {/* SERVICES HERO */}
      <div className="services-hero">
        <p className="section-label">WHAT WE DO</p>

        <h1>
          Our Services.
          <br />
          <span>Built Around You.</span>
        </h1>

        <p>
          USR Builders delivers residential construction,
          commercial construction, renovation, and civil
          engineering services with a focus on quality
          workmanship and customer satisfaction.
        </p>
      </div>

      {/* SERVICES CONTENT */}
      <div className="services-content">

        <div className="services-heading">
          <p className="section-label">OUR EXPERTISE</p>

          <h2>Construction Solutions You Can Trust</h2>

          <p>
            Explore our services designed to support your
            residential, commercial, and renovation requirements.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service) => (
            <article className="service-card" key={service.number}>

              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />

                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <div className="service-card-content">

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Enquire About This Service →
                </a>

              </div>
            </article>
          ))}

        </div>
      </div>

      {/* CUSTOMER SATISFACTION */}
      <div className="services-cta">

        <p className="section-label">CUSTOMER SATISFACTION</p>

        <h2>Let's Build Something Great Together.</h2>

        <p>
          Your requirements matter to us. Contact USR Builders
          to discuss your construction or renovation project.
        </p>

        <a href="#contact" className="services-button">
          Contact Us →
        </a>

      </div>

    </section>
  );
}

export default Services;
