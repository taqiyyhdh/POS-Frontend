import { X } from "lucide-react";

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      {/* max-h-full + flex-col: modal tidak pernah lebih tinggi dari layar.
          Kalau isinya panjang (mis. form + pesan error), hanya bagian isi
          yang di-scroll; judul dan tombol X tetap terlihat. */}
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-md max-h-full flex flex-col overflow-hidden animate-in fade-in duration-200">
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-bold text-slate-800">{title}</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 rounded-lg p-1 transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}