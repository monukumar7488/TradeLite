import React from "react";
import Menu from "./Menu";

const TopBar = ({ user, onLogout }) => {
  return (
    <header className="topbar-container">
      <div className="indices-container">
        <div className="index-ticker">
          <span className="index-name">NIFTY 50</span>
          <span className="index-points up">24,618.40</span>
          <span className="index-change">+118.25 (+0.48%)</span>
        </div>
        <div className="index-ticker">
          <span className="index-name">SENSEX</span>
          <span className="index-points up">81,245.15</span>
          <span className="index-change">+294.60 (+0.36%)</span>
        </div>
      </div>

      <Menu user={user} onLogout={onLogout} />
    </header>
  );
};

export default TopBar;
