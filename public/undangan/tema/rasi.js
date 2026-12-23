// Tema 4: menyambung bintang menjadi satu rasi
{
const E=U.E,{c,clamp,ramp,mix,acak,PI,bulat,kotak,poly,garis,lonjong,orang}=E,N=12;
U.font('family=Italiana&family=Jost:wght@400;500;600');
const titik=i=>{const a=i/N*PI*2-PI/2,x=16*Math.pow(Math.sin(a+PI/2),3),y=-(13*Math.cos(a+PI/2)-5*Math.cos(2*(a+PI/2))-2*Math.cos(3*(a+PI/2))-Math.cos(4*(a+PI/2)));const z=Math.min(E.W*.021,9.6);return[E.W/2+x*z+(acak(i+3)-.5)*12,412+y*z+(acak(i+8)-.5)*10]};
const bintang=(x,y,r,f)=>{c.beginPath();for(let k=0;k<8;k++){const a=k*PI/4,q=k%2?r*.28:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=f;c.fill()};
U.daftar('rasi',{nama:'Rasi Kita',aksi:'Sambungkan',jenis:'ketuk',langkah:1/N,luwes:5,buka:'Lihat langit',ajakan:'menulis namamu di langit malam mereka.',akhir:'Rasinya lengkap',penutup:'Dua belas bintang, satu bentuk. Undangannya ada di bawah langit ini.',
 gambaran:'Langit malam dengan dua belas bintang yang disambung menjadi bentuk hati',nada:[329.63,392,493.88,587.33,659.25,783.99],alat:'sine',gema:1.8,tempo:520,lagu:[0,null,2,4,null,3,1,null,2,null,5,4,null,2,0,null],
 bab:[0,.18,.42,.62,.82,1],
 bawaan:{a:'Selma',b:'Arga',ortuA:'Putri Bapak Irwan dan Ibu Dewi',ortuB:'Putra Bapak Hendra dan Ibu Maya',tgl:'2027-08-14',akad:'16.00 WITA',resepsi:'19.00 sampai 21.30',tempat:'Halaman Observatorium',alamat:'Kupang, Nusa Tenggara Timur',
  kisah:[['Bintang pertama','Kami berkenalan saat mati lampu satu kompleks. Hanya langit yang menyala.'],['Lalu saling menunjuk','Arga hafal nama rasi. Selma diam-diam mencari kesalahannya.'],['Pernah berjauhan','Beda pulau, beda jam. Kami janjian melihat bulan pada waktu yang sama.'],['Satu titik lagi','Arga menggambar rasi baru di kertas, lalu bertanya. Selma menambahkan satu garis.']]},
 css:`:root{--judul:Italiana,Georgia,serif;--isi:Jost,sans-serif;--bg:#2a1a52;--ink:#ffeede;--k1:#46307a;--k1i:#ffeede;--k2:#ffb7a8;--k2i:#2a1a52;--k3:#1b1038;--k3i:#ffeede;--aks:#ffb7a8;--aksi:#2a1a52;--kata:#ffeede;--r:30px}#kata h1{font-size:clamp(46px,min(14vw,11svh),104px)}#kata h2{font-size:clamp(30px,min(8.4vw,6svh),56px)}#berdua{font-size:clamp(50px,13vw,100px)}#isi{background:radial-gradient(circle at 12% 9%,#ffeede 0 1.5px,#0000 2px) 0 0/83px 97px,radial-gradient(circle at 60% 60%,#ffb7a8 0 1px,#0000 1.6px) 0 0/131px 113px,#2a1a52}`,
 tekan(E,x,y){const i=Math.round(E.ke*N);if(i>=N)return;const[a,b]=titik(i);if(Math.hypot(a-x,b-y)<64){E.ke=(i+1)/N;E.bunyi(i,.16);E.percik(a,b,['#ffeede','#ffb7a8'],10)}},
 gambar(){const p=E.p,W=E.W,t=E.t;E.langit('#150b30','#6a3b86',800);E.cahaya(W*.5,760,520,'#ff9d8a',.55);
  c.save();c.translate(W*.5,900);c.rotate(-.05+p*.16);for(let i=0;i<210;i++){const r=120+acak(i)*1000,a=acak(i+77)*PI*2,k=.35+.65*Math.abs(Math.sin(t*.9+i));c.globalAlpha=k*.85;bulat(Math.cos(a)*r,Math.sin(a)*r,.7+acak(i+5)*1.5,i%7?'#ffeede':'#ffb7a8')}
  c.globalAlpha=.09;for(let i=0;i<26;i++)lonjong(-700+i*56,-420-i*13+Math.sin(i)*30,120,46,'#e9c6ff',-.3);c.restore();c.globalAlpha=1;
  const n=p*N,ki=Math.floor(n+.001),pecah=n-ki,h=ramp(p,.96,1);
  if(h){c.beginPath();for(let i=0;i<N;i++)c.lineTo(...titik(i));c.closePath();c.fillStyle=`rgba(255,183,168,${.26*h})`;c.fill();E.cahaya(W/2,420,230,'#ffb7a8',.45*h)}
  for(let i=0;i<ki+1&&i<=N;i++){if(i===0)continue;const A=titik(i-1),B=titik(i%N),k=i<=ki?1:pecah;if(i===ki+1&&pecah<=0)break;garis([A,[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k]],'rgba(255,238,222,.85)',2)}
  if(ki<N&&pecah>0&&ki>0){const A=titik(ki-1),B=titik(ki);garis([A,[A[0]+(B[0]-A[0])*pecah,A[1]+(B[1]-A[1])*pecah]],'rgba(255,238,222,.85)',2)}
  if(ki>=N)garis([titik(N-1),titik(0)],'rgba(255,238,222,.85)',2);
  for(let i=0;i<N;i++){const[x,y]=titik(i),ny=i<ki,lanjut=i===Math.round(E.ke*N)&&E.buka;if(ny){E.cahaya(x,y,34,'#fff2d8',.7);bintang(x,y,15,'#fff8ea')}else{if(lanjut){const k=E.tenang?.5:(t*.9)%1;c.globalAlpha=1-k;c.beginPath();c.arc(x,y,12+k*28,0,PI*2);c.strokeStyle='#ffb7a8';c.lineWidth=3;c.stroke();c.globalAlpha=1;bintang(x,y,15,'#ffb7a8')}else{c.globalAlpha=.75;bintang(x,y,8,'#d9c2ff');c.globalAlpha=1}}}
  // bukit dan teleskop
  c.beginPath();c.moveTo(0,800);c.lineTo(0,650);c.quadraticCurveTo(W*.3,585,W*.55,612);c.quadraticCurveTo(W*.8,645,W,605);c.lineTo(W,800);c.fillStyle='#3a2063';c.fill();
  c.beginPath();c.moveTo(0,800);c.lineTo(0,700);c.quadraticCurveTo(W*.5,598,W,690);c.lineTo(W,800);c.fillStyle='#150b30';c.fill();
  for(let i=0;i<W/9;i++){const x=i*9,y=700-Math.sin(x/W*PI)*46;garis([[x,y+4],[x+Math.sin(i+t)*2,y-7-acak(i)*9]],'#150b30',2)}
  const x=W/2,y=655;c.save();c.translate(x-92,y+4);garis([[0,-34],[-16,0]],'#ffb7a8',4);garis([[0,-34],[14,0]],'#ffb7a8',4);c.rotate(-.75);kotak(-20,-42,66,15,'#ffeede',4);kotak(40,-45,12,21,'#ffb7a8',3);c.restore();
  orang(x-22,y+8,.6,{baju:'#ffb7a8',rambut:'panjang',gaun:true});orang(x+18,y+8,.62,{baju:'#7f5fc0',bawah:'#2a1a52',hadap:-1,lambai:p>.9?1:0});
  c.font='500 17px Jost,sans-serif';c.textAlign='center';c.fillStyle='#ffeede';c.globalAlpha=ramp(p,.02,.1);c.fillText('Rasi '+(E.nama||'Tamu'),W/2,682);c.globalAlpha=1}});
}
