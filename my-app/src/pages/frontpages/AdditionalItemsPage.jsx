import React, { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../utils/CartContext";
import { useProducts } from "../../utils/ProductContext";

export default function AdditionalItemsPage() {
const navigate = useNavigate();
const location = useLocation();
const { selectedItems } = location.state || { selectedItems: [] };

const { products, isLoading, isError } = useProducts();
const { addToCart } = useCart();

const [selectedAddons, setSelectedAddons] = useState([]);

const toggleAddon = (addon) => {
setSelectedAddons((prev) =>
prev.find((a) => a.id === addon.id)
? prev.filter((a) => a.id !== addon.id)
: [...prev, addon]
);
};

const handleNext = () => {
navigate("/checkout", { state: { selectedItems, selectedAddons } });
};

// Hitung total
const totalMainItems = useMemo(() => {
return selectedItems.reduce((acc, item) => {
const toppingTotal = item.toppings
? item.toppings.reduce((sum, t) => sum + (t.price || 0), 0)
: 0;
return acc + (item.price + toppingTotal) * item.quantity;
}, 0);
}, [selectedItems]);

const totalAddons = useMemo(
() => selectedAddons.reduce((acc, a) => acc + a.price, 0),
[selectedAddons]
);

const grandTotal = totalMainItems + totalAddons;

// Filter produk: hanya Sidedish & Minuman
const addonProducts = products
? products.filter(
(p) =>
p.category &&
["sidedish", "minuman"].includes(p.category.name.toLowerCase())
)
: [];

if (isLoading)
return <div className="p-6 text-center">Memuat item tambahan...</div>;
if (isError)
return ( <div className="p-6 text-center text-red-600">
Gagal memuat produk tambahan. </div>
);

return ( <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
{/* Header */} <div className="text-center mb-10"> <h1 className="text-3xl font-bold text-gray-900 mb-2">
Tambahkan Menu Ekstra 🍟 </h1> <p className="text-gray-600 max-w-md mx-auto">
Pilih item tambahan dari kategori “Sidedish” dan “Minuman”. </p> </div>

```
  {/* Ringkasan Pesanan */}
  <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 w-full max-w-2xl mb-12">
    <div className="flex justify-between items-start mb-3">
      <h2 className="text-lg font-semibold text-gray-800">
        Ringkasan Pesanan
      </h2>
      <div className="text-right">
        <p className="text-xs text-gray-500">Total Keseluruhan</p>
        <p className="text-xl font-bold text-gray-900">
          Rp {grandTotal.toLocaleString("id-ID")}
        </p>
        {selectedAddons.length > 0 && (
          <p className="text-xs text-gray-600 mt-1">
            Termasuk {selectedAddons.length} item tambahan
          </p>
        )}
      </div>
    </div>

    <hr className="border-gray-200 mb-4" />

    <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
      {selectedItems.map((item, i) => {
        const toppingTotal = item.toppings
          ? item.toppings.reduce((sum, t) => sum + (t.price || 0), 0)
          : 0;
        const totalPerItem = (item.price + toppingTotal) * item.quantity;
        return (
          <div
            key={i}
            className="flex justify-between items-start border-b border-gray-100 pb-2 last:border-0"
          >
            <div>
              <p className="font-medium text-gray-900 text-sm">{item.name}</p>
              <p className="text-xs text-gray-600">
                {item.quantity} x Rp {item.price.toLocaleString("id-ID")}
              </p>
              {item.toppings && item.toppings.length > 0 && (
                <p className="text-xs text-gray-500 mt-0.5">
                  + {item.toppings.length} topping
                </p>
              )}
            </div>
            <p className="font-semibold text-gray-900 text-sm">
              Rp {totalPerItem.toLocaleString("id-ID")}
            </p>
          </div>
        );
      })}
    </div>
  </div>

  {/* Grid Addon */}
  <div className="w-full max-w-6xl mb-12">
    <h2 className="text-2xl font-semibold text-gray-900 text-center mb-6">
      Pilih Item Tambahan
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {addonProducts.map((addon) => {
        const isSelected = selectedAddons.some((a) => a.id === addon.id);
        return (
          <div
            key={addon.id}
            onClick={() => toggleAddon(addon)}
            className={`relative bg-white rounded-2xl border transition-all duration-200 cursor-pointer hover:shadow-xl hover:-translate-y-1 p-5 ${
              isSelected ? "border-black ring-2 ring-black" : "border-gray-200"
            }`}
          >
            <div className="relative w-full flex justify-center">
              <img
                src={addon.img_url ? addon.img_url : "/img/placeholder.png"}
                alt={addon.name}
                className="w-40 h-40 object-contain mb-4 rounded-lg"
              />
            </div>

            <h2 className="font-semibold text-gray-900 text-lg">{addon.name}</h2>
            <p className="text-gray-600 text-sm">
              Rp {addon.price.toLocaleString("id-ID")}
            </p>

            {isSelected && (
              <div className="absolute top-3 right-3 bg-black text-white text-xs px-2 py-1 rounded-lg shadow-md">
                ✓ Dipilih
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>

  {/* Tombol Lanjut */}
  <button
    onClick={handleNext}
    className="bg-black hover:bg-gray-800 text-white font-semibold py-3 px-12 rounded-xl shadow-lg transition-all text-lg"
  >
    Lanjut ke Checkout →
  </button>
</div>


);
}