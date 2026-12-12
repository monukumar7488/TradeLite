import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { TimelineOutlined } from "@mui/icons-material";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/allPositions`, { withCredentials: true })
      .then((res) => {
        setAllPositions(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch(() => setError("Unable to load positions right now."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p style={{ color: "#7c8798" }}>Loading positions...</p>;
  }

  if (error) {
    return <p className="auth-error">{error}</p>;
  }

  if (allPositions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <TimelineOutlined fontSize="large" />
        </div>
        <h4>No open positions</h4>
        <p>
          You don&apos;t have any active intraday or overnight positions right
          now.
        </p>
        <Link to="/" className="btn btn-blue">
          Go to Dashboard
        </Link>
      </div>
    );
  }

  const totalPnl = allPositions.reduce(
    (sum, s) => sum + (s.price - s.avg) * s.qty,
    0
  );

  return (
    <>
      <div className="page-header">
        <div>
          <h2 className="title">Positions ({allPositions.length})</h2>
          <p className="subtitle">Open intraday and F&amp;O positions</p>
        </div>
        <div className="kpi-card" style={{ padding: "10px 18px" }}>
          <p style={{ marginBottom: "2px" }}>Total Day P&amp;L</p>
          <h5
            className={totalPnl >= 0 ? "profit" : "loss"}
            style={{ fontSize: "1.1rem", margin: 0 }}
          >
            {totalPnl >= 0 ? "+" : ""}₹{totalPnl.toFixed(2)}
          </h5>
        </div>
      </div>

      <div className="table-card order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&amp;L</th>
              <th>Chg.</th>
            </tr>
          </thead>
          <tbody>
            {allPositions.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const pnl = curValue - stock.avg * stock.qty;
              const isProfit = pnl >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id || stock.name || index}>
                  <td>
                    <span className="badge-pill badge-cnc">
                      {stock.product}
                    </span>
                  </td>
                  <td className="instrument-cell">{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>₹{Number(stock.avg).toFixed(2)}</td>
                  <td>₹{Number(stock.price).toFixed(2)}</td>
                  <td className={profClass}>
                    {isProfit ? "+" : ""}₹{pnl.toFixed(2)}
                  </td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
