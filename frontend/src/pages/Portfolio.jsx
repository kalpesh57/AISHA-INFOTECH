
import { Link } from "react-router-dom";

function Portfolio() {
  const projects = [
    {
      number: "01",
      title: "Business Website",
      category: "WEB DEVELOPMENT",
      description:
        "A professional and responsive website concept designed to create a strong online business presence.",
      type: "Website Design",
      visual: "portfolio-visual-one",
    },
    {
      number: "02",
      title: "E-Commerce Platform",
      category: "E-COMMERCE",
      description:
        "An online shopping platform concept featuring product displays and a customer-friendly shopping experience.",
      type: "E-Commerce",
      visual: "portfolio-visual-two",
    },
    {
      number: "03",
      title: "Business Dashboard",
      category: "WEB APPLICATION",
      description:
        "A custom dashboard concept to organize business information and simplify daily operations.",
      type: "Web Application",
      visual: "portfolio-visual-three",
    },
    {
      number: "04",
      title: "Mobile Application",
      category: "MOBILE DEVELOPMENT",
      description:
        "A mobile application concept focused on convenient access to digital services.",
      type: "Mobile App",
      visual: "portfolio-visual-four",
    },
    {
      number: "05",
      title: "Management System",
      category: "CUSTOM SOFTWARE",
      description:
        "A software solution concept designed to organize business activities and workflows.",
      type: "Custom Software",
      visual: "portfolio-visual-five",
    },
    {
      number: "06",
      title: "Website Support",
      category: "MAINTENANCE",
      description:
        "A website maintenance concept focused on updates, performance and reliable support.",
      type: "Website Maintenance",
      visual: "portfolio-visual-six",
    },
  ];

  return (
    <main className="portfolio-page">

      {/* Portfolio Hero */}

      <section className="portfolio-hero container">
        <p className="portfolio-tagline">
          OUR RECENT WORK
        </p>

        <h1>
          Ideas Into
          <br />
          <span>Digital Experiences.</span>
        </h1>

        <p className="portfolio-intro">
          Explore our project concepts and the digital
          solutions we can create for businesses.
        </p>
      </section>

      {/* Portfolio Projects */}

      <section className="portfolio-list-section">
        <div className="container">

          <div className="portfolio-list-heading">
            <div>
              <p>OUR SHOWCASE</p>
              <h2>Selected Projects</h2>
            </div>
            <span>06 PROJECT CONCEPTS</span>
          </div>

          <div className="row g-4">
            {projects.map((project) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={project.number}
              >
                <article className="portfolio-card h-100">

                  <div className={`portfolio-visual ${project.visual}`}>
                    <span>{project.number} / {project.category}</span>
                    <h3>{project.type}</h3>
                  </div>

                  <div className="portfolio-card-content">
                    <p className="portfolio-category">
                      {project.category}
                    </p>

                    <h3>{project.title}</h3>

                    <p className="portfolio-description">
                      {project.description}
                    </p>

                    <Link
                      to="/contact"
                      className="portfolio-enquiry-link"
                    >
                      Discuss Similar Project →
                    </Link>
                  </div>

                </article>
              </div>
            ))}
          </div>

          <p className="portfolio-disclaimer">
            Note: These are illustrative project concepts,
            not completed client projects.
          </p>

        </div>
      </section>

      {/* Portfolio CTA */}

      <section className="portfolio-cta">
        <div className="container">
          <p>YOUR IDEA COULD BE NEXT</p>

          <h2>Let's Create Your Next Digital Project.</h2>

          <Link to="/contact" className="btn btn-light btn-lg">
            Start Your Project →
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Portfolio;
