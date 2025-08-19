const express = require("express");
const { getCurrentWeather,
        getHourlyForecast,
        getDailyForecast,
        getUVIndex,
        getAQI} = require("../controller/weatherController");

const router = express.Router();

router.get("/current", getCurrentWeather);
router.get("/daily", getDailyForecast);
router.get("/hourly", getHourlyForecast);
router.get("/uv", getUVIndex);
router.get("/aqi", getAQI);


module.exports = router;
