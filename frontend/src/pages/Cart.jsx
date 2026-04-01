import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalPrice,
  } = useCart();

  const navigate = useNavigate();

  const handleGoToOrder = () => {
    navigate("/order");
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    toast.error("Product removed from cart");
  };

  const handleClearCart = () => {
    clearCart();
    toast.info("Cart cleared");
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-lime-600 text-center mb-10">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item._id || item.id}
                className="flex flex-col md:flex-row items-center gap-6 bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-4 border border-lime-100 dark:border-gray-800"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-xl"
                />

                <div className="flex-1">
                  <h2 className="text-xl font-bold">{item.name}</h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">
                    {item.category}
                  </p>
                  <p className="text-lime-600 font-semibold mt-2">
                    {item.price}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQuantity(item._id || item.id)}
                    className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded"
                  >
                    -
                  </button>
                  <span className="font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => increaseQuantity(item._id || item.id)}
                    className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => handleRemove(item._id || item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 border border-lime-100 dark:border-gray-800">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total Price:</span>
              <span className="text-lime-600">${totalPrice}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button
                onClick={handleClearCart}
                className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold"
              >
                Empty Cart
              </button>

              <button
                onClick={handleGoToOrder}
                className="w-full sm:w-auto bg-lime-600 hover:bg-lime-700 text-white px-8 py-3 rounded-xl font-semibold"
              >
                Proceed to Order
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;