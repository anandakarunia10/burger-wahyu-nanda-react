import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function AdminLayout() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100">
      {/* Sidebar kiri */}
      <aside className="w-1/5 bg-gradient-to-b from-orange-200 to-yellow-100 h-screen p-6 border-r border-orange-300 shadow-md">
        <nav className="flex flex-col space-y-4 text-sm font-medium">
          <Link
            to="/admin/dashboard"
            className={`px-3 py-2 rounded transition ${
              isActive("/admin/dashboard")
                ? "bg-white text-orange-700 shadow"
                : "text-orange-800 hover:bg-white hover:text-orange-600"
            }`}
          >
            🧭 Admin Dashboard
          </Link>

          <Link
            to="/admin/add-product"
            className={`px-3 py-2 rounded transition ${
              isActive("/admin/add-product")
                ? "bg-white text-orange-700 shadow"
                : "text-orange-800 hover:bg-white hover:text-orange-600"
            }`}
          >
            ➕ Tambah Produk
          </Link>

          <Link
            to="/admin/transactions"
            className={`px-3 py-2 rounded transition ${
              isActive("/admin/transactions")
                ? "bg-white text-orange-700 shadow"
                : "text-orange-800 hover:bg-white hover:text-orange-600"
            }`}
          >
            💳 Data Transaksi
          </Link>

          <Link
            to="/admin/about"
            className={`px-3 py-2 rounded transition ${
              isActive("/admin/about")
                ? "bg-white text-orange-700 shadow"
                : "text-orange-800 hover:bg-white hover:text-orange-600"
            }`}
          >
            ℹ️ About
          </Link>

          <hr className="my-4 border-orange-300" />

          <a
            href="http://localhost:5173"
            className="px-3 py-2 rounded text-green-700 font-semibold hover:text-green-800 hover:bg-white transition"
          >
            ← Kembali ke Dashboard Utama
          </a>
        </nav>
      </aside>

      {/* Konten utama */}
      <main className="flex-1 p-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}