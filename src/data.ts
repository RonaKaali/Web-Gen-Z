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
  { nama: "Undangan digital", isi: "Delapan belas tema dengan foto, animasi, dan kotak kado.", harga: "Mulai Rp25 ribu", href: "/undangan/index.html" },
  { nama: "Website", isi: "Company profile, halaman jualan, katalog, dan toko online.", harga: "Mulai Rp500 ribu", href: "" },
  { nama: "Aplikasi", isi: "Aplikasi web untuk kebutuhan yang belum ada aplikasinya.", harga: "Mulai Rp1 juta", href: "" },
  { nama: "Tiket konser dan acara", isi: "Penonton melihat panggung dari kursinya sebelum membeli.", harga: "Coba demonya", href: "/konser/index.html" },
  { nama: "Sistem usaha", isi: "Absensi, antrian, menu digital, dan kasir dalam satu alur.", harga: "Lihat produknya", href: "#produk" },
  { nama: "Konten dan iklan", isi: "Video pendek, desain feed, caption, dan materi iklan.", harga: "Tanya harga", href: "" },
];

export const PRODUK = [
  { nama: "Absensi Selfie", isi: "Karyawan absen lewat HP, pemilik melihat rekapnya.", siap: true },
  { nama: "Antrian Digital", isi: "Pelanggan mengambil nomor tanpa berdiri menunggu.", siap: true },
  { nama: "Menu Digital", isi: "Pembeli memindai kode di meja, lalu memilih menu.", siap: false },
  { nama: "Kasir", isi: "Kasir ringan untuk cafe, warung, dan toko kecil.", siap: false },
];

export const KARYA = [
  { nama: "Global CCTV", isi: "Company profile dan katalog pemasangan CCTV", gambar: "global-cctv", href: "https://globalcctv.web.id" },
  { nama: "Space PlayStation", isi: "Pemesanan tempat dan makanan rental PlayStation", gambar: "space-playstation", href: "https://space-playstation.vercel.app" },
  { nama: "BPKH V Banjarbaru", isi: "Sistem informasi, berita, dan janji temu", gambar: "bpkh", href: "https://bpkh-v-banjarbaru.vercel.app" },
  // { nama: "Sigap Siber", isi: "Sistem tiket untuk laporan insiden siber", gambar: "sigap-siber", href: "https://sigapsiber.vercel.app" }, // situsnya sedang error 500, aktifkan lagi setelah pulih
  { nama: "Go Chinese", isi: "Aplikasi belajar bahasa Mandarin", gambar: "go-chinese", href: "https://go-chinese-v1.vercel.app" },
  // { nama: "Fleet Tracker", isi: "Pemantauan lokasi armada di peta", gambar: "fleet-tracker", href: "https://fleet-tracker-eight.vercel.app" }, // situsnya sedang error 500, aktifkan lagi setelah pulih
  { nama: "Daily Target", isi: "Perencana harian bergaya permainan", gambar: "daily-target", href: "https://daily-target-five.vercel.app" },
  { nama: "TradePro Assistant", isi: "Dashboard grafik dan catatan trading", gambar: "tradepro", href: "https://trading-asisstant-trade-pro-assista.vercel.app" },
];
