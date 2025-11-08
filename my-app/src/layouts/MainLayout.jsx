import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../component/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* 🔹 Navbar dipanggil dari komponen terpisah */}
      <Navbar />

      {/* 🔹 Konten Halaman */}
      <main className="flex-grow container mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* 🔹 Footer */}
      <footer className="bg-gray-800 text-white py-3 text-center text-sm">
        &copy; {new Date().getFullYear()} - React E-Commerce | Praktikum Undiksha
      </footer>
    </div>
  );
}
