import { NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/aisha-logo.webp.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2">
      <div className="container">
        <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
          <img
            src={logo}
            alt="AISHA INFOTECH"
            className="navbar-logo"
          />
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`navbar-collapse ${
            menuOpen ? "d-block" : "d-none"
          } d-lg-block`}
        >
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link" to="/" onClick={closeMenu}>Home</NavLink>
            <NavLink className="nav-link" to="/about" onClick={closeMenu}>About</NavLink>
            <NavLink className="nav-link" to="/services" onClick={closeMenu}>Services</NavLink>
            <NavLink className="nav-link" to="/portfolio" onClick={closeMenu}>Portfolio</NavLink>
            <NavLink className="nav-link" to="/industries" onClick={closeMenu}>Industries</NavLink>
            <NavLink className="nav-link" to="/blog" onClick={closeMenu}>Blog</NavLink>
            <NavLink className="nav-link" to="/contact" onClick={closeMenu}>Contact</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;