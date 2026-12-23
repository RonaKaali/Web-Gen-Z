import type { Metadata } from "next";
import { Bagel_Fat_One, Figtree } from "next/font/google";
import { KONTAK } from "@/data";
import "./globals.css";

const judul = Bagel_Fat_One({ weight: "400", subsets: ["latin"], variable: "--font-judul", display: "swap" });
const isi = Figtree({ subsets: ["latin"], variable: "--font-isi", display: "swap" });

const JUDUL = "Webgenz, digitalkan usahamu";
const TEKS = "Startup anak muda Indonesia yang serba bisa: undangan digital, website, aplikasi, sistem usaha, dan konten iklan.";

export const metadata: Metadata = {
  metadataBase: new URL(KONTAK.situs),
  title: { default: JUDUL, template: "%s | Webgenz" },
  description: TEKS,
  keywords: ["undangan digital", "undangan pernikahan online", "jasa pembuatan website", "pembuatan aplikasi", "website umkm", "absensi digital", "antrian digital", "webgenz", "undang mengundang"],
  alternates: { canonical: KONTAK.situs },
  openGraph: { title: JUDUL, description: TEKS, url: KONTAK.situs, siteName: "Webgenz", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Webgenz" }], locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image", title: JUDUL, description: TEKS, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.png", apple: "/favicon.png", shortcut: "/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${judul.variable} ${isi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
