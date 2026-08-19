const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    source: {
      type: String,
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    passengers: {
      type: Number,
      required: true,
      min: 1,
    },

    journeyDate: {
      type: String,
      required: true,
    },

    fare: {
      type: Number,
      required: true,
      min: 0,
    },

    bookingId: {
      type: String,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      default: "Booked",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Ticket", ticketSchema); 