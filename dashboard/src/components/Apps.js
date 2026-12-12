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
    name: "Console",
    category: "Portfolio & Tax",
    description:
      "Backoffice reporting hub with P&L statements, tax reports, and account analytics.",
    icon: <AssessmentOutlined />,
    color: "#3b82f6",
    bg: "#eff6ff",
  },
  {
    name: "Coin",
    category: "Mutual Funds",
    description:
      "Commission-free direct mutual funds, SIPs, and sovereign gold bonds in your Demat.",
    icon: <SavingsOutlined />,
    color: "#16a34a",
    bg: "#ecfdf5",
  },
  {
    name: "Sensibull",
    category: "Options",
    description:
      "Options strategy builder, payoff graphs, Greeks, and open interest analysis.",
    icon: <ShowChartOutlined />,
    color: "#f97316",
    bg: "#fff7ed",
  },
  {
    name: "Streak",
    category: "Algo Trading",
    description:
      "Create, backtest, and deploy systematic trading strategies without writing code.",
    icon: <AutoGraphOutlined />,
    color: "#8b5cf6",
    bg: "#f5f3ff",
  },
  {
    name: "smallcase",
    category: "Thematic Baskets",
    description:
      "Invest in diversified portfolios of stocks and ETFs built around ideas and themes.",
    icon: <PieChartOutlined />,
    color: "#0ea5e9",
    bg: "#f0f9ff",
  },
  {
    name: "Kite Connect",
    category: "Developer API",
    description:
      "Simple HTTP/JSON APIs to build custom trading terminals and automated workflows.",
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
          <h2 className="title">Apps &amp; Ecosystem</h2>
          <p className="subtitle">
            Connect partner platforms seamlessly using your TradeLite account
          </p>
        </div>
      </div>

      {connectedApp && (
        <div
          className="card-panel"
          style={{
            marginBottom: "18px",
            padding: "12px 18px",
            background: "#eef5ff",
            borderColor: "#bfdbfe",
            color: "#1d4ed8",
            fontSize: "0.86rem",
            fontWeight: 500,
          }}
        >
          Authorized Single Sign-On session for <strong>{connectedApp}</strong>.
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
              {connectedApp === app.name ? "Connected" : `Launch ${app.name}`}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Apps;
