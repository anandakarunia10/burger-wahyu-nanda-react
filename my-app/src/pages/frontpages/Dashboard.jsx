import React, { useState } from "react";
import { useCart } from "../../utils/CartContext";
import { useProducts } from "../../utils/ProductContext";
import ProductCard from "../../component/ProductCard"; // ✅ import komponen baru

export default function Dashboard() {
  const { addToCart } = useCart();
  const { products, isLoading, isError } = useProducts();

  const [popup, setPopup] = useState({ show: false, message: "" });
  const [search, setSearch] = useState("");

  const handleAddToCart = (product) => {
    addToCart(product);
    setPopup({
      show: true,
      message: `${product.name} berhasil dimasukkan ke keranjang!`,
    });
    setTimeout(() => setPopup({ show: false, message: "" }), 1000);
  };

  if (isLoading)
    return <div className="p-6 text-center">Memuat daftar produk...</div>;
  if (isError)
    return (
      <div className="p-6 text-center text-red-600">
        Gagal memuat data produk.
      </div>
    );
  if (!products || products.length === 0)
    return <div className="p-6 text-center">Tidak ada produk yang tersedia.</div>;

  const filteredProducts = products
  .filter(
    (p) =>
      // pastikan ada kategori
      p.category &&
      // hilangkan Sidedish & Minuman
      !["sidedish", "minuman"].includes(
        p.category.name.toLowerCase()
      ) &&
      // cocokkan pencarian
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-center text-gray-800">
        Dashboard Product
      </h1>

      {/* Input Pencarian */}
      <div className="max-w-md mx-auto mb-6">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Grid Produk */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p, index) => (
            <ProductCard key={index} product={p} onAddToCart={handleAddToCart} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-10">
          Tidak ada produk yang cocok dengan "{search}".
        </div>
      )}

      {/* Popup Notification */}
      {popup.show && (
        <div className="fixed inset-0 flex justify-center items-center z-50 pointer-events-none">
          <div className="bg-black bg-opacity-60 fixed inset-0"></div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center z-10 animate-fade-in animate-fade-out">
            <p className="text-lg font-semibold text-gray-800">
              {popup.message}
            </p>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fade-out {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-10px); }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-out forwards;
          }
          .animate-fade-out {
            animation: fade-out 0.7s ease-in forwards;
          }
        `}
      </style>
    </div>
  );
}
