
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogs } from "../api/api";

function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchBlogs = async () => {
      try {
        const data = await getBlogs();

        if (isMounted) {
          setBlogs(
            Array.isArray(data?.results?.blogs)
              ? data.results.blogs
              : []
          );
        }
      } catch (err) {
        console.error("Blog Page API Error:", err);

        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBlogs();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="blog-page">

      {/* Blog Hero */}

      <section className="blog-hero container">
        <p className="blog-tagline">INSIGHTS & IDEAS</p>

        <h1>
          Ideas That Inspire.
          <br />
          <span>Knowledge That Moves.</span>
        </h1>

        <p className="blog-intro">
          Explore technology, web development and digital
          business insights to stay informed in a changing
          digital world.
        </p>
      </section>

      {/* Dynamic Blog Articles */}

      <section className="blog-list-section">
        <div className="container">

          <div className="blog-list-heading">
            <div>
              <p>EXPLORE OUR ARTICLES</p>
              <h2>Latest Insights</h2>
            </div>

            <span>{blogs.length} ARTICLES</span>
          </div>

          {loading && (
            <p className="text-center py-5">
              Loading blogs...
            </p>
          )}

          {!loading && error && (
            <p className="text-center py-5">
              Blogs are temporarily unavailable.
            </p>
          )}

          {!loading && !error && blogs.length === 0 && (
            <p className="text-center py-5">
              No published blogs available yet.
            </p>
          )}

          {!loading && !error && blogs.length > 0 && (
            <div className="row g-4">
              {blogs.map((blog) => (
                <div
                  className="col-12 col-md-6 col-lg-4"
                  key={blog.id}
                >
                  <article className="blog-card h-100">

                    <div className="blog-visual">
                      {blog.featured_image ? (
                        <img
                          src={blog.featured_image}
                          alt={blog.title}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="blog-image-placeholder">
                          <span>BLOG</span>
                        </div>
                      )}
                    </div>

                    <div className="blog-card-content">

                      <div className="blog-meta">
                        <span>{blog.author}</span>
                      </div>

                      <h3>{blog.title}</h3>

                      <p className="blog-description">
                        {blog.short_description}
                      </p>

                      <Link
                        to={`/blog/${encodeURIComponent(blog.slug)}`}
                        className="blog-read-link"
                      >
                        Read Article →
                      </Link>

                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Blog CTA */}

      <section className="blog-cta">
        <div className="container">
          <p>LET'S BUILD SOMETHING MEANINGFUL</p>

          <h2>
            Have a Digital Idea? Let's Make It Happen.
          </h2>

          <Link to="/contact" className="btn btn-light btn-lg">
            Start Your Project →
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Blog;
