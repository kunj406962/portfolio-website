import {skills as SKILLS} from '../site.js';
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)],html=document.documentElement;
let saved=null;try{saved=localStorage.getItem('motion')}catch{}
let fx=saved?saved==='on':!matchMedia('(prefers-reduced-motion:reduce)').matches,t=0,mx=-999,my=-999,W,H;
const art='<svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="150" cy="38" r="20" fill="#B5CEE6"/><path d="M0 140L60 60L105 112L140 80L200 140Z" fill="#162644"/></svg>';
const face='<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="78" r="36" fill="#162644"/><path d="M38 200C42 112 158 112 162 200Z" fill="#162644"/></svg>';
const CL=['#F57E6F','#162644','#B5CEE6','#c9a15a','#6b7f6a','#e8e2d6','#8f4a3c'];
all('[data-pic]').forEach(d=>d.innerHTML=(d.hasAttribute('data-face')?face:art)+'<b>'+d.dataset.pic+'</b>');
const books=all('.bk');let cur=0;
function pick(i){cur=i;const d=books[i].dataset,v=$('sleeve'),col=CL[i%7]==='#162644'?'#F57E6F':CL[i%7];books.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));v.style.setProperty('--c',col);$('cover').textContent=$('tt').textContent=d.title;$('td').textContent=d.summary;v.setAttribute('aria-label','Open '+d.title);v.classList.remove('out');void v.offsetWidth;v.classList.add('out')}
books.forEach((b,i)=>b.onclick=()=>{$('show').hidden=true;pick(i)});
all('#filters button').forEach(f=>f.onclick=()=>{const k=f.textContent;all('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===f));books.forEach(b=>b.classList.toggle('dim',!(k==='All'||(k==='Featured'?b.dataset.featured==='true':b.dataset.category===k))));$('show').hidden=true;const n=books.findIndex(b=>!b.classList.contains('dim'));if(n>=0)pick(n)});
$('sleeve').onclick=()=>{const s=$('show');s.replaceChildren($('p-'+books[cur].dataset.id).content.cloneNode(true));s.hidden=false;
 if(fx)s.animate([{clipPath:'circle(0% at 50% 27%)'},{clipPath:'circle(150% at 50% 27%)'}],{duration:700,easing:'ease-in-out'});
 const x=s.querySelector('button');x.focus();x.onclick=()=>{s.hidden=true;$('sleeve').focus()}};
if(books.length)pick(0);
$('mq').innerHTML='<span>'+SKILLS.join(' · ')+' · </span>'.repeat(4);
$('skills').innerHTML=SKILLS.map(s=>`<span class="chip">${s}</span>`).join('');
const chips=all('.chip');
$('h').innerHTML=$('h').textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ');
const intro=()=>fx&&all('#h span').forEach((s,i)=>s.animate([{transform:'translateY(1em) rotate(12deg)',opacity:0},{transform:'none',opacity:1}],{duration:800,delay:i*140,easing:'cubic-bezier(.2,1.6,.4,1)',fill:'backwards'}));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:0});
const reveal=()=>all('.rv').forEach(x=>{x.classList.remove('in');io.unobserve(x);io.observe(x)});
const c=$('c'),g=c.getContext('2d');
function size(){const d=Math.min(devicePixelRatio||1,1.5);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)}
function draw(){g.clearRect(0,0,W,H);['#F57E6F','#ffffff','#162644'].forEach((col,i)=>{g.fillStyle=col;g.globalAlpha=[.8,.55,.14][i];g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20){const near=Math.max(0,1-Math.abs(x-mx)/180);g.lineTo(x,H*(.78+i*.06)+Math.sin(x*.01+t*(1+i*.4)+i*2)*22-near*40)}g.lineTo(W,H);g.fill()});g.globalAlpha=1}
function skills(){const w=$('skills').clientWidth;chips.forEach((el,i)=>{const inner=i%3===0,a=t*(inner?-.7:.4)+i*(inner?1.57:.785),R=inner?.42:1;el.style.transform=`translate(${w/2+Math.cos(a)*(w/2-60)*R-el.offsetWidth/2}px,${160+Math.sin(a)*140*R}px)`})}
function scroll(){
 const l=$('line'),lr=l.getBoundingClientRect();l.firstElementChild.style.transform=`scaleY(${fx?Math.max(0,Math.min(1,(innerHeight*.75-lr.top)/lr.height)):1})`}
let last=0,mt=0;
function loop(now){const dt=Math.min(now-last,50);last=now;
 if(fx){t+=dt*.001;mt+=dt*.05;const half=$('mq').offsetWidth/2||1;$('mq').style.transform=`translateX(${-((mt+scrollY*.6)%half)}px)`}
 if(scrollY<H+100)draw();scroll();requestAnimationFrame(loop)}
document.body.dataset.r=fx?'spin':'';
html.classList.toggle('still',!fx);
$('motion').textContent=fx?'Motion: on':'Motion: off';
$('motion').onclick=()=>{try{localStorage.setItem('motion',fx?'off':'on')}catch{}location.reload()};
addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(!fx||e.pointerType!=='mouse')return;const a=e.target.closest('.btn');all('.btn').forEach(x=>{if(x!==a)x.style.transform=''});if(a){const b=a.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;a.style.transform=a.matches('.btn')?`translate(${x*14}px,${y*14}px)`:`perspective(900px) rotateX(${-y*10}deg) rotateY(${x*10}deg)`}});
$('form').onsubmit=e=>{e.preventDefault();const f=e.target,bad=all('#form input,#form textarea').find(x=>!x.value.trim()||!x.validity.valid);f.classList.remove('shake');
 if(bad){void f.offsetWidth;f.classList.add('shake');$('msg').textContent=bad.id==='e'?'Enter a valid email address.':'Fill in every field.';bad.focus();return}
 const key=f.dataset.key,say=x=>$('msg').textContent=x;if(!key){say('The form is not connected yet.');return}
 say('Sending…');fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(f)}).then(r=>{if(!r.ok)throw 0;say('Message sent. Thank you.');f.reset()}).catch(()=>say('Could not send. Please try again.'));
 if(fx)for(let i=0;i<30;i++){const d=document.createElement('div'),r=f.querySelector('button').getBoundingClientRect();d.style.cssText=`position:fixed;left:${r.left+60}px;top:${r.top}px;width:9px;height:14px;pointer-events:none;background:${i%2?'#F57E6F':'#162644'}`;document.body.append(d);d.animate([{transform:'none'},{transform:`translate(${Math.random()*300-150}px,${-Math.random()*260}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:1100,easing:'cubic-bezier(.2,.8,.4,1)'}).onfinish=()=>d.remove()}};
addEventListener('resize',size);size();reveal();intro();requestAnimationFrame(loop);
