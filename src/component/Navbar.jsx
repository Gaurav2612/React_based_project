import React from "react";
import { Link } from 'react-router'
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-dark  shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-light" to="/">
          MyLogo
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link active text-light" aria-current="page" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light" to="/About">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light" to="/Service">
                Service
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light" to="/Contact">
                Contact
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;