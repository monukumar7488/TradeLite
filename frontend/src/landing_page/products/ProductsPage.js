import React from "react";
import { Link } from "react-router-dom";

import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        iconClass="fa-solid fa-chart-line"
        badgeText="Live Market Terminal"
        productName="TradeLite Terminal"
        productDesription="A fast, clean web trading terminal with simulated live Indian stock prices, 30-tick price history charts, and instant buy/sell paper execution."
        tryDemo="/login"
        learnMore="/pricing"
      />
      <RightSection
        iconClass="fa-solid fa-chart-pie"
        badgeText="Portfolio Insights"
        productName="Portfolio & P&L Tracker"
        productDesription="Track your holdings, weighted average cost, unrealized profit and loss, and interactive allocation and P&L charts updated live."
        learnMore="/login"
      />
      <LeftSection
        iconClass="fa-solid fa-wallet"
        badgeText="Virtual Cash"
        productName="Virtual Funds Wallet"
        productDesription="Start with ₹1,00,000 in virtual capital, inspect available vs. used funds, simulate deposits or withdrawals, and review order cashflows."
        tryDemo="/signup"
        learnMore="/pricing"
      />
      <RightSection
        iconClass="fa-solid fa-code"
        badgeText="REST API"
        productName="TradeLite Simulation API"
        productDesription="Built with Express, MongoDB, and JWT HttpOnly cookie sessions—serving simulated price feeds, atomic order execution, and order history filters."
        learnMore="/support"
      />
      <LeftSection
        iconClass="fa-solid fa-book-open"
        badgeText="Learning Hub"
        productName="TradeLite Study Guides"
        productDesription="Practice equity concepts such as market ticks, average buy price, realized vs. unrealized P&L, and portfolio diversification risk-free."
        tryDemo="/signup"
        learnMore="/support"
      />
      <p className="text-center text-muted my-5">
        Want to understand how TradeLite works under the hood?{" "}
        <Link to="/about" className="text-decoration-none fw-semibold">
          Read about our project goals
        </Link>
        .
      </p>
      <Universe />
    </>
  );
}

export default ProductsPage;
