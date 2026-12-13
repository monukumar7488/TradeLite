import React, { useState, useEffect, useContext, useCallback } from "react";
import api from "../api";
import { formatAmount, formatCurrency } from "../utils/formatCurrency";
import { AccountBalanceWalletOutlined, ReceiptLongOutlined } from "@mui/icons-material";
import GeneralContext from "./GeneralContext";

const Funds = () => {
  const { ordersVersion, notifyOrderPlaced } = useContext(GeneralContext);
  const [fundsData, setFundsData] = useState({
    availableBalance: 100000,
    usedAmount: 0,
    startingBalance: 100000,
    totalBought: 0,
    totalSold: 0,
    orderCount: 0,
    transactions: [],
  });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [modalMode, setModalMode] = useState(null); // "ADD" | "WITHDRAW" | null
  const [amountInput, setAmountInput] = useState("5000");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const fetchFunds = useCallback(async () => {
    try {
      const { data } = await api.get("/funds");
      setFundsData({
        availableBalance: Number(data?.availableBalance ?? 0),
        usedAmount: Number(data?.usedAmount ?? 0),
        startingBalance: Number(data?.startingBalance ?? 100000),
        totalBought: Number(data?.totalBought ?? 0),
        totalSold: Number(data?.totalSold ?? 0),
        orderCount: Number(data?.orderCount ?? 0),
        transactions: Array.isArray(data?.transactions) ? data.transactions : [],
      });
      setLoadError("");
    } catch (err) {
      setLoadError("Unable to load funds summary right now.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFunds();
  }, [fetchFunds, ordersVersion]);

  const handleFundAction = async (e) => {
    e.preventDefault();
    const amt = Number(amountInput);
    if (!Number.isFinite(amt) || amt <= 0) {
      setFeedback({ type: "error", message: "Enter a valid positive amount." });
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = modalMode === "ADD" ? "deposit" : "withdraw";
      const { data } = await api.post(`/funds/${endpoint}`, { amount: amt });
      setFeedback({ type: "success", message: data?.message || "Balance updated." });
      notifyOrderPlaced(data?.message || "Funds updated");
      setModalMode(null);
      fetchFunds();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.response?.data?.message || "Unable to update funds.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p style={{ color: "#7c8798" }}>Loading funds summary...</p>;
  }

  if (loadError) {
    return <p className="auth-error">{loadError}</p>;
  }

  return (
    <>
      <div className="funds-toolbar">
        <div>
          <h2 className="title">Funds</h2>
          <p className="subtitle">
            Virtual trading balance, used margin, and order transaction summary
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            type="button"
            className="btn btn-green"
            onClick={() => {
              setFeedback({ type: "", message: "" });
              setModalMode("ADD");
            }}
          >
            Add funds
          </button>
          <button
            type="button"
            className="btn btn-blue"
            onClick={() => {
              setFeedback({ type: "", message: "" });
              setModalMode("WITHDRAW");
            }}
          >
            Withdraw
          </button>
        </div>
      </div>

      {feedback.message && (
        <div
          className="card-panel"
          role={feedback.type === "error" ? "alert" : "status"}
          style={{
            marginBottom: "18px",
            padding: "12px 18px",
            background: feedback.type === "error" ? "#fef2f2" : "#ecfdf5",
            borderColor: feedback.type === "error" ? "#fecaca" : "#bbf7d0",
            color: feedback.type === "error" ? "#dc2626" : "#15803d",
            fontSize: "0.86rem",
            fontWeight: 500,
          }}
        >
          {feedback.message}
        </div>
      )}

      <div className="funds-grid">
        <div className="card-panel">
          <div className="section-header">
            <h3 className="section-title">
              <AccountBalanceWalletOutlined className="section-icon" />
              Equity Balance
            </h3>
          </div>

          <div className="funds-row">
            <span className="funds-row-label">Available balance</span>
            <span className="funds-row-value highlight">
              ₹{formatAmount(fundsData.availableBalance)}
            </span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Used amount (invested)</span>
            <span className="funds-row-value">
              ₹{formatAmount(fundsData.usedAmount)}
            </span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Starting virtual balance</span>
            <span className="funds-row-value">
              ₹{formatAmount(fundsData.startingBalance)}
            </span>
          </div>

          <div className="funds-divider" />

          <div className="funds-row">
            <span className="funds-row-label">Total BUY volume</span>
            <span className="funds-row-value">
              ₹{formatAmount(fundsData.totalBought)}
            </span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Total SELL volume</span>
            <span className="funds-row-value">
              ₹{formatAmount(fundsData.totalSold)}
            </span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Executed orders</span>
            <span className="funds-row-value">{fundsData.orderCount}</span>
          </div>
        </div>

        <div className="card-panel">
          <div className="section-header">
            <h3 className="section-title">
              <ReceiptLongOutlined className="section-icon" />
              Transaction Summary
            </h3>
          </div>

          {fundsData.transactions.length === 0 ? (
            <p style={{ color: "#7c8798", fontSize: "0.86rem", margin: 0 }}>
              No transactions yet
            </p>
          ) : (
            <div className="funds-tx-scroll order-table">
              <table>
                <thead>
                  <tr>
                    <th>Stock</th>
                    <th>Type</th>
                    <th>Qty.</th>
                    <th>Price</th>
                    <th>Amount</th>
                    <th>Date &amp; Time</th>
                  </tr>
                </thead>
                <tbody>
                  {fundsData.transactions.map((tx) => {
                    const isSell = tx.mode === "SELL";
                    return (
                      <tr key={tx._id}>
                        <td className="instrument-cell">{tx.name}</td>
                        <td>
                          <span
                            className={`badge-pill ${
                              isSell ? "badge-sell" : "badge-buy"
                            }`}
                          >
                            {tx.mode}
                          </span>
                        </td>
                        <td>{tx.qty}</td>
                        <td>{formatCurrency(tx.price)}</td>
                        <td className={isSell ? "profit" : "loss"}>
                          {isSell ? "+" : "-"}
                          {formatCurrency(tx.total)}
                        </td>
                        <td style={{ color: "#7c8798", fontSize: "0.78rem" }}>
                          {tx.createdAt
                            ? new Date(tx.createdAt).toLocaleString("en-IN")
                            : "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modalMode && (
        <div className="order-modal-backdrop" role="dialog" aria-modal="true">
          <form className="order-modal" onSubmit={handleFundAction}>
            <div
              className={`header ${
                modalMode === "ADD" ? "buy-mode" : "sell-mode"
              }`}
            >
              <h3 className="header-title">
                {modalMode === "ADD"
                  ? "Add Virtual Funds"
                  : "Withdraw Virtual Funds"}
              </h3>
            </div>
            <div className="regular-order">
              <label
                style={{
                  display: "block",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  marginBottom: "8px",
                  color: "#475569",
                }}
              >
                Amount (₹)
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "1rem",
                  fontWeight: 600,
                }}
              />
            </div>
            <div className="order-footer">
              <span className="margin-info">
                Available:{" "}
                <strong>₹{formatAmount(fundsData.availableBalance)}</strong>
              </span>
              <div className="order-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setModalMode(null)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`btn ${
                    modalMode === "ADD" ? "btn-green" : "btn-blue"
                  }`}
                  disabled={submitting}
                >
                  {submitting
                    ? "Saving..."
                    : modalMode === "ADD"
                    ? "Confirm Deposit"
                    : "Confirm Withdraw"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default Funds;
