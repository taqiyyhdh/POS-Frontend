import { useState, useEffect } from "react";
import Sidebar from "../../layouts/Sidebar";
import Navbar from "../../layouts/Navbar";
import StatCard from "../../components/ui/StatCard";
import Table from "../../components/ui/Table";
import { DollarSign, ShoppingCart, Package, AlertTriangle, Receipt } from "lucide-react";
import { getTransactions } from "../../services/transactionService";
import { getProducts } from "../../services/productService";
import { getFinancialReport } from "../../services/reportService";
import { tanggalHariIni } from "../../utils/tanggal";

export default function Dashboard() {
  const [stats, setStats] = useState({
    todaySales: 0,
    todayCount: 0,
    totalProducts: 0,
    lowStockCount: 0,
  });
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Semua angka dihitung backend, jadi tidak terpotong oleh batas
        // jumlah data per halaman (produk 5, transaksi 10).
        // limit: 1 -> kita hanya butuh pagination.totalItems, bukan datanya.
        const hariIni = tanggalHariIni();
        const [laporanHariIni, semuaProduk, produkMenipis, trxRes] = await Promise.all([
          getFinancialReport({ start_date: hariIni, end_date: hariIni }),
          getProducts({ limit: 1 }),
          getProducts({ limit: 1, max_stock: 5 }),
          getTransactions({ limit: 5 }),
        ]);

        const transactions = trxRes.data || [];

        setStats({
          todaySales: Number(laporanHariIni.summary?.total_omset || 0),
          todayCount: Number(laporanHariIni.summary?.total_transactions || 0),
          totalProducts: semuaProduk.pagination?.totalItems || 0,
          lowStockCount: produkMenipis.pagination?.totalItems || 0,
        });

        // Format Transaksi Terbaru agar sama persis dengan Riwayat Transaksi (5 data teratas)
        const formattedRows = transactions.map((trx, index) => {
          const formattedDate = trx.createdAt
            ? new Date(trx.createdAt).toLocaleString("id-ID", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              }).replace(/\./g, ":")
            : "-";

          // Badge warna metode pembayaran
          const method = trx.payment_method ? trx.payment_method.toUpperCase() : "-";
          let badgeColor = "bg-gray-100 text-gray-700";
          if (method === "TRANSFER") badgeColor = "bg-purple-100 text-purple-700";
          else if (method === "QRIS") badgeColor = "bg-amber-100 text-amber-700";
          else if (method === "CASH") badgeColor = "bg-emerald-100 text-emerald-700";

          return [
            index + 1, // Kolom No
            <div key={trx.id || index} className="flex items-center gap-2 font-medium text-gray-900">
              <Receipt size={15} className="text-blue-600 shrink-0" />
              <span>{trx.invoice_no || "-"}</span>
            </div>,
            formattedDate, // Kolom Waktu
            trx.user?.name || "Kasir", // Kolom Kasir
            <span key={`method-${trx.id || index}`} className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${badgeColor}`}>
              {method}
            </span>, // Kolom Metode dengan Badge
            `Rp ${Number(trx.total_price || 0).toLocaleString("id-ID")}`, // Kolom Total Transaksi
          ];
        });

        setRecentTransactions(formattedRows);
      } catch (err) {
        console.error("Gagal memuat data dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 antialiased">
      {/* Sidebar Fiks/Tetap di Kiri */}
      <Sidebar />

      {/* Area Konten Utama */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-nav-bawah lg:pb-0">
        {/* Header / Navbar */}
        <Navbar title="Dashboard" />

        {/* Isi Dashboard */}
        <div className="p-4 md:p-8 space-y-8">
          {/* Section Kartu Statistik (Grid 4 Kolom Responsif dengan Opsi 2 Layout Vertikal) */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            <StatCard 
              title="Penjualan Hari Ini" 
              value={`Rp ${stats.todaySales.toLocaleString("id-ID")}`} 
              icon={<DollarSign className="w-5 h-5 text-blue-600" />} 
              note="Berdasarkan hari ini"
            />
            <StatCard 
              title="Transaksi" 
              value={stats.todayCount} 
              icon={<ShoppingCart className="w-5 h-5 text-blue-600" />} 
              note="Hari ini"
            />
            <StatCard 
              title="Produk" 
              value={stats.totalProducts} 
              icon={<Package className="w-5 h-5 text-blue-600" />} 
              note="Produk aktif"
            />
            <StatCard 
              title="Stok Menipis" 
              value={stats.lowStockCount} 
              icon={<AlertTriangle className="w-5 h-5 text-amber-500" />} 
              note="Perlu restock"
            />
          </section>

          {/* Section Panel Transaksi Terbaru */}
          <section className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                Transaksi Terbaru
              </h2>
            </div>
            
            <div className="p-4 md:p-6">
              {loading ? (
                <p className="text-center text-sm text-gray-500 py-4">Memuat data...</p>
              ) : (
                <Table 
                  columns={["No", "No. Faktur", "Waktu", "Kasir", "Metode", "Total Transaksi"]} 
                  rows={recentTransactions} 
                />
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}