import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { formatCurrency } from "../utils/formatCurrency";

// Small Chart.js line chart showing the last ~30 price ticks for the selected stock.
const PriceHistoryChart = ({ stock }) => {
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
    if (!stock || !canvasRef.current) return;

    const history = Array.isArray(stock.history) ? stock.history : [];
    const labels = history.map((tick) => tick.time);
    const values = history.map((tick) => tick.price);

    const lineColor = stock.isDown ? "#dc2626" : "#16a34a";
    const fillColor = stock.isDown
      ? "rgba(220, 38, 38, 0.10)"
      : "rgba(22, 163, 74, 0.10)";

    if (chartRef.current) {
      const chart = chartRef.current;
      chart.data.labels = labels;
      chart.data.datasets[0].label = stock.name;
      chart.data.datasets[0].data = values;
      chart.data.datasets[0].borderColor = lineColor;
      chart.data.datasets[0].backgroundColor = fillColor;
      chart.update("none");
      return;
    }

    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: stock.name,
            data: values,
            borderColor: lineColor,
            backgroundColor: fillColor,
            borderWidth: 2,
            fill: true,
            tension: 0.25,
            pointRadius: 0,
            pointHoverRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: {
          mode: "index",
          intersect: false,
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => `₹${Number(context.parsed.y).toFixed(2)}`,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              maxTicksLimit: 5,
              color: "#7c8798",
              font: { size: 10 },
            },
            grid: { display: false },
          },
          y: {
            ticks: {
              maxTicksLimit: 4,
              color: "#7c8798",
              font: { size: 10 },
              callback: (value) => `₹${value}`,
            },
            grid: {
              color: "#f1f5f9",
            },
          },
        },
      },
    });
  }, [stock]);

  if (!stock) {
    return null;
  }

  const sign = stock.change >= 0 ? "+" : "";

  return (
    <div className="watchlist-chart-card">
      <div className="watchlist-chart-header">
        <div>
          <span className="watchlist-chart-symbol">{stock.name}</span>
          <span className="watchlist-chart-subtitle">Last {stock.history?.length || 0} ticks</span>
        </div>
        <div className={`watchlist-chart-price ${stock.isDown ? "down" : "up"}`}>
          <strong>{formatCurrency(stock.price)}</strong>
          <span>
            {sign}
            {stock.change.toFixed(2)} ({sign}
            {stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>
      <div className="watchlist-chart-canvas-wrap">
        <canvas ref={canvasRef} aria-label={`${stock.name} price history chart`} />
      </div>
    </div>
  );
};

export default PriceHistoryChart;
