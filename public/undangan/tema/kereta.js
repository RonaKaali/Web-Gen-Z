// Tema 2: naik kereta dari siang sampai malam. Tahan tombol untuk jalan.
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,orang}=E;
U.font('family=Righteous&family=Outfit:wght@400;600;700');
const K=[[0,'#6fd0d6','#fff0c4','#4aa79a','#2f8a72','#f2c14e'],[.35,'#4bb5cf','#ffe9a8','#3f9d90','#2a7f68','#f2c14e'],[.62,'#f0587a','#ffb45e','#a2436e','#6f2d5c','#e8843c'],[.8,'#3a2a78','#e0567c','#4a2c70','#321f58','#6a3a72'],[1,'#17143f','#4a3490','#28205c','#1c1646','#33285f']];
const REL=640,JAUH=3300,B=[0,.2,.4,.6,.8,1];
const pohon=(x,y,z,f)=>{kotak(x-3*z,y-26*z,6*z,28*z,mix(f,'#000000',.3));lonjong(x,y-52*z,20*z,32*z,f)};
function stasiun(x,i,malam){const y=REL-22,akhir=i===5;
 kotak(x-230,y,460,24,'#e9d8b4');kotak(x-230,y+16,460,8,'#c7a97a');
 for(const a of[-180,-60,60,180]){kotak(x+a-5,y-176,10,176,'#0f4f5c');poly([[x+a-26,y-176],[x+a,y-146],[x+a+26,y-176]],'#0f4f5c')}
 poly([[x-236,y-174],[x-196,y-222],[x+196,y-222],[x+236,y-174]],akhir?'#ffc94d':'#e8503a');for(let k=0;k<13;k++){c.beginPath();c.arc(x-216+k*36,y-174,18,0,PI);c.fillStyle=k%2?'#fff6e0':akhir?'#ff8f5e':'#c93a2c';c.fill()}
 bulat(x,y-212,24,'#fff6e0');garis([[x,y-226],[x,y-212],[x+9,y-207]],'#0f4f5c',4);
 kotak(x+76,y-122,92,58,'#0f4f5c',6);kotak(x+81,y-117,82,48,'#fff6e0',4);c.fillStyle='#0f4f5c';c.font='400 15px '+E.huruf;c.textAlign='center';c.textBaseline='middle';c.fillText(akhir?'PESTA':'PERON '+i,x+122,y-93);
 kotak(x-160,y-34,80,7,'#8a4b2a');kotak(x-152,y-28,6,28,'#8a4b2a');kotak(x-94,y-28,6,28,'#8a4b2a');
 if(malam>0)for(const a of[-120,120])E.cahaya(x+a,y-150,95,'#ffd98a',.55*malam);
 if(akhir){for(let k=0;k<12;k++){const u=k/11,bx=x-190+u*380,by=y-160+Math.sin(u*PI)*34;bulat(bx,by,5,['#ff5a7a','#ffd257','#fff'][k%3])}E.pengantin(x-16,y,.86)}
 else{const O=[,[{baju:'#ffc94d',rambut:'panjang',gaun:true}],[{baju:'#ffc94d',rambut:'panjang',gaun:true},{baju:'#1f6f8b'}],[{baju:'#1f6f8b',lambai:1}],[{baju:'#ff6f91',rambut:'panjang',gaun:true,bunga:true},{baju:'#33264a',hadap:-1}]][i];O.forEach((o,k)=>orang(x-40+k*62,y,.8,o))}}
function gerbong(x,y,w,malam,ada){kotak(x,y-128,w,108,'#fff3d6',14);kotak(x,y-62,w,30,'#e8503a');kotak(x-4,y-136,w+8,16,'#0f4f5c',8);kotak(x,y-26,w,10,'#0f4f5c');
 const n=Math.floor((w-20)/62);for(let k=0;k<n;k++){const a=x+16+k*62;kotak(a,y-114,46,44,malam>.1?mix('#8fd6dc','#ffd98a',malam):'#8fd6dc',8);if(ada[k]){c.save();c.beginPath();c.roundRect(a,y-114,46,44,8);c.clip();orang(a+23,y+4,.68,ada[k]);c.restore()}}
 for(const a of[x+30,x+66,x+w-66,x+w-30])roda(a,y-10,15)}
function roda(x,y,r){bulat(x,y,r,'#1b2433');bulat(x,y,r*.62,'#e9d8b4');const a=E.p*JAUH/r;for(let k=0;k<3;k++)garis([[x+Math.cos(a+k*PI/3)*r*.62,y+Math.sin(a+k*PI/3)*r*.62],[x-Math.cos(a+k*PI/3)*r*.62,y-Math.sin(a+k*PI/3)*r*.62]],'#1b2433',2.5)}
U.daftar('kereta',{nama:'Kereta Senja',aksi:'Tahan untuk jalan',jenis:'tahan',laju:.075,langkah:.05,luwes:4,buka:'Naik kereta',ajakan:'menunggumu di stasiun terakhir.',akhir:'Stasiun terakhir',penutup:'Pintu dibuka di sebelah kiri. Pengantinnya sudah berdiri di peron.',
 gambaran:'Kereta melaju dari siang sampai malam dan singgah di empat stasiun',
 bawaan:{a:'Naya',b:'Raka',ortuA:'Putri Bapak Surya dan Ibu Lestari',ortuB:'Putra Bapak Anton dan Ibu Wulan',tgl:'2027-09-18',akad:'09.00 WIB',resepsi:'11.00 sampai 14.00',tempat:'Gudang Kereta Lama',alamat:'Jalan Stasiun, Malang',
  kisah:[['Peron 1, 2019','Naya ketinggalan kereta pukul 06.10. Raka juga, tapi ia sengaja.'],['Peron 2, satu bangku','Dua kopi, satu roti, dan obrolan yang membuat kereta berikutnya lewat begitu saja.'],['Peron 3, tiga tahun','Raka dinas di luar kota. Setiap Jumat malam ia pulang dengan kereta terakhir.'],['Peron 4, pakai jas','Penumpang lain ikut bertepuk tangan. Naya bilang ya sebelum pintunya tertutup.']]},
 css:`:root{--judul:Righteous,Georgia,sans-serif;--isi:Outfit,sans-serif;--bg:#0f4f5c;--ink:#fff3d6;--k1:#fff3d6;--k1i:#123c47;--k2:#e8503a;--k2i:#fff;--k3:#ffc94d;--k3i:#3b2100;--aks:#e8503a;--aksi:#fff;--kata:#123c47;--bwh:#fff;--r:12px}.gelap{--kata:#fff}#kapan div,#tempat{position:relative}#kapan div+div::before{content:"";position:absolute;left:0;top:10px;bottom:10px;border-left:4px dotted #fff3d6}#kapan{-webkit-mask:radial-gradient(circle 13px at 50% 0,#0000 98%,#000) 0 0/100% 51% no-repeat,radial-gradient(circle 13px at 50% 100%,#0000 98%,#000) 0 100%/100% 51% no-repeat}@media(max-width:480px){#kapan{-webkit-mask:none}#kapan div+div::before{left:10px;right:10px;top:0;bottom:auto;border:0;border-top:4px dotted #fff3d6}}`,
 gambar(){const p=E.p,W=E.W,t=E.t,cam=p*JAUH,[a,b,f1,f2,f3]=E.warnai(K,p),malam=ramp(p,.66,.9);
  E.langit(a,b,560);document.documentElement.classList.toggle('gelap',p>.5);
  if(malam)for(let i=0;i<60;i++){c.globalAlpha=malam*(.4+.6*acak(i+9));bulat(acak(i)*W,200+acak(i+50)*200,1.6,'#fff')}c.globalAlpha=1;
  const sy=310+Math.pow(p,1.5)*330;c.globalAlpha=1-ramp(p,.7,.8);bulat(W*.74,sy,62,p<.45?'#fff8dd':'#ffe08a');c.globalAlpha=1;
  if(malam){c.globalAlpha=malam;bulat(W*.82,300,30,'#fff3cf');bulat(W*.82-12,293,27,mix(a,b,.5));c.globalAlpha=1}
  for(let i=0;i<6;i++){const x=((i*290-cam*.07-t*4)%1740+1740)%1740-160,y=265+acak(i)*90;c.globalAlpha=.75-.45*malam;for(const[q,r]of[[0,20],[26,28],[58,20]])bulat(x+q,y-(r>22?8:0),r,'#fff');kotak(x-4,y-2,66,22,'#fff',10);c.globalAlpha=1}
  c.save();c.translate(0,-78);
  const bukit=(k,y,A,l,f)=>{c.beginPath();c.moveTo(0,900);for(let x=0;x<=W+16;x+=16){const u=(x+cam*k)*l;c.lineTo(x,y-Math.sin(u)*A-Math.sin(u*2.3+1)*A*.45)}c.lineTo(W+16,900);c.lineTo(0,900);c.fillStyle=f;c.fill()};
  bukit(.12,470,46,.0062,mix(f1,b,.35));bukit(.25,520,30,.009,f1);
  for(let i=0;i<26;i++){const x=i*150-cam*.4+40;if(x>-60&&x<W+60)pohon(x,560,.8+acak(i)*.5,mix(f2,f1,.4))}
  kotak(0,552,W,120,f2);for(let i=0;i<60;i++){const x=i*70-(cam*.55)%70*1-60;poly([[x,556],[x+22,556],[x-10,620],[x-44,620]],mix(f2,f3,.45))}
  const x0=W*.5;for(let i=0;i<22;i++){const x=i*230-cam+80;if(x<-40||x>W+40)continue;kotak(x,430,7,200,mix(f2,'#1b2433',.6));kotak(x-22,446,50,6,mix(f2,'#1b2433',.6));garis([[x,448],[x+115,470],[x+230,448]],mix(f2,'#1b2433',.5),1.6)}
  const z=Math.min(1,W/620);for(let i=1;i<6;i++){const x=x0+B[i]*JAUH-cam;if(x>-300&&x<W+300)stasiun(x,i,malam)}
  kotak(0,REL,W,260,mix(f2,'#2b1a30',.45));for(let i=0;i<Math.ceil(W/34)+2;i++)kotak(i*34-cam%34,REL+4,18,12,'#5a3a2a');kotak(0,REL,W,6,'#cfd4da');
  // kereta di jalur depan
  const y=REL+92;kotak(0,y+4,W,170,mix(f2,'#1b1326',.6));for(let i=0;i<Math.ceil(W/42)+2;i++)kotak(i*42-(cam*1.05)%42,y+6,24,14,'#6b452f');kotak(0,y+2,W,7,'#e4e8ec');
  c.save();c.translate(x0,y+4);const g=.8*Math.min(1,W/470);c.scale(g,g);const goy=(E.ke-E.p)>.0005?Math.sin(t*22)*1.4:0;c.translate(0,goy);
  gerbong(-620,0,330,malam,[0,{baju:'#7a4fb5'},{baju:'#2f9d6a',rambut:'hijab',warna:'#ffd9a0'},{baju:'#ff8f5e'}]);
  gerbong(-276,0,268,malam,[p>.42&&p<.9?{baju:'#1f6f8b'}:0,{baju:'#e0457b',rambut:'panjang'},{baju:'#ffc94d'}]);
  kotak(-8,-16,16,6,'#1b2433');
  kotak(8,-150,86,130,'#e8503a',10);kotak(0,-160,102,16,'#0f4f5c',8);kotak(24,-134,50,46,malam>.1?'#ffd98a':'#8fd6dc',8);
  kotak(80,-104,150,76,'#0f4f5c',20);kotak(104,-108,10,84,'#ffc94d');kotak(168,-108,10,84,'#ffc94d');bulat(230,-66,30,'#143f4a');bulat(236,-66,17,'#ffe9a8');if(malam)E.cahaya(250,-66,170,'#ffe9a8',.6*malam);
  kotak(188,-146,26,44,'#143f4a');kotak(182,-154,38,12,'#ffc94d',4);bulat(140,-108,16,'#ffc94d');poly([[214,-26],[262,2],[214,2]],'#e8503a');
  roda(46,-14,26);roda(118,-10,18);roda(162,-10,18);roda(206,-10,18);garis([[46,-14+Math.sin(cam/26)*10],[162,-10]],'#e9d8b4',6);
  E.bendera(20,-214,'#ffc94d','#3b2100',1);kotak(14,-216,6,62,'#6b452f');
  for(let i=0;i<9;i++){const k=((t*.5+i/9)%1),v=clamp((E.ke-E.p)*30,.25,1);c.globalAlpha=(1-k)*.8;bulat(200-k*210*v,-170-k*110,12+k*30,'#fff6e0')}c.globalAlpha=1;c.restore();c.restore()}});
}
