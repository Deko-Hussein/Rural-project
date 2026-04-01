import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AdminLayout from "./components/admin/AdminLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import OrderSuccess from "./pages/OrderSuccess";
import NotFound from "./pages/NotFound";

import useDarkMode from "./hooks/useDarkMode";
import AdminHome from "./components/admin/AdminHome";
import AdminProducts from "./components/admin/AdminProducts";
import AdminOrders from "./components/admin/AdminOrders";
import AdminSidebar from "./components/admin/AdminSidebar";
import AdminLogin from "./pages/AdminLogin";

function App() {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white text-gray-800 dark:bg-gray-950 dark:text-white transition-colors duration-300">
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Service />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/order" element={<Order />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-login" element={<AdminSidebar />} />
            <Route path="/admin-dashboard" element={<AdminLayout />}>
              <Route index element={<AdminHome />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
          theme={darkMode ? "dark" : "light"}
        />
      </div>
    </div>
  );
}

export default App;