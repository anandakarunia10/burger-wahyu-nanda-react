import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import apiClient from "../../utils/apiClient";

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await apiClient.get("/transactions");
        setTransactions(res.data.data || []);
      } catch (err) {
        toast.error("Gagal memuat data transaksi!");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  if (loading) {
    return <p className="text-center py-8 text-orange-600">Memuat transaksi...</p>;
  }

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-orange-700 mb-6">📄 Daftar Transaksi</h2>

      {transactions.length === 0 ? (
        <p className="text-gray-500 text-center">Belum ada transaksi</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow">
          <table className="w-full border border-gray-300">
            <thead className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white text-sm">
              <tr>
                <th className="px-4 py-3 border">ID</th>
                <th className="px-4 py-3 border">Nama Pembeli</th>
                <th className="px-4 py-3 border">Total</th>
                <th className="px-4 py-3 border">Metode</th>
                <th className="px-4 py-3 border">Status</th>
                <th className="px-4 py-3 border">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((trx) => (
                <tr
                  key={trx.id}
                  className="odd:bg-white even:bg-gray-50 hover:bg-orange-50 transition"
                >
                  <td className="px-4 py-3 border text-center">{trx.id}</td>
                  <td className="px-4 py-3 border">{trx.customer_name}</td>
                  <td className="px-4 py-3 border font-semibold text-orange-700">
                    Rp {trx.total_amount?.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 border">{trx.payment_method}</td>
                  <td className="px-4 py-3 border">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        trx.status === "Sukses"
                          ? "bg-green-100 text-green-700"
                          : trx.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {trx.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 border text-sm text-gray-600">
                    {new Date(trx.created_at).toLocaleString("id-ID")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}