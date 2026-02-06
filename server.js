import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dishRoutes from "./routes/dishRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
const uri = "mongodb+srv://stassybett424_db_user:ZYp1ejIPSyBCxcA2@cluster0.htbsz1j.mongodb.net/kitchendb";

mongoose
  .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((error) => console.error("❌ MongoDB connection failed:", error));

// Routes
app.use("/api/dishes", dishRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🍽️ Backend is running...");
});

// Server listen
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
