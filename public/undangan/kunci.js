// Undangan privat. Isi undangan dan fotonya tersimpan terenkripsi, dan hanya terbuka dengan kunci di tautan tiap tamu.
// Kunci ada di belakang tanda # sehingga tidak pernah dikirim ke server. Berkasnya dibuat oleh alat/undangan-privat.mjs.
window.Kunci=(()=>{
const tulisan=new TextEncoder(),baca=new TextDecoder(),b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pakai=k=>crypto.subtle.importKey('raw',k,'AES-GCM',false,['decrypt']);
const buka=(k,b,slug)=>crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:tulisan.encode(slug)},k,b.slice(12));
const kode=()=>(/^#k=([a-z2-7]{26})$/.exec(location.hash)||[])[1];
// Mengembalikan data undangan, dengan nama tamu dari tautannya. Melempar 'privat' (tanpa kunci) atau 'salah' (kunci tidak cocok).
async function data(slug,p){
 addEventListener('hashchange',()=>location.reload());
 const t=kode();if(!t)throw 'privat';
 const dasar=await crypto.subtle.importKey('raw',tulisan.encode(t),'HKDF',false,['deriveBits']);
 const turun=async(i,n)=>new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:tulisan.encode(slug),info:tulisan.encode(i)},dasar,n));
 const id=[...await turun('um-id',64)].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(!Object.hasOwn(p.tamu,id))throw 'salah';
 try{
  const {k,n}=JSON.parse(baca.decode(await buka(await pakai(await turun('um-kunci',256)),b64(p.tamu[id]),slug))),kunci=await pakai(b64(k));
  const d=JSON.parse(baca.decode(await buka(kunci,b64(p.isi),slug)));
  const foto=(await Promise.all(Array.from({length:p.foto||0},async(_,i)=>{try{const r=await fetch(`pasangan/${slug}/${i+1}.bin`);if(!r.ok)return null;return URL.createObjectURL(new Blob([await buka(kunci,new Uint8Array(await r.arrayBuffer()),slug)],{type:'image/jpeg'}))}catch{return null}}))).filter(Boolean);
  return{...d,tema:p.tema,untuk:n,foto:[],fotoPrivat:foto};
 }catch{throw 'salah'}
}
function layar(sebab,tema){
 const el=(t,a,...k)=>{const e=Object.assign(document.createElement(t),a);e.append(...k);return e};
 document.title='Undangan ini privat';
 document.head.append(el('link',{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Figtree:wght@400;700&display=swap'}),el('style',{textContent:`html,body{height:100%}body{margin:0;display:grid;place-items:center;min-height:100svh;background:#0e3d43;color:#fff;font:400 17px/1.55 Figtree,system-ui,sans-serif;text-align:center;overflow-x:hidden}
#latar{position:fixed;inset:-40px;background:#0e3d43 50% 50%/cover;filter:blur(26px) brightness(.5)}
#terkunci{position:relative;max-width:350px;padding:40px 24px}#terkunci svg{width:104px;height:104px;display:block;margin:0 auto 26px}
#terkunci h1{font:400 clamp(36px,10.5vw,46px)/1.04 "Bagel Fat One",Georgia,sans-serif;margin:0 0 16px;text-wrap:balance;color:#ffd98a}#terkunci p{margin:0 0 14px;text-wrap:pretty}#terkunci small{display:block;margin-top:34px;font-size:14px}#terkunci a{color:inherit;font-weight:700}`}));
 const l=el('div',{id:'latar'});if(/^[a-z]+$/.test(tema||''))l.style.backgroundImage=`url("thumb/${tema}.jpg")`;
 const m=el('main',{id:'terkunci'});m.innerHTML='<svg viewBox="0 0 104 104" aria-hidden="true"><path d="M32 48V34a20 20 0 0 1 40 0v14" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><rect x="18" y="44" width="68" height="52" rx="16" fill="#f59e0b"/><path d="M52 83 39.500 70.500a8 8 0 0 1 12.500-9.500 8 8 0 0 1 12.500 9.500z" fill="#0e3d43"/></svg>';
 m.append(el('h1',{},'Undangan ini privat'),...(sebab==='salah'
  ?[el('p',{},'Tautan ini tidak cocok, atau sudah diganti oleh pengantinnya.'),el('p',{},'Minta pengantin mengirim ulang tautan atas namamu.')]
  :[el('p',{},'Undangan ini hanya terbuka lewat tautan pribadi yang dikirim pengantin kepada setiap tamu.'),el('p',{},'Tautanmu hilang? Minta pengantin mengirim ulang tautan atas namamu.')]),
  el('small',{},'Dibuat oleh ',el('a',{href:'/undangan/index.html',target:'_top'},'Undang Mengundang')));
 document.body.replaceChildren(l,m);document.body.removeAttribute('style');
}
return{data,layar}})();
