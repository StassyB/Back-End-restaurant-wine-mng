import mongoose from "mongoose";

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
}, { timestamps: true });

const Dish = mongoose.model("Dish", dishSchema);

export default Dish;
