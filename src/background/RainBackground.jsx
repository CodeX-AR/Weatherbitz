import React from "react";
import "./RainBackground.css";

const RainBackground = () => {
  const drops = Array.from({ length: 100 }, (_, i) => {
    const left = `${Math.random() * 100}vw`;
    const duration = `${0.5 + Math.random() * 1.5}s`;
    const delay = `${Math.random() * 2}s`;

    return (
      <div
        className="raindrop"
        key={i}
        style={{
          left,
          animationDuration: duration,
          animationDelay: delay,
        }}
      />
    );
  });

  return <div className="rain-background">{drops}</div>;
};

export default RainBackground;
