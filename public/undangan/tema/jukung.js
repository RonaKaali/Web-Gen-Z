// Tema 1: jukung di pasar terapung
{
const E=U.E,c=E.c,{clamp,ramp,mix,acak,PI}=E,L=5200,AIR=500;let kembang=[],percik=[];
U.font('family=Caprasimo&family=Nunito+Sans:wght@400;600;800');
const kunci=[
 {p:0,a:'#ffd9a0',b:'#ff9d76',air:'#e8836a',dalam:'#a84f5e',jauh:'#d9776a',dekat:'#8d4256'},
 {p:.17,a:'#fff0b8',b:'#8fdccb',air:'#2fb3a4',dalam:'#0c7f7b',jauh:'#6cc3a8',dekat:'#1f8a72'},
 {p:.33,a:'#c5f0f2',b:'#ffe9a8',air:'#25a7b0',dalam:'#0a6f86',jauh:'#57bda0',dekat:'#187b69'},
 {p:.46,a:'#4b4a80',b:'#8f8db8',air:'#5a5f94',dalam:'#34376b',jauh:'#6a6a9c',dekat:'#3f4076'},
 {p:.55,a:'#4b4a80',b:'#8f8db8',air:'#5a5f94',dalam:'#34376b',jauh:'#6a6a9c',dekat:'#3f4076'},
 {p:.68,a:'#8a2a6b',b:'#ff8a3c',air:'#e0603f',dalam:'#7a2460',jauh:'#a83d62',dekat:'#5f1d56'},
 {p:.84,a:'#241a5e',b:'#8b3a86',air:'#3f2a7c',dalam:'#1d1550',jauh:'#43307f',dekat:'#231a58'},
 {p:1,a:'#120e38',b:'#3a2a80',air:'#291f66',dalam:'#1d1747',jauh:'#2c2269',dekat:'#1a1446'}];
function warna(p){let i=0;while(i<kunci.length-2&&p>kunci[i+1].p)i++;const A=kunci[i],B=kunci[i+1],k=ramp(p,A.p,B.p),o={};for(const n of['a','b','air','dalam','jauh','dekat'])o[n]=mix(A[n],B[n],k);return o}
const buah=[230,520,830,1180,1420,1760,2080,2420,2700,3080,3420,3740,4050,4330,4620].map((x,i)=>({x:x+150,y:[604,690,640,600,710][i%5],ada:true}));
const poly=(pts,f)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()};
const bulat=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=f;c.fill()};
const kotak=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)};

function kelapa(x,y,z,f,i){
 c.save();c.translate(x,y);c.scale(z,z);c.strokeStyle=f;c.lineWidth=9;c.lineCap='round';
 const g=E.tenang?0:Math.sin(E.t*.8+i)*5;
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(12,-80,30+g,-150);c.stroke();
 c.fillStyle=f;for(let k=0;k<7;k++){const a=-PI+k*PI/6,ux=Math.cos(a)*78,uy=Math.sin(a)*42;c.beginPath();c.moveTo(30+g,-150);c.quadraticCurveTo(30+g+ux*.6,-150+uy-26,30+g+ux,-150+uy+30);c.quadraticCurveTo(30+g+ux*.5,-150+uy-4,30+g,-150);c.fill()}
 c.restore()}
function rumah(x,z,badan,atap,malam,i){
 c.save();c.translate(x,AIR+4);c.scale(z,z);
 for(const a of[-92,-52,-12,28,68,98])kotak(a,-34,7,46,mix(badan,'#2b1650',.55));
 kotak(-104,-46,214,14,mix(badan,'#2b1650',.35));
 kotak(-94,-118,194,74,badan);
 poly([[-116,-114],[-62,-166],[68,-166],[122,-114]],mix(atap,'#2b1650',.12));
 poly([[-46,-160],[3,-268],[52,-160]],atap);
 c.strokeStyle=atap;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(-9,-286);c.lineTo(7,-258);c.moveTo(15,-286);c.lineTo(-1,-258);c.stroke();
 const kaca=malam>.02?mix('#fff1c9','#ffd257',malam):'#fff1c9';
 for(const a of[-76,-36,50])kotak(a,-100,24,34,kaca);
 kotak(6,-104,28,60,mix(badan,'#2b1650',.45));
 c.fillStyle=atap;for(let k=0;k<9;k++){c.beginPath();c.moveTo(-94+k*21.6,-46);c.lineTo(-83+k*21.6,-34);c.lineTo(-72+k*21.6,-46);c.fill()}
 c.restore()}
function orang(x,y,baju,kulit,caping,dayung,balik){
 c.save();c.translate(x,y);if(balik)c.scale(-1,1);
 if(dayung!=null){const a=Math.sin(dayung)*.32;c.save();c.translate(16,-34);c.rotate(.55+a);kotak(-3,-34,6,122,'#7a3b16');c.beginPath();c.ellipse(0,96,11,25,0,0,PI*2);c.fillStyle='#ffc93c';c.fill();c.restore()}
 c.beginPath();c.moveTo(-23,4);c.quadraticCurveTo(-26,-50,0,-54);c.quadraticCurveTo(26,-50,23,4);c.closePath();c.fillStyle=baju;c.fill();
 if(dayung!=null){c.strokeStyle=baju;c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(4,-42);c.lineTo(22,-27);c.stroke();bulat(25,-25,6.5,kulit)}
 bulat(1,-70,19,kulit);
 if(caping==='mahkota'){c.beginPath();c.arc(1,-72,21,PI,0);c.fillStyle='#2a1520';c.fill();poly([[-24,-78],[-28,-104],[-14,-92],[1,-116],[16,-92],[30,-104],[26,-78]],'#ffd257');for(const a of[-28,1,30])bulat(a,a===1?-117:-105,4,'#e0453a')}
 else if(caping){poly([[-44,-72],[1,-108],[46,-72]],'#f2b23a');c.beginPath();c.ellipse(1,-72,45,8,0,0,PI*2);c.fillStyle='#d98d1c';c.fill()}
 else{c.beginPath();c.arc(1,-74,20,PI,0);c.fillStyle='#2a1520';c.fill();kotak(-19,-76,40,7,'#b3202e')}
 c.fillStyle='#3b1b1f';bulat(8,-64,2.4,'#3b1b1f');bulat(-3,-64,2.4,'#3b1b1f');
 c.strokeStyle='#3b1b1f';c.lineWidth=2;c.beginPath();c.arc(3,-60,5,.25,PI-.25);c.stroke();
 c.restore()}
function jukung(x,y,z,cat,garis){
 c.save();c.translate(x,y);c.scale(z,z);
 c.beginPath();c.moveTo(-176,-34);c.quadraticCurveTo(-130,2,-70,4);c.lineTo(80,4);c.quadraticCurveTo(136,2,182,-38);c.quadraticCurveTo(150,44,80,46);c.lineTo(-76,46);c.quadraticCurveTo(-146,42,-176,-34);c.closePath();c.fillStyle=cat;c.fill();
 c.save();c.clip();kotak(-190,12,380,10,garis);for(let k=0;k<17;k++)poly([[-160+k*20,22],[-150+k*20,34],[-140+k*20,22]],garis);c.restore();
 c.restore()}
const tumpuk=(x,y,f,g)=>{for(let r=0;r<3;r++)for(let k=0;k<5-r;k++){bulat(x+k*17+r*8.5,y-r*13,9.5,f);bulat(x+k*17+r*8.5-3,y-r*13-3,2.6,g)}};
function pasar(x,y,i,W){
 const goy=E.tenang?0:Math.sin(E.t*1.3+i*2)*4;
 const isi=[['#d8343f','#ff6b6b'],['#ffc93c','#ffe58a'],['#5fae2e','#a4dc5c'],['#ff8a1f','#ffc27a'],['#7b2f8f','#b667c9']][i%5];
 tumpuk(x-66,y-6+goy,isi[0],isi[1]);tumpuk(x+34,y-6+goy,...[['#ffc93c','#ffe58a'],['#5fae2e','#a4dc5c'],['#ff8a1f','#ffc27a'],['#d8343f','#ff6b6b'],['#ffc93c','#ffe58a']][i%5]);
 orang(x-104,y+goy,['#e0457b','#2456c9','#0b6b62','#ffc93c','#d8343f'][i%5],'#b9714a',true,null,i%2);
 jukung(x,y+goy,.86,['#7a3b16','#1e5fae','#a02b3a','#0b6b62','#5a2a78'][i%5],'#ffd98a')}

function gambar(){
 const t=E.t,vw=E.W,pos=E.p,tenang=E.tenang;
 const p=pos,W=warna(p),cam=p*L,malam=ramp(p,.72,.95),hujan=Math.min(ramp(p,.4,.46),1-ramp(p,.55,.61));
 
 let g=c.createLinearGradient(0,0,0,AIR);g.addColorStop(0,W.a);g.addColorStop(1,W.b);kotak(0,0,vw,AIR+2,g);
 if(malam>0){c.globalAlpha=malam;for(let i=0;i<70;i++)bulat(acak(i)*vw,185+acak(i+99)*200,1+acak(i+5)*1.8,'#fff3cf');c.globalAlpha=1}
 // matahari dan bulan
 const mx=vw*(.78-p*.35),my=p<.5?430-Math.sin(ramp(p,0,.5)*PI)*165:330+ramp(p,.6,.76)*260;
 if(hujan<1&&p<.8){c.globalAlpha=(1-hujan)*(1-ramp(p,.72,.8));bulat(mx,my,74,p<.5?'#fff6cf':'#ffd257');c.globalAlpha=1}
 if(malam>0){c.globalAlpha=malam;bulat(vw*.87,272,32,'#fff3cf');bulat(vw*.87-13,265,29,mix(W.a,W.b,.53));c.globalAlpha=1}
 // awan
 for(let i=0;i<7;i++){const x=((i*330-cam*.08-(E.tenang?0:t*5))%2310+2310)%2310-200,y=250+acak(i)*120,f=mix(mix(W.a,W.b,.55),'#fff7e6',.5-.36*malam-.18*hujan);bulat(x,y,30,f);bulat(x+38,y-12,40,f);bulat(x+80,y,28,f);kotak(x,y-2,80,32,f)}
 // bukit
 c.beginPath();c.moveTo(0,AIR);for(let x=0;x<=vw+20;x+=20){const u=x+cam*.15;c.lineTo(x,AIR-62-Math.sin(u*.006)*30-Math.sin(u*.013+1)*17)}c.lineTo(vw+20,AIR);c.fillStyle=W.jauh;c.fill();
 for(let i=0;i<16;i++){const x=i*260+60-cam*.32;if(x>-150&&x<vw+150)kelapa(x,AIR+4,.62+acak(i)*.25,mix(W.jauh,W.dekat,.55),i)}
 // tepi
 for(let i=0;i<16;i++){const x=i*330+230-cam*.55+acak(i+3)*60;if(x>-220&&x<vw+220){const b=['#ffc93c','#f26a4b','#3aa39b','#f59ab0','#7fb2e8'][i%5],a=['#a02b3a','#0b6b62','#7a3b16','#5a2a78'][i%4];rumah(x,.72+acak(i+8)*.22,mix(b,W.dekat,.16+malam*.5+hujan*.38),mix(a,W.dekat,.2+malam*.42+hujan*.35),malam,i)}}
 // air
 g=c.createLinearGradient(0,AIR,0,800);g.addColorStop(0,W.air);g.addColorStop(1,W.dalam);kotak(0,AIR,vw,310,g);
 if(p<.8&&hujan<1){c.globalAlpha=.42*(1-hujan)*(1-ramp(p,.72,.8));for(let i=0;i<13;i++){const l=(130-i*6)*(1+.2*Math.sin(E.t*2+i));kotak(mx-l/2,AIR+8+i*17,l,5,'#ffe9a8')}c.globalAlpha=1}
 c.globalAlpha=.3;for(let i=0;i<46;i++){const y=AIR+12+Math.pow(acak(i+40),1.4)*280,d=(y-AIR)/300,x=((acak(i)*1900-cam*(.55+d*.7)+(E.tenang?0:Math.sin(t+i)*9))%1900+1900)%1900-140;c.beginPath();c.roundRect(x,y,40+d*90,2.5+d*3.5,3);c.fillStyle=mix(W.air,'#ffffff',.5);c.fill()}c.globalAlpha=1;
 // pasar terapung
 for(let i=0;i<8;i++){const x=720+i*235-cam*.92+vw*.3;if(x>-260&&x<vw+260)pasar(x,AIR+34+(i%3)*18,i,W)}
 // lentera malam
 if(p>.7){const a=ramp(p,.72,.84);for(let i=0;i<26;i++){const x=3700+i*88-cam*(.8+acak(i)*.2)+vw*.2,y=AIR+26+acak(i+60)*210,b=E.tenang?0:Math.sin(E.t*1.4+i)*3;if(x<-60||x>vw+60)continue;c.globalAlpha=a*.28;bulat(x,y+b,34,'#ffb52e');c.globalAlpha=a;poly([[x-11,y+b+8],[x-8,y+b-15],[x+8,y+b-15],[x+11,y+b+8]],'#ffd257');kotak(x-15,y+b+7,30,5,'#e0453a')}c.globalAlpha=1}
 // panggung pesta
 const px=L-cam+vw*.72;if(px<vw+420){
  c.save();c.translate(px,AIR+36);const z=Math.min(1,vw/560);c.scale(z,z);
  kotak(-210,0,420,26,'#7a3b16');for(let k=0;k<14;k++)kotak(-206+k*30,26,14,12,'#4d2210');
  poly([[-168,0],[-168,-176],[168,-176],[168,0]],'#a01f45');
  for(let k=0;k<6;k++)poly([[-168+k*56,-176],[-140+k*56,-134],[-112+k*56,-176]],'#ffc93c');
  c.beginPath();c.moveTo(-190,-170);c.quadraticCurveTo(-60,-200,0,-292);c.quadraticCurveTo(60,-200,190,-170);c.closePath();c.fillStyle='#ffc93c';c.fill();
  poly([[-92,-184],[0,-262],[92,-184]],'#ff8a1f');bulat(0,-296,9,'#fff3cf');
  for(const a of[-168,154])kotak(a,-176,14,176,'#ffd98a');
  orang(-34,-4,'#ffc93c','#b9714a','mahkota',null,false);orang(34,-4,'#ffe58a','#c98056',false,null,true);
  for(let k=0;k<9;k++){const a=k/8,x=-250+a*500,y=-206+Math.sin(a*PI)*46;c.globalAlpha=.3;bulat(x,y,13,'#ffe58a');c.globalAlpha=1;bulat(x,y,5,'#fff3cf')}
  c.restore()}
 // limau
 for(const b of buah)if(b.ada){const x=b.x-cam+vw*.36,y=b.y+(E.tenang?0:Math.sin(E.t*2+b.x)*4);b.sx=x;b.sy=y;if(x<-40||x>vw+40)continue;c.globalAlpha=.35;c.beginPath();c.ellipse(x,y+13,25,6,0,0,PI*2);c.fillStyle='#fff';c.fill();c.globalAlpha=1;bulat(x,y,17,'#ff8a1f');bulat(x-5,y-6,4.5,'#ffc27a');c.beginPath();c.ellipse(x+6,y-18,9,4.5,-.5,0,PI*2);c.fillStyle='#4f9d2b';c.fill()}
 // jukung utama
 const bx=vw*.36,by=600+(E.tenang?0:Math.sin(E.t*1.7)*5),laju=Math.abs(E.ke-pos),kay=t*2+pos*150;
 const bima=clamp(ramp(p,.2,.25)-ramp(p,.4,.45)+ramp(p,.61,.66)-ramp(p,.75,.79)),z=Math.min(1,vw/520);
 c.globalAlpha=.4;for(let k=0;k<4;k++){c.beginPath();c.roundRect(bx-(210+k*46)*z-laju*900,by+40+k*9,(70-k*10)+laju*600,5,3);c.fillStyle='#fff';c.fill()}c.globalAlpha=1;
 c.save();c.translate(bx,by);c.scale(z,z);c.rotate(E.tenang?0:Math.sin(E.t*1.7+1)*.018);
 kotak(-150,-140,6,132,'#7a3b16');c.font='400 22px Caprasimo,Georgia,serif';const teks=E.nama||'Tamu',tw=Math.max(92,c.measureText(teks).width+34),kb=E.tenang?0:Math.sin(E.t*3)*5;
 poly([[-144,-138],[-144+tw,-134+kb],[-144+tw-14,-117+kb],[-144+tw,-100+kb],[-144,-98]],'#e0453a');c.fillStyle='#fff';c.textBaseline='middle';c.fillText(teks,-134,-116+kb*.5);
 tumpuk(-34,-4,'#ff8a1f','#ffc27a');const tamu=ramp(p,.75,.79);c.globalAlpha=1-tamu;orang(-84,6,'#e0457b','#b9714a',true,kay,false);c.globalAlpha=tamu;if(tamu)orang(-84,6,'#ff8a1f','#a9643f',true,kay,false);c.globalAlpha=1;
 if(bima>0){c.globalAlpha=bima;orang(88,6,'#2456c9','#a9643f',false,kay+1,true);c.globalAlpha=1}
 jukung(0,0,1,'#0b7c74','#ffc93c');c.restore();
 // hujan
 if(hujan>0){c.globalAlpha=hujan*.6;c.strokeStyle='#dcdcff';c.lineWidth=2;c.beginPath();for(let i=0;i<120;i++){const y=(acak(i+7)*900+(E.tenang?0:t*900))%900-60,x=(acak(i)*(vw+200)-y*.16+vw)%(vw+200)-60;c.moveTo(x,y);c.lineTo(x-5,y+26)}c.stroke();c.globalAlpha=1}
 // kembang api dan percik
 if(p>.965&&!E.tenang&&Math.random()<.035){const x=vw*(.15+Math.random()*.7),y=90+Math.random()*180,f=['#ffc93c','#ff6b8b','#7fe0d2','#ff8a1f'][Math.random()*4|0];for(let k=0;k<30;k++){const a=k/30*PI*2;kembang.push({x,y,u:Math.cos(a)*(70+Math.random()*50),v:Math.sin(a)*(70+Math.random()*50),n:1,f})}}
 for(const k of kembang){c.globalAlpha=Math.max(0,k.n);bulat(k.x,k.y,3.4,k.f)}for(const k of percik){c.globalAlpha=Math.max(0,k.n);bulat(k.x,k.y,4,k.f)}c.globalAlpha=1}


function ambil(b){b.ada=false;E.limau++;E.bunyi(5,.14);E.percik(b.sx,b.y,['#ffc27a','#ffffff'])}
const ulang=()=>{buah.forEach(b=>b.ada=true);E.limau=0};E.limau=0;
U.daftar('jukung',{nama:'Jukung Limau',aksi:'Dayung',langkah:.055,buka:'Naik',akhir:'Kamu sampai',jenis:'ketuk',
 gambaran:'Jukung berjalan di sungai, melewati pasar terapung, hujan, senja, lalu pesta malam',
 ajakan:'mengajakmu naik jukung ke pesta mereka.',
 bawaan:{a:'Laras',b:'Bima',ortuA:'Putri Bapak Hamdan dan Ibu Salmah',ortuB:'Putra Bapak Yusran dan Ibu Mariani',tgl:'2027-06-12',akad:'16.00 WITA',resepsi:'18.30 sampai 21.00',tempat:'Rumah Lanting Kuin',alamat:'Tepi Sungai Kuin, Banjarmasin',
  kisah:[['Pasar terapung, 2021','Bima membeli sekilo limau dari jukung Laras. Uangnya kurang seribu.'],['Besoknya ia datang lagi','Bukan buat bayar. Katanya lupa. Ia lupa setiap Minggu, selama empat bulan.'],['Lalu Bima pindah ke Yogya','Dua tahun, satu laut, dan sinyal yang hilang setiap kali hujan.'],['Sore itu ia pulang','Ia naik ke jukung dan memberi Laras cincin. Seribunya tetap belum dibayar.']]},
 css:`:root{--judul:Caprasimo,Georgia,serif;--isi:"Nunito Sans",sans-serif;--bg:#1d1747;--ink:#fffaf0;--k1:#ffc93c;--k1i:#3b2100;--k2:#ff8a1f;--k2i:#3b2100;--k3:#0b6b62;--k3i:#fffaf0;--aks:#ffc93c;--aksi:#3b2100;--kata:#2b1650;--bwh:#fff;--r:18px}#berdua{color:#ffc93c}.gelap{--kata:#fff}`,
 bab:[0,.17,.34,.5,.68,1],
 gambar(){gambar();document.documentElement.classList.toggle('gelap',E.p>.42)},
 langkahWaktu(E,d){for(const k of kembang){k.x+=k.u*d;k.y+=k.v*d;k.v+=50*d;k.n-=d*.75}kembang=kembang.filter(k=>k.n>0);if(E.p>.01)for(const b of buah)if(b.ada&&b.y<625&&Math.abs(b.sx-E.W*.42)<46)ambil(b)},
 tekan(E,x,y){const b=buah.find(b=>b.ada&&Math.hypot(b.sx-x,b.sy-y)<46);if(b)ambil(b);else E.maju(.03)},ulang});
}
