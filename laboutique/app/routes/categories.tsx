import { Link } from "react-router";
import data from "../produits.json";

export default function Categories() {
  const categoriesWithCount = data.categories.map(category => {
    const productCount = data.products.filter(p => p.category === category.id).length;
    return { ...category, productCount };
  });

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Catégories de produits
      </h1>
      <div className="grid grid-cols-3 gap-6">
        {categoriesWithCount.map(category => (
          <Link
            to={`/categorie/${category.id}`}
            key={category.id}
            className="block p-6 bg-gray-800 rounded-lg shadow-md text-center transition-transform duration-300 hover:scale-105">
            <h3 className="text-2xl font-semibold mb-2">{category.name}</h3>
            <p className="text-gray-400">
              {category.productCount} produits
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}