// Membuat alamat /u/nama-pasangan untuk setiap data di public/undangan/pasangan.
// Jalan otomatis sebelum build, jadi cukup menambah satu berkas data pasangan.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";

const SITUS = "https://www.webgenz.my.id";
const FOTO = new Set(["sage", "puri", "danau", "joglo", "sepeda", "siger"]);
const asal = "public/undangan/pasangan";
const aman = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

await rm("public/u", { recursive: true, force: true });
let n = 0;
for (const f of await readdir(asal)) {
  if (!/^[a-z0-9-]{1,60}\.json$/.test(f)) continue;
  const slug = f.slice(0, -5);
  const d = JSON.parse(await readFile(`${asal}/${f}`, "utf8"));
  const mesin = FOTO.has(d.tema) ? "foto" : "undangan";
  const gambar = d.privat ? "kartu/_privat.jpg" : d.foto?.[0] ? `pasangan/${d.foto[0]}` : `thumb/${/^[a-z]+$/.test(d.tema) ? d.tema : "sage"}.jpg`;
  const judul = d.privat ? "Undangan pribadi untukmu" : aman(`Undangan ${d.a} & ${d.b}`);
  const tujuan = `/undangan/${mesin}.html?u=${slug}`;
  await mkdir(`public/u/${slug}`, { recursive: true });
  await writeFile(
    `public/u/${slug}/index.html`,
    `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${judul}</title><meta name="robots" content="noindex"><meta property="og:title" content="${judul}"><meta property="og:description" content="${d.privat ? "Hanya terbuka lewat tautan pribadi ini." : "Kami mengundangmu. Ketuk untuk membuka undangan."}"><meta property="og:image" content="${SITUS}/undangan/${aman(gambar)}"><script>var t=new URLSearchParams(location.search).get("untuk");location.replace(${JSON.stringify(tujuan)}+(t?"&untuk="+encodeURIComponent(t):"")+location.hash)</script></head><body><a href="${aman(tujuan)}">Buka undangan</a></body></html>\n`,
  );
  n++;
}
console.log(`${n} tautan pasangan dibuat`);
