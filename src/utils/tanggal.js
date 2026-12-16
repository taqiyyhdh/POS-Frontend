// Tanggal hari ini menurut jam komputer kasir, format YYYY-MM-DD.
// Jangan pakai new Date().toISOString(): hasilnya tanggal UTC, jadi jam
// 00:00-06:59 WIB masih dianggap tanggal kemarin.
export const tanggalHariIni = () => {
  const d = new Date();
  const bulan = String(d.getMonth() + 1).padStart(2, "0");
  const hari = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${bulan}-${hari}`;
};
