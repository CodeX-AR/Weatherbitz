import React from "react";
import "./TipCard.css";

const tips = [
  "Grab an umbrella 🌂",
  "It’s a hoodie day 🧥",
  "Don't forget sunscreen ☀️",
  "Layer up, it’s chilly ❄️",
  "Hydrate! 💧"
];

const TipCard = () => {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <div className="tip-card">
      <h4>Today's Tip</h4>
      <p>{randomTip}</p>
    </div>
  );
};

export default TipCard;
