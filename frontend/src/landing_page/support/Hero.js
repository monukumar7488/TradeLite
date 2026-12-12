import React from "react";

function Hero({ query, onQueryChange }) {
  return (
    <section className="container-fluid py-5" id="supportHero">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <h4 className="fw-semibold mb-0">Support Portal</h4>
          <a href="#ticket-topics">Track Tickets</a>
        </div>

        <div className="row g-4 align-items-start py-2">
          <div className="col-12 col-lg-7">
            <h1 className="h3 fw-bold mb-4">
              Search for an answer or browse help topics to create a ticket
            </h1>
            <div className="tl-support-search mb-3">
              <i className="fa-solid fa-magnifying-glass tl-support-search-icon"></i>
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Eg. how do I activate F&O, why is my order rejected..."
                aria-label="Search help topics"
              />
            </div>
            <div className="d-flex flex-wrap gap-3 small">
              <a href="#ticket-topics" onClick={() => onQueryChange("Account")}>
                Track account opening
              </a>
              <a href="#ticket-topics" onClick={() => onQueryChange("Margin")}>
                Intraday margins
              </a>
              <a href="#ticket-topics" onClick={() => onQueryChange("Kite")}>
                Kite user manual
              </a>
              <a href="#ticket-topics" onClick={() => onQueryChange("Funds")}>
                Fund transfers
              </a>
            </div>
          </div>

          <div className="col-12 col-lg-5 ps-lg-4">
            <div
              className="p-4 rounded-4"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.12)" }}
            >
              <h2 className="h5 fw-bold mb-3">Featured</h2>
              <ol className="mb-0 ps-3 d-flex flex-column gap-2 small">
                <li>
                  <a href="#ticket-topics">
                    Current Takeovers and Delisting — Updated circular
                  </a>
                </li>
                <li>
                  <a href="#ticket-topics">
                    Latest Intraday leverages — MIS &amp; CO margin guide
                  </a>
                </li>
                <li>
                  <a href="#ticket-topics">
                    Instant UPI payouts and settlement timings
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
