import React from "react";
import { Link } from "react-router-dom";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
}) {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid rounded-4"
            style={{ maxHeight: "380px" }}
          />
        </div>
        <div className="col-12 col-lg-6">
          <h2 className="fw-bold mb-3">{productName}</h2>
          <p className="text-muted lh-lg mb-4">{productDesription}</p>
          <div className="d-flex gap-4 flex-wrap mb-4">
            <Link to={tryDemo || "/login"} className="tl-link-arrow">
              Try Demo <i className="fa-solid fa-arrow-right"></i>
            </Link>
            <Link to={learnMore || "/pricing"} className="tl-link-arrow">
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
          <div className="d-flex gap-3 flex-wrap align-items-center">
            <Link to="/signup">
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Get it on Google Play"
                style={{ height: "42px" }}
              />
            </Link>
            <Link to="/signup">
              <img
                src="media/images/appstoreBadge.svg"
                alt="Download on App Store"
                style={{ height: "42px" }}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeftSection;
