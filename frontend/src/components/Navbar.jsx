import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">La Socketterie</Link>
      <div className="space-x-4">
        <Link to="/shop">Boutique</Link>
        <Link to="/cart">Panier</Link>
        <Link to="/login">Connexion</Link>
      </div>
    </nav>
  );
}
