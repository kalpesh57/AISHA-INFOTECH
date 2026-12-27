
import { Link } from "react-router-dom";

function Industries() {
  const industries = [
    {
      number: "01",
      title: "Healthcare",
      category: "HEALTH & WELLNESS",
      description:
        "Digital solutions for healthcare providers, clinics and medical businesses to improve their online presence.",
      solutions: [
        "Clinic Websites",
        "Appointment Systems",
        "Healthcare Portals",
      ],
    },
    {
      number: "02",
      title: "Education",
      category: "LEARNING & EDUCATION",
      description:
        "Modern websites and applications for schools, colleges, coaching institutes and educational organizations.",
      solutions: [
        "College Websites",
        "Student Management",
        "Learning Platforms",
      ],
    },
    {
      number: "03",
      title: "Retail & E-Commerce",
      category: "RETAIL BUSINESS",
      description:
        "Digital platforms that help retail businesses showcase products and manage online shopping experiences.",
      solutions: [
        "E-Commerce Websites",
        "Product Management",
        "Online Store Systems",
      ],
    },
    {
      number: "04",
      title: "Finance",
      category: "FINANCIAL SERVICES",
      description:
        "Business websites and management applications for financial and professional service organizations.",
      solutions: [
        "Business Websites",
        "Management Dashboards",
        "Data Management",
      ],
    },
    {
      number: "05",
      title: "Real Estate",
      category: "PROPERTY & REAL ESTATE",
      description:
        "Digital experiences for property agencies and real estate businesses to present and manage property listings.",
      solutions: [
        "Property Websites",
        "Property Listings",
        "Enquiry Management",
      ],
    },
    {
      number: "06",
      title: "Small Businesses",
      category: "BUSINESS GROWTH",
      description:
        "Practical and scalable digital solutions to help startups and growing businesses build their online identity.",
      solutions: [
        "Business Websites",
        "Custom Applications",
        "Digital Presence",
      ],
    },
  ];

  return (
    <main className="industries-page">

      {/* Industries Hero */}

      <section className="industries-hero container">
        <p className="industries-tagline">
          WHO WE WORK WITH
        </p>

        <h1>
          Technology for
          <br />
          <span>Every Business.</span>
        </h1>

        <p className="industries-intro">
          Every industry has different challenges.
          We create digital solutions that support
          different business goals and requirements.
        </p>
      </section>

      {/* Industries Grid */}

      <section className="industries-list-section">
        <div className="container">

          <div className="industries-heading">
            <p>INDUSTRIES WE SERVE</p>
            <h2>Solutions Across Industries</h2>
            <span>
              Technology designed around your business needs.
            </span>
          </div>

          <div className="row g-4">
            {industries.map((industry) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={industry.number}
              >
                <div className="industry-card h-100">

                  <div className="industry-card-top">
                    <span>{industry.number}</span>
                    <small>{industry.category}</small>
                  </div>

                  <h3>{industry.title}</h3>

                  <p className="industry-description">
                    {industry.description}
                  </p>

                  <div className="industry-solutions">
                    <p>OUR SOLUTIONS</p>

                    {industry.solutions.map((solution) => (
                      <span key={solution}>
                        ✓ {solution}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="industry-enquiry-link"
                  >
                    Discuss Your Requirements →
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Industries CTA */}

      <section className="industries-cta">
        <div className="container">
          <p>YOUR INDUSTRY. OUR TECHNOLOGY.</p>

          <h2>
            Let's Find the Right Digital Solution for You.
          </h2>

          <Link to="/contact" className="btn btn-light btn-lg">
            Discuss Your Project →
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Industries;
