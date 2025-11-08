import { Link } from "react-router-dom";
import { confirmDeleteToast } from "../../component/confirmDeleteToast";
import ProductFilterPanel from "../../component/ProductFilterPanel";
import PaginationControl from "../../component/PaginationControl";
import { useProducts } from "../../utils/ProductContext";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const { getProducts, deleteProduct } = useProducts();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState({ keyword: "", category: "" });

  const fetchProducts = async (page = 1, filterData = filter) => {
    setIsLoading(true);
    try {
      const data = await getProducts({
        page,
        limit: 10,
        category_id: filterData.category,
        keyword: filterData.keyword,
      });
      setProducts(data.items || data);
      setTotalPages(data.totalPages || 1);
      setCurrentPage(page);
    } catch (err) {
      console.error(err);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = (id) => {
    confirmDeleteToast(async () => {
      try {
        await deleteProduct.mutateAsync(id);
        toast.success("Produk berhasil dihapus!");
        fetchProducts(currentPage);
      } catch (error) {
        toast.error("Terjadi kesalahan saat menghapus produk.");
        console.error("Delete Error:", error);
      }
    });
  };

  const handleSearch = (filterData) => {
    setFilter(filterData);
    fetchProducts(1, filterData);
  };

  const handlePageChange = (page) => {
    fetchProducts(page);
  };

  if (isLoading)
    return <p className="p-4 text-orange-600">Loading data produk...</p>;
  if (isError)
    return (
      <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        Error loading products. Pastikan server API berjalan!
      </div>
    );

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-orange-700">Manajemen Produk</h1>

      <ProductFilterPanel onSearch={handleSearch} />

      <div className="my-4">
        <Link
          to="/admin/add-product"
          className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
        >
          + Tambah Produk
        </Link>
      </div>

      <div className="overflow-x-auto rounded-lg shadow">
        <table className="table-auto w-full border border-gray-300">
          <thead className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white text-sm">
            <tr>
              <th className="p-3 border">No</th>
              <th className="p-3 border">Image</th>
              <th className="p-3 border">Nama</th>
              <th className="p-3 border">Harga</th>
              <th className="p-3 border">Stok</th>
              <th className="p-3 border">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((p, index) => (
              <tr
                key={p.id}
                className="odd:bg-white even:bg-gray-50 hover:bg-orange-50 transition"
              >
                <td className="p-3 border text-center">{index + 1}</td>
                <td className="p-3 border">
                  <img
                    src={p.img_url}
                    alt={p.name}
                    className="w-16 h-16 object-cover rounded shadow-sm"
                  />
                </td>
                <td className="p-3 border">
                  <span className="font-semibold">{p.name}</span>
                  <br />
                  <small className="text-orange-600">#{p.category?.name}</small>
                </td>
                <td className="p-3 border whitespace-nowrap">Rp. {p.price}</td>
                <td className="p-3 border text-center">{p.stock}</td>
                <td className="p-3 border whitespace-nowrap space-x-2">
                  <Link
                    to={`/admin/edit-product/${p.id}`}
                    className="text-sm bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200 transition"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-sm bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200 transition"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PaginationControl
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {products?.length === 0 && !isLoading && !isError && (
        <p className="p-4 text-center text-gray-500">
          Tidak ada produk ditemukan.
        </p>
      )}
    </div>
  );
}