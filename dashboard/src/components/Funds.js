import React, { useState } from "react";
import { AccountBalanceWalletOutlined } from "@mui/icons-material";

const formatAmount = (num) =>
  Number(num).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const Funds = () => {
  const [availableMargin, setAvailableMargin] = useState(4043.1);
  const [payin, setPayin] = useState(4064.0);
  const [modalMode, setModalMode] = useState(null); // "ADD" | "WITHDRAW" | null
  const [amountInput, setAmountInput] = useState("1000");
  const [feedback, setFeedback] = useState("");

  const usedMargin = 3757.3;
  const openingBalance = 4043.1;

  const handleFundAction = (e) => {
    e.preventDefault();
    const amt = Math.max(0, Number(amountInput) || 0);
    if (amt <= 0) return;

    if (modalMode === "ADD") {
      setAvailableMargin((prev) => prev + amt);
      setPayin((prev) => prev + amt);
      setFeedback(`₹${formatAmount(amt)} added instantly via UPI.`);
    } else if (modalMode === "WITHDRAW") {
      if (amt > availableMargin) {
        setFeedback("Withdrawal exceeds available cash.");
        return;
      }
      setAvailableMargin((prev) => prev - amt);
      setFeedback(`Withdrawal request of ₹${formatAmount(amt)} submitted.`);
    }
    setModalMode(null);
  };

  return (
    <>
      <div className="funds-toolbar">
        <div>
          <h2 className="title">Funds</h2>
          <p className="subtitle">
            Instant, zero-cost fund transfers with UPI &amp; Netbanking
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            type="button"
            className="btn btn-green"
            onClick={() => {
              setFeedback("");
              setModalMode("ADD");
            }}
          >
            Add funds
          </button>
          <button
            type="button"
            className="btn btn-blue"
            onClick={() => {
              setFeedback("");
              setModalMode("WITHDRAW");
            }}
          >
            Withdraw
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className="card-panel"
          style={{
            marginBottom: "18px",
            padding: "12px 18px",
            background: "#ecfdf5",
            borderColor: "#bbf7d0",
            color: "#15803d",
            fontSize: "0.86rem",
            fontWeight: 500,
          }}
        >
          {feedback}
        </div>
      )}

      <div className="funds-grid">
        <div className="card-panel">
          <div className="section-header">
            <h3 className="section-title">
              <AccountBalanceWalletOutlined className="section-icon" />
              Equity Margin
            </h3>
          </div>

          <div className="funds-row">
            <span className="funds-row-label">Available margin</span>
            <span className="funds-row-value highlight">
              ₹{formatAmount(availableMargin)}
            </span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Used margin</span>
            <span className="funds-row-value">₹{formatAmount(usedMargin)}</span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Available cash</span>
            <span className="funds-row-value">
              ₹{formatAmount(availableMargin)}
            </span>
          </div>

          <div className="funds-divider" />

          <div className="funds-row">
            <span className="funds-row-label">Opening balance</span>
            <span className="funds-row-value">
              ₹{formatAmount(openingBalance)}
            </span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Payin</span>
            <span className="funds-row-value">₹{formatAmount(payin)}</span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">SPAN</span>
            <span className="funds-row-value">₹0.00</span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Delivery margin</span>
            <span className="funds-row-value">₹0.00</span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Exposure</span>
            <span className="funds-row-value">₹0.00</span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Options premium</span>
            <span className="funds-row-value">₹0.00</span>
          </div>

          <div className="funds-divider" />

          <div className="funds-row">
            <span className="funds-row-label">Collateral (Liquid funds)</span>
            <span className="funds-row-value">₹0.00</span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Collateral (Equity)</span>
            <span className="funds-row-value">₹0.00</span>
          </div>
          <div className="funds-row">
            <span className="funds-row-label">Total Collateral</span>
            <span className="funds-row-value">₹0.00</span>
          </div>
        </div>

        <div className="card-panel" style={{ textAlign: "center" }}>
          <h3
            className="section-title"
            style={{ justifyContent: "center", marginBottom: "10px" }}
          >
            Commodity Account
          </h3>
          <p
            style={{
              color: "#7c8798",
              fontSize: "0.86rem",
              marginBottom: "20px",
              lineHeight: 1.6,
            }}
          >
            You don&apos;t have an active commodity segment yet. Enable MCX
            trading for gold, silver, and crude oil futures.
          </p>
          <button
            type="button"
            className="btn btn-blue"
            onClick={() =>
              setFeedback(
                "Commodity segment activation request noted. Complete KYC in Console."
              )
            }
          >
            Open Commodity Account
          </button>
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
                  ? "Add Funds via UPI"
                  : "Withdraw Funds to Bank"}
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
                Available: <strong>₹{formatAmount(availableMargin)}</strong>
              </span>
              <div className="order-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setModalMode(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`btn ${
                    modalMode === "ADD" ? "btn-green" : "btn-blue"
                  }`}
                >
                  {modalMode === "ADD" ? "Confirm Deposit" : "Confirm Withdraw"}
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
