import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../../api";

function RightSection({
  iconClass = "fa-solid fa-chart-pie",
  badgeText = "TradeLite Analytics",
  productName,
  productDesription,
  learnMore,
}) {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5 flex-column-reverse flex-lg-row">
        <div className="col-12 col-lg-6">
          <h2 className="fw-bold mb-3">{productName}</h2>
          <p className="text-muted lh-lg mb-4">{productDesription}</p>
          {learnMore === "/login" || learnMore === "/signup" ? (
            <a href={`${DASHBOARD_URL}${learnMore}`} className="tl-link-arrow">
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </a>
          ) : (
            <Link to={learnMore || "/pricing"} className="tl-link-arrow">
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </Link>
          )}
        </div>
        <div className="col-12 col-lg-6 text-center">
          <div
            className="tl-card p-5 mx-auto"
            style={{
              maxWidth: "380px",
              background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)",
            }}
          >
            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-4"
              style={{
                width: "72px",
                height: "72px",
                backgroundColor: "#1E3A8A",
                color: "#ffffff",
                fontSize: "1.85rem",
              }}
            >
              <i className={iconClass} aria-hidden="true"></i>
            </div>
            <span className="tl-section-eyebrow mb-2">{badgeText}</span>
            <h4 className="fw-bold mb-0">{productName}</h4>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RightSection;
