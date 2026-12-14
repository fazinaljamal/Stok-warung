# StokWarung - Panduan Desain dan Implementasi

## 1. Ringkasan proyek
- **Nama aplikasi:** StokWarung
- **Pengguna utama:** Pemilik warung dan pembantunya
- **Masalah:** Pencatatan stok manual menyulitkan pemilik mengenali produk menipis atau habis
- **Entitas data:** `id`, `nama`, `kategori`, `stok`, `batasMinimum`, `harga`, `status`, `gambar`
- **Fitur utama:** Ringkasan inventaris, grafik stok, katalog/filter, detail produk, CRUD lokal, dan status stok otomatis

## 2. Tech stack dan batasan
- React + JavaScript/JSX, Vite, Tailwind CSS, React Router DOM
- Chart.js melalui `react-chartjs-2`, `fetch()` bawaan browser, dan `localStorage`
- Data awal fiktif disimpan lokal; API publik bersifat opsional dan tidak boleh mengganggu CRUD lokal
- Tidak menggunakan TypeScript, backend, database sendiri, autentikasi, atau data pribadi

## 3. Model data dan rute
Produk:
`{ id, nama, kategori, stok, batasMinimum, harga, status, gambar }`

Status dihitung dari stok dan batas minimum:
- `habis` jika stok 0
- `rendah` jika stok lebih kecil dari atau sama dengan batas minimum
- `aman` jika stok berada di atas batas minimum

Rute:
- `/` - dashboard ringkasan
- `/explore` - katalog, pencarian, dan filter
- `/explore/:id` - detail produk
- `/manage` - tambah, edit, dan hapus produk
- `/about` - informasi aplikasi
- `*` - halaman tidak ditemukan

State utama: daftar produk di `App.jsx`, disimpan melalui `useLocalStorage`. Form menempati state lokal pada `Manage.jsx`; pencarian dan filter menempati state lokal pada `Explore.jsx`.

Komponen reusable: `Navbar`, `PageHeader`, `StatCard`, `StatusBadge`, `ProductImage`, `ProductForm`, `StockChart`, dan `CategoryChart`.

## 4. Arahan visual profesional
- **Palet utama:** putih `#FFFFFF`, latar `#F7F8FC`, teks `#172033`, ungu `#4F46E5`, biru `#2563EB`, dan biru muda `#EEF2FF`
- **Status:** hijau untuk aman, kuning untuk stok rendah, merah untuk habis
- **Navigasi desktop:** sidebar kiri berlabel, lebar 248px, latar putih, border tipis, dan item aktif dengan latar biru muda
- **Navigasi mobile:** header sticky putih dengan tombol menu yang jelas
- **Scroll:** transisi antarahalaman halus, konten tidak memaksa gulir horizontal, scrollbar tipis dan warna lembut
- **Kartu:** putih, radius 20px, border `#E6E9F2`, bayangan tipis hanya untuk hover atau lapisan penting
- **Tipografi:** sans-serif sistem, hierarki judul/label/angka konsisten, dan teks utama tetap mudah dibaca
- **Interaksi:** hover, fokus keyboard, active, disabled, loading, empty, error, dan validasi harus terlihat jelas
- **Responsivitas:** desktop, tablet, dan mobile memakai satu kolom utama yang dapat dipindai tanpa pemotongan
- **Aksesibilitas:** hindari penyampaian status hanya melalui warna; gunakan teks dan ikon pendukung

## 5. Milestone
1. **Hari 1:** Struktur rute, state localStorage, model data, dan dashboard
2. **Hari 2:** Katalog, pencarian/filter, detail, serta desain responsive
3. **Hari 3:** CRUD, validasi, pola UI akhir, build, dan uji live

Kriteria uji:
- Semua rute dapat dibuka dan navigasi aktif terlihat
- Tambah, edit, dan hapus produk memperbarui localStorage
- Produk kosong, stok menipis, stok habis, dan input tidak valid memiliki tampilan jelas
- Tampilan mobile tidak memiliki overflow horizontal
- `npm run build` selesai tanpa error
