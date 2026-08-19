const express = require("express");
const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Book a ticket
router.post("/book", authMiddleware, async (req, res) => {
  try {
    const { from, to, passengers, fare } = req.body;

    if (!from || !to || !passengers || fare === undefined) {
      return res.status(400).json({
        message: "All booking details are required",
      });
    }

    if (from === to) {
      return res.status(400).json({
        message: "Starting and destination stations cannot be the same",
      });
    }

    const ticketId =
      "EM" +
      Date.now().toString().slice(-8) +
      Math.floor(Math.random() * 1000);

    const booking = await Booking.create({
      userId: req.user.id,
      from,
      to,
      passengers,
      fare,
      ticketId,
    });

    res.status(201).json({
      message: "Ticket booked successfully",
      booking,
    });
  } catch (error) {
    console.error("Booking error:", error);

    res.status(500).json({
      message: "Failed to book ticket",
      error: error.message,
    });
  }
});

// Get all bookings of logged-in user
router.get("/my-bookings", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.json(bookings);
  } catch (error) {
    console.error("Fetch bookings error:", error);

    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
});

module.exports = router;