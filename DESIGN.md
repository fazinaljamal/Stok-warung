# StokWarung - Panduan Desain dan Implementasi

## 1. Ringkasan Proyek
- **Nama aplikasi:** StokWarung
- **Pengguna utama:** Pemilik warung dan staf penjaga toko
- **Masalah:** Pencatatan stok manual rawan selisih dan menyulitkan deteksi barang menipis atau habis secara cepat.
- **Entitas data:** `id`, `nama`, `kategori`, `stok`, `batasMinimum`, `harga`, `status`, `gambar`
- **Fitur utama:** Ringkasan inventaris, grafik distribusi stok, katalog dengan pencarian & filter, detail produk, CRUD lokal dengan validasi, serta kalkulasi status stok otomatis.

## 2. Tech Stack & Batasan
- **Frontend:** React + JavaScript/JSX, Vite, Tailwind CSS, React Router DOM
- **Visualisasi & Data:** Chart.js (`react-chartjs-2`), `fetch()` bawaan browser, dan `localStorage`
- **Skema Data:** Data awal fiktif disimpan lokal; API publik bersifat opsional dan tidak boleh memblokir operasi CRUD lokal.
- **Batasan:** Tanpa TypeScript, tanpa backend/database eksternal, tanpa sistem autentikasi, dan tanpa pengumpulan data pribadi.

## 3. Model Data, Rute & Arsitektur State
### Model Data Produk
`{ id, nama, kategori, stok, batasMinimum, harga, status, gambar }`

Logika kalkulasi status otomatis (diturunkan dari `stok` dan `batasMinimum`):
- `habis` — jika `stok === 0`
- `rendah` — jika `stok > 0` dan `stok <= batasMinimum`
- `aman` — jika `stok > batasMinimum`

### Struktur Rute
- `/` — Ringkasan inventaris & metrik utama (Dashboard)
- `/explore` — Katalog produk, pencarian real-time, dan filter kategori/status
- `/explore/:id` — Detail produk & penyesuaian stok cepat
- `/manage` — Form tambah/edit dan manajemen hapus produk (Tabel/List)
- `/about` — Dokumentasi singkat aplikasi & panduan penggunaan
- `*` — Halaman 404 (Not Found) dengan tombol kembali ke Dashboard

### Manajemen State & Komponen
- **State Global:** Daftar produk dikelola di `App.jsx` menggunakan custom hook `useLocalStorage`.
- **State Lokal:** Form CRUD di `Manage.jsx`; query pencarian, filter, dan sorting di `Explore.jsx`.
- **Komponen Reusable:** `Navbar` (Sidebar + Contextual Topbar + Mobile Topbar/Drawer), `PageHeader`, `StatCard`, `StatusBadge`, `ProductImage`, `ProductForm`, `StockChart`, `CategoryChart`, dan `EmptyState`.

---

## 4. Arahan Visual & UI/UX Profesional
Menghindari gaya "web AI generik" (gradien ungu-biru berlebihan, sudut terlalu membulat, dan bayangan kabur). Desain diarahkan ke estetika **Clean Operational Tool** dengan nuansa hangat dan membumi seperti aplikasi kasir/inventaris modern.

### A. Palet Warna (Warm Terracotta & Stone)
- **Latar Aplikasi (Canvas):** `#F7F6F3` (Warm Stone — latar hangat yang nyaman dilihat lama)
- **Permukaan Kartu:** `#FFFFFF` (Putih bersih)
- **Border / Garis Pemisah:** `#E5E2DC` (Garis tipis hangat 1px solid sebagai pemisah hierarki utama)
- **Teks Utama:** `#1C1917` (Stone 900 — kontras tinggi untuk angka & judul)
- **Teks Sekunder / Label:** `#57534E` (Stone 600) & `#78716C` (Stone 500)
- **Aksen Utama (Primary Brand):** `#C2410C` (Terracotta 700 — hangat, berkarakter, dan operasional) dengan hover `#9A3412` (Terracotta 800) dan latar lembut `#FFF7ED` (Orange 50).
- **Warna Semantik Status (Low-saturation agar tidak menyilaukan):**
  - **Aman:** Teks `#15803D` (Green 700), Latar badge `#F0FDF4` (Green 50), Border `#BBF7D0` (Green 200)
  - **Stok Rendah:** Teks `#A16207` (Yellow 700), Latar badge `#FEFCE8` (Yellow 50), Border `#FEF08A` (Yellow 200)
  - **Habis:** Teks `#B91C1C` (Red 700), Latar badge `#FEF2F2` (Red 50), Border `#FECACA` (Red 200)

### B. Arsitektur Navigasi (Refined SaaS Shell: Sidebar + Topbar)
Menggunakan konsep *App Shell* modern dengan pemisahan visual yang tenang, kontras tipis, dan detail fungsional tanpa dekorasi berlebihan.

#### 1. Desktop Sidebar (`w-64` / 256px, fixed kiri)
- **Latar & Garis:** `#FAF9F6` (sedikit lebih hangat dari area kartu `#FFFFFF` agar menciptakan kedalaman ruang yang halus), dibatasi border kanan tipis `1px solid #E5E2DC`.
- **Header Brand & Workspace:**
  - Blok *brand mark* minimalis: kotak kecil `rounded-lg bg-[#1C1917] text-white` berisi ikon geometris sederhana, diikuti judul `StokWarung` (`font-semibold tracking-tight text-[#1C1917]`) dan badge mikro `POS` atau `v1.0` (`text-[10px] font-medium bg-[#E7E5E4] text-[#57534E] px-1.5 py-0.5 rounded`).
- **Struktur Menu (Grouped & Scannable):**
  - Diberi label grup tipis (`text-[11px] font-medium uppercase tracking-widest text-[#78716C] px-3 mb-1.5`):
    - **Utama:** `Dashboard`
    - **Operasional:** `Katalog Produk` (dengan *counter pill* kecil di kanan yang menampilkan total produk, mis. `24`), `Kelola Stok`
    - **Lainnya:** `Tentang Aplikasi`
- **Gaya Item Aktif (Elevated Pill — Tanpa Garis Warna Kasar):**
  - *Default:* `text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E5E4]/50` dengan transisi warna halus (`transition-colors duration-150`).
  - *Aktif:* Latar putih `#FFFFFF` dengan border super tipis `1px solid #E5E2DC` dan `shadow-[0_1px_2px_rgba(28,25,23,0.05)]`, teks `#1C1917` (`font-medium`), serta ikon berubah warna menjadi aksen `#C2410C` (Terracotta).
- **Footer Sidebar (Operational Status Card):**
  - Dipisahkan border atas tipis `1px solid #E5E2DC`.
  - Menampilkan kartu status ringkas: indikator dot hijau lembut (`bg-[#16A34A]`) dengan animasi *pulse* sangat halus + teks `Penyimpanan Lokal Aktif`, plus sub-teks kecil jumlah item yang stoknya butuh perhatian (mis. `3 barang perlu restock` yang bisa diklik langsung ke filter stok rendah).

#### 2. Desktop Contextual Topbar (`h-14`, sticky atas di area konten)
- Bar tipis di bagian atas area konten utama (`bg-[#FFFFFF]/85 backdrop-blur-md border-b border-[#E5E2DC]`):
  - **Sisi Kiri:** *Breadcrumb* atau judul halaman aktif yang ringkas (mis. `Operasional / Katalog Produk`).
  - **Sisi Kanan:** Tombol aksi cepat yang selalu terjangkau, misalnya tombol ringkas `+ Tambah Produk` (`bg-[#C2410C] text-white hover:bg-[#9A3412] rounded-lg text-sm font-medium px-3 py-1.5`).

#### 3. Mobile Navigation (`< 1024px`)
- **Topbar Sticky (`h-14`):** `bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#E5E2DC]`. Kiri: logo `StokWarung`, Kanan: tombol `+` cepat (ikon) dan tombol menu `hamburger`.
- **Slide-Over Drawer:** Muncul dari kiri dengan *backdrop blur* gelap (`bg-[#1C1917]/30 backdrop-blur-[2px]`), sudut kanan drawer sedikit membulat halus, serta tombol tutup (`X`) yang nyaman disentuh. Otomatis tertutup saat rute berpindah.

### C. Tipografi & Format Angka
- **Font:** `Inter` atau `Plus Jakarta Sans` (dengan fallback `system-ui, sans-serif`).
- **Angka Tabular:** Wajib menggunakan class Tailwind `tabular-nums` pada **semua** angka stok, harga (Rp), dan metrik di `StatCard` maupun tabel agar kolom angka sejajar vertikal secara presisi.
- **Hierarki Ukuran:**
  - Judul Halaman: `20px–24px`, Semibold (`tracking-tight`)
  - Angka KPI (`StatCard`): `28px–32px`, Bold (`tabular-nums`)
  - Teks Tubuh / Tabel: `14px`, Regular/Medium
  - Label / Helper / Badge: `12px`, Medium

### D. Komponen Kartu, Tabel & Layout
- **Struktur Kartu:** Putih `#FFFFFF`, sudut tajam-modern `rounded-xl` (`12px`, bukan `20px` yang terlalu membulat), border `1px solid #E5E2DC`.
- **Elevasi (Shadow):** *Flat by default*. Tidak menggunakan shadow besar pada kartu statis. Gunakan shadow sangat tipis (`shadow-sm`) hanya pada *dropdown*, *modal*, atau *hover state* kartu produk yang bisa diklik.
- **Grid & Kepadatan (Density):**
  - Area konten utama dibatasi `max-w-7xl mx-auto` dengan padding konsisten (`p-4 sm:p-6 lg:p-8`).
  - Pada halaman `/manage`, prioritaskan tampilan **tabel responsif** di desktop untuk memindai banyak produk sekaligus, dan ubah otomatis menjadi daftar kartu ringkas di layar mobile.

### E. Interaksi, UX & Aksesibilitas
- **Status Tidak Hanya Warna:** `StatusBadge` wajib menampilkan kombinasi **ikon mikro** (mis. `CheckCircle`, `AlertTriangle`, `XCircle` dari Lucide Icons) + **teks label** + **warna lembut**.
- **Feedback State yang Jelas:**
  - *Focus state:* Ring fokus aksesibel (`focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2`).
  - *Empty state:* Saat hasil pencarian kosong atau belum ada produk, tampilkan ilustrasi ikon sederhana, pesan ramah, dan tombol aksi langsung (CTA: "Reset Filter" atau "Tambah Produk Pertama").
  - *Konfirmasi Hapus:* Hapus produk wajib melewati konfirmasi jelas (modal ringkas atau state *inline confirm*) agar tidak terhapus karena salah klik.
  - *Validasi Form:* Pesan error ditampilkan tepat di bawah kolom input terkait dengan warna `#B91C1C`, tanpa mengandalkan `alert()` browser bawaan.
- **Scroll:** Tidak boleh ada *horizontal overflow* di halaman utama (`overflow-x-hidden` pada root layout; tabel menggunakan pembungkus `overflow-x-auto`).

---

## 5. Milestone & Kriteria Uji
1. **Hari 1 (Fondasi & Dashboard):** Setup React Router, custom hook `useLocalStorage`, data awal fiktif, layout Sidebar/Contextual Topbar/Mobile Drawer, dan halaman Dashboard dengan KPI + Grafik Chart.js.
2. **Hari 2 (Katalog & Detail):** Halaman `/explore` dengan pencarian & filter, komponen `StatusBadge` + `EmptyState`, halaman `/explore/:id`, dan penyesuaian responsif mobile.
3. **Hari 3 (CRUD & Polish):** Halaman `/manage` dengan tabel, form tambah/edit + validasi inline, konfirmasi hapus, penyempurnaan kontras/aksesibilitas, dan uji `npm run build`.

### Kriteria Uji (Checklist)
- [ ] Semua rute dapat diakses, URL invalid jatuh ke halaman 404, dan item aktif di navbar tersorot jelas.
- [ ] Operasi tambah, edit, dan hapus produk langsung memperbarui UI dan tersimpan permanen di `localStorage`.
- [ ] Semua angka stok dan harga terformat rapi dengan `tabular-nums` dan pemisah ribuan (`Rp 15.000`).
- [ ] Status kosong, stok rendah, stok habis, pencarian nihil, dan error validasi form tampil dengan jelas.
- [ ] Tampilan mobile (`360px–420px`) bersih tanpa *overflow* horizontal dan menu drawer bekerja mulus.
- [ ] Perintah `npm run build` selesai tanpa error atau warning kritis.