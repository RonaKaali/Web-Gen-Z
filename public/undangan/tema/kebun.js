// Tema 5: menanam bunga gaya guntingan kertas
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,orang,halus}=E,N=18;
U.font('family=Chonburi&family=Mulish:wght@400;600;800');
const F=['#e5304c','#ff8a2a','#1f4fd1','#ffcf3d','#d14a9a','#7a3fc4'];let bebas=[];
const daun=(x,y,l,a,f,n=5)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=f;c.beginPath();c.moveTo(0,0);for(let i=0;i<n;i++){const u=(i+.5)/n*l;c.quadraticCurveTo(u-l*.02,-l*.3*Math.sin((i+1)/(n+1)*PI)-8,u+l*.05,-6)}c.lineTo(l,0);for(let i=n-1;i>=0;i--){const u=(i+.5)/n*l;c.quadraticCurveTo(u+l*.05,l*.3*Math.sin((i+1)/(n+1)*PI)+8,u-l*.04,6)}c.closePath();c.fill();c.restore()};
function bunga(x,y,k,i,z=1){k=halus(clamp(k));if(k<=0)return;const f=F[i%6],h=(74+acak(i)*74)*z*k,g=E.tenang?0:Math.sin(E.t*1.3+i)*4*k,X=x+g,Y=y-h;garis([[x,y],[x+g*.3,y-h*.5],[X,Y]],'#0d6b4f',6*z);
 daun(x,y-h*.35,42*z*k,-.7,'#17936a',3);daun(x,y-h*.5,38*z*k,-2.4,'#0d6b4f',3);c.save();c.translate(X,Y);const r=26*z*k;
 if(i%4===0){for(let j=0;j<8;j++){c.rotate(PI/4);lonjong(0,-r*.9,r*.42,r*.72,f)}bulat(0,0,r*.5,'#ffcf3d')}
 else if(i%4===1){c.rotate(g*.03);poly([[-r,-r*1.1],[-r*.45,-r*.45],[0,-r*1.35],[r*.45,-r*.45],[r,-r*1.1],[r*.8,r*.4],[0,r*.8],[-r*.8,r*.4]],f)}
 else if(i%4===2){bulat(0,0,r*1.05,f);for(let j=0;j<10;j++){const a=j*PI/5;bulat(Math.cos(a)*r*.68,Math.sin(a)*r*.68,r*.17,'#fff4e6')}bulat(0,0,r*.36,'#0b3d3a')}
 else{for(let j=0;j<5;j++){c.rotate(PI*.4);bulat(0,-r*.7,r*.58,f)}bulat(0,0,r*.42,'#fff4e6')}c.restore()}
U.daftar('kebun',{nama:'Kebun Ibu',aksi:'Tanam bunga',jenis:'ketuk',langkah:1/N,luwes:5,buka:'Masuk kebun',ajakan:'menyisakan sepetak tanah untuk kamu tanami.',akhir:'Kebunnya penuh',penutup:'Bungamu ikut menghias pelaminan. Undangannya ada di bawah pagar.',
 gambaran:'Kebun gaya guntingan kertas yang terisi bunga setiap kali diketuk',nada:[349.23,392,440,523.25,587.33,698.46],tempo:280,
 bawaan:{a:'Melati',b:'Yusuf',ortuA:'Putri Bapak Rahmat dan Ibu Aminah',ortuB:'Putra Bapak Salim dan Ibu Nur',tgl:'2027-05-02',akad:'08.30 WIB',resepsi:'10.30 sampai 13.30',tempat:'Halaman Rumah Ibu',alamat:'Kampung Cijapati, Garut',
  kisah:[['Benih','Yusuf mengantar pesanan pupuk ke rumah Melati. Ia salah alamat tiga kali.'],['Tunas','Kali keempat alamatnya benar. Ia tetap berkata salah, supaya bisa duduk sebentar.'],['Musim kering','Ayah Melati sakit setahun. Yusuf yang menyiram kebun setiap sore.'],['Berbunga','Ia melamar di depan pohon mangga. Ibu yang lebih dulu menangis.']]},
 css:`:root{--judul:Chonburi,Georgia,serif;--isi:Mulish,sans-serif;--bg:#ffd6cf;--ink:#0b3d3a;--k1:#1f4fd1;--k1i:#fff;--k2:#e5304c;--k2i:#fff;--k3:#0d6b4f;--k3i:#fff4e6;--aks:#e5304c;--aksi:#fff;--kata:#0b3d3a;--bwh:#fff;--r:4px 34px 6px 28px}#berdua{color:#e5304c}#kapan{border-radius:34px 6px 40px 8px}`,
 ulang(){bebas=[]},
 tekan(E,x,y){if(y>470&&bebas.length<24)bebas.push({x,y:clamp(y+30,640,770),t:E.t,i:bebas.length+3});E.maju(1/N);E.bunyi(Math.round(E.ke*N),.14)},
 gambar(){const p=E.p,W=E.W,t=E.t,n=p*N;kotak(0,0,W,800,'#ffd6cf');
  // latar guntingan kertas
  kotak(0,250,W*.36,370,'#ffb3a7');kotak(W*.36,300,W*.34,320,'#ffcf3d');kotak(W*.7,230,W*.3,390,'#8fd3c1');bulat(W*.82,322,54,'#ff6a4d');
  daun(-20,470,190,-.5,'#1f4fd1',6);daun(W+20,520,190,PI+.45,'#d14a9a',6);if(W>620){daun(W*.16,560,210,-1.2,'#0d6b4f',7);daun(W*.86,570,220,-1.9,'#17936a',7)}
  c.beginPath();c.moveTo(0,800);c.lineTo(0,592);for(let x=0;x<=W+30;x+=26)c.lineTo(x,590+Math.sin(x*.02)*12+((x/26)%2)*5);c.lineTo(W,800);c.fillStyle='#17936a';c.fill();
  // gapura
  const g=halus(ramp(p,.35,.95)),cx=W/2;if(g){c.beginPath();c.arc(cx,470,104,PI,PI+PI*g);c.strokeStyle='#0d6b4f';c.lineWidth=20;c.stroke();kotak(cx-114,470+(1-g)*140,20,140*g,'#0d6b4f');if(g>.9)kotak(cx+94,470,20,140,'#0d6b4f');for(let i=0;i<15;i++){const a=PI+i/14*PI,k=ramp(g,i/16,i/16+.12);if(k){bulat(cx+Math.cos(a)*104,470+Math.sin(a)*104,15*k,F[i%6]);bulat(cx+Math.cos(a)*104,470+Math.sin(a)*104,5*k,'#fff4e6')}}}
  const s=ramp(p,.05,.12);if(p<.72){c.globalAlpha=s*(1-ramp(p,.66,.72));orang(cx-34,622,.94,{baju:'#ffcf3d',rambut:'panjang',gaun:true,bunga:p>.4});const d=1-ramp(p,.2,.34);orang(cx+38+d*70,622,.96,{baju:'#1f4fd1',hadap:-1,bawah:'#3a2a20',jalan:d>0&&d<1?t*9:null});c.globalAlpha=1}
  if(p>.66){c.globalAlpha=ramp(p,.68,.76);E.pengantin(cx,620,.98);c.globalAlpha=1}
  c.beginPath();c.moveTo(0,800);c.lineTo(0,676);for(let x=0;x<=W+34;x+=30)c.lineTo(x,672+Math.sin(x*.016+2)*12);c.lineTo(W,800);c.fillStyle='#0b5a45';c.fill();
  for(let i=0;i<N;i++){const u=((i*7)%N+.5)/N,b=i%3;bunga(u*W,[668,722,790][b]+acak(i)*8,n-i,i,[.86,1.05,1.25][b]*(W<620?.86:1.1))}
  for(const b of bebas)bunga(b.x,b.y,(t-b.t)*2.2,b.i,.9);
  if(W>620)for(let i=0;i<10;i++){const u=(i+.5)/10;if(Math.abs(u-.5)>.16)bunga(u*W,640,n*1.4-i,i+4,1)}
  E.poly([[14,612],[20,612],[20,690],[14,690]],'#7a4a2a');c.save();c.translate(17,606);E.bendera(0,-6,'#fff4e6','#0b3d3a',.86);c.restore()}});
}
