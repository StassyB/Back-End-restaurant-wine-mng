import Dish from "../models/dishModel.js";

// GET all dishes
export const getDishes = async (req, res) => {
  try {
    const dishes = await Dish.find();
    res.json(dishes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST (create) new dish
export const addDish = async (req, res) => {
  try {
    const newDish = new Dish(req.body);
    const savedDish = await newDish.save();
    res.status(201).json(savedDish);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT (update) dish by ID
export const updateDish = async (req, res) => {
  try {
    const updatedDish = await Dish.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedDish);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE dish by ID
export const deleteDish = async (req, res) => {
  try {
    await Dish.findByIdAndDelete(req.params.id);
    res.json({ message: "Dish deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
