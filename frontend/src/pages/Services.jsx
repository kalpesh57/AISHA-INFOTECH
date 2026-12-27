
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      number: "01",
      title: "Website Development",
      category: "WEB DEVELOPMENT",
      description:
        "Professional, responsive and modern websites designed to build your online presence and connect with your customers.",
      features: [
        "Business Websites",
        "Portfolio Websites",
        "Landing Pages",
      ],
    },
    {
      number: "02",
      title: "E-Commerce Development",
      category: "ONLINE BUSINESS",
      description:
        "Complete online shopping solutions with product management, shopping cart and customer-friendly checkout.",
      features: [
        "Online Store Development",
        "Product Management",
        "Order Management",
      ],
    },
    {
      number: "03",
      title: "Web Application Development",
      category: "CUSTOM WEB APPS",
      description:
        "Powerful web applications built around your business processes to improve productivity and efficiency.",
      features: [
        "Business Dashboards",
        "Management Systems",
        "Custom Web Applications",
      ],
    },
    {
      number: "04",
      title: "Mobile App Development",
      category: "MOBILE SOLUTIONS",
      description:
        "Modern mobile application solutions designed to deliver convenient experiences across mobile devices.",
      features: [
        "Android Applications",
        "iOS Applications",
        "Business Mobile Apps",
      ],
    },
    {
      number: "05",
      title: "Custom Software Development",
      category: "SOFTWARE SOLUTIONS",
      description:
        "Tailored software solutions that address your specific business requirements and simplify daily operations.",
      features: [
        "Business Software",
        "Management Software",
        "Process Automation",
      ],
    },
    {
      number: "06",
      title: "Website Maintenance",
      category: "TECHNICAL SUPPORT",
      description:
        "Keep your website secure, updated and performing smoothly with ongoing maintenance and technical support.",
      features: [
        "Website Updates",
        "Performance Improvements",
        "Technical Support",
      ],
    },
  ];

  return (
    <main className="services-page">

      {/* Services Hero */}

      <section className="services-hero container">
        <div className="services-hero-content">
          <p className="services-tagline">
            WHAT WE OFFER
          </p>

          <h1>
            Digital Services
            <br />
            <span>Built for Your Growth.</span>
          </h1>

          <p className="services-intro">
            From professional websites to powerful software
            solutions, we help businesses turn their ideas
            into meaningful digital experiences.
          </p>
        </div>
      </section>

      {/* Services Grid */}

      <section className="services-list-section">
        <div className="container">

          <div className="services-list-heading">
            <p>OUR EXPERTISE</p>
            <h2>Explore Our Services</h2>
            <span>
              The right technology for your next business idea.
            </span>
          </div>

          <div className="row g-4">
            {services.map((service) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={service.number}
              >
                <div className="service-detail-card h-100">

                  <div className="service-card-top">
                    <span>{service.number}</span>
                    <small>{service.category}</small>
                  </div>

                  <h3>{service.title}</h3>

                  <p className="service-detail-description">
                    {service.description}
                  </p>

                  <div className="service-features">
                    {service.features.map((feature) => (
                      <p key={feature}>
                        <span>✓</span> {feature}
                      </p>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="service-enquiry-link"
                  >
                    Discuss Your Project →
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Services CTA */}

      <section className="services-cta">
        <div className="container">
          <p>LET'S WORK TOGETHER</p>

          <h2>
            Have a Project in Mind?
          </h2>

          <span>
            Tell us about your idea and let's create something meaningful.
          </span>

          <div>
            <Link to="/contact" className="btn btn-light btn-lg">
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Services;
