# Agen AI Webgenz

Halaman `webgenz.my.id/agentai` menampilkan tujuh agen. Semuanya dijalankan oleh Claude dari chat Claude milik Rona.
Halaman hanya menampilkan dan mencatat. Pekerjaannya dilakukan Claude saat Rona meminta di chat, atau saat jadwal rutin yang Rona setujui berjalan.

| Kode | Maskot | Peran |
| --- | --- | --- |
| gen | Gen | Kepala Staf: brief pagi, rapat Senin, bottleneck uang masuk |
| webo | Webo | Pencari klien: calon klien aktif dan draf pesan pertama |
| nisa | Nisa | Desain dan closing: contoh halaman khusus dan proposal |
| zia | Zia | Produksi: website dan aplikasi klien |
| bima | Bima | Sistem dan keuangan: uang masuk, tagihan, sistem klien |
| tari | Tari | Konten: video, feed, caption |
| jaka | Jaka | Layanan klien: permintaan edit dan laporan bulanan |

## Alur tugas

1. Rona memberi tugas di halaman. Satu baris baru masuk ke `tugas_agen` dengan `status = 'antre'`.
2. Claude membaca tugas antre, mengubah status menjadi `dikerjakan`, lalu mengerjakannya.
3. Selesai: isi `laporan` (dan `link_hasil` kalau ada), ubah status ke `selesai`, dan tambah satu baris di `kabar_agen`.
4. Butuh keputusan Rona: tulis pertanyaannya di `laporan`, ubah status ke `menunggu_rona`. Jawaban Rona masuk ke `detail` dan status kembali ke `antre`.

Aturan yang tidak berubah: agen hanya menyiapkan draf. Pesan ke calon klien, posting publik, dan semua urusan uang menunggu persetujuan Rona di chat.

Tabel dan aturan aksesnya ada di `agentai.sql` dan `agentai-agen.sql`. Setiap baris hanya bisa dibaca pemiliknya.
