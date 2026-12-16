/* ===== Mr.Vee: a cute guide robot with face reactions, chat and a guided tour ===== */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const S=window.SITE||{},reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let mx=innerWidth/2,my=innerHeight/2;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
const star=(cx,cy,R,r=R*.45)=>Array.from({length:10},(_,i)=>{const a=Math.PI/5*i-Math.PI/2,d=i%2?r:R;return (cx+Math.cos(a)*d).toFixed(1)+','+(cy+Math.sin(a)*d).toFixed(1)}).join(' ');
const heart=(x,y,s=1)=>`M${x} ${y+8*s}l${-7*s} ${-7*s}a${4.5*s} ${4.5*s} 0 0 1 ${7*s} ${-6*s}a${4.5*s} ${4.5*s} 0 0 1 ${7*s} ${6*s}z`;
const FACE=`
<g class="f f-normal"><g class="eyes"><rect class="eye" x="38" y="49" width="12" height="18" rx="6"/><rect class="eye" x="70" y="49" width="12" height="18" rx="6"/><circle class="hi" cx="46.5" cy="53" r="2.2"/><circle class="hi" cx="78.5" cy="53" r="2.2"/></g><path class="ln" d="M54 76q6 5 12 0"/></g>
<g class="f f-happy"><path class="ln" d="M38 61q6-10 12 0M70 61q6-10 12 0"/><path class="mo" d="M52 71q8 11 16 0z"/></g>
<g class="f f-love"><path class="mo" d="${heart(44,53)}"/><path class="mo" d="${heart(76,53)}"/><path class="ln" d="M54 76q6 5 12 0"/></g>
<g class="f f-wow"><circle class="ef" cx="44" cy="58" r="8.5"/><circle class="ef" cx="76" cy="58" r="8.5"/><circle class="hi" cx="47" cy="55" r="2.6"/><circle class="hi" cx="79" cy="55" r="2.6"/><ellipse class="mo" cx="60" cy="78" rx="4" ry="5"/></g>
<g class="f f-think"><rect class="ef" x="40" y="47" width="10" height="15" rx="5"/><rect class="ef" x="72" y="45" width="10" height="15" rx="5"/><path class="ln" d="M70 40l14-3M53 77q3.5-3 7 0t7 0"/></g>
<g class="f f-check"><rect class="ef" x="38" y="51" width="11" height="15" rx="5.5"/><g class="bigeye"><circle class="ef" cx="77" cy="58" r="11"/><circle class="hi" cx="81" cy="54" r="3.6"/></g><path class="ln" d="M55 78h10"/><rect class="scan" x="23" y="36" width="74" height="2.5" rx="1"/></g>
<g class="f f-sleep"><path class="ln" d="M38 60q6 5 12 0M70 60q6 5 12 0"/><circle class="mo" cx="60" cy="77" r="2.6"/></g>
<g class="f f-wink"><path class="ln" d="M38 60q6-8 12 0M52 72q8 9 16 0"/><rect class="ef" x="70" y="49" width="12" height="18" rx="6"/><circle class="hi" cx="78.5" cy="53" r="2.2"/></g>
<g class="f f-sad"><rect class="ef" x="39" y="54" width="10" height="13" rx="5"/><rect class="ef" x="71" y="54" width="10" height="13" rx="5"/><path class="ln" d="M36 48l13 4M84 48l-13 4M53 80q7-6 14 0"/><path class="drop" d="M99 36q5 7 0 10q-5-3 0-10"/></g>
<g class="f f-dizzy"><path class="ln sp" d="M44 58m-2 0a2 2 0 1 1 4 0a4 4 0 1 1-8 0a6 6 0 1 1 12 0a8 8 0 1 1-16 0"/><path class="ln sp" d="M76 58m-2 0a2 2 0 1 1 4 0a4 4 0 1 1-8 0a6 6 0 1 1 12 0a8 8 0 1 1-16 0"/><path class="ln" d="M50 79q5-4 10 0t10 0"/></g>
<g class="f f-scared"><path class="ln" d="M37 51l12 7-12 7M83 51l-12 7 12 7"/><ellipse class="mo" cx="60" cy="78" rx="5" ry="6"/><path class="drop" d="M99 36q5 7 0 10q-5-3 0-10"/></g>
<g class="f f-laugh"><path class="ln" d="M37 58l11-5M37 58l11 5M83 58l-11-5M83 58l-11 5"/><path class="mo" d="M49 70q11 16 22 0z"/></g>
<g class="f f-angry"><path class="ln" d="M35 47l14 6M85 47l-14 6"/><rect class="ef" x="39" y="56" width="11" height="9" rx="4"/><rect class="ef" x="70" y="56" width="11" height="9" rx="4"/><path class="ln" d="M52 81q8-6 16 0"/></g>
<g class="f f-shy"><path class="ln" d="M38 62q6 4 12 0M70 62q6 4 12 0"/><path class="ln" d="M56 78q4 2.5 8 0"/></g>
<g class="f f-cool"><path class="ef" d="M31 52h58v3l-3 10a7 7 0 0 1-7 5h-9a7 7 0 0 1-7-5l-2-6h-2l-2 6a7 7 0 0 1-7 5h-9a7 7 0 0 1-7-5l-3-10z"/><path d="M38 56l5-0M67 56l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/><path class="ln" d="M53 80q8 3 15-4"/></g>
<g class="f f-silly"><rect class="ef" x="38" y="50" width="12" height="16" rx="6"/><circle class="hi" cx="46.5" cy="54" r="2.2"/><path class="ln" d="M70 58l12-5M70 58l12 5"/><path class="ln" d="M50 74h20"/><path d="M57 74v6a3.5 3.5 0 0 0 7 0v-6z" fill="#ff7a9a"/></g>
<g class="f f-star"><polygon class="ef" points="${star(44,58,10)}"/><polygon class="ef" points="${star(76,58,10)}"/><path class="mo" d="M52 72q8 11 16 0z"/></g>`;
const SVG=`<svg viewBox="0 0 120 150" aria-hidden="true"><defs><linearGradient id="veeShell" x1="0" y1="0" x2=".3" y2="1"><stop class="s1" offset=".1"/><stop class="s2" offset="1"/></linearGradient></defs>
<g class="dots"><circle cx="96" cy="16" r="3"/><circle cx="104" cy="11" r="3.4"/><circle cx="113" cy="6" r="3.8"/></g>
<text class="zz" x="92" y="20">z</text><text class="zz b" x="101" y="12">Z</text>
<g class="fl">
<g class="prop pr-boost"><path class="fm" d="M48 128q12 34 12 34q0 0 12-34z" fill="#ffb02e"/><path class="fm" d="M54 128q6 20 6 20q0 0 6-20z" fill="#fff4c2"/></g>
<ellipse class="glow" cx="60" cy="139" rx="15" ry="4"/>
<g class="ant"><path class="wire" d="M60 26C60 18 54 16 58 8"/><circle class="bulb" cx="58" cy="7" r="5.5"/></g>
<g class="arm-l"><path class="limb" d="M36 102q-14 4-16 17"/><circle class="hand" cx="20" cy="120" r="6"/></g>
<g class="arm-r"><path class="limb" d="M84 102q14 4 16 17"/><circle class="hand" cx="100" cy="120" r="6"/></g>
<g class="prop pr-wrench"><g class="wr"><rect x="97" y="94" width="6" height="28" rx="3" fill="#9fb0c0"/><path d="M92 94a8.5 8.5 0 0 1 16 0l-3.5 4h-9z" fill="#c9d5e0"/></g></g>
<g class="prop pr-broom"><g class="bm"><line x1="106" y1="78" x2="96" y2="138" stroke="#b07a3c" stroke-width="4" stroke-linecap="round"/><path d="M86 134h18l7 16H80z" fill="var(--vee-acc)"/><path d="M88 140v8M95 140v9M102 140v8" stroke="#c99a00" stroke-width="1.5"/></g></g>
<g class="prop pr-roller"><g class="rl"><path d="M100 122V98h18" stroke="#9fb0c0" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="106" y="84" width="26" height="13" rx="6" fill="var(--vee-acc)"/></g></g>
<g class="prop pr-cloth"><path class="cl" d="M92 112q6-6 12 0t12 0l-2 13q-6 4-12 0t-10 0z" fill="#78e6ff"/></g>
<g class="prop pr-sign"><line x1="20" y1="124" x2="20" y2="22" stroke="#9fb0c0" stroke-width="3" stroke-linecap="round"/><g class="flag"><rect x="-42" y="22" width="62" height="26" rx="6" fill="var(--vee-acc)"/><text x="-11" y="40" text-anchor="middle" font-size="11" font-weight="800" font-family="sans-serif" fill="#1c2229">HIRE ME</text></g></g>
<rect class="shell" x="34" y="92" width="52" height="40" rx="20"/><circle class="belly" cx="60" cy="111" r="10"/><path class="heart" d="${heart(60,105,.62)}"/>
<rect class="ear" x="5" y="50" width="11" height="26" rx="5.5"/><rect class="ear" x="104" y="50" width="11" height="26" rx="5.5"/>
<rect class="shell" x="12" y="24" width="96" height="74" rx="34"/>
<path d="M30 37q10-8 25-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>
<rect class="scr" x="21" y="34" width="78" height="54" rx="24"/>
<rect x="26" y="37" width="38" height="8" rx="4" fill="#fff" opacity=".06"/>
<ellipse class="blush" cx="32" cy="75" rx="6" ry="3.4"/><ellipse class="blush" cx="88" cy="75" rx="6" ry="3.4"/>
${FACE}
<g class="prop pr-laptop"><path d="M32 100h56l-5 22H37z" fill="#2a323c" stroke="#9fb0c0" stroke-width="2" stroke-linejoin="round"/><rect x="24" y="121" width="72" height="6" rx="3" fill="#9fb0c0"/><path class="code" d="M51 106l-5 5 5 5M69 106l5 5-5 5M63 104l-6 14" stroke="var(--vee-acc)" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
<g class="mag"><line class="handle" x1="88" y1="70" x2="103" y2="90"/><circle class="lens" cx="77" cy="58" r="15"/><path d="M68 50a12 12 0 0 1 8-4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/></g>
</g></svg>`;
const FX={heart:'<svg viewBox="0 0 24 24"><path d="M12 21l-8.5-8.3A5 5 0 0 1 12 6a5 5 0 0 1 8.5 6.7z"/></svg>',spark:'<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>',note:'<svg viewBox="0 0 24 24"><path d="M9 18.5a3 3 0 1 1-2-2.8V4l12-2v12.5a3 3 0 1 1-2-2.8V6.3L9 7.7z"/></svg>',bolt:'<svg viewBox="0 0 24 24"><path d="M13 2 3 14h8l-1 8 10-12h-8z"/></svg>',code:'<svg viewBox="0 0 24 24"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" style="fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round"/></svg>',dust:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" style="fill:#c5d0da;opacity:.8"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" style="fill:none;stroke:#4ee38a;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round"/></svg>',zz:'<svg viewBox="0 0 24 24"><path d="M5 5h10L5 19h10M15 3h6l-6 8h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>'};
const pick=a=>a[Math.floor(Math.random()*a.length)];

const KB=[
 {k:['hi','hello','hey','yo','hai','vanakkam'],e:'happy',a:()=>`Hello hello! I'm <b>Mr.Vee</b>. Ask me about Vasanthan's <b>skills</b>, <b>projects</b>, <b>certifications</b>, or how to <b>hire</b> him.`},
 {k:['who are you','your name','mr.vee','mr vee','vee','robot','bot'],e:'wink',a:()=>`I'm <b>Mr.Vee</b>, Vasanthan's tiny robot assistant. I fly around, inspect projects with my magnifying glass, and answer questions from his profile.`},
 {k:['who','about','vasanthan','himself','introduce','summary'],e:'happy',a:()=>`Vasanthan is a <b>Senior Graphic Designer</b> and <b>front-end developer</b> with 3+ years of experience. He designs editorial layouts, brands and UI, writes InDesign scripts that automate production, builds websites with HTML, CSS, JavaScript and React, and is a <b>Databricks Certified Data Analyst Associate</b>.`},
 {k:['skill','stack','tool','tech','know','figma','photoshop','illustrator','xd','bootstrap','react','javascript','html','css','php','mysql','jquery','redux'],e:'star',a:()=>`<b>Design:</b> ${SKILLS.design.map(s=>s[0]+' '+s[1]+'%').join(', ')}.<br><b>Development:</b> ${SKILLS.dev.map(s=>s[0]+' '+s[1]+'%').join(', ')}.<br><b>Data:</b> Databricks SQL and dashboards.`},
 {k:['design','branding','logo','editorial','print','brochure','catalog','packaging','social','poster'],e:'love',a:()=>`${DESIGN.length} featured design projects from Behance: magazine covers, a company profile, a brand kit, a poster and app and web UI. <a href="design.html">Open the design gallery →</a>`},
 {k:['develop','website','web','code','coding','app','landing','frontend','front-end','dev','project'],e:'star',a:()=>`${DEV.length}+ builds: websites, web apps, landing pages, dashboards and automation scripts. <a href="development.html">See the development work →</a>`},
 {k:['experience','work','job','eclerx','company','career','years','freelance'],e:'check',a:()=>`Since <b>Dec 2022</b> he's been at <b>eClerx</b> (Senior Analyst, Graphics: creative design &amp; automation). He also freelances as a <b>front-end developer</b> since 2024, taught front-end at <b>Sree Yanthra Solution</b> (May–Oct 2024), and started as a Quality Analyst at Personiv.`},
 {k:['indesign','script','automat','extendscript','easycatalog','power apps','powerapps'],e:'wow',a:()=>`Automation is his superpower: <b>InDesign scripts</b> that streamline production, plus <b>EasyCatalog</b> and <b>Power Apps</b> to speed up team workflows.`},
 {k:['databricks','data','sql','analyst','dashboard','analytics'],e:'star',a:()=>`He's a <b>Databricks Certified Data Analyst Associate</b> (issued July 2026, valid until July 2028), so he can query the data <i>and</i> design the dashboard.`},
 {k:['cert','certified','certificate','adobe','udemy','course'],e:'star',a:()=>CERTS.map(c=>`• <b>${c.t}</b>, ${c.by} (${c.date})`).join('<br>')},
 {k:['award','achiev','recognition','employee of the year','super'],e:'love',a:()=>`<b>Employee of the Year</b> twice (2023, 2024) and <b>Super Achiever</b> (2024) at eClerx, for quality, speed and accuracy.`},
 {k:['educat','degree','college','study','physics','bsc','course','training'],e:'happy',a:()=>`B.Sc. Physics from Kongunadu Arts &amp; Science College (2019–2022), <b>89% with distinction</b>, plus a full-stack C-Tech Specialist Program at Image Creative Education (2022–2024).`},
 {k:['teach','faculty','mentor','trainer'],e:'happy',a:()=>`Yes! He spent 6 months as a <b>front-end development faculty</b> at Sree Yanthra Solution.`},
 {k:['hire','contact','email','mail','phone','call','reach','available','freelance','work with','talk'],e:'love',a:()=>`Wonderful choice! Email <b>${S.email}</b> or call <b>${S.phone}</b>, or use the form: <a href="index.html#contact">Go to contact →</a>`},
 {k:['behance','dribbble','github','linkedin','social','profile','whatsapp'],e:'wink',a:()=>[S.behance&&`<a href="${S.behance}" target="_blank" rel="noopener">Behance →</a>`,S.dribbble&&`<a href="${S.dribbble}" target="_blank" rel="noopener">Dribbble →</a>`,S.github&&`<a href="${S.github}" target="_blank" rel="noopener">GitHub →</a>`,S.linkedin&&`<a href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn →</a>`,S.whatsapp&&`<a href="${S.whatsapp}" target="_blank" rel="noopener">WhatsApp →</a>`].filter(Boolean).join('<br>')},
 {k:['price','cost','rate','budget','charge','quote'],e:'think',a:()=>`Every project is different. Send a short brief through the <a href="index.html#contact">contact form</a> and he'll reply with a quote and timeline.`},
 {k:['resume','cv'],e:'check',a:()=>S.resume?`Here you go: <a href="${S.resume}" target="_blank" rel="noopener">open resume →</a>`:`His experience, skills, awards and certifications are all on the home page. For the PDF, email <b>${S.email}</b>.`},
 {k:['tour','guide','show me','help'],e:'happy',a:()=>{setTimeout(()=>Vee.tour(),700);return `Tour starting! Follow me.`}},
 {k:['thank','thanks','cool','nice','awesome','great','love'],e:'love',a:()=>`Aww, thank you! When you're ready, <a href="index.html#contact">say hi to Vasanthan</a>.`}
];
function answer(q){
  q=q.toLowerCase();let best=null,sc=0;
  const has=k=>k.length<4?new RegExp('\\b'+k.replace('.','\\.')+'\\b').test(q):q.includes(k);
  KB.forEach(x=>{const s=x.k.reduce((a,k)=>a+(has(k)?k.length:0),0);if(s>sc){sc=s;best=x}});
  return best?{h:best.a(),e:best.e}:{h:`Hmm, my circuits don't know that one yet. Try asking about <b>skills</b>, <b>design work</b>, <b>dev projects</b>, <b>certifications</b> or <b>how to hire</b> Vasanthan.`,e:'sad'};
}

const Vee=(()=>{
  const el=document.createElement('div');el.className='vee';el.dataset.e='normal';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Mr.Vee, your guide robot. Open chat');
  el.innerHTML=`<div class="in">${SVG}</div><span class="shadow"></span><span class="tag">Mr.Vee · tap me!</span><span class="vsign" aria-hidden="true"></span>`;
  const bub=document.createElement('div');bub.className='vbub';bub.setAttribute('role','status');bub.setAttribute('aria-live','polite');
  const chat=document.createElement('div');chat.className='vchat';chat.setAttribute('aria-label','Chat with Mr.Vee');
  const mini=SVG.replace('id="veeShell"','id="veeShell2"').replace(/url\(#veeShell\)/g,'url(#veeShell2)');
  chat.innerHTML=`<header><div class="av vee" data-e="happy" style="position:static;transform:none;width:44px;height:44px;cursor:default">${mini}</div><div><b>Mr.Vee</b><small><i></i>Online · loves good design</small></div><button aria-label="Close chat">×</button></header>
  <div class="log" aria-live="polite" data-lenis-prevent></div><div class="qs">${['Who is Vasanthan?','Skills','Design work','Dev projects','Certifications','Awards','How to hire?','Take the tour'].map(q=>`<button>${q}</button>`).join('')}</div>
  <form><input placeholder="Ask Mr.Vee anything…" aria-label="Message" autocomplete="off"><button aria-label="Send">➜</button></form><div class="note">Mr.Vee answers from Vasanthan's profile.</div>`;
  document.body.append(el,bub,chat);
  const log=$('.log',chat),avatar=$('.av',chat);
  let X=innerWidth+60,Y=innerHeight*.6,hideT,idleT,sleepT,faceT,touring=false,chatOpen=false,drag=false,lookAt=null,said=new Set(),hoverN=0;
  const W=()=>el.offsetWidth,H=()=>el.offsetHeight;

  function face(e,ms){el.dataset.e=e;clearTimeout(faceT);if(ms)faceT=setTimeout(()=>{el.dataset.e='normal'},ms)}
  function sign(t,c){const sg=el.querySelector('.vsign');if(!sg||reduce)return;sg.textContent=t;sg.style.setProperty('--sc',c||'var(--vee-acc)');sg.classList.remove('on');void sg.offsetWidth;sg.classList.add('on')}
  const dock=(fy,instant)=>moveTo(innerWidth-W()-(innerWidth<700?10:22),Math.max(.14,Math.min(.82,fy))*innerHeight-H()/2,instant);
  function act(c,ms=1000){el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)}
  function burst(kind='spark',n=7,ox,oy){if(reduce)return;const cx=ox??X+W()/2,cy=oy??Y+H()*.3;for(let i=0;i<n;i++){const s=document.createElement('span');s.className='vfx';s.innerHTML=FX[kind];const a=-Math.PI/2+(Math.random()-.5)*2.4,d=50+Math.random()*60;s.style.cssText=`left:${cx-9}px;top:${cy-9}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;--r:${(Math.random()-.5)*90}deg;animation-delay:${i*.04}s`;document.body.append(s);setTimeout(()=>s.remove(),1500)}}
  function moveTo(x,y,instant){
    x=Math.max(8,Math.min(innerWidth-W()-8,x));y=Math.max(76,Math.min(innerHeight-H()-16,y));
    const dx=x-X;if(Math.abs(dx)+Math.abs(y-Y)>40&&!instant&&!reduce){el.style.setProperty('--tilt',Math.max(-16,Math.min(16,dx/22))+'deg');el.classList.add('fly');clearTimeout(el._ft);el._ft=setTimeout(()=>el.classList.remove('fly'),1300)}
    X=x;Y=y;el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px');place();
  }
  const moveFrac=(fx,fy)=>moveTo(fx*innerWidth-W()/2,fy*innerHeight-H()/2);
  function place(){
    const bw=bub.offsetWidth||300,bh=bub.offsetHeight||110,right=X+W()/2>innerWidth/2;
    let bx=right?X-bw+12:X+W()-12,by=Y-bh+14;if(by<80)by=Y+H()-4;
    bub.style.left=Math.max(12,Math.min(innerWidth-bw-12,bx))+'px';bub.style.top=Math.min(innerHeight-bh-10,by)+'px';
    bub.style.transformOrigin=right?'bottom right':'bottom left';
  }
  function say(html,ms=6000,e,acts){
    if(chatOpen)return;
    bub.innerHTML=`<button class="x" aria-label="Dismiss">×</button><span class="who">Mr.Vee</span>${html}${acts?`<div class="acts">${acts.map((a,i)=>`<button class="${a.p?'p':''}" data-a="${i}">${a.t}</button>`).join('')}</div>`:''}`;
    bub._a=acts;bub.classList.add('on');place();requestAnimationFrame(place);
    if(e)face(e,ms?Math.min(ms,3200):3200);
    clearTimeout(hideT);if(ms)hideT=setTimeout(hide,ms);
  }
  function hide(){bub.classList.remove('on')}
  bub.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('x')){hide();if(touring)endTour();return}const a=bub._a&&bub._a[b.dataset.a];a&&a.f()});

  /* eyes follow the pointer, or whatever Mr.Vee is watching */
  const eyes=$('.eyes',el);
  (function look(){const cx=X+W()/2,cy=Y+H()*.38;let tx=mx,ty=my;if(lookAt){const r=lookAt.getBoundingClientRect();tx=r.left+r.width/2;ty=r.top+r.height/2}
    const a=Math.atan2(ty-cy,tx-cx),d=Math.min(1,Math.hypot(tx-cx,ty-cy)/120);const v=`translate(${(Math.cos(a)*4.5*d).toFixed(1)}px,${(Math.sin(a)*3.5*d).toFixed(1)}px)`;if(v!==eyes._v){eyes._v=v;eyes.style.transform=v}requestAnimationFrame(look)})();

  /* idle: wander, then nap */
  function poke(){
    if(el.dataset.e==='sleep'){face('wow',900);act('hop',1000);setTimeout(()=>say("Huh? I wasn't sleeping! I was… defragmenting.",3200,'wink'),300)}
    clearTimeout(idleT);clearTimeout(sleepT);idleT=setTimeout(wander,6000);
    sleepT=setTimeout(()=>{if(!chatOpen&&!touring){hide();face('sleep')}},42000);
  }
  const busy=()=>tasking||touring||chatOpen||drag||flinging||reduce||el.dataset.e==='sleep'||document.hidden;
  let tasking=false;
  function task(prop,ms,cls,done){tasking=true;el.classList.add('p-'+prop);cls&&el.classList.add(cls);setTimeout(()=>{el.classList.remove('p-'+prop);cls&&el.classList.remove(cls);tasking=false;done&&done()},ms)}
  const visibleEl=sel=>$$(sel).filter(n=>{const r=n.getBoundingClientRect();return r.top>90&&r.bottom<innerHeight-40&&r.width>0});
  const TASKS={
    fix(){dock(pick([.4,.55,.65]));
      setTimeout(()=>{face('check');say(pick(["Tightening a few bolts on this layout…","Quick maintenance, hold on!","Aligning these pixels to the grid…"]),2600);let k=0;const iv=setInterval(()=>{burst('bolt',1);if(++k>6)clearInterval(iv)},380);
        task('wrench',3000,'t-fix',()=>{face('happy',1500);burst('check',3);act('hop',900)})},1300)},
    sweep(){dock(.8);setTimeout(()=>{face('happy');say(pick(["Sweeping up stray pixels…","Keeping the portfolio spotless!"]),2800);task('broom',3600,'t-sweep',()=>face('wink',1400));
      let k=0;const iv=setInterval(()=>{moveTo(X+(k%2?60:-60),Y,false);burst('dust',2,X+W()*.85,Y+H()*.95);if(++k>3)clearInterval(iv)},800)},1500)},
    code(){face('think');say(pick(["Pushing a commit for Vasanthan…","Compiling some fresh ideas…","Refactoring the vibes…"]),3200);task('laptop',3600,'t-type',()=>{face('star',1600);burst('check',3);say("Shipped! ✔",1800)});
      let k=0;const iv=setInterval(()=>{burst('code',1);if(++k>6)clearInterval(iv)},450)},
    sign(){face('love');act('hop',1000);say(pick(["Psst! He's <b>available for projects</b>.","Now hiring: <b>you</b>, as Vasanthan's next client!"]),3600);task('sign',3800,'t-sign',()=>face('wink',1200))},
    paint(){const y=Y+H()*.7;say("A fresh coat of sunshine yellow!",2600);face('happy');task('roller',2800,'t-paint',()=>{face('star',1200)});
      if(!reduce){const st=document.createElement('span');st.className='vpaint';st.style.cssText=`top:${y}px;right:${innerWidth-X-6}px`;document.body.append(st);setTimeout(()=>st.remove(),4200)}},
    polish(){const hp=$('.hpic');if(!hp){TASKS.code();return}const r=hp.getBoundingClientRect();if(r.bottom<120||r.top>innerHeight-100){TASKS.sign();return}
      moveTo(r.right-W()*.4,r.top+r.height*.35);setTimeout(()=>{face('happy');say("Polishing the photo card. Try hovering it!",3000);task('cloth',3000,'t-polish',()=>face('star',1400));let k=0;const iv=setInterval(()=>{burst('spark',1,r.left+Math.random()*r.width,r.top+Math.random()*r.height*.8);if(++k>6)clearInterval(iv)},400)},1500)}
  };
  const STUNTS={
    loop(){if(reduce)return;face('star');el.classList.add('drag');tasking=true;const up=Y>260,X0=X,cy0=up?Y-90:Y+90,a0=up?Math.PI/2:-Math.PI/2,t0=performance.now(),D=1600;
      (function st(t){const k=Math.min(1,(t-t0)/D),a=a0+k*Math.PI*2;X=Math.max(8,Math.min(innerWidth-W()-8,X0+Math.cos(a)*110-Math.cos(a0)*110));Y=Math.max(76,cy0+Math.sin(a)*90);
        el.style.setProperty('--x',X+'px');el.style.setProperty('--y',Y+'px');el.style.setProperty('--sw',(k*360)+'deg');if(Math.random()<.4)burst('spark',1);
        if(k<1)requestAnimationFrame(st);else{el.style.setProperty('--sw','0deg');requestAnimationFrame(()=>el.classList.remove('drag'));tasking=false;act('land',600);face('laugh',1600);say(pick(["Loop-de-loop! Nailed it.","Did you see that? Pure skill."]),2400)}})(t0)},
    rocket(){if(reduce)return;tasking=true;el.classList.add('p-boost','t-boost');face('wow');say("3… 2… 1… liftoff!",1400);const y0=Y;
      setTimeout(()=>{moveTo(innerWidth-W()-8,90);burst('spark',6)},500);
      setTimeout(()=>{el.style.transition='transform .6s cubic-bezier(.5,0,.9,.4)';moveTo(-W()-40,120,true);el.style.setProperty('--x',(-W()-80)+'px')},1900);
      setTimeout(()=>{el.style.transition='none';X=innerWidth+40;el.style.setProperty('--x',X+'px');requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transition='';moveTo(innerWidth-W()-22,Math.max(120,y0));}))},2700);
      setTimeout(()=>{el.classList.remove('p-boost','t-boost');tasking=false;act('land',600);face('star',1600);burst('spark',8);say(pick(["Zoom! Back already.","Lapped the whole page!"]),2200)},4300)},
    trampoline(){act('bounce3',1800);face('laugh',1800);setTimeout(()=>burst('spark',4),600);setTimeout(()=>burst('spark',4),1200)}
  };
  window.__veeT={TASKS,STUNTS};
  const IDLE=[
    ()=>TASKS.fix(),()=>TASKS.sweep(),()=>TASKS.code(),()=>TASKS.sign(),()=>TASKS.paint(),
    ()=>STUNTS.loop(),()=>STUNTS.trampoline(),
    ()=>{dock(pick([.72,.32,.5,.62,.4]));setTimeout(()=>{act('wave',1800);face(pick(['wink','happy']),1600)},1500)},
    ()=>{act('dance',2600);face('happy',2600);let k=0;const t=setInterval(()=>{burst('note',1);if(++k>4)clearInterval(t)},450)},
    ()=>{const pts=[[-300,-80],[300,-60],[0,200],[-200,150]];let k=0;lookAt={getBoundingClientRect:()=>{const p=pts[k%pts.length];return{left:X+W()/2+p[0],top:Y+p[1],width:0,height:0}}};face('think');const t=setInterval(()=>{if(++k>=pts.length){clearInterval(t);lookAt=null;face('normal')}},700)},
    ()=>{face('sleep');act('yawn',1600);setTimeout(()=>{face('wow',500);burst('zz',2)},1500)},
    ()=>{act('zap',1200);face('wow',1200);burst('bolt',5);setTimeout(()=>face('laugh',1400),900)},
    ()=>{act('spin',900);face('star',1600);burst('spark',8)},
    ()=>{act('hop',1000);face('happy',1400);burst('spark',4)},
    ()=>{face('check',2600);act('peek',2600)},
    ()=>{act('juggle',2400);face('happy',2400);let k=0;const t=setInterval(()=>{burst('spark',1,X+W()*(.3+.4*(k%2)),Y+H()*.1);if(++k>5)clearInterval(t)},380)},
    ()=>{say(pick(["Beep boop. Just checking: still awesome? Yes.","Fun fact: Vasanthan automates the boring stuff so he can design the fun stuff.","Psst… try hovering over his photo.","I run on coffee-flavoured electricity.","Drag me around, I like the ride!"]),3600,pick(['wink','happy']))}
  ];
  let lastIdle=-1;
  function wander(){if(busy()){idleT=setTimeout(wander,4000);return}let i;do{i=Math.floor(Math.random()*IDLE.length)}while(i===lastIdle);lastIdle=i;IDLE[i]();idleT=setTimeout(wander,6000+Math.random()*5000)}
  ['pointermove','scroll','keydown','touchstart'].forEach(t=>addEventListener(t,poke,{passive:true}));

  /* fast scroll = surprised face */
  let ly=scrollY,lt=performance.now(),wowAt=0;
  addEventListener('scroll',()=>{const t=performance.now(),v=Math.abs(scrollY-ly)/(t-lt||1)*1000;ly=scrollY;lt=t;if(v>2600&&t-wowAt>2500&&el.dataset.e!=='check'){wowAt=t;face('wow',900)}},{passive:true});

  /* drag + click */
  let sx,sy,ox,oy,moved=false;
  let held=false,flinging=false,vx=0,vy=0,lpx=0,lpy=0,lpt=0,sw=0,travel=0,trailT=0,clicks=0,clickT;
  const setPos=()=>{el.style.setProperty('--x',X+'px');el.style.setProperty('--y',Y+'px')};
  let stilt=0,sly=scrollY;addEventListener('scroll',()=>{const d=scrollY-sly;sly=scrollY;stilt=Math.max(-12,Math.min(12,stilt+d*.08))},{passive:true});
  (function swing(){requestAnimationFrame(swing);stilt*=.92;if(tasking&&!drag&&!flinging&&el.classList.contains('drag'))return;if(!drag&&!flinging&&Math.abs(sw)<.05&&Math.abs(stilt)<.05)return;const tgt=(drag||flinging)?Math.max(-38,Math.min(38,-vx*.9)):stilt;sw+=(tgt-sw)*.14;el.style.setProperty('--sw',sw.toFixed(2)+'deg')})();
  el.addEventListener('pointerdown',e=>{drag=true;moved=false;flinging=false;sx=e.clientX;sy=e.clientY;ox=X;oy=Y;lpx=e.clientX;lpy=e.clientY;lpt=performance.now();vx=vy=0;travel=0;el.setPointerCapture(e.pointerId);act('squish',350);clearTimeout(el._hold);held=false;el._hold=setTimeout(()=>{if(drag&&!moved&&!tasking){held=true;drag=false;STUNTS.rocket()}},700)});
  el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-sx,dy=e.clientY-sy,t=performance.now(),dt=Math.max(8,t-lpt);
    vx=vx*.6+((e.clientX-lpx)/dt*16)*.4;vy=vy*.6+((e.clientY-lpy)/dt*16)*.4;travel+=Math.hypot(e.clientX-lpx,e.clientY-lpy);lpx=e.clientX;lpy=e.clientY;lpt=t;
    if(!moved&&Math.hypot(dx,dy)>6){moved=true;el.classList.add('drag');hide();face(pick(['wow','scared']));sign('!?','#ff6b4a')}
    if(moved){X=ox+dx;Y=oy+dy;setPos();const sp=Math.hypot(vx,vy);
      if(sp>18&&t-trailT>70){trailT=t;burst('spark',1);if(el.dataset.e!=='scared')face('scared')}
      if(travel>2600&&el.dataset.e!=='dizzy'){face('dizzy')}}});
  function land(){flinging=false;el.classList.remove('drag');moveTo(X,Y,true);act('land',600);
    const dz=travel>2600;travel=0;
    if(dz){face('dizzy',2600);act('shake',600);setTimeout(()=>say(pick(["Whoa… the room is spinning…","Too many loops! Give me a sec…","I think I left my bolts back there."]),2800),300);return}
    face(pick(['happy','laugh','star']),1600);burst('spark',5);
    const top=Y<140,bot=Y>innerHeight-H()-60;
    say(top?pick(["Woo! High up here!","Great view of the headline from up here."]):bot?pick(["Ground floor, please.","Touchdown! Smooth landing."]):pick(["Wheee! Again!","Ooh, nice view from here.","You can put me anywhere!","That was fun! Ten out of ten."]),2600)}
  function fling(){flinging=true;let last=performance.now(),bounces=0;
    (function step(t){if(!flinging)return;const dt=Math.min(32,t-last)/16;last=t;X+=vx*dt;Y+=vy*dt;vx*=Math.pow(.93,dt);vy*=Math.pow(.93,dt);
      const maxX=innerWidth-W()-8,maxY=innerHeight-H()-16;
      if(X<8||X>maxX){X=Math.max(8,Math.min(maxX,X));vx*=-.6;bounces++;act('squish',350);burst('spark',3);face('wow',600)}
      if(Y<76||Y>maxY){Y=Math.max(76,Math.min(maxY,Y));vy*=-.6;bounces++;act('squish',350);burst('spark',3);face('wow',600)}
      setPos();if(Math.hypot(vx,vy)<.6||bounces>5){land();return}requestAnimationFrame(step)})(last)}
  let reactI=Math.floor(Math.random()*4);
  const REACTS=[
    ['happy','♪','jelly',"Hehe, that tickles!",'#FFD21F','note'],
    ['wow','!','hop',"Whoa! You startled me!",'#ff6b4a','spark'],
    ['think','?','peek',"Hmm? Did you need something?",'#78e6ff'],
    ['love','♥','jelly',"Aww, I like you too!",'#ff5c8a','heart'],
    ['angry','Grr!','shake',"Hey! No poking the robot!",'#ff4040'],
    ['shy','…','squish',"Oh… you're making me blush.",'#ffa3a3'],
    ['cool','★','spin',"Too cool for school.",'#FFD21F','spark'],
    ['silly','♫','dance',"Bleh! Just kidding.",'#9be15d','note'],
    ['sleep','zZ','yawn',"Five more minutes…",'#b8c4cf','zz'],
    ['laugh','Ha!','bounce3',"Hahaha, stop it!",'#FFD21F','spark']
  ];
  function clickReact(){clicks++;clearTimeout(clickT);
    clickT=setTimeout(()=>{const n=clicks;clicks=0;
      if(el.dataset.e==='sleep'&&n<2){face('wow',900);act('hop',1000);burst('zz',2);setTimeout(()=>say("Huh? I wasn't sleeping! I was… defragmenting.",3200,'wink'),300);return}
      if(n>=4){face('dizzy',2600);act('shake',600);sign('@_@','#78e6ff');burst('spark',8);say(pick(["Okay okay, I'm awake! Everything's spinning…","Too… many… clicks!","Tickle overload! Ha-ha-ha!"]),2800);return}
      if(n===3){face('love',1800);act('spin',900);sign('♥♥','#ff5c8a');burst('heart',8);say(pick(["Triple tap! You really like me, huh?","Aww, a triple hug!"]),2600);return}
      if(n===2){face('star',1600);act('flip',1000);sign('!!','#FFD21F');burst('spark',8);say(pick(["Backflip! Nailed it.","Ta-da! Ten points?","Did you see that? Did you?!"]),2400);return}
      if(chatOpen){closeChat();return}
      const r=REACTS[reactI++%REACTS.length];face(r[0],2400);act(r[2],900);sign(r[1],r[4]);if(r[5])burst(r[5],5);
      say(r[3],3600,null,[{t:'Chat with me',p:1,f:()=>openChat()},{t:'Poke again',f:()=>{hide();clickReact()}}])},280)}
  el.addEventListener('pointerup',()=>{clearTimeout(el._hold);if(held){held=false;return}if(!drag)return;drag=false;if(moved){if(Math.hypot(vx,vy)>9&&!reduce)fling();else land()}else{el.classList.remove('drag');clickReact()}});
  el.addEventListener('pointercancel',()=>{if(drag){drag=false;land()}});
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!drag&&!flinging&&!chatOpen&&el.dataset.e==='normal'){face('happy',900);act('jelly',700)}});
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleChat()}});

  /* hover reactions anywhere on the page */
  let lastCard=null,loveAt=0;
  document.addEventListener('pointerover',e=>{
    if(touring||chatOpen||drag)return;
    const c=e.target.closest('.card');
    if(c&&c!==lastCard){lastCard=c;face('check');clearTimeout(el._ck);el._ck=setTimeout(()=>{if(el.dataset.e==='check'){face('star',1100)}},1500);
      if(hoverN++%4===0){const t=c.querySelector('h3');say(['Hmm… let me inspect <b>'+(t?t.textContent:'this')+'</b>.','Checking the details… looking sharp!','Zooming in… yep, pixel-perfect.','Ooh, tap it to see more!'][Math.floor(Math.random()*4)],2600)}}
    if(!c)lastCard=null;
    const l=e.target.closest('[data-love]');if(l&&performance.now()-loveAt>2500){loveAt=performance.now();face('love',1800);burst('heart',6)}
  });
  /* watches you type in the contact form */
  let peeked=false;
  document.addEventListener('focusin',e=>{if(e.target.closest('#cf')&&e.target.matches('input,textarea,select')){lookAt=e.target;if(!peeked){peeked=true;say("I'm not peeking at what you type… okay, maybe a little.",3200,'wink')}}});
  document.addEventListener('focusout',e=>{if(e.target===lookAt)lookAt=null});

  /* chat */
  function add(html,who){const m=document.createElement('div');m.className='vmsg '+who;m.innerHTML=html;log.append(m);log.scrollTop=log.scrollHeight;return m}
  const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function ask(q){add(esc(q),'u');const t=add('<span class="vtyping"><span></span><span></span><span></span></span>','b');face('think');avatar.dataset.e='think';
    setTimeout(()=>{const r=answer(q);t.innerHTML=r.h;face(r.e,2400);avatar.dataset.e=r.e;if(r.e==='love')burst('heart',5);if(r.e==='star')burst('spark',6);log.scrollTop=log.scrollHeight},700+Math.random()*500)}
  function openChat(quiet){chatOpen=true;hide();chat.classList.add('on');if(!quiet){act('spin',900);face('happy',1600)}
    if(!log.children.length)add(`Hi, I'm <b>Mr.Vee</b>! Ask me anything about Vasanthan: skills, projects, certifications, or how to hire him.`,'b');
    const r=chat.getBoundingClientRect();moveTo(r.left-W()+6,Math.max(80,r.top-10));setTimeout(()=>$('input',chat).focus({preventScroll:true}),350)}
  function closeChat(){if(!chatOpen)return;chatOpen=false;chat.classList.remove('on');face('wink',1200);moveTo(innerWidth-W()-30,innerHeight-H()-36)}
  function toggleChat(){chatOpen?closeChat():openChat()}
  $('header button',chat).onclick=closeChat;
  $('form',chat).addEventListener('submit',e=>{e.preventDefault();const i=$('input',chat);if(i.value.trim()){ask(i.value.trim());i.value=''}});
  $('input',chat).addEventListener('input',()=>{avatar.dataset.e='check'});
  $('.qs',chat).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.textContent==='Take the tour'){closeChat();setTimeout(tour,500);return}ask(b.textContent)});
  log.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&$('#contact')&&a.getAttribute('href')==='index.html#contact'){e.preventDefault();closeChat();PF.go($('#contact'))}});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeChat()});

  /* fly to each section and comment once */
  const secIO=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting||touring||chatOpen||drag)return;const s=e.target;
    const p=(s.dataset.bot||'.88,.62').split(',').map(Number);dock(Math.max(.45,Math.min(.78,p[1]+.25)));
    if(s.dataset.say&&!said.has(s)){said.add(s);setTimeout(()=>{say(s.dataset.say,5200,s.dataset.e||'happy');if(s.dataset.e==='love')burst('heart',5);if(s.dataset.e==='star')burst('spark',6)},1000)}
  }),{threshold:.3});
  document.addEventListener('pf:ready',()=>$$('[data-say],[data-bot]').forEach(s=>secIO.observe(s)));

  /* guided tour */
  let step=0,steps=[];
  function tour(){steps=$$('[data-tour]');if(!steps.length)return;touring=true;closeChat();step=0;show()}
  function show(){
    const s=steps[step];(window.PF&&PF.go)?PF.go(s,true):s.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});face('check');
    setTimeout(()=>{
      const r=s.getBoundingClientRect(),right=r.right<innerWidth-170;
      moveTo(right?Math.min(r.right+12,innerWidth-W()-20):r.left+20,Math.max(90,Math.min(innerHeight-H()-24,r.top+r.height/2-H()/2)));
      setTimeout(()=>{act('wave',1600);say(`<small style="opacity:.6;font-weight:700">${step+1} of ${steps.length}</small><br>${s.dataset.tour}`,0,s.dataset.te||'happy',[
        step<steps.length-1?{t:'Next →',p:1,f:()=>{step++;show()}}:{t:'Contact him',p:1,f:()=>{endTour(true);const c=$('#contact');c?PF.go(c):location.href='index.html#contact'}},
        {t:step<steps.length-1?'Skip':'Done',f:()=>endTour()}])},700);
    },reduce?60:750);
  }
  function endTour(quiet){touring=false;hide();moveTo(innerWidth-W()-30,innerHeight-H()-36);if(!quiet)setTimeout(()=>{face('love',1800);burst('heart',6);say("Thanks for touring with me! Tap me any time to chat.",3500)},1400)}

  addEventListener('resize',()=>moveTo(X,Y,true));
  moveTo(innerWidth+60,innerHeight*.6,true);
  return {say,hide,face,act,burst,sign,dock,moveTo,moveFrac,tour,openChat,closeChat,el,get busy(){return touring||chatOpen}};
})();
window.Vee=Vee;

document.addEventListener('pf:ready',()=>setTimeout(()=>{
  Vee.dock(innerWidth<700?.78:.84);
  setTimeout(()=>{Vee.act('wave',1800);Vee.face('happy',2000);Vee.burst('spark',6);
    const intro=document.body.dataset.intro;
    if(intro&&innerWidth<700){Vee.sign('Hi!','#FFD21F');return}
    if(intro)Vee.say(intro,7000,null,document.querySelector('[data-tour]')?[{t:'Take the tour',p:1,f:()=>Vee.tour()},{t:"I'll explore",f:()=>{Vee.hide();Vee.face('wink',1500);Vee.say("Okay! I'll tag along. Tap me if you need me.",3000)}}]:null);
  },1600);
},500));
}


/* ===== Mr.Vee mood engine: reacts with different expressions to what you hover, how you move and what you do ===== */
{
const V=()=>window.Vee;if(V()&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const el=V().el,pick=a=>a[Math.floor(Math.random()*a.length)],now=()=>performance.now();
const free=()=>{const v=V();return v&&!v.busy&&!el.classList.contains('drag')&&el.dataset.e!=='sleep'&&!document.hidden};
let lastT=0,lastKey='',cool={};
const once=new Set();
/* react(key, face, ms, extras): one tidy entry point with a short global cooldown and a per-key cooldown */
function react(key,f,ms=1300,o={}){if(!free())return;const t=now();if(t-lastT<450)return;if(cool[key]&&t-cool[key]<(o.cd||2200))return;
  lastT=t;cool[key]=t;lastKey=key;V().face(f,ms);if(o.act)V().act(o.act,o.actMs||800);if(o.sign)V().sign(o.sign,o.c);if(o.fx)V().burst(o.fx,o.n||4);
  if(o.say&&!(o.once&&once.has(key))){once.add(key);V().say(typeof o.say==='function'?o.say():pick([].concat(o.say)),o.sayMs||2600)}}
/* what you hover */
const HOVER=[
  ['.cf-send,#cf button[type=submit]','send','wow',1200,{act:'hop',sign:'!',c:'#FFD21F'}],
  ['#flip','photo','shy',1800,{say:["That's the boss! Looking sharp, right?","Hover, click… he has three looks!"],once:true}],
  ['.nav .logo','logo','wink',1100,{sign:'V!',c:'#FFD21F'}],
  ['.nav ul a','nav','think',1000,{cd:1200}],
  ['.btn.pri','pri','wow',1100,{act:'hop'}],
  ['.btn.ghost','ghost','happy',1000],
  ['[data-soc],.ci .it','soc','cool',1400,{sign:'★',c:'#FFD21F',say:["Follow him there, he posts good stuff.","That's where the magic lives."],once:true}],
  ['.svc','svc','star',1200,{fx:'spark',n:3}],
  ['.award','award','love',1500,{sign:'#1',fx:'spark',n:4,cd:3500}],
  ['.cert','cert','check',1400,{sign:'✓',c:'#4ee38a'}],
  ['.step','step','think',1200,{sign:'?',c:'#78e6ff',cd:3000}],
  ['.chips2 span,.chip,#pick button','chip','silly',1000,{cd:1600}],
  ['.skg,.bars','skills','cool',1400,{say:"Skill bars? He'd max them all if he could.",once:true}],
  ['.nums','nums','star',1200,{cd:4000}],
  ['.bigname','big','laugh',1600,{sign:'Ha!',c:'#FFD21F',say:"That's a BIG name. Fitting.",once:true}],
  ['.totop','top','wow',1000,{sign:'↑',c:'#78e6ff'}],
];
document.addEventListener('pointerover',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;const t=e.target;if(!t.closest||t.closest('.vee,.vbub,.vchat,.card'))return;
  for(const h of HOVER){if(t.closest(h[0])){react(h[1],h[2],h[3],h[4]||{});return}}},{passive:true});
/* hovering Mr.Vee himself cycles through moods */
const SELF=[['happy','♪'],['wink',';)'],['shy','…'],['silly','♫'],['cool','★'],['love','♥']];let si=0;
el.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||!free())return;const s=SELF[si++%SELF.length];setTimeout(()=>{if(free()){V().face(s[0],1400);V().sign(s[1],'#FFD21F')}},60)});
/* how you move: a fast swipe makes him dizzy, circling him makes him giggle */
let lx=0,ly=0,lt=0,fast=0,near=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const t=now(),dt=t-lt||16,v=Math.hypot(e.clientX-lx,e.clientY-ly)/dt*1000;lx=e.clientX;ly=e.clientY;lt=t;
  fast=v>4200?fast+1:Math.max(0,fast-1);if(fast>10){fast=0;react('fast',pick(['dizzy','wow']),1500,{act:'shake',actMs:500,sign:'@_@',c:'#78e6ff',cd:7000,say:["Whoa, slow down! My eyes can't keep up.","Zoom zoom! Where are we going?"]})}
  const r=el.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));
  if(d<160&&d>r.width*.6){near+=dt;if(near>1600){near=0;react('tickle','laugh',1600,{act:'jelly',sign:'Hehe',c:'#ff5c8a',fx:'heart',n:3,cd:8000,say:"Hehe, are you circling me? That tickles!"})}}else near=Math.max(0,near-dt*2);
},{passive:true});
/* leaving and coming back */
document.documentElement.addEventListener('mouseleave',()=>react('leave','sad',2200,{sign:'…',c:'#b8c4cf',cd:12000}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>react('back','happy',1800,{act:'wave',actMs:1600,sign:'Hi!',c:'#FFD21F',cd:20000,say:["Welcome back! I kept your seat warm.","You're back! I missed you."]}),400)});
/* what you do */
document.addEventListener('copy',()=>{V()&&(V().face('check',1500),V().sign('✓','#4ee38a'),V().burst('check',3))});
let selT=0;document.addEventListener('selectionchange',()=>{clearTimeout(selT);selT=setTimeout(()=>{const s=String(getSelection()||'').trim();if(s.length>12&&!document.activeElement.matches('input,textarea'))react('select','think',1600,{sign:'?',c:'#78e6ff',cd:9000,say:"Taking notes? Smart move."})},500)});
document.addEventListener('contextmenu',()=>react('ctx','scared',1300,{act:'shake',actMs:500,sign:'!',c:'#ff6b6b',cd:6000}));
let bottomSaid=false;addEventListener('scroll',()=>{if(!bottomSaid&&innerHeight+scrollY>=document.documentElement.scrollHeight-4){bottomSaid=true;react('bottom','laugh',2000,{act:'flip',actMs:1000,sign:'Ha!',c:'#FFD21F',fx:'spark',n:6,cd:0,say:"You made it to the very bottom! High five!"})}},{passive:true});
/* the contact form: he watches, cheers and types along */
const cf=document.getElementById('cf');
if(cf){
  let nT=0,mT=0,named='',praised=false;
  cf.addEventListener('focusin',e=>{const n=e.target.name;if(n==='n')react('f-n','happy',1400,{act:'wave',actMs:1400,sign:'Hi!',c:'#FFD21F',cd:5000});else if(n==='e')react('f-e','think',1200,{cd:5000});else if(n==='m')react('f-m','star',1200,{cd:5000})});
  cf.addEventListener('input',e=>{const i=e.target,v=V();if(!v)return;
    if(i.name==='n'){clearTimeout(nT);nT=setTimeout(()=>{const nm=i.value.trim().split(/\s+/)[0];if(nm&&nm.length>1&&nm!==named&&free()){named=nm;v.face('love',1600);v.burst('heart',3);v.say('Nice to meet you, <b>'+nm.replace(/[<>&]/g,'')+'</b>!',2400)}},900)}
    if(i.name==='m'){el.classList.add('t-type');if(el.dataset.e==='normal')v.face('think');clearTimeout(mT);mT=setTimeout(()=>{el.classList.remove('t-type');if(el.dataset.e==='think')v.face('normal')},900);
      if(!praised&&i.value.length>120){praised=true;v.face('star',1600);v.burst('spark',5);v.say("Love the detail! That helps a lot.",2400)}}
    if(i.type==='radio'){const q={'Brand identity':'A new brand? So exciting!','UI/UX design':'Interfaces are his jam.','Website development':'Websites? He builds them fast.','Web app':'A web app! Big plans, I like it.','Automation / scripting':'Automation! My favourite kind of magic.','Data dashboard':'Databricks-certified, remember?','Graphic / editorial design':'Layouts are his superpower.','Something else':"Surprise him! He loves a challenge."}[i.value];
      if(i.name==='t'){v.face(pick(['star','wow','love']),1400);v.act('hop',700);v.burst('spark',4);if(q&&free())v.say(q,2200)}else{v.face('check',1200);v.sign('✓','#4ee38a')}}
  });
  cf.addEventListener('focusout',e=>{const i=e.target;if(i.name==='e'&&i.value.trim()){const ok=/^\S+@\S+\.\S+$/.test(i.value);if(ok){V().face('check',1300);V().sign('✓','#4ee38a')}else{V().face('sad',1600);V().sign('?','#ff6b6b')}}});
}
}}
