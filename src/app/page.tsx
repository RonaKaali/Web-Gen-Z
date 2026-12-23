import Image from "next/image";
import Kontak from "@/components/Kontak";
import Logo from "@/components/Logo";
import { KARYA, KONTAK, LAYANAN, PRODUK, linkWA } from "@/data";

const SKEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Webgenz",
  url: KONTAK.situs,
  logo: `${KONTAK.situs}/favicon.png`,
  email: KONTAK.email,
  telephone: `+${KONTAK.wa}`,
  areaServed: "ID",
  address: { "@type": "PostalAddress", addressCountry: "ID" },
  sameAs: [KONTAK.instagram, KONTAK.threads, KONTAK.tiktok],
};

const LANGKAH = [
  ["Cerita dulu", "Lewat WhatsApp, pakai bahasa sehari-hari. Tidak perlu paham istilah teknis."],
  ["Lihat rancangannya", "Kami kirim tampilan awal dan harga pastinya. Kamu yang memutuskan lanjut atau tidak."],
  ["Kami kerjakan", "Kamu bisa membuka hasilnya kapan saja lewat tautan, dan memberi catatan di tiap tahap."],
  ["Tayang dan didampingi", "Kami bantu memasang dan mengajari cara memakainya."],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SKEMA) }} />

      <nav className="sticky top-0 z-20 bg-muda" aria-label="Menu utama">
        <div className="wadah flex min-h-[66px] items-center gap-7">
          <a href="#atas" className="mr-auto" aria-label="Webgenz, ke atas">
            <Logo />
          </a>
          {[
            ["/undangan/index.html", "Undangan"],
            ["#layanan", "Layanan"],
            ["#produk", "Produk"],
            ["#karya", "Karya"],
          ].map(([h, n]) => (
            <a key={h} href={h} className="hidden min-h-[44px] items-center font-bold md:flex">
              {n}
            </a>
          ))}
          <a href="#kontak" className="tombol !min-h-[44px] bg-primary !px-5 text-white">
            Mulai cerita
          </a>
        </div>
      </nav>

      <main id="atas">
        <header className="overflow-hidden bg-muda">
          <div className="wadah grid items-end gap-6 pt-10 md:min-h-[min(700px,86vh)] md:grid-cols-[1.05fr_1fr] md:pt-6">
            <div className="self-center md:pb-16">
              <h1 className="text-[clamp(43px,6.5vw,88px)]">Digitalkan usahamu, percayakan pada kami</h1>
              <p className="mb-7 mt-5 max-w-[36ch] text-xl font-semibold">
                Webgenz adalah startup anak muda Indonesia yang serba bisa: undangan digital, website, aplikasi, sistem usaha, sampai konten iklan.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#kontak" className="tombol bg-primary text-white">
                  Ceritakan kebutuhanmu
                </a>
                <a href="#karya" className="tombol shadow-[inset_0_0_0_2px_currentColor]">
                  Lihat karya kami
                </a>
              </div>
            </div>
            <div className="relative mx-auto h-[340px] w-full max-w-[600px] sm:h-[460px] md:h-[600px]">
              <div className="absolute inset-x-0 bottom-0 top-[24%] rounded-t-[80px] bg-accent" />
              <Image src="/maskot/2.webp" alt="Maskot Webgenz laki-laki menunjuk ke judul" width={652} height={1150} priority sizes="(max-width:768px) 45vw, 330px" className="absolute bottom-0 left-0 h-[94%] w-auto" />
              <Image src="/maskot/3.webp" alt="Maskot Webgenz perempuan memegang tablet" width={940} height={1146} priority sizes="(max-width:768px) 60vw, 400px" className="absolute bottom-0 right-0 h-[80%] w-auto" />
            </div>
          </div>
        </header>

        <section id="undangan" className="bg-accent py-16 md:py-24">
          <div className="wadah">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <h2 className="text-[clamp(42px,6vw,80px)]">Level up undanganmu</h2>
              <div>
                <p className="mb-5 max-w-[44ch] text-lg font-semibold">
                  Undang Mengundang, produk terbaru kami. Pilih dari delapan belas tema, isi nama kalian, dan lihat undangannya jadi saat itu juga.
                </p>
                <a href="/undangan/index.html" className="tombol bg-primary text-white">
                  Coba gratis sekarang
                </a>
              </div>
            </div>
            <a href="/undangan/index.html" aria-label="Lihat semua tema undangan" className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {[
                ["sage", "Padang Sage"],
                ["kereta", "Kereta Senja"],
                ["lentera", "Sepuluh Lentera"],
                ["puri", "Puri Merah"],
              ].map(([g, n]) => (
                <Image key={g} src={`/undangan/kartu/${g}.jpg`} alt={`Tema undangan ${n}`} width={640} height={640} sizes="(max-width:768px) 46vw, 290px" className="h-auto w-full rounded-[26px]" />
              ))}
            </a>
          </div>
        </section>

        <section id="layanan" className="bg-primary py-16 text-white md:py-24">
          <div className="wadah">
            <h2 className="max-w-[14ch] text-[clamp(36px,4.8vw,62px)]">Satu tim untuk banyak urusan</h2>
            <ul className="mt-9 border-t-2 border-white/25">
              {LAYANAN.map((l) => (
                <li key={l.nama} className="border-b-2 border-white/25">
                  <a
                    href={l.href || linkWA(`Halo Webgenz, aku mau tanya soal ${l.nama.toLowerCase()}.`)}
                    {...(l.href ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="grid gap-x-8 gap-y-1 py-6 transition-colors hover:text-accent md:grid-cols-[1fr_1.3fr_170px] md:items-center"
                  >
                    <h3 className="text-[clamp(28px,3vw,38px)]">{l.nama}</h3>
                    <p className="max-w-[46ch]">{l.isi}</p>
                    <p className="font-extrabold text-accent">{l.harga}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="produk" className="bg-white py-16 md:py-24">
          <div className="wadah grid gap-10 md:grid-cols-[1fr_1.35fr] md:items-end">
            <div className="self-start">
              <h2 className="text-[clamp(36px,4.8vw,62px)]">Usahamu jalan lebih rapi</h2>
              <p className="mt-4 max-w-[40ch] text-lg">Produk siap pakai untuk cafe, toko, dan kantor kecil. Pakai satu dulu, tambah saat perlu.</p>
              <Image src="/maskot/2.webp" alt="Maskot Webgenz menunjukkan aplikasi di tablet" width={652} height={1150} sizes="280px" className="mt-8 hidden h-[400px] w-auto md:block" />
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {PRODUK.map((p, i) => (
                <li key={p.nama} className={`flex min-h-[230px] flex-col rounded-[28px] p-7 ${["bg-accent", "bg-muda", "bg-[#cfe3e0]", "bg-primary text-white"][i]}`}>
                  <h3 className="text-[30px]">{p.nama}</h3>
                  <p className="mt-2">{p.isi}</p>
                  <a href={linkWA(`Halo Webgenz, aku mau ${p.siap ? "lihat demo" : "dikabari soal"} ${p.nama}.`)} target="_blank" rel="noopener noreferrer" className="mt-auto flex min-h-[44px] items-center self-start pt-4 font-extrabold underline underline-offset-4">
                    {p.siap ? "Minta demo" : "Segera hadir, kabari aku"}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="karya" className="bg-muda py-16 md:py-24">
          <div className="wadah">
            <h2 className="text-[clamp(36px,4.8vw,62px)]">Karya yang bisa kamu buka</h2>
            <ul className="mt-9 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {KARYA.map((k) => (
                <li key={k.nama}>
                  <a href={k.href} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="block overflow-hidden rounded-[20px] bg-primary">
                      <Image src={`/karya/${k.gambar}.webp`} alt={`Tampilan ${k.nama}`} width={900} height={450} sizes="(max-width:640px) 92vw, (max-width:1024px) 46vw, 400px" className="aspect-[2/1] w-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
                    </span>
                    <h3 className="mt-3 text-[23px]">{k.nama}</h3>
                    <p className="mt-1">{k.isi}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="overflow-hidden bg-white pt-16 md:pt-24">
          <div className="wadah">
            <h2 className="max-w-[16ch] text-[clamp(36px,4.8vw,62px)]">Tidak paham teknis? Tidak masalah</h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LANGKAH.map(([j, i], n) => (
                <li key={j}>
                  <span className="font-heading text-[40px] leading-none text-[#b36b00]">{n + 1}</span>
                  <h3 className="mt-1 text-[25px]">{j}</h3>
                  <p className="mt-1 max-w-[36ch]">{i}</p>
                </li>
              ))}
            </ol>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/maskot/tim.svg" alt="Tujuh maskot Webgenz: Jaka, Tari, Bima, Gen, Zia, Nisa, dan robot Webo" width={2060} height={660} loading="lazy" className="-mx-4 mt-14 h-auto w-[calc(100%+32px)] max-w-none sm:mx-auto sm:w-full sm:max-w-[1160px]" />
          </div>
        </section>

        <section id="kontak" className="bg-primary py-16 text-white md:py-24">
          <div className="wadah grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-[clamp(38px,5.4vw,72px)]">Ceritakan idemu, kami yang bikin</h2>
              <dl className="mt-8 grid gap-5 text-lg">
                <div>
                  <dt className="font-bold text-accent">WhatsApp</dt>
                  <dd>
                    <a className="flex min-h-[44px] items-center text-2xl font-bold" href={linkWA("Halo Webgenz, aku mau tanya.")} target="_blank" rel="noopener noreferrer">
                      {KONTAK.waTampil}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-accent">Email</dt>
                  <dd>
                    <a className="flex min-h-[44px] items-center break-all text-xl font-bold" href={`mailto:${KONTAK.email}`}>
                      {KONTAK.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-accent">Wilayah</dt>
                  <dd className="text-xl font-bold">{KONTAK.wilayah}</dd>
                </div>
              </dl>
            </div>
            <Kontak />
          </div>
        </section>
      </main>

      <footer className="bg-primary-dark py-8 text-white">
        <div className="wadah flex flex-wrap items-center gap-x-7 gap-y-1">
          <Logo className="mr-auto" warna="#f59e0b" />
          {[
            [KONTAK.instagram, "Instagram"],
            [KONTAK.threads, "Threads"],
            [KONTAK.tiktok, "TikTok"],
          ].map(([h, n]) => (
            <a key={h} href={h} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center font-bold">
              {n}
            </a>
          ))}
          <a href="/dapur" rel="nofollow" className="flex min-h-[44px] items-center text-white/70">
            Dapur tim
          </a>
          <p className="basis-full text-[15px] text-white/70">Built by Gen Z, for everyone.</p>
        </div>
      </footer>
    </>
  );
}
