import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const fetchProducts = () => API.get("/products");
export const loginUser = (data) => API.post("/users/login", data);
export const registerUser = (data) => API.post("/users/register", data);
export const createOrder = (data) => API.post("/orders", data);
