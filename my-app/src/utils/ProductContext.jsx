// src/utils/ProductContext.jsx
import React, { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "./apiClient";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const queryClient = useQueryClient();

  // --------------------- PRODUCT CRUD ---------------------

  // GET ALL PRODUCTS
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await apiClient.get("/products");
      return res.data.data; // Asumsi API mengembalikan data di res.data.data
    },
  });

  // GET PRODUCT BY ID
  const getProductById = async (id) => {
    try {
      const res = await apiClient.get(`/products/${id}`);
      return res.data.data;
    } catch (error) {
      console.error("Gagal mengambil produk:", error);
      throw error;
    }
  };

  // GET PRODUCTS WITH PAGINATION / FILTER / SEARCH
  const getProducts = async ({
    page = 1,
    limit = 10,
    category_id = "",
    keyword = "",
  }) => {
    try {
      const res = await apiClient.get(
        `/products?page=${page}&limit=${limit}&category_id=${category_id}&keyword=${keyword}`
      );
      return res.data.data;
    } catch (error) {
      console.error("Gagal mengambil produk:", error);
      throw error;
    }
  };

  // ADD PRODUCT
  const addProduct = async (formData) => {
    const response = await apiClient.post("/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    queryClient.invalidateQueries({ queryKey: ["products"] });
    return response;
  };

  // UPDATE PRODUCT
  const updateProduct = async (id, formData) => {
    const response = await apiClient.post(
      `/products/${id}?_method=PUT`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    queryClient.invalidateQueries({ queryKey: ["products"] });
    return response;
  };

  // DELETE PRODUCT
  const deleteProduct = useMutation({
    mutationFn: async (id) => await apiClient.delete(`/products/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  // --------------------- CATEGORIES ---------------------
  const getCategories = async () => {
    const res = await apiClient.get("/categories");
    return res.data;
  };

  // --------------------- CHECKOUT ---------------------
  const createCheckout = useMutation({
    mutationFn: async (checkoutData) => {
      // Kirim data checkout ke endpoint Laravel
      const res = await apiClient.post("/checkout", checkoutData);
      return res.data;
    },
    onSuccess: () => {
      console.log("✅ Checkout berhasil disimpan ke database");
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: (err) => {
      console.error(
        "❌ Gagal menyimpan checkout:",
        err.response?.data || err.message
      );

      // 🔥 Lempar error dengan pesan yang lebih spesifik ke komponen Checkout
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Gagal terhubung ke server atau terjadi kesalahan tak terduga saat checkout.";

      throw new Error(errorMessage);
    },
  });

  // --------------------- CONTEXT PROVIDER ---------------------
  return (
    <ProductContext.Provider
      value={{
        products,
        isLoading,
        isError,
        getProductById,
        getProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        getCategories,
        createCheckout, // Fungsi untuk menyimpan checkout
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
