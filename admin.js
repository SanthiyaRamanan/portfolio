import {connect,esc as e} from './db.js';
import {firebaseConfig} from './config.js';
import seed from './data.js';
const root=document.querySelector('#app');
if(!firebaseConfig.apiKey){root.textContent='Add your Firebase config in config.js first.';throw 0}
const {app,f,ref}=await connect();
const A=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');
const auth=A.getAuth(app);let d,dirty=false,tab='profile',open=-1;
const long=['about','bio','desc','highlights','items'];
const names={desc:'Description',org:'Organisation',cgpa:'CGPA',github:'GitHub link',demo:'Live demo link',link:'Certificate link',tech:'Tech stack (comma separated)',items:'Skills (comma separated)',highlights:'Highlights (one per line)',status:'Status (e.g. Ongoing)',bio:'Short intro',about:'About me',linkedin:'LinkedIn link',hackerrank:'HackerRank link',instagram:'Instagram link'};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const field=(x,i,q)=>{const at=`data-i="${i}" data-q="${q}"`,label=names[q]||cap(q);
 if(q==='image')return `<div class="wide"><span>Image</span><div class="pic">${x.image?`<img src="${e(x.image)}" alt=""><button class="danger" data-a="noimg" data-i="${i}">Remove image</button>`:''}<input type="file" accept="image/*" ${at}></div></div>`;
 return long.includes(q)?`<label class="wide">${label}<textarea rows="${q==='about'?6:3}" ${at}>${e(x[q])}</textarea></label>`:`<label>${label}<input ${at} value="${e(x[q])}"></label>`};
function draw(msg=''){
 const list=d[tab]??=[],single=tab==='profile',keys=Object.keys(seed[tab][0]);
 const fields=(x,i)=>`<div class="fields">${keys.map(q=>field(x,i,q)).join('')}</div>`;
 root.innerHTML=`<aside><div class="bar"><h1>Portfolio Admin</h1><button class="burger" data-a="menu" aria-label="Menu" aria-controls="menu" aria-expanded="false"><i></i><i></i><i></i></button></div><nav id="menu">${Object.keys(seed).map(k=>`<button data-tab="${k}" class="${k===tab?'on':''}">${cap(k)}${k==='profile'?'':`<small>${(d[k]||[]).length}</small>`}</button>`).join('')}<a href="index.html" target="_blank">View website</a><button data-a="out">Sign out</button></nav></aside>
 <main><header><h2>${cap(tab)}</h2><span id="msg" role="status">${msg||(dirty?'Unsaved changes':'')}</span>${single?'':'<button data-a="add">+ Add new</button>'}<button class="primary" data-a="save">Save changes</button></header>
 ${single?`<section>${fields(list[0],0)}</section>`:list.length?list.map((x,i)=>`<section><div class="row"><button class="title" data-a="toggle" data-i="${i}" aria-expanded="${i===open}">${e(x.title||'Untitled')}<small>${e(x.org||x.status||'')}</small></button><button data-a="up" data-i="${i}" aria-label="Move up">↑</button><button data-a="down" data-i="${i}" aria-label="Move down">↓</button><button data-a="toggle" data-i="${i}">${i===open?'Close':'Edit'}</button><button class="danger" data-a="delete" data-i="${i}">Delete</button></div>${i===open?fields(x,i):''}</section>`).join(''):'<p>Nothing here yet. Use Add new.</p>'}</main>`;
}
const shrink=async file=>{const b=await createImageBitmap(file),s=Math.min(1,700/b.width),c=document.createElement('canvas');c.width=b.width*s;c.height=b.height*s;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.65)};
const touched=()=>{dirty=true;const m=root.querySelector('#msg');if(m)m.textContent='Unsaved changes'};
root.addEventListener('input',async v=>{const t=v.target,{i,q}=t.dataset;if(!q)return;
 if(t.type==='file'){if(!t.files[0])return;d[tab][i][q]=await shrink(t.files[0]);dirty=true;return draw()}
 d[tab][i][q]=t.value;touched()});
root.addEventListener('click',async v=>{const b=v.target.closest('button');if(!b)return;
 if(b.dataset.tab){tab=b.dataset.tab;open=-1;return draw()}
 const {a,i}=b.dataset,n=+i,L=d?.[tab];if(!a)return;v.preventDefault();
 if(a==='menu'){b.setAttribute('aria-expanded',b.closest('aside').classList.toggle('menu-open'));return}
 if(a==='out')return A.signOut(auth);
 if(a==='save'){if(new Blob([JSON.stringify(d)]).size>900000)return draw('Too many images. Remove a few.');
  try{await f.setDoc(ref,d);dirty=false;draw('Saved')}catch(x){draw('Save failed: '+x.code)}return}
 if(a==='toggle'){open=open===n?-1:n;return draw()}
 if(a==='add'){L.unshift(Object.fromEntries(Object.keys(seed[tab][0]).map(q=>[q,''])));open=0}
 if(a==='noimg')L[n].image='';
 if(a==='delete'){if(!confirm('Delete this item?'))return;L.splice(n,1);open=-1}
 if(a==='up'||a==='down'){const j=a==='up'?n-1:n+1;if(!L[j])return;[L[n],L[j]]=[L[j],L[n]];open=-1}
 dirty=true;draw()});
onbeforeunload=v=>{if(dirty)v.preventDefault()};
A.onAuthStateChanged(auth,async u=>{
 if(u){const s=await f.getDoc(ref);d=s.exists()?s.data():structuredClone(seed);return draw()}
 root.innerHTML='<form><h2>Admin sign in</h2><label>Email<input name="m" type="email" required></label><label>Password<input name="p" type="password" required></label><button class="primary">Sign in</button><span role="status"></span></form>';
 root.querySelector('form').onsubmit=v=>{v.preventDefault();const x=v.target;A.signInWithEmailAndPassword(auth,x.m.value,x.p.value).catch(()=>x.querySelector('span').textContent='Wrong email or password')}});
