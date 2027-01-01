
const API_BASE_URL = "http://127.0.0.1:9000/api";

// Get All Testimonials
export const getTestimonials = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/testimonials/`);

    if (!response.ok) {
      throw new Error("Failed to fetch testimonials");
    }

    return await response.json();
  } catch (error) {
    console.error("Testimonials API Error:", error);
    throw error;
  }
};

// Get Featured Testimonials
export const getFeaturedTestimonials = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/testimonials/featured/`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch featured testimonials");
    }

    return await response.json();
  } catch (error) {
    console.error("Featured Testimonials API Error:", error);
    throw error;
  }
};

// Get Featured Projects
export const getFeaturedProjects = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/projects/featured/`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch featured projects");
    }

    return await response.json();
  } catch (error) {
    console.error("Featured Projects API Error:", error);
    throw error;
  }
};

// Get All Projects
export const getProjects = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/projects/`);

    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }

    return await response.json();
  } catch (error) {
    console.error("Projects API Error:", error);
    throw error;
  }
};


// Get All Published Blogs
export const getBlogs = async (page = 1) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/blogs/?page=${page}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch blogs");
    }

    return await response.json();
  } catch (error) {
    console.error("Blogs API Error:", error);
    throw error;
  }
};

// Get Featured Blogs
export const getFeaturedBlogs = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/blogs/featured/`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch featured blogs");
    }

    return await response.json();
  } catch (error) {
    console.error("Featured Blogs API Error:", error);
    throw error;
  }
};

// Get Blog Details
export const getBlogDetails = async (slug) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/blogs/${encodeURIComponent(slug)}/`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch blog details");
    }

    return await response.json();
  } catch (error) {
    console.error("Blog Details API Error:", error);
    throw error;
  }
};
