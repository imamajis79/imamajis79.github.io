# Deploy Rumahweb / cPanel

Website: PT Anugerah Urip Tehnik 88  
Domain utama: https://www.anugerahuriptehnik88.com/  
Folder upload: `public_html`

## 1. Sebelum upload

- Pastikan build terbaru sudah ada di folder `out/`
- Login ke cPanel Rumahweb
- Buka `File Manager`
- Masuk ke folder `public_html`
- Aktifkan tampilan hidden files agar `.htaccess` terlihat

## 2. Backup website lama

Buat folder backup dengan format berikut:

`backup-before-deploy-YYYYMMDD-HHMM`

Langkah:

1. Di dalam `public_html`, buat folder backup baru
2. Pindahkan semua file website lama ke folder backup tersebut
3. Jika ada database, backup juga lewat `phpMyAdmin` atau menu backup cPanel
4. Jangan hapus file lama sebelum backup selesai

## 3. File yang diupload

Upload seluruh isi folder `out/` ke `public_html`, yaitu:

- `.htaccess`
- `_next/`
- `images/`
- `docs/`
- `area-layanan/`
- `artikel/`
- `galeri-proyek/`
- `kontak/`
- `layanan/`
- `layanan-karoseri/`
- `tentang-kami/`
- `index.html`
- `404.html`
- `robots.txt`
- `sitemap.xml`
- `icon.svg`

Catatan: upload isi folder `out/`, bukan folder `out`-nya.

## 4. Permission yang disarankan

- Folder: `755`
- File: `644`
- Jangan gunakan `777`

## 5. Konfigurasi yang sudah disiapkan

File `.htaccess` sudah disiapkan untuk:

- Redirect HTTP ke HTTPS
- Redirect non-www ke www
- Disable directory listing
- Header keamanan dasar
- Browser cache
- Compression

## 6. Final check setelah live

Cek URL berikut:

1. `https://www.anugerahuriptehnik88.com/`
2. `https://anugerahuriptehnik88.com/`
3. `http://www.anugerahuriptehnik88.com/`
4. `https://www.anugerahuriptehnik88.com/robots.txt`
5. `https://www.anugerahuriptehnik88.com/sitemap.xml`

Hasil yang diharapkan:

- Domain utama terbuka normal
- Non-www redirect ke versi www
- HTTP redirect ke HTTPS
- Tidak ada error CSS, JS, gambar, atau font
- Tombol WhatsApp dan Telepon tetap berfungsi
- Tampilan mobile tetap rapi

## 7. Checklist cepat

- [ ] Backup `public_html` sudah dibuat
- [ ] Backup database sudah dibuat jika ada
- [ ] Isi folder `out/` sudah terupload ke `public_html`
- [ ] File `.htaccess` ikut terupload
- [ ] SSL aktif untuk domain utama dan www
- [ ] Redirect non-www ke www berjalan
- [ ] Redirect HTTP ke HTTPS berjalan
- [ ] `robots.txt` bisa dibuka
- [ ] `sitemap.xml` bisa dibuka
- [ ] Home, Layanan, Produk Kami, Artikel, Kontak bisa dibuka
- [ ] Semua CTA penting berfungsi
- [ ] Tampilan desktop dan mobile aman

## 8. Catatan penting

Website ini sudah dibuild sebagai static export Next.js, jadi untuk shared hosting Rumahweb cukup upload hasil folder `out/` ke `public_html`.
