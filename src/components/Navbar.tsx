
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">

      {/* Brand */}
      <Link to="/" className="brand" onClick={closeMenu}>
        ✦ NexaFlow
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <NavLink to="/" end onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/insights" onClick={closeMenu}>
          Insights
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About
        </NavLink>

        <NavLink to="/contact" onClick={closeMenu}>
          Contact
        </NavLink>

      </div>

      {/* Desktop CTA */}
      <NavLink
        to="/contact"
        className="nav-cta"
        onClick={closeMenu}
      >
        Get Started
      </NavLink>

    </nav>
  );
}

export default Navbar;


