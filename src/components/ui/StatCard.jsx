// Kartu statistik Dashboard.
// Di ponsel (< 640px) kartu dibuat ringkas karena tampil 2 kolom:
// padding & ikon lebih kecil, angka text-lg, dan catatan disembunyikan.
export default function StatCard({ title, value, icon, note }) {
  return (
    <div className="bg-white p-3.5 sm:p-5 rounded-xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-2 sm:gap-3">
      {/* Baris Atas: Ikon dan Judul */}
      <div className="flex items-start sm:items-center justify-between gap-2">
        <p className="text-[11px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider leading-snug">
          {title}
        </p>
        <div className="p-1.5 sm:p-2.5 bg-blue-50 text-blue-600 rounded-lg border border-blue-100 shrink-0 flex items-center justify-center max-sm:[&_svg]:size-4">
          {icon}
        </div>
      </div>

      {/* Baris Bawah: Nilai dan Catatan */}
      <div>
        <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight break-words">
          {value}
        </h2>
        {note && (
          <small className="hidden sm:block text-xs font-medium text-gray-500 pt-0.5">
            {note}
          </small>
        )}
      </div>
    </div>
  );
}
