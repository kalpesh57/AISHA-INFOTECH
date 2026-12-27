
import { Link } from "react-router-dom";

function Home() {
  const services = [
    {
      number: "01",
      title: "Website Development",
      description:
        "Modern, responsive and professional websites for your business.",
    },
    {
      number: "02",
      title: "Web Application",
      description:
        "Powerful web applications designed around your business needs.",
    },
    {
      number: "03",
      title: "Mobile App Development",
      description:
        "Mobile experiences for Android and iOS platforms.",
    },
    {
      number: "04",
      title: "Custom Software",
      description:
        "Smart software solutions to simplify business operations.",
    },
  ];

  return (
    <main className="home-page">
      <section className="hero-section container">
        <div className="hero-content">
          <span className="hero-tagline">
            <span className="hero-dot"></span>
            WELCOME TO AISHA INFOTECH
          </span>

          <h1>
            Transforming Ideas
            <br />
            Into <span>Digital Reality.</span>
          </h1>

          <p className="hero-description">
            We design and develop modern websites, powerful
            web applications and innovative digital solutions
            that help businesses grow.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="btn btn-dark btn-lg">
              Start Your Project →
            </Link>

            <Link to="/portfolio" className="hero-secondary-link">
              Explore Our Work
            </Link>
          </div>
        </div>

        <div className="hero-side-text">
          <span>IDEAS.</span>
          <span>DESIGN.</span>
          <span>DEVELOPMENT.</span>
        </div>
      </section>

      <section className="services-preview container">
        <div className="section-heading">
          <p>WHAT WE DO</p>
          <h2>Our Digital Services</h2>
          <span>
            Technology and creativity to move your business forward.
          </span>
        </div>

        <div className="row g-4">
          {services.map((service) => (
            <div
              className="col-12 col-sm-6 col-lg-3"
              key={service.number}
            >
              <div className="service-card h-100">
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <Link to="/services" className="service-link">
                  Explore Service →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose AISHA INFOTECH */}

      <section className="why-choose-section">
        <div className="container">
          <div className="row align-items-center g-4">

            <div className="col-12 col-lg-6">
              <p className="why-tagline">
                WHY AISHA INFOTECH
              </p>

              <h2>
                Technology That
                <span> Moves Your Business Forward.</span>
              </h2>

              <p className="why-description">
                We combine creative thinking, modern technology
                and practical solutions to build digital products
                that support your business goals.
              </p>
            </div>

            <div className="col-12 col-lg-6">
              <div className="why-points">

                <div>
                  <span>01</span>
                  <h3>Business Focused</h3>
                  <p>
                    Solutions designed around your business needs.
                  </p>
                </div>

                <div>
                  <span>02</span>
                  <h3>Modern Technology</h3>
                  <p>
                    Clean, scalable and responsive digital products.
                  </p>
                </div>

                <div>
                  <span>03</span>
                  <h3>Reliable Support</h3>
                  <p>
                    Support throughout your digital journey.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
      {/* Featured Projects */}

      <section className="featured-projects container">
        <div className="featured-heading">
          <div>
            <p>OUR WORK</p>
            <h2>Featured Projects</h2>
            <span>
              A glimpse of digital solutions we can create.
            </span>
          </div>

          <Link to="/portfolio" className="view-projects-link">
            View All Projects →
          </Link>
        </div>

        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="project-card">
              <div className="project-visual project-visual-one">
                <span>01 / WEB DESIGN</span>
                <h3>Business Website</h3>
              </div>

              <div className="project-info">
                <p>Website Development</p>
                <h3>Professional Business Website</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="project-card">
              <div className="project-visual project-visual-two">
                <span>02 / E-COMMERCE</span>
                <h3>Online Store</h3>
              </div>

              <div className="project-info">
                <p>E-Commerce Development</p>
                <h3>Modern Shopping Platform</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="project-card">
              <div className="project-visual project-visual-three">
                <span>03 / WEB APP</span>
                <h3>Business Dashboard</h3>
              </div>

              <div className="project-info">
                <p>Web Application</p>
                <h3>Custom Management System</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Final Call To Action */}

      <section className="home-cta-section">
        <div className="container">
          <div className="home-cta-content">
            <p>HAVE A PROJECT IN MIND?</p>

            <h2>
              Let's Build Something
              <span> Great Together.</span>
            </h2>

            <p className="home-cta-description">
              Have an idea for your business? Let's turn it
              into a powerful digital experience.
            </p>

            <Link to="/contact" className="btn btn-light btn-lg">
              Let's Talk About Your Project →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
