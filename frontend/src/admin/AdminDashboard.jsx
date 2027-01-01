import { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="admin-layout">

      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="admin-sidebar-brand">
          <h3>AISHA INFOTECH</h3>
          <span>Admin Panel</span>
        </div>

        <nav className="admin-sidebar-nav">
          <a href="#dashboard" onClick={closeSidebar}>Dashboard</a>
          <a href="#services" onClick={closeSidebar}>Services</a>
          <a href="#projects" onClick={closeSidebar}>Projects</a>
          <a href="#testimonials" onClick={closeSidebar}>Testimonials</a>
          <a href="#blogs" onClick={closeSidebar}>Blogs</a>
          <a href="#enquiries" onClick={closeSidebar}>Contact Enquiries</a>
        </nav>
      </aside>

      <main className="admin-main">

        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle admin menu"
              aria-expanded={sidebarOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <h2>Dashboard</h2>
          </div>

          <span>Administration</span>
        </header>

        <section id="dashboard" className="admin-content">
          <h1>Welcome to AISHA INFOTECH</h1>
          <p>Administration Dashboard</p>

          <div className="row g-4 mt-3">

            <div className="col-12 col-md-6 col-xl-4" id="services">
              <div className="admin-dashboard-card">
                <h3>Services</h3>
                <p>Manage Services</p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-xl-4" id="projects">
              <div className="admin-dashboard-card">
                <h3>Projects</h3>
                <p>Manage Projects</p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-xl-4" id="testimonials">
              <div className="admin-dashboard-card">
                <h3>Testimonials</h3>
                <p>Manage Testimonials</p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-xl-4" id="blogs">
              <div className="admin-dashboard-card">
                <h3>Blogs</h3>
                <p>Manage Blogs</p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-xl-4" id="enquiries">
              <div className="admin-dashboard-card">
                <h3>Contact Enquiries</h3>
                <p>Manage Customer Enquiries</p>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;