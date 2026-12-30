// Mesin undangan. Setiap tema di folder tema/ mendaftar lewat U.daftar(id, tema).
// Data pasangan: undangan.html?u=nama-berkas (membaca pasangan/nama-berkas.json) atau lewat pratinjau di website.
{
const $=i=>document.getElementById(i),PI=Math.PI;
const TEMA=['jukung','kereta','puncak','rasi','kebun','wayang','buku','koran','piksel','surat','lentera','piringan'];
const q=new URLSearchParams(location.search||location.hash.slice(1)),slug=/^[a-z0-9-]{1,60}$/.test(q.get('u')||'')?q.get('u'):'';let pilih='',paket=null;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ramp=(p,a,b)=>clamp((p-a)/(b-a)),halus=k=>k*k*(3-2*k);
const hx=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16));
const mix=(a,b,k)=>{a=hx(a);b=hx(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*clamp(k)).toString(16).padStart(2,'0')).join('')};
const acak=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const cv=$('gambar'),c=cv.getContext('2d');
const E={c,W:400,H:800,s:1,t:0,p:0,ke:0,nama:'',d:{},tenang:matchMedia('(prefers-reduced-motion:reduce)').matches,clamp,ramp,halus,mix,acak,PI,buka:false,
 bulat(x,y,r,f){c.beginPath();c.arc(x,y,Math.max(0,r),0,PI*2);c.fillStyle=f;c.fill()},
 lonjong(x,y,a,b,f,r=0){c.beginPath();c.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,PI*2);c.fillStyle=f;c.fill()},
 kotak(x,y,a,b,f,r=0){c.fillStyle=f;if(r){c.beginPath();c.roundRect(x,y,a,b,r);c.fill()}else c.fillRect(x,y,a,b)},
 poly(P,f){c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()},
 garis(P,f,l=4){c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=f;c.lineWidth=l;c.lineCap=c.lineJoin='round';c.stroke()},
 langit(a,b,y=800){const g=c.createLinearGradient(0,0,0,y);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,E.W,y)},
 cahaya(x,y,r,f,a=1){const g=c.createRadialGradient(x,y,0,x,y,r),h=hx(f);g.addColorStop(0,`rgba(${h},${a})`);g.addColorStop(1,`rgba(${h},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)},
 warnai(K,p){let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const A=K[i],B=K[i+1],k=ramp(p,A[0],B[0]);return A.slice(1).map((v,j)=>mix(v,B[j+1],k))},
 bendera(x,y,f='#e0453a',tinta='#fff',z=1){const n=E.nama||'Tamu',b=E.tenang?0:Math.sin(E.t*3)*4;c.save();c.translate(x,y);c.scale(z,z);c.font='400 21px '+E.huruf;const w=Math.max(80,c.measureText(n).width+34);E.poly([[0,0],[w,4+b],[w-13,20+b],[w,36+b],[0,38]],f);c.fillStyle=tinta;c.textAlign='left';c.textBaseline='middle';c.fillText(n,11,20+b*.5);c.restore()},
 // orang berdiri, telapak kaki di (x,y), tinggi sekitar 150
 orang(x,y,z,o={}){const{kulit='#c58a5f',baju='#2456c9',bawah='#2a2440',rambut='pendek',warna='#2a1a1c',gaun=false,hadap=1,jalan=null,lambai=0,bunga=false,wajah=true}=o;
  c.save();c.translate(x,y);c.scale(z*hadap,z);c.lineCap='round';c.lineJoin='round';const a=jalan==null?0:Math.sin(jalan)*13;
  if(rambut==='panjang'){c.beginPath();c.moveTo(-20,-132);c.quadraticCurveTo(-27,-98,-20,-82);c.lineTo(12,-82);c.lineTo(17,-132);c.fillStyle=warna;c.fill()}
  if(gaun){c.beginPath();c.moveTo(-15,-98);c.quadraticCurveTo(-18,-60,-36,0);c.quadraticCurveTo(0,8,36,0);c.quadraticCurveTo(18,-60,15,-98);c.closePath();c.fillStyle=baju;c.fill()}
  else{c.strokeStyle=bawah;c.lineWidth=15;c.beginPath();c.moveTo(-7,-52);c.lineTo(-8-a,-6);c.moveTo(7,-52);c.lineTo(8+a,-6);c.stroke();E.lonjong(-5-a,-2,11,5,'#1c1622');E.lonjong(12+a,-2,11,5,'#1c1622');
   c.beginPath();c.moveTo(-19,-46);c.lineTo(-20,-88);c.quadraticCurveTo(-18,-103,0,-103);c.quadraticCurveTo(18,-103,20,-88);c.lineTo(19,-46);c.closePath();c.fillStyle=baju;c.fill()}
  c.strokeStyle=mix(baju,'#000000',.1);c.lineWidth=11;c.beginPath();c.moveTo(-15,-92);c.quadraticCurveTo(-25,-74,-20+a*.7,-56);c.stroke();
  c.beginPath();c.moveTo(15,-92);if(lambai){c.quadraticCurveTo(32,-98,34+Math.sin(E.t*6)*4*lambai,-124)}else c.quadraticCurveTo(25,-74,20-a*.7,-56);c.stroke();
  E.bulat(-20+a*.7,-52,6,kulit);lambai?E.bulat(35+Math.sin(E.t*6)*4*lambai,-130,6.5,kulit):E.bulat(20-a*.7,-52,6,kulit);
  if(bunga){for(let i=0;i<5;i++)E.bulat(20+Math.cos(i*1.3)*8,-62+Math.sin(i*1.3)*7,6,['#fff','#ff8fa3','#ffd257'][i%3])}
  E.kotak(-5,-110,10,12,mix(kulit,'#6b2f1c',.2));E.bulat(0,-124,17.5,kulit);
  if(rambut==='pendek'){c.beginPath();c.arc(0,-127,18.5,PI*.96,PI*2.02);c.quadraticCurveTo(8,-136,-4,-135);c.quadraticCurveTo(-14,-134,-18,-122);c.fillStyle=warna;c.fill()}
  if(rambut==='panjang'){c.beginPath();c.arc(0,-126,19.5,PI*.92,PI*2.05);c.quadraticCurveTo(6,-138,-6,-134);c.quadraticCurveTo(-16,-130,-19,-118);c.fillStyle=warna;c.fill()}
  if(rambut==='peci'){c.beginPath();c.arc(0,-124,18.5,PI,0);c.fillStyle='#2a1a1c';c.fill();E.poly([[-18,-131],[-15,-149],[15,-149],[18,-131]],warna)}
  if(rambut==='hijab'){c.beginPath();c.moveTo(0,-147);c.bezierCurveTo(-34,-146,-23,-108,-25,-84);c.quadraticCurveTo(0,-68,25,-84);c.bezierCurveTo(23,-108,34,-146,0,-147);c.fillStyle=warna;c.fill();E.lonjong(2,-123,13,14.5,kulit)}
  if(wajah){E.bulat(-2,-123,1.9,'#3b1b1f');E.bulat(9,-123,1.9,'#3b1b1f');c.strokeStyle='#3b1b1f';c.lineWidth=1.8;c.beginPath();c.arc(3.5,-118,4.5,.3,PI-.3);c.stroke();c.globalAlpha*=.35;E.bulat(-6,-117,3,'#e0453a');E.bulat(12,-117,3,'#e0453a')}
  c.restore()},
 pengantin(x,y,z,o={}){E.orang(x-25*z,y,z,{kulit:'#c58a5f',baju:'#fff8ec',rambut:'hijab',warna:'#fff3dd',gaun:true,bunga:true,...o.a});E.orang(x+27*z,y,z,{kulit:'#a9693f',baju:'#fff8ec',bawah:'#4a3a52',rambut:'peci',warna:'#33264a',hadap:-1,...o.b})},
 maju(n){E.ke=clamp(E.ke+n)},
 percik(x,y,f,n=12){if(E.tenang)return;for(let i=0;i<n;i++){const a=acak(i+E.t)*PI*2,k=60+acak(i*3+E.t)*150;bintik.push({x,y,u:Math.cos(a)*k,v:Math.sin(a)*k-60,n:1,f:Array.isArray(f)?f[i%f.length]:f})}},
 bunyi(i=0,v=.12){if(!ac||!nyala)return;const T=E.T.nada||[392,440,523.25,587.33,659.25,784],f=T[((i%T.length)+T.length)%T.length],o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=E.T.alat||'triangle';o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+(E.T.gema||.9));o.connect(g).connect(ac.destination);o.start(n);o.stop(n+(E.T.gema||.9)+.05)}};
let bintik=[],ac=null,nyala=0,aktif=-2,tahan=false,T,lama=0,ketuk=0;
window.U={E,daftar(id,t){T=E.T=t;siap()}};
const hiasBunyi=()=>{E.bunyi(ketuk++)};

function isiData(d){const B=T.bawaan;if(d.kisah&&(d.a!==B.a||d.b!==B.b))d.kisah=d.kisah.map((k,i)=>k===B.kisah[i]?k.map(s=>s.split(B.a).join('\u0001').split(B.b).join(d.b).split('\u0001').join(d.a)):k);E.d=d;E.nama=(d.untuk??E.nama)||'';teks()}
const bab=()=>T.bab||[0,.2,.4,.6,.8,1];
function teks(){const d=E.d,n=E.nama;
 document.title='Undangan '+d.a+' dan '+d.b;
 $('tanda').textContent=d.tanda??'Contoh undangan. Nama dan acara fiktif.';
 $('naik').querySelector('input').hidden=!!d.untuk;$('buka').textContent=T.buka||'Buka';
 aktif=-2;
 $('sapa').textContent=(n?n+', d':'D')+'engan bahagia kami mengundangmu ke pernikahan';
 $('berdua').textContent=d.a+' & '+d.b;
 const kel=(e,nm,o)=>{e.replaceChildren();if(!o)return;const b=document.createElement('b');b.textContent=nm;e.append(b,o)};kel($('kelA'),d.a,d.ortuA);kel($('kelB'),d.b,d.ortuB);
 const t=new Date((d.tgl||'2027-06-12')+'T12:00');
 $('hari').textContent=t.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const s=Math.round((new Date(t).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5);$('lagi').textContent=s>0?s+' hari lagi':s===0?'Hari ini':'Terima kasih sudah menjadi bagian dari hari kami';
 $('jam').textContent=d.akad?'Akad '+d.akad:d.resepsi||'';$('jam2').textContent=d.akad&&d.resepsi?'Resepsi '+d.resepsi:'';
 $('gedung').textContent=d.tempat||'';$('alamat').textContent=d.alamat||'';
 $('peta').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([d.tempat,d.alamat].filter(Boolean).join(', '));
 const u=x=>x.toISOString().slice(0,10).replace(/-/g,''),b=new Date(t);b.setDate(b.getDate()+1);
 $('kalender').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Pernikahan '+d.a+' dan '+d.b)+'&dates='+u(t)+'/'+u(b)+'&location='+encodeURIComponent([d.tempat,d.alamat].filter(Boolean).join(', '));
 isiFoto(d.foto);isiKado(d.kado);
 const k=$('kaki');k.textContent=d.kaki??'Undangan ini dibuat oleh Undang Mengundang, bagian dari Webgenz.'}
// foto: nama berkas di folder pasangan/, kado: [{bank, nomor, nama}]
let gb=[];function isiFoto(f){if(gb.length){$('galeri').hidden=false;$('foto').replaceChildren(...gb.map((s,i)=>{const e=new Image();e.alt='Foto '+(i+1);e.src=s;return e}));return}f=Array.isArray(f)?f.filter(x=>/^[\w-]+(\/[\w-]+)?\.(jpg|jpeg|png|webp)$/.test(x)).slice(0,30):[];$('galeri').hidden=!f.length;$('foto').replaceChildren(...f.map((x,i)=>{const e=new Image();e.loading='lazy';e.alt='Foto '+(i+1);e.src='pasangan/'+x;return e}))}
function isiKado(L){L=Array.isArray(L)?L.slice(0,4):[];$('kado').hidden=!L.length;$('rek').replaceChildren(...L.map(k=>{const e=document.createElement('div');e.className='rek';const s=document.createElement('span'),b=document.createElement('b'),t=document.createElement('button');b.textContent=String(k.bank||'')+' '+String(k.nomor||'');s.append(b,'a.n. '+String(k.nama||''));t.type='button';t.textContent='Salin nomor';t.onclick=async()=>{try{await navigator.clipboard.writeText(String(k.nomor||''));t.textContent='Tersalin'}catch{const r=document.createRange();r.selectNodeContents(b);const q=getSelection();q.removeAllRanges();q.addRange(r)}};e.append(s,t);return e}))}
function babKini(){const B=bab();let n=0;B.forEach((b,i)=>{if(Math.abs(b-E.p)<Math.abs(B[n]-E.p))n=i});return n}
function tulis(i){if(i===aktif)return;const awal=aktif===-2;aktif=i;const B=bab(),d=E.d,f=()=>{if(aktif!==i)return;const k=$('kata');k.replaceChildren();const h=(t,x)=>{const e=document.createElement(t);e.textContent=x;k.append(e)};
  if(i===0){h('h1',d.a+' & '+d.b);h('p',T.ajakan||'mengundangmu ke hari bahagia mereka.');if(d.untuk){h('p','Untuk '+d.untuk);k.lastChild.style.fontWeight=700}}
  else if(i===B.length-1){h('h2',(T.akhir||'Kamu sampai')+(E.nama?', '+E.nama:''));h('p',T.penutup||'Pengantinnya sudah menunggu. Buka undangannya di bawah.')}
  else{const s=d.kisah[i-1]||['',''];h('h2',s[0]);h('p',s[1])}
  $('naik').hidden=i!==0;$('bawah').hidden=i===0;$('aksi').textContent=i===B.length-1?'Lihat undangan':T.aksi;$('cerita').classList.remove('ganti')};
 if(awal||E.tenang)f();else{$('cerita').classList.add('ganti');setTimeout(f,190)}}

function ukur(){const r=$('panggung').getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);E.s=cv.height/800;E.W=cv.width/E.s;E.kecil=E.W<620;gambar()}
function gambar(){if(!T)return;c.setTransform(E.s,0,0,E.s,0,0);c.globalAlpha=1;T.gambar(E);c.setTransform(E.s,0,0,E.s,0,0);for(const b of bintik){c.globalAlpha=clamp(b.n);E.bulat(b.x,b.y,4,b.f)}c.globalAlpha=1}
function putar(ms){const d=Math.min(.05,(ms-lama)/1000||0);lama=ms;
 if(scrollY<innerHeight&&!document.hidden){E.t+=E.tenang?0:d;if(tahan&&T.jenis==='tahan'&&E.buka)E.maju(d*(T.laju||.09));
  E.p+=(E.ke-E.p)*(E.tenang?1:1-Math.exp(-d*(T.luwes||5)));if(Math.abs(E.ke-E.p)<.0004)E.p=E.ke;
  T.langkahWaktu?.(E,d);for(const b of bintik){b.x+=b.u*d;b.y+=b.v*d;b.v+=380*d;b.n-=d*1.5}bintik=bintik.filter(b=>b.n>0);gambar();tulis(babKini())}
 requestAnimationFrame(putar)}
const keIsi=()=>$('isi').scrollIntoView({behavior:E.tenang?'auto':'smooth'});
function mulai(){E.buka=true;if(!E.d.untuk)E.nama=$('nama').value.trim();const n=E.nama;teks();$('nama').blur();E.nama=n;E.ke=Math.max(E.ke,bab()[1]);T.dibuka?.(E);hiasBunyi()}
$('naik').onsubmit=e=>{e.preventDefault();mulai()};
$('nama').oninput=e=>{E.nama=e.target.value.trim()};
const tamat=()=>E.ke>=.999;
const A=$('aksi');
A.onclick=()=>{if(tamat())return keIsi();if(T.jenis==='tahan'){if(!lamaTahan)E.maju(T.langkah||.05);return}T.aksiTombol?T.aksiTombol(E):E.maju(T.langkah||.05);hiasBunyi()};
let mulaiTahan=0,lamaTahan=false;
A.addEventListener('pointerdown',()=>{tahan=true;lamaTahan=false;mulaiTahan=performance.now()});
addEventListener('pointerup',()=>{if(tahan)lamaTahan=performance.now()-mulaiTahan>220;tahan=false;turun=null});addEventListener('pointercancel',()=>{tahan=false;turun=null});
A.oncontextmenu=e=>e.preventDefault();
let turun=null;const titik=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*E.W,(e.clientY-r.top)/r.height*800]};
cv.addEventListener('pointerdown',e=>{const[x,y]=titik(e);turun=[x,y];if(!E.buka)return;if(T.jenis==='tahan'){tahan=true;mulaiTahan=performance.now()}else if(T.tekan)T.tekan(E,x,y);else if(T.jenis==='ketuk'&&!tamat()){E.maju(T.langkah||.05);hiasBunyi()}});
cv.addEventListener('pointermove',e=>{const[x,y]=titik(e);if(T?.arah)T.arah(E,x,y);if(turun&&E.buka&&T.geser){T.geser(E,x,y,x-turun[0],y-turun[1]);turun=[x,y]}});
$('lewat').onclick=keIsi;$('ulang').onclick=()=>{E.ke=0;E.buka=false;T.ulang?.(E);scrollTo({top:0,behavior:E.tenang?'auto':'smooth'})};
document.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const j=b.dataset.j;document.querySelectorAll('[data-j]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const w=$('balasan');w.textContent=j==='ya'?(E.nama?E.nama+', s':'S')+'ampai jumpa di hari itu. ':'Tidak apa-apa, doamu sudah berarti. ';
 if(/^62\d{8,13}$/.test(E.d.wa||'')){const l=document.createElement('a');l.href='https://wa.me/'+E.d.wa+'?text='+encodeURIComponent((E.nama||'Saya')+(j==='ya'?' insyaallah hadir':' belum bisa hadir')+' di pernikahan '+E.d.a+' dan '+E.d.b+'.');l.target='_blank';l.rel='noopener';l.textContent='Kirim jawaban ke pengantin';w.append(document.createElement('br'),l)}});
$('suara').onclick=()=>{try{ac=ac||new AudioContext();ac.resume()}catch{return}nyala=nyala?0:1;$('suara').textContent=nyala?'Diamkan':'Musik';$('suara').setAttribute('aria-pressed',!!nyala)};
let ur=0;function lagu(){if(nyala&&!document.hidden&&T){const L=T.lagu||[0,2,3,4,3,2,1,2,0,2,4,5,4,3,2,3],n=L[ur%L.length];if(n!=null)E.bunyi(n,.07);ur++}setTimeout(lagu,T?.tempo||330)}lagu();
// pratinjau dari website: mengganti data tanpa memuat ulang
addEventListener('message',e=>{if(e.source!==parent||!e.data||typeof e.data.um!=='object'||!T)return;if(Array.isArray(e.data.foto)){gb.forEach(URL.revokeObjectURL);gb=e.data.foto.filter(x=>x instanceof Blob&&/^image\/(jpeg|png|webp)$/.test(x.type)).slice(0,12).map(x=>URL.createObjectURL(x))}const d=bersih(e.data.um);isiData({...T.bawaan,...d})});
const TEKS=['a','b','ortuA','ortuB','tgl','akad','resepsi','tempat','alamat','untuk','wa','tanda','kaki'];
function bersih(x){const o={};for(const k of TEKS)if(typeof x[k]==='string'&&(x[k]||k==='ortuA'||k==='ortuB'))o[k]=x[k].slice(0,160);for(const k of['foto','kado'])if(Array.isArray(x[k]))o[k]=x[k];if(Array.isArray(x.kisah)){const K=T.bawaan.kisah;o.kisah=K.map((v,i)=>Array.isArray(x.kisah[i])?[String(x.kisah[i][0]||v[0]).slice(0,60),String(x.kisah[i][1]||'').slice(0,200)]:v)}if(!/^\d{4}-\d\d-\d\d$/.test(o.tgl||''))delete o.tgl;return o}
async function siap(){const g=document.createElement('style');g.textContent=T.css;document.head.append(g);E.huruf=getComputedStyle(document.documentElement).getPropertyValue('--judul');
 document.documentElement.classList.toggle('geser',T.jenis==='geser');cv.setAttribute('aria-label',T.gambaran);
 let d={};if(paket){d=bersih(paket);d.tanda=d.tanda||' ';d.ortuA=d.ortuA||'';d.ortuB=d.ortuB||'';for(const k of['tempat','alamat','akad','resepsi'])d[k]=d[k]||''}
 if(!paket?.fotoPrivat)for(const k of TEKS)if(q.get(k)!=null&&!['tanda','kaki','wa'].includes(k)||k==='untuk'&&q.get(k))d={...d,...bersih({[k]:q.get(k)})};
 isiData({...T.bawaan,...d});T.siapkan?.(E);
 const p=parseFloat(q.get('p'));if(p>=0&&p<=1){E.p=E.ke=p;E.buka=p>0;T.atur?.(E,p)}
 new ResizeObserver(ukur).observe($('panggung'));document.fonts?.ready.then(ukur);ukur();tulis(babKini());requestAnimationFrame(putar);if(parent!==window)parent.postMessage({umSiap:pilih},'*')}
const f=document.createElement('link');f.rel='stylesheet';
async function muat(){
 if(q.get('u')){try{const r=await fetch('pasangan/'+slug+'.json');if(!slug||!r.ok)throw 0;paket=await r.json();if(paket.privat){paket=await Kunci.data(slug,paket).catch(e=>{throw{kunci:e,tema:paket.tema}});gb=paket.fotoPrivat}if(paket.aktif&&new Date(paket.aktif+'T23:59')<new Date())throw 'habis'}catch(e){if(e?.kunci)return Kunci.layar(e.kunci,e.tema);document.body.textContent=e==='habis'?'Masa aktif undangan ini sudah habis. Terima kasih atas doanya.':'Undangan ini tidak ditemukan. Periksa lagi tautannya, atau tanyakan kepada pengantinnya.';document.body.style.cssText='padding:40px 24px;font:18px/1.5 system-ui;text-align:center';return}}
 pilih=[q.get('tema'),paket?.tema,'jukung'].find(t=>TEMA.includes(t));const s=document.createElement('script');s.src='tema/'+pilih+'.js';document.body.append(s)}
muat();
window.U.font=x=>{f.href='https://fonts.googleapis.com/css2?'+x+'&display=swap';document.head.append(f)};
}
