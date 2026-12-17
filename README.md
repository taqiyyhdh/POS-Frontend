# PoSify

Aplikasi kasir (POS) berbasis web untuk toko dan UMKM: warung, toko sembako, minimarket, hingga toko aksesoris & konter HP.

![Halaman kasir PoSify: menu sidebar admin, daftar produk, keranjang belanja, dan pilihan pembayaran](docs/screenshot-readme.png)

Repo ini berisi **frontend** (React). Backend (Express + MySQL) ada di repo terpisah: [taqiyyhdh/POS-Backend](https://github.com/taqiyyhdh/POS-Backend).

## Fitur

- **Kasir (POS):** cari produk, filter per kategori, keranjang belanja, pembayaran Tunai / Transfer / QRIS lengkap dengan hitungan kembalian, lalu struk siap cetak. Produk digital seperti pulsa dan token listrik bisa dicatat penjualannya di kasir yang sama (PoSify mencatat transaksi, tidak mengisi pulsa secara otomatis).
- **Manajemen produk:** harga modal, harga jual, stok, dan foto produk. Stok berkurang otomatis setiap ada penjualan, dan transaksi ditolak kalau stok tidak cukup.
- **Kategori bertingkat:** kategori utama, subkategori, dan sub-subkategori (3 tingkat).
- **Riwayat transaksi:** setiap penjualan tercatat dengan nomor faktur.
- **Laporan:** laporan penjualan dan laporan uang keluar (pengeluaran toko), bisa dicetak.
- **Dashboard:** penjualan hari ini, jumlah transaksi, jumlah produk, dan stok menipis.
- **Multi-role:** Admin dan Kasir dengan hak akses berbeda.
- **Responsif:** di HP, sidebar diganti navigasi bawah dan tabel tampil sebagai kartu.

## Hak akses

| Halaman | Admin | Kasir |
|---|:---:|:---:|
| Kasir (POS) | ✓ | ✓ |
| Riwayat Transaksi | ✓ | ✓ |
| Dashboard | ✓ | |
| Produk & Kategori | ✓ | |
| Laporan Penjualan & Laporan Uang Keluar | ✓ | |
| Kelola User | ✓ | |

Setelah login, Admin diarahkan ke Dashboard dan Kasir langsung ke halaman Kasir.

## Teknologi

| | |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS 4, React Router 7, Axios, Lucide Icons |
| **Backend** | Node.js, Express 5, Sequelize, MySQL 8, JWT, bcrypt, Multer |

## Menjalankan secara lokal

### Prasyarat

- Node.js 20.19+ atau 22.12+
- MySQL 8 (misalnya lewat Laragon atau XAMPP)

### 1. Backend

Ikuti langkah di [README backend](https://github.com/taqiyyhdh/POS-Backend#readme). Ringkasnya: buat database kosong, isi `.env`, jalankan `npm run dev`, lalu buat akun admin pertama dengan `npm run buat-admin`. Backend berjalan di `http://localhost:3000`.

### 2. Frontend

```bash
git clone https://github.com/taqiyyhdh/POS-Frontend.git
cd POS-Frontend
npm install
npm run dev
```

Buka `http://localhost:5173`, lalu masuk dengan akun admin yang dibuat di langkah backend.

> Alamat backend ditulis di [`src/services/api.js`](src/services/api.js) (`http://localhost:3000`). Kalau backend dijalankan di port atau alamat lain, ubah nilai `API_URL` di file itu.

## Skrip

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat versi produksi ke folder `dist/` |
| `npm run preview` | Mencoba hasil build secara lokal |
| `npm run lint` | Memeriksa kode dengan ESLint |

## Struktur folder

```
src/
├── components/ui/   komponen bersama (Modal, Pagination, StatCard, ...)
├── layouts/         Sidebar, Navbar, dan navigasi bawah untuk HP
├── pages/           satu folder per halaman (HomePage, Login, Pos, Product, ...)
├── services/        pemanggilan API dengan Axios
└── utils/           fungsi bantu (role & akses, gambar produk, tanggal)
```

## Tim

PoSify awalnya dibuat sebagai proyek **Kelompok 2** oleh:

- Frandy Pratama
- Nugi Tri Darma
- Taqiyyah Adha

Repo ini adalah fork yang dilanjutkan dan dikembangkan oleh **Taqiyyah Adha**.
