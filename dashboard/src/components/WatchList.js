import React, { useState, useContext } from "react";
import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  SearchOutlined,
} from "@mui/icons-material";
import GeneralContext from "./GeneralContext";
import { watchlist } from "../data/data";

const WatchList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filteredWatchlist = watchlist.filter((stock) => {
    const matchesSearch = stock.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    if (!matchesSearch) return false;
    if (filter === "GAINERS") return !stock.isDown;
    if (filter === "LOSERS") return stock.isDown;
    return true;
  });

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
          {filteredWatchlist.length} / {watchlist.length}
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
      </div>

      <ul className="list">
        {filteredWatchlist.length === 0 ? (
          <li className="watchlist-empty">
            No instruments match &ldquo;{searchQuery}&rdquo;
          </li>
        ) : (
          filteredWatchlist.map((stock) => (
            <WatchListItem stock={stock} key={stock.name} />
          ))
        )}
      </ul>
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
    >
      <div className="item">
        <p className={`item-name ${stock.isDown ? "down" : "up"}`}>
          {stock.name}
        </p>
        <div className="item-info">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" fontSize="small" />
          ) : (
            <KeyboardArrowUp className="up" fontSize="small" />
          )}
          <span className={`price ${stock.isDown ? "down" : "up"}`}>
            ₹{stock.price.toFixed(2)}
          </span>
        </div>
      </div>
      {showWatchlistActions && (
        <WatchListActions uid={stock.name} price={stock.price} />
      )}
    </li>
  );
};

const WatchListActions = ({ uid, price }) => {
  const { openBuyWindow, openSellWindow } = useContext(GeneralContext);

  return (
    <span className="actions">
      <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
        <button
          type="button"
          className="buy"
          onClick={() => openBuyWindow(uid, price)}
        >
          B
        </button>
      </Tooltip>
      <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
        <button
          type="button"
          className="sell"
          onClick={() => openSellWindow(uid, price)}
        >
          S
        </button>
      </Tooltip>
      <Tooltip
        title={`LTP: ₹${price.toFixed(2)}`}
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button type="button" className="action" aria-label="Price snapshot">
          <BarChartOutlined className="icon" />
        </button>
      </Tooltip>
    </span>
  );
};
