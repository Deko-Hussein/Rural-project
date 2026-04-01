import { NavLink, useNavigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaClipboardList,
  FaPlusCircle,
} from "react-icons/fa";
import {
  FaRightFromBracket,
  FaTableCellsLarge,
} from "react-icons/fa6";
import { toast } from "react-toastify";

function AdminSidebar() {
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-3 bg-lime-600 text-white px-4 py-3 rounded-xl font-semibold"
      : "flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:bg-lime-100 dark:hover:bg-gray-800 px-4 py-3 rounded-xl font-medium";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    toast.info("Logged out successfully");
    navigate("/admin-login");
  };

  return (
    <aside className="w-full lg:w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 min-h-screen p-6">
      
      {/* Title */}
      <h2 className="text-2xl font-bold text-lime-600 mb-8">
        Admin Panel
      </h2>

      {/* Navigation */}
      <nav className="space-y-3">

        <NavLink to="/admin-dashboard" end className={linkClass}>
          <FaTableCellsLarge />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin-dashboard/products" className={linkClass}>
          <FaBoxOpen />
          <span>Products</span>
        </NavLink>

        <NavLink to="/admin-dashboard/orders" className={linkClass}>
          <FaClipboardList />
          <span>Orders</span>
        </NavLink>

        

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 text-left text-red-600 hover:bg-red-50 dark:hover:bg-gray-800 px-4 py-3 rounded-xl font-medium"
        >
          <FaRightFromBracket />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}

export default AdminSidebar;