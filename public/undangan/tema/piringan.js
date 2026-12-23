// Tema 12: memutar piringan hitam dengan jari
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,orang,halus}=E;
U.font('family=Shrikhand&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,800');
const GA=['#7a2418','#d8472b','#f08a2c','#f7bf45','#fff0cf'],LB=['#f7bf45','#f08a2c','#4f9d94','#d8472b','#e58fa0','#f7bf45'];let sudut=0,laju=0,simpan=0;
const pusat=()=>[E.W/2,494,Math.min(E.W*.43,186)];
const not=(x,y,z,f)=>{lonjong(x,y,8*z,6*z,f,-.4);kotak(x+5.6*z,y-34*z,3*z,34*z,f);c.beginPath();c.moveTo(x+6*z,y-34*z);c.quadraticCurveTo(x+22*z,y-28*z,x+18*z,y-12*z);c.quadraticCurveTo(x+16*z,y-22*z,x+6*z,y-23*z);c.fillStyle=f;c.fill()};
U.daftar('piringan',{nama:'Lagu Kita',aksi:'Putar',jenis:'geser',langkah:.05,luwes:4,buka:'Pasang piringan',ajakan:'memutar lagu yang mempertemukan mereka.',akhir:'Lagu terakhir',penutup:'Yang ini kami nyanyikan langsung di depanmu. Undangannya ada di balik sampul.',
 gambaran:'Piringan hitam di atas pemutar bergaris tujuh puluhan, diputar dengan jari',nada:[220,261.63,293.66,329.63,392,440],alat:'triangle',tempo:290,lagu:[0,null,2,3,null,4,3,2,1,null,3,4,null,5,4,2],
 bawaan:{a:'Rara',b:'Dion',ortuA:'Putri Bapak Iwan dan Ibu Merry',ortuB:'Putra Bapak Robby dan Ibu Linda',tgl:'2027-02-13',akad:'16.00 WIB',resepsi:'18.30 sampai 21.30',tempat:'Studio Lantai Dua',alamat:'Jakarta Selatan',
  kisah:[['Sisi A, lagu 1','Dion salah masuk studio. Rara sedang rekaman, dan suaranya ikut terekam.'],['Lagu 2: duet','Suara Dion sumbang. Rara bilang justru itu yang membuatnya ingat.'],['Sisi B, jeda panjang','Band bubar, uang habis. Kami menjual gitar, lalu membelinya lagi.'],['Lagu 4: satu nada','Dion menulis lirik satu baris. Baris itu sebuah pertanyaan.']]},
 css:`:root{--judul:Shrikhand,Georgia,serif;--isi:"DM Sans",sans-serif;--bg:#7a2418;--ink:#fff0cf;--k1:#f7bf45;--k1i:#4a130c;--k2:#f08a2c;--k2i:#4a130c;--k3:#4f9d94;--k3i:#0f2f2c;--aks:#d8472b;--aksi:#fff;--kata:#5a180f;--bwh:#fff0cf;--r:40px}#berdua{color:#f7bf45}#isi{background:linear-gradient(90deg,#0000 calc(100% - 60px),#d8472b 0 calc(100% - 45px),#f08a2c 0 calc(100% - 30px),#f7bf45 0 calc(100% - 15px),#fff0cf 0) #7a2418}@media(max-width:900px){#isi{background:linear-gradient(#d8472b 0 8px,#f08a2c 0 16px,#f7bf45 0 24px,#fff0cf 0 32px,#7a2418 0)}}#aksi{background:#fff0cf;color:#5a180f}#kapan b,#tempat b{font-size:clamp(22px,5vw,33px)}`,
 siapkan(){sudut=0},
 geser(E,x,y,dx,dy){const[a,b]=pusat(),u=x-a,v=y-b,r=Math.hypot(u,v)||1,q=(u*dy-v*dx)/(r*Math.max(r,50));sudut+=q;laju=q*30;const m=Math.abs(q);E.maju(m/(PI*2*5));simpan+=m;if(simpan>.7){simpan=0;E.bunyi(Math.round(E.ke*22)%6,.15)}},
 aksiTombol(E){laju=7;E.maju(.05)},
 langkahWaktu(E,d){const otomatis=E.buka?1.1:.25;laju+=(otomatis-laju)*Math.min(1,d*1.6);sudut+=laju*d},
 gambar(){const p=E.p,W=E.W,t=E.t,[x,y,R]=pusat();kotak(0,0,W,800,'#fff0cf');
  // garis lengkung tujuh puluhan
  c.lineCap='butt';for(let i=0;i<4;i++){c.strokeStyle=['#d8472b','#f08a2c','#f7bf45','#4f9d94'][i];c.lineWidth=26;const o=i*26;c.beginPath();c.moveTo(-40,300+o);c.lineTo(W*.18,300+o);c.bezierCurveTo(W*.5,300+o,W*.42,640+o*.6,W*.78,640+o*.6);c.lineTo(W+40,640+o*.6);c.stroke()}
  // badan pemutar
  c.shadowColor='rgba(70,20,10,.35)';c.shadowBlur=24*E.s;c.shadowOffsetY=10*E.s;const bw=Math.min(W-18,W>620?560:460);kotak(x-bw/2,y-R-16,bw,R*2+36,'#7a2418',26);c.shadowColor='transparent';kotak(x-bw/2+8,y-R-8,bw-16,R*2+20,'#93301f',20);
  const px=W>620?x-46:x-8,r=R*.95;bulat(px,y,r+6,'#4a130c');
  c.save();c.translate(px,y);c.rotate(sudut);bulat(0,0,r,'#1c1416');for(let i=0;i<15;i++){c.beginPath();c.arc(0,0,r*(.44+i*.036),0,PI*2);c.strokeStyle=i%4?'rgba(255,240,207,.09)':'rgba(255,240,207,.2)';c.lineWidth=1.3;c.stroke()}
  for(const a of[.5,.5+PI]){c.save();c.rotate(a);const g=c.createLinearGradient(0,-r*.3,0,r*.3);g.addColorStop(0,'rgba(255,240,207,0)');g.addColorStop(.5,'rgba(255,240,207,.17)');g.addColorStop(1,'rgba(255,240,207,0)');c.beginPath();c.moveTo(0,0);c.arc(0,0,r*.97,-.3,.3);c.fillStyle=g;c.fill();c.restore()}
  const L=E.warnai([[0,LB[0]],[.2,LB[1]],[.4,LB[2]],[.6,LB[3]],[.8,LB[4]],[1,LB[5]]],p)[0];bulat(0,0,r*.4,L);bulat(0,0,r*.375,mix(L,'#fff0cf',.22));c.fillStyle='#4a130c';c.textAlign='center';c.textBaseline='middle';const f=(s,z,yy)=>{c.font=`400 ${z}px Shrikhand,Georgia,serif`;const m=c.measureText(s).width,k=Math.min(1,r*.66/m);c.save();c.translate(0,yy);c.scale(k,k);c.fillText(s,0,0);c.restore()};f(E.d.a||'',r*.13,-r*.2);f(E.d.b||'',r*.13,r*.21);bulat(0,0,r*.05,'#fff0cf');bulat(0,0,r*.022,'#4a130c');c.restore();
  // lengan jarum
  const ax=x+bw/2-(W>620?56:34),ay=y-R+18,ang=(W>620?.42:.2)+.24*p+(E.buka?0:-.34)+Math.sin(t*3)*.004;bulat(ax,ay,21,'#4a130c');bulat(ax,ay,14,'#f7bf45');c.save();c.translate(ax,ay);c.rotate(ang);garis([[0,0],[0,r*1.06],[-9,r*1.2]],'#fff0cf',7);kotak(-19,r*1.16,18,28,'#f08a2c',4);kotak(-6,-34,12,24,'#fff0cf',4);c.restore();
  if(W>620){for(let i=0;i<3;i++){const kx=x+bw/2-56,ky=y+40+i*46;bulat(kx,ky,16,'#f7bf45');garis([[kx,ky],[kx+Math.cos(p*4+i)*12,ky+Math.sin(p*4+i)*12]],'#4a130c',4)}}
  const s=Math.abs(laju)>1.5||E.ke-p>.002?1:.35;for(let i=0;i<7;i++){const u=(t*.16+i/7)%1;c.globalAlpha=Math.sin(u*PI)*s*(E.buka?1:.4);not(x+Math.sin(i*2.4+u*3)*bw*.47,y-R*.4-u*200,.85+acak(i)*.45,['#d8472b','#4f9d94','#7a2418'][i%3])}c.globalAlpha=1;
  // pasangan di depan pemutar saat lagu terakhir
  const G=c.createLinearGradient(0,0,0,300);G.addColorStop(0,'#fff0cf');G.addColorStop(.6,'rgba(255,240,207,.92)');G.addColorStop(1,'rgba(255,240,207,0)');c.fillStyle=G;c.fillRect(0,0,W,300);
  kotak(0,702,W,98,'#7a2418');for(let i=0;i<3;i++)kotak(0,690+i*5,W,5,['#f7bf45','#f08a2c','#d8472b'][i]);
  if(p>.9){const k=halus(ramp(p,.92,1));c.globalAlpha=k;E.cahaya(px,y,r*1.1,'#4a130c',.35*k);E.pengantin(px,y+r*.86,Math.min(1.25,r/132));c.globalAlpha=1}
  c.fillStyle='#fff0cf';c.textAlign='center';c.font='600 15px "DM Sans",sans-serif';if(E.nama){kotak(x-bw/2+16,y+R-12,0,0,'#0000');c.save();c.translate(x-bw/2+20,y-R+6);E.bendera(0,0,'#f7bf45','#4a130c',.8);c.restore()}}});
}
