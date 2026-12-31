# Rifki Hermawan · Portofolio v2.0.0

Website pribadi berbasis Next.js App Router. Gunakan Node.js 22 atau 24 dan npm.

```sh
npm ci
npm run dev
```

Buka http://localhost:3000. Untuk memeriksa versi produksi, jalankan `npm run lint`, `npm run build`, lalu `npm start`.

## Memperbarui konten

- Edit proyek dan pengalaman di `lib/portfolio.js`. Gunakan nama repo publik untuk properti `repo`. Hilangkan properti ini untuk proyek privat. Daftarkan ikon setiap slug baru di `components/PortfolioShowcase.jsx`.
- Ringkasan penelitian berada di `components/Experience.jsx`. Halaman CV menggunakan data yang sama dengan beranda.
- Browser mengambil data publik dari API GitHub tanpa token di halaman Tentang dan detail proyek. Jika API gagal, informasi lokal tetap tampil.
- Periksa kepemilikan dan penerimaan pesan endpoint Formspree di `app/contact/page.js` sebelum publikasi. Jangan masukkan token privat ke dalam kode klien.

## Pemeriksaan sebelum rilis

1. Uji menu dan filter di layar ponsel, lalu muat ulang setelah mengganti tema.
2. Pastikan detail setiap proyek publik menaut ke repo yang sesuai dan RivoraMD tetap privat.
3. Periksa pratinjau cetak /cv dan tampilan saat pengaturan pengurangan gerakan aktif.
4. Rute demo /dashboard, /ai, /pos, /reports dan /inventory memakai data contoh. Keranjang demo hanya tersimpan selama halaman terbuka.
