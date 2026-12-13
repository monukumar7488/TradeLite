import React, { useState } from "react";
import {
  AssessmentOutlined,
  AutoGraphOutlined,
  CodeOutlined,
  PieChartOutlined,
  SavingsOutlined,
  ShowChartOutlined,
} from "@mui/icons-material";

const ecosystemApps = [
  {
    name: "Portfolio Reports",
    category: "Analytics",
    description:
      "Review unrealized P&L, holding allocation, and virtual balance utilization in one view.",
    icon: <AssessmentOutlined />,
    color: "#1E3A8A",
    bg: "#eff6ff",
  },
  {
    name: "SIP Planner",
    category: "Goal Planning",
    description:
      "Simulate monthly systematic equity allocations to understand compounding over time.",
    icon: <SavingsOutlined />,
    color: "#16a34a",
    bg: "#ecfdf5",
  },
  {
    name: "Payoff Lab",
    category: "Risk Lab",
    description:
      "Practice estimating position sizing, stop-loss levels, and target risk-reward ratios.",
    icon: <ShowChartOutlined />,
    color: "#dc2626",
    bg: "#fef2f2",
  },
  {
    name: "Strategy Tester",
    category: "Simulation",
    description:
      "Test buy-on-dip and momentum setups safely using simulated live price ticks.",
    icon: <AutoGraphOutlined />,
    color: "#7c3aed",
    bg: "#f5f3ff",
  },
  {
    name: "Theme Baskets",
    category: "Diversification",
    description:
      "Group simulated holdings across IT, banking, energy, and FMCG sectors.",
    icon: <PieChartOutlined />,
    color: "#0284c7",
    bg: "#f0f9ff",
  },
  {
    name: "Simulation API",
    category: "Developer API",
    description:
      "Explore the Express REST endpoints powering live prices, orders, and portfolio totals.",
    icon: <CodeOutlined />,
    color: "#334155",
    bg: "#f1f5f9",
  },
];

const Apps = () => {
  const [connectedApp, setConnectedApp] = useState("");

  return (
    <>
      <div className="page-header">
        <div>
          <h2 className="title">Apps &amp; Learning Tools</h2>
          <p className="subtitle">
            Explore built-in educational modules connected to your TradeLite account
          </p>
        </div>
      </div>

      {connectedApp && (
        <div
          className="card-panel"
          style={{
            marginBottom: "18px",
            padding: "12px 18px",
            background: "#eff6ff",
            borderColor: "#bfdbfe",
            color: "#1E3A8A",
            fontSize: "0.86rem",
            fontWeight: 500,
          }}
        >
          Opened preview for <strong>{connectedApp}</strong>.
        </div>
      )}

      <div className="apps-grid">
        {ecosystemApps.map((app) => (
          <div className="app-card" key={app.name}>
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "14px",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: app.bg,
                    color: app.color,
                  }}
                >
                  {app.icon}
                </div>
                <span
                  className="badge-pill badge-cnc"
                  style={{ fontSize: "0.7rem" }}
                >
                  {app.category}
                </span>
              </div>
              <h4 style={{ margin: "0 0 6px", fontSize: "1rem" }}>
                {app.name}
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.83rem",
                  color: "#64748b",
                  lineHeight: 1.55,
                }}
              >
                {app.description}
              </p>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              style={{ width: "100%" }}
              onClick={() => setConnectedApp(app.name)}
            >
              {connectedApp === app.name ? "Opened" : `Open ${app.name}`}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Apps;
