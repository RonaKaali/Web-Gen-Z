// Tema 11: lentera di bawah lengkung, tanpa gambar orang
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,halus}=E,N=10,M='#e9c98a';
U.font('family=El+Messiri:wght@500;600;700&family=Almarai:wght@400;700');
let nyala=[],lama=0;
const tempat=i=>{const W=E.W,z=Math.min(1,W/420),kolom=[-.38,.38,-.2,.2,0,-.42,.42,-.23,.23,0][i],y=[362,362,420,420,398,484,484,528,528,500][i];return[W/2+kolom*Math.min(W,560),y,(i<5?.86:1)*z]};
const jumlah=()=>Math.round(E.ke*N);
const lengkung=(x,y,w,h)=>{c.moveTo(x-w,y);c.lineTo(x-w,y-h*.52);c.bezierCurveTo(x-w,y-h*.78,x-w*.42,y-h*.84,x,y-h);c.bezierCurveTo(x+w*.42,y-h*.84,x+w,y-h*.78,x+w,y-h*.52);c.lineTo(x+w,y)};
const bintang8=(x,y,r,f,l)=>{for(const a of[0,PI/4]){c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=f;c.lineWidth=l;c.strokeRect(-r,-r,r*2,r*2);c.restore()}};
function lentera(x,y,z,k,i){c.save();const g=E.tenang?0:Math.sin(E.t*.9+i)*.035;c.translate(x,0);c.rotate(g);{const k=c.createLinearGradient(0,205,0,300);k.addColorStop(0,'rgba(233,201,138,0)');k.addColorStop(1,'rgba(233,201,138,.6)');garis([[0,205],[0,y-46*z]],k,1.5)}c.translate(0,y);c.scale(z,z);if(k)E.cahaya(0,6,120*k,'#ffcf7a',.6*k);
 bulat(0,-48,4.5,M);poly([[-13,-30],[0,-46],[13,-30]],M);kotak(-19,-31,38,6,M,3);const f=k?mix('#24544d','#ffe3a0',k):'#24544d';poly([[-17,-25],[17,-25],[24,2],[14,30],[-14,30],[-24,2]],f);c.strokeStyle=M;c.lineWidth=2.2;c.beginPath();c.moveTo(-17,-25);c.lineTo(-24,2);c.lineTo(-14,30);c.lineTo(14,30);c.lineTo(24,2);c.lineTo(17,-25);c.moveTo(-6,-25);c.lineTo(-9,2);c.lineTo(-5,30);c.moveTo(6,-25);c.lineTo(9,2);c.lineTo(5,30);c.moveTo(-24,2);c.lineTo(24,2);c.stroke();
 if(k){lonjong(0,8,4*k,(9+Math.sin(E.t*11+i)*1.4)*k,'#fff8e2')}kotak(-16,30,32,6,M,3);poly([[-8,36],[0,48],[8,36]],M);garis([[0,48],[0,60]],M,2);c.restore()}
U.daftar('lentera',{nama:'Sepuluh Lentera',aksi:'Nyalakan',jenis:'ketuk',langkah:1/N,luwes:4,buka:'Masuk',ajakan:'dengan memohon rahmat dan ridha Allah.',akhir:'Semua lentera menyala',penutup:'Semoga doamu ikut menerangi langkah kami. Undangannya ada di bawah lengkung ini.',
 gambaran:'Lengkungan bermotif geometris dengan sepuluh lentera yang dinyalakan satu per satu',nada:[293.66,311.13,369.99,392,440,587.33],alat:'sine',gema:1.7,tempo:460,
 bawaan:{a:'Aisyah',b:'Hafidz',ortuA:'Putri Bapak Abdullah dan Ibu Khadijah',ortuB:'Putra Bapak Mahmud dan Ibu Fatimah',tgl:'2027-04-10',akad:'08.00 WITA',resepsi:'10.00 sampai 13.00',tempat:'Aula Masjid Al Hikmah',alamat:'Martapura, Kalimantan Selatan',
  kisah:[['Bismillah','Kami dikenalkan oleh seorang guru, setelah kajian subuh yang diguyur hujan.'],['Taaruf','Tiga pertemuan, didampingi keluarga. Pertanyaan pertama Aisyah: suka baca apa?'],['Istikharah','Kami meminta waktu empat puluh hari, dan jawabannya datang dengan tenang.'],['Khitbah','Dua keluarga duduk di satu ruang tamu. Doanya panjang, air matanya juga.']]},
 css:`:root{--judul:"El Messiri",Georgia,serif;--isi:Almarai,sans-serif;--bg:#0c3b38;--ink:#fbefd6;--k1:#fbefd6;--k1i:#0c3b38;--k2:#e9c98a;--k2i:#0c3b38;--k3:#15605a;--k3i:#fbefd6;--aks:#e9c98a;--aksi:#0c3b38;--kata:#fbefd6;--r:10px}#berdua{color:#e9c98a}#kapan{border-radius:120px 120px 10px 10px/80px 80px 10px 10px}#kapan div{padding-top:40px;text-align:center}#kapan div+div{padding-top:28px}@media(min-width:481px){#kapan div+div{padding-top:40px}}#tempat{text-align:center}.tautan{justify-content:center}#isi{background:repeating-conic-gradient(from 45deg at 50% 50%,#ffffff07 0 25%,#0000 0 50%) 0 0/44px 44px,#0c3b38}`,
 atur(E,p){for(let i=0;i<N;i++)nyala[i]=i<Math.round(p*N)},ulang(){nyala=[]},
 tekan(E,x,y){for(let i=0;i<N;i++){const[a,b]=tempat(i);if(!nyala[i]&&Math.hypot(a-x,b-y)<44){nyala[i]=true;E.ke=clamp(Math.max(E.ke,nyala.filter(Boolean).length/N));E.bunyi(i,.15);E.percik(a,b,['#ffe3a0','#fff8e2'],8);return}}},
 aksiTombol(E){const i=[...Array(N).keys()].find(i=>!nyala[i]);if(i!=null)nyala[i]=true;E.ke=clamp(Math.max(E.ke,nyala.filter(Boolean).length/N))},
 dibuka(E){for(let i=0;i<2;i++)nyala[i]=true},
 gambar(){const p=E.p,W=E.W,t=E.t,T=mix('#092c2b','#14655c',p*.8);kotak(0,0,W,800,T);const cx=W/2,Y=640;
  // dinding bermotif
  c.globalAlpha=.16+.16*p;const q=56;for(let y=0;y<13;y++)for(let x=-1;x<W/q+1;x++)bintang8((cx%q)+x*q,y*q+16,q*.29,M,1.1);c.globalAlpha=1;
  // lengkung berlapis, langit di dalamnya
  const w=Math.min(W*.47,300),H=438;for(let k=0;k<3;k++){c.beginPath();lengkung(cx,Y,w-k*15,H-k*17);c.closePath();c.fillStyle=[M,'#0f4b46','#e9c98a'][k];c.fill()}
  c.save();c.beginPath();lengkung(cx,Y,w-36,H-42);c.closePath();const g=c.createLinearGradient(0,200,0,Y);g.addColorStop(0,mix('#0a2436','#15405a',p));g.addColorStop(1,mix('#174a55','#f0a86a',p*.85));c.fillStyle=g;c.fill();c.clip();
  for(let i=0;i<46;i++){c.globalAlpha=.4+.6*Math.abs(Math.sin(t*.8+i));bulat(cx-w+acak(i)*w*2,230+acak(i+9)*200,1.3,'#fff3d0')}c.globalAlpha=1;
  c.save();c.translate(cx,292);bulat(0,0,26,'#fff0c4');bulat(11,-6,24,mix('#0d2a3b','#1b465f',p));c.restore();
  // siluet masjid
  const S=mix('#0a2e33','#1f4a4c',p*.5),z=Math.min(1,w/200);c.fillStyle=S;c.save();c.translate(cx,Y-16);c.scale(z,z);kotak(-120,-74,240,90,S);c.beginPath();c.moveTo(-56,-74);c.bezierCurveTo(-78,-124,-26,-142,0,-172);c.bezierCurveTo(26,-142,78,-124,56,-74);c.fill();for(const s of[-1,1]){kotak(s*138-9,-150,18,166,S);kotak(s*138-14,-118,28,7,S);c.beginPath();c.moveTo(s*138-10,-150);c.quadraticCurveTo(s*138-10,-168,s*138,-184);c.quadraticCurveTo(s*138+10,-168,s*138+10,-150);c.fill();c.beginPath();c.arc(s*88,-74,23,PI,0);c.fill()}garis([[0,-170],[0,-188]],S,3);for(let i=-2;i<3;i++){c.beginPath();lengkung(i*44,14,12,56);c.closePath();c.fillStyle=mix('#123f42','#ffd98a',p);c.fill()}c.restore();c.restore();
  // lantai memantul
  const L=c.createLinearGradient(0,Y,0,800);L.addColorStop(0,mix('#0f4b46','#c98d4e',p*.55));L.addColorStop(1,'#0c3b38');c.fillStyle=L;c.fillRect(0,Y,W,160);kotak(0,Y-4,W,6,M);for(let i=-9;i<10;i++)garis([[cx+i*34,Y+2],[cx+i*92,800]],'rgba(233,201,138,.16)',1.4);
  const V=c.createLinearGradient(0,0,0,270);V.addColorStop(0,T);V.addColorStop(.62,T+'f0');V.addColorStop(1,T+'00');c.fillStyle=V;c.fillRect(0,0,W,270);
  const n=nyala.filter(Boolean).length;for(let i=0;i<N;i++){const[x,y,s]=tempat(i);E['l'+i]=(E['l'+i]||0)+((nyala[i]?1:0)-(E['l'+i]||0))*(E.tenang||t<.1?1:.1);lentera(x,y,s,E['l'+i]>.02?E['l'+i]:0,i);if(!nyala[i]&&E.buka&&!E.tenang){const k=(t*.7+i*.13)%1;c.globalAlpha=(1-k)*.5;c.beginPath();c.arc(x,y,24*s+k*18,0,PI*2);c.strokeStyle=M;c.lineWidth=2;c.stroke();c.globalAlpha=1}}
  c.fillStyle='#fbefd6';c.font='500 17px "El Messiri",Georgia,serif';c.textAlign='center';c.textBaseline='middle';if(E.buka)c.fillText(n+' dari 10 lentera'+(E.nama?', dinyalakan '+E.nama:''),cx,Y+24)}});
}
