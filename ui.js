export default d=>{
const $$=s=>[...document.querySelectorAll(s)],make=(t,c,x='')=>Object.assign(document.createElement(t),{className:c,textContent:x});
const L=$$('h1 span');let i=0;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{L.forEach(x=>x.classList.remove('sel'));L[i++%L.length]?.classList.add('sel')},700);
layout(d,$$,make);
$$('#skills .card').forEach(c=>{const w=make('div','chips');w.append(...c.querySelectorAll('.tag'));c.append(w)});
$$('#projects .grid,#achievements .grid,#certifications .grid').forEach(rail=>{
rail.classList.add('rail');rail.querySelectorAll('.card').forEach(c=>c.classList.remove('rv'));
const wrap=make('div','wrap');rail.before(wrap);wrap.append(rail);
[-1,1].forEach(k=>{const b=make('button','arrow '+(k<0?'prev':'next'),k<0?'‹':'›');b.ariaLabel=k<0?'Previous':'Next';b.onclick=()=>rail.scrollBy({left:k*rail.clientWidth*.8,behavior:'smooth'});wrap.append(b)});
let x=null,start=0,moved=false;
rail.onpointerdown=v=>{moved=false;if(v.pointerType==='mouse'&&!v.target.closest('a')){x=v.clientX;start=rail.scrollLeft}};
addEventListener('pointermove',v=>{if(x===null)return;if(Math.abs(v.clientX-x)>6){moved=true;rail.style.scrollSnapType='none';rail.scrollLeft=start-(v.clientX-x)}});
addEventListener('pointerup',()=>{x=null;rail.style.scrollSnapType=''});
rail.addEventListener('click',v=>{if(moved){v.stopPropagation();v.preventDefault()}},true)});
$$('#contact a.btn').forEach(a=>{a.dataset.tip=a.href.replace(/^mailto:|^https?:\/\/(www\.)?/,'').split('?')[0]});
};
function layout(d,$$,make){
const q=s=>document.querySelector(s),split=()=>make('div','split');
const about=q('#about'),a=split();about.querySelector('h2').after(a);a.append(about.querySelector('.card'),about.querySelector('pre'));
$$('.project').forEach(c=>{const x=d.projects[c.dataset.i];
const cover=x.image?c.querySelector('img'):make('div','cover','</>');if(x.image)cover.className='cover';
const chips=make('div','chips');chips.append(...c.querySelectorAll('.tag'));
c.querySelector('p').remove();c.prepend(cover);c.querySelector('h3').after(chips);
const s=c.querySelector('small');if(x.status)c.lastElementChild.prepend(make('span','status',x.status));s?.remove()});
const con=q('#contact'),g=split(),left=make('div',''),form=con.querySelector('form');
left.append(...[...con.children].filter(x=>x!==form));g.append(left,form);con.append(g);
}

const menuNav=()=>{const nav=document.querySelector('nav'),b=Object.assign(document.createElement('button'),{className:'burger',textContent:'☰'});
const set=open=>{nav.classList.toggle('open',open);b.textContent=open?'✕':'☰';b.setAttribute('aria-expanded',open);b.setAttribute('aria-label',open?'Close menu':'Open menu')};
set(false);nav.append(b);b.onclick=()=>set(!nav.classList.contains('open'));
nav.addEventListener('click',v=>{if(v.target.closest('a'))set(false)});
addEventListener('keydown',v=>{if(v.key==='Escape')set(false)});
addEventListener('click',v=>{if(!nav.contains(v.target))set(false)})};
menuNav();

const fitAbout=()=>{const card=document.querySelector('#about .split .card'),pre=document.querySelector('#about pre'),p=card?.querySelector('p');if(!p||!pre)return;
const fit=()=>{if(innerWidth<=850){card.style.height=p.style.fontSize='';return}
card.style.height=pre.offsetHeight+'px';const s=getComputedStyle(card),room=card.clientHeight-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom);
let lo=13,hi=30;while(hi-lo>.25){const mid=(lo+hi)/2;p.style.fontSize=mid+'px';p.offsetHeight>room?hi=mid:lo=mid}p.style.fontSize=lo+'px'};
new ResizeObserver(fit).observe(pre);addEventListener('resize',fit);document.fonts.ready.then(fit)};
setTimeout(fitAbout);
