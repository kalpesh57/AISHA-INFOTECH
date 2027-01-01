
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const whatsappNumber = "917043684620";
  const API_URL = "http://127.0.0.1:9000/api/contact/";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    // Open WhatsApp window during the user's submit action
    // to reduce popup-blocking issues.
    const whatsappWindow = window.open(
      "about:blank",
      "_blank"
    );

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit your enquiry."
        );
      }

      const whatsappMessage = `
Hello AISHA INFOTECH,

I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}

Project Details:
${formData.message}
      `;

      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      setSuccess(
        "Your enquiry has been saved successfully. Opening WhatsApp..."
      );

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappURL;
      } else {
        window.location.href = whatsappURL;
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (err) {
      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }

      console.error("Contact Form Error:", err);

      setError(
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* CONTACT HERO */}

      <section className="contact-hero container">
        <p className="contact-tagline">LET'S CONNECT</p>

        <h1>
          Let's Discuss Your
          <br />
          <span>Next Big Idea.</span>
        </h1>

        <p>
          Have a project in mind? Tell us about your
          requirements and let's create something meaningful.
        </p>
      </section>

      {/* CONTACT CONTENT */}

      <section className="contact-section">
        <div className="container">
          <div className="row g-5">

            {/* CONTACT INFORMATION */}

            <div className="col-12 col-lg-5">
              <div className="contact-information">

                <p className="contact-small-heading">
                  GET IN TOUCH
                </p>

                <h2>Let's Start a Conversation.</h2>

                <p className="contact-info-description">
                  Whether you need a website, mobile app or
                  custom software, we are ready to discuss
                  your project.
                </p>

                <div className="contact-detail">
                  <span>BUSINESS</span>
                  <h3>AISHA INFOTECH</h3>
                </div>

                <div className="contact-detail">
                  <span>WHATSAPP / PHONE</span>
                  <h3>+91 70436 84620</h3>
                </div>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-btn"
                >
                  Chat on WhatsApp →
                </a>

              </div>
            </div>

            {/* ENQUIRY FORM */}

            <div className="col-12 col-lg-7">
              <div className="contact-form-wrapper">

                <h2>Tell Us About Your Project</h2>

                <p>
                  Fill in the details below. We will connect
                  with you through WhatsApp.
                </p>

                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                >

                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={150}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-12 col-md-6 mb-3">
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        maxLength={254}
                        required
                      />
                    </div>

                    <div className="col-12 col-md-6 mb-3">
                      <label htmlFor="phone" className="form-label">
                        Phone Number *
                      </label>

                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-control"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9+\-\s()]{10,15}"
                        maxLength={20}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="service" className="form-label">
                      Service Required *
                    </label>

                    <select
                      id="service"
                      name="service"
                      className="form-select"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="Website Development">
                        Website Development
                      </option>
                      <option value="E-Commerce Development">
                        E-Commerce Development
                      </option>
                      <option value="Web Application">
                        Web Application
                      </option>
                      <option value="Mobile App Development">
                        Mobile App Development
                      </option>
                      <option value="Custom Software">
                        Custom Software
                      </option>
                      <option value="Website Maintenance">
                        Website Maintenance
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label">
                      Project Details *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      className="form-control"
                      rows="5"
                      placeholder="Tell us about your project requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  {error && (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  )}

                  {success && (
                    <div className="alert alert-success" role="status">
                      {success}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-dark w-100 contact-submit-btn"
                    disabled={loading}
                  >
                    {loading
                      ? "Submitting Enquiry..."
                      : "Send Enquiry on WhatsApp →"}
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Contact;
