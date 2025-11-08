import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../../utils/ProductContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById } = useProducts();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id, getProductById]);

  const handleAddComment = () => {
    if (!commentInput.trim()) return;
    setComments([...comments, { text: commentInput, rating }]);
    setCommentInput("");
    setRating(0);
    setHoverRating(0);
  };

  if (isLoading) return <div className="p-6 text-center">Memuat produk...</div>;
  if (isError || !product)
    return <div className="p-6 text-center text-red-600">Gagal memuat produk.</div>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="bg-white rounded-xl shadow-md border p-4 space-y-4">
        {/* Tombol kembali */}
        <button
          onClick={() => navigate("/")}
          className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md font-medium"
        >
          Kembali ke Dashboard
        </button>

        {/* Gambar & Info Produk */}
        <img src={product.img_url} alt={product.name} className="w-full h-64 object-contain rounded-lg" />
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-gray-700">
          Harga: <span className="font-semibold">Rp {product.price.toLocaleString("id-ID")}</span> | Stok: <span className="font-semibold">{product.stock}</span>
        </p>
        <p className="text-gray-700 border-t pt-2">{product.description}</p>

        {/* Rating */}
        <div>
          <div className="flex space-x-1 mb-2">
            {[1,2,3,4,5].map((star) => (
              <svg
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                xmlns="http://www.w3.org/2000/svg"
                className={`h-6 w-6 cursor-pointer ${star <= (hoverRating || rating) ? "text-yellow-400" : "text-gray-300"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.96c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.96a1 1 0 00-.364-1.118L2.034 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
              </svg>
            ))}
          </div>
          <p className="text-sm text-gray-500">Rating Anda: {rating}/5</p>
        </div>

        {/* Komentar */}
        <textarea
          className="border border-gray-300 rounded p-2 w-full mb-2"
          rows="3"
          placeholder="Tuliskan komentar..."
          value={commentInput}
          onChange={(e) => setCommentInput(e.target.value)}
        />
        <button
          onClick={handleAddComment}
          className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md font-medium w-full"
        >
          Tambah Komentar
        </button>

        {/* List Komentar */}
        <div>
          <h2 className="font-semibold mt-4 mb-2">Komentar:</h2>
          {comments.length === 0 ? (
            <p className="text-gray-500">Belum ada komentar.</p>
          ) : (
            <ul className="space-y-2">
              {comments.map((c,i) => (
                <li key={i} className="border p-2 rounded shadow-sm">
                  <div className="flex items-center mb-1">
                    {[1,2,3,4,5].map((star) => (
                      <svg
                        key={star}
                        xmlns="http://www.w3.org/2000/svg"
                        className={`h-4 w-4 ${star <= c.rating ? "text-yellow-400" : "text-gray-300"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.96c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.96a1 1 0 00-.364-1.118L2.034 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
                      </svg>
                    ))}
                  </div>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
