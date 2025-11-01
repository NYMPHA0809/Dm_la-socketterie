import User from "../models/User.js";
import Product from "../models/Product.js";

// GET /api/admin/users
export const getAllUsers = async (req,res) => {
  const users = await User.find();
  res.json(users);
};

// GET /api/admin/products
export const getAllProducts = async (req,res) => {
  const products = await Product.find();
  res.json(products);
};
