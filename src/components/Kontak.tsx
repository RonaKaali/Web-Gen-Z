"use client";

import { useState } from "react";
import { KONTAK, linkWA } from "@/data";

const PILIHAN = ["Undangan digital", "Website", "Aplikasi", "Tiket konser dan acara", "Sistem usaha", "Konten dan iklan", "Belum tahu, mau tanya dulu"];

export default function Kontak() {
  const [nama, setNama] = useState("");
  const [butuh, setButuh] = useState(PILIHAN[0]);
  const [cerita, setCerita] = useState("");
  const pesan = `Halo Webgenz, aku ${nama.trim() || "mau tanya"}.\nKebutuhan: ${butuh}\n${cerita.trim() ? `Cerita: ${cerita.trim()}` : ""}`.trim();
  const kotak = "w-full min-h-[52px] rounded-2xl bg-white text-primary px-4 py-3 text-[17px] font-semibold placeholder:text-primary/60";

  return (
    <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
      <label className="grid gap-1.5 font-bold">
        Namamu
        <input className={kotak} value={nama} onChange={(e) => setNama(e.target.value)} maxLength={60} autoComplete="name" placeholder="Rani" />
      </label>
      <label className="grid gap-1.5 font-bold">
        Butuh apa?
        <select className={kotak} value={butuh} onChange={(e) => setButuh(e.target.value)}>
          {PILIHAN.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 font-bold">
        Ceritakan sedikit
        <textarea className={kotak} rows={4} value={cerita} onChange={(e) => setCerita(e.target.value)} maxLength={600} placeholder="Aku punya kedai kopi dan ingin pelanggan bisa pesan dari meja" />
      </label>
      <a href={linkWA(pesan)} target="_blank" rel="noopener noreferrer" className="tombol bg-accent text-primary justify-self-start">
        Kirim lewat WhatsApp
      </a>
      <p className="text-[15px]">
        Lebih suka email? Tulis ke{" "}
        <a className="font-bold underline" href={`mailto:${KONTAK.email}`}>
          {KONTAK.email}
        </a>
      </p>
    </form>
  );
}
