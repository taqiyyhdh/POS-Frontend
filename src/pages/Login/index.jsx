import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Store,
  ArrowLeft,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { login, logout } from "../../services/authService";
import { getRole, getHomePath } from "../../utils/auth";

const keunggulan = [
  "Multi-Role (Admin & Kasir)",
  "Stok & Kategori Bertingkat",
  "Struk Siap Cetak",
];

const kelasInput = (adaError) =>
  `w-full px-3.5 py-2.5 text-base sm:text-sm bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:bg-white transition-all placeholder-gray-400 disabled:opacity-60 disabled:cursor-not-allowed ${
    adaError
      ? "border-rose-400 focus:ring-rose-400"
      : "border-gray-200 focus:ring-blue-500"
  }`;

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    identity: "",
    password: "",
  });

  // Error per kolom (kosong) dan error umum dari server
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");

  // ==============================
  // HANDLE INPUT
  // ==============================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Hapus pesan error kolom ini begitu pengguna mulai mengetik lagi
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    setFormError("");
  };

  // ==============================
  // HANDLE LOGIN
  // ==============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi
    const errors = {};
    if (!formData.identity.trim()) errors.identity = "Username wajib diisi";
    if (!formData.password) errors.password = "Password wajib diisi";

    setFieldErrors(errors);
    setFormError("");
    if (Object.keys(errors).length > 0) return;

    try {
      setLoading(true);

      // Login melalui authService
      const data = await login(
        formData.identity,
        formData.password
      );
      // Pastikan user tersedia
      if (!data.user) {
        setFormError("Data user tidak ditemukan");
        return;
      }

      // Arahkan berdasarkan role: admin ke dashboard, kasir ke POS
      const role = getRole();

      if (!role) {
        logout();
        setFormError("Role user tidak dikenali");
        return;
      }

      navigate(getHomePath(role), { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      // Tanpa response = server tidak bisa dihubungi (backend mati / CORS)
      const message = !error.response
        ? "Tidak dapat terhubung ke server. Pastikan server backend sudah berjalan."
        : error.response.data?.message || "Login gagal";

      setFormError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white font-sans antialiased text-gray-800">

      {/* ========================================
          HP & TABLET - BILAH LOGO RINGKAS
      ========================================= */}
      <div className="lg:hidden bg-blue-600 text-white px-6 py-4 flex items-center gap-3">
        <span className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
          <Store size={20} />
        </span>
        <div className="leading-tight">
          <p className="font-bold tracking-wide">POSify</p>
          <p className="text-xs text-blue-100">Sistem Kasir Toko</p>
        </div>
      </div>

      {/* ========================================
          DESKTOP - PANEL BRANDING
      ========================================= */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-blue-600 text-white flex-col p-12 xl:p-16">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-white/5"
        />

        {/* Logo */}
        <Link to="/" className="relative flex items-center gap-2 w-fit">
          <span className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
            <Store size={20} />
          </span>
          <span className="font-bold tracking-wide text-lg">POSify</span>
        </Link>

        {/* Teks */}
        <div className="relative my-auto max-w-md space-y-5">
          <h1 className="text-4xl font-extrabold leading-tight">
            Sistem Kasir Toko
          </h1>
          <p className="text-blue-100 text-base leading-relaxed">
            Transaksi cepat, stok otomatis, dan laporan akurat
            dalam satu aplikasi.
          </p>
          <ul className="space-y-3 pt-2 text-sm font-medium">
            {keunggulan.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>      </div>

      {/* ========================================
          FORM LOGIN
      ========================================= */}
      <div className="flex-1 flex items-center justify-center px-6 py-10 sm:p-10 lg:p-16">

        <div className="w-full max-w-md space-y-6">

          {/* Back */}
          <Link
            to="/"
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali ke Beranda
          </Link>

          {/* Heading */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Masuk ke Akun Anda
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Gunakan username dan password Anda.
            </p>
          </div>

          {/* ========================================
              FORM
          ========================================= */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >

            {/* Username */}
            <div>
              <label
                htmlFor="identity"
                className="block text-sm font-semibold text-gray-700 mb-1.5"
              >
                Username
              </label>

              <input
                type="text"
                id="identity"
                name="identity"
                value={formData.identity}
                onChange={handleChange}
                placeholder="Masukkan username"
                autoComplete="username"
                disabled={loading}
                aria-invalid={Boolean(fieldErrors.identity)}
                aria-describedby={fieldErrors.identity ? "identity-error" : undefined}
                className={kelasInput(fieldErrors.identity)}
              />

              {fieldErrors.identity && (
                <p id="identity-error" className="mt-1.5 text-sm text-rose-600">
                  {fieldErrors.identity}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-1.5"
              >
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                  disabled={loading}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? "password-error" : undefined}
                  className={`${kelasInput(fieldErrors.password)} pr-11`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  disabled={loading}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:text-blue-600 disabled:opacity-50"
                  aria-label={
                    showPassword
                      ? "Sembunyikan password"
                      : "Tampilkan password"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>

              </div>

              {fieldErrors.password && (
                <p id="password-error" className="mt-1.5 text-sm text-rose-600">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* Error dari server */}
            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-700"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-sm rounded-lg shadow-sm hover:shadow transition-all duration-150 ease-in-out flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? "Memproses..." : "Masuk"}
            </button>

          </form>

          <p className="text-sm text-gray-500 text-center">
            Lupa password? Hubungi admin toko.
          </p>
        </div>
      </div>
    </div>
  );
}
