import express from "express";
import { getAllUsers, getAllProducts } from "../controllers/adminController.js";
const router = express.Router();

router.get("/users", getAllUsers);
router.get("/products", getAllProducts);

export default router;
