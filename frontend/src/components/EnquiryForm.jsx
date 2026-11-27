
import React, { useState } from "react";

const API_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// Business contact details
const PROPRIETOR_PHONE = "9865763470";
const ENGINEER_PHONE = "9976067769";
const BUSINESS_EMAIL = "ram840718@gmail.com";

// WhatsApp contact number (currently set to proprietor)
const WHATSAPP_NUMBER = "919865763470";

function EnquiryForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        constructionType: "",
        requirements: "",
        message: ""
    });

    const [status, setStatus] = useState("");
    const [statusType, setStatusType] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setStatus("");
        setStatusType("");

        if (!/^\d{10}$/.test(formData.phone)) {
            setStatus("Please enter a valid 10-digit phone number.");
            setStatusType("error");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/api/enquiries`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Enquiry submission failed."
                );
            }

            setStatus(
                `${result.message} Your Enquiry ID is ${result.enquiryId}.`
            );

            setStatusType("success");

            setFormData({
                name: "",
                phone: "",
                email: "",
                constructionType: "",
                requirements: "",
                message: ""
            });

        } catch (error) {
            setStatus(
                error.message === "Failed to fetch"
                    ? "Unable to connect to the server. Please start Spring Boot."
                    : error.message
            );

            setStatusType("error");

        } finally {
            setLoading(false);
        }
    };

    const handleWhatsApp = () => {
        const message = encodeURIComponent(
            "Hello USR Builders, I would like to enquire about your construction services."
        );

        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <section className="enquiry-section" id="contact">

            <div className="enquiry-container">

                {/* CONTACT HEADING */}
                <div className="contact-heading">
                    <p className="section-label">CONTACT US</p>

                    <h2 className="enquiry-heading">
                        Let's Build Something Great Together.
                    </h2>

                    <p>
                        Have a construction or renovation project in mind?
                        Contact USR Builders. We are ready to help.
                    </p>
                </div>

                {/* CONTACT INFORMATION */}
                <div className="contact-details-grid">

                    <div className="contact-detail-card">
                        <span className="contact-icon">👤</span>
                        <h3>Proprietor</h3>
                        <p>Uma Sundarapandiyan</p>
                        <a href={`tel:${PROPRIETOR_PHONE}`}>
                            {PROPRIETOR_PHONE}
                        </a>
                    </div>

                    <div className="contact-detail-card">
                        <span className="contact-icon">👷</span>
                        <h3>Engineer</h3>
                        <p>Ramkalyan</p>
                        <a href={`tel:${ENGINEER_PHONE}`}>
                            99760 67769
                        </a>
                    </div>

                    <div className="contact-detail-card">
                        <span className="contact-icon">✉</span>
                        <h3>Email Us</h3>
                        <p>For project enquiries</p>
                        <a href={`mailto:${BUSINESS_EMAIL}`}>
                            {BUSINESS_EMAIL}
                        </a>
                    </div>

                </div>

                {/* WHATSAPP BUTTON */}
                <div className="whatsapp-contact">
                    <p>Prefer WhatsApp?</p>

                    <button
                        type="button"
                        className="whatsapp-button"
                        onClick={handleWhatsApp}
                    >
                        ☎ Chat With Us on WhatsApp
                    </button>
                </div>

                {/* ENQUIRY FORM */}
                <div className="contact-form-wrapper">

                    <h3>Send Us Your Enquiry</h3>

                    <p>
                        Share your project details and our team
                        will get in touch with you.
                    </p>

                    <form
                        className="enquiry-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-row">

                            <div className="form-group">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>

                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter 10-digit phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    maxLength="10"
                                    pattern="[0-9]{10}"
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-row">

                            <div className="form-group">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Construction Type</label>

                                <select
                                    name="constructionType"
                                    value={formData.constructionType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select construction type
                                    </option>

                                    <option value="Residential">
                                        Residential Construction
                                    </option>

                                    <option value="Commercial">
                                        Commercial Construction
                                    </option>

                                    <option value="Renovation">
                                        Building Renovation
                                    </option>

                                    <option value="Civil Engineering Services">
                                        Civil Engineering Services
                                    </option>

                                    <option value="Interior Design">
                                        Interior Work
                                    </option>
                                </select>
                            </div>

                        </div>

                        <div className="form-group">
                            <label>Project Requirements</label>

                            <input
                                type="text"
                                name="requirements"
                                placeholder="Example: 2BHK House Construction"
                                value={formData.requirements}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Message</label>

                            <textarea
                                name="message"
                                placeholder="Describe your project requirements..."
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            className="enquiry-submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Submitting..."
                                : "Submit Enquiry"}
                        </button>

                        {status && (
                            <p
                                className={
                                    statusType === "success"
                                        ? "success-message"
                                        : "error-message"
                                }
                                role="status"
                            >
                                {status}
                            </p>
                        )}

                    </form>
                </div>

            </div>

        </section>
    );
}

export default EnquiryForm;
