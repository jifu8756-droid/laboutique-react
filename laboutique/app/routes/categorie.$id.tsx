import { useParams } from "react-router";
import data from "../produits.json";
import { ProductCard } from "../components/ProductCard";

export default function CategoryProducts() {
  const { id } = useParams();

  const category = data.categories.find(cat => cat.id === id);
  
  const productsInCategory = data.products.filter(product => product.category === id);

  if (!category) {
    return (
      <main className="container mx-auto p-8 text-center">
        <h1 className="text-4xl font-bold">Catégorie non trouvée</h1>
        <p className="mt-4">La catégorie que vous cherchez n'existe pas.</p>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Produits de la catégorie : {category.name}
      </h1>

      {productsInCategory.length > 0 ? (
        <div className="grid grid-cols-4 gap-6">
          {productsInCategory.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-centertext-gray-400">
          Il n'y a aucun produit dans cette catégorie pour le moment.
        </p>
      )}
    </main>
  );
}