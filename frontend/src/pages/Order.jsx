import { toast } from "react-toastify";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../services/orderService";
import { useCart } from "../context/CartContext";

function Order() {
  const { cartItems, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setMessage("Cart is empty");
      toast.error("Cart is empty");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      for (const item of cartItems) {
        await createOrder({
          fullName: formData.fullName,
          phone: formData.phone,
          productName: item.name,
          quantity: item.quantity,
          address: formData.address,
        });
      }

      toast.success("Order submitted successfully");
      clearCart();

      setFormData({
        fullName: "",
        phone: "",
        address: "",
      });

      navigate("/order-success");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit order");
      toast.error("Failed to submit order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-lime-600 text-center mb-8">
        Place Your Order
      </h1>

      <div className="bg-lime-50 dark:bg-gray-900 border border-lime-200 dark:border-gray-700 rounded-2xl p-4 mb-8">
        <h2 className="text-xl font-semibold mb-3">Cart Summary</h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">No items in cart.</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item._id || item.id}
                className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700"
              >
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>{item.price}</span>
              </div>
            ))}

            <div className="flex justify-between mt-4 font-bold text-lg">
              <span>Total:</span>
              <span className="text-lime-600">${totalPrice}</span>
            </div>
          </>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg space-y-5"
      >
        <div>
          <label className="block mb-2 font-medium">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Address</label>
          <textarea
            rows="4"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-lime-600 hover:bg-lime-700 text-white py-3 rounded-lg font-semibold"
        >
          {loading ? "Submitting..." : "Submit Order"}
        </button>

        {message && (
          <p className="text-center mt-3 font-medium">{message}</p>
        )}
      </form>
    </section>
  );
}

export default Order;