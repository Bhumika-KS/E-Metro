const express = require("express");
const Station = require("../models/Station");

const router = express.Router();

// Get all stations
router.get("/", async (req, res) => {
  try {
    const stations = await Station.find().sort({ order: 1 });

    res.json(stations);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch stations",
      error: error.message
    });
  }
});

// Add a station
router.post("/", async (req, res) => {
  try {
    const { name, code, line, order } = req.body;

    if (!name || !code || !line || order === undefined) {
      return res.status(400).json({
        message: "Please provide all station details"
      });
    }

    const station = await Station.create({
      name,
      code,
      line,
      order
    });

    res.status(201).json({
      message: "Station added successfully",
      station
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add station",
      error: error.message
    });
  }
});

module.exports = router;