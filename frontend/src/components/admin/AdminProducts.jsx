import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { deleteProduct, getAllProducts } from "../../services/productService";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this product?");
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((item) => item._id !== id));
      toast.success("Product deleted");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete product");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-lime-600 mb-8">Products</h1>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow p-4 border border-gray-200 dark:border-gray-800"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-44 object-cover rounded-xl"
              />

              <h2 className="text-xl font-bold mt-4">{product.name}</h2>
              <p className="text-sm text-gray-500 mt-1">{product.category}</p>
              <p className="text-lime-600 font-semibold mt-2">{product.price}</p>

              <button
                onClick={() => handleDelete(product._id)}
                className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminProducts;