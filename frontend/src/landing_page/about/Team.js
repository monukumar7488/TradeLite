import React from "react";
import { Link } from "react-router-dom";

function Team() {
  return (
    <section className="container py-5 border-top">
      <div className="text-center mb-5">
        <span className="tl-section-eyebrow">Leadership</span>
        <h2 className="fw-bold">People</h2>
      </div>

      <div
        className="row align-items-center g-5 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.05rem" }}
      >
        <div className="col-12 col-md-5 text-center">
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath, Founder & CEO"
            className="rounded-circle shadow-sm mb-3"
            style={{ width: "220px", height: "220px", objectFit: "cover" }}
          />
          <h4 className="fw-bold text-dark mb-1">Nithin Kamath</h4>
          <p className="text-muted small mb-0">Founder &amp; CEO</p>
        </div>
        <div className="col-12 col-md-7">
          <p>
            Nithin bootstrapped and founded the firm in 2010 to overcome the
            hurdles he faced during his decade-long stint as a trader. Today,
            the platform has transformed the landscape of the Indian broking
            industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p className="mb-0">
            Connect on{" "}
            <Link to="/" className="text-decoration-none">
              Homepage
            </Link>{" "}
            /{" "}
            <Link to="/support" className="text-decoration-none">
              TradingQ&amp;A
            </Link>{" "}
            /{" "}
            <Link to="/about" className="text-decoration-none">
              Leadership
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Team;
