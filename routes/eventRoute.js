import express from "express";
import mongoose from "mongoose";

import Event from "../models/event.js";
import Booking from "../models/booking.js";

const router = express.Router();

// Create Event
router.post("/", async (req, res) => {
  try {
    const { title, date, totalSeats } = req.body;

    if (!title || !date || !totalSeats) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (isNaN(Date.parse(date)) || new Date(date) < new Date()) {
      return res.status(400).json({
        message: "Invalid or past event date"
      });
    }

    if (!Number.isInteger(totalSeats) || totalSeats < 1) {
      return res.status(400).json({
        message: "totalSeats must be a positive integer"
      });
    }

    const event = await Event.create({
      title,
      date,
      totalSeats
    });

    res.status(201).json({
      message: "Event created successfully",
      data: event
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();

    res.status(200).json({
      message: "Events retrieved successfully",
      data: events
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Book a Seat
router.post("/:id/book", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid event ID"
      });
    }

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required"
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: "Invalid email address"
      });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    const existingBooking = await Booking.findOne({
      event: id,
      email: email.toLowerCase()
    });

    if (existingBooking) {
      return res.status(409).json({
        message: "Already booked this event"
      });
    }

    const updatedEvent = await Event.findOneAndUpdate(
      {
        _id: id,
        $expr: {
          $lt: ["$bookedSeats", "$totalSeats"]
        }
      },
      {
        $inc: { bookedSeats: 1 }
      },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(409).json({
        message: "All seats are booked"
      });
    }

    const booking = await Booking.create({
      event: id,
      name,
      email
    });

    res.status(201).json({
      message: "Booking successful",
      data: booking,
      availableSeats: updatedEvent.totalSeats - updatedEvent.bookedSeats
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Already booked this event"
      });
    }

    res.status(500).json({ message: error.message });
  }
});

export default router;