const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// theme
const root=document.documentElement;
let st=null;try{st=localStorage.getItem('t')}catch(e){}if(st?st==='dark':matchMedia('(prefers-color-scheme: dark)').matches)root.dataset.theme='dark';
if($('#theme'))$('#theme').onclick=()=>{const d=root.dataset.theme==='dark';d?root.removeAttribute('data-theme'):root.dataset.theme='dark';try{localStorage.setItem('t',d?'light':'dark')}catch(e){}};
// menu / search
if($('#burger'))$('#burger').onclick=()=>$('#nav').classList.toggle('open');
$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
if($('#sbtn'))$('#sbtn').onclick=()=>{$('#sbar').classList.toggle('open');$('#q').focus()};
if($('#q'))$('#q').oninput=e=>{const v=e.target.value.toLowerCase();$$('.nc').forEach(c=>c.classList.toggle('hide',v&&!c.textContent.toLowerCase().includes(v)))};
// toast
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),3200)};
// modals
const closeAll=()=>$$('.modal').forEach(m=>m.classList.remove('open'));
const openM=id=>{closeAll();const m=$('#'+id);if(m)m.classList.add('open')};
$$('[data-open]').forEach(b=>b.onclick=e=>{e.preventDefault();$('#nav').classList.remove('open');
 if(b.dataset.open==='video'){$('#vimg').src=b.querySelector('img').src;$('#vcap').textContent='Discover our campus: classrooms, dormitories, labs, sports fields and green spaces in Jigjiga.'}
 openM(b.dataset.open)});
$$('[data-close]').forEach(b=>b.onclick=closeAll);
$$('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)closeAll()});
document.onkeydown=e=>{if(e.key==='Escape')closeAll()};
// forms
function form(id,check,done){$(id).onsubmit=e=>{e.preventDefault();const f=e.target,er=f.querySelector('.err'),msg=check(f);
 if(msg){er.textContent=msg;er.style.display='block';return}er.style.display='none';f.reset();closeAll();toast(done(f))}}
if($('#af'))form('#af',f=>!f.n.value.trim()?'Enter the student name.':!/^[+0-9 ()-]{7,}$/.test(f.ph.value)?'Enter a valid phone number.':!f.g.value?'Choose a grade.':'',f=>'Application received! Reference JFSBS-'+Math.floor(1000+Math.random()*9000));
// news
const IMGS=$$('.nc img').map(i=>i.src);
const STATIC=[['New Academic Year Begins','Students and staff welcomed the new academic year with an assembly, class assignments and orientation for boarders.',0],['Science Fair Inspires Young Innovators','Students presented experiments and STEM projects in physics, chemistry, biology and robotics to teachers and parents.',1],['Sports Day Brings Students Together','Teams competed in football, athletics and relay races in a day of friendly rivalry and school spirit.',2],['Cultural Week Celebrates Diversity','Students from across Ethiopia shared music, clothing, food and traditions during a week of celebration.',3]];
const CATIMG={Announcement:0,Academic:0,Science:1,Sports:2,Culture:3};
let db=null,user=null,role='guest',meId=null,posts=[];
const fd=ms=>new Date(ms).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});
const allNews=()=>posts.filter(p=>p.status==='approved').sort((a,b)=>b.created-a.created).map(p=>({t:p.title,b:p.body,c:p.cat,i:CATIMG[p.cat]??0,d:p.created})).concat(STATIC.map(s=>({t:s[0],b:s[1],c:'School News',i:s[2]})));
function openNews(n){$('#nimg').src=IMGS[n.i];$('#nm').textContent=n.c+(n.d?' · '+fd(n.d):'');$('#nt').textContent=n.t;$('#nb').textContent=n.b;openM('news-m')}
function renderNews(){const g=$('#ng');g.replaceChildren();allNews().slice(0,4).forEach(n=>{const c=document.createElement('div');c.className='nc';const im=document.createElement('img');im.src=IMGS[n.i];im.alt='';const d=document.createElement('div'),b=document.createElement('b'),a=document.createElement('a');b.textContent=n.t;a.href='#';a.textContent='Read More →';d.append(b,a);c.append(im,d);c.onclick=e=>{e.preventDefault();openNews(n)};g.appendChild(c)})}
$$('.news-h a').forEach(a=>a.onclick=e=>{e.preventDefault();const l=$('#alist');l.replaceChildren();allNews().forEach(n=>{const x=document.createElement('button');x.className='al';x.textContent=n.t;const s=document.createElement('small');s.textContent=n.c+(n.d?' · '+fd(n.d):'');x.appendChild(s);x.onclick=()=>openNews(n);l.appendChild(x)});openM('alln')});
// gallery
const gal=$('#gal');if(gal)[...IMGS,...$$('.vid img,.join img').map(i=>i.src)].forEach(src=>{const g=document.createElement('img');g.src=src;g.alt='Gallery photo';g.onclick=()=>{if($('#vimg'))$('#vimg').src=src;if($('#vcap'))$('#vcap').textContent='';openM('video')};gal.appendChild(g)});
// staff portal
async function renderStaff(){
 const f=$('#nf'),box=$('#mine'),staff=role==='principal'||role==='teacher';
 if(!f||!box||!$('#srole'))return;
 $('#srole').textContent=role==='principal'?'Signed in as Principal. Your posts go live immediately, and you approve teachers’ posts.':role==='teacher'?'Signed in as Teacher. Your posts are sent to the principal for approval.':role==='viewer'?'You are signed in but cannot post. Ask the principal to invite you as a Contributor.':'Teachers and principals sign in with their Claude account after the principal invites them to this page. Visitors do not need to sign in.';
 f.classList.toggle('hide',!staff);box.replaceChildren();
 if(!staff)return;
 const names={};
 try{const ids=[...new Set(posts.map(p=>p.author).filter(Boolean))];if(ids.length){const ps=await user.profiles(ids);for(const k in ps)names[k]=ps[k].name||'Staff'}}catch(e){}
 const mine=posts.filter(p=>role==='principal'||p.author===meId).sort((a,b)=>b.created-a.created);
 const sec=(h,arr,pend)=>{if(!arr.length)return;const e=document.createElement('h4');e.textContent=h;box.appendChild(e);arr.forEach(p=>{
  const r=document.createElement('div');r.className='row';const b=document.createElement('b'),s=document.createElement('small');
  b.textContent=p.title;s.textContent=(names[p.author]||'Staff')+' · '+p.cat+' · '+fd(p.created)+' · '+(p.status==='approved'?'Published':'Waiting for approval');r.append(b,s);
  const act=(label,cls,fn)=>{const x=document.createElement('button');x.className='btn '+cls;x.type='button';x.textContent=label;x.onclick=async()=>{try{await fn();toast(label+' done')}catch(er){toast('Not allowed: '+(er&&er.message||'try again'))}};r.appendChild(x)};
  if(pend&&role==='principal')act('Approve','',()=>db.doc('news/'+p.id).update({status:'approved'}));
  act(pend&&role==='principal'?'Reject':'Delete','red',()=>db.doc('news/'+p.id).delete());
  box.appendChild(r)})};
 if(role==='principal')sec('Waiting for approval',mine.filter(p=>p.status!=='approved'),true);
 else sec('My pending posts',mine.filter(p=>p.status!=='approved'),false);
 sec(role==='principal'?'Published news':'My published posts',mine.filter(p=>p.status==='approved'),false);
}
if($('#nf'))$('#nf').onsubmit=async e=>{e.preventDefault();const f=e.target,er=f.querySelector('.err');
 const msg=f.t.value.trim().length<4?'Add a headline (at least 4 characters).':f.b.value.trim().length<10?'Write at least 10 characters of news.':!db?'Posting is unavailable right now.':'';
 if(msg){er.textContent=msg;er.style.display='block';return}er.style.display='none';
 try{await db.collection('news').doc().set({title:f.t.value.trim(),body:f.b.value.trim(),cat:f.c.value,author:meId,status:role==='principal'?'approved':'pending',created:Date.now()});f.reset();toast(role==='principal'?'News published!':'Sent to the principal for approval.')}
 catch(x){er.textContent='Could not post: '+(x&&x.message||'try again');er.style.display='block'}};
renderNews();
(async()=>{
 if(typeof claude==='undefined')return;
 try{db=await claude.use('db');user=await claude.use('user')}catch(e){}
 if(user){try{meId=await user.id();role=(await user.canEdit())?'principal':(await user.can('data.write'))===true?'teacher':'viewer'}catch(e){}}
 if(db){try{db.collection('news').onSnapshot(s=>{posts=s.docs.map(d=>({id:d.id,...d.data()}));renderNews();renderStaff()},()=>{})}catch(e){}}
 renderStaff();
})();
renderStaff();
// misc
$$('footer a[href="#"],.soc a').forEach(a=>a.onclick=e=>{e.preventDefault();toast('Coming soon')});
if($('.ticker a'))$('.ticker a').onclick=e=>{e.preventDefault();toast('Academic calendar PDF: add your file link here')};
addEventListener('scroll',()=>{if($('#top'))$('#top').classList.toggle('show',scrollY>500)});
if($('#top'))$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
// active nav on scroll
const secs=$$('nav a').map(a=>{const href=a.getAttribute('href');return href&&href.startsWith('#')?$(href):null}).filter(Boolean);
if(secs.length)addEventListener('scroll',()=>{let cur=secs[0];secs.forEach(s=>{if(s.getBoundingClientRect().top<120)cur=s});$$('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur.id))});
// counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.n;let c=0;const t=setInterval(()=>{c+=Math.ceil(n/40);if(c>=n){c=n;clearInterval(t)}el.textContent=c.toLocaleString()+el.dataset.s},30);io.unobserve(el)}));
$$('[data-n]').forEach(el=>io.observe(el));
