// Tema 7: buku pop-up, setiap halaman berdiri sendiri
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,orang,halus}=E;
U.font('family=Grandstander:wght@600;800&family=Nunito:wght@500;700;800');
const awan=(x,y,z,f='#fff')=>{for(const[a,r]of[[-30,18],[-6,27],[24,21]])bulat(x+a*z,y-(r>25?8:0)*z,r*z,f);kotak(x-46*z,y-2*z,90*z,19*z,f,9*z)};
const bayang=(on)=>{c.shadowColor=on?'rgba(40,20,70,.28)':'transparent';c.shadowBlur=on?10*E.s:0;c.shadowOffsetX=on?4*E.s:0;c.shadowOffsetY=on?5*E.s:0};
const pohon=(x,y,z,f)=>{kotak(x-5*z,y-34*z,10*z,36*z,'#8a5a3a');bulat(x,y-62*z,34*z,f);bulat(x-9*z,y-70*z,10*z,mix(f,'#ffffff',.25))};
const gedung=(x,y,w,h,f,j='#fff3c4')=>{kotak(x,y-h,w,h,f,5);for(let a=0;a<Math.floor(w/24);a++)for(let b=0;b<Math.floor(h/32);b++)kotak(x+9+a*24,y-h+12+b*32,13,17,j,2)};
// tiap adegan: warna langit, warna halaman, lalu lapisan dari belakang ke depan
const D=[
 {l:'#7fd0ee',k:'#a5dc86',s:[y=>{gedung(-120,y,240,120,'#ff9b71');poly([[-136,y-118],[0,y-186],[136,y-118]],'#e0506b');bulat(0,y-138,17,'#fff3c4');kotak(-18,y-46,36,46,'#7a4a8f',5)},y=>{pohon(-150,y,1,'#3fae7a');pohon(152,y,1.1,'#57bf6a')},y=>{orang(-44,y,.8,{baju:'#fff',bawah:'#5b6bd6',rambut:'panjang'});orang(40,y,.8,{baju:'#fff',bawah:'#5b6bd6',hadap:-1,lambai:1})}]},
 {l:'#ffd36b',k:'#f3a6b5',s:[y=>{gedung(-168,y,70,150,'#7b6fd0');gedung(-88,y,60,196,'#5b9fd6');gedung(92,y,74,170,'#7b6fd0')},y=>{kotak(-24,y-122,112,122,'#ff7f6e',8);for(let i=0;i<5;i++)poly([[-34+i*27,y-122],[-7+i*27,y-122],[-10+i*27,y-94],[-31+i*27,y-94]],i%2?'#fff':'#e0506b');kotak(-10,y-78,84,44,'#ffe9c4',5);c.fillStyle='#7a2f4a';c.font='800 15px '+E.huruf;c.textAlign='center';c.fillText('BAKSO',32,y-52)},y=>{orang(-78,y,.8,{baju:'#5b6bd6',rambut:'panjang',gaun:true});orang(-122,y,.82,{baju:'#ffb52e',lambai:1})}]},
 {l:'#c9b8f5',k:'#8fc7ef',s:[y=>{awan(-110,y-150,1.1);awan(96,y-120,.9);awan(20,y-190,.8)},y=>{c.save();c.translate(0,y-104);c.rotate(-.1);kotak(-112,-20,200,42,'#fff',21);poly([[84,-14],[132,-3],[84,16]],'#fff');poly([[-112,-16],[-138,-62],[-86,-18]],'#e0506b');poly([[-20,10],[-58,72],[10,14]],'#5b6bd6');for(let i=0;i<7;i++)bulat(-76+i*24,-2,6.5,'#7fd0ee');c.restore()},y=>{orang(-128,y,.72,{baju:'#ffb52e',lambai:1});orang(120,y,.72,{baju:'#e0506b',rambut:'panjang',gaun:true,hadap:-1,lambai:1})}]},
 {l:'#ffab8a',k:'#ffe08a',s:[y=>{bulat(0,y-120,74,'#ffef9f');awan(-128,y-150,.8,'#ffe3d3')},y=>{for(let i=0;i<9;i++){const f=['#e0506b','#5b6bd6','#3fae7a','#ffb52e'][i%4],x=-104+i*26,h=y-128-Math.sin(i/8*PI)*52;garis([[x,h+18],[0,y-40]],'#8a6a5a',1.4);lonjong(x,h,13,17,f)}},y=>{orang(-34,y,.84,{baju:'#e0506b',rambut:'panjang',gaun:true});c.save();c.translate(0,14);orang(34,y,.84,{baju:'#33407f',hadap:-1});c.restore();bulat(4,y-60,5,'#ffef9f')}]},
 {l:'#ff8fa9',k:'#fff0d2',s:[y=>{for(const a of[-1,1]){kotak(a*116-13,y-170,26,170,'#fff');kotak(a*116-19,y-180,38,14,'#ffd257',4)}c.beginPath();c.arc(0,y-168,116,PI,0);c.strokeStyle='#fff';c.lineWidth=22;c.stroke();for(let i=0;i<17;i++){const a=PI+i/16*PI;bulat(Math.cos(a)*116,y-168+Math.sin(a)*116,12,['#e0506b','#ffb52e','#3fae7a','#fff3c4'][i%4])}},y=>{pohon(-158,y,.8,'#3fae7a');pohon(158,y,.8,'#3fae7a')},y=>{E.pengantin(0,y,.92)}]}];
U.daftar('buku',{nama:'Buku Pop-up',aksi:'Balik halaman',jenis:'ketuk',langkah:.2,luwes:3.4,buka:'Buka buku',ajakan:'menyimpan kisahnya dalam lima halaman.',akhir:'Halaman terakhir',penutup:'Sampai di sini bukunya, lanjutannya di pelaminan. Undangannya ada di bawah.',
 gambaran:'Buku pop-up yang halamannya berdiri menjadi adegan kertas setiap kali dibalik',nada:[523.25,587.33,659.25,783.99,880,1046.5],alat:'sine',tempo:260,
 bawaan:{a:'Putri',b:'Fajar',ortuA:'Putri Bapak Agus dan Ibu Rina',ortuB:'Putra Bapak Dedi dan Ibu Yuni',tgl:'2027-11-20',akad:'09.00 WIB',resepsi:'11.00 sampai 14.00',tempat:'Taman Baca Pelangi',alamat:'Depok, Jawa Barat',
  kisah:[['Kelas 8B','Fajar meminjam penghapus Putri pada hari pertama. Sampai lulus belum kembali.'],['Bertemu lagi','Sepuluh tahun kemudian, satu meja di warung bakso yang penuh.'],['Terbang jauh','Putri kuliah di Osaka. Fajar menabung untuk satu kali kunjungan.'],['Empat lusin balon','Fajar menyembunyikan cincin di balon ke-37. Ia lupa yang mana.']]},
 css:`:root{--judul:Grandstander,Georgia,sans-serif;--isi:Nunito,sans-serif;--bg:#5b6bd6;--ink:#fff;--k1:#fff;--k1i:#33307a;--k2:#ffd36b;--k2i:#33307a;--k3:#ff8fa9;--k3i:#3a1540;--aks:#33307a;--aksi:#fff;--kata:#33307a;--r:24px}h1,h2,h3,#kapan b,#tempat b{font-weight:800}#jawab button[aria-pressed=true]{background:#ffd36b;color:#33307a}#kapan,#tempat{box-shadow:0 10px 0 #33307a55}#bawah,#lewat{--kata:#33307a}`,
 gambar(){const p=E.p,W=E.W,t=E.t,q=p*5,i=Math.min(4,Math.max(0,Math.floor(q-.0001)-0)),n=clamp(Math.round(q)-1,0,4);
  // k: seberapa tegak lapisan halaman yang sedang dibuka
  const pos=q-1,near=Math.round(pos),k=q<.5?0:halus(clamp(1-Math.abs(pos-near)*2.3)),d=D[clamp(near,0,4)],m=pos-Math.floor(pos);
  const wl=[0,1,2,3,4].map(j=>[j/5+.2,D[j].l]);wl.unshift([0,'#7fd0ee']);const L=E.warnai(wl,p)[0];E.langit(mix(L,'#ffffff',.45),L);
  for(let j=0;j<5;j++)awan(((j*260+t*6)%(W+220))-110,270+acak(j)*70,.8+acak(j+2)*.5,'rgba(255,255,255,.75)');
  kotak(0,640,W,160,mix(L,'#5b3f8f',.35));
  const cx=W/2,z=Math.min(1.15,W/400);c.save();c.translate(cx,686*(1-z));c.scale(z,z);const by=(y)=>y;
  // sampul dan tumpukan halaman
  const y0=478,y1=664,a=150,b=190,tutup=1-ramp(q,.0,.9);
  bayang(1);poly([[-a-10,y0-6],[a+10,y0-6],[b+12,y1+16],[-b-12,y1+16]],'#33307a');bayang(0);
  for(let j=3;j>=0;j--){poly([[-a,y0-j*0],[0,y0+8],[0,y1+8+j*3],[-b,y1+j*3]],j?'#e6dcc8':mix(d.k,'#ffffff',.12));poly([[a,y0],[0,y0+8],[0,y1+8+j*3],[b,y1+j*3]],j?'#d8ccb4':d.k)}
  garis([[0,y0+8],[0,y1+8]],'rgba(40,20,70,.25)',3);
  // halaman yang sedang dibalik
  if(m>.03&&m<.97&&q>1){const u=Math.cos(m*PI),h=Math.sin(m*PI)*150;poly([[0,y0+8],[a*u,y0-h*.8],[b*u,y1-h],[0,y1+8]],u>0?mix(d.k,'#ffffff',.3):'#fff7e6')}
  // lapisan berdiri
  d.s.forEach((g,j)=>{const y=[512,560,622][j],kk=halus(clamp(k*1.25-j*.08));if(kk<=.02)return;c.save();c.translate(0,y);c.scale(1,kk);c.transform(1,0,(1-kk)*.25,1,0,0);bayang(1);g(0);bayang(0);c.restore()});
  if(tutup>0){c.globalAlpha=1;const h=halus(1-tutup),u=Math.cos(h*PI*.98);c.save();poly([[0,y0-2],[a*u+10*u,y0-8-Math.sin(h*PI)*130],[(b+12)*u,y1+14-Math.sin(h*PI)*150],[0,y1+14]],u>0?'#e0506b':'#fff7e6');if(u>.3){c.transform(u,0,0,1,0,0);poly([[-a-10,y0-6],[0,y0-2],[0,y1+16],[-b-12,y1+16]],'#c43f5c');c.globalAlpha=ramp(u,.6,1);bulat(0,560,58,'#ffd36b');c.fillStyle='#33307a';c.font='800 26px '+E.huruf;c.textAlign='center';c.textBaseline='middle';c.fillText('Kisah',0,548);c.fillText('kami',0,576)}c.restore()}
  c.restore();const by2=690;c.save();c.translate(cx-Math.min(W*.42,250*z),610);if(q>.6)E.bendera(0,0,'#ffd36b','#33307a',.95);c.restore()}});
}
