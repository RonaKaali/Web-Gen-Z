// Membuat undangan privat: isi dan foto dienkripsi, setiap tamu mendapat tautan dengan kunci sendiri.
// Pakai: node alat/undangan-privat.mjs privat/nama-undangan
// Isi folder: data.json (format sama seperti public/undangan/pasangan/contoh.json), tamu.txt (satu tamu per baris:
// Nama, nomor WA), dan folder foto/ (boleh kosong). Hasilnya kirim.html di folder yang sama, untuk mengirim tautan satu per satu.
// Menghapus nama dari tamu.txt lalu menjalankan ulang akan mematikan tautan tamu itu setelah situs diterbitkan lagi.
import { createCipheriv, hkdfSync, randomBytes } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import sharp from "sharp";

const SITUS = "https://www.webgenz.my.id";
const gagal = (s) => { console.error(s); process.exit(1); };
const folder = resolve(process.argv[2] || gagal("Sebutkan foldernya, contoh: node alat/undangan-privat.mjs privat/nama-undangan"));
const slug = basename(folder);
if (!/^[a-z0-9-]{1,60}$/.test(slug)) gagal("Nama folder hanya boleh huruf kecil, angka, dan tanda hubung.");
const tujuan = "public/undangan/pasangan";
const adaJson = await readFile(`${tujuan}/${slug}.json`, "utf8").then(JSON.parse, () => null);
if (adaJson && !adaJson.privat) gagal(`${slug}.json sudah dipakai undangan yang tidak privat. Pakai nama lain.`);

const data = JSON.parse(await readFile(`${folder}/data.json`, "utf8"));
const baris = (await readFile(`${folder}/tamu.txt`, "utf8")).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
if (!baris.length) gagal("tamu.txt masih kosong.");
const tamu = baris.map((s) => {
  const m = /^(.*?)[,;\t]\s*(\+?[\d\s.-]{9,})$/.exec(s);
  const nama = (m ? m[1] : s).trim().slice(0, 60);
  const wa = m ? m[2].replace(/\D/g, "").replace(/^0/, "62").replace(/^8/, "628") : "";
  return { nama, wa };
});
const kembar = tamu.map((t) => t.nama).filter((n, i, a) => a.indexOf(n) !== i);
if (kembar.length) gagal(`Nama tamu kembar: ${kembar.join(", ")}. Bedakan namanya.`);

// Kunci tamu disimpan supaya tautan yang sudah dikirim tetap berlaku saat undangan diperbarui.
const lama = await readFile(`${folder}/kunci-tamu.json`, "utf8").then(JSON.parse, () => ({}));
const HURUF = "abcdefghijklmnopqrstuvwxyz234567";
const kunciBaru = () => [...randomBytes(26)].map((b) => HURUF[b & 31]).join("");
const kunci = Object.fromEntries(tamu.map((t) => [t.nama, Object.hasOwn(lama, t.nama) ? lama[t.nama] : kunciBaru()]));

const turun = (k, info, n) => Buffer.from(hkdfSync("sha256", k, slug, info, n));
const sandi = (k, isi) => {
  const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", k, iv);
  c.setAAD(Buffer.from(slug));
  return Buffer.concat([iv, c.update(isi), c.final(), c.getAuthTag()]);
};

// Kunci isi selalu baru, jadi tamu yang dihapus tidak bisa membuka versi terbaru.
const isi = randomBytes(32);
await rm(`${tujuan}/${slug}`, { recursive: true, force: true });
const foto = (await readdir(`${folder}/foto`).catch(() => [])).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort(new Intl.Collator("id", { numeric: true }).compare);
if (foto.length) await mkdir(`${tujuan}/${slug}`, { recursive: true });
for (const [i, f] of foto.entries()) {
  // Foto dikecilkan, dan data lokasi di dalamnya ikut terhapus.
  const g = await sharp(`${folder}/foto/${f}`).rotate().resize(1400, 1400, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80 }).toBuffer();
  await writeFile(`${tujuan}/${slug}/${i + 1}.bin`, sandi(isi, g));
}
const { tema, foto: _, untuk: __, ...rahasia } = data;
await writeFile(`${tujuan}/${slug}.json`, JSON.stringify({
  privat: 1,
  tema,
  foto: foto.length,
  isi: sandi(isi, JSON.stringify(rahasia)).toString("base64"),
  tamu: Object.fromEntries(tamu.map(({ nama }) => [
    turun(kunci[nama], "um-id", 8).toString("hex"),
    sandi(turun(kunci[nama], "um-kunci", 32), JSON.stringify({ k: isi.toString("base64"), n: nama })).toString("base64"),
  ]).sort(([a], [b]) => (a < b ? -1 : 1))),
}) + "\n");
await writeFile(`${folder}/kunci-tamu.json`, JSON.stringify(kunci, null, 1) + "\n");

const aman = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const daftar = tamu.map(({ nama, wa }) => {
  const tautan = `${SITUS}/u/${slug}#k=${kunci[nama]}`;
  const pesan = `Halo ${nama}, kami mengundangmu ke pernikahan ${data.a} & ${data.b}.\n\nIni tautan pribadimu, hanya untukmu:\n${tautan}\n\nMohon tidak diteruskan, ya. Terima kasih.`;
  return `<li><b>${aman(nama)}</b><a href="https://wa.me/${wa}?text=${encodeURIComponent(pesan)}" target="_blank" rel="noopener">${wa ? "Kirim lewat WA" : "Pilih kontak WA"}</a><button data-p="${aman(pesan)}">Salin pesan</button></li>`;
});
await writeFile(`${folder}/kirim.html`, `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kirim undangan ${aman(data.a)} & ${aman(data.b)}</title><style>body{font:17px/1.5 system-ui;max-width:640px;margin:auto;padding:24px 18px;color:#0e3d43}ul{list-style:none;padding:0}li{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 0;border-bottom:1px solid #cfdcdc}b{flex:1 1 100%}a,button{font:700 16px system-ui;min-height:44px;display:inline-flex;align-items:center;padding:0 16px;border:0;border-radius:22px;background:#0e3d43;color:#fff;text-decoration:none;cursor:pointer}button{background:#ffd98a;color:#0e3d43}li.sudah{opacity:.55}</style></head><body><h1>Kirim ke ${tamu.length} tamu</h1><p>Setiap tautan hanya untuk satu nama. Kirim satu per satu, dan jangan bagikan halaman ini.</p><ul>${daftar.join("")}</ul><script>document.querySelectorAll("li").forEach(l=>{l.querySelector("a").onclick=()=>l.classList.add("sudah");l.querySelector("button").onclick=async e=>{await navigator.clipboard.writeText(e.target.dataset.p);e.target.textContent="Tersalin";l.classList.add("sudah")}})</script></body></html>\n`);
console.log(`${slug}: ${tamu.length} tautan tamu, ${foto.length} foto. Buka ${folder}/kirim.html untuk mengirim.`);
