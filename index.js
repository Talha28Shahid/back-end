// index.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./server/config/db.js";
import authRoutes from "./server/routes/authRoutes.js";
import bookingRoutes from "./server/routes/bookingRoutes.js";
import userRoutes from "./server/routes/userRoutes.js";
import seedAdmin from "./server/seed/seed.js";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();
connectDB();
await seedAdmin();

const PORT = process.env.PORT;

// Middleware
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

//Routes
app.use("/api/auth", authRoutes); // Handles login/register
app.use("/api/bookings", bookingRoutes); // Handles booking creation/view/update
app.use("/api/users", userRoutes); // Handles user list and manager creation/deletion

app.get("/", (req, res) => res.send("Service Booking API is running..."));

// Handle not found routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
