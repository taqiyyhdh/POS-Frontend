import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Receipt,
  BarChart3,
  Store,
  Users,
  Layers,
  Wallet,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { getRole } from "../utils/auth";
import { useSidebar } from "./sidebarContext";

// Menu dikelompokkan supaya mudah dipindai. Format item: [path, label, ikon]
const menuAdmin = [
  {
    title: "Operasional",
    items: [
      ["/dashboard", "Dashboard", LayoutDashboard],
      ["/pos", "Kasir (POS)", ShoppingCart],
      ["/transactions", "Riwayat Transaksi", Receipt],
    ],
  },
  {
    title: "Inventori",
    items: [
      ["/product", "Produk", Package],
      ["/category", "Kategori", Layers],
    ],
  },
  {
    title: "Laporan",
    items: [
      ["/laporan", "Laporan Penjualan", BarChart3],
      ["/laporan-uang-keluar", "Laporan Uang Keluar", Wallet],
    ],
  },
  {
    title: "Pengaturan",
    items: [["/user", "Kelola User", Users]],
  },
];

const menuKasir = [
  {
    title: "Operasional",
    items: [
      ["/pos", "Kasir (POS)", ShoppingCart],
      ["/transactions", "Riwayat Transaksi", Receipt],
    ],
  },
];

const COLLAPSE_KEY = "sidebarCollapsed";

// Batas layar desktop. Harus sama dengan breakpoint `lg:` Tailwind (1024px).
// Di bawah batas ini sidebar menjadi laci yang dibuka lewat tombol Menu di Navbar.
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(callback) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getIsDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

// true jika lebar layar >= 1024px, ikut berubah saat jendela diubah ukurannya
function useIsDesktop() {
  return useSyncExternalStore(subscribeDesktop, getIsDesktop);
}

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}") || {};
  } catch {
    return {};
  }
}

export default function Sidebar({ badges = {} }) {

  const role = getRole();
  const isAdmin = role === "admin";
  const isKasir = role === "kasir";

  const groups = isAdmin ? menuAdmin : isKasir ? menuKasir : [];
  const homePath = isAdmin ? "/dashboard" : "/pos";

  const { mobileOpen, closeSidebar } = useSidebar();
  const isDesktop = useIsDesktop();
  const closeButtonRef = useRef(null);

  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(COLLAPSE_KEY) === "1";
    } catch {
      return false;
    }
  });

  // Mode ciut hanya berlaku di desktop. Di ponsel laci selalu tampil penuh.
  const showCollapsed = isDesktop && collapsed;
  // Laci ponsel sedang terbuka (di desktop sidebar selalu tampil, bukan laci)
  const drawerOpen = !isDesktop && mobileOpen;
  // Laci tertutup: sembunyikan dari keyboard & pembaca layar
  const drawerHidden = !isDesktop && !mobileOpen;

  // Saat laci terbuka: Esc menutup laci, halaman di belakang tidak ikut
  // tergulir, dan fokus keyboard pindah ke tombol tutup.
  useEffect(() => {
    if (!drawerOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeSidebar();
    };
    window.addEventListener("keydown", onKeyDown);

    const overflowSebelumnya = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflowSebelumnya;
    };
  }, [drawerOpen, closeSidebar]);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      } catch {
        // abaikan jika penyimpanan tidak tersedia
      }
      return next;
    });
  };

  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80";

  return (
    <>
      {/* Latar gelap di belakang laci (ponsel). Klik untuk menutup. */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Ponsel/tablet (< 1024px): laci `fixed` yang digeser keluar layar saat tertutup.
          Desktop (>= 1024px): `sticky` di kiri seperti biasa, bisa diciutkan. */}
      <aside
        id="sidebar-menu"
        inert={drawerHidden}
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 shrink-0 flex-col border-r border-blue-500/50 bg-blue-600 p-4 text-white shadow-lg transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:translate-x-0 lg:transition-[width] ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-20 lg:p-3" : "lg:w-64 lg:p-4"}`}
      >
        {/* Header: logo + tombol ciutkan (desktop) / tutup (ponsel) */}
        <div
          className={`mb-4 flex items-center border-b border-blue-500/60 ${
            showCollapsed ? "flex-col gap-2 py-3" : "justify-between gap-2 py-4"
          }`}
        >
          {/* Logo: klik untuk kembali ke halaman utama sesuai peran */}
          <Link
            to={homePath}
            title="POSify"
            onClick={closeSidebar}
            className={`flex min-w-0 items-center rounded-lg ${focusRing} ${
              showCollapsed ? "justify-center" : "space-x-3 px-2"
            }`}
          >
            <div className="rounded-lg bg-white/20 p-2">
              <Store className="h-5 w-5" aria-hidden="true" />
            </div>
            {!showCollapsed && (
              <span className="text-xl font-bold tracking-wide">
                POS<span className="font-extrabold text-blue-200">ify</span>
              </span>
            )}
          </Link>

          {isDesktop ? (
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={collapsed ? "Perluas menu" : "Ciutkan menu"}
              aria-expanded={!collapsed}
              title={collapsed ? "Perluas menu" : "Ciutkan menu"}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-blue-100 transition-colors hover:bg-blue-500/80 hover:text-white ${focusRing}`}
            >
              {collapsed ? (
                <PanelLeftOpen size={18} aria-hidden="true" />
              ) : (
                <PanelLeftClose size={18} aria-hidden="true" />
              )}
            </button>
          ) : (
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeSidebar}
              aria-label="Tutup menu"
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-blue-100 transition-colors hover:bg-blue-500/80 hover:text-white ${focusRing}`}
            >
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </div>

        <nav
          aria-label="Menu utama"
          className="-mr-1 flex-1 space-y-4 overflow-y-auto pr-1"
        >
          {groups.map((group, index) => (
            <div key={group.title}>
              {showCollapsed ? (
                index > 0 && (
                  <div className="mx-3 mb-2 border-t border-blue-500/60" />
                )
              ) : (
                <p className="px-3.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                  {group.title}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map(([to, label, Icon]) => {
                  const badge = Number(badges[to]) || 0;

                  return (
                    <NavLink
                      key={to}
                      to={to}
                      onClick={closeSidebar}
                      title={showCollapsed ? label : undefined}
                      className={({ isActive }) =>
                        `relative flex items-center rounded-lg py-3 text-sm font-medium transition-all duration-150 lg:py-2.5 ${focusRing} ${
                          showCollapsed ? "justify-center px-0" : "gap-3 px-3.5"
                        } ${
                          isActive
                            ? "bg-white font-semibold text-blue-600 shadow-md"
                            : "text-blue-100 hover:bg-blue-500/80 hover:text-white"
                        }`
                      }
                    >
                      <Icon size={19} className="shrink-0" aria-hidden="true" />
                      <span className={showCollapsed ? "sr-only" : "flex-1 truncate"}>
                        {label}
                      </span>

                      {badge > 0 &&
                        (showCollapsed ? (
                          <span
                            className="absolute right-3 top-1.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-blue-600"
                            aria-label={`${badge} perlu perhatian`}
                          />
                        ) : (
                          <span
                            className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-semibold leading-none text-white"
                            aria-label={`${badge} perlu perhatian`}
                          >
                            {badge > 99 ? "99+" : badge}
                          </span>
                        ))}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
