import React from "react";
import { Link } from "react-router-dom";

const ticketCategories = [
  {
    icon: "fa-solid fa-circle-plus",
    title: "Account Opening",
    links: [
      "Resident individual",
      "Minor account",
      "Non Resident Indian (NRI)",
      "Company, Partnership, HUF and LLP",
      "Glossary & charges",
    ],
  },
  {
    icon: "fa-regular fa-user",
    title: "Your TradeLite Account",
    links: [
      "Your profile & KYC details",
      "Account modification",
      "Client Master Report (CMR) and DP",
      "Nomination",
      "Transfer and conversion of securities",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Kite",
    links: [
      "IPO & corporate actions",
      "Trading FAQs & order types",
      "Margin Trading Facility (MTF) and Margins",
      "Charts and indicators",
      "Alerts and Nudges",
    ],
  },
  {
    icon: "fa-solid fa-wallet",
    title: "Funds",
    links: [
      "Add money via UPI / Netbanking",
      "Withdraw money",
      "Add bank accounts",
      "eMandates & SIP automation",
    ],
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Console",
    links: [
      "Portfolio & holdings statements",
      "Corporate actions",
      "Funds statement & tax P&L",
      "Profile & segments",
      "Reports & contract notes",
    ],
  },
  {
    icon: "fa-solid fa-coins",
    title: "Coin",
    links: [
      "Mutual funds & ELSS",
      "National Pension Scheme (NPS)",
      "Fixed Deposit (FD)",
      "Features on Coin",
      "Payments and Orders",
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
          To create a ticket, select a relevant topic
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
            Account, Kite, Funds, or Margins.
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
                      <Link
                        to="/signup"
                        className="text-decoration-none text-primary small"
                      >
                        {label}
                      </Link>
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
