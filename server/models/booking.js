import mongoose from "mongoose";
import { BOOKING_STATUS } from "../enums/bookingStatus.js";

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    vehicleType: String,
    issueDescription: String,
    preferredDate: Date,
    location: String,
    status: {
      type: String,
      enum: Object.values(BOOKING_STATUS),
      default: BOOKING_STATUS.PENDING,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
