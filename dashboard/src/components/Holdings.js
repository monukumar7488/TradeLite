import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { WorkspacesOutlined } from "@mui/icons-material";
import GeneralContext from "./GeneralContext";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const formatCurrency = (val) =>
  `₹${Number(val || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const Holdings = () => {
  const { ordersVersion, pricesMap } = useContext(GeneralContext);
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/allHoldings`, { withCredentials: true })
      .then((res) => {
        setAllHoldings(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch(() => setError("Unable to load holdings right now."))
      .finally(() => setLoading(false));
  }, [ordersVersion]);

  if (loading) {
    return <p style={{ color: "#7c8798" }}>Loading holdings...</p>;
  }

  if (error) {
    return <p className="auth-error">{error}</p>;
  }

  if (allHoldings.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <WorkspacesOutlined fontSize="large" />
        </div>
        <h4>No equity holdings yet</h4>
        <p>
          Buy delivery stocks from the watchlist to build your long-term
          portfolio.
        </p>
        <Link to="/" className="btn btn-blue">
          Go to Dashboard
        </Link>
      </div>
    );
  }

  // Enrich each DB holding with live simulated price from GeneralContext
  const enrichedHoldings = allHoldings.map((stock) => {
    const qty = Number(stock.qty || 0);
    const avg = Number(stock.avg || 0);
    const live = pricesMap[stock.name];
    const currentPrice = live ? Number(live.price) : Number(stock.price || avg);
    const invested = avg * qty;
    const curValue = currentPrice * qty;
    const pnl = curValue - invested;
    const netPct = invested > 0 ? (pnl / invested) * 100 : 0;
    const dayPct = live ? Number(live.changePercent || 0) : 0;
    const dayChange = live ? Number(live.change || 0) * qty : 0;

    return {
      ...stock,
      qty,
      avg,
      currentPrice,
      invested,
      curValue,
      pnl,
      netPct,
      dayPct,
      dayChange,
    };
  });

  const totalInvestment = enrichedHoldings.reduce((sum, s) => sum + s.invested, 0);
  const currentValue = enrichedHoldings.reduce((sum, s) => sum + s.curValue, 0);
  const totalPnl = currentValue - totalInvestment;
  const totalPnlPct =
    totalInvestment > 0 ? (totalPnl / totalInvestment) * 100 : 0;
  const isOverallProfit = totalPnl >= 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h2 className="title">Holdings ({enrichedHoldings.length})</h2>
          <p className="subtitle">
            Long-term equity investments valued at live simulated prices
          </p>
        </div>
      </div>

      {/* Top portfolio KPI summary */}
      <div className="kpi-strip kpi-strip-top">
        <div className="kpi-card">
          <h5>{formatCurrency(totalInvestment)}</h5>
          <p>Total invested</p>
        </div>
        <div className="kpi-card">
          <h5>{formatCurrency(currentValue)}</h5>
          <p>Current value</p>
        </div>
        <div className="kpi-card">
          <h5 className={isOverallProfit ? "profit" : "loss"}>
            {isOverallProfit ? "+" : ""}
            {formatCurrency(totalPnl)} ({isOverallProfit ? "+" : ""}
            {totalPnlPct.toFixed(2)}%)
          </h5>
          <p>Total P&amp;L</p>
        </div>
      </div>

      <div className="table-card order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. price</th>
              <th>Current price</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {enrichedHoldings.map((stock, index) => {
              const isProfit = stock.pnl >= 0;
              const isDayProfit = stock.dayPct >= 0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = isDayProfit ? "profit" : "loss";

              return (
                <tr key={stock._id || stock.name || index}>
                  <td className="instrument-cell">{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>₹{stock.avg.toFixed(2)}</td>
                  <td>₹{stock.currentPrice.toFixed(2)}</td>
                  <td>{formatCurrency(stock.curValue)}</td>
                  <td className={profClass}>
                    {isProfit ? "+" : ""}
                    {formatCurrency(stock.pnl)}
                  </td>
                  <td className={profClass}>
                    {isProfit ? "+" : ""}
                    {stock.netPct.toFixed(2)}%
                  </td>
                  <td className={dayClass}>
                    {isDayProfit ? "+" : ""}
                    {stock.dayPct.toFixed(2)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Holdings;
