export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  // Logika standar industri untuk menampilkan deretan nomor halaman (mengatasi jika halaman terlalu banyak)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let start = Math.max(1, page - 2);
      let end = Math.min(totalPages, page + 2);

      if (page <= 3) {
        end = Math.min(totalPages, maxVisiblePages);
      } else if (page >= totalPages - 2) {
        start = Math.max(1, totalPages - maxVisiblePages + 1);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    return pages;
  };

  // Ukuran tombol: di ponsel 44px (mudah disentuh), mulai 640px kembali 40px.
  const tombolPanah =
    "flex items-center justify-center h-11 min-w-11 px-3 sm:h-10 sm:px-4 rounded-xl border border-slate-300 bg-white text-slate-700 font-medium text-sm hover:bg-slate-50 active:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm";

  return (
    <nav aria-label="Navigasi halaman" className="flex items-center justify-center gap-1 sm:gap-1.5">
      {/* Tombol Sebelumnya («) */}
      <button
        type="button"
        aria-label="Halaman sebelumnya"
        className={tombolPanah}
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        «
      </button>

      {/* Daftar nomor halaman. Di layar < 640px hanya halaman aktif dan
          tetangganya (±1) yang tampil, supaya deretan tombol muat di ponsel. */}
      {getPageNumbers().map((p) => (
        <button
          key={p}
          type="button"
          aria-label={`Halaman ${p}`}
          aria-current={page === p ? "page" : undefined}
          className={`${
            Math.abs(p - page) > 1 ? "hidden sm:flex" : "flex"
          } items-center justify-center h-11 min-w-11 sm:h-10 sm:min-w-10 px-3 rounded-xl border text-sm font-semibold transition-colors shadow-sm ${
            page === p
              ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 active:bg-slate-100"
          }`}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      {/* Tombol Selanjutnya (») */}
      <button
        type="button"
        aria-label="Halaman berikutnya"
        className={tombolPanah}
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        »
      </button>
    </nav>
  );
}