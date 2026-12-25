export default d=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],me=d.profile[0],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const make=(tag,props)=>Object.assign(document.createElement(tag),props);
$('nav').prepend(make('b',{textContent:me.name.split(' ')[0]}));
const h=$('h1');let n=0;h.setAttribute('aria-label',me.name);
h.replaceChildren(...me.name.split(' ').flatMap(w=>{const word=make('div',{ariaHidden:'true'});word.style.cssText='display:inline-block;white-space:nowrap';
word.append(...[...w].map(c=>{const s=make('span',{textContent:c});s.style.animationDelay=n++*.06+'s';return s}));return [word,' ']}));
const role=$('.hero h3'),roles=[...me.role.split('|'),'RAG & LLM Builder','IoT Enthusiast'];let r=0,c=0,back=false;
const type=()=>{const t=roles[r].trim();c+=back?-1:1;role.textContent=t.slice(0,c);let wait=back?35:70;
if(c===t.length){back=true;wait=1600}else if(!c){back=false;r=(r+1)%roles.length}setTimeout(type,wait)};if(!still)type();
$$('h2').forEach(x=>{const w=x.textContent.split(' '),last=w.pop();x.textContent=w.join(' ')+' ';x.append(make('em',{textContent:last}))});
const about=$('#about'),pre=make('pre');about.append(pre);
const code='santhiya@portfolio:~$ cat profile.json\n'+JSON.stringify({name:me.name,degree:'B.Tech AI & Data Science',cgpa:me.cgpa,focus:d.domains.slice(0,4).map(x=>x.title),status:'open_to_work'},null,2);
const stats=make('div',{className:'stats'});
[[d.projects.length,'Projects'],[d.experience.length,'Internships'],[d.certifications.length,'Certifications'],[me.cgpa,'CGPA']].forEach(([v,l])=>{const card=make('div',{className:'card'}),b=make('b',{textContent:v});b.dataset.v=v;card.append(b,l);stats.append(card)});
about.append(stats);
const marq=make('div',{className:'marq'}),m=make('div',{textContent:(d.domains.map(x=>x.title).join('  ✦  ')+'  ✦  ').repeat(2),ariaHidden:'true'});marq.append(m);$('#projects').before(marq);
const see=(els,fn,o={threshold:.15})=>{const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){fn(x.target);io.unobserve(x.target)}}),o);els.forEach(x=>io.observe(x))};
const cards=$$('h2,.card,pre');cards.forEach(x=>x.classList.add('rv'));
see(cards,x=>{x.classList.add('in');setTimeout(()=>x.classList.remove('rv','in'),900)});
see([pre],()=>{if(still)return pre.textContent=code;let i=0;const t=setInterval(()=>{pre.textContent=code.slice(0,i+=3);if(i>=code.length)clearInterval(t)},20)});
see($$('.stats b'),b=>{const v=+b.dataset.v;if(still||!v)return;const dec=String(b.dataset.v).includes('.')?2:0;let s;const step=t=>{s??=t;const p=Math.min(1,(t-s)/1200);b.textContent=(v*p).toFixed(dec);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
const bar=make('div',{id:'bar'});document.body.append(bar);
addEventListener('scroll',()=>{bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';
let cur;$$('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight/2)cur=s.id});$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+cur))},{passive:true});
if(matchMedia('(pointer:fine)').matches&&!still){const dot=make('div',{id:'dot'});document.body.append(dot);addEventListener('pointermove',v=>dot.style.transform=`translate(${v.clientX}px,${v.clientY}px)`)}
import("./more.js").then(m=>m.default(d));
};
