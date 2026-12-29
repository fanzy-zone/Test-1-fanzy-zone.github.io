# Fanzy Zone — Main Hub (`fanzy-zone.github.io`)

**Your Space, Your Choice.**  
Explore • Create • Connect • Enjoy

Website utama ekosistem **Fanzy Zone** yang dibangun menggunakan HTML, CSS, dan JavaScript murni tanpa framework berat. Didesain sebagai *single hub* agar setiap pengunjung bisa langsung menuju ruang sesuai kebutuhannya.

## Struktur Ruang

| Ruang | URL Path | Fungsi Utama |
| :--- | :--- | :--- |
| **Home (Main Hub)** | `/` | Pusat navigasi bergaya *bento grid* |
| **Personal Space** | `/personal/` | Identitas Fanzy, cerita `T62`, dan profil singkat |
| **Fanzy Store** | `/store/` | Ringkasan produk/layanan digital, alur order, FAQ, & jembatan ke katalog Padlet + WhatsApp |
| **Creative Space** | `/creative/` | Portofolio coding, repositori GitHub, Teknik Elektro, dan pencapaian |
| **Fun Zone** | `/fun/` | Sisi santai: gaming, hobi, `Fanzy Journey Core`, dan eksperimen mini |
| **Connect** | `/connect/` | Pusat seluruh akun media sosial dan kontak resmi |

## Cara Edit Link & Kontak (Pemula-Friendly)

Seluruh tautan media sosial, nomor WhatsApp, dan link Padlet disimpan terpusat di satu file: **`js/config.js`**.

- Untuk mengaktifkan **LinkedIn** atau **Email** nanti, cukup isi nilainya di `socials.linkedin` atau `socials.email`. Selama masih kosong (`""`), halaman otomatis menampilkan badge **`Segera Hadir`**.
- Untuk mengganti link katalog **Padlet**, cukup perbarui bagian `storeLinks`.

## Menambahkan Foto & Logo Nanti (Opsional)

Versi v1 ini memakai monogram SVG bawaan agar langsung rapi tanpa gambar rusak. Jika ingin menambahkan aset pribadi ke folder `assets/img/`:
- `og-cover.png` (1200×630) — sudah tersedia untuk pratinjau link di WA/X/Discord.
- `favicon.svg` & `favicon.png` — sudah tersedia untuk ikon tab browser.

## Preview Lokal di VS Code

1. Buka folder ini di **VS Code**.
2. Disarankan memakai ekstensi **Live Server** (klik kanan `index.html` → *Open with Live Server*) agar link folder seperti `./store/` berjalan sama persis seperti di GitHub Pages.

## Status

- Versi: **MVP v1** (HTML/CSS/JS statis + jembatan eksternal Padlet & Lynk.id).
- Pemilik: [Muhammad Irfan Khumaidi / @fanzy-zone](https://github.com/fanzy-zone).
