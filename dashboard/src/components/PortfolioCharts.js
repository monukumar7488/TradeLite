import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { PieChartOutlined, BarChartOutlined } from "@mui/icons-material";

const ALLOCATION_COLORS = [
  "#4184f3",
  "#16a34a",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#ff5722",
  "#14b8a6",
  "#6366f1",
  "#64748b",
];

// Doughnut chart showing portfolio allocation by current holding value
export const AllocationDoughnutChart = ({ holdings }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!holdings.length) {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
      return;
    }

    if (!canvasRef.current) return;

    const labels = holdings.map((h) => h.name);
    const values = holdings.map((h) => Math.round(h.curValue * 100) / 100);
    const colors = holdings.map(
      (_, idx) => ALLOCATION_COLORS[idx % ALLOCATION_COLORS.length]
    );

    if (chartRef.current) {
      const chart = chartRef.current;
      chart.data.labels = labels;
      chart.data.datasets[0].data = values;
      chart.data.datasets[0].backgroundColor = colors;
      chart.update("none");
      return;
    }

    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: colors,
            borderColor: "#ffffff",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        cutout: "62%",
        plugins: {
          legend: {
            position: "right",
            labels: {
              boxWidth: 12,
              padding: 12,
              color: "#475569",
              font: { size: 12 },
            },
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const val = Number(context.parsed || 0);
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const pct = total > 0 ? ((val / total) * 100).toFixed(1) : "0.0";
                return `${context.label}: ₹${val.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })} (${pct}%)`;
              },
            },
          },
        },
      },
    });
  }, [holdings]);

  return (
    <div className="card-panel">
      <div className="section-header">
        <h3 className="section-title">
          <PieChartOutlined className="section-icon" />
          Portfolio Allocation
        </h3>
      </div>

      {holdings.length === 0 ? (
        <div className="chart-empty">
          Buy stocks from the watchlist to see your portfolio allocation.
        </div>
      ) : (
        <div className="summary-chart-wrap">
          <canvas ref={canvasRef} aria-label="Portfolio allocation doughnut chart" />
        </div>
      )}
    </div>
  );
};

// Bar chart showing unrealized P&L per holding
export const PnlBarChart = ({ holdings }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!holdings.length) {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
      return;
    }

    if (!canvasRef.current) return;

    const labels = holdings.map((h) => h.name);
    const values = holdings.map((h) => Math.round(h.pnl * 100) / 100);
    const bgColors = values.map((v) =>
      v >= 0 ? "rgba(22, 163, 74, 0.85)" : "rgba(220, 38, 38, 0.85)"
    );
    const borderColors = values.map((v) => (v >= 0 ? "#16a34a" : "#dc2626"));

    if (chartRef.current) {
      const chart = chartRef.current;
      chart.data.labels = labels;
      chart.data.datasets[0].data = values;
      chart.data.datasets[0].backgroundColor = bgColors;
      chart.data.datasets[0].borderColor = borderColors;
      chart.update("none");
      return;
    }

    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Unrealized P&L (₹)",
            data: values,
            backgroundColor: bgColors,
            borderColor: borderColors,
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const val = Number(context.parsed.y || 0);
                const sign = val >= 0 ? "+" : "-";
                return `P&L: ${sign}₹${Math.abs(val).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`;
              },
            },
          },
        },
        scales: {
          x: {
            ticks: { color: "#475569", font: { size: 11 } },
            grid: { display: false },
          },
          y: {
            ticks: {
              color: "#7c8798",
              font: { size: 11 },
              callback: (v) => `₹${v}`,
            },
            grid: { color: "#f1f5f9" },
          },
        },
      },
    });
  }, [holdings]);

  return (
    <div className="card-panel">
      <div className="section-header">
        <h3 className="section-title">
          <BarChartOutlined className="section-icon" />
          Holdings P&amp;L
        </h3>
      </div>

      {holdings.length === 0 ? (
        <div className="chart-empty">
          Unrealized P&amp;L by stock will appear here once you hold shares.
        </div>
      ) : (
        <div className="summary-chart-wrap">
          <canvas ref={canvasRef} aria-label="Holdings P&L bar chart" />
        </div>
      )}
    </div>
  );
};
