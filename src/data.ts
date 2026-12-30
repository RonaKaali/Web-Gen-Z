// Semua data Webgenz yang sering berubah ada di sini.
export const KONTAK = {
  wa: "6289682821760",
  waTampil: "0896 8282 1760",
  email: "websitegenzid@gmail.com",
  wilayah: "Indonesia",
  instagram: "https://www.instagram.com/webgenz.id/",
  threads: "https://www.threads.com/@webgenz.id",
  tiktok: "https://www.tiktok.com/@webgenz.id",
  situs: "https://www.webgenz.my.id",
};

export const linkWA = (teks: string) => `https://wa.me/${KONTAK.wa}?text=${encodeURIComponent(teks)}`;

export const LAYANAN = [
  { nama: "Undangan digital", isi: "Bisa dikunci untuk tamu pilihan. Delapan belas tema dengan foto, animasi, dan kotak kado.", harga: "Mulai Rp25 ribu", href: "/undangan/index.html" },
  { nama: "Website", isi: "Company profile, halaman jualan, katalog, dan toko online.", harga: "Mulai Rp500 ribu", href: "" },
  { nama: "Aplikasi", isi: "Aplikasi web untuk kebutuhan yang belum ada aplikasinya.", harga: "Mulai Rp1 juta", href: "" },
  { nama: "Tiket konser dan acara", isi: "Penonton melihat panggung dari kursinya sebelum membeli.", harga: "Coba demonya", href: "/konser/index.html" },
  { nama: "Sistem usaha", isi: "Pelanggan balik lagi, antrian, absensi, menu digital, dan kasir.", harga: "Lihat produknya", href: "#produk" },
  { nama: "Konten dan iklan", isi: "Video pendek, desain feed, caption, dan materi iklan.", harga: "Tanya harga", href: "" },
];

export const PRODUK = [
  { nama: "Absensi Selfie", isi: "Karyawan absen lewat HP, pemilik melihat rekapnya.", siap: true },
  { nama: "Antrian Digital", isi: "Pelanggan mengambil nomor tanpa berdiri menunggu.", siap: true },
  { nama: "Menu Digital", isi: "Pembeli memindai kode di meja, lalu memilih menu.", siap: false },
  { nama: "Kasir", isi: "Kasir ringan untuk cafe, warung, dan toko kecil.", siap: false },
];

// Hanya proyek milik Rona dan klien Webgenz. Sistem kantor tidak ditampilkan di sini.
// Isi href hanya kalau situsnya benar-benar bisa dibuka.
export const KARYA = [
  { nama: "PT Putra Saijaan Mandiri", isi: "Klien. Surat jalan armada, margin per trip, dan rekap Excel", gambar: "psm", href: "" },
  { nama: "Global CCTV", isi: "Klien. Company profile dan katalog CCTV", gambar: "global-cctv", href: "https://globalcctv.web.id" },
  { nama: "Space PlayStation", isi: "Klien. Pemesanan tempat rental PlayStation", gambar: "space-playstation", href: "https://space-playstation.vercel.app" },
  { nama: "BPKH V Banjarbaru", isi: "Klien. Berita, layanan, dan janji temu", gambar: "bpkh", href: "https://bpkh-v-banjarbaru.vercel.app" },
  { nama: "Kaali.id", isi: "Klien. Halaman tautan brand pakaian", gambar: "kaali", href: "" },
  { nama: "Landing page cafe", isi: "Klien. Menu, cerita, dan reservasi", gambar: "caffe", href: "" },
  { nama: "Kasir Webgenz", isi: "Produk kami. Kasir untuk cafe dan warung", gambar: "kasir", href: "" },
  { nama: "Menu Digital Webgenz", isi: "Produk kami. Menu lewat kode di meja", gambar: "menu", href: "" },
  { nama: "Antrian Webgenz", isi: "Produk kami. Nomor antrean di HP", gambar: "antrian", href: "" },
  { nama: "Go Chinese", isi: "Proyek pribadi. Belajar bahasa Mandarin", gambar: "go-chinese", href: "https://go-chinese-v1.vercel.app" },
  { nama: "Daily Target", isi: "Proyek pribadi. Perencana bergaya permainan", gambar: "daily-target", href: "https://daily-target-five.vercel.app" },
  { nama: "TradePro Assistant", isi: "Proyek pribadi. Grafik dan catatan trading", gambar: "tradepro", href: "https://trading-asisstant-trade-pro-assista.vercel.app" },
  { nama: "Portofolio 3D", isi: "Proyek pribadi. Halaman profil dengan efek 3D", gambar: "portofolio", href: "" },
];

export const KARYA_LAIN: [string, string][] = [
  ["Catering Dapoer Nini Julak", "Klien. Pemesanan katering dengan pembayaran online"],
  ["Bajuin.id", "Klien. Toko baju online dengan saran gaya dari AI"],
  ["Absensi Selfie Webgenz", "Produk kami. Aplikasi HP karyawan dan dashboard admin"],
  ["Undang Mengundang", "Produk kami. Delapan belas tema undangan pernikahan"],
  ["Balik Lagi", "Produk kami. Demo sistem pelanggan setia"],
  ["Tiket konser 3D", "Produk kami. Demo memilih kursi dan melihat panggung"],
  ["Fleet Tracker", "Proyek pribadi. Pemantauan lokasi armada di peta"],
  ["Ngopi BJM", "Proyek pribadi. Peta tempat ngopi di Banjarmasin"],
  ["Kantor AI 3D", "Proyek pribadi. Asisten WhatsApp dengan tampilan kantor 3D"],
  ["Sigap Siber", "Tugas akhir. Sistem tiket laporan insiden siber"],
];
