import React from "react";
import { Link } from "react-router-dom";

const partners = [
  {
    logo: "media/images/zerodhaFundhouse.png",
    name: "Fund House",
    desc: "Simple and transparent index funds to help you save for your goals.",
  },
  {
    logo: "media/images/sensibullLogo.svg",
    name: "Sensibull",
    desc: "Options trading platform with strategy builder, open interest, and FII/DII data.",
  },
  {
    logo: "media/images/streakLogo.png",
    name: "Streak",
    desc: "Systematic trading platform to create and backtest strategies without coding.",
  },
  {
    logo: "media/images/smallcaseLogo.png",
    name: "smallcase",
    desc: "Thematic investing platform to invest in diversified baskets of stocks and ETFs.",
  },
  {
    logo: "media/images/goldenpiLogo.png",
    name: "GoldenPi",
    desc: "Fixed-income investment platform for corporate bonds and NCDs.",
  },
  {
    logo: "media/images/dittoLogo.png",
    name: "Ditto",
    desc: "Personalized advice on life and health insurance with zero spam.",
  },
];

function Universe() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="tl-section-eyebrow">Ecosystem</span>
        <h2 className="fw-bold mb-2">The TradeLite Universe</h2>
        <p className="text-muted">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row g-4 mb-5">
        {partners.map((partner) => (
          <div className="col-12 col-sm-6 col-lg-4" key={partner.name}>
            <div className="tl-card tl-card-hover p-4 h-100 text-center d-flex flex-column align-items-center justify-content-center">
              <img
                src={partner.logo}
                alt={partner.name}
                className="mb-3"
                style={{ maxHeight: "46px", maxWidth: "170px", objectFit: "contain" }}
              />
              <p className="text-muted small mb-0">{partner.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/signup" className="btn tl-btn-primary px-4 py-2 fs-5">
          Sign up now
        </Link>
      </div>
    </section>
  );
}

export default Universe;
