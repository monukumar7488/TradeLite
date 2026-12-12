import React from "react";
import { Link } from "react-router-dom";

const pillars = [
  {
    title: "Customer-first always",
    desc: "That's why 1.5+ crore customers trust TradeLite with ₹4.5+ lakh crores worth of equity investments.",
  },
  {
    title: "No spam or gimmicks",
    desc: 'No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace.',
  },
  {
    title: "The TradeLite universe",
    desc: "Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services.",
  },
  {
    title: "Do better with money",
    desc: "With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, we actively help you invest smarter.",
  },
];

function Stats() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6">
          <span className="tl-section-eyebrow">Why TradeLite</span>
          <h2 className="fw-bold mb-4">Trust with confidence</h2>
          <div className="d-flex flex-column gap-4">
            {pillars.map((item) => (
              <div key={item.title}>
                <h5 className="fw-semibold mb-1">{item.title}</h5>
                <p className="text-muted mb-0">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center">
          <img
            src="media/images/ecosystem.png"
            alt="TradeLite ecosystem"
            className="img-fluid mb-4"
            style={{ maxWidth: "92%" }}
          />
          <div className="d-flex justify-content-center gap-4 flex-wrap">
            <Link to="/product" className="tl-link-arrow">
              Explore our products{" "}
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
            <Link to="/login" className="tl-link-arrow">
              Try Kite terminal{" "}
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
