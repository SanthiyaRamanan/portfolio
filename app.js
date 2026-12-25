import {load,esc as e} from './db.js';
import {WEB3FORMS_KEY as KEY} from './config.js';
const d=await load(), me=d.profile[0], $=s=>document.querySelector(s);
const link=(u,t,c='')=>(u=u&&!/^https?:/.test(u)?'https://'+u:u||'',0)||/^https?:/.test(u)?`<a class="${c}" href="${e(u)}" target="_blank" rel="noopener">${t}</a>`:'';
const tags=s=>String(s||'').split(',').filter(x=>x.trim()).map(x=>`<span class="tag">${e(x.trim())}</span>`).join('');
const img=u=>u?`<img src="${e(u)}" alt="">`:'';
const item=x=>`<div class="card">${img(x.image)}<h3>${e(x.title)}</h3><small>${e([x.org,x.date].filter(Boolean).join(', '))}</small><p>${e(x.desc)}</p>${link(x.link,'View certificate','btn')}</div>`;
const sec=(id,title,body)=>`<section id="${id}"><h2>${title}</h2>${body}</section>`;
const list=(id,title,c='grid')=>sec(id,title,`<div class="${c}">${(d[id]||[]).map(item).join('')}</div>`);
const names=['about','experience','projects','skills','achievements','certifications','education','contact'];
$('nav').innerHTML=names.map(n=>`<a href="#${n}">${n}</a>`).join('');
$('main').innerHTML=`<section class="hero"><div><p class="badge">Open to opportunities</p><h1>${e(me.name)}</h1><h3>${e(me.role)}</h3><p>${e(me.bio)}</p><a class="btn fill" href="#projects">View projects</a><a class="btn" href="resume.pdf" download="Santhiya_R_Resume.pdf">Download resume</a><a class="btn" href="#contact">Contact me</a></div></section>`
+sec('about','About me',`<div class="card"><p>${e(me.about||me.bio)}</p><p>CGPA ${e(me.cgpa)}. Speaks English and Tamil.</p>${d.domains.map(x=>tags(x.title)).join('')}</div>`)
+list('experience','Internships','line')
+sec('projects','Projects',`<div class="grid">${d.projects.map((x,i)=>`<div class="card project" tabindex="0" data-i="${i}">${img(x.image)}<h3>${e(x.title)}</h3><small>${e(x.status)}</small><p>${e(x.desc)}</p>${tags(x.tech)}<div>${link(x.demo,'Live demo','btn fill')}${link(x.github,'GitHub','btn')}</div></div>`).join('')}</div>`)
+sec('skills','Skills',`<div class="grid">${d.skills.map(x=>`<div class="card"><h3>${e(x.title)}</h3>${tags(x.items)}</div>`).join('')}</div>`)
+list('achievements','Leadership and achievements')+list('certifications','Certifications')+list('education','Education','line')
+sec('contact','Get in touch',`<form class="card"><input name="name" placeholder="Your name" required><input name="email" type="email" placeholder="Your email" required><textarea name="message" rows="4" placeholder="Message" required></textarea><button class="fill">Send message</button> <span id="status" role="status"></span></form><p>${['linkedin','github','hackerrank','instagram'].map(k=>link(me[k],k,'btn')).join('')}<a class="btn" href="mailto:${e(me.email)}">email</a></p>`);
const box=$('dialog');
document.querySelectorAll('.project').forEach(b=>b.onkeydown=v=>{if(v.key==='Enter'&&v.target===b)b.click()});
document.querySelectorAll('.project').forEach(b=>b.onclick=v=>{if(v.target.closest('a'))return;const x=d.projects[b.dataset.i];
box.innerHTML=`<button id="x">Close</button>${img(x.image)}<h2>${e(x.title)}</h2>${link(x.github,'GitHub','btn fill')}${link(x.demo,'Live demo','btn')}<p>${e(x.desc)}</p>${x.highlights?`<h3>Key highlights</h3><ul>${x.highlights.split('\n').map(h=>`<li>${e(h)}</li>`).join('')}</ul>`:''}<h3>Tech stack</h3>${tags(x.tech)}`;
box.showModal();$('#x').onclick=()=>box.close()});
$('form').onsubmit=async v=>{v.preventDefault();const f=v.target,s=$('#status');
if(!KEY){location.href=`mailto:${me.email}?subject=Portfolio&body=${encodeURIComponent(f.message.value)}`;return}
s.textContent='Sending…';const body=new FormData(f);body.append('access_key',KEY);
try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',body});if(!r.ok)throw 0;f.reset();s.textContent='Message sent'}catch{s.textContent='Could not send. Please email me directly.'}};
if(location.hash)$(location.hash)?.scrollIntoView();

import('./fx.js').then(m=>m.default(d));
