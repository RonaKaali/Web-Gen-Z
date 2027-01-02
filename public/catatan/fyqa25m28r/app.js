/* Catatan pengeluaran keluarga. Tanpa login: kunci buku ada di alamatnya, datanya di supabase/catatan-keluarga.sql */
import{SUPABASE_URL,SUPABASE_KEY}from'/agentai/config.js';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],HR=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const dua=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${dua(d.getMonth()+1)}-${dua(d.getDate())}`,kini=()=>iso(new Date());
const geser=(b,n)=>{const [y,m]=b.split('-').map(Number);return iso(new Date(y,m-1+n,1)).slice(0,7)};
const hariBulan=b=>{const [y,m]=b.split('-').map(Number);return new Date(y,m,0).getDate()};
const nama=b=>BL[+b.slice(5)-1],namaThn=b=>nama(b)+' '+b.slice(0,4);
const titik=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),rp=n=>'Rp'+titik(Math.round(n));
const koma=(n,d)=>n.toFixed(d).replace('.',',').replace(/,0+$/,'');
const pendek=n=>n>=999500?koma(n/1e6,n>=1e8?0:1)+' jt':n>=1000?Math.round(n/1000)+' rb':String(n);
const jml=a=>a.reduce((s,x)=>s+x.n,0);
/* kategori: urutan dan warnanya tetap */
const DASAR=[['sosial','Sosial','#257de0','M12 20C2 13 4 5 9 5c2 0 3 2 3 3c0-1 1-3 3-3c5 0 7 8-3 15z'],['sekolah','Bayar sekolah','#f47230','M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6'],['belanja','Belanja','#00b894','M5 8h14l-1.5 12h-11zM9 8a3 3 0 0 1 6 0'],['salon','Salon','#f2a600','M6 6a2 2 0 1 0 .1 0M6 18a2 2 0 1 0 .1 0M8 8l12 9M8 16l12-9'],['makan','Makan','#ee7fac','M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 1-4 5-4 9h4'],['jajan','Jajan','#2fa544','M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 5h-2M9 3v3M13 3v3'],['arisan','Arisan','#8a70ee','M9 11a3 3 0 1 0-.1 0M3 20c0-8 12-8 12 0M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6'],['bensin','Bensin','#ec4647','M5 20V5h9v15M3 20h13M8 9h3M14 11h2v6a1.5 1.5 0 0 0 3 0V9l-3-3'],['lain','Lain-lain','#9aa4c9','M5 12h.1M12 12h.1M19 12h.1']].map(([id,nm,w,g])=>({id,nm,w,g}));
const UMUM='M4 12V4h8l8 8-8 8zM8 8h.1';
const KUNCI=(location.pathname.match(/\/([0-9a-f]{32})\//)||[])[1]||'',LACI='catatan-'+KUNCI.slice(0,8);
/* D.isi: semua catatan menurut id. D.antre: catatan yang belum sampai ke server. Catatan yang dihapus dikirim dengan x:true */
let D={nama:'Pengeluaran Keluarga',isi:{},kat:[],antre:{},antreKat:[],sejak:null,data:[]},simpanBisa=true,siap=false;
try{const s=JSON.parse(localStorage.getItem(LACI));if(s&&s.isi){D={...D,...s};siap=!!s.sejak}}catch{}
const susun=()=>{D.data=Object.values({...D.isi,...D.antre}).filter(x=>!x.x)};susun();
const simpan=()=>{susun();try{const{data,...s}=D;localStorage.setItem(LACI,JSON.stringify(s));simpanBisa=true}catch{simpanBisa=false}};
const idBaru=()=>crypto.randomUUID();
/* satu kiriman pada satu waktu. Yang gagal tetap di antrean dan dicoba lagi */
let jalanKirim=null,lagi=false,masalah='';
async function sinkron(){if(!KUNCI)return gagalBuka('Tautannya belum lengkap. Buka lagi tautan yang dikirim Webgenz.');if(jalanKirim){lagi=true;return jalanKirim}
 jalanKirim=(async()=>{do{lagi=false;const isi=Object.values(D.antre).slice(0,200),kt=D.antreKat.slice(0,50),batas=new AbortController(),jam=setTimeout(()=>batas.abort(),15000);status();
  try{const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/catatan_sinkron',{method:'POST',signal:batas.signal,headers:{apikey:SUPABASE_KEY,'content-type':'application/json'},body:JSON.stringify({p_kunci:KUNCI,p_isi:isi.map(({id,g,k,n,c,x})=>({id,g,k,n,c,x:!!x})),p_kat:kt,p_sejak:D.sejak})});
   if(!r.ok)throw Error(r.status);const h=await r.json();if(h.salah)return gagalBuka('Tautan ini tidak dikenali. Buka lagi tautan yang dikirim Webgenz.');
   for(const x of h.isi)x.x?delete D.isi[x.id]:D.isi[x.id]=x;
   for(const x of isi)if(D.antre[x.id]===x)delete D.antre[x.id];
   D.antreKat=D.antreKat.filter(k=>!kt.includes(k));D.kat=h.kat.concat(D.antreKat.filter(k=>!h.kat.some(z=>z.id===k.id)));D.nama=h.nama;D.sejak=h.sejak;siap=true;masalah='';simpan();if(Object.keys(D.antre).length||D.antreKat.length)lagi=true;tampilkan()
  }catch(e){masalah=/^\d+$/.test(e.message)?'server':'sinyal';lagi=false}finally{clearTimeout(jam)}}while(lagi)})();
 try{await jalanKirim}finally{jalanKirim=null;status()}}
let tutup=false;function gagalBuka(t){tutup=true;$('app').hidden=true;$('catat').hidden=true;$('tutupan').hidden=false;$('sebab').textContent=t;$('ulang').hidden=true}
function status(){if(tutup)return;const n=Object.keys(D.antre).length+D.antreKat.length;if(!siap){$('sebab').textContent=masalah?'Belum tersambung. Cek internetnya, lalu coba lagi.':'Sebentar, catatannya sedang dibuka.';$('ulang').hidden=!masalah;return}
 const t=masalah?(n?`${n} catatan belum terkirim. Aman di HP ini, dikirim lagi otomatis.`:'Belum tersambung. Yang terlihat catatan terakhir.'):'';$('status').textContent=t;$('status').hidden=!t}
function catatUbah(x){D.antre[x.id]=x;simpan();sinkron()}
const kats=()=>DASAR.concat(D.kat.map(k=>({...k,w:'#c3b8a4',g:UMUM}))),kat=id=>kats().find(k=>k.id===id)||{id,nm:'Lainnya',w:'#c3b8a4',g:UMUM};
const ikon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${k.g}"/></svg>`;
let bln=kini().slice(0,7),saring=null,penuh=false,ubah=null,pilih=null;
const ambil=b=>D.data.filter(x=>x.g.startsWith(b));
const perKat=a=>{const o={};for(const x of a)o[x.k]=(o[x.k]||0)+x.n;return o};
/* bulan berjalan dibandingkan sampai tanggal yang sama */
function pasangan(){const t=kini(),jalan=bln===t.slice(0,7),ini=ambil(bln),pv=geser(bln,-1);let lalu=ambil(pv);const h=+t.slice(8);if(jalan)lalu=lalu.filter(x=>+x.g.slice(8)<=h);return{ini,lalu,pv,jalan,h}}

function gambar(){
 const P=pasangan(),{ini,lalu,pv,jalan}=P,T=jml(ini),L=jml(lalu),awal=D.data.reduce((m,x)=>x.g<m?x.g:m,kini()).slice(0,7);
 $('nb').textContent=namaThn(bln);$('mundur').disabled=bln<=awal;$('maju').disabled=bln>=kini().slice(0,7);
 $('total').textContent=rp(T);
 const s=T-L,acu=jalan?`${nama(pv)} sampai tanggal yang sama`:nama(pv);
 $('banding').innerHTML=!T?'Belum ada catatan di bulan ini.':!L?'Belum ada bulan sebelumnya untuk dibandingkan.':!s?`Sama dengan ${acu}.`:`<b>${rp(Math.abs(s))} ${s<0?'lebih hemat':'lebih banyak'}</b> dibanding ${acu}.`;
 jalur(P);bagian(ini,T);tabel(P);enam();
 const kt=`<span><i></i>${nama(bln)}</span>${L?`<span><i class="l"></i>${nama(pv)}${jalan?' s.d. tgl '+P.h:''}</span>`:''}`;$('ketadu').innerHTML=kt.replace('class="l"','style="background:var(--lalu)"');$('ketjalan').innerHTML=`<span><i></i>${nama(bln)}</span>`+(ambil(pv).length?`<span><i class="l"></i>${nama(pv)}</span>`:'');
 $('jadu').textContent=L?`Naik turun dibanding ${nama(pv)}`:'Per kategori';
 const a=perKat(ini),b=perKat(lalu),ks=kats().filter(k=>a[k.id]||b[k.id]).sort((x,y)=>(a[y.id]||0)-(a[x.id]||0)),mx=Math.max(1,...Object.values(a),...Object.values(b));
 $('adu').innerHTML=ks.map(k=>{const p=a[k.id]||0,q=b[k.id]||0,d=p-q;return`<li><p><b>${esc(k.nm)}</b>${L?`<small class="${d>0?'naik':d<0?'turun':''}">${d?(d>0?'naik ':'turun ')+rp(Math.abs(d)):'sama'}</small>`:''}</p><div><i style="width:${p/mx*72}%"></i><span>${pendek(p)}</span></div>${L?`<div class="l"><i style="width:${q/mx*72}%"></i><span>${pendek(q)}</span></div>`:''}</li>`}).join('')||'<li class="kosong">Belum ada yang bisa dibandingkan.</li>';
 riwayat()}

/* tabel seperti spreadsheet: 2 bulan dengan selisih, atau 6 bulan dengan rata-rata */
let nTab=2,isiTabel='';
function tabel(P){document.querySelectorAll('#pilih button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===nTab));
 const dua2=nTab===2,bs=dua2?[P.pv,bln]:[-5,-4,-3,-2,-1,0].map(i=>geser(bln,i)).filter(b=>b===bln||b>=D.data.reduce((m,x)=>x.g<m?x.g:m,kini()).slice(0,7)),d=dua2?[perKat(P.lalu),perKat(P.ini)]:bs.map(b=>perKat(ambil(b))),pakai=new Set(D.data.map(x=>x.k)),ks=kats().filter(k=>DASAR.some(z=>z.id===k.id)||pakai.has(k.id)),f=n=>n?titik(Math.round(n)):'0',ada=d.map(o=>Object.keys(o).length>0),na=ada.filter(Boolean).length||1;
 const akhir=v=>{if(!dua2)return['',f(v.reduce((s,n)=>s+n,0)/na)];const s=v[1]-v[0];return[s>0?'naik':s<0?'turun':'',(s>0?'+':s<0?'-':'')+f(Math.abs(s))]};
 const kp=bs.map((b,i)=>nama(b).slice(0,3)+(dua2&&i===0&&P.jalan?` s.d. ${P.h}`:'')),rows=ks.map(k=>[k.nm,d.map(o=>o[k.id]||0)]),tot=['Total',d.map(o=>Object.values(o).reduce((s,n)=>s+n,0))];
 const baris=([n,v])=>{const[w,s]=akhir(v);return`<tr><td>${esc(n)}</td>${v.map((q,i)=>`<td${i===v.length-1?' class="ini"':''}>${f(q)}</td>`).join('')}<td class="${w}">${s}</td></tr>`};
 $('tabel').innerHTML=`<thead><tr><th>Kategori</th>${kp.map(s=>`<th>${s}</th>`).join('')}<th>${dua2?'Selisih':'Rata-rata'}</th></tr></thead><tbody>${rows.map(baris).join('')}</tbody><tfoot>${baris(tot)}</tfoot>`;const gs=$('tabel').parentNode;gs.scrollLeft=dua2?0:gs.scrollWidth;
 isiTabel=[['Kategori',...bs.map(namaThn),dua2?'Selisih':'Rata-rata'],...rows.concat([tot]).map(([n,v])=>[/^[=+\-@]/.test(n)?"'"+n:n,...v,dua2?v[1]-v[0]:Math.round(v.reduce((s,q)=>s+q,0)/na)])].map(r=>r.join('\t')).join('\n')}
$('pilih').onclick=e=>{const n=+e.target.dataset.n;if(n){nTab=n;tabel(pasangan())}};
$('salin').onclick=async()=>{const s=$('salin');try{await navigator.clipboard.writeText(isiTabel);s.textContent='Tersalin. Tinggal tempel di Excel atau Google Sheets'}catch{s.textContent='Belum bisa menyalin di browser ini'}setTimeout(()=>s.textContent='Salin ke Excel atau Google Sheets',3500)};

/* diagram bukit: pengeluaran menumpuk dari tanggal 1, keluarga berdiri di puncaknya */
let JL=null;
function jalur({ini,pv,jalan,h}){const v=$('jalan'),W=v.clientWidth,H=v.clientHeight;if(!W)return;const n=hariBulan(bln),akhir=jalan?h:n;
 const tumpuk=(a,m)=>{const r=Array(m+1).fill(0);for(const x of a)r[+x.g.slice(8)]+=x.n;for(let i=1;i<=m;i++)r[i]+=r[i-1];return r};
 const A=tumpuk(ini,n),B=tumpuk(ambil(pv),hariBulan(pv)),mx=Math.max(A[akhir],B[B.length-1],1e5);
 const u=[5e4,1e5,2e5,5e5,1e6,2e6,5e6,1e7,2e7,5e7,1e8,2e8,5e8,1e9].find(s=>mx/s<=4)||mx/3;
 const ki=54,ka=W-58,at=100,bw=H-30,X=d=>ki+(ka-ki)*d/31,Y=q=>bw-(bw-at)*q/mx,g=(r,m)=>r.slice(0,m+1).map((q,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(q).toFixed(1)}`).join('');
 let o='';for(let q=0;q<=mx;q+=u)o+=`<line x1="${ki}" x2="${W}" y1="${Y(q)}" y2="${Y(q)}" stroke="#20306b" stroke-opacity=".18"/><text x="${ki-8}" y="${Y(q)+4}" text-anchor="end">${q?pendek(q):0}</text>`;
 for(const d of[1,10,20,n])o+=`<text x="${X(d)}" y="${H-7}" text-anchor="middle">${d}</text>`;
 const jw=Math.min(104,W*.27),jh=jw*.97,x=Math.min(Math.max(X(akhir),ki+jw/2),W-jw/2),y=x>X(akhir)+4?bw:Y(A[akhir]);
 o=`<circle cx="${W*.3}" cy="46" r="23" fill="#ffd45c"/><path d="M${W*.44} 40a15 15 0 0 1 28-6a13 13 0 0 1 23 7a10 10 0 0 1-2 19h-46a10 10 0 0 1-3-20z" fill="#fff"/>`+o;
 o+=`<path d="${g(A,akhir)}L${X(akhir)} ${bw}L${ki} ${bw}Z" fill="#5fbd6e"/>`+(B[B.length-1]?`<path d="${g(B,B.length-1)}" fill="none" stroke="var(--biru)" stroke-width="2" stroke-dasharray="5 4"/>`:'')+`<path d="${g(A,akhir)}" fill="none" stroke="var(--koral)" stroke-width="4" stroke-linejoin="round"/><line id="silang" y1="${at-20}" y2="${bw}" stroke="var(--biru)" stroke-width="1.5" visibility="hidden"/><g id="kel" transform="translate(${x-jw/2} ${y-jh+3})"><image href="/catatan/fyqa25m28r/keluarga.webp" width="${jw}" height="${jw}"/></g>`;
 v.setAttribute('viewBox',`0 0 ${W} ${H}`);v.innerHTML=o;v.setAttribute('aria-label',`Pengeluaran ${namaThn(bln)} menumpuk sampai ${rp(A[akhir])} di tanggal ${akhir}`);JL={A,B,X,ki,ka,W,akhir,pv};$('tip').hidden=true}
function tunjuk(e){if(!JL)return;const q=e.clientX-$('jalan').getBoundingClientRect().left,d=Math.max(1,Math.min(JL.A.length-1,Math.round((q-JL.ki)/(JL.ka-JL.ki)*31))),l=$('silang');l.setAttribute('x1',JL.X(d));l.setAttribute('x2',JL.X(d));l.setAttribute('visibility','visible');
 const t=$('tip');t.innerHTML=`<b>Sampai tanggal ${d}</b>${d<=JL.akhir?nama(bln)+' '+rp(JL.A[d])+'<br>':''}${JL.B.at(-1)?nama(JL.pv)+' '+rp(JL.B[Math.min(d,JL.B.length-1)]):''}`;t.hidden=false;t.style.top='0';t.style.left=Math.max(0,Math.min(JL.W-t.offsetWidth,JL.X(d)-t.offsetWidth/2))+'px'}
const lepasTunjuk=()=>{$('tip').hidden=true;$('silang')?.setAttribute('visibility','hidden')};
$('jalan').addEventListener('pointermove',tunjuk);$('jalan').addEventListener('pointerdown',tunjuk);$('jalan').addEventListener('pointerleave',lepasTunjuk);

function bagian(ini,T){const a=perKat(ini),ks=kats().filter(k=>a[k.id]),urut=[...ks].sort((x,y)=>a[y.id]-a[x.id]),p=k=>a[k.id]/T*100;
 $('puncak').textContent=T?`Paling banyak keluar di ${urut[0].nm}, ${rp(a[urut[0].id])}.`:'Diagramnya muncul setelah ada catatan pertama.';
 const c=115,R=112,r=72,t=(u,q)=>[c+q*Math.sin(u*2*Math.PI),c-q*Math.cos(u*2*Math.PI)].map(z=>z.toFixed(2)).join(' ');let u=0;
 const f=saring&&a[saring]?kat(saring):null;
 $('donat').hidden=!T;$('donat').innerHTML=T?`<svg viewBox="0 0 230 230" aria-hidden="true">${ks.map(k=>{const s=u,e=u+Math.min(a[k.id]/T,.9999);u+=a[k.id]/T;const b=e-s>.5?1:0;return`<path data-k="${esc(k.id)}" d="M${t(s,R)}A${R} ${R} 0 ${b} 1 ${t(e,R)}L${t(e,r)}A${r} ${r} 0 ${b} 0 ${t(s,r)}Z" fill="${k.w}" stroke="#fff" stroke-width="3" opacity="${f&&f.id!==k.id?.3:1}"/>`}).join('')}</svg><div>${f?esc(f.nm):'Total'}<span class="angka">${pendek(f?a[f.id]:T)}</span>${f?Math.round(p(f))+'%':ini.length+' catatan'}</div>`:'';
 $('kat').innerHTML=urut.map(k=>`<button type="button" data-k="${esc(k.id)}" aria-pressed="${saring===k.id}"><i style="background:${k.w}"></i><span>${esc(k.nm)}</span><b>${rp(a[k.id])}</b><em>${p(k)<1?'<1':Math.round(p(k))}%</em></button>`).join('')}
const klikKat=e=>{const b=e.target.closest('[data-k]');if(b){saring=saring===b.dataset.k?null:b.dataset.k;penuh=false;gambar()}};$('donat').onclick=$('kat').onclick=klikKat;

function enam(){const k=kini().slice(0,7),e=geser(bln,5)<k?geser(bln,5):k,bs=[-5,-4,-3,-2,-1,0].map(i=>geser(e,i)),t=bs.map(b=>jml(ambil(b))),mx=Math.max(1,...t);
 $('enam').innerHTML=bs.map((b,i)=>`<button type="button" data-b="${b}" aria-pressed="${b===bln}" aria-label="${namaThn(b)}, ${rp(t[i])}"><span>${t[i]?pendek(t[i]):'0'}</span><i style="height:${t[i]/mx*74}%"></i><span>${nama(b).slice(0,3)}</span></button>`).join('')}
const keBulan=b=>{bln=b;saring=null;penuh=false;gambar()};
$('enam').onclick=e=>{const b=e.target.closest('[data-b]');if(b)keBulan(b.dataset.b)};$('mundur').onclick=()=>keBulan(geser(bln,-1));$('maju').onclick=()=>keBulan(geser(bln,1));

function riwayat(){const c=$('cari').value.trim().toLowerCase(),a=ambil(bln).filter(x=>(!saring||x.k===saring)&&(!c||(x.c+' '+kat(x.k).nm).toLowerCase().includes(c))).sort((x,y)=>y.g.localeCompare(x.g)||y.w-x.w),hr=[...new Set(a.map(x=>x.g))],tampil=penuh||c||saring?hr:hr.slice(0,5);
 $('lepas').hidden=!saring;$('lepas').textContent=saring?`Hanya ${kat(saring).nm}. Tampilkan semua`:'';
 $('riwayat').innerHTML=tampil.map(g=>{const q=a.filter(x=>x.g===g),d=new Date(g+'T00:00');return`<h3><span>${g===kini()?'Hari ini':HR[d.getDay()]}, ${d.getDate()} ${nama(g.slice(0,7))}</span><span>${rp(jml(q))}</span></h3>`+q.map(x=>{const k=kat(x.k);return`<button type="button" class="r" data-i="${x.id}"><span class="ik" style="background:${k.w}">${ikon(k)}</span><span>${esc(k.nm)}${x.c?`<small>${esc(x.c)}</small>`:''}</span><b>${rp(x.n)}</b></button>`}).join('')}).join('')||`<p class="kosong">${c||saring?'Tidak ada catatan yang cocok.':'Belum ada catatan. Ketuk Catat pengeluaran untuk mulai.'}</p>`;
 $('semua').hidden=tampil.length===hr.length;$('semua').textContent=`Lihat semua, ${hr.length-tampil.length} hari lagi`}
$('cari').oninput=riwayat;$('semua').onclick=()=>{penuh=true;riwayat()};$('lepas').onclick=()=>{saring=null;gambar()};
$('riwayat').onclick=e=>{const b=e.target.closest('[data-i]');if(b)buka(D.data.find(x=>x.id===b.dataset.i))};

/* lembar catat */
const angka=s=>+String(s).replace(/\D/g,'').slice(0,10)||0;
function pil(){$('pil').innerHTML=kats().map(k=>`<button type="button" data-k="${esc(k.id)}" style="--w:${k.w}" aria-pressed="${pilih===k.id}">${ikon(k)}${esc(k.nm)}</button>`).join('')+`<button type="button" id="plus" style="--w:#dfe4f6"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Kategori baru</button>`}
function buka(x,d){ubah=x?x.id:null;pilih=d?d.k:x?x.k:null;$('jl').textContent=x?'Ubah catatan':'Catat pengeluaran';$('nominal').value=d?d.n:x?titik(x.n):'';$('tgl').value=d?d.g:x?x.g:kini();$('tgl').max=kini();$('cat').value=d?d.c:x?x.c:'';$('hapus').hidden=!x;$('salah').hidden=true;$('kotakbaru').hidden=true;$('namabaru').value='';pil();if(!$('lembar').open)$('lembar').showModal()}
$('catat').onclick=()=>buka();$('batal').onclick=()=>$('lembar').close();$('lembar').onclick=e=>{if(e.target===$('lembar'))$('lembar').close()};
$('pil').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='plus'){$('kotakbaru').hidden=false;$('namabaru').focus();return}pilih=b.dataset.k;pil();$('salah').hidden=true;if(!$('nominal').value)$('nominal').focus()};
function tambahKat(){const nm=$('namabaru').value.trim();if(!nm)return $('namabaru').focus();let k=kats().find(k=>k.nm.toLowerCase()===nm.toLowerCase());if(!k){k={id:'k-'+idBaru().slice(0,18),nm};D.kat.push(k);D.antreKat.push(k);simpan();sinkron()}pilih=k.id;$('namabaru').value='';$('kotakbaru').hidden=true;pil();$('nominal').focus()}
$('tambah').onclick=tambahKat;$('namabaru').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();tambahKat()}};
$('nominal').oninput=e=>{const n=angka(e.target.value);e.target.value=n?titik(n):'';$('salah').hidden=true};
$('cepat').innerHTML=[10,20,50,100].map(n=>`<button type="button" data-n="${n}000">+${n} rb</button>`).join('');$('cepat').onclick=e=>{const n=e.target.dataset.n;if(n){$('nominal').value=titik(angka($('nominal').value)+ +n);$('salah').hidden=true}};
$('f').onsubmit=e=>{e.preventDefault();const n=angka($('nominal').value),g=$('tgl').value,s=!pilih?'Pilih dulu kategorinya.':!n?'Isi dulu nominalnya.':!g?'Pilih tanggalnya.':g>kini()?'Tanggalnya belum sampai.':'';$('salah').textContent=s;$('salah').hidden=!s;if(s)return;
 const lama=ubah?D.data.find(x=>x.id===ubah):null,baru={id:ubah||idBaru(),g,k:pilih,n,c:$('cat').value.trim(),w:lama?lama.w:Date.now()};selesai(baru,lama||{...baru,x:true},`${kat(baru.k).nm} ${rp(n)} ${ubah?'diubah':'tercatat'}`,g.slice(0,7))};
$('hapus').onclick=()=>{const lama=D.data.find(x=>x.id===ubah);if(lama)selesai({...lama,x:true},lama,'Catatan dihapus',bln)};
let jam;function selesai(baru,balik,t,b){$('lembar').close();catatUbah(baru);keBulan(b);kabar(simpanBisa?t:t+'. Jangan tutup halaman sebelum terkirim',()=>{catatUbah({...balik});gambar()})}
function kabar(t,balik){const k=$('kabar');k.firstElementChild.textContent=t;k.lastElementChild.onclick=()=>{balik();k.hidden=true};k.hidden=false;clearTimeout(jam);jam=setTimeout(()=>k.hidden=true,7000)}
/* buka halaman: tampilkan simpanan di HP dulu, lalu samakan dengan server */
let terakhir='';
function tampilkan(){const buka=$('app').hidden;$('tutupan').hidden=true;$('app').hidden=false;$('catat').hidden=false;$('judul').textContent=document.title=D.nama;const kini_=JSON.stringify([D.data,D.kat]);if(buka||kini_!==terakhir){terakhir=kini_;gambar();if($('lembar').open)pil()}status()}
$('ulang').onclick=()=>{masalah='';status();sinkron()};
if(siap&&KUNCI)tampilkan();sinkron();
addEventListener('online',sinkron);addEventListener('focus',sinkron);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sinkron()});
setInterval(()=>{if(!document.hidden)sinkron()},30000);
new ResizeObserver(()=>{if(!$('app').hidden)jalur(pasangan())}).observe($('jalan'));

/* ajakan memasang ikon di layar HP, hilang setelah dipasang atau ditutup */
const PSG='catatan-pasang',dipasang=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);let tawar=null,tolak=false;try{tolak=!!localStorage.getItem(PSG)}catch{}
const tutupPasang=()=>{$('pasang').hidden=true;try{localStorage.setItem(PSG,'1')}catch{}};
$('pasang').hidden=dipasang||tolak;$('cara').textContent=ios?'Di Safari, tekan tombol Bagikan (kotak dengan panah ke atas), lalu pilih Tambahkan ke Layar Utama.':'Di Chrome, tekan titik tiga di kanan atas, lalu pilih Tambahkan ke layar utama.';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();tawar=e;$('instal').hidden=false;$('cara').hidden=true});addEventListener('appinstalled',tutupPasang);
$('instal').onclick=async()=>{if(!tawar)return;tawar.prompt();await tawar.userChoice;tawar=null;$('instal').hidden=true;$('cara').hidden=false};$('nanti').onclick=tutupPasang;
