import { useEffect, useState } from "react";
import { getAllOrders } from "../../services/orderService";
import { getAllProducts } from "../../services/productService";
import { FaBoxOpen, FaClipboardList, FaClock } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

function AdminHome() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          getAllOrders(),
          getAllProducts(),
        ]);

        setOrders(ordersData);
        setProducts(productsData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const pendingOrders = orders.filter(
    (order) => !order.status || order.status === "Pending"
  ).length;

  const approvedOrders = orders.filter(
    (order) => order.status === "Approved"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const recentOrders = orders.slice(0, 5);

  const summaryData = [
    { name: "Products", total: products.length },
    { name: "Orders", total: orders.length },
    { name: "Pending", total: pendingOrders },
  ];

  const statusData = [
    { name: "Pending", value: pendingOrders },
    { name: "Approved", value: approvedOrders },
    { name: "Delivered", value: deliveredOrders },
  ];

  const pieColors = ["#eab308", "#3b82f6", "#22c55e"];

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-8">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-lime-600">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 mt-2">
          Welcome back. Here is a quick summary of your system.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-lime-500 to-lime-600 text-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Total Products</p>
            <h2 className="text-3xl font-bold mt-2">{products.length}</h2>
          </div>
          <FaBoxOpen className="text-4xl opacity-80" />
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Total Orders</p>
            <h2 className="text-3xl font-bold mt-2">{orders.length}</h2>
          </div>
          <FaClipboardList className="text-4xl opacity-80" />
        </div>

        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Pending Orders</p>
            <h2 className="text-3xl font-bold mt-2">{pendingOrders}</h2>
          </div>
          <FaClock className="text-4xl opacity-80" />
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-xl font-bold text-lime-600 mb-6">
            System Summary
          </h2>

          <div className="w-full h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summaryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="total" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-xl font-bold text-lime-600 mb-6">
            Orders by Status
          </h2>

          <div className="w-full h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {statusData.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-6">
        <h2 className="text-xl font-bold text-lime-600 mb-6">
          Recent Orders
        </h2>

        {recentOrders.length === 0 ? (
          <p className="text-gray-500">No recent orders found.</p>
        ) : (
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order._id}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b border-gray-200 dark:border-gray-800 pb-4"
              >
                <div>
                  <p className="font-semibold">{order.fullName}</p>
                  <p className="text-sm text-gray-500">
                    {order.productName} x {order.quantity}
                  </p>
                  <p className="text-sm text-gray-500">{order.phone}</p>
                </div>

                <div className="text-left md:text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        : order.status === "Approved"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                    }`}
                  >
                    {order.status || "Pending"}
                  </span>

                  <p className="text-sm text-gray-500 mt-2">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminHome;