# AI Log

## Milestone 1: Fondasi dan Dashboard

AI membantu menyiapkan struktur React/Vite, routing, data stok awal, penyimpanan localStorage, komponen reusable, dashboard, grafik Chart.js, serta status pemuatan dan kegagalan API publik.

## Alur data

- `App.jsx` menyimpan daftar produk melalui `useLocalStorage`.
- Data diteruskan sebagai prop ke Dashboard, Explore, Detail, dan Manage.
- Dashboard menghitung ringkasan stok langsung dari data lokal.
- `usePublicProducts` mengambil data pembanding dari API publik tanpa mengubah data stok lokal.
