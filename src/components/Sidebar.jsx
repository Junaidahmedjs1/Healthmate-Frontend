import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Upload, LogOut } from "lucide-react";
import { motion } from "framer-motion";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("hm_token");
    navigate("/login");
  };

  const linkClass = (path) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed md:relative w-64 bg-white shadow-lg flex flex-col justify-between h-screen border-r border-gray-200"
    >
      <div>
        <div className="p-6 text-2xl font-bold text-blue-700 border-b border-gray-200">
          HealthMate
        </div>
        <nav className="flex flex-col p-4 space-y-2">
          <Link to="/" className={linkClass("/")}>
            <LayoutDashboard className="h-5 w-5" /> Dashboard
          </Link>
          <Link to="/upload" className={linkClass("/upload")}>
            <Upload className="h-5 w-5" /> Upload Report
          </Link>
        </nav>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={logout}
        className="flex items-center justify-center gap-2 bg-blue-600 text-white mx-4 mb-6 py-2 rounded-lg hover:bg-blue-700"
      >
        <LogOut className="h-5 w-5" /> Logout
      </motion.button>
    </motion.aside>
  );
}

export default Sidebar;