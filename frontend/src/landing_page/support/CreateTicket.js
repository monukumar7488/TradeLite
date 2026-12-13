import React from "react";
import { DASHBOARD_URL } from "../../api";

const ticketCategories = [
  {
    icon: "fa-solid fa-circle-plus",
    title: "Account Opening",
    links: [
      "Creating a demo account",
      "Using the pre-seeded demo credentials",
      "Password requirements (8–72 characters)",
      "Signing in across landing page and terminal",
    ],
  },
  {
    icon: "fa-regular fa-user",
    title: "Your TradeLite Profile",
    links: [
      "Session cookies & auto-login",
      "Logging out safely",
      "Understanding virtual starting balance",
      "Resetting demo data with npm run seed",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "TradeLite Terminal",
    links: [
      "Live 2.5s simulated stock prices",
      "30-tick Chart.js price history",
      "Placing BUY and SELL market orders",
      "Understanding insufficient funds/qty errors",
    ],
  },
  {
    icon: "fa-solid fa-wallet",
    title: "Virtual Funds",
    links: [
      "Checking available balance vs. used amount",
      "Simulating virtual deposits",
      "Simulating virtual withdrawals",
      "Reading the order transaction summary",
    ],
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Portfolio & Holdings",
    links: [
      "How weighted average buy price is calculated",
      "Live unrealized P&L and day change",
      "Allocation doughnut & P&L bar charts",
      "Open intraday positions view",
    ],
  },
  {
    icon: "fa-solid fa-receipt",
    title: "Orders History",
    links: [
      "Filtering orders by BUY or SELL",
      "Searching orders by stock symbol",
      "Filtering by date range",
      "Sorting columns in the order table",
    ],
  },
];

function CreateTicket({ query = "" }) {
  const normalized = query.trim().toLowerCase();
  const filteredCategories = normalized
    ? ticketCategories
        .map((cat) => ({
          ...cat,
          links: cat.links.filter(
            (link) =>
              link.toLowerCase().includes(normalized) ||
              cat.title.toLowerCase().includes(normalized)
          ),
        }))
        .filter((cat) => cat.links.length > 0)
    : ticketCategories;

  return (
    <section className="container py-5" id="ticket-topics">
      <div className="mb-4">
        <h2 className="h4 fw-bold text-dark">
          Browse help topics for TradeLite
        </h2>
        {normalized && (
          <p className="text-muted small mb-0">
            Showing topics matching &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      {filteredCategories.length === 0 ? (
        <div className="tl-card p-5 text-center">
          <p className="text-muted mb-0">
            No support topics matched &ldquo;{query}&rdquo;. Try searching for
            Account, Terminal, Funds, or Orders.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {filteredCategories.map((category) => (
            <div className="col-12 col-md-6 col-lg-4" key={category.title}>
              <div className="tl-card tl-card-hover p-4 h-100">
                <h3 className="h5 fw-semibold mb-3 d-flex align-items-center gap-2">
                  <i className={`${category.icon} text-primary`}></i>
                  <span>{category.title}</span>
                </h3>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {category.links.map((label) => (
                    <li key={label}>
                      <a
                        href={`${DASHBOARD_URL}/signup`}
                        className="text-decoration-none text-primary small"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default CreateTicket;
