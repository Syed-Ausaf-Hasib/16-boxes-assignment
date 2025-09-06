import React from "react";

export default function BoxGrid({ boxes }) {
  const gridStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    // gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
    gap: "15px",
    marginTop: "20px",
    width: "80%",
    maxWidth: "1000px",
  };

  const boxStyle = {
    height: "40px",
    width: "100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "500",
    borderRadius: "8px",
    transition: "all 0.5s ease-in-out",
    transform: "scale(0)",
    opacity: 0,
    animation: "fadeScaleIn 0.5s forwards",
  };

  const fadeScaleIn = `
    @keyframes fadeScaleIn {
      from { opacity: 0; transform: scale(0); }
      to { opacity: 1; transform: scale(1); }
    }
  `;

  return (
    <div style={gridStyle}>
      <style>{fadeScaleIn}</style>
      {boxes.map((box) => (
        <div key={box.id} style={{ ...boxStyle, backgroundColor: box.color }}>
          {box.color}
        </div>
      ))}
    </div>
  );
}
