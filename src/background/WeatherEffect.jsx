import React from "react";
import "./WeatherEffect.css";

const WeatherEffect = ({ type }) => {
  const particleCount = 100;

  const generateParticles = () => {
    return Array.from({ length: particleCount }, (_, i) => {
      const left = `${Math.random() * 100}vw`;

      let style = {
        left,
      };

      switch (type) {
        case "rain":
          style = {
            ...style,
            width: "2px",
            height: "15px",
            background: "rgba(0, 120, 220, 0.3)",
            animationDuration: `${2 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 3}s`,
          };
          break;

        case "snow":
          style = {
            ...style,
            width: "8px",
            height: "8px",
            background: "rgba(200, 220, 255, 0.9)",
            borderRadius: "50%",
            opacity: 1,
            animationDuration: `${3.5 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 3}s`,
          };
          break;


        default:
          return null; 
      }

      return <div className="particle" key={i} style={style} />;
    });
  };

  return (
    <div className={`weather-effect ${type}`}>
      {generateParticles()}
    </div>
  );
};

export default WeatherEffect;
