import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  LayoutDashboard,
  CreditCard,
  Settings,
  PlusCircle,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "../utils/CartContext";

export default function Navbar() {
  const { cart } = useCart() || { cart: [] };
  const totalDistinctItems = cart?.length || 0;
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false); // ✅ state untuk mobile menu toggle

  const menuItems = [
    { to: "/", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
    {
      to: "/cart",
      icon: <ShoppingCart size={18} />,
      label: "Cart",
      badge: totalDistinctItems,
    },
    {
      to: "/additional-item",
      icon: <PlusCircle size={18} />,
      label: "Additional Item",
    },
    {
      to: "/checkout",
      icon: <CreditCard size={18} />,
      label: "Pembayaran",
    },
    {
      to: "/admin/dashboard",
      icon: <Settings size={18} />,
      label: "Admin",
    },
  ];

  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Left: Logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 text-2xl font-bold tracking-wide"
        >
          <span>🛍️</span>
          <span className="text-white">Self Service Store</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={handleToggle}
          className="md:hidden focus:outline-none text-white hover:text-gray-300 transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-sm font-medium">
          {menuItems.map(({ to, icon, label, badge }) => {
            const isActive =
              location.pathname === to ||
              (to !== "/" && location.pathname.startsWith(to));

            return (
              <Link
                key={to}
                to={to}
                className={`relative flex items-center space-x-2 px-4 py-2 rounded-lg transition duration-300 group ${
                  isActive
                    ? "bg-white text-black shadow-md"
                    : "hover:bg-gray-800 hover:text-gray-200"
                }`}
              >
                <span
                  className={`transition duration-300 ${
                    isActive ? "text-black" : "text-white"
                  }`}
                >
                  {icon}
                </span>
                <span className="relative font-semibold">
                  {label}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-black transition-all duration-300 ease-out ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full group-hover:bg-white"
                    }`}
                  ></span>
                </span>

                {badge > 0 && (
                  <span
                    className={`absolute -top-2 -right-3 text-xs rounded-full w-5 h-5 flex items-center justify-center ${
                      isActive
                        ? "bg-black text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-gray-800 animate-slideDown">
          {menuItems.map(({ to, icon, label, badge }) => {
            const isActive =
              location.pathname === to ||
              (to !== "/" && location.pathname.startsWith(to));

            return (
              <Link
                key={to}
                to={to}
                onClick={handleClose}
                className={`flex items-center justify-between px-6 py-3 border-b border-gray-800 transition ${
                  isActive
                    ? "bg-white text-black"
                    : "text-white hover:bg-gray-900"
                }`}
              >
                <div className="flex items-center space-x-3">
                  {icon}
                  <span className="font-medium">{label}</span>
                </div>

                {badge > 0 && (
                  <span
                    className={`text-xs rounded-full w-5 h-5 flex items-center justify-center ${
                      isActive
                        ? "bg-black text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
