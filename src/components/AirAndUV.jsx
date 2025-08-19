import React from "react";
import "./AirAndUV.css";
import { CloudFog, AlertTriangle, Activity, Sun } from "lucide-react";

const AirAndUV = ({ airData, uvValue }) => {
  if (!airData || uvValue == null) return null;

  const { aqi, pm25, pm10, co, no2, o3 } = airData;

  const getAqiStatus = (aqi) => {
    if (aqi <= 50) return { label: "Good", icon: <Activity size={20} /> };
    if (aqi <= 100) return { label: "Moderate", icon: <AlertTriangle size={20} /> };
    return { label: "Unhealthy", icon: <CloudFog size={20} /> };
  };

  const getUVStatus = (uv) => {
    if (uv <= 2) return "Low";
    if (uv <= 5) return "Moderate";
    if (uv <= 7) return "High";
    if (uv > 7) return "Very High";
    return "Unknown";
  };

  const aqiStatus = getAqiStatus(aqi);
  const uvStatus = getUVStatus(uvValue);

  return (
    <div className="air-uv-card">
      <div className="air-uv-main">

        {/* AQI Section */}
        <div className="air-aqi">
          <span className="label">AQI:</span>
          <span className="aqi-value">{aqi}</span>
          <span className="aqi-label">{aqiStatus.label}</span>
          {aqiStatus.icon}
        </div>

        {/* UV Section */}
        <div className="uv-info">
          <span className="label">UV Index:</span>
          <span className="uv-value">{uvValue}</span>
          <span className="uv-status">{uvStatus}</span>
          <Sun size={20} />
        </div>
      </div>

      {/* AQI Details */}
      <div className="air-details">
        <div className="air-detail-line">
          <span className="detail-label">PM2.5:</span>
          <span className="detail-value">{pm25}</span>
        </div>

        <div className="air-detail-line">
          <span className="detail-label">PM10:</span>
          <span className="detail-value">{pm10}</span>
        </div>

        <div className="air-detail-line">
          <span className="detail-label">CO:</span>
          <span className="detail-value">{co}</span>
        </div>

        <div className="air-detail-line">
          <span className="detail-label">NO₂:</span>
          <span className="detail-value">{no2}</span>
        </div>

        <div className="air-detail-line">
          <span className="detail-label">O₃:</span>
          <span className="detail-value">{o3}</span>
        </div>
      </div>
    </div>
  );
};

export default AirAndUV;
