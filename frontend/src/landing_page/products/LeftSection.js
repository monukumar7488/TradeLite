import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../../api";

function ActionLink({ to, children }) {
  if (to === "/login" || to === "/signup") {
    return (
      <a href={`${DASHBOARD_URL}${to}`} className="tl-link-arrow">
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className="tl-link-arrow">
      {children}
    </Link>
  );
}

function LeftSection({
  iconClass = "fa-solid fa-chart-line",
  badgeText = "TradeLite Module",
  productName,
  productDesription,
  tryDemo,
  learnMore,
}) {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6 text-center">
          <div
            className="tl-card p-5 mx-auto"
            style={{
              maxWidth: "380px",
              background: "linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)",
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
        <div className="col-12 col-lg-6">
          <h2 className="fw-bold mb-3">{productName}</h2>
          <p className="text-muted lh-lg mb-4">{productDesription}</p>
          <div className="d-flex gap-4 flex-wrap">
            <ActionLink to={tryDemo || "/login"}>
              Try Demo <i className="fa-solid fa-arrow-right"></i>
            </ActionLink>
            <ActionLink to={learnMore || "/pricing"}>
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeftSection;
