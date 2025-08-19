// holds the app name, theme toggle, temperature measurement toggle
import React, { useState, useEffect, useRef } from "react";
import "./Header.css";
import { Cloud, MoonStar, Search } from "lucide-react";
import getCitySuggestions from "../utils/geoCity";
import useDebounce from "../hooks/useDebounce";
import { DEFAULT_LOCATION } from "../utils/defaultCity";

const Header = ({ darkModeToggle, isCelsius, onUnitToggle, onSearch }) => {
    const [cityInput, setCity] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [isDropdownVisible, setDropdownVisible] = useState(false);
    const dropdownRef = useRef(null);

    // Debounce query so API isn’t called on every keystroke
    const debouncedQuery = useDebounce(cityInput, 500);


    useEffect(() => {
        if (!debouncedQuery) {
            setSuggestions([]);
            return;
        }

        const fetchSuggestions = async () => {
            try {
                const results = await getCitySuggestions(debouncedQuery);
                setSuggestions(results);
            } catch (err) {
                console.error("Suggestion fetch failed:", err);
            }
        };

        fetchSuggestions();
    }, [debouncedQuery]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownVisible(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (cityObj) => {
        setCity("");           // clear input
        setSuggestions([]);     // clear suggestions
        setDropdownVisible(false);
        const selectedCity = {
            name: cityObj.name,
            country: cityObj.country,
            latitude: cityObj.latitude ?? null,
            longitude: cityObj.longitude ?? null,
        };
        console.log("Selected city:", selectedCity);
        onSearch(selectedCity);
    };

    const handleManualSearch = async () => {
        if (!cityInput.trim()) return;


        try {
            const results = await getCitySuggestions(cityInput.trim());
            if (results.length > 0) {
                onSearch(results[0]); // first match with lat/lon
            } else {
                alert("No valid city found. Reverting to default city.");
                onSearch(DEFAULT_LOCATION);
            }
        } catch (err) {
            console.error("Manual search failed:", err);
            alert("An error occurred. Reverting to default city.");
            onSearch(DEFAULT_LOCATION);
        }

        setCity("");
        setSuggestions([]);
        setDropdownVisible(false);
    };


    return (
        <header className="header">
            <div className="logo">
                <span className="prompt">&gt;</span>
                <Cloud size={28} strokeWidth={2.4} className="cloud-icon" />
                <h2>Weatherbitz</h2>
            </div>

            <div className="header-controls">
                <div className="search">

                    <input
                        className="search-input"
                        type="text"
                        placeholder="Search city..."
                        value={cityInput}
                        onChange={(e) => setCity(e.target.value)}
                        onFocus={() => setDropdownVisible(true)}
                    />

                    {isDropdownVisible && suggestions.length > 0 && (
                        <ul className="autocomplete-dropdown">
                            {suggestions.map((city) => (
                                <li key={city.id} onClick={() => handleSelect(city)}>
                                    {city.name}{city.admin1 ? `, ${city.admin1}` : ""}, {city.country}
                                </li>
                            ))}
                        </ul>
                    )}

                    <button className="search-button"
                        onClick={handleManualSearch}>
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