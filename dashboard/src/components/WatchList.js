import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  SearchOutlined,
} from "@mui/icons-material";
import GeneralContext from "./GeneralContext";
import PriceHistoryChart from "./PriceHistoryChart";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
const POLL_INTERVAL_MS = 2500;

const WatchList = () => {
  const [stocks, setStocks] = useState([]);
  const [selectedSymbol, setSelectedSymbol] = useState("RELIANCE");
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchPrices = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/prices`, {
          withCredentials: true,
        });
        if (!isMounted) return;

        const livePrices = Array.isArray(data?.prices) ? data.prices : [];
        setStocks(livePrices);
        setError("");
        setLoading(false);

        if (livePrices.length > 0) {
          setSelectedSymbol((current) =>
            livePrices.some((s) => s.name === current) ? current : livePrices[0].name
          );
        }
      } catch (err) {
        if (!isMounted) return;
        setError("Unable to load live prices.");
        setLoading(false);
      }
    };

    fetchPrices();
    const timer = setInterval(fetchPrices, POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, []);

  const filteredWatchlist = stocks.filter((stock) => {
    const matchesSearch = stock.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    if (!matchesSearch) return false;
    if (filter === "GAINERS") return !stock.isDown;
    if (filter === "LOSERS") return stock.isDown;
    return true;
  });

  const selectedStock =
    stocks.find((stock) => stock.name === selectedSymbol) || stocks[0] || null;

  return (
    <aside className="watchlist-container" aria-label="Market Watchlist">
      <div className="search-container">
        <SearchOutlined className="search-icon" />
        <input
          type="text"
          name="search"
          id="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search eg: infy, tcs, reliance..."
          className="search"
          aria-label="Search watchlist stocks"
        />
        <span className="counts">
          {filteredWatchlist.length} / {stocks.length}
        </span>
      </div>

      <div className="watchlist-filters" role="tablist" aria-label="Watchlist filter">
        {[
          { key: "ALL", label: "All" },
          { key: "GAINERS", label: "Gainers" },
          { key: "LOSERS", label: "Losers" },
        ].map((chip) => (
          <button
            key={chip.key}
            type="button"
            className={`filter-chip ${filter === chip.key ? "active" : ""}`}
            onClick={() => setFilter(chip.key)}
          >
            {chip.label}
          </button>
        ))}
        <span className="live-indicator" title="Simulating live ticks every 2.5s">
          <span className="live-dot" />
          LIVE
        </span>
      </div>

      <ul className="list">
        {loading ? (
          <li className="watchlist-empty">Loading live market prices...</li>
        ) : error ? (
          <li className="watchlist-empty" style={{ color: "#dc2626" }}>
            {error}
          </li>
        ) : filteredWatchlist.length === 0 ? (
          <li className="watchlist-empty">
            No instruments match &ldquo;{searchQuery}&rdquo;
          </li>
        ) : (
          filteredWatchlist.map((stock) => (
            <WatchListItem
              stock={stock}
              key={stock.name}
              isSelected={selectedStock?.name === stock.name}
              onSelect={() => setSelectedSymbol(stock.name)}
            />
          ))
        )}
      </ul>

      <PriceHistoryChart stock={selectedStock} />
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock, isSelected, onSelect }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);
  const directionClass = stock.isDown ? "down" : "up";
  const sign = stock.change >= 0 ? "+" : "";

  return (
    <li
      className={isSelected ? "watchlist-item-selected" : ""}
      onClick={onSelect}
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
    >
      <div className="item">
        <p className={`item-name ${directionClass}`}>{stock.name}</p>
        <div className="item-info">
          <span className={`change ${directionClass}`}>
            {sign}
            {stock.change.toFixed(2)} ({sign}
            {stock.changePercent.toFixed(2)}%)
          </span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" fontSize="small" />
          ) : (
            <KeyboardArrowUp className="up" fontSize="small" />
          )}
          <span className={`price ${directionClass}`}>
            ₹{stock.price.toFixed(2)}
          </span>
        </div>
      </div>
      {showWatchlistActions && (
        <WatchListActions
          uid={stock.name}
          price={stock.price}
          onSelect={onSelect}
        />
      )}
    </li>
  );
};

const WatchListActions = ({ uid, price, onSelect }) => {
  const { openBuyWindow, openSellWindow } = useContext(GeneralContext);

  return (
    <span className="actions">
      <Tooltip title="Buy (B)" placement="top" arrow slots={{ transition: Grow }}>
        <button
          type="button"
          className="buy"
          onClick={(e) => {
            e.stopPropagation();
            openBuyWindow(uid, price);
          }}
        >
          B
        </button>
      </Tooltip>
      <Tooltip title="Sell (S)" placement="top" arrow slots={{ transition: Grow }}>
        <button
          type="button"
          className="sell"
          onClick={(e) => {
            e.stopPropagation();
            openSellWindow(uid, price);
          }}
        >
          S
        </button>
      </Tooltip>
      <Tooltip
        title={`View ${uid} chart (LTP: ₹${price.toFixed(2)})`}
        placement="top"
        arrow
        slots={{ transition: Grow }}
      >
        <button
          type="button"
          className="action"
          aria-label={`View ${uid} price chart`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
        >
          <BarChartOutlined className="icon" />
        </button>
      </Tooltip>
    </span>
  );
};
