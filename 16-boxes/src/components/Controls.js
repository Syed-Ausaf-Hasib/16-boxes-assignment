import React from "react";

export default function Controls({ onShuffle, onSort }) {
  const buttonStyle = {
    backgroundColor: "#4A90E2",
    color: "white",
    border: "none",
    padding: "10px 20px",
    fontWeight: 500,
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const buttonHoverStyle = {
    backgroundColor: "#357ABD",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
    transform: "translateY(-2px)",
  };

  const [hovered, setHovered] = React.useState({ shuffle: false, sort: false });

  return (
    <div style={{ marginBottom: "20px" }}>
      <button
        style={hovered.shuffle ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
        onMouseEnter={() => setHovered(prev => ({ ...prev, shuffle: true }))}
        onMouseLeave={() => setHovered(prev => ({ ...prev, shuffle: false }))}
        onClick={onShuffle}
      >
        Shuffle Colours
      </button>
      <button
        style={{
          marginLeft: "10px",
          ...(hovered.sort ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle),
        }}
        onMouseEnter={() => setHovered(prev => ({ ...prev, sort: true }))}
        onMouseLeave={() => setHovered(prev => ({ ...prev, sort: false }))}
        onClick={onSort}
      >
        Sort Boxes
      </button>
    </div>
  );
}
