// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getAllOrders } from "../services/orderService";

// function AdminDashboard() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       navigate("/admin-login");
//       return;
//     }

//     const fetchOrders = async () => {
//       try {
//         const data = await getAllOrders();
//         setOrders(data);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load orders");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("admin");
//     navigate("/admin-login");
//   };

//   return (
//     <section className="max-w-7xl mx-auto px-6 py-16">
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
//         <h1 className="text-4xl font-bold text-lime-600">Admin Dashboard</h1>

//         <button
//           onClick={handleLogout}
//           className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-semibold"
//         >
//           Logout
//         </button>
//       </div>

//       <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800 p-6 mb-8">
//         <h2 className="text-2xl font-semibold mb-2">Orders Overview</h2>
//         <p className="text-gray-600 dark:text-gray-300">
//           Total Orders: <span className="font-bold text-lime-600">{orders.length}</span>
//         </p>
//       </div>

//       {loading && (
//         <p className="text-center text-gray-500">Loading orders...</p>
//       )}

//       {error && (
//         <p className="text-center text-red-600">{error}</p>
//       )}

//       {!loading && !error && orders.length === 0 && (
//         <p className="text-center text-gray-500">No orders found.</p>
//       )}

//       {!loading && !error && orders.length > 0 && (
//         <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800">
//           <table className="w-full min-w-[900px] text-left">
//             <thead className="bg-lime-100 dark:bg-gray-800">
//               <tr>
//                 <th className="px-6 py-4 font-semibold">No</th>
//                 <th className="px-6 py-4 font-semibold">Customer Name</th>
//                 <th className="px-6 py-4 font-semibold">Phone</th>
//                 <th className="px-6 py-4 font-semibold">Product</th>
//                 <th className="px-6 py-4 font-semibold">Quantity</th>
//                 <th className="px-6 py-4 font-semibold">Address</th>
//                 <th className="px-6 py-4 font-semibold">Status</th>
//                 <th className="px-6 py-4 font-semibold">Date</th>
//               </tr>
//             </thead>

//             <tbody>
//               {orders.map((order, index) => (
//                 <tr
//                   key={order._id}
//                   className="border-t border-gray-200 dark:border-gray-800"
//                 >
//                   <td className="px-6 py-4">{index + 1}</td>
//                   <td className="px-6 py-4">{order.fullName}</td>
//                   <td className="px-6 py-4">{order.phone}</td>
//                   <td className="px-6 py-4">{order.productName}</td>
//                   <td className="px-6 py-4">{order.quantity}</td>
//                   <td className="px-6 py-4">{order.address}</td>
//                   <td className="px-6 py-4">
//                     <span className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 px-3 py-1 rounded-full text-sm font-medium">
//                       {order.status || "Pending"}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4">
//                     {order.createdAt
//                       ? new Date(order.createdAt).toLocaleDateString()
//                       : "N/A"}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </section>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getAllOrders,
  updateOrderStatus,
} from "../services/orderService";
import {
  getAllProducts,
  createProduct,
  deleteProduct,
} from "../services/productService";

function AdminDashboard() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  const [ordersLoading, setOrdersLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(true);

  const [error, setError] = useState("");

  const [productForm, setProductForm] = useState({
    name: "",
    image: "",
    price: "",
    category: "",
    description: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/admin-login");
      return;
    }

    fetchOrders();
    fetchProducts();
  }, [navigate]);

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const data = await getAllOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    } finally {
      setOrdersLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setProductsLoading(true);
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load products");
    } finally {
      setProductsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    toast.info("Logged out successfully");
    navigate("/admin-login");
  };

  const handleChange = (e) => {
    setProductForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const newProduct = await createProduct(productForm);

      setProducts((prev) => [newProduct, ...prev]);

      setProductForm({
        name: "",
        image: "",
        price: "",
        category: "",
        description: "",
      });

      toast.success("Product added successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((product) => product._id !== id));
      toast.success("Product deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);

      const updatedOrder = await updateOrderStatus(orderId, newStatus);

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? updatedOrder : order
        )
      );

      toast.success("Order status updated");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update order status");
    } finally {
      setUpdatingOrderId("");
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
    }

    if (status === "Delivered") {
      return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
    }

    return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300";
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h1 className="text-4xl font-bold text-lime-600">Admin Dashboard</h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-semibold"
        >
          Logout
        </button>
      </div>

      {error && <p className="text-center text-red-600 mb-6">{error}</p>}

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800 p-6">
          <h2 className="text-xl font-semibold">Total Products</h2>
          <p className="text-3xl font-bold text-lime-600 mt-3">{products.length}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800 p-6">
          <h2 className="text-xl font-semibold">Total Orders</h2>
          <p className="text-3xl font-bold text-lime-600 mt-3">{orders.length}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800 p-6">
          <h2 className="text-xl font-semibold">Pending Orders</h2>
          <p className="text-3xl font-bold text-lime-600 mt-3">
            {orders.filter((order) => order.status === "Pending" || !order.status).length}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 mb-14">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800 p-6">
          <h2 className="text-2xl font-bold text-lime-600 mb-6">Add New Product</h2>

          <form onSubmit={handleAddProduct} className="space-y-4">
            <input
              type="text"
              name="name"
              value={productForm.name}
              onChange={handleChange}
              placeholder="Product name"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
              required
            />

            <input
              type="text"
              name="image"
              value={productForm.image}
              onChange={handleChange}
              placeholder="Image URL"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
              required
            />

            <input
              type="text"
              name="price"
              value={productForm.price}
              onChange={handleChange}
              placeholder="Price, e.g. $20"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
              required
            />

            <input
              type="text"
              name="category"
              value={productForm.category}
              onChange={handleChange}
              placeholder="Category"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
              required
            />

            <textarea
              rows="4"
              name="description"
              value={productForm.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
              required
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-lime-600 hover:bg-lime-700 text-white py-3 rounded-lg font-semibold"
            >
              {submitting ? "Adding..." : "Add Product"}
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800 p-6">
          <h2 className="text-2xl font-bold text-lime-600 mb-6">Products List</h2>

          {productsLoading ? (
            <p className="text-gray-500">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="text-gray-500">No products found.</p>
          ) : (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="flex items-center gap-4 border border-gray-200 dark:border-gray-800 rounded-xl p-4"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.category}</p>
                    <p className="text-lime-600 font-semibold">{product.price}</p>
                  </div>

                  <button
                    onClick={() => handleDeleteProduct(product._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-lime-100 dark:border-gray-800 p-6">
        <h2 className="text-2xl font-bold text-lime-600 mb-6">Orders Table</h2>

        {ordersLoading ? (
          <p className="text-gray-500">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-gray-500">No orders found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-lime-100 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-4 font-semibold">No</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Phone</th>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Quantity</th>
                  <th className="px-6 py-4 font-semibold">Address</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Update Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order, index) => (
                  <tr
                    key={order._id}
                    className="border-t border-gray-200 dark:border-gray-800"
                  >
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4">{order.fullName}</td>
                    <td className="px-6 py-4">{order.phone}</td>
                    <td className="px-6 py-4">{order.productName}</td>
                    <td className="px-6 py-4">{order.quantity}</td>
                    <td className="px-6 py-4">{order.address}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                          order.status || "Pending"
                        )}`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <select
                        value={order.status || "Pending"}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        disabled={updatingOrderId === order._id}
                        className="border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-transparent"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>

                    <td className="px-6 py-4">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminDashboard;