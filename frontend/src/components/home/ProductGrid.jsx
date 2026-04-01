import { useEffect, useState } from "react";
import SectionTitle from "../common/SectionTitle";
import ProductCard from "../common/ProductCard";
import { getAllProducts } from "../../services/productService";

function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <SectionTitle
        title="Featured Products"
        subtitle="Take a look at some of the fresh products available from our rural farmers."
      />

      {loading && (
        <p className="text-center text-gray-500">Loading products...</p>
      )}

      {error && (
        <p className="text-center text-red-600">{error}</p>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="text-center text-gray-500">No products found</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductGrid;