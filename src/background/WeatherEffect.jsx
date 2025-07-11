import React from "react";
import "./WeatherEffect.css";

const WeatherEffect = ({ type }) => {
  const particleCount = 100;

  const generateParticles = () => {
    return Array.from({ length: particleCount }, (_, i) => {
      const left = `${Math.random() * 100}vw`;
      const duration = `${2 + Math.random() * 3}s`;
      const delay = `${Math.random() * 3}s`;

      let style = {
        left,
        animationDuration: duration,
        animationDelay: delay,
      };

      switch (type) {
        case "rain":
          style = {
            ...style,
            width: "2px",
            height: "15px",
            background: "rgba(0, 120, 220, 0.3)",
          };
          break;

        case "snow":
          style = {
            ...style,
            width: "6px",
            height: "6px",
            background: "white",
            borderRadius: "50%",
            opacity: 0.8,
          };
          break;

        case "cloudy":
          style = {
            ...style,
            width: "60px",
            height: "30px",
            background: "#d3d3d3",
            borderRadius: "50%",
            boxShadow: "20px 0 #d3d3d3, 40px 0 #d3d3d3",
          };
          break;

        case "fog":
          style = {
            ...style,
            width: "100%",
            height: "50px",
            background: "rgba(200, 200, 200, 0.1)",
            filter: "blur(10px)",
          };
          break;

        case "windy":
          style = {
            ...style,
            width: "60px",
            height: "3px",
            background: "rgba(180, 180, 255, 0.4)",
            borderRadius: "2px",
          };
          break;

        default:
          style = {
            ...style,
            width: "6px",
            height: "6px",
            background: "white",
          };
      }

      return <div className="particle" key={i} style={style} />;
    });
  };

  return (
    <div className={`weather-effect ${type}`}>
      {generateParticles()}
      {type === "sunny" && <div className="sun-overlay" />}
      {type === "thunderstorm" && <div className="lightning-overlay" />}
      {type === "hot" && <div className="heatwave-overlay" />}
    </div>
  );
};

export default WeatherEffect;
