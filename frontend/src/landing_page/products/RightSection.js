import React from "react";
import { Link } from "react-router-dom";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5 flex-column-reverse flex-lg-row">
        <div className="col-12 col-lg-6">
          <h2 className="fw-bold mb-3">{productName}</h2>
          <p className="text-muted lh-lg mb-4">{productDesription}</p>
          <Link to={learnMore || "/signup"} className="tl-link-arrow">
            Learn More <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
        <div className="col-12 col-lg-6 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid rounded-4"
            style={{ maxHeight: "380px" }}
          />
        </div>
      </div>
    </section>
  );
}

export default RightSection;
