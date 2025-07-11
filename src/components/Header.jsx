// holds the app name, theme toggle, temperature measurement toggle
import React, { useState } from "react";
import "./Header.css";
import { Cloud, MoonStar, Search } from "lucide-react";

const Header = ({ darkModeToggle, isCelsius, onUnitToggle, onSearch }) => {
    const [city, setCity] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && city.trim() !== "") {
            onSearch(city.trim());
            setCity(""); // Clear the input
        }
    };

    return (
        <header className="header">
            <div class="logo">
                <span className="prompt">&gt;</span>
                <Cloud size={28} strokeWidth={2.4} className="cloud-icon" />
                <h2>Weatherbitz</h2>
            </div>

            <div className="header-controls">
                <div className="search">

                    <input className="search-input"
                        type="text"
                        placeholder="Search city..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onKeyDown={handleKeyDown}

                    />
                    <button className="search-button"
                        onClick={() => {
                            if (city.trim() !== "") {
                                onSearch(city.trim());
                                setCity("");
                            }
                        }}
                    >
                        <Search size={16} />
                    </button>
                </div>

                <button className="dark-mode-toggle" onClick={darkModeToggle}>
                    <MoonStar size={20} />
                </button>


                <div className="unit-toggle">
                    <button onClick={onUnitToggle}>
                        {isCelsius ? '°C' : '°F'}
                    </button>
                </div>
            </div>

        </header>

    );
};

export default Header;