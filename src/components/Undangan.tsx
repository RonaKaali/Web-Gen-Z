import Image from "next/image";
import { ArrowRight } from "lucide-react";

const contoh = [
  { id: "wayang", nama: "Malam Blencong" },
  { id: "kereta", nama: "Kereta Senja" },
  { id: "lentera", nama: "Sepuluh Lentera" },
  { id: "buku", nama: "Buku Pop-up" },
];

export default function Undangan() {
  return (
    <section id="undangan" className="section-padding bg-accent text-primary-dark">
      <div className="container-custom grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <p className="font-semibold mb-3">Produk baru Webgenz: Undang Mengundang</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5 text-balance">
            Undangan nikah yang dimainkan tamu
          </h2>
          <p className="text-lg max-w-md mb-8">
            Dua belas tema siap pakai. Isi nama dan kisah kalian, lalu lihat hasilnya saat itu juga.
          </p>
          <a
            href="/undangan"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Coba undangannya
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        <a href="/undangan" className="grid grid-cols-4 gap-3" aria-label="Lihat semua tema undangan">
          {contoh.map((c) => (
            <Image
              key={c.id}
              src={`/undangan/thumb/${c.id}.jpg`}
              alt={`Tema ${c.nama}`}
              width={360}
              height={640}
              className="rounded-xl md:rounded-2xl w-full h-auto"
            />
          ))}
        </a>
      </div>
    </section>
  );
}
