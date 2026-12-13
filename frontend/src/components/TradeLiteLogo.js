import React from "react";

// Reusable TradeLite SVG logo (upward chart arrow in #1E3A8A + brand text)
function TradeLiteLogo({ size = 26, showText = true }) {
  return (
    <span
      className="d-inline-flex align-items-center gap-2"
      style={{ flexShrink: 0 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="9" fill="#1E3A8A" />
        <path
          d="M8 24L14.5 17.5L19.5 21.5L28 12"
          stroke="#FFFFFF"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 12H28V17.5"
          stroke="#FFFFFF"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span
          style={{
            fontWeight: 700,
            fontSize: "1.1rem",
            letterSpacing: "-0.02em",
            color: "#1E3A8A",
            lineHeight: 1,
          }}
        >
          TradeLite
        </span>
      )}
    </span>
  );
}

export default TradeLiteLogo;
