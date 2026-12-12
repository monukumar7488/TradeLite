import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container py-5 my-5 text-center">
      <div className="mx-auto" style={{ maxWidth: "480px" }}>
        <span className="tl-section-eyebrow">Error 404</span>
        <h1 className="display-5 fw-bold mb-3">Page not found</h1>
        <p className="text-muted mb-4">
          Sorry, the page you are looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <Link to="/" className="btn tl-btn-primary">
          Back to home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
