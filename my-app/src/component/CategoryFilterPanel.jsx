import React from "react";

export default function CategoryFilterPanel({ filter, onChange }) {
  // Misal ID kategori dari backend
  const categories = [
    { id: "", label: "Semua" },
    { id: 123, label: "Burger" },
    { id: 124, label: "Side Dish" },
    { id: 125, label: "Minuman" },
  ];

  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange({ ...filter, category: cat.id })}
          className={`px-4 py-2 rounded-full font-medium transition duration-300 ${
            filter.category === cat.id
              ? "bg-orange-500 text-white shadow-md"
              : "bg-gray-200 hover:bg-orange-200 text-gray-700"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
