import React, { useState, useEffect } from "react";
import ColorArray from "./components/ColorArray";
import Controls from "./components/Controls";
import BoxGrid from "./components/BoxGrid";

const colorsArray = ["red", "yellow", "green", "blue", "pink", "grey"];

function App() {
  const [colors, setColors] = useState(colorsArray);
  const [boxes, setBoxes] = useState([{ color: randomColor(), id: 1 }]);
  const [mailSent, setMailSent] = useState(false);

  function randomColor() {
    return colorsArray[Math.floor(Math.random() * colorsArray.length)];
  }

  // Scheduler: doubles boxes every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBoxes(prev => {
        if (prev.length >= 16) return prev;

        const newBoxes = [];
        for (let i = 0; i < prev.length; i++) {
          newBoxes.push({ color: randomColor(), height: 40, width: 100, id: Date.now() + i });
        }

        const updatedBoxes = [...prev, ...newBoxes];

        // Store new boxes in DB
        fetch("http://localhost:8000/api/boxes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newBoxes),
        });

        return updatedBoxes;
      });
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Mail notification effect
  useEffect(() => {
    if (boxes.length >= 16 && !mailSent) {
      setMailSent(true);
      fetch("http://localhost:8000/api/send-email", { method: "POST" })
        .then(res => res.json())
        .then(data => console.log("Mail sent:", data))
        .catch(err => console.error(err));
    }
  }, [boxes, mailSent]);

  // Shuffle colors
  const shuffleColors = () => {
    setColors([...colors].sort(() => Math.random() - 0.5));
  };

  // Sort boxes by colors array
  const sortBoxes = () => {
    setBoxes(prev =>
      [...prev].sort((a, b) => colors.indexOf(a.color) - colors.indexOf(b.color))
    );
  };

  // General styles
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#d4ffd0ff",
    minHeight: "100vh",
    transition: "all 0.3s ease-in-out",
  };

  const headingStyle = {
    margin: "10px 0",
    color: "#333",
    textShadow: "0px 1px 2px rgba(0,0,0,0.1)",
    fontWeight: "600",
  };

  const mailStyle = {
    color: "green",
    fontWeight: "bold",
    marginTop: "20px",
    animation: "fadeIn 1s ease-in-out",
  };

  const fadeInAnimation = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;

  return (
    <div style={containerStyle}>
      <style>{fadeInAnimation}</style>
      <h2 style={headingStyle}>Boxes Scheduler</h2>
      <h3 style={{ ...headingStyle, fontWeight: "500" }}>Total Boxes: {boxes.length}</h3>
      <ColorArray colors={colors}/>
      <Controls 
        onShuffle={shuffleColors} 
        onSort={sortBoxes} 
        style={{ 
          display: "flex", 
          gap: "15px", 
          margin: "20px 0" 
        }}
      />
      <BoxGrid boxes={boxes} />
      {mailSent && <p style={mailStyle}>Mail sent successfully!</p>}
    </div>
  );
}

export default App;
