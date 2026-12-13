import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  AccountBalanceWalletOutlined,
  WorkspacesOutlined,
  ReceiptLongOutlined,
  TrendingUpOutlined,
} from "@mui/icons-material";
import GeneralContext from "./GeneralContext";
import { AllocationDoughnutChart, PnlBarChart } from "./PortfolioCharts";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const formatCurrency = (val) =>
  `₹${Number(val || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const Summary = ({ user }) => {
  const { ordersVersion, pricesMap } = useContext(GeneralContext);
  const [holdings, setHoldings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [funds, setFunds] = useState({
    availableBalance: user?.balance ?? 100000,
    usedAmount: 0,
    startingBalance: 100000,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.all([
      axios.get(`${API_URL}/allHoldings`, { withCredentials: true }),
      axios.get(`${API_URL}/allOrders`, { withCredentials: true }),
      axios.get(`${API_URL}/funds`, { withCredentials: true }),
    ])
      .then(([holdingsRes, ordersRes, fundsRes]) => {
        if (!active) return;
        setHoldings(Array.isArray(holdingsRes.data) ? holdingsRes.data : []);
        setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
        setFunds({
          availableBalance: Number(fundsRes.data?.availableBalance ?? 100000),
          usedAmount: Number(fundsRes.data?.usedAmount ?? 0),
          startingBalance: Number(fundsRes.data?.startingBalance ?? 100000),
        });
        setError("");
      })
      .catch(() => {
        if (!active) return;
        setError("Unable to load dashboard summary. Check backend connection.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [ordersVersion]);

  // Enrich holdings with live simulated prices for real-time valuation and charts
  const liveHoldings = holdings.map((s) => {
    const qty = Number(s.qty || 0);
    const avg = Number(s.avg || 0);
    const live = pricesMap[s.name];
    const livePrice = live ? Number(live.price) : Number(s.price || avg);
    const invested = avg * qty;
    const curValue = livePrice * qty;
    const pnl = curValue - invested;
    return {
      ...s,
      qty,
      avg,
      livePrice,
      invested,
      curValue,
      pnl,
    };
  });

  const investment = liveHoldings.reduce((sum, s) => sum + s.invested, 0);
  const currentValue = liveHoldings.reduce((sum, s) => sum + s.curValue, 0);
  const totalPnl = currentValue - investment;
  const pnlPct = investment > 0 ? (totalPnl / investment) * 100 : 0;
  const isProfit = totalPnl >= 0;

  if (loading && holdings.length === 0 && orders.length === 0) {
    return <p style={{ color: "#7c8798" }}>Loading portfolio summary...</p>;
  }

  return (
    <>
      {error && (
        <p className="auth-error" role="alert" style={{ marginBottom: "16px" }}>
          {error}
        </p>
      )}
      <div className="page-header">
        <div>
          <h2 className="title">Hi, {user?.username || "Trader"}</h2>
          <p className="subtitle">
            Here is your account and live portfolio overview for today.
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <Link to="/orders" className="btn btn-ghost">
            View Orders ({orders.length})
          </Link>
          <Link to="/funds" className="btn btn-blue">
            Manage Funds
          </Link>
        </div>
      </div>

      <div className="summary-grid">
        <div className="card-panel">
          <div className="section-header">
            <h3 className="section-title">
              <AccountBalanceWalletOutlined className="section-icon" />
              Equity
            </h3>
            <Link
              to="/funds"
              style={{
                fontSize: "0.78rem",
                color: "#4184f3",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Manage funds →
            </Link>
          </div>

          <div className="metric-split">
            <div className="metric-primary">
              <h3>{formatCurrency(funds.availableBalance)}</h3>
              <p>Available balance</p>
            </div>
            <div className="metric-secondary">
              <p>
                Used amount <span>{formatCurrency(funds.usedAmount)}</span>
              </p>
              <p>
                Starting balance{" "}
                <span>{formatCurrency(funds.startingBalance)}</span>
              </p>
            </div>
          </div>

          <div
            className="progress-track"
            title="Balance utilized in active holdings"
          >
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(
                  100,
                  Math.round(
                    (funds.usedAmount /
                      Math.max(1, funds.availableBalance + funds.usedAmount)) *
                      100
                  )
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="card-panel">
          <div className="section-header">
            <h3 className="section-title">
              <WorkspacesOutlined className="section-icon" />
              Holdings ({liveHoldings.length})
            </h3>
            <Link
              to="/holdings"
              style={{
                fontSize: "0.78rem",
                color: "#4184f3",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              View portfolio →
            </Link>
          </div>

          <div className="metric-split">
            <div className="metric-primary">
              <h3 className={isProfit ? "profit" : "loss"}>
                {isProfit ? "+" : ""}
                {formatCurrency(totalPnl)}
                <small
                  style={
                    isProfit
                      ? undefined
                      : { background: "#fef2f2", color: "#dc2626" }
                  }
                >
                  {isProfit ? "+" : ""}
                  {pnlPct.toFixed(2)}%
                </small>
              </h3>
              <p>Unrealized P&amp;L</p>
            </div>

            <div className="metric-secondary">
              <p>
                Current Value <span>{formatCurrency(currentValue)}</span>
              </p>
              <p>
                Investment <span>{formatCurrency(investment)}</span>
              </p>
            </div>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: liveHoldings.length > 0 ? "72%" : "0%",
                background: isProfit ? "#16a34a" : "#dc2626",
              }}
            />
          </div>
        </div>
      </div>

      {/* Allocation doughnut chart + Holdings P&L bar chart */}
      <div className="summary-grid">
        <AllocationDoughnutChart holdings={liveHoldings} />
        <PnlBarChart holdings={liveHoldings} />
      </div>

      <div className="card-panel">
        <div className="section-header">
          <h3 className="section-title">
            <ReceiptLongOutlined className="section-icon" />
            Recent Orders
          </h3>
          <Link
            to="/orders"
            style={{
              fontSize: "0.78rem",
              color: "#4184f3",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            All orders →
          </Link>
        </div>

        {orders.length === 0 ? (
          <div
            style={{
              padding: "24px 12px",
              textAlign: "center",
              color: "#7c8798",
              fontSize: "0.86rem",
            }}
          >
            <TrendingUpOutlined
              style={{ fontSize: "2rem", color: "#cbd5e1", marginBottom: "8px" }}
            />
            <p style={{ margin: 0 }}>
              No orders placed yet. Hover over any stock in the Watchlist to
              place a Buy or Sell order.
            </p>
          </div>
        ) : (
          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Type</th>
                  <th>Qty.</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order._id}>
                    <td className="instrument-cell">{order.name}</td>
                    <td>
                      <span
                        className={`badge-pill ${
                          order.mode === "SELL" ? "badge-sell" : "badge-buy"
                        }`}
                      >
                        {order.mode}
                      </span>
                    </td>
                    <td>{order.qty}</td>
                    <td>₹{Number(order.price || 0).toFixed(2)}</td>
                    <td>
                      <span className="badge-pill badge-executed">EXECUTED</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Summary;
