import Order from "../models/Order.js";

// POST /api/orders
export const createOrder = async (req,res) => {
  const { orderItems, totalPrice, userId } = req.body;
  if(orderItems.length === 0) return res.status(400).json({ message: "Aucun produit dans la commande" });
  const order = new Order({ user: userId, orderItems, totalPrice });
  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
};
