import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="tl-footer pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4 pb-4">
          <div className="col-12 col-md-4 col-lg-3">
            <Link to="/" className="d-inline-block mb-3">
              <img
                src="media/images/logo.svg"
                alt="TradeLite"
                style={{ height: "22px", width: "auto" }}
              />
            </Link>
            <p className="text-muted small mb-3">
              &copy; 2010 - {new Date().getFullYear()}, TradeLite Broking Ltd.
              <br />
              All rights reserved.
            </p>
            <div className="d-flex gap-3 text-muted">
              <a href="#top" aria-label="Twitter" className="text-muted fs-5">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="#top" aria-label="Facebook" className="text-muted fs-5">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#top" aria-label="Instagram" className="text-muted fs-5">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#top" aria-label="LinkedIn" className="text-muted fs-5">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-3 tl-footer-links">
            <h6 className="fw-semibold mb-3">Company</h6>
            <div className="d-flex flex-column">
              <Link to="/about">About</Link>
              <Link to="/product">Products</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/signup">Referral programme</Link>
              <Link to="/about">Careers</Link>
              <Link to="/product">TradeLite.tech</Link>
              <Link to="/about">Press &amp; media</Link>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-3 tl-footer-links">
            <h6 className="fw-semibold mb-3">Support</h6>
            <div className="d-flex flex-column">
              <Link to="/support">Contact us</Link>
              <Link to="/support">Support portal</Link>
              <Link to="/support">Z-Connect blog</Link>
              <Link to="/pricing">List of charges</Link>
              <Link to="/support">Downloads &amp; resources</Link>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-3 tl-footer-links">
            <h6 className="fw-semibold mb-3">Account</h6>
            <div className="d-flex flex-column">
              <Link to="/signup">Open an account</Link>
              <Link to="/login">Fund transfer</Link>
              <Link to="/login">Client console</Link>
            </div>
          </div>
        </div>

        <div
          className="pt-4 border-top text-muted"
          style={{ fontSize: "12px", lineHeight: "1.7" }}
        >
          <p>
            TradeLite Broking Ltd.: Member of NSE &amp; BSE – SEBI Registration
            no.: INZ000031633 CDSL: Depository services through TradeLite
            Securities Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015
            Commodity Trading through TradeLite Commodities Pvt. Ltd. MCX: 46025
            – SEBI Registration no.: INZ000038238.
          </p>
          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name, PAN,
            Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
            Speedy redressal of the grievances.
          </p>
          <p className="mb-0">
            Investments in securities market are subject to market risks; read all
            the related documents carefully before investing. Prevent
            unauthorised transactions in your account — update your mobile
            numbers/email IDs with your stock brokers.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
