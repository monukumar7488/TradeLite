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
  const { ordersVersion } = useContext(GeneralContext);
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

  const totalInvestment = allHoldings.reduce(
    (sum, s) => sum + Number(s.avg || 0) * Number(s.qty || 0),
    0
  );
  const currentValue = allHoldings.reduce(
    (sum, s) => sum + Number(s.price || 0) * Number(s.qty || 0),
    0
  );
  const totalPnl = currentValue - totalInvestment;
  const totalPnlPct =
    totalInvestment > 0 ? (totalPnl / totalInvestment) * 100 : 0;
  const isOverallProfit = totalPnl >= 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h2 className="title">Holdings ({allHoldings.length})</h2>
          <p className="subtitle">Long-term equity investments in your Demat</p>
        </div>
      </div>

      <div className="table-card order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const pnl = curValue - stock.avg * stock.qty;
              const isProfit = pnl >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id || stock.name || index}>
                  <td className="instrument-cell">{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>₹{Number(stock.avg).toFixed(2)}</td>
                  <td>₹{Number(stock.price).toFixed(2)}</td>
                  <td>{formatCurrency(curValue)}</td>
                  <td className={profClass}>
                    {isProfit ? "+" : ""}
                    {formatCurrency(pnl)}
                  </td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="kpi-strip">
        <div className="kpi-card">
          <h5>{formatCurrency(totalInvestment)}</h5>
          <p>Total investment</p>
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
    </>
  );
};

export default Holdings;
