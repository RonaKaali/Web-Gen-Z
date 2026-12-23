// Tema 3: mendaki berdua sampai matahari terbit
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,orang}=E;
U.font('family=Bowlby+One&family=Karla:wght@400;600;800');
const T=2300,K=[[0,'#1f6b6a','#7cc4a6','#0f4a4d'],[.4,'#2d7f94','#bfe3c8','#145a5e'],[.7,'#e8708a','#ffd3a1','#3f4d7a'],[1,'#ff8a5c','#ffe39a','#5a3f7c']];
const jx=u=>E.W/2+Math.sin(u*PI*6)*Math.min(E.W*.3,190)*(1-u*.93),jy=u=>590-(u-E.p)*T;
const pinus=(x,y,z,f)=>{kotak(x-4*z,y-14*z,8*z,16*z,'#4a2c22');for(let k=0;k<3;k++)poly([[x-(34-k*7)*z,y-(10+k*24)*z],[x,y-(62+k*24)*z],[x+(34-k*7)*z,y-(10+k*24)*z]],k%2?mix(f,'#ffffff',.08):f)};
const lebar=u=>E.W*.62*Math.pow(1-u,.75)+70;
U.daftar('puncak',{nama:'Puncak Pertama',aksi:'Naik',jenis:'ketuk',langkah:.05,luwes:4,buka:'Mulai mendaki',ajakan:'mengajakmu ke puncak, pelan-pelan saja.',akhir:'Sampai puncak',penutup:'Mataharinya baru naik. Undangannya ada di bawah bendera.',
 gambaran:'Dua pendaki menaiki gunung dari hutan pinus sampai puncak saat matahari terbit',nada:[293.66,329.63,369.99,440,493.88,587.33],
 bawaan:{a:'Kirana',b:'Dimas',ortuA:'Putri Bapak Wahyu dan Ibu Retno',ortuB:'Putra Bapak Joko dan Ibu Sri',tgl:'2027-07-24',akad:'08.00 WIB',resepsi:'10.00 sampai 13.00',tempat:'Kebun Teh Lereng Utara',alamat:'Wonosobo, Jawa Tengah',
  kisah:[['Pos 1, salah kelompok','Dimas ikut rombongan yang keliru. Ia baru sadar setelah dua jam, dan memilih diam.'],['Pos 2, satu ponco','Hujan turun, ponconya tinggal satu. Tidak ada yang mengeluh.'],['Pos 3, hampir turun','Tahun keempat berat untuk kami. Kami istirahat lama, lalu jalan lagi.'],['Pos 4, di atas awan','Dimas membuka botol minum. Isinya cincin. Airnya lupa dibawa.']]},
 css:`:root{--judul:"Bowlby One",Georgia,sans-serif;--isi:Karla,sans-serif;--bg:#5a3f7c;--ink:#fff4de;--k1:#ffe39a;--k1i:#3a2456;--k2:#ff8a5c;--k2i:#3a1630;--k3:#1f6b6a;--k3i:#fff;--aks:#ffcf4a;--aksi:#3a2456;--kata:#fff;--bwh:#fff;--r:8px}#kata h1{font-size:clamp(33px,min(10.4vw,8svh),78px)}#kata h2{font-size:clamp(22px,min(6vw,4.6svh),42px)}#berdua{font-size:clamp(34px,9vw,68px);color:#ffcf4a}#kapan,#tempat{clip-path:polygon(0 14px,50% 0,100% 14px,100% 100%,0 100%)}#kapan div{padding-top:34px}#tempat{padding-top:38px}`,
 gambar(){const p=E.p,W=E.W,t=E.t,[a,b,g]=E.warnai(K,p);E.langit(a,b);
  const m=ramp(p,.55,1);if(m){E.cahaya(W/2,760-m*300,420,'#fff2b8',.7*m);bulat(W/2,800-m*320,80,'#fff6d0');c.save();c.translate(W/2,800-m*320);c.globalAlpha=.16*m;for(let i=0;i<16;i++){c.rotate(PI/8);poly([[-14,-90],[14,-90],[46,-700],[-46,-700]],'#fff')}c.restore();c.globalAlpha=1}
  // barisan gunung jauh
  for(let l=0;l<4;l++){const y=430+l*70+p*(170-l*26),f=mix(mix(b,g,.28+l*.17),'#ffffff',.06);c.beginPath();c.moveTo(0,800);for(let x=0;x<=W+20;x+=20){const u=x*.007+l*2.7;c.lineTo(x,y-Math.abs(Math.sin(u))*78-Math.sin(u*2.7)*22)}c.lineTo(W+20,800);c.fillStyle=f;c.fill()}
  // gunung utama
  c.beginPath();const n=46;for(let i=0;i<=n;i++){const u=i/n;c.lineTo(W/2-lebar(u)*(1+.05*Math.sin(i*2.1)),jy(u))}for(let i=n;i>=0;i--){const u=i/n;c.lineTo(W/2+lebar(u)*(1+.05*Math.cos(i*1.7)),jy(u))}c.lineTo(W+400,jy(-.3));c.lineTo(-400,jy(-.3));c.closePath();const G=c.createLinearGradient(0,jy(1),0,jy(0));G.addColorStop(0,'#8a5a8c');G.addColorStop(.35,'#5b4f86');G.addColorStop(.7,'#1d6a66');G.addColorStop(1,'#0e4a45');c.fillStyle=G;c.fill();
  c.save();c.clip();for(let i=0;i<44;i++){const u=i/44,y=jy(u);if(y<-80||y>880)continue;const x=W/2+(acak(i)-.5)*2*lebar(u),z=26+acak(i+7)*60;poly([[x-z,y+16],[x-z*.2,y-z*.5],[x+z,y+16]],'rgba(255,255,255,.07)')}
  // jalur
  c.beginPath();for(let i=0;i<=240;i++){const u=i/240;i?c.lineTo(jx(u),jy(u)):c.moveTo(jx(u),jy(u))}c.strokeStyle='rgba(20,20,50,.28)';c.lineWidth=34;c.lineCap='round';c.stroke();c.strokeStyle='#f4d7a4';c.lineWidth=20;c.stroke();c.setLineDash([2,16]);c.strokeStyle='#c99a62';c.lineWidth=5;c.stroke();c.setLineDash([]);c.restore();
  for(let i=0;i<90;i++){const u=i/90*.93,y=jy(u)+acak(i+3)*30;if(y<-90||y>900)continue;const s=i%2?1:-1,x=W/2+s*(Math.min(W*.3,190)*(1-u*.9)*.55+60+acak(i)*lebar(u)*.75);if(Math.abs(x-jx(u))<46)continue;
   if(u<.42)pinus(x,y,.8+acak(i+1)*.6,mix('#0b5a4a','#2f8f6a',acak(i+2)));else if(u<.72){if(i%3)pinus(x,y,.45+acak(i)*.25,'#2f7a70');else lonjong(x,y,24,14,'#6d6596')}else{for(let k=0;k<5;k++)bulat(x+Math.cos(k*1.26)*7,y+Math.sin(k*1.26)*6,5,'#fff6e8');bulat(x,y,4,'#ffcf4a')}}
  for(let i=1;i<5;i++){const u=i*.2,x=jx(u)+(jx(u)>W/2?-78:78),y=jy(u)-6;if(y<-60||y>860)continue;kotak(x-3,y-52,6,54,'#5a3426');kotak(x-32,y-70,64,30,'#ffcf4a',5);c.fillStyle='#3a2456';c.font='400 14px '+E.huruf;c.textAlign='center';c.textBaseline='middle';c.fillText('POS '+i,x,y-54)}
  // puncak
  const py=jy(1);if(py>-200){lonjong(W/2,py+8,118,22,'#9b6a96');E.bendera(W/2+58,py-172,'#e8335a','#fff');kotak(W/2+52,py-176,6,180,'#fff4de')}
  // pendaki
  const x=jx(p),y=jy(p),arah=Math.cos(p*PI*6)>0?1:-1,jl=Math.abs(E.ke-p)>.001?t*11:null,ak=ramp(p,.93,1);
  if(ak<1){c.globalAlpha=1-ak;for(const[dx,dy,o]of[[-20*arah,10,{baju:'#ffcf4a',bawah:'#33264a',rambut:'panjang'}],[24*arah,-10,{baju:'#e8335a',bawah:'#2a2440'}]]){const X=x+dx,Y=y+dy;kotak(X-(arah>0?30:-8),Y-78,22,42,dx*arah<0?'#e8335a':'#1d6a8a',7);orang(X,Y,.74,{...o,hadap:arah,jalan:jl==null?null:jl+dx})}c.globalAlpha=1}
  if(ak){c.globalAlpha=ak;E.pengantin(W/2-6,py+6,.92);c.globalAlpha=1}
  // awan
  for(let i=0;i<16;i++){const u=.5+acak(i)*.2,yy=jy(u)+20,s=i%2?1:-1,xx=W/2+s*(W*.2+acak(i+4)*W*.5+Math.sin(t*.25+i)*14);if(yy<-80||yy>880)continue;c.globalAlpha=.9;for(const[q,r]of[[-44,22],[-14,34],[24,29],[52,19]])bulat(xx+q,yy-(r>25?10:0),r,'#fff7ee');kotak(xx-60,yy-4,126,24,'#fff7ee',12);c.globalAlpha=1}
  if(p<.42){c.globalAlpha=ramp(p,.26,.36)*.55*(1-ramp(p,.48,.55));for(let i=0;i<90;i++){const yy=(acak(i)*900+t*800)%900-50,xx=acak(i+20)*W;garis([[xx,yy],[xx-4,yy+20]],'#e6fbff',1.8)}c.globalAlpha=1}
  const G2=c.createLinearGradient(0,0,0,290);const gl=mix(a,'#1a1c40',.5+.12*p);G2.addColorStop(0,gl+'f5');G2.addColorStop(.62,gl+'d8');G2.addColorStop(1,gl+'00');c.fillStyle=G2;c.fillRect(0,0,W,290)}});
}
