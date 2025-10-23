type Product = {
  id: number;
  name: string;
  price: number;
  brand: string;
  image: string;
  description: string;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-gray-800 rounded-lg flex flex-col transition-transform duration-300 hover:scale-105">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex flex-col">
        <h3 className="text-xl font-semibold mb-1">{product.name}</h3>
        <p className="text-sm text-gray-400 mb-2">{product.brand}</p>
        <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
          {product.description}
        </p>
        <p className="text-2xl font-bold text-green-400 text-right">
          {product.price.toFixed(2)} €
        </p>
      </div>
    </div>
  );
}
