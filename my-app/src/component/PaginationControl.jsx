// src/component/PaginationControl.jsx
import React from "react";

export default function PaginationControl({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex justify-center items-center gap-4 mt-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 rounded ${currentPage === 1 ? "bg-gray-200" : "bg-black text-white hover:bg-gray-800"}`}
      >
        Sebelumnya
      </button>

      <span className="font-medium">Halaman {currentPage} / {totalPages}</span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 rounded ${currentPage === totalPages ? "bg-gray-200" : "bg-black text-white hover:bg-gray-800"}`}
      >
        Berikutnya
      </button>
    </div>
  );
}
