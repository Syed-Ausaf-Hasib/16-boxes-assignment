import React from "react";

export default function ColorArray({ colors }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "20px auto",
        padding: "15px 25px",
        borderRadius: "10px",
        backgroundColor: "#d4ffd0ff",
        boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        maxWidth: "500px",
      }}
    >
      <h3
        style={{
          margin: "0 0 10px 0",
          fontSize: "1.3rem",
          color: "#333",
          animation: "fadeIn 0.5s ease forwards",
        }}
      >
        Colors Array:
      </h3>
      <p
        style={{
          margin: 0,
          fontSize: "1rem",
          color: "#555",
          animation: "fadeIn 0.7s ease forwards",
        }}
      >
        {colors.join(", ")}
      </p>

      {/* Add keyframes for fade-in animation */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-5px); }
            100% { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}
