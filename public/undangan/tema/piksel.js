// Tema 9: permainan piksel, berlari berdua menuju pelaminan
{
const E=U.E,{clamp,ramp,mix,acak,PI}=E,P=5,HT=160;
U.font('family=Press+Start+2P&family=VT323');
const cv=document.createElement('canvas'),g=cv.getContext('2d');cv.height=HT;
const S={
 a:['...hhhhhh...','..hhhhhhhh..','..hhssssshh.','..hssksskh..','..hssssssh..','..hhssssshh.','...hdddddh..','..ddddddddd.','..sdddddds..','..sdddddds..','...ddwwdd...','..dddddddd..','.dddddddddd.'],
 b:['...hhhhhh...','..hhhhhhhh..','..hhsssssh..','..hssksks...','...ssssss...','...sssss....','...bbbbb....','..bbbwbbbb..','.sbbbwbbbbs.','.sbbbwbbbbs.','...bbbbbb...','...nnnnnn...','...nnnnnn...'],
 v:['....ww......','..wwwwww....','.wwwwwwww...','.wwsssswww..','.wsksksww...','.wsssssww...','..wwwwwwww..','..wwyywww...','.swwwwwwws..','.swwwwwwws..','..wwwwwww...','.wwwwwwwww..','wwwwwwwwwww.','wwwwwwwwwww.','wwwwwwwwwww.','............'],
 p:['...nnnnnn...','...nnnnnn...','..hhssssss..','..hssksks...','...ssssss...','...sssss....','...wwwww....','..wwwywwww..','.swwwywwwws.','.swwwywwwws.','...wwwwww...','...nnnnnn...','...nn..nn...','...nn..nn...','...nn..nn...','...kk..kk...'],
 l:['.rr..rr.','rrrrrrrr','rwrrrrrr','rrrrrrrr','.rrrrrr.','..rrrr..','...rr...']};
const kaki=[['...ss..ss...','...ss..ss...','...kk..kk...'],['..ss....ss..','.ss......ss.','.kk......kk.'],['....ssss....','....ssss....','....kkkk....']];
const W1={h:'#3a1c2e',s:'#f0b080',k:'#2a1430',d:'#ff4f7b',w:'#ffffff',b:'#2f7cf0',n:'#2b2f63',y:'#ffd23d',r:'#ff3b5c'};
const sp=(n,x,y,gt)=>{const D=Array.isArray(n)?n:S[n];x=Math.round(x);y=Math.round(y);D.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.'){g.fillStyle=(gt&&gt[r[i]])||W1[r[i]];g.fillRect(x+i,y+j,1,1)}})};
const k=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
let vy=0,ny=0,L=1500,muka=0;const TN=126,HATI=Array.from({length:14},(_,i)=>110+i*98);
const Z=[[0,'#5fd4ff','#c8f4ff','#46c96a','#2f9a55'],[.3,'#5fd4ff','#c8f4ff','#46c96a','#2f9a55'],[.5,'#5145c9','#ffb0d0','#e8a04a','#b8703a'],[.74,'#c93a5c','#ffe08a','#d86a8a','#9a3f6f'],[1,'#22185c','#6a4ad0','#4a6fe0','#2f3f9a']];
U.daftar('piksel',{nama:'Level Terakhir',aksi:'Lompat',jenis:'ketuk',langkah:.05,luwes:3,buka:'Mulai',ajakan:'butuh satu pemain lagi di level terakhir.',akhir:'Level selesai',penutup:'Hadiahnya makan gratis di pelaminan. Undangannya ada di bawah.',
 gambaran:'Permainan piksel, dua tokoh berlari dan melompat mengambil hati sampai ke pelaminan',alat:'square',gema:.18,tempo:170,nada:[329.63,392,440,493.88,587.33,659.25],lagu:[0,2,4,2,5,4,2,null,1,3,4,3,5,3,1,null],
 bawaan:{a:'Gita',b:'Aldi',ortuA:'Putri Bapak Ruli dan Ibu Santi',ortuB:'Putra Bapak Eko dan Ibu Desi',tgl:'2027-12-18',akad:'15.00 WIB',resepsi:'18.00 sampai 21.00',tempat:'Arena Kota Tua',alamat:'Surabaya, Jawa Timur',
  kisah:[['Level 1: warnet','Bilik 7 dan bilik 8. Gita menang terus, Aldi datang terus.'],['Level 2: satu tim','Mulai main berdua. Kalah bersama ternyata lebih seru.'],['Level 3: bos besar','Skripsi, kerja shift malam, dan dompet kosong. Nyawa tinggal satu.'],['Level 4: item langka','Aldi menukar konsolnya dengan sebuah cincin. Gita menekan tombol setuju.']]},
 css:`:root{--judul:"Press Start 2P",monospace;--isi:VT323,monospace;--bg:#22185c;--ink:#fff;--k1:#ffd23d;--k1i:#22185c;--k2:#ff4f7b;--k2i:#fff;--k3:#2f9a55;--k3i:#fff;--aks:#ff4f7b;--aksi:#fff;--kata:#22185c;--bwh:#fff;--r:0px}body{font-size:22px;line-height:1.3}button,input{font-size:22px}h1,h2,h3{line-height:1.35}#kata h1{font-size:clamp(23px,min(6.8vw,5svh),54px)}#kata h2{font-size:clamp(15px,min(4.2vw,3svh),28px)}#kata p{font-size:clamp(20px,2.9svh,27px);line-height:1.15}#tanda,footer{font-size:17px}#lewat{font-size:19px}#berdua{font-size:clamp(22px,6vw,46px);color:#ffd23d}#sapa{font-size:23px}#keluarga b{font-size:24px}#kapan b,#tempat b{font-size:clamp(15px,3.6vw,22px);line-height:1.5}#jawab h3{font-size:17px}button:not(#lewat,#ulang){box-shadow:inset -4px -4px 0 #0003,inset 4px 4px 0 #fff5!important}.malam{--kata:#fff}#gambar{image-rendering:pixelated}`,
 aksiTombol(E){if(ny>=0){vy=-150}E.maju(.05)},tekan(E){this.aksiTombol(E);E.bunyi(Math.round(E.ke*20),.09)},
 langkahWaktu(E,d){vy+=420*d;ny=Math.min(0,ny+vy*d);if(ny===0&&vy>0)vy=0},
 gambar(){const c=E.c,p=E.p,t=E.t,w=Math.ceil(E.W/P)+1;if(cv.width!==w)cv.width=w;g.imageSmoothingEnabled=false;const cam=p*L,[a,b,r1,r2]=E.warnai(Z,p),malam=ramp(p,.8,.95);document.documentElement.classList.toggle('malam',p>.5&&p<.62||p>.78);
  for(let i=0;i<10;i++)k(0,i*13,w,13,mix(a,b,i/9));if(malam)for(let i=0;i<40;i++)if((i+Math.floor(t*2))%7)k(acak(i)*w,42+acak(i+30)*60,1,1,'#fff');
  if(malam<1){k(w*.76-7,48,14,18,'#fff6c0');k(w*.76-9,50,18,14,'#fff6c0')}
  for(let i=0;i<7;i++){const x=((i*70-cam*.1-t*2)%490+490)%490-40,y=50+Math.floor(acak(i)*22);k(x,y,24,5,'#fff');k(x+4,y-4,14,4,'#fff');k(x+8,y-7,6,3,'#fff')}
  for(let i=0;i<16;i++){const x=i*62-cam*.25;if(x<-60||x>w)continue;const h=22+Math.floor(acak(i)*20);for(let j=0;j<h;j+=3)k(x+j*.9,TN-j,Math.max(4,56-j*1.8),3,mix(r1,b,.45))}
  // warnet, gedung, dan pohon
  for(let i=0;i<30;i++){const x=i*58-cam*.6+30;if(x<-40||x>w)continue;if(i%3===0){const h=26+Math.floor(acak(i)*18);k(x,TN-h,26,h,mix(['#e8604a','#6a5ae0','#2f9a9a'][i%9/3|0],b,.22));for(let u=0;u<3;u++)for(let v=0;v<Math.floor(h/9);v++)k(x+4+u*7,TN-h+4+v*9,4,5,malam||i%2?'#ffe27a':'#d8f4ff')}else{k(x+6,TN-16,3,16,'#7a4a2a');k(x,TN-27,15,12,r2);k(x+3,TN-31,9,4,r2);k(x+3,TN-25,3,3,mix(r2,'#ffffff',.3))}}
  k(0,TN,w,HT-TN,'#8a5230');k(0,TN,w,6,r1);k(0,TN+6,w,2,r2);for(let i=0;i<w/8+2;i++){const x=i*8-(cam%8);k(x,TN+6,4,3,r1);if((i+Math.floor(cam/8))%3===0)k(x+2,TN+14,5,3,'#6e3f24');if((i+Math.floor(cam/8))%4===1)k(x,TN+23,6,3,'#a86a40')}
  const X=Math.round(w*.4);
  for(const h of HATI){const x=h-cam+X;if(x<-10||x>w+10||h<cam+4)continue;sp('l',x,TN-46+Math.round(Math.sin(t*3+h)*2))}
  // pelaminan
  const f=Math.round(L-cam+w*.56);if(f<w+70){k(f-30,TN-6,62,6,'#ffd23d');k(f-30,TN-62,4,56,'#fff');k(f+28,TN-62,4,56,'#fff');k(f-34,TN-68,70,7,'#ff4f7b');for(let i=0;i<6;i++)k(f-32+i*11,TN-61,6,4,i%2?'#ffd23d':'#fff');k(f-19,TN-78,40,10,'#ff4f7b');k(f-8,TN-86,18,8,'#ffd23d');for(let i=0;i<6;i++)k(f-26,TN-56+i*9,2,5,'#46c96a');sp('v',f-12,TN-22);sp('p',f+3,TN-22);k(f-52,TN-50,2,50,'#fff');k(f-50,TN-50,14,9,'#ff3b5c')}
  // pemain
  const jln=E.ke-p>.002,fr=ny<0?1:jln?1+Math.floor(t*10)%2:0,ak=ramp(p,.94,.99);if(ak<1){const y=TN-16+Math.round(ny);sp([...S.a,...kaki[fr]],X-20-ak*6,y);sp([...S.b,...kaki[(fr+(fr?1:0))%3]],X-4-ak*6,TN-16+Math.round(ny*.9))}else{sp([...S.a.map(r=>r.replace(/h/g,'n')),...kaki[0]],Math.round(w*.56)-46,TN-16,{d:'#ff8f2a'})}
  c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,cv.width*P,800);c.imageSmoothingEnabled=true;
  const n=HATI.filter(h=>h<cam+4).length;c.font='400 13px "Press Start 2P",monospace';c.textBaseline='middle';c.textAlign='left';c.fillStyle='#fff';
  c.fillText((E.nama||'TAMU').toUpperCase().slice(0,12),16,777-90+0);c.textAlign='right';c.fillText('HATI '+String(n).padStart(2,'0'),E.W-16,777-90)}});
}
