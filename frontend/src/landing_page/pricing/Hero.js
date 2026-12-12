import React from "react";

const pricingCards = [
  {
    img: "media/images/pricingEquity.svg",
    title: "Free equity delivery",
    desc: "All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.",
  },
  {
    img: "media/images/intradayTrades.svg",
    title: "Intraday and F&O trades",
    desc: "Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity.",
  },
  {
    img: "media/images/pricingMF.svg",
    title: "Free direct MF",
    desc: "All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.",
  },
];

function Hero() {
  return (
    <section className="container py-5">
      <div className="py-4 mb-5 border-bottom text-center">
        <span className="tl-section-eyebrow">Transparent Charges</span>
        <h1 className="display-5 fw-bold mb-3">Pricing</h1>
        <p className="lead text-muted mx-auto" style={{ maxWidth: "560px" }}>
          Free equity investments and flat ₹20 intraday and F&amp;O trades
        </p>
      </div>

      <div className="row g-4 text-center">
        {pricingCards.map((card) => (
          <div className="col-12 col-md-4" key={card.title}>
            <div className="tl-card tl-card-hover p-4 h-100">
              <img
                src={card.img}
                alt={card.title}
                className="mb-3"
                style={{ height: "130px" }}
              />
              <h3 className="h4 fw-bold mb-2">{card.title}</h3>
              <p className="text-muted small mb-0 lh-lg">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
