import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center py-4">
        <div className="col-12 col-lg-9 text-center">
          <span className="tl-section-eyebrow">Our Story</span>
          <h1 className="display-6 fw-bold lh-base">
            We pioneered the discount broking model in India.
            <br className="d-none d-md-block" />
            Now, we are breaking ground with our technology.
          </h1>
        </div>
      </div>

      <div
        className="row g-4 py-5 mt-3 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.05rem" }}
      >
        <div className="col-12 col-md-6 px-md-4">
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology.
          </p>
          <p>
            Today, our disruptive pricing models and in-house technology have
            made us one of the largest retail broking platforms in India.
          </p>
          <p className="mb-0">
            Over 1.5+ crore clients place millions of orders every day through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </p>
        </div>
        <div className="col-12 col-md-6 px-md-4">
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>
          <p>
            <Link to="/product" className="text-decoration-none fw-semibold">
              Rainmatter
            </Link>
            , our fintech fund and incubator, has invested in several fintech
            startups with the goal of growing the Indian capital markets.
          </p>
          <p className="mb-0">
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our blog or explore our product suite.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
