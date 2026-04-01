import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-lime-200 dark:border-gray-800 hover:scale-[1.02] transition-transform duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">
        <span className="inline-block text-xs font-semibold text-lime-700 bg-lime-100 px-3 py-1 rounded-full">
          {product.category}
        </span>

        <h3 className="text-xl font-bold mt-4">{product.name}</h3>

        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-5">
          <span className="text-lg font-bold text-lime-600">
            {product.price}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            className="bg-lime-500 hover:bg-lime-600 text-white px-4 py-2 rounded-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;