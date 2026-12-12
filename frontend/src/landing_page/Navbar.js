import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg tl-navbar py-2">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img
            src="media/images/logo.svg"
            style={{ height: "22px", width: "auto" }}
            alt="TradeLite Logo"
          />
        </Link>
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1 gap-lg-2 my-3 my-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link tl-nav-link" to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link tl-nav-link" to="/product">
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link tl-nav-link" to="/pricing">
                Pricing
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link tl-nav-link" to="/support">
                Support
              </NavLink>
            </li>
            <li className="nav-item ms-lg-2">
              <NavLink className="nav-link tl-nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-lg-1 mt-2 mt-lg-0">
              <Link className="btn tl-btn-primary btn-sm px-3 py-2" to="/signup">
                Open Account
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
