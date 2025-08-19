import React from "react";
import "./TipCard.css";
import weatherTips from "../utils/weatherTips";
import weatherCode from "../utils/weatherCode";


const TipCard = ({ description }) => {
  if (!description) return null;

  let code = description.weather[0].description;
  let desc = weatherCode[code] || "Rain";

  const fallbackTip = "Have a great day no matter the weather! 😊";

  // Find best match from the tips
  const key = Object.keys(weatherTips).find((w) =>
    desc?.toLowerCase().includes(w.toLowerCase())
  );

  const tip = weatherTips[key] || fallbackTip;

  return (
    <div className="tip-card">
      <h4>Today's Tip</h4>
      <p>{tip}</p>
    </div>
  );
};

export default TipCard;
