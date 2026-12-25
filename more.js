export default d=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],me=d.profile[0];
const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
const section=(id,title,accent)=>{const s=make('section');s.id=id;const h=make('h2','',title+' ');h.append(make('em','',accent));s.append(h);return s};
const kick={about:'About',activity:'GitHub activity',experience:'Work history',domains:'Passions',projects:'Work',skills:'Capabilities',achievements:'Recognition',certifications:'Learning',bring:'Showcase',education:'Education',contact:'Contact'};

const dom=section('domains','Domains of','Interest'),dg=make('div','bento'),icons=['🧠','💻','📡','🎨','🔗','🗄️','⚙️'];
d.domains.forEach((x,i)=>{const c=make('div','card pop');c.append(make('i','',icons[i%icons.length]),make('h3','',x.title));dg.append(c)});
dom.append(dg);$('.marq').before(dom);

const br=section('bring','What I','Bring');
[['AI & ML','RAG, LLM, Computer Vision'],['Full stack','Frontend, APIs, Databases'],['IoT','Sensors and real-time data'],['Leadership','IIC President, Hackathon organiser']].forEach(([a,b])=>{const row=make('div','big pop',a);row.tabIndex=0;row.append(make('span','',b));br.append(row)});
$('#education').before(br);

const act=section('activity','Contribution','Skyline'),box=make('div','card');box.textContent='Loading GitHub activity…';act.append(box);$('#experience').before(act);
const user=me.github.split('/').filter(Boolean).pop();
fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`).then(r=>r.ok?r.json():Promise.reject()).then(j=>{
const g=make('div','heat');j.contributions.forEach((x,i)=>{const c=make('i','l'+x.level);c.title=`${x.date}: ${x.count}`;c.style.animationDelay=i*3+'ms';g.append(c)});
box.replaceChildren(make('h3','',`${j.total.lastYear} contributions in the last year`),g);g.scrollLeft=g.scrollWidth;
const all=j.contributions,best=all.reduce((a,b)=>b.count>a.count?b:a,all[0]);let run=0,long=0;all.forEach(x=>{run=x.count?run+1:0;long=Math.max(long,run)});
let k=all.length-1,now=0;if(!all[k].count)k--;while(k>=0&&all[k].count){now++;k--}
const four=make('div','four');[[j.total.lastYear,'Total contributions','Last one year'],[best.count,'Busiest day',best.date],[long+' days','Longest streak','In the last year'],[now+' days','Current streak','Up to today']].forEach(([v,l,s])=>{const c=make('div','card');c.append(make('b','',v),make('h3','',l),make('p','',s));four.append(c)});act.append(four)}).catch(()=>act.remove());

$$('#achievements .card').forEach((c,i)=>c.prepend(make('b','rank',['🏛️','🚀','🤝','⭐','🌐','⚡','🏆'][i%7])));
$$('#skills .tag').forEach((t,i)=>t.style.animationDelay=(i%8)*.2+'s');

const con=$('#contact'),t=con.querySelector('h2');t.replaceChildren("Let’s build ",make('em','','something'),' great');
t.after(make('p','','Open to internships, full-time roles and hackathon collaborations.'));

Object.entries(kick).forEach(([id,k])=>$('#'+id)?.querySelector('h2').before(make('p','kick','// '+k)));
const io=new IntersectionObserver(a=>a.forEach(x=>x.target.classList.toggle('on',x.isIntersecting)));
$$('.pop,.line').forEach(x=>io.observe(x));
import('./ui.js').then(m=>m.default(d));
};
