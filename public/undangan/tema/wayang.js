// Tema 6: bayangan wayang di balik kelir, dibuka dengan menggeser lampu blencong
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,halus}=E,H='#1d0d08',A='#f3b04a';
U.font('family=Marcellus&family=Alegreya+Sans:wght@400;500;700');
let lx=null,ly=420,sx=0,sy=420,jarak=0;
const kurva=(P,f)=>{c.beginPath();c.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=4)c.quadraticCurveTo(P[i],P[i+1],P[i+2],P[i+3]);c.closePath();c.fillStyle=f;c.fill()};
function gunungan(x,y,z,m=0){c.save();c.translate(x,y);c.rotate(m);c.scale(z,z);
 kurva([-34,0,-96,-70,-88,-150,-80,-230,0,-330,80,-230,88,-150,96,-70,34,0],H);
 c.strokeStyle=A;c.fillStyle=A;c.lineCap='round';c.lineWidth=3;c.beginPath();c.moveTo(-28,-10);c.quadraticCurveTo(-84,-76,-77,-150);c.quadraticCurveTo(-70,-222,0,-308);c.quadraticCurveTo(70,-222,77,-150);c.quadraticCurveTo(84,-76,28,-10);c.stroke();
 c.lineWidth=5;c.beginPath();c.moveTo(0,-96);c.lineTo(0,-280);c.stroke();c.lineWidth=2.6;for(let i=0;i<8;i++){const h=-126-i*19,w=56-i*5.6;for(const s of[-1,1]){c.beginPath();c.moveTo(0,h);c.quadraticCurveTo(s*w*.5,h-4,s*w,h-22);c.stroke();lonjong(s*w,h-24,5,3,A,s*.6);lonjong(s*w*.6,h-20,5,2.6,A,-s*.7);lonjong(s*w*.5,h+3,5,2.6,A,s*.5)}}
 poly([[-38,-46],[0,-92],[38,-46]],A);kotak(-30,-46,60,34,A);kotak(-6,-38,12,26,H);for(const s of[-20,14])kotak(s,-38,6,20,H);for(const s of[-1,1]){kotak(s*46-3,-40,6,28,A);bulat(s*46,-46,6,A)}
 kotak(-2.5,0,5,170,H);c.restore()}
function wayang(x,y,z,s,putri,t){c.save();c.translate(x,y);c.scale(z*s,z);c.rotate(Math.sin(t)*.02);
 kotak(-2,-60,4,230,H);
 // kain dan kaki
 kurva(putri?[-20,-104,-34,-50,-34,0,0,8,30,0,26,-56,16,-104]:[-20,-104,-46,-60,-50,-22,-34,-24,-26,-34,-26,-14,-32,0,-20,2,-8,0,-6,-22,0,-46,12,-22,16,0,28,2,38,0,26,-56,16,-104],H);
 if(!putri)kurva([-18,-88,-62,-70,-66,-20,-52,-34,-40,-56],H);
 // badan
 kurva([-15,-100,-14,-126,-28,-152,0,-164,24,-152,12,-126,12,-100],H);
 // kepala menghadap samping
 kurva([-5,-154,-1,-168,1,-172,12,-169,17,-174,16,-178,21,-179,23,-183,33,-187,24,-192,21,-202,6,-212,-14,-206,-22,-190,-11,-172],H);
 // gelung dan mahkota
 if(putri){c.beginPath();c.ellipse(-27,-180,14,21,.35,0,PI*2);c.fillStyle=H;c.fill();kurva([-20,-200,0,-222,22,-204,2,-212,-20,-200],H);for(let i=0;i<3;i++){garis([[-14+i*8,-206],[-18+i*9,-224-i*2]],H,2.4);bulat(-18+i*9,-226-i*2,3.6,H)}kurva([-16,-166,-40,-140,-30,-104,-26,-134,-10,-160],H)}
 else{c.beginPath();c.moveTo(6,-212);c.bezierCurveTo(-20,-262,-74,-232,-52,-186);c.bezierCurveTo(-44,-176,-28,-186,-34,-198);c.strokeStyle=H;c.lineWidth=14;c.lineCap='round';c.stroke()}
 // tangan panjang dengan sendi
 const a=Math.sin(t*1.1)*.12;c.strokeStyle=H;c.lineCap='round';c.lineWidth=8;c.beginPath();c.moveTo(20,-150);const ex=46,ey=-112+a*60,hx=88,hy=-128+a*120;c.lineTo(ex,ey);c.lineTo(hx,hy);c.stroke();lonjong(hx+7,hy-2,10,4,H,-.3);garis([[hx+4,hy],[hx+17,hy-9]],H,3);garis([[hx,hy],[hx-8,120]],H,2.4);
 c.lineWidth=8;c.strokeStyle=H;c.beginPath();c.moveTo(-24,-150);c.lineTo(-42,-112);c.lineTo(-30,-76);c.stroke();
 // tatahan
 lonjong(13,-189,4.4,1.5,A,-.15);for(const[q,w]of[[ex,ey],[-42,-112]]){bulat(q,w,3.4,A)}for(let i=0;i<5;i++)bulat(-10+i*5.4,-146+Math.abs(i-2)*-3,1.8,A);
 kotak(-15,-106,28,2.6,A);for(let r=0;r<(putri?5:3);r++)for(let i=0;i<5;i++)lonjong(-19+i*9+(r%2)*4,-90+r*17,2.8,4.4,A,.6);
 if(putri)lonjong(-28,-180,5,9,A,.35);else for(let i=0;i<5;i++)bulat(-18-i*8,-232+i*i*2.6,2,A);c.restore()}
const rumahJoglo=(x,y,z)=>{c.save();c.translate(x,y);c.scale(z,z);poly([[-150,-88],[-70,-124],[-44,-186],[44,-186],[70,-124],[150,-88]],H);for(const a of[-128,-54,42,116])kotak(a,-90,12,90,H);kotak(-150,-6,300,10,H);for(let i=0;i<9;i++)lonjong(-32+i*8,-150,2.6,9,A);for(let i=0;i<19;i++)bulat(-126+i*14,-98,2.4,A);c.restore()};
const pohon=(x,y,z)=>{c.save();c.translate(x,y);c.scale(z,z);kotak(-6,-120,12,120,H);for(const[a,b,r]of[[-34,-132,30],[30,-138,34],[0,-176,38],[-22,-160,24]])bulat(a,b,r,H);for(let i=0;i<14;i++)lonjong(-44+acak(i)*88,-190+acak(i+5)*80,2.4,5,A,acak(i)*3);c.restore()};
U.daftar('wayang',{nama:'Malam Blencong',aksi:'Geser lampu',jenis:'geser',langkah:.05,luwes:3,buka:'Nyalakan lampu',ajakan:'dikisahkan lewat bayangan di balik kelir.',akhir:'Gunungan ditutup',penutup:'Lakonnya selesai, pestanya baru mulai. Undangannya ada di bawah kelir.',
 gambaran:'Pertunjukan bayangan gaya wayang, dua tokoh saling mendekat sampai gunungan terbuka',nada:[261.63,277.18,311.13,392,415.3,523.25],gema:1.5,tempo:420,
 bawaan:{a:'Sekar',b:'Galih',ortuA:'Putri Bapak Prabowo Adi dan Ibu Endang',ortuB:'Putra Bapak Sutrisno dan Ibu Lastri',tgl:'2027-10-09',akad:'07.30 WIB',resepsi:'19.00 sampai 21.30',tempat:'Pendopo Tirta Sari',alamat:'Bantul, Yogyakarta',
  kisah:[['Lakon pertama','Sekar menabuh gamelan. Galih datang untuk memperbaiki lampu panggung.'],['Goro-goro','Lampunya padam di tengah pentas. Galih menahannya dengan tangan sampai selesai.'],['Perang kembang','Dua keluarga, dua kota, dan banyak pertanyaan. Kami menjawabnya satu per satu.'],['Tancep kayon','Pada malam terakhir, Galih duduk di samping gong dan mengajukan satu pertanyaan.']]},
 css:`:root{--judul:Marcellus,Georgia,serif;--isi:"Alegreya Sans",sans-serif;--bg:#2a120a;--ink:#ffe6b8;--k1:#f3b04a;--k1i:#2a120a;--k2:#8f1f1a;--k2i:#ffe9c4;--k3:#4a2414;--k3i:#ffe6b8;--aks:#c8321f;--aksi:#fff4dc;--kata:#ffeac2;--r:3px}body{font-size:18px}#berdua{color:#f3b04a}#kapan,#tempat{outline:2px solid #f3b04a;outline-offset:5px}#tempat{margin-top:26px}`,
 arah(E,x,y){lx=x;ly=clamp(y,250,640)},
 geser(E,x,y,dx,dy){jarak+=Math.hypot(dx,dy);E.maju(Math.hypot(dx,dy)/2600);if(jarak>150){jarak=0;E.bunyi(Math.round(E.ke*14),.13)}},
 aksiTombol(E){lx=E.W*(lx<E.W/2?.72:.28);E.maju(.07)},
 gambar(){const p=E.p,W=E.W,t=E.t;if(lx==null){lx=sx=W/2}if(!E.buka||p===1){lx=W/2;ly=420}sx+=(lx-sx)*.08;sy+=(ly-sy)*.08;if(E.tenang||t<.1){sx=lx;sy=ly}
  const g=c.createRadialGradient(sx,sy,0,sx,sy,620);g.addColorStop(0,'#fff0bd');g.addColorStop(.3,'#f7bf5a');g.addColorStop(.75,'#c8691f');g.addColorStop(1,'#7a2f12');c.fillStyle=g;c.fillRect(0,0,W,800);
  c.globalAlpha=.05;for(let i=0;i<W/5;i++)kotak(i*5,0,1,800,'#5a2408');c.globalAlpha=1;
  const f=1+Math.sin(t*9)*.006,Y=602,z=Math.min(1.1,W/400),gy=(sx-W/2)*-.05;
  kotak(0,Y,W,20,H);
  const d=1-halus(ramp(p,.12,.86)),k=ramp(p,0,.1);
  c.save();c.translate(gy,0);c.scale(1,f);c.translate(0,Y*(1/f-1));
  const L=ramp(p,.1,.2)*(1-ramp(p,.3,.4)),M=ramp(p,.34,.44)*(1-ramp(p,.56,.66)),N=ramp(p,.6,.7)*(1-ramp(p,.84,.92));
  if(L){c.globalAlpha=L*.5;rumahJoglo(W/2,Y,.9*z)}if(M){c.globalAlpha=M*.5;pohon(W*.5-60*z,Y,1.15*z);pohon(W*.5+66*z,Y,.95*z)}if(N){c.globalAlpha=N*.5;rumahJoglo(W*.5,Y,1.05*z)}c.globalAlpha=1;
  const s=ramp(p,.1,.2);if(s){c.globalAlpha=s;const j=(66+d*42)*z;wayang(W/2-j,Y-4,1.02*z,1,true,t*1.2);wayang(W/2+j,Y-4,1.08*z,-1,false,t*1.2+1);c.globalAlpha=1}
  const buka=halus(ramp(p,.02,.2)),tutup=halus(ramp(p,.88,1));
  if(p<.22){const q=buka*(W*.5+150*z);gunungan(W/2-q*(1),Y-2,1.06*z,-buka*.4+Math.sin(t)*.01)}
  if(tutup)for(const m of[-1,1])gunungan(W/2+m*(W*.5+80*z-tutup*(W*.5+80*z-(W>620?290:168*z))),Y-2,(W>620?1.05:.8)*z,m*.12);
  c.restore();
  const V=c.createRadialGradient(sx,sy,150+p*120,sx,sy,520+p*200);V.addColorStop(0,'rgba(30,10,4,0)');V.addColorStop(1,'rgba(30,10,4,.9)');c.fillStyle=V;c.fillRect(0,0,W,800);
  const T=c.createLinearGradient(0,0,0,290);T.addColorStop(0,'rgba(42,18,10,.97)');T.addColorStop(.66,'rgba(42,18,10,.88)');T.addColorStop(1,'rgba(42,18,10,0)');c.fillStyle=T;c.fillRect(0,0,W,290);
  kotak(0,622,W,178,'#2a120a');for(let i=0;i<W/40+1;i++){poly([[i*40,626],[i*40+20,650],[i*40+40,626]],'#8f1f1a');bulat(i*40+20,634,3,A)}kotak(0,620,W,7,'#c8321f');
  if(E.buka){const u=clamp(sx,50,W-50);garis([[u,0],[u,sy-250>262?262:250]],'rgba(243,176,74,.0)',1)}
  c.font='400 19px '+E.huruf;c.textAlign='center';c.fillStyle='#ffe6b8';c.fillText('Penonton: '+(E.nama||'Tamu'),W/2,676)}});
}
