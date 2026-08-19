const express = require("express");
const Ticket = require("../models/Ticket");

const router = express.Router();

// Create a new ticket
router.post("/book", async (req, res) => {
  try {
    const {
      userId,
      source,
      destination,
      passengers,
      journeyDate,
      fare,
    } = req.body;

    if (
      !userId ||
      !source ||
      !destination ||
      !passengers ||
      !journeyDate ||
      fare === undefined
    ) {
      return res.status(400).json({
        message: "Please provide all required details",
      });
    }

    if (source === destination) {
      return res.status(400).json({
        message: "Source and destination cannot be the same",
      });
    }

    const bookingId =
      "EM" +
      Date.now().toString().slice(-8) +
      Math.floor(Math.random() * 1000);

    const ticket = await Ticket.create({
      userId,
      source,
      destination,
      passengers,
      journeyDate,
      fare,
      bookingId,
    });

    res.status(201).json({
      message: "Ticket booked successfully",
      ticket,
    });
  } catch (error) {
    console.error("Ticket booking error:", error);

    res.status(500).json({
      message: "Failed to book ticket",
      error: error.message,
    });
  }
});

// Get tickets of a user
router.get("/user/:userId", async (req, res) => {
  try {
    const tickets = await Ticket.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    console.error("Get tickets error:", error);

    res.status(500).json({
      message: "Failed to fetch tickets",
      error: error.message,
    });
  }
});

module.exports = router;