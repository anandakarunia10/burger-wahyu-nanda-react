import React, { useState } from "react";
import { useProducts } from "../utils/ProductContext";
import { useQuery } from "@tanstack/react-query";

export default function ProductFilterPanel({ onSearch }) {
  const { getCategories } = useProducts();
  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // Ambil kategori pakai React Query, sama seperti di ProductForm
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    select: (data) => data.data || data, // pastikan selalu array
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ keyword, category: categoryId });
  };

  if (isLoading) return <p className="p-4 text-center text-blue-600">Memuat kategori...</p>;

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 mb-4 items-center">
      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="">Semua Kategori</option>
        {categories.map((cat) => (
          <option key={cat.category_id} value={cat.category_id}>
            {cat.category}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Cari produk..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="border rounded px-2 py-1 flex-1"
      />

      <button type="submit" className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800">
        Cari
      </button>
    </form>
  );
}
