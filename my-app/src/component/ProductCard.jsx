// src/components/ProductCard.jsx
import React from "react";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all p-5 flex flex-col text-center hover:scale-[1.02] duration-300">
      
      {/* Gambar Produk */}
      <div className="relative w-full flex justify-center">
        <img
          src={product.img_url}
          alt={product.name}
          className="w-40 h-40 object-contain mb-4 rounded-lg"
        />
        {/* Badge Stok */}
        <span
          className={`absolute top-0 right-0 px-3 py-1 text-xs font-semibold rounded-bl-lg rounded-tr-2xl ${
            product.stock > 0 ? "bg-black text-white" : "bg-gray-400 text-white"
          }`}
        >
          {product.stock > 0 ? `Stok: ${product.stock}` : "Habis"}
        </span>
      </div>

      {/* Nama Kategori */}
      {product.category && (
        <p className="text-xs font-medium text-blue-600 mb-1 uppercase tracking-wide">
          {product.category.category}
        </p>
      )}

      {/* Nama Produk */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1 truncate">
        {product.name}
      </h2>

      {/* Deskripsi */}
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {product.description || "Tidak ada deskripsi."}
      </p>

      {/* Harga */}
      <p className="text-lg font-bold text-gray-900 mb-4">
        Rp {product.price.toLocaleString("id-ID")}
      </p>

      {/* Tombol */}
      <button
        onClick={() => onAddToCart(product)}
        disabled={product.stock <= 0}
        className={`w-full py-2 rounded-md font-medium transition-all ${
          product.stock > 0
            ? "bg-black text-white hover:bg-gray-800"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
        }`}
      >
        {product.stock > 0 ? "Masukkan ke Keranjang" : "Stok Habis"}
      </button>
    </div>
  );
}
