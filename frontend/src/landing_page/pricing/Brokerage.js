import React, { useState } from "react";
import { Link } from "react-router-dom";

function Brokerage() {
  const [segment, setSegment] = useState("intraday");
  const [buyPrice, setBuyPrice] = useState(500);
  const [sellPrice, setSellPrice] = useState(520);
  const [quantity, setQuantity] = useState(100);

  const qty = Math.max(0, Number(quantity) || 0);
  const buy = Math.max(0, Number(buyPrice) || 0);
  const sell = Math.max(0, Number(sellPrice) || 0);
  const turnover = (buy + sell) * qty;

  const brokerage =
    segment === "delivery"
      ? 0
      : Math.min(20, buy * qty * 0.0003) + Math.min(20, sell * qty * 0.0003);
  const stt =
    segment === "delivery" ? turnover * 0.001 : sell * qty * 0.00025;
  const exchangeCharges = turnover * 0.0000325;
  const gst = (brokerage + exchangeCharges) * 0.18;
  const totalCharges = brokerage + stt + exchangeCharges + gst;
  const grossPnl = (sell - buy) * qty;
  const netPnl = grossPnl - totalCharges;

  return (
    <section className="container py-5 border-top">
      <div className="row g-5">
        <div className="col-12 col-lg-7">
          <div className="tl-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4">
              <div>
                <h3 className="h5 fw-bold mb-1">Brokerage calculator</h3>
                <p className="text-muted small mb-0">
                  Estimate taxes and net P&amp;L before placing an order
                </p>
              </div>
              <div className="btn-group" role="group" aria-label="Segment">
                <button
                  type="button"
                  className={`btn btn-sm ${
                    segment === "intraday"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  onClick={() => setSegment("intraday")}
                >
                  Intraday
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${
                    segment === "delivery"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  onClick={() => setSegment("delivery")}
                >
                  Delivery
                </button>
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-4">
                <label className="form-label small text-muted">Buy price (₹)</label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(e.target.value)}
                />
              </div>
              <div className="col-4">
                <label className="form-label small text-muted">Sell price (₹)</label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                />
              </div>
              <div className="col-4">
                <label className="form-label small text-muted">Quantity</label>
                <input
                  type="number"
                  min="1"
                  className="form-control"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
            </div>

            <div className="row g-3 p-3 rounded-3 bg-light">
              <div className="col-6 col-sm-3">
                <div className="text-muted small">Turnover</div>
                <div className="fw-semibold">₹{turnover.toFixed(2)}</div>
              </div>
              <div className="col-6 col-sm-3">
                <div className="text-muted small">Brokerage</div>
                <div className="fw-semibold">₹{brokerage.toFixed(2)}</div>
              </div>
              <div className="col-6 col-sm-3">
                <div className="text-muted small">Taxes &amp; fees</div>
                <div className="fw-semibold">
                  ₹{(totalCharges - brokerage).toFixed(2)}
                </div>
              </div>
              <div className="col-6 col-sm-3">
                <div className="text-muted small">Net P&amp;L</div>
                <div
                  className={`fw-bold ${
                    netPnl >= 0 ? "text-success" : "text-danger"
                  }`}
                >
                  {netPnl >= 0 ? "+" : ""}₹{netPnl.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <h3 className="h5 fw-bold mb-3">List of charges</h3>
          <ul
            className="text-muted ps-3 d-flex flex-column gap-2"
            style={{ fontSize: "0.875rem", lineHeight: "1.7" }}
          >
            <li>
              Call &amp; Trade and RMS auto-squareoff: Additional charges of ₹50
              + GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
          <Link to="/support" className="tl-link-arrow mt-2">
            Have billing questions? Visit Support{" "}
            <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Brokerage;
