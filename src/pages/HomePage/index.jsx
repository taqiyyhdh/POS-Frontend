import { Link } from 'react-router-dom';
import {
  Store,
  ShoppingBasket,
  ShoppingBag,
  Smartphone,
  ShoppingCart,
  Boxes,
  FolderTree,
  BarChart3,
  Receipt,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

// Sama dengan isi keranjang di public/screenshot-kasir.png
const contohStruk = [
  { nama: 'Garam Dapur 250 g', qty: 1, harga: 3000 },
  { nama: 'Tepung Terigu 1 kg', qty: 1, harga: 13500 },
];

const jenisToko = [
  { icon: Store, label: 'Warung & Toko Kelontong' },
  { icon: ShoppingBasket, label: 'Toko Sembako' },
  { icon: ShoppingBag, label: 'Minimarket' },
  { icon: Smartphone, label: 'Toko Aksesoris & Konter HP' },
];

const fitur = [
  {
    icon: ShoppingCart,
    judul: 'Kasir Cepat',
    deskripsi: 'Catat penjualan barang maupun produk digital seperti pulsa dan token listrik di satu layar kasir, lengkap dengan struk.',
  },
  {
    icon: Boxes,
    judul: 'Manajemen Stok',
    deskripsi: 'Stok berkurang otomatis setiap ada penjualan, jadi Anda tahu barang mana yang perlu dibeli lagi.',
  },
  {
    icon: FolderTree,
    judul: 'Kategori Bertingkat',
    deskripsi: 'Kelompokkan produk dari kategori utama, subkategori, hingga merek agar mudah dicari saat transaksi.',
  },
  {
    icon: Receipt,
    judul: 'Riwayat Transaksi',
    deskripsi: 'Setiap penjualan tercatat lengkap dengan nomor faktur, jadi mudah dicek ulang dan struknya bisa dicetak lagi.',
  },
  {
    icon: BarChart3,
    judul: 'Laporan Penjualan & Pengeluaran',
    deskripsi: 'Pantau pemasukan, uang keluar, dan margin dari harga modal ke harga jual dalam laporan yang rapi.',
  },
  {
    icon: ShieldCheck,
    judul: 'Multi-Role Akses',
    deskripsi: 'Kasir hanya bisa membuka halaman kasir dan riwayat transaksi. Pengelolaan produk, user, dan laporan khusus untuk Admin.',
  },
];

const rupiah = (angka) => `Rp ${angka.toLocaleString('id-ID')}`;

export default function HomePage() {
  const totalStruk = contohStruk.reduce((sum, item) => sum + item.qty * item.harga, 0);

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">

      {/* 1. HEADER */}
      <header className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Store size={20} />
            </span>
            <span className="font-bold tracking-wide text-lg text-gray-900">POSify</span>
          </Link>
          <Link
            to="/login"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 border border-blue-200 hover:border-blue-300 px-4 py-2 rounded-lg transition-colors"
          >
            Masuk
          </Link>
        </div>
      </header>

      {/* 2. HERO */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-12 lg:pt-16 pb-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-14 items-center">

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
            <span>Sistem Kasir Terpadu untuk Toko & UMKM</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
            Kelola Toko Anda <span className="text-blue-600">Lebih Cepat</span> & Akurat
          </h1>

          <p className="text-gray-600 text-base leading-relaxed">
            Catat penjualan barang fisik maupun produk digital, pantau stok, dan lihat laporan harian dalam satu aplikasi.
          </p>

          <div className="pt-2">
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg shadow-lg shadow-blue-500/30 inline-flex items-center gap-2 transition-all"
            >
              Masuk ke Aplikasi <ArrowRight size={18} />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm text-gray-600 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-500" />
              <span>Multi-Role (Admin & Kasir)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-500" />
              <span>Stok & Kategori Bertingkat</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-500" />
              <span>Struk Siap Cetak</span>
            </div>
          </div>
        </div>

        {/* Screenshot halaman kasir dalam bingkai browser, dengan struk menumpuk di pojok */}
        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="absolute -inset-4 lg:-inset-6 -z-10 rounded-[2.5rem] bg-blue-100/70 blur-2xl"
          />

          <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-[0_24px_60px_-20px_rgba(37,99,235,0.35)]">
            <div className="flex items-center gap-1.5 h-7 px-3 bg-gray-50 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
            </div>
            <img
              src="/screenshot-kasir.png"
              alt="Halaman kasir POSify: daftar produk sembako, keranjang belanja, dan pilihan pembayaran tunai, transfer, atau QRIS"
              width={1541}
              height={942}
              className="block w-full h-auto"
            />
          </div>

          {/* Struk: hanya di layar lebar, di layar kecil akan menutupi screenshot */}
          <div className="hidden lg:block absolute -left-8 -bottom-10 w-56 bg-white rounded-2xl border border-gray-200 p-4 space-y-3 shadow-[0_20px_40px_-12px_rgba(15,23,42,0.35)]">
            <div className="flex items-center justify-between border-b border-dashed border-gray-300 pb-2">
              <div>
                <p className="font-bold text-sm text-gray-900 tracking-wide">POSIFY</p>
                <p className="text-[10px] text-gray-400 font-mono">INV-0001</p>
              </div>
              <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Lunas</span>
            </div>

            <ul className="space-y-2 font-mono text-xs">
              {contohStruk.map((item) => (
                <li key={item.nama} className="flex justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-800 truncate">{item.nama}</p>
                    <p className="text-[10px] text-gray-400">{item.qty} x {rupiah(item.harga)}</p>
                  </div>
                  <p className="font-medium text-gray-800 shrink-0">{rupiah(item.qty * item.harga)}</p>
                </li>
              ))}
            </ul>

            <div className="border-t border-dashed border-gray-300 pt-2 flex justify-between font-mono font-bold text-sm text-gray-900">
              <span>Total</span>
              <span>{rupiah(totalStruk)}</span>
            </div>
          </div>
        </div>

      </section>

      {/* 3. JENIS TOKO */}
      <section className="pt-16 pb-6 bg-blue-50/70 border-t border-blue-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 text-center space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">Cocok untuk Berbagai Jenis Toko</h2>
            <p className="text-gray-500 text-sm">Satu aplikasi kasir untuk usaha kecil hingga menengah.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {jenisToko.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="bg-white border border-blue-100 px-5 py-2.5 rounded-full text-sm font-semibold text-gray-700 shadow-sm flex items-center gap-2"
              >
                <Icon size={18} className="text-blue-600" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FITUR */}
      <section className="pt-16 pb-20 mb-20 bg-blue-50/70 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 text-center space-y-3 mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Fitur Unggulan POSify</h2>
          <p className="text-gray-500 text-sm">Dirancang untuk kebutuhan operasional toko sehari-hari.</p>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {fitur.map(({ icon: Icon, judul, deskripsi }) => (
            <div key={judul} className="group relative">
              {/* Dua lapisan kartu di belakang, untuk efek tumpukan */}
              <div
                aria-hidden="true"
                className="absolute inset-x-6 -bottom-3 h-full rounded-2xl bg-blue-200/70 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.35)] transition-all duration-300 group-hover:-bottom-4"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-1.5 h-full rounded-2xl bg-white border border-blue-200 transition-all duration-300 group-hover:-bottom-2"
              />

              <div className="relative h-full bg-white p-6 rounded-2xl border border-blue-100 space-y-4 shadow-[0_2px_4px_rgba(15,23,42,0.05),0_12px_28px_-10px_rgba(37,99,235,0.28)] transition-all duration-300 group-hover:border-blue-300 group-hover:shadow-[0_4px_8px_rgba(15,23,42,0.05),0_24px_44px_-12px_rgba(37,99,235,0.4)] motion-safe:group-hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_6px_14px_-4px_rgba(37,99,235,0.55)]">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{judul}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{deskripsi}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA BAWAH */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pb-20">
        <div className="bg-linear-to-r from-blue-600 to-blue-700 rounded-3xl p-10 text-center text-white space-y-6 shadow-xl shadow-blue-600/20">
          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-bold">Siap Optimalkan Toko Anda Bersama POSify?</h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              Tingkatkan kecepatan pelayanan transaksi dan kontrol stok barang toko Anda sekarang juga.
            </p>
          </div>
          <Link to="/login" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-xl shadow-md inline-flex items-center gap-2 transition-all">
            Masuk ke Aplikasi <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} POSify · Sistem Kasir Toko
        </div>
      </footer>

    </div>
  );
}
