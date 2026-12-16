import api from "./api";

// Laporan keuangan (khusus admin).
// params: { start_date, end_date } format YYYY-MM-DD, dibaca backend sebagai hari WIB.
// Hasil: { summary: { total_transactions, total_omset, total_modal, total_profit }, data: [...] }
export async function getFinancialReport(params) {
  const response = await api.get("/reports/financial", { params });
  return response.data;
}
