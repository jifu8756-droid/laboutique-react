import { Link } from "react-router";

export function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          LaBoutique
        </Link>
        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-300">Accueil</Link>
          <Link to="/produits" className="hover:text-gray-300">Produits</Link>
          <Link to="/categories" className="hover:text-gray-300">Catégories</Link>
          <Link to="/contact" className="hover:text-gray-300">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
