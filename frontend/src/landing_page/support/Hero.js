import React from "react";

function Hero({ query, onQueryChange }) {
  return (
    <section className="container-fluid py-5" id="supportHero">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <h4 className="fw-semibold mb-0">TradeLite Support Portal</h4>
          <a href="#ticket-topics">Browse Topics</a>
        </div>

        <div className="row g-4 align-items-start py-2">
          <div className="col-12 col-lg-7">
            <h1 className="h3 fw-bold mb-4">
              Search for an answer or browse help topics for the TradeLite simulator
            </h1>
            <div className="tl-support-search mb-3">
              <i className="fa-solid fa-magnifying-glass tl-support-search-icon"></i>
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Eg. how do I buy stocks, why did my order fail, virtual funds..."
                aria-label="Search help topics"
              />
            </div>
            <div className="d-flex flex-wrap gap-3 small">
              <a href="#ticket-topics" onClick={() => onQueryChange("Account")}>
                Account setup
              </a>
              <a href="#ticket-topics" onClick={() => onQueryChange("Orders")}>
                Placing orders
              </a>
              <a href="#ticket-topics" onClick={() => onQueryChange("Terminal")}>
                TradeLite guide
              </a>
              <a href="#ticket-topics" onClick={() => onQueryChange("Funds")}>
                Virtual funds
              </a>
            </div>
          </div>

          <div className="col-12 col-lg-5 ps-lg-4">
            <div
              className="p-4 rounded-4"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.12)" }}
            >
              <h2 className="h5 fw-bold mb-3">Quick Tips</h2>
              <ol className="mb-0 ps-3 d-flex flex-column gap-2 small">
                <li>
                  <a href="#ticket-topics">
                    Every new account starts with ₹1,00,000 in virtual cash
                  </a>
                </li>
                <li>
                  <a href="#ticket-topics">
                    Orders execute at the server&apos;s live simulated market price
                  </a>
                </li>
                <li>
                  <a href="#ticket-topics">
                    Click any watchlist stock to inspect its 30-tick price chart
                  </a>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
