/* ===== Shared engine: cards, reveals, counters, gallery, matcher, contact, transitions ===== */
document.documentElement.classList.add('js');
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const S=window.SITE,T=window.THEME||{},reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const V=()=>window.Vee||{say(){},face(){},burst(){},act(){}};
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
window.PF={arrow};
/* smooth scrolling (themes that ask for it) + one scroll helper used everywhere */
let lenis=null;
if(T.smooth&&window.Lenis&&!reduce){try{lenis=new Lenis({lerp:.085,wheelMultiplier:1});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now())}catch(e){lenis=null}}
PF.lenis=lenis;
PF.go=(el,center)=>{if(!el)return;if(lenis){const off=center?-(innerHeight/2-Math.min(el.offsetHeight,innerHeight)/2):-80;lenis.scrollTo(el,{offset:off,duration:1.4})}else el.scrollIntoView({behavior:reduce?'auto':'smooth',block:center?'center':'start'})};

/* ---------- placeholder artwork in the theme's colours ---------- */
function art(p,kind,i){
  if(p.img)return `<img src="${p.img}" alt="${p.t}" loading="lazy">`;
  const P=T.art||['#111','#555','#eee','#0c8','#fa0'];
  const combos=[[0,2,3,1],[2,0,3,1],[1,2,3,0],[3,0,2,1],[0,3,2,1]],c=combos[(i+(kind==='v'?2:0))%combos.length].map(k=>P[k]);
  const [bg,fg,ac,mid]=c,paper=P[2],ink=P[0];let g='';
  const R=(()=>{let s=i*97+13;return()=>(s=(s*9301+49297)%233280)/233280})();
  if(kind==='d'){
    switch(p.cat){
      case'Editorial':g=`<rect width="400" height="300" fill="${bg}"/><rect x="58" y="52" width="296" height="222" fill="#000" opacity=".18"/><rect x="52" y="44" width="296" height="222" fill="${paper}"/><rect x="199" y="44" width="2" height="222" fill="${ink}" opacity=".1"/><rect x="66" y="60" width="120" height="116" fill="${ac}"/><circle cx="126" cy="118" r="32" fill="${mid}" opacity=".85"/><rect x="66" y="190" width="96" height="10" fill="${ink}"/>`+[0,1,2].map(k=>`<rect x="66" y="${208+k*11}" width="${100+R()*20}" height="5" fill="${ink}" opacity=".3"/>`).join('')+`<rect x="214" y="62" width="110" height="18" fill="${ink}"/><rect x="214" y="86" width="74" height="18" fill="${ac}"/>`+Array.from({length:11},(_,k)=>`<rect x="214" y="${118+k*12}" width="${70+R()*50}" height="5" fill="${ink}" opacity=".25"/>`).join('');break;
      case'Branding':g=`<rect width="400" height="300" fill="${bg}"/><circle cx="130" cy="150" r="72" fill="${ac}"/><path d="M98 182L130 108L162 182Z" fill="${bg}"/><circle cx="130" cy="160" r="12" fill="${ac}"/><g transform="rotate(-12 300 120)"><rect x="236" y="80" width="130" height="80" rx="6" fill="${paper}"/><circle cx="262" cy="104" r="12" fill="${ac}"/><rect x="252" y="136" width="70" height="5" fill="${ink}" opacity=".4"/></g><g transform="rotate(8 300 210)"><rect x="240" y="170" width="130" height="80" rx="6" fill="${mid}"/><rect x="256" y="190" width="40" height="8" fill="${ac}"/></g>`;break;
      case'UI/UX':g=`<rect width="400" height="300" fill="${bg}"/><g transform="rotate(10 290 150)" opacity=".5"><rect x="240" y="40" width="96" height="220" rx="18" fill="${ink}"/><rect x="247" y="50" width="82" height="200" rx="12" fill="${mid}"/></g><rect x="140" y="22" width="110" height="262" rx="22" fill="${ink}"/><rect x="148" y="32" width="94" height="242" rx="15" fill="${paper}"/><rect x="148" y="32" width="94" height="70" rx="15" fill="${ac}"/><rect x="158" y="56" width="50" height="8" rx="4" fill="${ink}"/><rect x="158" y="70" width="34" height="6" rx="3" fill="${ink}" opacity=".5"/>`+[0,1,2].map(k=>`<rect x="156" y="${114+k*50}" width="78" height="40" rx="9" fill="${k%2?mid:ink}" opacity="${k%2?.35:.08}"/><circle cx="172" cy="${134+k*50}" r="9" fill="${ac}"/><rect x="186" y="${128+k*50}" width="38" height="5" rx="2" fill="${ink}" opacity=".4"/>`).join('');break;
      case'Social':g=`<rect width="400" height="300" fill="${bg}"/>`+Array.from({length:9},(_,k)=>{const x=104+(k%3)*66,y=50+Math.floor(k/3)*68,f=[ac,paper,mid,fg][k%4];return `<rect x="${x}" y="${y}" width="60" height="62" rx="8" fill="${f}"/>`+(k%2?`<circle cx="${x+30}" cy="${y+31}" r="${10+R()*12}" fill="${ink}" opacity=".7"/>`:`<rect x="${x+10}" y="${y+40}" width="36" height="6" fill="${ink}" opacity=".6"/>`)}).join('');break;
      case'Packaging':g=`<rect width="400" height="300" fill="${bg}"/><ellipse cx="200" cy="262" rx="150" ry="14" fill="#000" opacity=".15"/><polygon points="90,110 170,90 250,110 170,130" fill="${paper}"/><polygon points="90,110 170,130 170,256 90,236" fill="${ac}"/><polygon points="170,130 250,110 250,236 170,256" fill="${mid}"/><circle cx="130" cy="180" r="20" fill="${paper}"/><rect x="272" y="96" width="56" height="160" rx="22" fill="${ink}"/><rect x="286" y="70" width="28" height="30" rx="6" fill="${mid}"/><rect x="278" y="150" width="44" height="58" rx="4" fill="${paper}"/><rect x="286" y="166" width="28" height="5" fill="${ac}"/>`;break;
      default:g=`<rect width="400" height="300" fill="${bg}"/><rect x="110" y="20" width="180" height="260" fill="${ac}"/><circle cx="200" cy="120" r="${50+R()*20}" fill="${paper}"/><rect x="110" y="170" width="180" height="${30+R()*30}" fill="${ink}" opacity=".85"/><rect x="126" y="236" width="110" height="12" fill="${paper}"/><rect x="126" y="254" width="70" height="6" fill="${paper}" opacity=".7"/>`;
    }
  }else{
    g=`<rect width="400" height="300" fill="${bg}"/><circle cx="340" cy="30" r="130" fill="${ac}" opacity=".22"/><rect x="34" y="34" width="332" height="244" rx="14" fill="${ink}"/><rect x="34" y="34" width="332" height="244" rx="14" fill="none" stroke="${paper}" opacity=".15"/><circle cx="54" cy="52" r="4" fill="${ac}"/><circle cx="68" cy="52" r="4" fill="${paper}" opacity=".5"/><circle cx="82" cy="52" r="4" fill="${paper}" opacity=".3"/><rect x="104" y="47" width="180" height="10" rx="5" fill="${paper}" opacity=".08"/>`;
    const L=(x,y,w,h,f,o=1,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" opacity="${o}"/>`;
    switch(p.cat){
      case'Web app':g+=L(34,68,70,210,paper,.05,0)+[0,1,2,3,4].map(k=>L(46,86+k*22,30+R()*16,6,k?paper:ac,k?.25:1)).join('')+[0,1,2].map(k=>L(118+k*82,82,72,88,paper,.07,8)+L(126+k*82,92,40,6,ac)+[0,1,2].map(j=>L(126+k*82,108+j*18,56,12,paper,.12,4)).join('')).join('')+L(118,184,236,82,paper,.07,8);break;
      case'Dashboard':g+=[0,1,2].map(k=>L(50+k*104,74,94,50,paper,.07,8)+L(60+k*104,86,34,5,paper,.3)+L(60+k*104,100,40+R()*30,12,ac)).join('')+L(50,136,196,130,paper,.07,8)+Array.from({length:9},(_,k)=>{const h=20+R()*80;return L(64+k*20,254-h,12,h,k%3?mid:ac,1)}).join('')+L(256,136,94,130,paper,.07,8)+`<circle cx="303" cy="201" r="30" fill="none" stroke="${paper}" stroke-opacity=".12" stroke-width="12"/><circle cx="303" cy="201" r="30" fill="none" stroke="${ac}" stroke-width="12" stroke-dasharray="130 189" transform="rotate(-90 303 201)"/>`;break;
      case'Automation':g+=Array.from({length:12},(_,k)=>{const n=[0,1,1,2,2,1,0,1,2,2,1,0][k]*18;return L(52,78+k*16,14,6,paper,.2)+L(78+n,78+k*16,30+R()*40,6,[ac,mid,paper,ac][k%4],k%4==2?.5:1)+L(122+n+R()*30,78+k*16,30+R()*80,6,paper,.25)}).join('');break;
      case'Landing page':g+=L(140,88,120,8,ac,1,4)+L(92,108,216,18,paper,.9,5)+L(118,132,164,18,paper,.9,5)+L(130,160,140,6,paper,.3)+L(160,180,80,24,ac,1,12)+[0,1,2].map(k=>L(70+k*90,220,80,46,paper,.08,8)).join('');break;
      default:g+=L(52,76,40,8,paper,.9,4)+[0,1,2].map(k=>L(260+k*30,78,22,5,paper,.3)).join('')+L(52,110,150,16,paper,.9,4)+L(52,132,120,16,paper,.9,4)+L(52,158,140,6,paper,.3)+L(52,170,110,6,paper,.3)+L(52,190,74,24,ac,1,12)+L(222,104,128,150,mid,1,10)+`<circle cx="286" cy="164" r="34" fill="${ac}"/>`;
    }
  }
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg><span class="ph">${p.link?'Live site':'Preview soon'}</span>`;
}
function card(p,kind,i,d=0){
  return `<button class="card" data-k="${kind}" data-i="${i}" data-rv="${T.cardRv||'up'}" style="--d:${d}s"><div class="art">${art(p,kind,i)}</div><div class="meta"><div class="row"><span class="pill ${kind}">${p.cat}</span><span class="yr">${p.y}</span></div><h3>${p.t}</h3><p class="desc">${p.d}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div><span class="go" aria-hidden="true">${arrow}</span></button>`;
}
Object.assign(PF,{art,card});

/* ---------- photo slot (front screen image) ---------- */
$$('[data-photo]').forEach(el=>{
  if(S.photo){el.innerHTML=`<img src="${S.photo}" alt="Vasanthan R">`;el.classList.add('has-photo');return}
  el.innerHTML=`<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path class="sil" d="M200 92c-56 0-92 42-92 100 0 40 17 76 42 97l-6 33c-68 13-116 58-128 178h368c-12-120-60-165-128-178l-6-33c25-21 42-57 42-97 0-58-36-100-92-100Z"/></svg><span class="phl">Your photo here<small>set photo in data.js</small></span>`;
});

/* ---------- modal ---------- */
const modal=document.createElement('div');modal.className='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.innerHTML='<div class="box" data-lenis-prevent></div>';document.body.append(modal);
function openP(kind,i){
  const p=(kind==='d'?DESIGN:DEV)[i];if(!p)return;
  const live=kind==='v'?(p.link?`<a class="btn pri" href="${p.link}" target="_blank" rel="noopener">View live ${arrow}</a>`:`<span class="btn ghost" aria-disabled="true">Internal project</span>`):(p.link?`<a class="btn ghost" href="${p.link}" target="_blank" rel="noopener">View on Behance ${arrow}</a>`:'');
  $('.box',modal).innerHTML=`<button class="x" aria-label="Close">×</button><div class="art">${art(p,kind,i)}</div><div class="mi"><div class="row"><span class="pill ${kind}">${p.cat}</span><span class="yr">${p.y}</span></div><h2>${p.t}</h2><p class="lead">${p.d}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="acts">${live}<a class="btn ${kind==='v'?'ghost':'pri'}" href="index.html#contact" data-love>Start a similar project ${arrow}</a></div></div>`;
  modal.classList.add('on');$('.x',modal).focus();
  V().face('star',1600);V().burst('spark',6);V().say(kind==='d'?`Great pick! <b>${p.t}</b> is one of my favourites.`:`<b>${p.t}</b>, built with ${p.tags.slice(0,3).join(', ')}. Vasanthan can build yours too!`,4200);
}
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.x'))modal.classList.remove('on');const a=e.target.closest('a[href="index.html#contact"]');if(a&&$('#contact')){e.preventDefault();modal.classList.remove('on');PF.go($('#contact'))}});
addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('on')});
document.addEventListener('click',e=>{const c=e.target.closest('.card[data-k]');if(c)openP(c.dataset.k,+c.dataset.i)});

/* ---------- page veil, loader, transitions ---------- */
const veil=document.createElement('div');veil.className='veil on';veil.innerHTML='<i></i><i></i><i></i><i></i>';document.body.append(veil);
const ready=()=>document.dispatchEvent(new Event('pf:ready'));
const loader=$('.loader');
if(loader&&!loader.classList.contains('skip')&&!store.get('seen-'+(T.name||''))&&!reduce){
  /* the loader animates in pure CSS from first paint; here we only time the hand-off, measured from page start so a slow script can never hold it */
  store.set('seen-'+(T.name||''),1);veil.classList.remove('on');
  const now=()=>{try{return document.timeline.currentTime}catch(e){return performance.now()}};let st=0;try{const an=loader.getAnimations()[0];st=an&&an.startTime!=null?an.startTime:0}catch(e){}
  setTimeout(ready,Math.max(0,st+3100-now()));setTimeout(()=>loader.remove(),Math.max(0,st+4300-now()));
}else{loader&&loader.remove();requestAnimationFrame(()=>requestAnimationFrame(()=>veil.classList.remove('on')));setTimeout(ready,380)}
const here=()=>location.pathname.split('/').pop()||'index.html';
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.defaultPrevented)return;
  const u=a.getAttribute('href');if(!/^(index|design|development)\.html/.test(u))return;
  if(u.split('#')[0]===here()&&u.includes('#')){e.preventDefault();PF.go($(u.slice(u.indexOf('#'))));nav&&nav.classList.remove('open');return}
  if(reduce)return;e.preventDefault();veil.classList.add('on');setTimeout(()=>location.href=u,T.leave||650);
});
addEventListener('pageshow',e=>{if(e.persisted)veil.classList.remove('on')});

/* ---------- nav, progress, back to top ---------- */
const nav=$('.nav'),prog=document.createElement('div');prog.className='prog';document.body.append(prog);
const top=document.createElement('button');top.className='totop';top.setAttribute('aria-label','Back to top');top.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';document.body.append(top);
top.onclick=()=>lenis?lenis.scrollTo(0,{duration:1.6}):scrollTo({top:0,behavior:reduce?'auto':'smooth'});
let lastY=0;
function onScroll(){const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${m>0?y/m:0})`;top.classList.toggle('on',y>700);if(nav){nav.classList.toggle('hide',y>lastY&&y>320&&!nav.classList.contains('open'));nav.classList.toggle('solid',y>40)}lastY=y}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const bg=$('.burger');bg&&bg.addEventListener('click',()=>{nav.classList.toggle('open');bg.setAttribute('aria-expanded',nav.classList.contains('open'))});

/* ---------- split text, reveals, counters, bars, rings, scramble ---------- */
$$('[data-split]').forEach(el=>{
  const chars=el.dataset.split==='chars';let i=0;
  const walk=n=>[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const s=document.createElement('span');s.className='w';s.innerHTML=chars?[...w].map(ch=>`<span class="c" style="--i:${i++}">${ch}</span>`).join(''):`<span class="c" style="--i:${i++}">${w}</span>`;f.append(s)});c.replaceWith(f)}
    else if(c.nodeType===1&&!c.classList.contains('w'))walk(c)});
  walk(el);el.classList.add('split');
});
const scramble=el=>{if(reduce)return;const txt=el.dataset.text||el.textContent,ch='ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+<>/0123456789';el.dataset.text=txt;let f=0;const tot=txt.length*2+10;
  (function s(){el.textContent=[...txt].map((c,k)=>c===' '?' ':k<(f-10)/2?c:ch[Math.floor(Math.random()*ch.length)]).join('');if(f++<tot)setTimeout(s,28);else el.textContent=txt})()};
/* odometer: each digit rolls into place */
function odo(el){const v=String(el.dataset.odo);el.innerHTML=[...v].map((d,i)=>`<span class="odc"><span class="odd" style="--n:${d};--i:${i}">${[0,1,2,3,4,5,6,7,8,9].map(n=>`<span>${n}</span>`).join('')}</span></span>`).join('')+(el.dataset.suf?`<span class="ods">${el.dataset.suf}</span>`:'');el.setAttribute('aria-label',v+(el.dataset.suf||''));requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('rolled')))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.classList.add('in');
  if(el.dataset.count){const end=+el.dataset.count,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1700),v=Math.round(end*(1-Math.pow(1-k,3)));el.textContent=v+(el.dataset.suf||'');if(k<1)requestAnimationFrame(f)})(t0)}
  if(el.dataset.bar)el.style.setProperty('--v',el.dataset.bar/100);
  if(el.dataset.ring)el.style.setProperty('--v',el.dataset.ring/100);
  if(el.hasAttribute('data-scramble'))scramble(el);
  if(el.dataset.odo)odo(el);
}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
PF.observe=(r=document)=>$$('[data-rv],.split,[data-count],[data-bar],[data-ring],[data-scramble],[data-in],[data-odo]',r).forEach(el=>{if(!el.classList.contains('in'))io.observe(el)});
document.addEventListener('pf:ready',()=>PF.observe());

/* ---------- pointer: card tilt, spotlight, depth parallax (buttons never move) ---------- */
if(matchMedia('(pointer:fine)').matches&&!reduce){
  let tilted=null,pq=false,px_=0,py_=0;const DEP=$$('[data-depth]');
  document.addEventListener('pointermove',e=>{
    const c=e.target.closest('[data-tilt],.card');
    if(tilted&&tilted!==c){tilted.style.transform='';tilted=null}
    if(c){const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
      if(T.tilt!==false){tilted=c;c.style.transform=`perspective(1000px) rotateX(${(.5-y)*(T.tilt||6)}deg) rotateY(${(x-.5)*(T.tilt||6)*1.3}deg) translateY(-4px)`}}
    px_=e.clientX;py_=e.clientY;if(!pq){pq=true;requestAnimationFrame(()=>{pq=false;const fx=px_/innerWidth-.5,fy=py_/innerHeight-.5;DEP.forEach(d=>{const k=+d.dataset.depth;d.style.translate=`${(fx*k).toFixed(1)}px ${(fy*k).toFixed(1)}px`})})}
  },{passive:true});
}

/* ---------- home renderers (each runs only if its container exists) ---------- */
const ICON={pen:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>',ui:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 14h8"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'};
PF.icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const SERV=[['pen','Graphic & editorial design','Catalogs, brochures, magazines, reports and brand identities, built on solid InDesign templates that scale to hundreds of pages.'],['ui','UI/UX & web design','User-centred interfaces in Figma and Adobe XD, from wireframes and design systems to polished, clickable prototypes.'],['code','Front-end development','Responsive, animated websites and web apps with HTML, CSS, JavaScript, Bootstrap and React. Fast, accessible, pixel-true.'],['bolt','Automation & data','InDesign scripts, EasyCatalog and Power Apps workflows that remove repetitive work, plus Databricks-certified analysis and dashboards.']];
const put=(id,h)=>{const el=$(id);if(el)el.innerHTML=h;return el};
put('#svl',SERV.map((s,i)=>`<article class="svc" data-rv="${T.svcRv||'up'}" data-tilt style="--d:${i*.09}s"><div class="ic">${PF.icon(s[0])}</div><h3>${s[1]}</h3><p>${s[2]}</p><span class="go">${arrow}</span></article>`).join(''));
$$('[data-feat]').forEach(el=>{const [k,ids]=el.dataset.feat.split(':');el.innerHTML=ids.split(',').map((i,n)=>card((k==='d'?DESIGN:DEV)[+i],k,+i,n*.08)).join('')+(el.dataset.more?el.dataset.more:'')});
const bar=([n,v],i)=>`<div class="bar" data-bar="${v}" style="--d:${i*.08}s"><div class="bt"><span>${n}</span><b>${v}%</b></div><div class="tr"><i></i></div></div>`;
put('#skD',SKILLS.design.map(bar).join(''));put('#skV',SKILLS.dev.map(bar).join(''));
put('#rings',[...SKILLS.design.map(s=>[...s,'d']),...SKILLS.dev.map(s=>[...s,'v'])].map(([n,v,k],i)=>`<div class="ring ${k}" data-ring="${v}" style="--d:${i*.06}s"><svg viewBox="0 0 120 120"><circle class="rt" cx="60" cy="60" r="50"/><circle class="rv" cx="60" cy="60" r="50" pathLength="100"/></svg><b>${v}<small>%</small></b><span>${n}</span></div>`).join(''));
put('#xp',XP.map((x,i)=>`<article class="job ${x.edu?'edu':''}" data-rv="${T.xpRv||'up'}" style="--d:${i*.1}s"><span class="when">${x.when}</span><h3>${x.t}</h3><span class="org">${x.org}</span><p>${x.d}</p><div class="tags">${x.tags.map(t=>`<span>${t}</span>`).join('')}</div></article>`).join(''));
const TROPHY='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M14 6h20v12a10 10 0 0 1-20 0z"/><path d="M14 10H7v3a7 7 0 0 0 7 7M34 10h7v3a7 7 0 0 1-7 7M24 28v8M16 42h16l-2-6H18z"/></svg>';
put('#awG',AWARDS.map((a,i)=>`<article class="award" data-rv="${T.awRv||'up'}" data-tilt style="--d:${i*.1}s"><span class="ay">${a.y}</span><span class="ti">${TROPHY}</span><h3>${a.t}</h3><span class="org">eClerx · ${a.y}</span><p>${a.d}</p></article>`).join(''));
const HEX='<svg class="hx" viewBox="0 0 84 92"><path class="h1" d="M42 3 80 24v44L42 89 4 68V24Z"/><path class="h2" d="M42 14 70 30v32L42 78 14 62V30Z"/><path class="h3" d="m29 46 9 9 18-19"/></svg>';
put('#ceG',CERTS.map((c,i)=>`<article class="cert ${c.big?'big':''}" data-rv="${T.ceRv||'up'}" data-tilt style="--d:${i*.08}s">${HEX}<div><h3>${c.t}</h3><div class="by">${c.by}</div><small>${c.date}${c.id?' · '+c.id:''}</small></div></article>`).join(''));
$$('[data-marquee]').forEach(m=>{const items=m.dataset.marquee.split('|');m.innerHTML=`<div class="mt">${[...items,...items].map(t=>`<span>${t}</span>`).join('')}</div>`});
$$('#yr').forEach(y=>y.textContent=new Date().getFullYear());

/* ---------- project matcher ---------- */
const sk=Object.fromEntries([...SKILLS.design,...SKILLS.dev]);
const NEEDS=[['Brand identity',['Adobe Illustrator','Adobe Photoshop'],'d',['Branding'],'Brand identity'],['Print & editorial',['Adobe InDesign','Adobe Illustrator'],'d',['Editorial','Print'],'Graphic / editorial design'],['UI/UX design',['Figma (UI/UX)','Adobe XD'],'d',['UI/UX'],'UI/UX design'],['Social & packaging',['Adobe Photoshop','Adobe Illustrator'],'d',['Social','Packaging'],'Graphic / editorial design'],['Website',['HTML & CSS','JavaScript','Bootstrap'],'v',['Website','Landing page'],'Website development'],['Web app (React)',['React JS','JavaScript'],'v',['Web app'],'Web app'],['Workflow automation',['Adobe InDesign','Power Apps'],'v',['Automation'],'Automation / scripting'],['Data dashboard',['Databricks (certified)'],'v',['Dashboard'],'Data dashboard']];
const pick=$('#pick'),panel=$('#panel'),sel=new Set();
if(pick&&panel){
  pick.innerHTML=NEEDS.map((n,i)=>`<button type="button" aria-pressed="false" data-i="${i}">${n[0]}</button>`).join('');
  pick.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);b.setAttribute('aria-pressed',sel.has(i));V().face(sel.has(i)?'happy':'think',700)});
  $('#go').addEventListener('click',()=>{
    if(!sel.size){V().say('Pick at least one thing you need first. Then I can work my magic!',3500,'sad');V().act('shake',600);return}
    const ns=[...sel].map(i=>NEEDS[i]),skills=[...new Set(ns.flatMap(n=>n[1]))],num=skills.filter(s=>sk[s]),avg=num.length?Math.round(num.reduce((a,s)=>a+sk[s],0)/num.length):null;
    const pool=ns.flatMap(n=>(n[2]==='d'?DESIGN:DEV).map((p,i)=>({p,i,k:n[2]})).filter(o=>n[3].includes(o.p.cat))),picks=[];
    for(let r=0;picks.length<3&&r<pool.length*2;r++){const o=pool[(r*5)%pool.length];if(!picks.includes(o))picks.push(o)}
    panel.classList.add('busy');panel.innerHTML='<div class="scanl"></div><div class="plog"></div>';V().face('check');V().say('Let me check his skills against your list…',2600);
    const lines=[`reading your brief: ${ns.map(n=>n[0]).join(', ')}`,`scanning ${DESIGN.length+DEV.length} projects…`,`comparing ${skills.length} skills…`,`drafting your brief… done ✓`],lg=$('.plog',panel);let k=0;
    const iv=setInterval(()=>{lg.innerHTML+=`<div>› ${lines[k++]}</div>`;if(k>=lines.length){clearInterval(iv);setTimeout(show,450)}},reduce?10:430);
    function show(){
      panel.classList.remove('busy');
      const label=avg===null?'Certified match':avg>=85?'Excellent match':avg>=75?'Strong match':'Good match';
      panel.innerHTML=`<div class="res"><div class="rtop"><div class="ring big" style="--v:0"><svg viewBox="0 0 120 120"><circle class="rt" cx="60" cy="60" r="50"/><circle class="rv" cx="60" cy="60" r="50" pathLength="100"/></svg><b>${avg===null?'✓':avg+'<small>%</small>'}</b></div><div><h3>${label}</h3><p>${avg===null?'Databricks Certified Data Analyst Associate.':'Average of his self-rated skill levels for these needs.'}</p></div></div>
      <div class="bars">${skills.map((s,i)=>bar([s.replace(' (certified)',''),sk[s]||100],i).replace(/<b>100%<\/b>/,sk[s]?'<b>100%</b>':'<b>Certified</b>')).join('')}</div>
      ${picks.length?`<p class="rel">Related projects</p><div class="mini">${picks.map(o=>card(o.p,o.k,o.i)).join('')}</div>`:''}<button class="btn pri" id="brief" data-love>Send this brief ${arrow}</button></div>`;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{$$('.bar,.ring',panel).forEach(b=>{b.style.setProperty('--v',(b.dataset.bar||avg||100)/100);b.classList.add('in')});$$('.card',panel).forEach(c=>c.classList.add('in'))}));
      V().face('star',2200);V().burst('spark',8);V().act('hop',1000);setTimeout(()=>V().say(`Analysis complete: <b>${label}</b>! Press <b>Send this brief</b> and I'll fill in the contact form for you.`,6000),300);
      $('#brief').onclick=()=>{const f=$('#cf');if(!f)return;f.m.value=`Hi Vasanthan,\n\nI'm looking for help with: ${ns.map(n=>n[0]).join(', ')}.\n\nAbout the project:\n`;f.t.value=ns[0][4];
        PF.go($('#contact'));setTimeout(()=>{f.m.focus({preventScroll:true});f.m.setSelectionRange(f.m.value.length,f.m.value.length)},900);V().say('Brief added! Just finish the message and add your name.',4200,'love')};
    }
  });
}

/* ---------- contact ---------- */
put('#em',S.email);put('#ph',S.phone);$$('.eml').forEach(e=>e.textContent=S.email);
const gh=$('#gh');gh&&(gh.href=S.portfolio||S.github);
$$('[data-soc]').forEach(a=>{const u=S[a.dataset.soc];if(u)a.href=u;else a.remove()});
const li=$('#li');if(li){if(S.linkedin){li.href=S.linkedin;$('b',li).textContent='Connect on LinkedIn'}else li.removeAttribute('href')}
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const v=b.dataset.copy==='email'?S.email:S.phone;try{await navigator.clipboard.writeText(v);b.textContent='Copied!';V().face('happy',1500);V().burst('spark',5)}catch(e){b.textContent='Select & copy'}setTimeout(()=>b.textContent='Copy',2000)}));
const cf=$('#cf');let body='';
if(cf){
  const ok=$('.ok',cf),send=$('.cf-send',cf),cnt=$('.cnt b',cf);
  const valid=i=>i.value.trim()&&(i.type!=='email'||/^\S+@\S+\.\S+$/.test(i.value.trim()));
  const mark=(i,show)=>{const l=i.closest('.fl');if(!l)return;const v=!!valid(i);l.classList.toggle('good',v);if(show||l.classList.contains('bad'))l.classList.toggle('bad',!v)};
  cf.addEventListener('focusout',e=>{if(e.target.matches('.fl input,.fl textarea')&&e.target.value)mark(e.target,true)});
  cf.addEventListener('input',e=>{const i=e.target;if(i.matches('.fl input,.fl textarea'))mark(i,false);if(i.name==='m'&&cnt)cnt.textContent=i.value.length;
    if(send.classList.contains('done')){send.classList.remove('go','done');ok.classList.remove('on')}});
  cf.addEventListener('submit',e=>{e.preventDefault();
    const req=[...cf.querySelectorAll('[required]')],bad=req.filter(i=>!valid(i));
    req.forEach(i=>mark(i,true));
    if(bad.length){const l=bad[0].closest('.fl');bad[0].focus();if(l){l.classList.remove('shk');void l.offsetWidth;l.classList.add('shk')}
      V().act('shake',600);V().face('sad',1800);V().say(bad[0].name==='e'?"Hmm, that email looks a little off. Mind checking it?":"Oops, one more field to fill in!",3500);return}
    body=`${cf.m.value}\n\nProject type: ${cf.t.value}\nTimeline: ${cf.w.value}\n\n${cf.n.value}\n${cf.e.value}`;
    $('#mailgo').href=`mailto:${S.email}?subject=${encodeURIComponent('Project enquiry: '+cf.t.value)}&body=${encodeURIComponent(body)}`;
    send.classList.add('go');setTimeout(()=>{send.classList.add('done');ok.classList.add('on');V().face('love',2600);V().act('flip',1000);V().sign('Sent!','#4ee38a');V().burst('heart',9);V().say('Your message is ready! Open it in your email app or copy it.',5000)},650);
  });
  $('#cpmsg').onclick=async()=>{try{await navigator.clipboard.writeText(`To: ${S.email}\n\n`+body);$('#cpmsg').textContent='Copied!'}catch(e){$('#cpmsg').textContent='Copy failed'}};
}

/* ---------- gallery pages ---------- */
const grid=$('#grid');
if(grid){
  const kind=document.body.dataset.kind,LIST=kind==='d'?DESIGN:DEV,cats=['All',...new Set(LIST.map(p=>p.cat))],n=c=>c==='All'?LIST.length:LIST.filter(p=>p.cat===c).length;
  put('#cnt',`<div><b data-count="${LIST.length}">0</b><span>Projects</span></div><div><b data-count="${cats.length-1}">0</b><span>${kind==='d'?'Disciplines':'Project types'}</span></div><div><b data-count="${new Set(LIST.flatMap(p=>p.tags)).size}">0</b><span>Tools used</span></div>`);
  put('#flt',cats.map((c,i)=>`<button class="chip ${i?'':'on'}" data-c="${c}" aria-pressed="${!i}">${c}<small>${n(c)}</small></button>`).join('')+`<input class="search" type="search" placeholder="Search projects or tools…" aria-label="Search projects">`);
  let cat='All',q='';
  const SAY=window.CAT_SAY||{};
  const render=()=>{const list=LIST.map((p,i)=>({p,i})).filter(({p})=>(cat==='All'||p.cat===cat)&&(!q||(p.t+' '+p.d+' '+p.tags.join(' ')+' '+p.cat).toLowerCase().includes(q)));
    grid.innerHTML=list.map(({p,i},k)=>card(p,kind,i,Math.min(k,8)*.05)).join('');$('#empty').hidden=!!list.length;PF.observe(grid)};
  render();
  $('#flt').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;cat=b.dataset.c;$$('.chip').forEach(c=>{c.classList.toggle('on',c===b);c.setAttribute('aria-pressed',c===b)});render();V().face('check',1200);if(SAY[cat])V().say(SAY[cat],3400)});
  let st;$('.search').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();V().face('think',900);clearTimeout(st);st=setTimeout(()=>{render();if(q&&!grid.children.length)V().say("Hmm, nothing matches that. Try another word?",3000,'sad');else if(q)V().face('star',900)},180)});
}
}
