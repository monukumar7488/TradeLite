import React from "react";

function Awards() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6 text-center">
          <img
            src="media/images/largestBroker.svg"
            alt="Largest stock broker awards"
            className="img-fluid"
            style={{ maxWidth: "440px" }}
          />
        </div>
        <div className="col-12 col-lg-6">
          <span className="tl-section-eyebrow">Trusted Scale</span>
          <h2 className="fw-bold mb-3">Largest stock broker in India</h2>
          <p className="text-muted mb-4">
            1.5+ crore TradeLite clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>
          <div className="row g-2 mb-4">
            <div className="col-6">
              <ul className="list-unstyled d-flex flex-column gap-2 text-secondary">
                <li>
                  <i className="fa-solid fa-check text-primary me-2"></i>
                  Futures and Options
                </li>
                <li>
                  <i className="fa-solid fa-check text-primary me-2"></i>
                  Commodity derivatives
                </li>
                <li>
                  <i className="fa-solid fa-check text-primary me-2"></i>
                  Currency derivatives
                </li>
              </ul>
            </div>
            <div className="col-6">
              <ul className="list-unstyled d-flex flex-column gap-2 text-secondary">
                <li>
                  <i className="fa-solid fa-check text-primary me-2"></i>
                  Stocks &amp; IPOs
                </li>
                <li>
                  <i className="fa-solid fa-check text-primary me-2"></i>
                  Direct mutual funds
                </li>
                <li>
                  <i className="fa-solid fa-check text-primary me-2"></i>
                  Bonds and Govt. Securities
                </li>
              </ul>
            </div>
          </div>
          <img
            src="media/images/pressLogos.png"
            alt="Press mentions"
            className="img-fluid opacity-75"
            style={{ maxWidth: "90%" }}
          />
        </div>
      </div>
    </section>
  );
}

export default Awards;
