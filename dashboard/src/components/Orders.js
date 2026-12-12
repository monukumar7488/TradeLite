import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ReceiptLongOutlined } from "@mui/icons-material";
import GeneralContext from "./GeneralContext";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const Orders = () => {
  const { ordersVersion } = useContext(GeneralContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_URL}/allOrders`, { withCredentials: true })
      .then((response) => {
        setOrders(Array.isArray(response.data) ? response.data : []);
        setError("");
      })
      .catch(() => setError("Unable to load orders right now."))
      .finally(() => setLoading(false));
  }, [ordersVersion]);

  if (loading) {
    return <p style={{ color: "#7c8798" }}>Loading orders...</p>;
  }

  if (error) {
    return <p className="auth-error">{error}</p>;
  }

  if (orders.length > 0) {
    return (
      <>
        <div className="page-header">
          <div>
            <h2 className="title">Orders ({orders.length})</h2>
            <p className="subtitle">Executed equity and intraday order book</p>
          </div>
        </div>

        <div className="table-card order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Type</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Value</th>
                <th>Status</th>
                <th>Placed</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const totalValue =
                  Number(order.qty || 0) * Number(order.price || 0);
                return (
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
                    <td>₹{totalValue.toFixed(2)}</td>
                    <td>
                      <span className="badge-pill badge-executed">
                        EXECUTED
                      </span>
                    </td>
                    <td style={{ color: "#7c8798", fontSize: "0.78rem" }}>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : "-"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <ReceiptLongOutlined fontSize="large" />
      </div>
      <h4>No orders placed today</h4>
      <p>
        Select any stock from your watchlist on the left to place a Buy or Sell
        order.
      </p>
      <Link to="/" className="btn btn-blue">
        Back to Dashboard
      </Link>
    </div>
  );
};

export default Orders;
