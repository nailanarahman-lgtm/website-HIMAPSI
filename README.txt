# Website HIMAPSI — versi multi-page

## Cara menjalankan
1. Ekstrak folder `himapsi-multipage`.
2. Buka `index.html` di browser.
3. Gunakan menu navigasi untuk berpindah halaman.

## Struktur
- `index.html`: Beranda (termasuk bagian testimoni).
- `pages/`: halaman Tentang, Layanan, Divisi, Pengurus, Agenda, Artikel, Kontak, dan Konsultasi.
- `css/style.css`: stylesheet bersama, disalin dari file asli.
- `js/global.js`: navigasi mobile, efek header, animasi reveal, tombol kembali ke atas, dan tahun footer.
- `js/<halaman>.js`: JavaScript khusus halaman.

## Catatan
- Konten dan desain diambil dari file website yang diberikan.
- Halaman Konsultasi menggunakan bagian FAQ yang sebelumnya bernama `faq` di HTML sumber.
- Beberapa halaman belum membutuhkan JavaScript khusus; file JS-nya disediakan sebagai tempat pengembangan.
- Tautan artikel yang sebelumnya berupa placeholder tetap belum mengarah ke artikel sungguhan.
- Formulir Kontak membuka WhatsApp, bukan menyimpan data ke server.
- `style.css` tidak diubah.
