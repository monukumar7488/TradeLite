import React from "react";
import { Link, NavLink } from "react-router-dom";
import TradeLiteLogo from "../components/TradeLiteLogo";
import { DASHBOARD_URL } from "../api";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg tl-navbar py-2">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <TradeLiteLogo size={26} />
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
              <a className="nav-link tl-nav-link" href={`${DASHBOARD_URL}/login`}>
                Login
              </a>
            </li>
            <li className="nav-item ms-lg-1 mt-2 mt-lg-0">
              <a
                className="btn tl-btn-primary btn-sm px-3 py-2"
                href={`${DASHBOARD_URL}/signup`}
              >
                Open Account
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
