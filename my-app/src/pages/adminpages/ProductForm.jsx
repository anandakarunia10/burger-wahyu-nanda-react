import React, { useState } from "react";
import { useProducts } from "../../utils/ProductContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export default function ProductForm() {
  const { addProduct, getCategories } = useProducts();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    category_id: "",
    description: "",
    img: null,
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const {
    data: categories = [],
    isLoading: categoriesLoading,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    select: (data) => data.data || data,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!formData.category_id) {
      setErrors((prev) => ({
        ...prev,
        category_id: ["Kolom kategori wajib diisi."],
      }));
      toast.error("⚠ Pilih kategori produk.");
      return;
    }

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    try {
      const response = await addProduct(data);
      const addedProduct = response.data?.data;
      toast.success("✅ Produk berhasil disimpan!");

      const selectedCategory = categories.find(
        (cat) => String(cat.category_id) === String(formData.category_id)
      );

      if (
        selectedCategory &&
        ["Sidedish", "Minuman"].includes(
          selectedCategory.category?.trim()
        )
      ) {
        setTimeout(() => navigate("/additional-item"), 800);
      } else {
        setTimeout(() => navigate("/admin/dashboard"), 800);
      }
    } catch (error) {
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors);
        toast.error("⚠ Periksa kembali data yang dimasukkan.");
      } else {
        toast.error("❌ Gagal menyimpan produk.");
        console.error("Submit Error:", error);
      }
    }
  };

  if (categoriesLoading) {
    return (
      <p className="p-6 text-center text-orange-600">
        Memuat data kategori...
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white shadow-xl rounded-2xl p-8 space-y-6 border border-gray-100"
    >
      <h2 className="text-3xl font-bold text-orange-700 flex items-center gap-2 mb-6">
        🛒 Tambah Produk Baru
      </h2>

      {/* Input Group */}
      {[
        { label: "Nama Produk", name: "name", type: "text", placeholder: "Nama Produk", errorKey: "name" },
        { label: "Harga", name: "price", type: "number", placeholder: "Harga Produk", errorKey: "price" },
        { label: "Stok", name: "stock", type: "number", placeholder: "Jumlah Stok", errorKey: "stock" },
      ].map(({ label, name, type, placeholder, errorKey }) => (
        <div key={name} className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">{label}</label>
          <input
            name={name}
            type={type}
            placeholder={placeholder}
            onChange={handleChange}
            className={`border rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400 transition ${
              errors[errorKey] ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors[errorKey] && (
            <p className="text-red-500 text-sm mt-1 animate-pulse">{errors[errorKey][0]}</p>
          )}
        </div>
      ))}

      {/* Kategori */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-1">Pilih Kategori</label>
        <select
          name="category_id"
          onChange={handleChange}
          value={formData.category_id}
          className={`border rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400 transition ${
            errors.category_id ? "border-red-500" : "border-gray-300"
          }`}
        >
          <option value="">-- Pilih Kategori --</option>
          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.category}
            </option>
          ))}
        </select>
        {errors.category_id && (
          <p className="text-red-500 text-sm mt-1 animate-pulse">{errors.category_id[0]}</p>
        )}
      </div>

      {/* Deskripsi */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
        <textarea
          name="description"
          placeholder="Tuliskan deskripsi produk"
          onChange={handleChange}
          rows="3"
          className="border border-gray-300 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* Gambar */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-1">Gambar Produk</label>
        <input
          name="img"
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="border border-gray-300 rounded-lg p-2 bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200"
        />
        {errors.img && (
          <p className="text-red-500 text-sm mt-1 animate-pulse">{errors.img[0]}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md"
      >
        Simpan Produk
      </button>
    </form>
  );
}