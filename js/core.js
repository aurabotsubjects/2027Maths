'use strict';
/* ================= helpers ================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[rnd(0,a.length-1)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const h=s=>{const t=document.createElement('template');t.innerHTML=s.trim();return t.content.firstElementChild};
const store={get(k,d){try{const v=localStorage.getItem('md_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('md_'+k,JSON.stringify(v))}catch(e){}}};
const TEACHER=/[?&]teacher/.test(location.search);
const S={name:store.get('name',''),xp:store.get('xp',0),belts:store.get('belts',{}),done:store.get('done',{}),stk:store.get('stk',[])};
function updateTop(){$('#xpChip').textContent='⚡ '+S.xp+' XP';$('#nameChip').textContent='🤖 '+(S.name||'Ninja')}
let curCh=7;const CHAP={};const kOf=(n,k)=>n===7?k:'c'+n+'_'+k;
function loadChapter(n){curCh=n;store.set('lastCh',n);S.belts=store.get(kOf(n,'belts'),{});S.done=store.get(kOf(n,'done'),{})}
const chap=()=>Object.assign({},(window.TOPICS||[]).find(t=>t.n===curCh),CHAP[curCh]||{});
function saveS(){store.set('name',S.name);store.set('xp',S.xp);store.set(kOf(curCh,'belts'),S.belts);store.set(kOf(curCh,'done'),S.done);store.set('stk',S.stk);updateTop()}
loadChapter(store.get('lastCh',7));
function addXP(n){S.xp+=n;saveS()}
const pl=(n,w)=>`${n} ${w}${n==1?'':'s'}`;
const fr=(a,b)=>`<span class="fr"><b>${a}</b><b>${b}</b></span>`;
const trim=n=>{let s=Number(n).toFixed(3).replace(/0+$/,'');return s.replace(/\.$/,'')};

/* ================= sound ================= */
let AC=null,muted=store.get('muted',false);
function beep(fs,d=.12,type='square',vol=.05){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t+i*d);g.gain.exponentialRampToValueAtTime(.0001,t+i*d+d);o.connect(g);g.connect(AC.destination);o.start(t+i*d);o.stop(t+i*d+d)})}catch(e){}}
const sfx={ok:()=>beep([523,659,784]),bad:()=>beep([220,165],.16,'sawtooth'),click:()=>beep([520],.04),win:()=>beep([523,659,784,1047,1319],.11),hit:()=>beep([880,1320],.06)};

/* ================= number words ================= */
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function w999(n){let s='';if(n>=100){s+=ONES[Math.floor(n/100)]+' hundred';n%=100;if(n)s+=' '}if(n>=20){s+=TENS[Math.floor(n/10)];if(n%10)s+='-'+ONES[n%10]}else if(n>0){s+=ONES[n]}return s}
function decWords(str){let[i,f=''] =String(str).split('.');f=f.replace(/0+$/,'');const iw=+i===0?'zero':w999(+i);if(!f)return iw;const n=parseInt(f,10),p=['','tenth','hundredth','thousandth'][f.length];const fw=w999(n)+' '+p+(n==1?'':'s');return +i===0?fw:iw+' and '+fw}

/* ================= characters: helmet-bots ================= */
function charSVG(type='fox',mood='happy',size=180){
  mood={shock:'wow',throw:'happy',cheer:'wow'}[mood]||mood;
  const T={fox:{hel:'#fbc92e',ear:'#f0397e',jac:'#f58a2a',tie:'#f0397e'},cat:{hel:'#f0397e',ear:'#fbc92e',jac:'#2b6fd0',tie:'#fbc92e'},bear:{hel:'#8fdc3a',ear:'#f58a2a',jac:'#f0397e',tie:'#fbc92e'}}[type]||{};
  const ink='#17111f',sky='#63c0f2',cr='#fff7e6',dk='#3a3045';
  const vent=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="17" fill="${dk}" stroke="${ink}" stroke-width="5"/>`+[[0,0],[-8,-3],[8,-3],[-4,8],[4,8],[0,-9]].map(([x,y])=>`<circle cx="${cx+x}" cy="${cy+y}" r="2.6" fill="#fbc92e"/>`).join('');
  const cup=(cx)=>`<circle cx="${cx}" cy="112" r="28" fill="${T.ear}" stroke="${ink}" stroke-width="5"/><circle cx="${cx}" cy="112" r="14" fill="${cr}" stroke="${ink}" stroke-width="3"/><text x="${cx}" y="119" font-size="19" text-anchor="middle" fill="${T.ear}">★</text>`;
  const pup={
    happy:`<circle cx="82" cy="124" r="9" fill="${ink}"/><circle cx="142" cy="124" r="9" fill="${ink}"/><circle cx="79" cy="120" r="3" fill="#fff"/><circle cx="139" cy="120" r="3" fill="#fff"/>`,
    wow:`<circle cx="80" cy="122" r="13" fill="${ink}"/><circle cx="140" cy="122" r="13" fill="${ink}"/><circle cx="76" cy="117" r="4" fill="#fff"/><circle cx="136" cy="117" r="4" fill="#fff"/>`,
    think:`<circle cx="88" cy="114" r="9" fill="${ink}"/><circle cx="148" cy="114" r="9" fill="${ink}"/><path d="M178 90q8 12 0 18q-8-6 0-18z" fill="${sky}" stroke="${ink}" stroke-width="3"/>`,
    dizzy:`<path d="M70 112l24 24M94 112l-24 24M130 112l24 24M154 112l-24 24" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`}[mood]||'';
  const mouth={
    happy:`<path d="M80 168q30 28 60 0" stroke="${ink}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M80 168q30 28 60 0" stroke="${T.tie}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    think:`<path d="M84 174h52" stroke="${ink}" stroke-width="18" stroke-linecap="round"/><path d="M84 174h52" stroke="${T.tie}" stroke-width="9" stroke-linecap="round"/>`,
    wow:`<circle cx="110" cy="176" r="12" fill="${T.tie}" stroke="${ink}" stroke-width="5"/><circle cx="110" cy="176" r="4" fill="${ink}"/>`,
    dizzy:`<path d="M80 176q8-12 15 0t15 0t15 0t15 0" stroke="${ink}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M80 176q8-12 15 0t15 0t15 0t15 0" stroke="${T.tie}" stroke-width="9" fill="none" stroke-linecap="round"/>`}[mood]||'';
  return `<svg class="char ${type} ${mood}" viewBox="0 0 220 270" width="${size}" height="${Math.round(size*270/220)}" aria-hidden="true">
  <path d="M14 270q-6-72 44-90l52-8 52 8q50 18 44 90z" fill="${T.jac}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M110 196v74" stroke="${cr}" stroke-width="10"/><path d="M26 240q6-44 38-58" stroke="#fbc92e" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M194 240q-6-44-38-58" stroke="${cr}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <circle cx="48" cy="236" r="12" fill="${cr}" stroke="${ink}" stroke-width="4"/><circle cx="48" cy="236" r="4" fill="${ink}"/><circle cx="174" cy="240" r="14" fill="${cr}" stroke="${ink}" stroke-width="4"/><text x="174" y="247" font-size="19" text-anchor="middle" fill="${T.jac}">★</text>
  <rect x="96" y="158" width="28" height="30" fill="${dk}" stroke="${ink}" stroke-width="4"/>
  <path d="M100 188h20l9 42-19 12-19-12z" fill="${T.tie}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
  <text x="140" y="262" font-family="'Dela Gothic One',Impact,sans-serif" font-size="15" fill="${cr}" stroke="${ink}" stroke-width="1">DOJO</text>
  ${cup(26)}${cup(194)}
  <path d="M40 150q-20-102 70-112q90 10 70 112q-70 24-140 0z" fill="${T.hel}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M60 60q10-14 30-18" stroke="#fff" stroke-opacity=".5" stroke-width="6" fill="none" stroke-linecap="round"/>
  <ellipse cx="72" cy="66" rx="12" ry="15" fill="${sky}" stroke="${ink}" stroke-width="4"/><circle cx="146" cy="62" r="12" fill="${sky}" stroke="${ink}" stroke-width="4"/>
  <circle cx="106" cy="96" r="4.5" fill="${ink}"/><circle cx="126" cy="92" r="4.5" fill="${ink}"/>
  <rect x="94" y="44" width="34" height="32" rx="3" fill="${cr}" stroke="${T.ear}" stroke-width="4"/><text x="111" y="70" font-family="'Dela Gothic One',Impact,sans-serif" font-size="24" text-anchor="middle" fill="${T.jac}">算</text>
  <circle cx="82" cy="124" r="20" fill="${sky}" stroke="${ink}" stroke-width="5"/><circle cx="142" cy="124" r="20" fill="${sky}" stroke="${ink}" stroke-width="5"/>
  ${pup}${vent(58,160)}${vent(162,160)}${mouth}
  <g class="scarf"><path d="M150 44q14-26 30-22" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="182" cy="22" r="8" fill="${T.ear}" stroke="${ink}" stroke-width="4"/></g></svg>`}
const IMGMAP={fox:{happy:'bot_thumb',think:'bot_think',wow:'bot_cheer',shock:'bot_shock',dizzy:'bot_dizzy',throw:'bot_throw'},cat:'bot_pink',bear:'bot_green',dino:{happy:'dino_happy',think:'dino_think',wow:'dino_cheer',shock:'dino_shock',dizzy:'dino_dizzy',throw:'dino_thumb'}};
/* per-chapter robots (images/chN_<pose>.png). Add a chapter number here to give it its own robot + background */
const ROBOTS={1:{happy:'ch1_happy',think:'ch1_think',wow:'ch1_wow',shock:'ch1_dizzy',dizzy:'ch1_dizzy',throw:'ch1_idle'},2:{happy:'ch2_happy',think:'ch2_think',wow:'ch2_wow',shock:'ch2_dizzy',dizzy:'ch2_dizzy',throw:'ch2_throw'},3:{happy:'ch3_happy',think:'ch3_think',wow:'ch3_wow',shock:'ch3_dizzy',dizzy:'ch3_dizzy',throw:'ch3_idle'},4:{happy:'ch4_happy',think:'ch4_think',wow:'ch4_wow',shock:'ch4_dizzy',dizzy:'ch4_dizzy',throw:'ch4_idle'},5:{happy:'ch5_happy',think:'ch5_think',wow:'ch5_wow',shock:'ch5_dizzy',dizzy:'ch5_dizzy',throw:'ch5_idle'},6:{happy:'ch6_happy',think:'ch6_think',wow:'ch6_wow',shock:'ch6_dizzy',dizzy:'ch6_dizzy',throw:'ch6_idle'},7:{happy:'ch7_happy',think:'ch7_think',wow:'ch7_wow',shock:'ch7_dizzy',dizzy:'ch7_dizzy',throw:'ch7_idle'},8:{happy:'ch8_happy',think:'ch8_think',wow:'ch8_wow',shock:'ch8_dizzy',dizzy:'ch8_dizzy',throw:'ch8_idle'},9:{happy:'ch9_happy',think:'ch9_think',wow:'ch9_wow',shock:'ch9_dizzy',dizzy:'ch9_dizzy',throw:'ch9_idle'},10:{happy:'ch10_happy',think:'ch10_think',wow:'ch10_wow',shock:'ch10_dizzy',dizzy:'ch10_dizzy',throw:'ch10_idle'},11:{happy:'ch11_happy',think:'ch11_think',wow:'ch11_wow',shock:'ch11_dizzy',dizzy:'ch11_dizzy',throw:'ch11_idle'},12:{happy:'ch12_happy',think:'ch12_think',wow:'ch12_wow',shock:'ch12_dizzy',dizzy:'ch12_dizzy',throw:'ch12_idle'},13:{happy:'ch13_happy',think:'ch13_think',wow:'ch13_wow',shock:'ch13_dizzy',dizzy:'ch13_dizzy',throw:'ch13_idle'},14:{happy:'ch14_happy',think:'ch14_think',wow:'ch14_wow',shock:'ch14_dizzy',dizzy:'ch14_dizzy',throw:'ch14_idle'},15:{happy:'ch15_happy',think:'ch15_think',wow:'ch15_wow',shock:'ch15_dizzy',dizzy:'ch15_dizzy',throw:'ch15_idle'}};
function char(type='fox',mood='happy',size=180){const R=ROBOTS[curCh];if(R){const f=R[mood]||R.happy;return `<img class="char img robot" src="images/${f}.png" width="${size}" alt="" draggable="false">`}
  const m=IMGMAP[type];if(!m)return charSVG(type,mood,size);const f=typeof m==='string'?m:(m[mood]||m.happy);
  return `<img class="char img ${type}" src="images/${f}.png" width="${size}" alt="" draggable="false" data-t="${type}" data-m="${mood}" data-s="${size}" onerror="charFB(this)">`}
function charFB(el){el.outerHTML=charSVG(el.dataset.t==='dino'?'bear':el.dataset.t,el.dataset.m,+el.dataset.s)}
const CHARS={fox:'KIKO',cat:'MOCHI',bear:'TARO'};
/* ---- sticker book ---- */
const NSTK=12;
function awardSticker(why){const own=S.stk||(S.stk=[]);const free=[...Array(NSTK).keys()].filter(i=>!own.includes(i));if(!free.length)return;const i=pick(free);own.push(i);saveS();
  const p=$('#stkPop');$('#stkImg').src='images/stk_'+(i+1)+'.png';$('#stkWhy').textContent=why||'';p.hidden=false;sfx.win();setTimeout(()=>confetti(innerWidth/2,innerHeight/2,70),250)}

/* ================= blocks + grid ================= */
function blocksHTML({w=0,t=0,h:hh=0,th=0}){
  const g=(k,n,cls)=>n?`<span class="bgrp" data-k="${k}">${('<i class="b '+cls+'"></i>').repeat(n)}</span>`:'';
  return `<div class="blocks">${g('w',w,'flat')}${g('t',t,'rod')}${g('h',hh,'sm')}${g('th',th,'dot')}</div>`}
function makeGrid(mode='hundredths',onChange){
  const el=h(`<div class="grid100" data-mode="${mode}"></div>`);
  for(let c=0;c<10;c++){const col=h('<div class="gc"></div>');for(let r=0;r<10;r++)col.append(h(`<i class="gcell" data-i="${c*10+r}"></i>`));el.append(col)}
  const api={el,n:0,set(n){api.n=Math.max(0,Math.min(100,n));$$('.gcell',el).forEach((c,i)=>c.classList.toggle('on',i<api.n));onChange&&onChange(api.n)},mode(m){el.dataset.mode=m}};
  el.addEventListener('click',e=>{const c=e.target.closest('.gcell');if(!c)return;sfx.click();const i=+c.dataset.i;if(el.dataset.mode==='tenths'){const t=(Math.floor(i/10)+1)*10;api.set(api.n===t?t-10:t)}else api.set(api.n===i+1?i:i+1)});
  return api}

/* ================= shared UI ================= */
function mcUI(q,box,cb,lockOnWrong){
  box.innerHTML='';const wrap=h('<div class="mc"></div>');
  if(q.opts.length<=3&&q.opts.every(o=>String(o).length<14))wrap.style.gridTemplateColumns='repeat('+q.opts.length+',1fr)';
  q.opts.forEach((o,i)=>{const b=h(`<button class="opt">${o}</button>`);b.onclick=()=>{if(wrap.dataset.lock)return;const ok=i===q.ans;if(ok){wrap.dataset.lock=1;b.classList.add('good')}else{b.classList.add('bad');b.disabled=true;if(lockOnWrong){wrap.dataset.lock=1;$$('.opt',wrap).forEach((x,j)=>{x.disabled=true;if(j===q.ans)x.classList.add('good')})}}cb(ok,i,wrap)};wrap.append(b)});
  box.append(wrap)}
let activeNum=null;
function numUI(box,onGo){
  box.innerHTML=`<div class="numdisp">?</div><div class="pad">${[7,8,9,4,5,6,1,2,3,'.',0,'⌫'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}<button class="go" data-k="GO">GO!</button></div>`;
  let v='';const disp=$('.numdisp',box),upd=()=>disp.textContent=v||'?';
  const api={press(k){if(k==='⌫')v=v.slice(0,-1);else if(k==='GO'){if(v)onGo(v);return}else if(k==='.'){if(!v.includes('.'))v=(v||'0')+'.'}else if(v.length<7)v+=k;upd()}};
  box.onclick=e=>{const b=e.target.closest('button');if(b){sfx.click();api.press(b.dataset.k)}};activeNum=api;return api}
document.addEventListener('keydown',e=>{if(!activeNum||cur!=='practice')return;if(/^[0-9.]$/.test(e.key))activeNum.press(e.key);else if(e.key==='Backspace')activeNum.press('⌫');else if(e.key==='Enter')activeNum.press('GO')});
const PAL=['#fbc92e','#f0397e','#f58a2a','#63c0f2','#fff7e6','#35c486'];
function confetti(x,y,n=36){x=x??innerWidth/2;y=y??innerHeight/3;for(let i=0;i<n;i++){const c=document.createElement('i');c.className='conf';c.style.left=x+'px';c.style.top=y+'px';c.style.background=pick(PAL);c.style.borderRadius=Math.random()<.4?'50%':'2px';document.body.append(c);const a=Math.random()*Math.PI*2,d=80+Math.random()*220;c.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+160}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:900+Math.random()*700,easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish=()=>c.remove()}}
function mkOpts(correct,cands,fill){const set=[];for(const c of cands){if(c!==correct&&!set.includes(c))set.push(c)}let g=0;while(set.length<3&&g++<50){const v=fill?fill():String(rnd(1,99)/100);if(v!==correct&&!set.includes(v))set.push(v)}const opts=shuffle([correct,...set.slice(0,3)]);return{opts,ans:opts.indexOf(correct)}}

/* ================= router ================= */
let cur='home',prev='home';
function go(id,arg){if(id===cur&&id!=='help'&&id!=='learn')return;prev=cur;cur=id;activeNum=null;$$('.screen').forEach(s=>s.hidden=s.id!==id);document.body.dataset.screen=id;document.body.dataset.ch=(typeof ROBOTS!=='undefined'&&ROBOTS[curCh])?curCh:'';window.scrollTo(0,0);
  const m={topic:Topic,learn:Learn,problems:Problems,practice:Practice,help:Help}[id];m&&m.enter&&m.enter(arg);$('#helpBtn').hidden=!['topic','learn','problems','practice'].includes(id)}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&!g.classList.contains('locked')){sfx.click();go(g.dataset.go)}});

/* floating numbers background */
function floatNums(){const bg=document.querySelector('.bg');if(!bg||bg.querySelector('.fn'))return;
  const pool=['0.5','0.25','0.75','1.5','3','7','12','0.1','0.05','100','%','½','¼','9','4','0.3','2.5','50%','10%','25%','×','+','=','÷','8','6','0.01','1000'];
  const N=innerWidth<700?14:26;
  for(let i=0;i<N;i++){const s=document.createElement('span');s.className='fn';s.textContent=pick(pool);
    s.style.left=(Math.random()*96)+'%';s.style.fontSize=(1.6+Math.random()*3.4)+'rem';
    s.style.animationDuration=(12+Math.random()*16)+'s';s.style.animationDelay=(-Math.random()*28)+'s';
    s.style.setProperty('--o',(.12+Math.random()*.2).toFixed(2));s.style.setProperty('--r0',(Math.random()*40-20)+'deg');s.style.setProperty('--r1',(Math.random()*80-40)+'deg');
    bg.append(s)}}
document.addEventListener('DOMContentLoaded',floatNums);
