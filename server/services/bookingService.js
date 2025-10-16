import Booking from "../models/booking.js";

export const createBookingService = async (data, userId) => {
  const booking = await Booking.create({ ...data, userId });
  return booking;
};

export const getUserBookingsService = async (userId) => {
  return await Booking.find({ userId });
};

export const getAllBookingsService = async () => {
  return await Booking.find().populate("userId", "name email");
};

export const updateBookingStatusService = async (bookingId, status) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new Error("Booking not found");

  booking.status = status;
  await booking.save();
  return booking;
};
