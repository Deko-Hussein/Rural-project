import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { useCart } from "../../context/CartContext";

function Navbar({ darkMode, toggleDarkMode }) {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-lime-600 font-semibold"
      : "text-gray-700 dark:text-gray-200 hover:text-lime-600";

  const mobileNavClass = ({ isActive }) =>
    isActive
      ? "block text-lime-600 font-semibold py-2"
      : "block text-gray-700 dark:text-gray-200 hover:text-lime-600 py-2";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-lime-600">
            Rural Project
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" className={navClass}>
              Home
            </NavLink>
            <NavLink to="/service" className={navClass}>
              Services
            </NavLink>
            <NavLink to="/about" className={navClass}>
              About
            </NavLink>
            {/* <NavLink to="/cart" className={navClass}>
              Cart
            </NavLink> */}
            <NavLink to="/order" className={navClass}>
              Order
            </NavLink>
            <NavLink
              to="/admin-login"
              className="bg-lime-600 hover:bg-lime-700 text-white px-4 py-2 rounded-lg font-medium"
            >              Admin Login
            </NavLink>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative text-2xl text-lime-600">
              <FaCartShopping />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* <button
              onClick={toggleDarkMode}
              className="p-3 rounded-full bg-lime-100 dark:bg-gray-800 text-lime-700 dark:text-yellow-400"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button> */}

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden text-2xl text-lime-600"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg p-4">
            <NavLink to="/" className={mobileNavClass} onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/service" className={mobileNavClass} onClick={closeMenu}>
              Services
            </NavLink>
            <NavLink to="/about" className={mobileNavClass} onClick={closeMenu}>
              About
            </NavLink>
            {/* <NavLink to="/cart" className={mobileNavClass} onClick={closeMenu}>
              Cart
            </NavLink> */}
            <NavLink to="/order" className={mobileNavClass} onClick={closeMenu}>
              Order
            </NavLink>
          
              <NavLink
                to="/admin-login"
                onClick={closeMenu}
                className={`${mobileNavClass} bg-lime-600 hover:bg-lime-700 text-white px-4 py-2 rounded-lg font-medium`}
              >
              Admin Login
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;