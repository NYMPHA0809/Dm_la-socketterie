import express from "express";
import { getProducts, getProductById, createProduct } from "../controllers/productController.js";
const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", createProduct); // later protect with admin middleware

export default router;
