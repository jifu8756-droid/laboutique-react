import { useState } from "react";
import data from "../produits.json";
import { ProductCard } from "../components/ProductCard";

export default function Produits() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = data.products.filter((product) => {
    const term = searchTerm.toLowerCase();
    return (
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.price.toString().includes(term)
    );
  });

  return (
    <main className="container mx-auto p-8">
    <h1 className="text-4xl font-bold mb-6 text-center">
        Tous nos produits
      </h1>

        <div className="mb-8 max-w-lg mx-auto">
        <input
          type="text"
          placeholder="Rechercher un produit, une marque..."
          className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 border-gray-600 placeholder-gray-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        </div>

      <div className="grid grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}