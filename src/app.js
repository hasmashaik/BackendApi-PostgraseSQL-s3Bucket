const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();

const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 🔥 VERY IMPORTANT LINE
app.use("/api", categoryRoutes);

app.get("/", (req, res) => {
  res.send("API is running");
});

module.exports = app;
