
import { Link } from "react-router-dom";

function Blog() {
  const articles = [
    {
      number: "01",
      category: "WEB DEVELOPMENT",
      date: "BUSINESS INSIGHTS",
      title: "Why Every Business Needs a Professional Website",
      description:
        "Understand how a professional website builds brand credibility, improves customer trust and creates new business opportunities.",
      visual: "blog-visual-one",
      readTime: "5 MIN READ",
    },
    {
      number: "02",
      category: "TECHNOLOGY",
      date: "DIGITAL SOLUTIONS",
      title: "How Web Applications Help Businesses Grow",
      description:
        "Discover how custom web applications can simplify daily operations, improve productivity and support business growth.",
      visual: "blog-visual-two",
      readTime: "6 MIN READ",
    },
    {
      number: "03",
      category: "DIGITAL INNOVATION",
      date: "FUTURE TECHNOLOGY",
      title: "The Future of Digital Business",
      description:
        "Explore how modern technologies and digital transformation are changing the way businesses operate.",
      visual: "blog-visual-three",
      readTime: "4 MIN READ",
    },
    {
      number: "04",
      category: "E-COMMERCE",
      date: "ONLINE BUSINESS",
      title: "Building a Successful Online Store",
      description:
        "Learn about the important elements of creating a user-friendly and effective e-commerce experience.",
      visual: "blog-visual-four",
      readTime: "5 MIN READ",
    },
    {
      number: "05",
      category: "MOBILE DEVELOPMENT",
      date: "APP DEVELOPMENT",
      title: "Why Mobile Apps Matter for Modern Businesses",
      description:
        "Understand how mobile applications can improve customer engagement and make digital services accessible.",
      visual: "blog-visual-five",
      readTime: "4 MIN READ",
    },
    {
      number: "06",
      category: "BUSINESS GROWTH",
      date: "STARTUP INSIGHTS",
      title: "Choosing the Right Technology for Your Business",
      description:
        "Explore how selecting suitable digital tools can help businesses build efficient and scalable solutions.",
      visual: "blog-visual-six",
      readTime: "6 MIN READ",
    },
  ];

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

      {/* Blog Articles */}

      <section className="blog-list-section">
        <div className="container">

          <div className="blog-list-heading">
            <div>
              <p>EXPLORE OUR ARTICLES</p>
              <h2>Latest Insights</h2>
            </div>

            <span>06 ARTICLES</span>
          </div>

          <div className="row g-4">
            {articles.map((article) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={article.number}
              >
                <article className="blog-card h-100">

                  <div className={`blog-visual ${article.visual}`}>
                    <span>{article.number}</span>
                    <p>{article.date}</p>
                  </div>

                  <div className="blog-card-content">

                    <div className="blog-meta">
                      <span>{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3>{article.title}</h3>

                    <p className="blog-description">
                      {article.description}
                    </p>

                    <Link
                      to="/contact"
                      className="blog-read-link"
                    >
                      Discuss This Topic →
                    </Link>

                  </div>
                </article>
              </div>
            ))}
          </div>

          <p className="blog-note">
            New articles and technology insights will be
            published here.
          </p>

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
