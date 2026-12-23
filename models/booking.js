import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  }
});

bookingSchema.index(
  { event: 1, email: 1 },
  { unique: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;