import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getAllOrders();
        setOrders(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);
      const updatedOrder = await updateOrderStatus(orderId, newStatus);

      setOrders((prev) =>
        prev.map((order) => (order._id === orderId ? updatedOrder : order))
      );

      toast.success("Order status updated");
    } catch (error) {
      console.error(error);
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

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const currentStatus = order.status || "Pending";

      const matchesStatus =
        statusFilter === "All" ? true : currentStatus === statusFilter;

      const q = searchTerm.trim().toLowerCase();

      const matchesSearch =
        q === ""
          ? true
          : order.fullName?.toLowerCase().includes(q) ||
            order.phone?.toLowerCase().includes(q) ||
            order.productName?.toLowerCase().includes(q) ||
            order.address?.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [orders, searchTerm, statusFilter]);

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-lime-600">Orders</h1>
          <p className="text-gray-500 mt-1">
            Search, filter, and update customer orders.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 px-5 py-4">
          <span className="text-sm text-gray-500">Filtered Results</span>
          <p className="text-2xl font-bold text-lime-600">
            {filteredOrders.length}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 p-5 mb-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2">
            <label className="block mb-2 font-medium">Search Order</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by customer, phone, product, or address"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Filter by Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 bg-transparent"
            >
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 p-6">
          <p>Loading orders...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800 p-6">
          <p>No matching orders found.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-2xl shadow border border-gray-200 dark:border-gray-800">
          <table className="w-full min-w-[1150px] text-left">
            <thead className="bg-lime-100 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-4">No</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Address</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Update</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order, index) => (
                <tr
                  key={order._id}
                  className="border-t border-gray-200 dark:border-gray-800"
                >
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4 font-medium">{order.fullName}</td>
                  <td className="px-6 py-4">{order.phone}</td>
                  <td className="px-6 py-4">{order.productName}</td>
                  <td className="px-6 py-4">{order.quantity}</td>
                  <td className="px-6 py-4 max-w-[220px] truncate">
                    {order.address}
                  </td>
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
  );
}

export default AdminOrders;