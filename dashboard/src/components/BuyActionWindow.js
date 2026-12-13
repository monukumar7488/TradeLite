import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const BuyActionWindow = ({ uid, initialMode = "BUY", initialPrice = 0 }) => {
  const { closeBuyWindow, notifyOrderPlaced, pricesMap } = useContext(GeneralContext);
  const [mode, setMode] = useState(initialMode);
  const [productType, setProductType] = useState("CNC");
  const [stockQuantity, setStockQuantity] = useState(1);
  const [availableBalance, setAvailableBalance] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axios
      .get(`${API_URL}/funds`, { withCredentials: true })
      .then(({ data }) => {
        if (active && typeof data?.availableBalance === "number") {
          setAvailableBalance(data.availableBalance);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const isBuy = mode === "BUY";
  const parsedQty = Number(stockQuantity);
  const qtyValid = Number.isInteger(parsedQty) && parsedQty >= 1;
  const qtyForEstimate = qtyValid ? parsedQty : 0;
  const ltp = Number(pricesMap?.[uid]?.price ?? initialPrice) || 0;
  const estimatedValue = (qtyForEstimate * ltp).toFixed(2);

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (!qtyValid) {
      setError("Quantity must be a whole number of at least 1.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const { data } = await axios.post(
        `${API_URL}/newOrder`,
        {
          name: uid,
          qty: parsedQty,
          mode,
        },
        { withCredentials: true }
      );
      const executedPrice = Number(data?.order?.price ?? ltp);
      notifyOrderPlaced(
        `${mode} executed: ${parsedQty} × ${uid} @ ₹${executedPrice.toFixed(2)}`
      );
      closeBuyWindow();
    } catch (err) {
      const backendMessage = err.response?.data?.message;
      setError(
        backendMessage || "Could not place order. Please check your connection."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="order-modal-backdrop" role="dialog" aria-modal="true">
      <form className="order-modal" onSubmit={handleOrderSubmit}>
        <div className={`header ${isBuy ? "buy-mode" : "sell-mode"}`}>
          <div>
            <h3 className="header-title">
              <span>{uid}</span>
              <span className="header-badge">NSE</span>
            </h3>
            <span className="header-price">LTP ₹{ltp.toFixed(2)}</span>
          </div>

          <div className="mode-switch" role="group" aria-label="Order side">
            <button
              type="button"
              className={isBuy ? "active" : ""}
              onClick={() => {
                setMode("BUY");
                setError("");
              }}
            >
              BUY
            </button>
            <button
              type="button"
              className={!isBuy ? "active" : ""}
              onClick={() => {
                setMode("SELL");
                setError("");
              }}
            >
              SELL
            </button>
          </div>
        </div>

        <div className="tab">
          <button
            type="button"
            className={
              productType === "CNC" ? (isBuy ? "active-buy" : "active-sell") : ""
            }
            onClick={() => setProductType("CNC")}
          >
            Delivery (CNC)
          </button>
          <button
            type="button"
            className={
              productType === "MIS" ? (isBuy ? "active-buy" : "active-sell") : ""
            }
            onClick={() => setProductType("MIS")}
          >
            Intraday (MIS)
          </button>
        </div>

        <div className="regular-order">
          <div className="order-product-row">
            <span style={{ fontSize: "0.8rem", color: "#475569", fontWeight: 500 }}>
              Market Order (executes at live server price)
            </span>
            {availableBalance !== null && (
              <span style={{ fontSize: "0.78rem", color: "#64748b" }}>
                Cash: <strong>₹{availableBalance.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
              </span>
            )}
          </div>

          <div className="inputs">
            <fieldset>
              <legend>Qty.</legend>
              <input
                type="number"
                name="qty"
                id="qty"
                min="1"
                step="1"
                value={stockQuantity}
                onChange={(e) => {
                  setStockQuantity(e.target.value);
                  if (error) setError("");
                }}
              />
            </fieldset>
            <fieldset>
              <legend>Market Price (₹)</legend>
              <input
                type="number"
                name="price"
                id="price"
                disabled
                value={ltp.toFixed(2)}
                readOnly
              />
            </fieldset>
          </div>

          {error && (
            <p className="order-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="order-footer">
          <div className="margin-info">
            {isBuy ? "Est. cost" : "Est. proceeds"}{" "}
            <strong>₹{estimatedValue}</strong>
          </div>
          <div className="order-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={closeBuyWindow}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`btn ${isBuy ? "btn-green" : "btn-red"}`}
              disabled={submitting}
            >
              {submitting ? "Placing..." : isBuy ? "Buy" : "Sell"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BuyActionWindow;
