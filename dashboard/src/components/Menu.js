import React from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Orders", path: "/orders" },
  { label: "Holdings", path: "/holdings" },
  { label: "Positions", path: "/positions" },
  { label: "Funds", path: "/funds" },
  { label: "Apps", path: "/apps" },
];

const Menu = ({ user, onLogout }) => {
  const location = useLocation();

  return (
    <div className="menu-container">
      <Link className="brand-link" to="/">
        <img src="logo.png" alt="TradeLite" />
        <span>Kite</span>
      </Link>

      <div className="menus">
        <nav aria-label="Main navigation">
          <ul>
            {navItems.map((item) => {
              const isSelected = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`menu-link ${isSelected ? "selected" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="menu-divider" aria-hidden="true" />

        <div className="profile">
          <div className="avatar" title={user.email}>
            {user.username.slice(0, 2).toUpperCase()}
          </div>
          <p className="username">{user.username}</p>
          <button className="logout-button" type="button" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
