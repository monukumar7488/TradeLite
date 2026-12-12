import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const BuyActionWindow = ({ uid, initialMode = "BUY", initialPrice = 0 }) => {
  const { closeBuyWindow, notifyOrderPlaced } = useContext(GeneralContext);
  const [mode, setMode] = useState(initialMode);
  const [productType, setProductType] = useState("CNC");
  const [orderType, setOrderType] = useState("LIMIT");
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice || 0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isBuy = mode === "BUY";
  const qtyNum = Math.max(1, Number(stockQuantity) || 0);
  const priceNum =
    orderType === "MARKET"
      ? Number(initialPrice) || Number(stockPrice) || 0
      : Math.max(0, Number(stockPrice) || 0);
  const estimatedMargin = (qtyNum * priceNum).toFixed(2);

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (qtyNum <= 0) {
      setError("Quantity must be at least 1.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await axios.post(
        `${API_URL}/newOrder`,
        {
          name: uid,
          qty: qtyNum,
          price: priceNum,
          mode,
        },
        { withCredentials: true }
      );
      notifyOrderPlaced(
        `${mode} order placed: ${qtyNum} × ${uid} @ ₹${priceNum.toFixed(2)}`
      );
      closeBuyWindow();
    } catch (err) {
      setError("Could not place order. Please check your connection.");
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
            <span className="header-price">
              LTP ₹{Number(initialPrice || stockPrice || 0).toFixed(2)}
            </span>
          </div>

          <div className="mode-switch" role="group" aria-label="Order side">
            <button
              type="button"
              className={isBuy ? "active" : ""}
              onClick={() => setMode("BUY")}
            >
              BUY
            </button>
            <button
              type="button"
              className={!isBuy ? "active" : ""}
              onClick={() => setMode("SELL")}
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
            Longterm (CNC)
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
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="orderType"
                  checked={orderType === "MARKET"}
                  onChange={() => setOrderType("MARKET")}
                />
                Market
              </label>
              <label>
                <input
                  type="radio"
                  name="orderType"
                  checked={orderType === "LIMIT"}
                  onChange={() => setOrderType("LIMIT")}
                />
                Limit
              </label>
            </div>
            <span style={{ fontSize: "0.75rem", color: "#64748b" }}>
              {productType === "MIS" ? "5x margin" : "1x delivery"}
            </span>
          </div>

          <div className="inputs">
            <fieldset>
              <legend>Qty.</legend>
              <input
                type="number"
                name="qty"
                id="qty"
                min="1"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
              />
            </fieldset>
            <fieldset>
              <legend>Price (₹)</legend>
              <input
                type="number"
                name="price"
                id="price"
                min="0"
                step="0.05"
                disabled={orderType === "MARKET"}
                value={orderType === "MARKET" ? initialPrice : stockPrice}
                onChange={(e) => setStockPrice(e.target.value)}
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
            Margin required <strong>₹{estimatedMargin}</strong>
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
              className={`btn ${isBuy ? "btn-blue" : "btn-orange"}`}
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
