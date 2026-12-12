import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container border-bottom py-5 mb-4">
      <div className="text-center py-3">
        <span className="tl-section-eyebrow">Platform Suite</span>
        <h1 className="display-5 fw-bold mb-3">Technology</h1>
        <p className="lead text-muted mb-3">
          Sleek, modern, and intuitive trading platforms built for speed
        </p>
        <Link to="/pricing" className="tl-link-arrow">
          Check out our pricing &amp; offerings{" "}
          <i className="fa-solid fa-arrow-right"></i>
        </Link>
      </div>
    </section>
  );
}

export default Hero;
