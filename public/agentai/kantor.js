// Ruang kantor 3D Webgenz: tujuh agen AI berbentuk karakter balok buatan Webgenz sendiri.
// Memakai three.js yang sudah ada di /konser (r160).
import * as T from "../konser/three.module.min.js";

const KULIT_MATA = "#1b0f0c";
const CELANA = "#0e3d43";

function kotak(w, h, d, warna, opsi = {}) {
  const m = new T.Mesh(
    new T.BoxGeometry(w, h, d),
    new T.MeshLambertMaterial({ color: warna, emissive: opsi.emissive || "#000000", emissiveIntensity: opsi.emissiveIntensity ?? 1 }),
  );
  m.castShadow = opsi.bayangan !== false;
  m.receiveShadow = true;
  return m;
}

// ---------- Karakter balok ----------
function buatOrang(a) {
  const g = new T.Group();
  const robot = a.kode === "webo";
  const kulit = robot ? "#cbd5d2" : a.kulit;
  const p = {};

  // Kaki, berporos di pinggul.
  for (const sisi of [-1, 1]) {
    const kaki = new T.Group();
    kaki.position.set(sisi * 0.2, 0.72, 0);
    const k = kotak(0.3, 0.62, 0.32, robot ? "#9fb0ad" : a.celana || CELANA);
    k.position.y = -0.31;
    const sepatu = kotak(0.32, 0.12, 0.42, robot ? "#f59e0b" : "#2a1d18");
    sepatu.position.set(0, -0.66, 0.05);
    kaki.add(k, sepatu);
    g.add(kaki);
    p[sisi < 0 ? "kakiKiri" : "kakiKanan"] = kaki;
  }

  // Badan.
  const badan = kotak(0.82, 0.76, 0.46, a.baju);
  badan.position.y = 0.72 + 0.38;
  g.add(badan);
  const lencana = kotak(0.2, 0.2, 0.02, a.aksen, { bayangan: false });
  lencana.position.set(0.18, 0.14, 0.24);
  badan.add(lencana);
  if (robot) {
    const panel = kotak(0.44, 0.3, 0.02, "#0e3d43", { bayangan: false });
    panel.position.set(0, -0.05, 0.24);
    const lampu = kotak(0.1, 0.1, 0.02, "#f59e0b", { emissive: "#f59e0b", emissiveIntensity: 0.6, bayangan: false });
    lampu.position.set(-0.1, 0, 0.01);
    panel.add(lampu);
    badan.add(panel);
  }
  if (a.kode === "nisa") {
    const kerudung = kotak(0.9, 0.22, 0.52, a.rambut);
    kerudung.position.set(0, 0.32, 0);
    badan.add(kerudung);
  }

  // Lengan, berporos di bahu.
  for (const sisi of [-1, 1]) {
    const lengan = new T.Group();
    lengan.position.set(sisi * 0.53, 1.4, 0);
    const l = kotak(0.24, 0.6, 0.26, robot ? "#9fb0ad" : a.baju);
    l.position.y = -0.28;
    const tangan = kotak(0.22, 0.16, 0.24, kulit);
    tangan.position.y = -0.64;
    lengan.add(l, tangan);
    g.add(lengan);
    p[sisi < 0 ? "lenganKiri" : "lenganKanan"] = lengan;
  }

  // Kepala.
  const kepala = new T.Group();
  kepala.position.y = 1.5;
  const muka = kotak(0.64, 0.6, 0.58, kulit);
  muka.position.y = 0.32;
  kepala.add(muka);
  if (robot) {
    const layar = kotak(0.5, 0.34, 0.02, "#0e3d43", { bayangan: false });
    layar.position.set(0, 0.34, 0.3);
    kepala.add(layar);
    for (const x of [-0.12, 0.12]) {
      const mata = kotak(0.1, 0.1, 0.02, "#f59e0b", { emissive: "#f59e0b", emissiveIntensity: 0.9, bayangan: false });
      mata.position.set(x, 0.36, 0.315);
      kepala.add(mata);
    }
    const tiang = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.3), new T.MeshLambertMaterial({ color: "#9fb0ad" }));
    tiang.position.set(0, 0.76, 0);
    const bola = new T.Mesh(new T.SphereGeometry(0.08, 10, 8), new T.MeshLambertMaterial({ color: "#e2694a", emissive: "#e2694a", emissiveIntensity: 0.5 }));
    bola.position.set(0, 0.94, 0);
    kepala.add(tiang, bola);
    p.antena = bola;
  } else {
    for (const x of [-0.14, 0.14]) {
      const putih = kotak(0.13, 0.14, 0.02, "#ffffff", { bayangan: false });
      putih.position.set(x, 0.36, 0.3);
      const mata = kotak(0.08, 0.1, 0.02, KULIT_MATA, { bayangan: false });
      mata.position.set(0, -0.01, 0.01);
      putih.add(mata);
      kepala.add(putih);
    }
    const mulut = kotak(0.16, 0.05, 0.02, "#6d1f1c", { bayangan: false });
    mulut.position.set(0, 0.17, 0.3);
    kepala.add(mulut);
    for (const x of [-0.22, 0.22]) {
      const pipi = kotak(0.08, 0.05, 0.02, "#e2694a", { bayangan: false });
      pipi.material.transparent = true;
      pipi.material.opacity = 0.45;
      pipi.position.set(x, 0.22, 0.3);
      kepala.add(pipi);
    }
    gayaRambut(a, kepala);
  }
  g.add(kepala);
  p.kepala = kepala;

  g.traverse((o) => (o.userData.agen = a.kode));
  return { grup: g, ...p };
}

function gayaRambut(a, kepala) {
  const r = a.rambut;
  const tambah = (w, h, d, x, y, z, warna = r) => {
    const b = kotak(w, h, d, warna);
    b.position.set(x, y, z);
    kepala.add(b);
    return b;
  };
  if (a.kode === "gen") {
    tambah(0.7, 0.16, 0.64, 0, 0.66, -0.01);
    for (const [x, z] of [[-0.22, -0.15], [0, 0.12], [0.22, -0.1], [-0.1, 0.18], [0.16, 0.16], [0, -0.2]]) tambah(0.2, 0.18, 0.2, x, 0.8, z);
    tambah(0.7, 0.3, 0.1, 0, 0.5, -0.31);
  } else if (a.kode === "zia") {
    tambah(0.7, 0.16, 0.64, 0, 0.66, -0.01);
    tambah(0.72, 0.8, 0.14, 0, 0.3, -0.33);
    tambah(0.1, 0.62, 0.5, -0.36, 0.38, -0.05);
    tambah(0.1, 0.62, 0.5, 0.36, 0.38, -0.05);
    tambah(0.14, 0.08, 0.06, 0.26, 0.6, 0.3, a.aksen);
  } else if (a.kode === "nisa") {
    tambah(0.76, 0.2, 0.7, 0, 0.68, -0.02);
    tambah(0.76, 0.78, 0.12, 0, 0.32, -0.34);
    tambah(0.1, 0.72, 0.64, -0.37, 0.32, -0.02);
    tambah(0.1, 0.72, 0.64, 0.37, 0.32, -0.02);
    tambah(0.56, 0.06, 0.04, 0, 0.6, 0.31);
  } else if (a.kode === "bima") {
    tambah(0.7, 0.14, 0.64, 0, 0.66, -0.01);
    for (const x of [-0.24, -0.08, 0.08, 0.24]) {
      const duri = tambah(0.14, 0.2, 0.14, x, 0.82, 0);
      duri.rotation.z = x * 0.8;
    }
    tambah(0.7, 0.3, 0.1, 0, 0.5, -0.31);
    // Kacamata.
    tambah(0.2, 0.18, 0.02, -0.14, 0.36, 0.32, "#0e3d43").material.transparent = true;
    tambah(0.2, 0.18, 0.02, 0.14, 0.36, 0.32, "#0e3d43").material.transparent = true;
    for (const o of kepala.children.slice(-2)) o.material.opacity = 0.55;
    // Headphone.
    tambah(0.78, 0.07, 0.1, 0, 0.74, 0, a.aksen);
    tambah(0.1, 0.24, 0.2, -0.38, 0.34, 0, a.aksen);
    tambah(0.1, 0.24, 0.2, 0.38, 0.34, 0, a.aksen);
  } else if (a.kode === "tari") {
    tambah(0.7, 0.16, 0.64, 0, 0.66, -0.01);
    tambah(0.7, 0.36, 0.1, 0, 0.48, -0.31);
    tambah(0.24, 0.24, 0.24, -0.3, 0.84, -0.06);
    tambah(0.24, 0.24, 0.24, 0.3, 0.84, -0.06);
    tambah(0.06, 0.08, 0.06, -0.35, 0.2, 0.05, a.aksen);
    tambah(0.06, 0.08, 0.06, 0.35, 0.2, 0.05, a.aksen);
  } else if (a.kode === "jaka") {
    tambah(0.7, 0.16, 0.64, 0, 0.56, -0.01);
    tambah(0.72, 0.2, 0.66, 0, 0.7, -0.01, a.aksen);
    tambah(0.6, 0.05, 0.3, 0, 0.62, 0.42, "#c5512f");
    tambah(0.7, 0.26, 0.1, 0, 0.44, -0.31);
  }
}

// ---------- Ruangan ----------
const POSISI = {
  webo: { x: -8.5, z: -5 },
  nisa: { x: -3, z: -5 },
  zia: { x: 2.5, z: -5 },
  bima: { x: 8, z: -5 },
  gen: { x: -6, z: 1.6 },
  tari: { x: 0, z: 1.6 },
  jaka: { x: 6, z: 1.6 },
};
const LORONG_Z = -1.6;
const KOPI = { x: 11.3, z: LORONG_Z };

function buatMeja(scene, a) {
  const { x, z } = POSISI[a.kode];
  const karpet = kotak(4.2, 0.04, 3.4, a.karpet, { bayangan: false });
  karpet.position.set(x, 0.02, z + 0.3);
  scene.add(karpet);
  const meja = new T.Group();
  meja.position.set(x, 0, z + 1);
  const atas = kotak(2.6, 0.14, 1.2, "#e9d6b5");
  atas.position.y = 1.05;
  meja.add(atas);
  for (const [dx, dz] of [[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]]) {
    const kaki = kotak(0.12, 1, 0.12, "#0e3d43");
    kaki.position.set(dx, 0.5, dz);
    meja.add(kaki);
  }
  // Monitor di sisi kiri meja dan menghadap ke agen, supaya wajahnya tetap terlihat.
  const monitor = kotak(0.95, 0.62, 0.08, "#1d2b2d");
  monitor.position.set(-0.8, 1.5, 0.15);
  monitor.rotation.y = -0.66;
  const layar = kotak(0.85, 0.52, 0.02, a.aksen, { emissive: a.aksen, emissiveIntensity: 0.15, bayangan: false });
  layar.position.set(0, 0, -0.05);
  monitor.add(layar);
  const tiang = kotak(0.1, 0.3, 0.1, "#1d2b2d");
  tiang.position.set(-0.8, 1.2, 0.2);
  const papan = kotak(0.9, 0.05, 0.3, "#f7f3e8");
  papan.position.set(0, 1.14, -0.2);
  const cangkir = kotak(0.16, 0.2, 0.16, a.aksen);
  cangkir.position.set(0.95, 1.22, -0.15);
  meja.add(monitor, tiang, papan, cangkir);
  const kursi = new T.Group();
  kursi.position.set(x, 0, z);
  const dudukan = kotak(0.8, 0.12, 0.8, a.baju);
  dudukan.position.y = 0.66;
  const sandaran = kotak(0.8, 0.8, 0.12, a.baju);
  sandaran.position.set(0, 1.08, -0.42);
  const tiangK = kotak(0.12, 0.6, 0.12, "#5b7275");
  tiangK.position.y = 0.3;
  kursi.add(dudukan, sandaran, tiangK);
  meja.traverse((o) => (o.userData.agen = a.kode));
  kursi.traverse((o) => (o.userData.agen = a.kode));
  scene.add(meja, kursi);
  return { layar };
}

function buatRuangan(scene) {
  // Lantai papan dua warna.
  const kanvas = document.createElement("canvas");
  kanvas.width = kanvas.height = 256;
  const c = kanvas.getContext("2d");
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    c.fillStyle = (i + j) % 2 ? "#f3e7d0" : "#ecdcbf";
    c.fillRect(i * 32, j * 32, 32, 32);
  }
  const tekstur = new T.CanvasTexture(kanvas);
  tekstur.colorSpace = T.SRGBColorSpace;
  tekstur.wrapS = tekstur.wrapT = T.RepeatWrapping;
  tekstur.repeat.set(4, 3);
  tekstur.magFilter = T.NearestFilter;
  const lantai = new T.Mesh(new T.BoxGeometry(27, 0.4, 17), new T.MeshLambertMaterial({ map: tekstur }));
  lantai.position.set(0.25, -0.2, -0.5);
  lantai.receiveShadow = true;
  scene.add(lantai);

  // Dinding dari bata mainan, dengan tonjolan bulat di atasnya.
  const WARNA = ["#0e3d43", "#17585c", "#f59e0b", "#ffd98a", "#e2694a"];
  const tonjolGeo = new T.CylinderGeometry(0.16, 0.16, 0.12, 12);
  const bata = (x, y, z, panjang, sumbuX, warna) => {
    const b = sumbuX ? kotak(panjang - 0.04, 0.58, 0.96, warna) : kotak(0.96, 0.58, panjang - 0.04, warna);
    b.position.set(x, y, z);
    scene.add(b);
    const n = Math.round(panjang);
    for (let i = 0; i < n; i++) {
      const t = new T.Mesh(tonjolGeo, b.material);
      const off = -panjang / 2 + 0.5 + i;
      t.position.set(sumbuX ? x + off : x, y + 0.35, sumbuX ? z : z + off);
      if (y > 2) scene.add(t);
    }
  };
  for (let baris = 0; baris < 5; baris++) {
    const y = 0.29 + baris * 0.6;
    const geser = baris % 2 ? 1 : 0;
    for (let x = -13 + geser; x < 13.5; x += 2) bata(x + 1, y, -9.5, 2, true, WARNA[(baris + Math.abs(Math.round(x / 2))) % WARNA.length]);
    for (let z = -9 + geser; z < 8; z += 2) bata(-13.5, y, z + 1, 2, false, WARNA[(baris + 2 + Math.abs(Math.round(z / 2))) % WARNA.length]);
  }
  // Jendela di dinding kiri.
  const jendela = kotak(0.2, 1.6, 4, "#bfe7f2", { emissive: "#bfe7f2", emissiveIntensity: 0.3, bayangan: false });
  jendela.position.set(-12.95, 1.9, -1);
  scene.add(jendela);

  // Pojok kopi.
  const lemari = kotak(1.4, 1, 1.4, "#0e3d43");
  lemari.position.set(KOPI.x + 0.6, 0.5, KOPI.z);
  const mesin = kotak(0.7, 0.8, 0.6, "#e2694a");
  mesin.position.set(KOPI.x + 0.6, 1.4, KOPI.z);
  scene.add(lemari, mesin);

  // Tanaman balok.
  for (const [x, z] of [[-12.3, 5.5], [12.2, -8.3], [-12.3, -8.3], [12.3, 5.4]]) {
    const pot = kotak(0.8, 0.7, 0.8, "#e2694a");
    pot.position.set(x, 0.35, z);
    scene.add(pot);
    for (let i = 0; i < 4; i++) {
      const daun = kotak(0.5, 0.5, 0.5, i % 2 ? "#6b8f4e" : "#54743b");
      daun.position.set(x + (i % 2 ? 0.2 : -0.2), 0.95 + i * 0.35, z + (i > 1 ? 0.15 : -0.15));
      scene.add(daun);
    }
  }

  // Papan target di dinding belakang.
  const kp = document.createElement("canvas");
  kp.width = 512;
  kp.height = 256;
  const tp = new T.CanvasTexture(kp);
  tp.colorSpace = T.SRGBColorSpace;
  const papan = new T.Mesh(new T.BoxGeometry(5, 2.5, 0.1), [
    new T.MeshLambertMaterial({ color: "#ffffff" }), new T.MeshLambertMaterial({ color: "#ffffff" }),
    new T.MeshLambertMaterial({ color: "#ffffff" }), new T.MeshLambertMaterial({ color: "#ffffff" }),
    new T.MeshLambertMaterial({ map: tp }), new T.MeshLambertMaterial({ color: "#ffffff" }),
  ]);
  papan.position.set(0, 2.6, -8.92);
  scene.add(papan);
  return function tulisPapan(rasio, teks) {
    const g = kp.getContext("2d");
    g.fillStyle = "#fffaf0";
    g.fillRect(0, 0, 512, 256);
    g.fillStyle = "#0e3d43";
    g.font = "bold 40px Figtree, sans-serif";
    g.fillText("Target Rp1 miliar", 28, 64);
    g.fillStyle = "#e7eeee";
    g.fillRect(28, 100, 456, 44);
    g.fillStyle = "#f59e0b";
    g.fillRect(28, 100, Math.max(6, 456 * Math.min(1, rasio)), 44);
    g.fillStyle = "#0e3d43";
    g.font = "bold 34px Figtree, sans-serif";
    g.fillText(teks, 28, 200);
    tp.needsUpdate = true;
  };
}

// ---------- Kantor ----------
export function buatKantor(wadah, AGEN, { onPilih } = {}) {
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.domElement.setAttribute("aria-label", "Ruang kantor agen AI Webgenz. Ketuk agen untuk melihat tugasnya.");
  renderer.domElement.setAttribute("role", "img");
  wadah.append(renderer.domElement);

  const scene = new T.Scene();
  scene.background = new T.Color("#dff3f1");
  scene.add(new T.HemisphereLight("#ffffff", "#9aa9a6", 1.6));
  const matahari = new T.DirectionalLight("#ffffff", 1.9);
  matahari.position.set(12, 22, 10);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(1536, 1536);
  Object.assign(matahari.shadow.camera, { left: -18, right: 18, top: 14, bottom: -14, near: 1, far: 60 });
  matahari.shadow.camera.updateProjectionMatrix();
  scene.add(matahari);

  const tulisPapan = buatRuangan(scene);
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const pusat = new T.Vector3(0, 0, -1.5);
  let sudut = Math.PI / 5;

  function aturKamera() {
    const w = wadah.clientWidth || 1, h = wadah.clientHeight || 1, a = w / h;
    const v = a < 1.2 ? 15.5 / a * 0.62 : 9.6;
    cam.left = -v * a; cam.right = v * a; cam.top = v; cam.bottom = -v;
    cam.position.set(pusat.x + Math.sin(sudut) * 40, 32, pusat.z + Math.cos(sudut) * 40);
    cam.lookAt(pusat);
    cam.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  // Agen.
  const agen = {};
  const lapisLabel = document.createElement("div");
  lapisLabel.className = "lapis-label";
  wadah.append(lapisLabel);
  for (const a of AGEN) {
    const o = buatOrang(a);
    const { x, z } = POSISI[a.kode];
    o.grup.position.set(x, 0, z);
    scene.add(o.grup);
    const { layar } = buatMeja(scene, a);
    const label = document.createElement("button");
    label.type = "button";
    label.className = "label-agen";
    label.innerHTML = '<b></b><span></span><i aria-hidden="true">!</i>';
    label.querySelector("b").textContent = a.nama;
    label.style.setProperty("--warna", a.aksen);
    label.addEventListener("click", () => onPilih?.(a.kode));
    lapisLabel.append(label);
    agen[a.kode] = { a, ...o, layar, label, status: "santai", judul: "", fase: Math.random() * 10, jalan: null, tungguKopi: 8 + Math.random() * 20 };
  }

  function rute(kode, keKopi) {
    const { x, z } = POSISI[kode];
    const samping = x + 1.8;
    const titik = z < LORONG_Z ? [[samping, z], [samping, LORONG_Z], [KOPI.x, KOPI.z]] : [[x, LORONG_Z + 0.2], [KOPI.x, KOPI.z]];
    return keKopi ? titik : [...titik.slice(0, -1).reverse(), [x, z]];
  }

  function perbarui(statusPerAgen) {
    for (const [kode, s] of Object.entries(agen)) {
      const baru = statusPerAgen[kode] || { status: "santai", judul: "" };
      s.status = baru.status;
      s.judul = baru.judul;
      const teks = { bekerja: "Sedang bekerja", menunggu_rona: "Menunggu kamu", antre: "Ada tugas antre", santai: "Santai" }[s.status];
      s.label.querySelector("span").textContent = teks;
      s.label.dataset.status = s.status;
      s.label.title = s.judul ? `${s.a.nama}: ${s.judul}` : `${s.a.nama}, ${s.a.peran}`;
      s.layar.material.emissiveIntensity = s.status === "bekerja" ? 0.9 : 0.15;
      if (s.status !== "santai" && s.jalan) {
        s.jalan = { titik: rute(kode, false), i: 0, pulang: true };
      }
    }
  }

  // Klik pada agen.
  const raycaster = new T.Raycaster();
  const titikKlik = new T.Vector2();
  let tarik = null;
  renderer.domElement.addEventListener("pointerdown", (e) => (tarik = { x: e.clientX, sudut, gerak: false }));
  renderer.domElement.addEventListener("pointermove", (e) => {
    if (!tarik || e.buttons !== 1) return;
    const dx = e.clientX - tarik.x;
    if (Math.abs(dx) > 4) tarik.gerak = true;
    sudut = Math.max(-0.35, Math.min(1.3, tarik.sudut - dx * 0.006));
    aturKamera();
  });
  renderer.domElement.addEventListener("pointerup", (e) => {
    const bergerak = tarik?.gerak;
    tarik = null;
    if (bergerak) return;
    const r = renderer.domElement.getBoundingClientRect();
    titikKlik.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(titikKlik, cam);
    const kena = raycaster.intersectObjects(scene.children, true).find((h) => h.object.userData.agen);
    if (kena) onPilih?.(kena.object.userData.agen);
  });

  // Gerak.
  const jam = new T.Clock();
  const v3 = new T.Vector3();
  function langkah(dt, t) {
    for (const [kode, s] of Object.entries(agen)) {
      const { grup, kakiKiri, kakiKanan, lenganKiri, lenganKanan, kepala } = s;
      const pos = POSISI[kode];
      const f = t + s.fase;
      if (s.antena) s.antena.material.emissiveIntensity = 0.4 + 0.4 * Math.sin(f * 4);

      // Jalan ke pojok kopi saat santai.
      if (!diam && s.status === "santai" && !s.jalan) {
        s.tungguKopi -= dt;
        if (s.tungguKopi <= 0) s.jalan = { titik: rute(kode, true), i: 0, pulang: false };
      }
      if (s.jalan) {
        const [tx, tz] = s.jalan.titik[s.jalan.i];
        const dx = tx - grup.position.x, dz = tz - grup.position.z, d = Math.hypot(dx, dz);
        if (s.jalan.minum > 0) {
          s.jalan.minum -= dt;
          lenganKanan.rotation.x = -1.6;
          if (s.jalan.minum <= 0) s.jalan = { titik: rute(kode, false), i: 0, pulang: true };
          continue;
        }
        if (d < 0.08) {
          s.jalan.i++;
          if (s.jalan.i >= s.jalan.titik.length) {
            if (s.jalan.pulang) {
              s.jalan = null;
              s.tungguKopi = 25 + Math.random() * 35;
              grup.position.set(pos.x, 0, pos.z);
            } else {
              s.jalan.i = s.jalan.titik.length - 1;
              s.jalan.minum = 3;
              grup.rotation.y = Math.PI / 2;
            }
          }
          continue;
        }
        const kec = Math.min(d, 2.4 * dt);
        grup.position.x += (dx / d) * kec;
        grup.position.z += (dz / d) * kec;
        grup.rotation.y = Math.atan2(dx, dz);
        grup.position.y = Math.abs(Math.sin(f * 9)) * 0.06;
        const ayun = Math.sin(f * 9) * 0.6;
        kakiKiri.rotation.x = ayun; kakiKanan.rotation.x = -ayun;
        lenganKiri.rotation.x = -ayun; lenganKanan.rotation.x = ayun;
        kepala.rotation.y = 0;
        continue;
      }

      // Di meja.
      grup.position.set(pos.x, 0, pos.z);
      if (s.status === "menunggu_rona") {
        grup.position.x = pos.x - 1.8;
        grup.rotation.y = 0.5;
        kakiKiri.rotation.x = kakiKanan.rotation.x = 0;
        lenganKiri.rotation.x = 0;
        lenganKanan.rotation.x = Math.PI;
        lenganKanan.rotation.z = diam ? 0.3 : 0.3 + Math.sin(f * 6) * 0.35;
        grup.position.y = diam ? 0 : Math.abs(Math.sin(f * 3)) * 0.12;
        kepala.rotation.y = 0;
        continue;
      }
      lenganKanan.rotation.z = 0;
      grup.rotation.y = 0;
      kakiKiri.rotation.x = kakiKanan.rotation.x = -Math.PI / 2;
      grup.position.y = 0;
      if (s.status === "bekerja") {
        const ketik = diam ? 0 : Math.sin(f * 18) * 0.12;
        lenganKiri.rotation.x = -1.25 + ketik;
        lenganKanan.rotation.x = -1.25 - ketik;
        kepala.rotation.y = diam ? 0 : Math.sin(f * 0.7) * 0.08;
        kepala.rotation.x = 0.12;
      } else {
        lenganKiri.rotation.x = -0.3;
        lenganKanan.rotation.x = s.status === "antre" ? -1.1 : -0.3;
        kepala.rotation.x = 0;
        kepala.rotation.y = diam ? 0 : Math.sin(f * 0.5) * 0.5;
        grup.position.y = diam ? 0 : Math.sin(f * 1.6) * 0.02;
      }
    }
  }

  function letakLabel() {
    const w = wadah.clientWidth, h = wadah.clientHeight;
    for (const s of Object.values(agen)) {
      v3.set(s.grup.position.x, 2.9, s.grup.position.z).project(cam);
      s.label.style.transform = `translate(-50%, -100%) translate(${((v3.x + 1) / 2) * w}px, ${((1 - v3.y) / 2) * h}px)`;
    }
  }

  let berjalan = true;
  function putar() {
    if (!berjalan) return;
    requestAnimationFrame(putar);
    if (document.hidden || !wadah.offsetParent) return;
    const dt = Math.min(jam.getDelta(), 0.05);
    langkah(dt, jam.elapsedTime);
    renderer.render(scene, cam);
    letakLabel();
  }

  const pengamat = new ResizeObserver(aturKamera);
  pengamat.observe(wadah);
  aturKamera();
  tulisPapan(0, "Rp0");
  putar();

  return {
    perbarui,
    papan: tulisPapan,
    hentikan() {
      berjalan = false;
      pengamat.disconnect();
      renderer.dispose();
    },
  };
}
