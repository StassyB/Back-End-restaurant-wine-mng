import mongoose from "mongoose";
import dotenv from "dotenv";
import Dish from "./models/dish.js";

dotenv.config();

const dishes = [
  { name: "Grilled Salmon", category: "Seafood", price: 1800, rating: 4.5 },
  { name: "Beef Steak", category: "Main Course", price: 2200, rating: 4.8 },
  { name: "Caesar Salad", category: "Salad", price: 850, rating: 4.1 },
  { name: "Cabernet Sauvignon", category: "Wine", price: 3200, rating: 4.9 },
  { name: "Chardonnay", category: "Wine", price: 2800, rating: 4.7 },
  { name: "Prawn Pasta", category: "Seafood", price: 1950, rating: 4.6 },
  { name: "Margarita Pizza", category: "Main Course", price: 1400, rating: 4.3 },
  { name: "Greek Salad", category: "Salad", price: 950, rating: 4.2 },
];

const seedDB = async () => {
  try {
    const uri = "mongodb+srv://stassybett424_db_user:ZYp1ejIPSyBCxcA2@cluster0.htbsz1j.mongodb.net/kitchendb";

    await mongoose.connect(uri);
    console.log("MongoDB connected");

    // Clear existing dishes
    await Dish.deleteMany({});
    console.log("Old dishes removed");

    // Insert seed dishes
    await Dish.insertMany(dishes);
    console.log("Dishes seeded successfully");

    mongoose.connection.close();
    console.log("MongoDB connection closed");
  } catch (err) {
    console.error(err);
  }
};

seedDB();
