import {
  createBookingService,
  getUserBookingsService,
  getAllBookingsService,
  updateBookingStatusService,
} from "../services/bookingService.js";

export const createBooking = async (req, res) => {
  try {
    const booking = await createBookingService(req.body, req.user._id);
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await getUserBookingsService(req.user._id);
    res.status(200).json(bookings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await getAllBookingsService();
    res.status(200).json(bookings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await updateBookingStatusService(req.params.id, status);
    res.status(200).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
