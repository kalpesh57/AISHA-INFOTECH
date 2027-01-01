
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getFeaturedTestimonials,
  getFeaturedProjects,
} from "../api/api";

function Home() {
  const [testimonials, setTestimonials] = useState([]);
  const [projects, setProjects] = useState([]);

  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [loadingProjects, setLoadingProjects] = useState(true);

  const [testimonialError, setTestimonialError] = useState(false);
  const [projectError, setProjectError] = useState(false);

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

  // Fetch Featured Testimonials
  useEffect(() => {
    let isMounted = true;

    const fetchTestimonials = async () => {
      try {
        const data = await getFeaturedTestimonials();

        if (isMounted) {
          setTestimonials(
            Array.isArray(data?.testimonials)
              ? data.testimonials
              : []
          );
        }
      } catch (error) {
        console.error("Testimonials API Error:", error);

        if (isMounted) {
          setTestimonialError(true);
        }
      } finally {
        if (isMounted) {
          setLoadingTestimonials(false);
        }
      }
    };

    fetchTestimonials();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch Featured Projects
  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        const data = await getFeaturedProjects();

        if (isMounted) {
          setProjects(
            Array.isArray(data?.projects)
              ? data.projects
              : []
          );
        }
      } catch (error) {
        console.error("Featured Projects API Error:", error);

        if (isMounted) {
          setProjectError(true);
        }
      } finally {
        if (isMounted) {
          setLoadingProjects(false);
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="home-page">

      {/* Hero Section */}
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

        {/* Decorative Dashboard Visual */}
    
      </section>

      {/* Services Section */}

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

      {/* Dynamic Featured Projects */}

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

        {loadingProjects && (
          <p className="text-center py-4">
            Loading projects...
          </p>
        )}

        {!loadingProjects && projectError && (
          <p className="text-center py-4">
            Projects are temporarily unavailable.
          </p>
        )}

        {!loadingProjects &&
          !projectError &&
          projects.length === 0 && (
            <p className="text-center py-4">
              No featured projects available yet.
            </p>
          )}

        {!loadingProjects &&
          !projectError &&
          projects.length > 0 && (
            <div className="row g-4">

              {projects.map((project) => (
                <div
                  className="col-12 col-md-6 col-lg-4"
                  key={project.id}
                >
                  <article className="project-card h-100">

                    <div className="project-visual">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="project-image-placeholder">
                          <span>
                            {project.category_label || "PROJECT"}
                          </span>
                          <h3>{project.title}</h3>
                        </div>
                      )}
                    </div>

                    <div className="project-info">
                      <p>
                        {project.category_label || project.category}
                      </p>

                      <h3>{project.title}</h3>

                      <p className="project-description">
                        {project.short_description}
                      </p>

                      <Link
                        to="/portfolio"
                        className="service-link"
                      >
                        Explore Project →
                      </Link>
                    </div>

                  </article>
                </div>
              ))}

            </div>
          )}
      </section>

      {/* Dynamic Client Testimonials */}

      <section className="testimonials-section">
        <div className="container">

          <div className="section-heading">
            <p>CLIENT FEEDBACK</p>
            <h2>What Our Clients Say</h2>
            <span>
              Experiences and feedback from our valued clients.
            </span>
          </div>

          {loadingTestimonials && (
            <p className="text-center">
              Loading testimonials...
            </p>
          )}

          {!loadingTestimonials && testimonialError && (
            <p className="text-center">
              Testimonials are temporarily unavailable.
            </p>
          )}

          {!loadingTestimonials &&
            !testimonialError &&
            testimonials.length === 0 && (
              <p className="text-center">
                No testimonials available yet.
              </p>
            )}

          {!loadingTestimonials &&
            !testimonialError &&
            testimonials.length > 0 && (
              <div className="row g-4">

                {testimonials.map((testimonial) => {
                  const rating = Math.min(
                    5,
                    Math.max(0, Number(testimonial.rating) || 0)
                  );

                  return (
                    <div
                      className="col-12 col-md-6 col-lg-4"
                      key={testimonial.id}
                    >
                      <article className="testimonial-card h-100">

                        <div
                          className="testimonial-rating"
                          aria-label={`Rating: ${rating} out of 5`}
                        >
                          {"★".repeat(rating)}
                          {"☆".repeat(5 - rating)}
                        </div>

                        <p className="testimonial-feedback">
                          “{testimonial.feedback}”
                        </p>

                        <div className="testimonial-client">

                          <div className="testimonial-avatar">
                            {testimonial.client_name
                              ?.trim()
                              .charAt(0)
                              .toUpperCase() || "C"}
                          </div>

                          <div>
                            <h3>{testimonial.client_name}</h3>

                            {testimonial.designation && (
                              <p>{testimonial.designation}</p>
                            )}

                            {testimonial.company && (
                              <span>{testimonial.company}</span>
                            )}
                          </div>

                        </div>

                      </article>
                    </div>
                  );
                })}

              </div>
            )}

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
