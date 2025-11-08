import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useProducts } from "../../utils/ProductContext"; 
// Impor ikon untuk visualisasi error
import { AlertTriangle, X } from 'lucide-react'; 
import { useCart } from "../../utils/CartContext";

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedItems = [], selectedAddons = [] } = location.state || {};

  // Ambil fungsi createCheckout dari context
  const { createCheckout } = useProducts(); // createCheckout memiliki status isLoading
  const { removeItems } = useCart(); // pastikan ini ada

  // Menghapus state 'name'
  const [paymentMethod, setPaymentMethod] = useState("paylater");
  const [showPayLaterPopup, setShowPayLaterPopup] = useState(false);
  const [showQrisPopup, setShowQrisPopup] = useState(false);
  const [dueDate, setDueDate] = useState("");
  const [checkoutError, setCheckoutError] = useState(null); // State untuk error

  const SERVICE_FEE = 5000;

  // Hitung subtotal item
  const subtotalItems =
    (selectedItems?.reduce((sum, item) => {
      const toppingTotal = item.toppings
        ? item.toppings.reduce((tSum, t) => tSum + (t.price || 0), 0)
        : 0;
      const perItem = (item.price || 0) + toppingTotal;
      return sum + perItem * (item.quantity || 1);
    }, 0) || 0) +
    (selectedAddons?.reduce((sum, a) => sum + (a.price || 0), 0) || 0);

  const totalHarga = subtotalItems + SERVICE_FEE;

  // ================== HANDLE SUBMIT ==================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setCheckoutError(null); // Reset error saat submit

    const checkoutData = {
      // Menghapus pengiriman 'name' dari frontend. Backend harus menggunakan default 'Guest'.
      payment_method: paymentMethod,
      total_amount: totalHarga,
      subtotal_items: subtotalItems,
      service_fee: SERVICE_FEE,
      selected_items: selectedItems,
      selected_addons: selectedAddons,
    };

    // 🔥 kirim lewat context → API Laravel
    createCheckout.mutate(checkoutData, {
      onSuccess: () => {
        removeItems([...selectedItems, ...selectedAddons]);
        // Logika setelah sukses
        if (paymentMethod === "paylater") {
          const today = new Date();
          const futureDate = new Date(today);
          futureDate.setDate(today.getDate() + 30);
          const formatted = futureDate.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          });
          setDueDate(formatted);
          setShowPayLaterPopup(true);
        } else if (paymentMethod === "qris") {
          setShowQrisPopup(true);
        }
      },
      onError: (err) => {
        console.error("❌ Gagal menyimpan transaksi:", err);
        // Tangkap pesan error dari Context dan tampilkan di UI
        setCheckoutError(err.message || "Gagal memproses checkout. Silakan coba lagi.");
      },
    });
  };

  // ================== VALIDASI ==================
  if (selectedItems.length === 0 && selectedAddons.length === 0) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded-lg mb-6">
          ⚠ Anda belum memilih barang apapun. Silakan pilih barang terlebih dahulu sebelum checkout.
        </div>
        <button
          onClick={() => navigate("/")}
          className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-lg transition-all"
        >
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  // ================== RENDER ==================
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Checkout</h1>
      
      {/* TAMPILAN ERROR */}
      {checkoutError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative transition-opacity duration-300">
          <strong className="font-bold mr-2 flex items-center">
            <AlertTriangle className="inline w-5 h-5 mr-1" />
            Error Checkout!
          </strong>
          <span className="block mt-1 sm:inline text-sm">{checkoutError}</span>
          <span 
            className="absolute top-0 bottom-0 right-0 px-4 py-3 cursor-pointer"
            onClick={() => setCheckoutError(null)}
          >
            <X className="w-4 h-4" />
          </span>
        </div>
      )}

      {/* Ringkasan Pesanan */}
      <div className="space-y-5">
        {selectedItems.map((item) => {
          const toppingTotal = item.toppings
            ? item.toppings.reduce((sum, t) => sum + (t.price || 0), 0)
            : 0;
          const totalPerItem = (item.price + toppingTotal) * (item.quantity || 1);
          return (
            <div key={item.id} className="border p-4 rounded-lg shadow-sm bg-white">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-lg text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {item.quantity} x Rp {item.price.toLocaleString("id-ID")}
                  </p>
                </div>
                <p className="font-semibold text-gray-900">
                  Rp {totalPerItem.toLocaleString("id-ID")}
                </p>
              </div>

              {item.toppings && item.toppings.length > 0 && (
                <div className="bg-gray-50 border rounded-lg p-3 mt-3">
                  <p className="font-semibold text-gray-700 mb-1 text-sm">Topping:</p>
                  <ul className="list-disc ml-5 text-sm text-gray-700">
                    {item.toppings.map((top, i) => (
                      <li key={i}>
                        {top.name} (+Rp {top.price.toLocaleString("id-ID")})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}

        {selectedAddons.length > 0 && (
          <div className="border-t pt-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Tambahan Menu:
            </h2>
            <ul className="space-y-2">
              {selectedAddons.map((addon) => (
                <li key={addon.id} className="flex justify-between text-gray-700">
                  <span>{addon.name}</span>
                  <span>Rp {addon.price.toLocaleString("id-ID")}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-4 border-t space-y-2">
          <div className="flex justify-between text-base text-gray-700">
            <span>Subtotal Barang:</span>
            <span className="font-medium">Rp {subtotalItems.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between text-base text-red-600">
            <span>Biaya Layanan:</span>
            <span className="font-medium">Rp {SERVICE_FEE.toLocaleString("id-ID")}</span>
          </div>
        </div>

        <div className="text-right font-bold text-xl pt-4 border-t border-dashed">
          Total Pembayaran: Rp {totalHarga.toLocaleString("id-ID")}
        </div>
      </div>

      {/* Form Pembayaran */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Metode Pembayaran</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="paylater">Pay Later (Bayar Nanti)</option>
            <option value="qris">QRIS</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={createCheckout.isLoading} // Tombol dinonaktifkan saat loading
          className={`w-full font-semibold py-3 rounded-lg transition-all ${
            createCheckout.isLoading 
              ? 'bg-gray-400 cursor-not-allowed text-gray-600' // Tampilan saat loading
              : 'bg-black hover:bg-gray-800 text-white' // Tampilan normal
          }`}
        >
          {createCheckout.isLoading ? 'Memproses Pembayaran...' : 'Lanjutkan Pembayaran'}
        </button>
      </form>

      {/* Popup PayLater */}
      {showPayLaterPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 shadow-lg max-w-sm w-full text-center space-y-3">
            <h2 className="text-xl font-semibold text-gray-800">Pembayaran Pay Later</h2>
            <p className="text-gray-700">
              Terima kasih!<br />
              {/* Menghilangkan {name} karena tidak ada input nama */}
              Pembayaran Anda jatuh tempo pada:
            </p>
            <p className="font-bold text-lg text-gray-900">{dueDate}</p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
            >
              Selesai
            </button>
          </div>
          </div>
      )}

      {/* Popup QRIS */}
      {showQrisPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center relative border border-gray-200">
            <div className="absolute top-0 left-0 w-full h-1 bg-black rounded-t-3xl"></div>
            <h2 className="text-2xl font-bold text-gray-900 mt-4 mb-2">Pembayaran QRIS</h2>
            <p className="text-gray-600 mb-6">
              Silakan <span className="font-semibold text-gray-900">scan kode QR</span> di bawah ini untuk menyelesaikan pembayaran Anda.
            </p>
            <div className="bg-gray-100 rounded-xl border border-gray-300 p-5 shadow-inner mb-6">
              <img src="/qris.jpg" alt="Kode QRIS" className="w-56 h-56 mx-auto object-contain rounded-lg" />
            </div>
            <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-200">
              <p className="text-gray-600 text-sm">Total Pembayaran</p>
              <p className="text-2xl font-bold text-black">Rp {totalHarga.toLocaleString("id-ID")}</p>
            </div>
            <button
              onClick={() => navigate("/")}
              className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-3 rounded-lg shadow-md transition-transform transform hover:scale-105 active:scale-95"
            >
              Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  );
}