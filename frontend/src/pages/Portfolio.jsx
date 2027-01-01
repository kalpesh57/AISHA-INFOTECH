
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/api";

function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        const data = await getProjects();

        // Supports both paginated and non-paginated API responses.
        const projectList = Array.isArray(data?.projects)
          ? data.projects
          : Array.isArray(data?.results)
            ? data.results
            : [];

        if (isMounted) {
          setProjects(projectList);
        }
      } catch (err) {
        console.error("Portfolio Projects Error:", err);

        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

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
          Explore our projects and digital solutions
          created to help businesses grow.
        </p>
      </section>

      {/* Dynamic Portfolio Projects */}

      <section className="portfolio-list-section">
        <div className="container">

          <div className="portfolio-list-heading">
            <div>
              <p>OUR SHOWCASE</p>
              <h2>Selected Projects</h2>
            </div>

            <span>
              {projects.length.toString().padStart(2, "0")} PROJECTS
            </span>
          </div>

          {loading && (
            <p className="text-center py-5">
              Loading projects...
            </p>
          )}

          {!loading && error && (
            <p className="text-center py-5">
              Projects are temporarily unavailable.
              Please try again later.
            </p>
          )}

          {!loading && !error && projects.length === 0 && (
            <p className="text-center py-5">
              No projects available yet.
            </p>
          )}

          {!loading && !error && projects.length > 0 && (
            <div className="row g-4">

              {projects.map((project, index) => (
                <div
                  className="col-12 col-md-6 col-lg-4"
                  key={project.id}
                >
                  <article className="portfolio-card h-100">

                    <div className="portfolio-visual">

                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="portfolio-image-placeholder">
                          <span>
                            {String(index + 1).padStart(2, "0")} /{" "}
                            {project.category_label || "PROJECT"}
                          </span>

                          <h3>{project.title}</h3>
                        </div>
                      )}

                    </div>

                    <div className="portfolio-card-content">

                      <p className="portfolio-category">
                        {project.category_label || project.category}
                      </p>

                      <h3>{project.title}</h3>

                      <p className="portfolio-description">
                        {project.short_description}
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
          )}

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
