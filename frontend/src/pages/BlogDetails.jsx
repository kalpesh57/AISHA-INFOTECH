
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBlogDetails } from "../api/api";

function BlogDetails() {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchBlog = async () => {
      try {
        const data = await getBlogDetails(slug);

        if (isMounted) {
          setBlog(data?.success ? data.blog : null);
        }
      } catch (err) {
        console.error("Blog Details Error:", err);

        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBlog();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="container py-5 text-center">
        Loading blog...
      </main>
    );
  }

  if (error || !blog) {
    return (
      <main className="container py-5 text-center">
        <h2>Blog not found</h2>
        <Link to="/blog" className="btn btn-dark mt-3">
          Back to Blogs
        </Link>
      </main>
    );
  }

  return (
    <main className="blog-detail-page container">

      <div className="blog-detail-back">
        <Link to="/blog">← Back to Blogs</Link>
      </div>

      <article className="blog-detail-content">

        <h1>{blog.title}</h1>

        <div className="blog-detail-meta">
          {blog.author && <span>{blog.author}</span>}

          {blog.published_at && (
            <span>
              {new Date(blog.published_at).toLocaleDateString()}
            </span>
          )}
        </div>

        {blog.featured_image && (
          <img
            src={blog.featured_image}
            alt={blog.title}
            className="blog-detail-image"
          />
        )}

        <p className="blog-detail-intro">
          {blog.short_description}
        </p>

        <div className="blog-detail-body">
          {blog.content}
        </div>

      </article>

    </main>
  );
}

export default BlogDetails;
