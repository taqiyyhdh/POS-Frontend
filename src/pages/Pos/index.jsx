import { useState, useEffect, useMemo, useRef } from "react";
import Sidebar from "../../layouts/Sidebar";
import Navbar from "../../layouts/Navbar";
import PosProductCard from "./PosProductCard";
import PosCartItem from "./PosCartItem";
import InvoiceModal from "./InvoiceModal";
import Pagination from "../../components/ui/Pagination";
import { Search, ShoppingCart, CreditCard, Banknote, QrCode, ArrowLeftRight, Loader2 } from "lucide-react";
import { getProducts } from "../../services/productService";
import { getCategory } from "../../services/categoryService";
import { createTransaction } from "../../services/transactionService";

export default function Pos() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  // Filter Kategori cukup satu state untuk Kategori Utama (Parent)
  const [selectedCategory, setSelectedCategory] = useState("");

  // State Pagination & Limit untuk Katalog POS
  const [page, setPage] = useState(1);
  const limit = 12; // Batasi 12 produk per halaman agar pas di grid kasir
  const [pagination, setPagination] = useState({ totalPages: 1, totalItems: 0 });

  // Cart & Payment States
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("cash"); // 'cash' | 'transfer' | 'qris'
  const [bayar, setBayar] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Modal State
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);

  // Ambil data kategori sekali saat pertama kali dibuka
  useEffect(() => {
    fetchCategories();
  }, []);

  // Ambil data produk setiap kali pencarian, filter kategori, atau halaman berubah
  useEffect(() => {
    fetchProducts();
  }, [search, selectedCategory, page]);

  // Helper rekursif untuk mendapatkan seluruh ID anak kategori di bawah kategori utama
  const getAllChildCategoryIds = (parentId) => {
    const numericParentId = Number(parentId);
    let ids = [numericParentId];

    const children = categories.filter((c) => Number(c.parent_id) === numericParentId);
    children.forEach((child) => {
      ids = [...ids, ...getAllChildCategoryIds(child.id)];
    });

    return ids;
  };

  const fetchProducts = async () => {
    try {
      // Ambil produk dari backend (tanpa mengirim category_id agar backend tidak error)
      const response = await getProducts({
        search,
        page,
        limit,
      });

      let productList = response.data || [];

      let mappedProducts = productList.map((p) => ({
        id: p.id,
        nama_produk: p.product_name || p.nama_produk,
        harga_jual: Number(p.selling_price !== undefined ? p.selling_price : p.harga_jual),
        stok: Number(p.stock !== undefined ? p.stock : p.stok),
        kategori_id: p.category_id !== undefined ? p.category_id : p.kategori_id,
        image: p.image || p.foto || null,
      }));

      // --- FILTER KATEGORI UTAMA SECARA LOKAL DI FRONTEND ---
      if (selectedCategory) {
        const validCategoryIds = getAllChildCategoryIds(selectedCategory).map((id) => String(id));
        mappedProducts = mappedProducts.filter((p) => validCategoryIds.includes(String(p.kategori_id)));
      }

      setProducts(mappedProducts);

      // Tangkap metadata pagination dari backend
      if (response.pagination) {
        setPagination({
          totalPages: response.pagination.totalPages || 1,
          totalItems: response.pagination.totalItems || 0,
        });
      }
    } catch (err) {
      console.error("Gagal memuat produk POS:", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const catRes = await getCategory();
      const rawCategoryData = Array.isArray(catRes)
        ? catRes
        : Array.isArray(catRes.data)
        ? catRes.data
        : catRes.data?.data || [];

      const flattenedCategories = [];

      const extractCategories = (items, defaultParentId = null) => {
        if (!Array.isArray(items)) return;

        items.forEach((item) => {
          const currentParentId =
            item.parent_id !== undefined && item.parent_id !== null
              ? item.parent_id && Number(item.parent_id) !== 0
                ? Number(item.parent_id)
                : null
              : defaultParentId;

          flattenedCategories.push({
            id: Number(item.id),
            nama_kategori: item.category_name || item.nama_kategori || item.name || "Tanpa Nama",
            parent_id: currentParentId,
          });

          if (item.subcategories && Array.isArray(item.subcategories) && item.subcategories.length > 0) {
            extractCategories(item.subcategories, Number(item.id));
          }
        });
      };

      extractCategories(rawCategoryData);
      setCategories(flattenedCategories);
    } catch (err) {
      console.error("Gagal memuat kategori:", err);
    }
  };

  // Hanya ambil kategori Level 1 (Kategori Utama / Parent)
  const level1Options = useMemo(
    () => categories.filter((c) => c.parent_id === null || c.parent_id === undefined || c.parent_id === 0),
    [categories]
  );

  // Cart Operations
  const handleAddToCart = (product) => {
    const itemInCart = cart.find((i) => i.id === product.id);
    const currentQty = itemInCart ? itemInCart.qty : 0;

    if (product.stok - currentQty <= 0) return;

    setCart((prevCart) => {
      if (itemInCart) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            if (newQty > item.stok) return item;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalHarga = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.harga_jual * item.qty, 0);
  }, [cart]);

  // Bilah "Lihat keranjang" di ponsel: jumlah barang + gulir ke kartu keranjang
  const jumlahItem = cart.reduce((sum, item) => sum + item.qty, 0);
  const keranjangRef = useRef(null);
  const lihatKeranjang = () => {
    keranjangRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const nominalBayar = paymentMethod === "cash" ? Number(bayar) || 0 : totalHarga;
  const kembali = paymentMethod === "cash" ? nominalBayar - totalHarga : 0;

  const isPaymentValid =
    cart.length > 0 &&
    (paymentMethod !== "cash" || (paymentMethod === "cash" && nominalBayar >= totalHarga));

  const handleCheckout = async () => {
    if (!isPaymentValid || submitting) return;

    setSubmitting(true);

    // user_id tidak dikirim lagi: backend mengambilnya dari token login
    const transactionPayload = {
      payment_method: paymentMethod,
      paid_amount: nominalBayar,
      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.qty,
        selling_price: item.harga_jual,
        subtotal: item.harga_jual * item.qty,
      })),
    };

    try {
      const response = await createTransaction(transactionPayload);
      const createdData = response.data || response;

      const invoiceData = {
        invoice_no: createdData.invoice_no || `TRX-${Date.now().toString().slice(-6)}`,
        total_price: totalHarga,
        payment: paymentMethod,
        bayar: nominalBayar,
        kembali: kembali,
        items: [...cart],
        tanggal: createdData.created_at
          ? new Date(createdData.created_at).toLocaleString("id-ID")
          : new Date().toLocaleString("id-ID"),
      };

      setLastTransaction(invoiceData);
      setIsReceiptOpen(true);
      setCart([]);
      setBayar("");

      await fetchProducts();
    } catch (err) {
      console.error("Gagal melakukan transaksi:", err);
      alert(
        err.response?.data?.message || "Terjadi kesalahan saat memproses transaksi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 antialiased">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 h-layar-tanpa-nav lg:h-dvh overflow-y-auto">
        <Navbar title="Point of Sale (Kasir)" />

        <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* KATALOG PRODUK (7 Kolom) */}
          <div className="lg:col-span-7 space-y-4 flex flex-col">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari nama produk..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                />
              </div>

              {/* FILTER KATEGORI UTAMA BERBENTUK TOMBOL (BUTTON/PILL) */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("");
                    setPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === ""
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Semua Kategori
                </button>

                {level1Options.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(c.id);
                      setPage(1);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      String(selectedCategory) === String(c.id)
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {c.nama_kategori}
                  </button>
                ))}
              </div>
            </div>

            {/* GRID PRODUK & PAGINATION */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between flex-1 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 content-start">
                {products.length > 0 ? (
                  products.map((product) => {
                    const itemInCart = cart.find((i) => i.id === product.id);
                    const currentQty = itemInCart ? itemInCart.qty : 0;
                    const availableStock = product.stok - currentQty;

                    return (
                      <PosProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                        availableStock={availableStock}
                        currentQty={currentQty}
                      />
                    );
                  })
                ) : (
                  <div className="col-span-full py-16 text-center text-slate-400 text-sm">
                    Tidak ada produk ditemukan.
                  </div>
                )}
              </div>

              {/* FOOTER: INFO & KOMPONEN PAGINATION */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Menampilkan halaman {page} dari {pagination.totalPages} ({pagination.totalItems} total produk)
                </p>
                <Pagination
                  page={page}
                  totalPages={pagination.totalPages}
                  onPageChange={setPage}
                />
              </div>
            </div>
          </div>

          {/* KERANJANG & PEMBAYARAN (5 Kolom) */}
          <div
            ref={keranjangRef}
            className="scroll-mt-4 lg:sticky lg:top-6 lg:col-span-5 bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 h-fit">
            <div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                  <h2 className="font-bold text-slate-800">Keranjang Belanja</h2>
                </div>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="text-xs text-rose-600 hover:underline cursor-pointer font-medium"
                  >
                    Bersihkan
                  </button>
                )}
              </div>

              <div className="divide-y divide-slate-100 max-h-[260px] overflow-y-auto my-2 pr-1">
                {cart.length === 0 ? (
                  <div className="text-center py-10 text-slate-400 text-sm">
                    <p>Keranjang masih kosong.</p>
                    <p className="text-xs text-slate-300 mt-1">Klik produk di samping untuk menambahkan.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <PosCartItem
                      key={item.id}
                      item={item}
                      onUpdateQty={handleUpdateQty}
                      onRemove={handleRemoveFromCart}
                    />
                  ))
                )}
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="flex justify-between items-center text-slate-600 text-sm">
                <span>Total Belanja:</span>
                <span className="text-xl font-bold text-slate-900">
                  Rp {totalHarga.toLocaleString("id-ID")}
                </span>
              </div>

              {/* METODE PEMBAYARAN */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Metode Pembayaran
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`min-h-11 lg:min-h-0 py-2 px-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === "cash"
                        ? "bg-blue-50 border-blue-600 text-blue-700 font-bold shadow-sm"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Banknote size={15} />
                    <span>Cash</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("transfer")}
                    className={`min-h-11 lg:min-h-0 py-2 px-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === "transfer"
                        ? "bg-blue-50 border-blue-600 text-blue-700 font-bold shadow-sm"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <ArrowLeftRight size={15} />
                    <span>Transfer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("qris")}
                    className={`min-h-11 lg:min-h-0 py-2 px-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === "qris"
                        ? "bg-blue-50 border-blue-600 text-blue-700 font-bold shadow-sm"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <QrCode size={15} />
                    <span>QRIS</span>
                  </button>
                </div>
              </div>

              {/* INPUT NOMINAL TUNAI */}
              {paymentMethod === "cash" ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Nominal Uang Tunai (Rp)
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      value={bayar}
                      onChange={(e) => setBayar(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {[totalHarga, 50000, 100000].map((amt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setBayar(String(amt))}
                        disabled={totalHarga === 0}
                        className="min-h-11 lg:min-h-0 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 active:bg-slate-300 disabled:opacity-50 rounded font-medium text-slate-700 transition-colors cursor-pointer"
                      >
                        {amt === totalHarga && amt > 0
                          ? "Uang Pas"
                          : `Rp ${(amt / 1000).toLocaleString("id-ID")}k`}
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-slate-500">Kembalian:</span>
                    <span
                      className={`font-bold text-sm ${
                        kembali < 0 ? "text-rose-500" : "text-emerald-600"
                      }`}
                    >
                      Rp {kembali > 0 ? kembali.toLocaleString("id-ID") : 0}
                    </span>
                  </div>
                </>
              ) : (
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-500 text-center">
                  Pembayaran non-tunai ({paymentMethod.toUpperCase()}) akan diproses senilai{" "}
                  <span className="font-bold text-slate-800">
                    Rp {totalHarga.toLocaleString("id-ID")}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                disabled={!isPaymentValid || submitting}
                className={`w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 text-white transition-all cursor-pointer ${
                  !isPaymentValid || submitting
                    ? "bg-slate-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 shadow-md"
                }`}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memproses Transaksi...</span>
                  </>
                ) : (
                  <>
                    <CreditCard size={18} />
                    <span>Bayar & Cetak Struk</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* PONSEL/TABLET (< 1024px): keranjang ada di bawah daftar produk,
            jadi bilah ini menempel di bawah area gulir sebagai jalan pintas ke sana.
            Tinggi <main> sudah dikurangi navigasi bawah (h-layar-tanpa-nav),
            jadi bilah ini duduk tepat DI ATAS navigasi bawah. Karena diletakkan
            di akhir <main>, saat digulir sampai bawah bilah berada SETELAH
            tombol Bayar dan tidak menutupinya. */}
        {cart.length > 0 && (
          <div className="sticky bottom-0 z-10 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
            <button
              type="button"
              onClick={lihatKeranjang}
              className="flex h-12 w-full items-center justify-between gap-3 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-md transition-colors hover:bg-blue-700 active:bg-blue-800 cursor-pointer"
            >
              <span className="flex min-w-0 items-center gap-2">
                <ShoppingCart size={18} className="shrink-0" aria-hidden="true" />
                <span className="truncate">Lihat keranjang · {jumlahItem} item</span>
              </span>
              <span className="shrink-0">Rp {totalHarga.toLocaleString("id-ID")}</span>
            </button>
          </div>
        )}
      </main>

      <InvoiceModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        transactionData={lastTransaction}
      />
    </div>
  );
}