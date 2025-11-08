import React, { useState } from "react";
import { useCart } from "../../utils/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, updateToppings } = useCart();
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedToppings, setSelectedToppings] = useState({});
  const navigate = useNavigate();

  const toppingsList = [
    { name: "Keju", price: 5000 },
    { name: "Saus Pedas", price: 3000 },
    { name: "Scrambled Egg", price: 6000 },
  ];

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleTopping = (itemId, topping) => {
    setSelectedToppings((prev) => {
      const itemToppings = prev[itemId] || [];
      let updated;
      
      if (itemToppings.includes(topping.name)) {
        return {
          ...prev,
          [itemId]: itemToppings.filter((t) => t !== topping.name),
        };
      } else {
        return {
          ...prev,
          [itemId]: [...itemToppings, topping.name],
        };
      }
    });
  };

  const calculateTotalPrice = (item) => {
    const toppings = selectedToppings[item.id] || [];
    const toppingCost = toppings.reduce((sum, t) => {
      const topping = toppingsList.find((top) => top.name === t);
      return sum + (topping ? topping.price : 0);
    }, 0);
    return (item.price + toppingCost) * item.quantity;
  };

  const calculateGrandTotal = () => {
    return cart
      .filter((item) => selectedIds.includes(item.id))
      .reduce((sum, item) => sum + calculateTotalPrice(item), 0);
  };

  const handleCheckoutSelected = () => {
  const selectedItems = cart
    .filter((item) => selectedIds.includes(item.id))
    .map((item) => {
      const toppingNames = selectedToppings[item.id] || [];

      // ambil data lengkap topping dari toppingList
      const toppings = toppingsList.filter((top) =>
        toppingNames.includes(top.name)
      );

      return {
        ...item,
        toppings,
        totalPrice: calculateTotalPrice(item),
      };
    });

  navigate("/additional-item", { state: { selectedItems } });
  };

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-3">
          🛒 Keranjang Belanja
        </h1>

        <div className="text-right text-gray-700 font-medium mb-4">
          Total Barang:{" "}
          <span className="font-bold text-black">{totalQuantity}</span> item
        </div>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600 py-8">Keranjang masih kosong 😢</p>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(item.id)}
                      onChange={() => toggleSelect(item.id)}
                      className="w-5 h-5 accent-blue-600"
                    />
                    <img
                      src={item.img_url}
                      alt={item.name}
                      className="w-20 h-20 object-contain rounded-lg border"
                    />
                    <div>
                      <h2 className="font-semibold text-gray-800 text-lg">{item.name}</h2>
                      <p className="text-gray-600 font-medium">
                        Harga dasar: Rp {item.price.toLocaleString("id-ID")}
                      </p>

                      <div className="mt-3 flex items-center space-x-3">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 font-bold text-lg"
                        >
                          −
                        </button>
                        <span className="font-semibold text-gray-800">{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 font-bold text-lg"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      Rp {calculateTotalPrice(item).toLocaleString("id-ID")}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      Hapus
                    </button>
                  </div>
                </div>

                {/* Topping */}
                <div className="mt-4 border-t pt-3">
                  <h3 className="text-gray-700 font-medium mb-2">
                    Pilih Topping Tambahan:
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {toppingsList.map((topping) => (
                      <label
                        key={topping.name}
                        className={`flex items-center space-x-2 border rounded-lg px-3 py-2 cursor-pointer transition ${
                          selectedToppings[item.id]?.includes(topping.name)
                            ? "bg-blue-100 border-blue-500"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedToppings[item.id]?.includes(topping.name) || false}
                          onChange={() => toggleTopping(item.id, topping)}
                        />
                        <span className="text-sm text-gray-800">
                          {topping.name} (+Rp {topping.price.toLocaleString("id-ID")})
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <div className="flex flex-col sm:flex-row justify-end items-center gap-4 mt-8 border-t pt-4">
              <div className="text-lg font-semibold text-gray-800">
                Total Harga:{" "}
                <span className="text-black">
                  Rp {calculateGrandTotal().toLocaleString("id-ID")}
                </span>
              </div>
              <button
                onClick={handleCheckoutSelected}
                disabled={selectedIds.length === 0}
                className={`px-6 py-3 rounded-lg font-semibold text-white transition ${
                  selectedIds.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black hover:bg-gray-800"
                }`}
              >
                Checkout Barang Terpilih
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
