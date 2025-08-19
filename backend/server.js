const express = require("express");
const cors = require("cors");
require("dotenv").config();
const weatherRoutes = require('./routes/weatherRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

//Middlewares
app.use(cors());
app.use(express.json());

//Routes
app.use('/api/weather', weatherRoutes);


app.listen(PORT, () => {
    console.log(`Server Running on PORT: ${PORT}`)
} )