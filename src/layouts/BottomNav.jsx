import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Receipt,
  Layers,
  BarChart3,
  Wallet,
  Users,
  Menu,
  X,
} from "lucide-react";
import { getRole } from "../utils/auth";

// Navigasi bawah ala aplikasi ponsel, hanya di layar < 1024px.
// Halaman yang paling sering dipakai ada di bar; sisanya ada di panel
// "Menu lainnya" yang naik dari bawah. Format item: [path, label, ikon]
const itemAdmin = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/product", "Produk", Package],
  ["/pos", "Kasir", ShoppingCart],
  ["/transactions", "Riwayat", Receipt],
];

// Isi panel "Menu lainnya" (admin): halaman yang tidak muat di bar
const itemLainnya = [
  ["/category", "Kategori", Layers],
  ["/laporan", "Laporan Penjualan", BarChart3],
  ["/laporan-uang-keluar", "Laporan Uang Keluar", Wallet],
  ["/user", "Kelola User", Users],
];

// Kasir hanya punya 2 halaman, jadi tidak perlu tombol "Lainnya".
// Profil & tombol Keluar tetap ada di lingkaran profil pada Navbar.
const itemKasir = [
  ["/pos", "Kasir", ShoppingCart],
  ["/transactions", "Riwayat", Receipt],
];

const kelasItem =
  "flex h-16 flex-1 flex-col items-center justify-center gap-1 text-slate-700 transition-colors active:bg-blue-200 focus-visible:bg-blue-200 focus-visible:outline-none";

// Isi satu tombol: ikon di dalam "pil" (biru solid jika aktif) + label kecil
function IsiItem({ Icon, label, aktif }) {
  return (
    <>
      <span
        className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
          aktif ? "bg-blue-600 text-white shadow-sm" : ""
        }`}
      >
        <Icon size={20} aria-hidden="true" />
      </span>
      <span
        className={`text-[11px] leading-none ${
          aktif ? "font-semibold text-blue-700" : "font-medium"
        }`}
      >
        {label}
      </span>
    </>
  );
}

// Panel yang naik dari bawah, tepat di atas navigasi bawah.
// Tutup dengan: tombol X, ketuk area gelap, tombol Esc, atau memilih menu.
function MenuLainnya({ onClose }) {
  const tombolTutupRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    // Halaman di belakang panel tidak ikut tergulir
    const overflowSebelumnya = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    tombolTutupRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflowSebelumnya;
    };
  }, [onClose]);

  return (
    // z-20: di bawah navigasi bawah (z-30), jadi bar tetap terlihat & bisa diketuk
    <div className="fixed inset-0 z-20 lg:hidden print:hidden">
      <div
        className="absolute inset-0 bg-slate-900/50"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-menu-lainnya"
        className="absolute inset-x-0 bottom-nav-bawah mx-auto max-w-xl rounded-t-2xl bg-white px-4 pb-5 pt-2 shadow-xl motion-safe:animate-naik"
      >
        {/* "Pegangan" kecil khas panel bawah */}
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-300" aria-hidden="true" />

        <div className="mb-3 flex items-center justify-between">
          <h2 id="judul-menu-lainnya" className="text-base font-bold text-slate-800">
            Menu lainnya
          </h2>
          <button
            ref={tombolTutupRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup menu lainnya"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {itemLainnya.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex flex-col items-center gap-2 rounded-xl px-1 py-2 text-center transition-colors active:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive ? "bg-blue-50" : ""
                }`
              }
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="text-xs font-medium leading-tight text-slate-700">
                {label}
              </span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BottomNav() {
  const role = getRole();
  const { pathname } = useLocation();
  const [lainnyaTerbuka, setLainnyaTerbuka] = useState(false);
  // useCallback: fungsi tetap sama antar-render, supaya efek di MenuLainnya
  // (Esc, kunci gulir, fokus) tidak dijalankan ulang setiap halaman re-render
  const tutupLainnya = useCallback(() => setLainnyaTerbuka(false), []);

  const items = role === "admin" ? itemAdmin : role === "kasir" ? itemKasir : [];
  if (items.length === 0) return null;

  const adaLainnya = role === "admin";
  // "Lainnya" disorot saat panel terbuka, atau saat halaman yang dibuka
  // tidak ada di bar (mis. Kategori, Laporan)
  const lainnyaAktif =
    lainnyaTerbuka || !items.some(([to]) => to === pathname);

  return (
    <>
      {lainnyaTerbuka && <MenuLainnya onClose={tutupLainnya} />}

      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-blue-200 bg-blue-100 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_8px_rgba(15,23,42,0.06)] lg:hidden print:hidden"
      >
        <div className="mx-auto flex max-w-xl">
          {items.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} onClick={tutupLainnya} className={kelasItem}>
              {({ isActive }) => (
                <IsiItem Icon={Icon} label={label} aktif={isActive && !lainnyaTerbuka} />
              )}
            </NavLink>
          ))}

          {adaLainnya && (
            <button
              type="button"
              onClick={() => setLainnyaTerbuka((buka) => !buka)}
              aria-expanded={lainnyaTerbuka}
              aria-haspopup="dialog"
              className={kelasItem}
            >
              <IsiItem Icon={Menu} label="Lainnya" aktif={lainnyaAktif} />
            </button>
          )}
        </div>
      </nav>
    </>
  );
}
