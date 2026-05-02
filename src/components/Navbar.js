import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "active-link" : "";

  return (
    <nav className="navbar navbar-expand-lg custom-navbar shadow-sm">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand brand-text" to="/">
          Kombalae & Co.
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link ${isActive("/properties")}`} to="/properties">Properties</Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link ${isActive("/construction")}`} to="/construction">Construction</Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link ${isActive("/finance")}`} to="/finance">Finance</Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link ${isActive("/about")}`} to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link ${isActive("/contact")}`} to="/contact">Contact</Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;