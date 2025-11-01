import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  orderItems: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      name: String,
      qty: Number,
      price: Number
    }
  ],
  totalPrice: { type: Number, required: true },
  status: { type: String, default: "en attente" },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
