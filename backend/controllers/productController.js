import Product from "../models/Product.js";

// GET /api/products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if(product) res.json(product);
    else res.status(404).json({ message: "Produit non trouvé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/products (admin only)
export const createProduct = async (req, res) => {
  const { name, description, price, stock, imageUrl } = req.body;
  const product = new Product({ name, description, price, stock, imageUrl });
  try {
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
