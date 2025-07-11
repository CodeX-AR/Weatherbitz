import React from "react";
import "./SnowEffect.css";

const SnowEffect = () => {
    const flakes = Array.from({ length: 100 }, (_, i) => (
        <div className="snowflake" style={{ left: `${Math.random() * 100}%`, animationDuration: `${3 + Math.random() * 5}s`, animationDelay: `${Math.random() * 3}s` }} key={i}></div>
      ));
    
      return <div className="snow-background">{flakes}</div>;
    };

export default SnowEffect;
