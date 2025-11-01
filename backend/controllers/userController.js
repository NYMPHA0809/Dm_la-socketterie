import User from "../models/User.js";
import jwt from "jsonwebtoken";

// POST /api/users/register
export const registerUser = async (req,res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if(userExists) return res.status(400).json({ message: "Utilisateur déjà existant" });
    const user = await User.create({ name, email, password });
    res.status(201).json({ 
      _id: user._id, name: user.name, email: user.email,
      token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" })
    });
  } catch(err){ res.status(400).json({ message: err.message }); }
};

// POST /api/users/login
export const authUser = async (req,res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(user && await user.matchPassword(password)) {
    res.json({ 
      _id: user._id, name: user.name, email: user.email, role: user.role,
      token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" })
    });
  } else res.status(401).json({ message: "Email ou mot de passe incorrect" });
};
