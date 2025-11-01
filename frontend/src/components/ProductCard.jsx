import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover"/>
      <h2 className="font-bold mt-2">{product.name}</h2>
      <p>{product.description}</p>
      <p className="mt-1 font-semibold">{product.price} €</p>
      <Link to={`/shop/${product._id}`} className="mt-2 block bg-blue-500 text-white text-center py-1 rounded hover:bg-blue-600">Voir produit</Link>
    </div>
  );
}
