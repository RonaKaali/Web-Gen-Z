import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_KEY } from "./config.js";

// Paket yang disetujui Rona pada 27 Desember 2026.
const PAKET = {
  A: { nama: "Halaman Usaha + Booking", awal: 3500000, bulanan: 350000 },
  B: { nama: "Sistem Operasional", awal: 12000000, bulanan: 750000 },
  C: { nama: "Konten Bulanan", awal: 0, bulanan: 2500000 },
};
const TAHAP = {
  baru: "Baru ditemukan",
  dihubungi: "Sudah dihubungi",
  membalas: "Membalas",
  lihat_contoh: "Sudah lihat contoh",
  nego: "Negosiasi",
  closing: "Closing",
  tidak_jadi: "Tidak jadi",
};
// Tujuh agen, satu untuk tiap maskot Webgenz. Semua dijalankan oleh Claude dari chat Claude milik Rona.
const AGEN = [
  { kode: "gen", nama: "Gen", peran: "Kepala Staf", tugas: "Brief pagi, rapat Senin, cari bottleneck uang masuk", baju: "#17585c", aksen: "#f59e0b", kulit: "#c98a5b", rambut: "#2a1d18", karpet: "#cfe3e0" },
  { kode: "webo", nama: "Webo", peran: "Pencari klien", tugas: "Cari calon klien aktif dan siapkan draf pesan pertama", baju: "#f7f3e8", aksen: "#f59e0b", kulit: "#cbd5d2", rambut: "#cbd5d2", karpet: "#fde9c4" },
  { kode: "nisa", nama: "Nisa", peran: "Desain dan closing", tugas: "Contoh halaman khusus dan proposal untuk yang membalas", baju: "#e2694a", aksen: "#ffd98a", kulit: "#e0a77c", rambut: "#f3c04b", karpet: "#fbd9cf" },
  { kode: "zia", nama: "Zia", peran: "Produksi", tugas: "Bangun website dan aplikasi klien dari template", baju: "#1f6d6a", aksen: "#f59e0b", kulit: "#d79a6c", rambut: "#33201a", karpet: "#d3ebe6" },
  { kode: "bima", nama: "Bima", peran: "Sistem dan keuangan", tugas: "Catat uang masuk, siapkan tagihan, rawat sistem klien", baju: "#f59e0b", aksen: "#e2694a", kulit: "#b87a4e", rambut: "#1b1719", karpet: "#ffe7b8" },
  { kode: "tari", nama: "Tari", peran: "Konten", tugas: "Video, desain feed, dan caption mingguan", baju: "#f6d9a4", aksen: "#e2694a", kulit: "#a5683f", rambut: "#3a1f1a", karpet: "#f8ecd5" },
  { kode: "jaka", nama: "Jaka", peran: "Layanan klien", tugas: "Permintaan edit klien dan laporan bulanan", baju: "#6b8f4e", aksen: "#e2694a", kulit: "#c58455", rambut: "#241a17", karpet: "#dfe9d3" },
];
const AGEN_KODE = Object.fromEntries(AGEN.map((a) => [a.kode, a]));
const STATUS_TUGAS = { antre: "Antre", dikerjakan: "Dikerjakan", menunggu_rona: "Menunggu kamu", selesai: "Selesai", batal: "Batal" };
const TARGET = 1000000000;
const KUNCI_SIMPAN = "webgenz-agentai-kunci";

const $ = (s) => document.querySelector(s);
const rupiah = (n) => "Rp" + Math.round(Number(n) || 0).toLocaleString("id-ID");
const angka = (s) => Number(String(s ?? "").replace(/[^\d]/g, "")) || 0;
const hariIni = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const tglTampil = (d) => (d ? new Date(d + (d.length === 10 ? "T00:00:00" : "")).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "");

// Membuat elemen tanpa innerHTML, supaya teks dari database tidak pernah dijalankan sebagai kode.
function h(tag, attrs = {}, ...anak) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== "list") el[k] = v;
    else el.setAttribute(k, v);
  }
  for (const c of anak.flat()) if (c != null && c !== false) el.append(c instanceof Node ? c : String(c));
  return el;
}

let pesanTimer;
function pesan(teks) {
  const el = $("#pesan");
  el.textContent = teks;
  el.hidden = false;
  clearTimeout(pesanTimer);
  pesanTimer = setTimeout(() => (el.hidden = true), 3500);
}

function tampil(id) {
  for (const s of ["#layar-kunci", "#layar-masuk", "#layar-utama"]) $(s).hidden = s !== id;
}

// ---------- Sambungan ----------
const kunci = SUPABASE_KEY || localStorage.getItem(KUNCI_SIMPAN) || "";
$("#form-kunci").addEventListener("submit", (e) => {
  e.preventDefault();
  const k = new FormData(e.target).get("kunci").trim();
  if (!/^(sb_publishable_|eyJ)/.test(k)) return pesan("Itu bukan publishable key. Jangan pakai secret key.");
  localStorage.setItem(KUNCI_SIMPAN, k);
  location.reload();
});
$("#ganti-kunci").addEventListener("click", () => {
  localStorage.removeItem(KUNCI_SIMPAN);
  location.reload();
});

if (!kunci) {
  tampil("#layar-kunci");
} else {
  mulai(createClient(SUPABASE_URL, kunci));
}

function mulai(sb) {
  const data = { calon: [], klien: [], uang: [], tugas: [], kabar: [] };
  let kantor = null;
  let agenTerpilih = null;

  async function jalankan(janji, ok) {
    const { error } = await janji;
    if (error) {
      pesan("Gagal: " + error.message);
      return false;
    }
    if (ok) pesan(ok);
    await muat();
    return true;
  }

  async function muat() {
    const [c, k, u] = await Promise.all([
      sb.from("calon_klien").select("*").order("dibuat", { ascending: false }),
      sb.from("klien").select("*").order("mulai", { ascending: false }),
      sb.from("pembayaran").select("*").order("tanggal", { ascending: false }),
    ]);
    const err = c.error || k.error || u.error;
    if (err) {
      pesan(/relation|does not exist|schema cache/i.test(err.message) ? "Tabel belum ada. Jalankan supabase/agentai.sql di SQL Editor." : "Gagal memuat: " + err.message);
      return;
    }
    data.calon = c.data;
    data.klien = k.data;
    data.uang = u.data;
    const [tg, kb] = await Promise.all([
      sb.from("tugas_agen").select("*").order("dibuat", { ascending: false }).limit(300),
      sb.from("kabar_agen").select("*").order("dibuat", { ascending: false }).limit(100),
    ]);
    data.tugas = tg.error ? [] : tg.data;
    data.kabar = kb.error ? [] : kb.data;
    gambarSemua();
  }

  // ---------- Masuk dan keluar ----------
  $("#form-masuk").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const tombol = e.target.querySelector("button");
    tombol.disabled = true;
    const { error } = await sb.auth.signInWithPassword({ email: f.get("email"), password: f.get("password") });
    tombol.disabled = false;
    if (error) pesan("Gagal masuk: " + error.message);
  });
  $("#keluar").addEventListener("click", () => sb.auth.signOut());

  sb.auth.onAuthStateChange((_ev, sesi) => {
    const ada = !!sesi?.user;
    $("#keluar").hidden = !ada;
    $("#siapa").textContent = ada ? sesi.user.email : "";
    if (ada) {
      tampil("#layar-utama");
      setTimeout(() => {
        muat();
        nyalakanKantor();
        dengarkan();
      }, 0);
    } else {
      tampil("#layar-masuk");
    }
  });

  // ---------- Kantor 3D ----------
  let kantorDimulai = false;
  async function nyalakanKantor() {
    // Login bisa memicu dua kejadian sekaligus; ruang 3D cukup dibuat sekali.
    if (kantorDimulai) return;
    kantorDimulai = true;
    try {
      const { buatKantor } = await import("./kantor.js");
      kantor = buatKantor($("#ruang"), AGEN, { onPilih: pilihAgen });
      gambarKantor();
    } catch (err) {
      $("#ruang").replaceChildren(h("p", { style: "padding:20px" }, "Ruang 3D tidak bisa dibuka di browser ini. Daftar agen tetap ada di samping."));
    }
  }

  let saluran = null;
  function dengarkan() {
    if (saluran) return;
    let jeda;
    const muatNanti = () => {
      clearTimeout(jeda);
      jeda = setTimeout(muat, 400);
    };
    saluran = sb
      .channel("kantor-agen")
      .on("postgres_changes", { event: "*", schema: "public", table: "tugas_agen" }, muatNanti)
      .on("postgres_changes", { event: "*", schema: "public", table: "kabar_agen" }, muatNanti)
      .subscribe();
    setInterval(() => !document.hidden && muat(), 90000);
  }

  function statusAgen(kode) {
    const milik = data.tugas.filter((t) => t.agen === kode);
    const cari = (st) => milik.find((t) => t.status === st);
    const t = cari("menunggu_rona") || cari("dikerjakan") || cari("antre");
    const status = !t ? "santai" : t.status === "dikerjakan" ? "bekerja" : t.status;
    return { status, judul: t?.judul || "" };
  }

  function pilihAgen(kode) {
    agenTerpilih = kode;
    gambarPanel();
    const belum = data.kabar.filter((k) => k.agen === kode && !k.dibaca).map((k) => k.id);
    if (belum.length) sb.from("kabar_agen").update({ dibaca: true }).in("id", belum).then(() => muat());
    if (innerWidth < 900) $("#panel-agen").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function gambarKantor() {
    const status = Object.fromEntries(AGEN.map((a) => [a.kode, statusAgen(a.kode)]));
    if (kantor) {
      kantor.perbarui(status);
      const total = data.uang.reduce((s, u) => s + Number(u.jumlah), 0);
      kantor.papan(total / TARGET, `${rupiah(total)} masuk`);
    }
    const belum = data.kabar.filter((k) => !k.dibaca).length;
    $("#jumlah-kabar").hidden = !belum;
    $("#jumlah-kabar").textContent = belum;
    const feed = data.kabar.slice(0, 12);
    $("#daftar-kabar").replaceChildren(
      ...(feed.length
        ? feed.map((k) => h("div", { className: "kabar" + (k.dibaca ? "" : " baru") },
            h("span", { className: "siapa-agen", style: `color:${AGEN_KODE[k.agen]?.baju === "#f7f3e8" ? "#9a5b00" : AGEN_KODE[k.agen]?.baju}` }, AGEN_KODE[k.agen]?.nama || k.agen),
            h("span", {}, k.isi, h("span", { className: "ket" }, " · " + new Date(k.dibuat).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))),
          ))
        : [h("small", { className: "kosong" }, "Belum ada kabar.")]),
    );
    gambarPanel();
  }

  function gambarPanel() {
    const panel = $("#panel-agen");
    if (!agenTerpilih) {
      panel.replaceChildren(
        h("h3", {}, "Tim agen AI"),
        h("p", { className: "ket" }, "Ketuk salah satu agen di ruangan, atau pilih di bawah, untuk memberi tugas dan membaca laporannya."),
        h("div", { className: "grid", style: "margin-top:10px;gap:8px" },
          AGEN.map((a) => {
            const st = statusAgen(a.kode);
            return h("button", { className: "halus", style: "justify-content:flex-start;display:flex;gap:10px;align-items:center;text-align:left;border-radius:14px;min-height:52px", onclick: () => pilihAgen(a.kode) },
              h("span", { className: "titik", style: `background:${a.baju};outline:2px solid ${a.aksen}` }),
              h("span", {}, h("b", {}, `${a.nama}, ${a.peran}`), h("br"), h("small", { className: "ket" }, { santai: "Santai", bekerja: "Sedang bekerja", antre: "Ada tugas antre", menunggu_rona: "Menunggu kamu" }[st.status])));
          })),
        h("p", { className: "jujur" }, "Agen di sini dijalankan oleh Claude dari chat Claude-mu. Tugas yang kamu beri masuk antrean. Claude mengambilnya saat kamu minta di chat atau saat jadwal rutin berjalan, lalu menulis laporannya di sini. Pesan ke calon klien dan semua urusan uang tetap menunggu persetujuanmu."),
      );
      return;
    }
    const a = AGEN_KODE[agenTerpilih];
    const tugas = data.tugas.filter((t) => t.agen === a.kode);
    const aktif = tugas.filter((t) => !["selesai", "batal"].includes(t.status));
    const lewat = tugas.filter((t) => ["selesai", "batal"].includes(t.status)).slice(0, 5);
    const kabar = data.kabar.filter((k) => k.agen === a.kode).slice(0, 6);
    const form = h("form", { className: "grid", style: "gap:8px;margin:12px 0" },
      h("label", {}, "Tugas baru untuk " + a.nama, h("input", { name: "judul", required: true, maxLength: 300, placeholder: contohTugas(a.kode) })),
      h("label", {}, "Detail (boleh kosong)", h("textarea", { name: "detail" })),
      h("button", {}, "Beri tugas"));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      if (await jalankan(sb.from("tugas_agen").insert({ agen: a.kode, judul: f.judul.trim(), detail: f.detail.trim() || null, dari: "rona" }), `Tugas masuk antrean ${a.nama}`)) form.reset();
    });
    panel.replaceChildren(...[
      h("div", { className: "aksi", style: "justify-content:space-between" },
        h("h3", { style: "margin:0" }, h("span", { className: "titik", style: `background:${a.baju};outline:2px solid ${a.aksen}` }), `${a.nama}, ${a.peran}`),
        h("button", { className: "halus kecil", onclick: () => { agenTerpilih = null; gambarPanel(); } }, "Semua agen")),
      h("p", { className: "ket" }, a.tugas),
      form,
      h("h3", { style: "font-size:16px;margin-top:6px" }, "Tugas berjalan"),
      aktif.length ? aktif.map(kartuTugas) : h("small", { className: "kosong" }, "Tidak ada tugas berjalan."),
      kabar.length ? h("h3", { style: "font-size:16px;margin-top:16px" }, "Laporan") : null,
      kabar.map((k) => h("div", { className: "kabar" }, h("span", {}, k.isi, h("span", { className: "ket" }, " · " + new Date(k.dibuat).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))))),
      lewat.length ? h("h3", { style: "font-size:16px;margin-top:16px" }, "Selesai") : null,
      lewat.map(kartuTugas),
    ].flat().filter(Boolean));
  }

  function contohTugas(kode) {
    return {
      gen: "Rangkum angka minggu ini dan bottleneck-nya",
      webo: "Cari 15 lapangan padel aktif di Jawa Tengah",
      nisa: "Buat contoh halaman booking untuk Mancasan Minisoccer",
      zia: "Perbarui halaman Parang Menoreh",
      bima: "Siapkan daftar tagihan bulan Januari",
      tari: "Buat 3 ide konten minggu ini",
      jaka: "Siapkan laporan bulanan untuk Parang Menoreh",
    }[kode];
  }

  function kartuTugas(t) {
    const jawab = h("form", { className: "grid", style: "gap:6px;margin-top:8px" },
      h("textarea", { name: "jawaban", placeholder: "Jawabanmu untuk agen", required: true, style: "min-height:56px" }),
      h("button", { className: "kecil" }, "Kirim jawaban"));
    jawab.addEventListener("submit", (e) => {
      e.preventDefault();
      const isi = new FormData(jawab).get("jawaban").trim();
      const detail = [t.detail, `Jawaban Rona (${new Date().toLocaleString("id-ID")}): ${isi}`].filter(Boolean).join("\n\n");
      jalankan(sb.from("tugas_agen").update({ detail, status: "antre" }).eq("id", t.id), "Jawaban terkirim, tugas kembali ke antrean");
    });
    const linkHasil = /^https?:\/\//i.test(t.link_hasil || "") ? h("a", { href: t.link_hasil, target: "_blank", rel: "noopener noreferrer" }, "Buka hasil") : null;
    return h("div", { className: "tugas" },
      h("div", { className: "aksi", style: "justify-content:space-between;margin:0" }, h("b", {}, t.judul), h("span", { className: "lencana " + t.status }, STATUS_TUGAS[t.status])),
      t.detail ? h("p", { className: "ket" }, t.detail) : null,
      t.laporan ? h("p", {}, t.laporan) : null,
      linkHasil ? h("p", {}, linkHasil) : null,
      t.status === "menunggu_rona" ? jawab : null,
      !["selesai", "batal"].includes(t.status)
        ? h("div", { className: "aksi" },
            h("button", { className: "halus kecil", onclick: () => jalankan(sb.from("tugas_agen").update({ status: "selesai" }).eq("id", t.id), "Ditandai selesai") }, "Tandai selesai"),
            t.status === "antre" ? h("button", { className: "bahaya kecil", onclick: () => confirm("Batalkan tugas ini?") && jalankan(sb.from("tugas_agen").update({ status: "batal" }).eq("id", t.id), "Tugas dibatalkan") }, "Batalkan") : null)
        : null,
    );
  }

  // ---------- Menu ----------
  $("#menu").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tab]");
    if (!b) return;
    for (const x of document.querySelectorAll("#menu button")) x.setAttribute("aria-pressed", String(x === b));
    for (const s of document.querySelectorAll("[data-isi]")) s.hidden = s.dataset.isi !== b.dataset.tab;
  });

  // Isi pilihan paket dan tahap.
  for (const sel of document.querySelectorAll('select[name="paket"]')) {
    for (const [kode, p] of Object.entries(PAKET)) sel.append(h("option", { value: kode }, `${kode}. ${p.nama}`));
  }
  for (const [kode, nama] of Object.entries(TAHAP)) $("#saring-status").append(h("option", { value: kode }, nama));
  $("#saring-status").addEventListener("change", gambarCalon);
  $("#cari-calon").addEventListener("input", gambarCalon);
  $("#form-uang [name=tanggal]").value = hariIni();
  $("#form-klien [name=mulai]").value = hariIni();

  // ---------- Simpan ----------
  $("#form-calon").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    for (const k in f) if (f[k] === "") f[k] = null;
    if (await jalankan(sb.from("calon_klien").insert(f), "Calon klien tersimpan")) e.target.reset();
  });

  $("#form-klien").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const p = PAKET[f.paket];
    const baris = { nama_usaha: f.nama_usaha, paket: f.paket, biaya_awal: p.awal, biaya_bulanan: p.bulanan, mulai: f.mulai || hariIni() };
    if (await jalankan(sb.from("klien").insert(baris), "Klien tersimpan")) {
      e.target.reset();
      e.target.mulai.value = hariIni();
    }
  });

  $("#form-uang").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const jumlah = angka(f.jumlah);
    if (!jumlah) return pesan("Isi jumlah uangnya.");
    const baris = { klien_id: f.klien_id || null, tanggal: f.tanggal || hariIni(), jumlah, jenis: f.jenis, catatan: f.catatan || null };
    if (await jalankan(sb.from("pembayaran").insert(baris), "Uang masuk tercatat")) {
      e.target.reset();
      e.target.tanggal.value = hariIni();
    }
  });

  // ---------- Closing ----------
  const dlg = $("#dialog-closing");
  let calonClosing = null;
  const fc = $("#form-closing");
  fc.paket.addEventListener("change", () => {
    const p = PAKET[fc.paket.value];
    fc.biaya_awal.value = p.awal;
    fc.biaya_bulanan.value = p.bulanan;
  });
  function bukaClosing(c) {
    calonClosing = c;
    $("#closing-nama").textContent = c.nama_usaha;
    fc.paket.value = c.paket || "A";
    fc.paket.dispatchEvent(new Event("change"));
    fc.dibayar.value = "0";
    dlg.showModal();
  }
  dlg.addEventListener("close", async () => {
    if (dlg.returnValue !== "ok" || !calonClosing) return;
    const c = calonClosing;
    calonClosing = null;
    const { data: baru, error } = await sb
      .from("klien")
      .insert({ calon_id: c.id, nama_usaha: c.nama_usaha, paket: fc.paket.value, biaya_awal: angka(fc.biaya_awal.value), biaya_bulanan: angka(fc.biaya_bulanan.value), mulai: hariIni() })
      .select()
      .single();
    if (error) return pesan("Gagal: " + error.message);
    const r = await sb.from("calon_klien").update({ status: "closing", paket: fc.paket.value }).eq("id", c.id);
    if (r.error) pesan("Klien tersimpan, tapi tahap calon gagal diubah: " + r.error.message);
    const dibayar = angka(fc.dibayar.value);
    if (dibayar) await jalankan(sb.from("pembayaran").insert({ klien_id: baru.id, jumlah: dibayar, jenis: "awal", tanggal: hariIni() }));
    pesan("Closing tercatat. Selamat!");
    await muat();
  });

  // ---------- Gambar ----------
  function gambarSemua() {
    gambarKantor();
    gambarRingkasan();
    gambarCalon();
    gambarKlien();
    gambarUang();
  }

  function gambarRingkasan() {
    const total = data.uang.reduce((s, u) => s + Number(u.jumlah), 0);
    const bulan = hariIni().slice(0, 7);
    const bulanIni = data.uang.filter((u) => u.tanggal.startsWith(bulan)).reduce((s, u) => s + Number(u.jumlah), 0);
    const aktif = data.klien.filter((k) => k.status === "aktif");
    const rutin = aktif.reduce((s, k) => s + Number(k.biaya_bulanan), 0);
    $("#r-total").textContent = rupiah(total);
    $("#r-bar").style.width = Math.min(100, (total / TARGET) * 100).toFixed(2) + "%";
    $("#r-sisa").textContent = `${((total / TARGET) * 100).toLocaleString("id-ID", { maximumFractionDigits: 2 })} persen dari Rp1 miliar. Sisa ${rupiah(Math.max(0, TARGET - total))}.`;
    $("#r-bulan").textContent = rupiah(bulanIni);
    $("#r-rutin").textContent = rupiah(rutin);
    $("#r-rutin-ket").textContent = rutin ? `Butuh sekitar ${rupiah(TARGET / 12)} per bulan untuk Rp1 miliar dalam setahun` : "";
    $("#r-klien").textContent = aktif.length;
    $("#r-paket").textContent = Object.keys(PAKET).map((p) => `${p}: ${aktif.filter((k) => k.paket === p).length}`).join(" · ");
    const hari = hariIni();
    $("#r-follow").textContent = data.calon.filter((c) => c.follow_up && c.follow_up <= hari && !["closing", "tidak_jadi"].includes(c.status)).length;

    const senin = new Date();
    senin.setHours(0, 0, 0, 0);
    senin.setDate(senin.getDate() - ((senin.getDay() + 6) % 7));
    const sejak = (kolom, batas) => data.calon.filter((c) => c[kolom] && (!batas || new Date(c[kolom]) >= batas)).length;
    const baris = (batas) => {
      const dihubungi = sejak("tgl_dihubungi", batas);
      const membalas = sejak("tgl_membalas", batas);
      const contoh = sejak("tgl_lihat_contoh", batas);
      const closing = sejak("tgl_closing", batas);
      const persen = (a, b) => (b ? Math.round((a / b) * 100) + " persen" : "belum ada");
      return [
        ["Dihubungi", dihubungi],
        ["Membalas", membalas],
        ["Lihat contoh", contoh],
        ["Closing", closing],
        ["Tingkat balasan", persen(membalas, dihubungi)],
        ["Tingkat closing dari yang membalas", persen(closing, membalas)],
      ].map(([a, b]) => h("tr", {}, h("td", {}, a), h("td", { style: "text-align:right;font-weight:800" }, String(b))));
    };
    $("#r-minggu").replaceChildren(...baris(senin));
    $("#r-semua").replaceChildren(...baris(null));
    $("#r-agen").replaceChildren(...AGEN.map((a) => {
      const st = statusAgen(a.kode);
      return h("div", {}, h("b", {}, `${a.nama}, ${a.peran}`), h("span", { className: "ket" }, a.tugas),
        h("div", {}, h("span", { className: "lencana " + (st.status === "bekerja" ? "dikerjakan" : st.status) }, { santai: "Santai", bekerja: "Sedang bekerja", antre: "Ada tugas antre", menunggu_rona: "Menunggu kamu" }[st.status])));
    }));
  }

  function gambarCalon() {
    const st = $("#saring-status").value;
    const q = $("#cari-calon").value.trim().toLowerCase();
    const hari = hariIni();
    const daftar = data.calon.filter((c) => (!st || c.status === st) && (!q || [c.nama_usaha, c.bidang, c.kota, c.kontak].join(" ").toLowerCase().includes(q)));
    const tbody = $("#daftar-calon");
    if (!daftar.length) return tbody.replaceChildren(h("tr", {}, h("td", { colSpan: 7 }, h("small", { className: "kosong" }, "Belum ada calon klien di sini."))));
    tbody.replaceChildren(
      ...daftar.map((c) => {
        const pilihTahap = h("select", {
          onchange: (e) => jalankan(sb.from("calon_klien").update({ status: e.target.value }).eq("id", c.id), "Tahap diubah"),
        }, Object.entries(TAHAP).filter(([k]) => k !== "closing" || c.status === "closing").map(([k, n]) => h("option", { value: k, selected: k === c.status }, n)));
        const lewat = c.follow_up && c.follow_up <= hari && !["closing", "tidak_jadi"].includes(c.status);
        const linkContoh = /^https?:\/\//i.test(c.link_contoh || "") ? h("a", { href: c.link_contoh, target: "_blank", rel: "noopener noreferrer" }, "contoh") : null;
        return h("tr", {},
          h("td", {}, h("b", {}, c.nama_usaha), c.catatan ? h("div", { className: "ket" }, c.catatan) : null),
          h("td", {}, [c.bidang, c.kota].filter(Boolean).join(", ")),
          h("td", {}, c.kontak || "", linkContoh ? h("div", {}, linkContoh) : null),
          h("td", {}, pilihTahap),
          h("td", {}, c.paket || "-"),
          h("td", {}, c.follow_up ? h("span", { className: "lencana" + (lewat ? " lewat" : "") }, tglTampil(c.follow_up)) : ""),
          h("td", {}, h("div", { className: "aksi" },
            c.status !== "closing" ? h("button", { className: "kecil", onclick: () => bukaClosing(c) }, "Closing") : null,
            h("button", { className: "halus kecil", onclick: () => {
              const t = prompt("Tanggal follow-up (YYYY-MM-DD), kosongkan untuk hapus", c.follow_up || hari);
              if (t === null) return;
              if (t && !/^\d{4}-\d{2}-\d{2}$/.test(t)) return pesan("Format tanggal YYYY-MM-DD");
              jalankan(sb.from("calon_klien").update({ follow_up: t || null }).eq("id", c.id), "Follow-up diatur");
            } }, "Follow-up"),
            h("button", { className: "bahaya kecil", onclick: () => confirm(`Hapus ${c.nama_usaha}?`) && jalankan(sb.from("calon_klien").delete().eq("id", c.id), "Dihapus") }, "Hapus"),
          )),
        );
      }),
    );
  }

  function gambarKlien() {
    const sel = $("#form-uang [name=klien_id]");
    const pilihan = sel.value;
    sel.replaceChildren(h("option", { value: "" }, "Tanpa klien"), ...data.klien.map((k) => h("option", { value: k.id }, k.nama_usaha)));
    sel.value = pilihan;
    const tbody = $("#daftar-klien");
    if (!data.klien.length) return tbody.replaceChildren(h("tr", {}, h("td", { colSpan: 7 }, h("small", { className: "kosong" }, "Belum ada klien."))));
    tbody.replaceChildren(
      ...data.klien.map((k) => h("tr", {},
        h("td", {}, h("b", {}, k.nama_usaha)),
        h("td", {}, k.paket ? `${k.paket}. ${PAKET[k.paket]?.nama ?? ""}` : "Harga lama"),
        h("td", {}, rupiah(k.biaya_awal)),
        h("td", {}, rupiah(k.biaya_bulanan)),
        h("td", {}, tglTampil(k.mulai)),
        h("td", {}, h("span", { className: "lencana" + (k.status === "aktif" ? " aktif" : "") }, k.status === "aktif" ? "Aktif" : "Berhenti")),
        h("td", {}, h("div", { className: "aksi" },
          k.status === "aktif" && Number(k.biaya_bulanan) > 0
            ? h("button", { className: "kecil", onclick: () => confirm(`Catat ${rupiah(k.biaya_bulanan)} dari ${k.nama_usaha} hari ini?`) && jalankan(sb.from("pembayaran").insert({ klien_id: k.id, jumlah: k.biaya_bulanan, jenis: "bulanan", tanggal: hariIni() }), "Bayaran bulanan tercatat") }, "Catat bayar bulan ini")
            : null,
          h("button", { className: "halus kecil", onclick: () => jalankan(sb.from("klien").update({ status: k.status === "aktif" ? "berhenti" : "aktif" }).eq("id", k.id), "Status diubah") }, k.status === "aktif" ? "Tandai berhenti" : "Aktifkan lagi"),
        )),
      )),
    );
  }

  function gambarUang() {
    const nama = Object.fromEntries(data.klien.map((k) => [k.id, k.nama_usaha]));
    const perKlien = {};
    for (const u of data.uang) {
      const n = nama[u.klien_id] || "Tanpa klien";
      perKlien[n] = (perKlien[n] || 0) + Number(u.jumlah);
    }
    const urut = Object.entries(perKlien).sort((a, b) => b[1] - a[1]);
    const total = urut.reduce((s, [, v]) => s + v, 0);
    $("#rincian-uang").replaceChildren(
      ...urut.map(([n, v]) => h("tr", {}, h("td", {}, n), h("td", { style: "text-align:right;font-weight:800" }, rupiah(v)))),
      h("tr", { className: "baris-total" }, h("td", {}, "Total"), h("td", { style: "text-align:right" }, rupiah(total))),
    );
    const jenis = { awal: "Biaya awal", bulanan: "Bulanan", lain: "Lainnya" };
    const tbody = $("#daftar-uang");
    if (!data.uang.length) return tbody.replaceChildren(h("tr", {}, h("td", { colSpan: 6 }, h("small", { className: "kosong" }, "Belum ada uang masuk yang dicatat."))));
    tbody.replaceChildren(
      ...data.uang.map((u) => h("tr", {},
        h("td", {}, tglTampil(u.tanggal)),
        h("td", {}, nama[u.klien_id] || "-"),
        h("td", {}, jenis[u.jenis] || u.jenis),
        h("td", { style: "font-weight:800" }, rupiah(u.jumlah)),
        h("td", {}, u.catatan || ""),
        h("td", {}, h("button", { className: "bahaya kecil", onclick: () => confirm("Hapus catatan uang ini?") && jalankan(sb.from("pembayaran").delete().eq("id", u.id), "Dihapus") }, "Hapus")),
      )),
    );
  }
}
