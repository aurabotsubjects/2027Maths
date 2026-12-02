'use strict';
/* ============ CHAPTER 1: NUMBERS TO 1 000 000 ============ */
(()=>{
const INK='#17111f';
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const sl=(id,min,max,v,st=1)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}">`;
const wrap=(h,w)=>`<div class="angbox" style="width:min(94vw,${w||420}px);background:#fff7e6;padding:10px">${h}</div>`;
const BIGN=s=>`<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">${s}</span>`;
const ON=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TN=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const w99=n=>n<20?ON[n]:TN[Math.floor(n/10)]+(n%10?'-'+ON[n%10]:'');
const w999=n=>{const h=Math.floor(n/100),r=n%100;return (h?ON[h]+' hundred'+(r?' and ':''):'')+(r?w99(r):'')};
const words=n=>{if(n===0)return 'zero';if(n>=1e6)return 'one million';const th=Math.floor(n/1000),r=n%1000;return (th?w999(th)+' thousand'+(r?(r<100?' and ':' '):''):'')+(r?w999(r):'')};
const COLS=['hundred thousands','ten thousands','thousands','hundreds','tens','ones'],CV=[100000,10000,1000,100,10,1];
const expand=n=>String(n).padStart(6,'0').split('').map((d,i)=>+d?nf(+d*CV[i]):'').filter(Boolean).join(' + ');
/* place value chart */
function chart(n,o={}){const ds=String(n).padStart(6,'0').split('').map(Number);let s='<div style="display:flex;gap:4px;justify-content:center">';
  ds.forEach((d,i)=>{const hl=o.hl===i,lead=n<CV[i];s+=`<div style="flex:1;min-width:48px;max-width:70px;text-align:center"><div style="font-size:.62rem;font-weight:900;line-height:1.1;min-height:2.2em;color:${INK}">${COLS[i].replace(' ','<br>')}</div><div style="border:4px solid ${INK};border-radius:10px;background:${hl?'#f7c948':'#fff'};padding:4px 0;${hl?'box-shadow:0 0 0 4px #f0397e':''}"><div class="bignum" style="font-size:2rem;-webkit-text-stroke-width:4px;opacity:${lead&&!o.zeros?.25:1}">${d}</div></div>${o.ctl?`<button class="btn sm" data-c="${i}" data-d="1" style="padding:2px 8px;margin-top:3px">▲</button><button class="btn sm teal" data-c="${i}" data-d="-1" style="padding:2px 8px;margin-top:3px">▼</button>`:''}${o.ctl?'':`<div style="font-size:.7rem;font-weight:800;margin-top:2px">${d?nf(d*CV[i]):''}</div>`}</div>`});
  return s+'</div>'}

/* ---------- practice generators ---------- */
const Gen1=(()=>{
 const R=(a,b)=>rnd(a,b);
 const num=L=>{if(L===1)return R(10000,99999);let n=R(100001,999999);if(Math.random()<.45){const z=R(1,3);for(let i=0;i<z;i++){const p=R(0,4);n=Math.floor(n/10**(p+1))*10**(p+1)+n%10**p}}return Math.max(100000,n)};
 const distract=(n)=>{const s=String(n),o=[];for(let i=0;i<s.length-1;i++){if(s[i]!==s[i+1]){const a=s.split('');[a[i],a[i+1]]=[a[i+1],a[i]];o.push(+a.join(''))}}o.push(n*10,Math.floor(n/10),n+1000,n-100,n+10000);return [...new Set(o.filter(x=>x!==n&&x>0&&x<=1000000))].sort(()=>Math.random()-.5)};
 const read=L=>{const n=num(L);const{opts,ans}=mkOpts(nf(n),distract(n).map(nf).slice(0,5));return{type:'read',kind:'mc',html:`Which number is <b>${words(n)}</b>?`,opts,ans,explain:`${words(n)} is <b>${nf(n)}</b>. Say each group of three digits, then add "thousand".`}};
 const write=L=>{const n=num(L);const w=x=>words(x);const cand=distract(n).slice(0,4);const{opts,ans}=mkOpts(w(n),cand.map(w));return{type:'write',kind:'mc',html:`How do you write <b>${nf(n)}</b> in <b>words</b>?`,opts,ans,explain:`${nf(n)} = <b>${w(n)}</b>.`}};
 const digit=L=>{const n=num(L===1?1:2),s=String(n),p=R(0,s.length-1),d=s[p];if(d==='0')return digit(L);const pv=(+d)*10**(s.length-1-p);const names=['ones','tens','hundreds','thousands','ten thousands','hundred thousands'],place=names[s.length-1-p];
  const cand=[];for(let k=0;k<s.length;k++)if(k!==s.length-1-p)cand.push((+d)*10**k);const{opts,ans}=mkOpts(nf(pv),[...new Set(cand)].map(nf).slice(0,5));
  const sh=s.split('').map((c,i)=>i===p?`<u style="color:var(--red);text-decoration-thickness:5px">${c}</u>`:c);const t=nf(n).split(' ');const disp=[...s].map((c,i)=>((s.length-i)%3===0&&i?' ':'')+(i===p?`<u style="color:var(--red);text-decoration-thickness:5px">${c}</u>`:c)).join('');
  return{type:'digit',kind:'mc',html:`What is the <b>value</b> of the red digit in ${BIGN(disp)}?`,opts,ans,explain:`The ${d} is in the <b>${place}</b> place, so its value is ${d} × ${nf(10**(s.length-1-p))} = <b>${nf(pv)}</b>.`}};
 const expd=L=>{const n=num(L);return{type:'expand',kind:'num',html:`Write this as a number:<br>${BIGN(expand(n))}<br>= ?`,ans:n,explain:`Put each digit in its place: <b>${nf(n)}</b>. (Use 0 as a placeholder where a place is empty.)`}};
 const compare=L=>{if(L===1){const a=num(1);let b=a+(Math.random()<.5?-1:1)*R(1,9)*10**R(1,3);if(b<10000||b>99999||b===a)b=a+R(1,9)*100;const gt=Math.random()<.5;const arr=[a,b];const t=gt?Math.max(a,b):Math.min(a,b);const s=shuffle(arr);return{type:'compare',kind:'mc',html:`Which number is <b>${gt?'GREATER':'SMALLER'}</b>?`,opts:s.map(nf),ans:s.indexOf(t),explain:`Compare digits from the left. The first place that is different decides: <b>${nf(t)}</b> is ${gt?'greater':'smaller'}.`}}
  const base=R(10,99)*10000;const vals=new Set();while(vals.size<(L===2?3:4)){vals.add(base+R(0,9)*10**R(2,4)+R(0,99))}const arr=shuffle([...vals]);const gt=Math.random()<.5;const t=gt?Math.max(...arr):Math.min(...arr);
  return{type:'compare',kind:'mc',html:`Which number is the <b>${gt?'GREATEST':'SMALLEST'}</b>?`,opts:arr.map(nf),ans:arr.indexOf(t),explain:`Line up the digits in a place-value chart and compare from the left. The ${gt?'greatest':'smallest'} is <b>${nf(t)}</b>.`}};
 const pattern=L=>{const st=pick(L===1?[1000,10000]:[10000,100000,-10000,-100000,1000,-1000]);let a;do{a=L===1?R(10000,60000):R(100000,900000)}while(a+st*5<0||a+st*5>1000000||a+st*3<0);const seq=[a,a+st,a+st*2,a+st*3];const t=a+st*4;
  return{type:'pattern',kind:'num',html:`What comes <b>next</b> in this pattern?<br>${BIGN(seq.map(nf).join(', ')+', ?')}`,ans:t,explain:`The pattern ${st>0?'increases':'decreases'} by <b>${nf(Math.abs(st))}</b> each time. ${nf(seq[3])} ${st>0?'+':'−'} ${nf(Math.abs(st))} = <b>${nf(t)}</b>.`}};
 const round=L=>{const u=pick(L===1?[10,100,1000]:L===2?[1000,10000,100000]:[10,100,1000,10000,100000]),n=num(2);const r=Math.round(n/u)*u;if(r===1000000&&n<1000000&&false)return round(L);
  const nm={10:'ten',100:'hundred',1000:'thousand',10000:'ten thousand',100000:'hundred thousand'}[u];return{type:'round',kind:'num',html:`Round ${BIGN(nf(n))} to the nearest <b>${nm}</b>.`,ans:r,explain:`Look at the digit to the right of the ${nm}s place: ${Math.abs(n-Math.floor(n/u)*u)>=u/2?`it is 5 or more, so round <b>up</b>`:`it is less than 5, so round <b>down</b>`}. ${nf(n)} rounds to <b>${nf(r)}</b>.`}};
 const moreless=L=>{const st=pick([10000,100000,1000,10000]),up=Math.random()<.5;let n;do{n=num(2)}while(up&&n+st>1000000||!up&&n-st<0);const r=up?n+st:n-st;return{type:'moreless',kind:'num',html:`What is <b>${nf(st)} ${up?'more':'less'}</b> than ${BIGN(nf(n))}?`,ans:r,explain:`${nf(n)} ${up?'+':'−'} ${nf(st)} = <b>${nf(r)}</b>. Only the ${st>=100000?'hundred thousands':st>=10000?'ten thousands':'thousands'} digit changes${r===0?'':'.'}`}};
 const G={read,write,digit,expd,compare,pattern,round,moreless};
 const pools={1:['read','write','digit','compare','pattern','expd','round'],2:['read','write','digit','expd','compare','pattern','moreless','round'],3:['compare','pattern','round','round','moreless','digit','expd']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,later,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 return[
 {t:'THE PLACE VALUE CHART',run(){
  let n=345217;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2.4rem"></div><div class="rl" id="rl" style="max-width:min(94vw,440px)"></div>${ctl([['r','RANDOM NUMBER','teal'],['z','CLEAR','cream']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(chart(n,{ctl:1,zeros:1}),440);$('#rv',d).textContent=nf(n);$('#rl',d).innerHTML=`<b>${words(n)}</b><br><span class="note">${expand(n)||'0'}</span>`};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){sfx.click();const c=+b.dataset.c,dd=+b.dataset.d,s=String(n).padStart(6,'0').split('').map(Number);s[c]=(s[c]+dd+10)%10;n=+s.join('');upd();return}const a=e.target.closest('[data-a]');if(!a)return;sfx.hit();n=a.dataset.a==='r'?rnd(100000,999999):0;upd()});upd();
  say("Every digit lives in a <b>place</b>, and each place is worth <b>10 times</b> the one on its right. Use the arrows to build any number up to <b>999 999</b>. Watch the words and the expanded form change!")}},
 {t:'READ AND WRITE BIG NUMBERS',run(){
  let n=406052,show=false;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2.4rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['w','SHOW WORDS'],['n','NEW NUMBER','teal']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(chart(n,{}),440);$('#rv',d).textContent=nf(n);$('#rl',d).innerHTML=show?`<b>${words(n)}</b><br><span class="note">Say the thousands group, then "thousand", then the last three digits.</span>`:'Can you say it out loud first? Then tap <b>SHOW WORDS</b>.'};
  d.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;sfx.hit();if(a.dataset.a==='w')show=true;else{show=false;const z=rnd(1,2);let m=rnd(100001,999999);for(let i=0;i<z;i++){const p=rnd(0,4);m=Math.floor(m/10**(p+1))*10**(p+1)+m%10**p}n=m}upd()});upd();
  say("Split a big number into <b>groups of three digits</b> from the right: <b>406 052</b> is <b>406</b> thousand and <b>052</b>. A <b>0</b> is a <b>placeholder</b>: it means that place is empty, and we do not say it.")}},
 {t:'COMPARE NUMBERS',run(){
  let a=482615,b=482391,step=-1;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2.2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['s','CHECK NEXT PLACE'],['n','NEW NUMBERS','teal']])}</div>`);
  const upd=()=>{const A=String(a).padStart(6,'0'),B=String(b).padStart(6,'0');let diff=-1;for(let i=0;i<6;i++)if(A[i]!==B[i]){diff=i;break}
   $('#gb',d).innerHTML=wrap(`<div style="text-align:center;font-weight:900;margin-bottom:4px">A = ${nf(a)}</div>${chart(a,{hl:step>=0?step:-1})}<div style="text-align:center;font-weight:900;margin:8px 0 4px">B = ${nf(b)}</div>${chart(b,{hl:step>=0?step:-1})}`,460);
   if(step<0){$('#rv',d).textContent='A  ?  B';$('#rl',d).innerHTML='Start at the <b>biggest place</b> (left). Tap <b>CHECK NEXT PLACE</b>.'}
   else{const same=A[step]===B[step];if(same){$('#rv',d).textContent=`${COLS[step]}: same`;$('#rl',d).innerHTML=`Both have <b>${A[step]}</b> ${COLS[step]}. They match, so look at the <b>next place</b>.`}
    else{$('#rv',d).textContent=a>b?`${nf(a)} > ${nf(b)}`:`${nf(a)} < ${nf(b)}`;$('#rl',d).innerHTML=`<b>${A[step]}</b> ${COLS[step]} vs <b>${B[step]}</b> ${COLS[step]}. ${A[step]>B[step]?'A':'B'} is bigger, so <b>${a>b?'A is greater':'B is greater'}</b>!`}}};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();if(x.dataset.a==='n'){const base=rnd(10,99)*10000;a=base+rnd(1,9)*1000+rnd(0,999);b=base+rnd(1,9)*1000+rnd(0,999);if(a===b)b+=100;step=-1}else{const A=String(a).padStart(6,'0'),B=String(b).padStart(6,'0');if(step>=0&&A[step]!==B[step])return;step=Math.min(5,step+1)}upd()});upd();
  say("To <b>compare</b> big numbers, line up the digits and start from the <b>left</b>. The first place where the digits <b>differ</b> decides which number is greater. Keep tapping to find it!")}},
 {t:'NUMBER PATTERNS',run(){
  let a=250000,st=10000;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">start: <b id="nn"></b>${sl('sa',100000,900000,250000,50000)}</div>${ctl([['10000','+10 000'],['100000','+100 000','teal'],['-10000','−10 000','cream'],['-100000','−100 000']])}</div>`);
  const pink=(x,col)=>{if(x>=1000000)return '1\u00a0000\u00a0000';const s=String(x).padStart(6,'0');return s.split('').map((c,i)=>`${i===3?'\u00a0':''}<span style="${i===col?'color:#f0397e;':''}${x<CV[i]?'opacity:.25':''}">${c}</span>`).join('')};
  const upd=()=>{const seq=Array.from({length:6},(_,i)=>a+st*i).filter(x=>x>=0&&x<=1000000);const col=Math.abs(st)===10000?1:0;$('#nn',d).textContent=nf(a);$('#sa',d).value=a;
   $('#gb',d).innerHTML=wrap(`<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${seq.map(x=>`<div style="background:#fff;border:4px solid ${INK};border-radius:10px;padding:6px 8px;font-weight:900;font-size:1.1rem">${pink(x,col)}</div>`).join('')}</div>`,460);
   $('#rl',d).innerHTML=`Rule: <b>${st>0?'add':'subtract'} ${nf(Math.abs(st))}</b> each time.<br>Only the <span style="color:#d6246e"><b>${col===1?'ten thousands':'hundred thousands'}</b></span> digit changes (pink).`};
  d.oninput=()=>{a=+$('#sa',d).value;sfx.click();upd()};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();st=+x.dataset.a;a=st>0?250000:850000;upd()});upd();
  say("In a <b>number pattern</b> the same amount is added or taken away each time. Add <b>10 000</b> and the <b>ten thousands</b> digit goes up by 1. Add <b>100 000</b> and the <b>hundred thousands</b> digit goes up by 1. Try them all!")}},
 {t:'ROUNDING ON A NUMBER LINE',run(){
  let u=10000,n=372845;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2.2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">number ${sl('sa',100000,999000,372845,1000)}</div>${ctl([['100','NEAREST 100'],['1000','NEAREST 1 000','teal'],['10000','NEAREST 10 000','cream'],['100000','NEAREST 100 000']])}</div>`);
  const upd=()=>{const lo=Math.floor(n/u)*u,hi=lo+u,mid=lo+u/2,r=n>=mid?hi:lo;const x=15+(n-lo)/u*330;
   $('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 360 100" style="width:100%"><line x1="15" y1="50" x2="345" y2="50" stroke="${INK}" stroke-width="5"/>${[0,.5,1].map(f=>`<line x1="${15+f*330}" y1="38" x2="${15+f*330}" y2="62" stroke="${INK}" stroke-width="4"/>`).join('')}<text x="15" y="86" font-size="12" font-weight="900" text-anchor="middle">${nf(lo)}</text><text x="180" y="86" font-size="12" font-weight="900" text-anchor="middle" fill="#d6246e">${nf(mid)}</text><text x="345" y="86" font-size="12" font-weight="900" text-anchor="middle">${nf(hi)}</text><circle cx="${x}" cy="50" r="11" fill="#f0397e" stroke="${INK}" stroke-width="4"/><text x="${x}" y="28" font-size="12" font-weight="900" text-anchor="middle">${nf(n)}</text></svg>`,420);
   $('#rv',d).textContent=`≈ ${nf(r)}`;$('#rl',d).innerHTML=`${nf(n)} is between <b>${nf(lo)}</b> and <b>${nf(hi)}</b>.<br>The halfway point is <b>${nf(mid)}</b>. ${n>=mid?'It is halfway or past, so round <b>UP</b>.':'It is before halfway, so round <b>DOWN</b>.'}`};
  d.oninput=()=>{n=+$('#sa',d).value;sfx.click();upd()};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();u=+x.dataset.a;upd()});upd();
  say("To <b>round</b>, find the two numbers your number sits between, then see which one it is <b>closer</b> to. <b>Halfway or more</b> rounds <b>up</b>. Slide the number and change what you are rounding to!")}},
 {t:'WORKED EXAMPLE',run(){
  let s=0;const d=sc(`<div style="width:100%;text-align:center"><div class="qt" style="font-family:var(--display);font-size:1.1rem;color:var(--cream);text-shadow:3px 3px 0 var(--ink)">Round <b>372 845</b> to the nearest <b>10 000</b></div><div class="eq" id="eq" style="margin:12px auto;max-width:540px">Press <b>SHOW ME</b>.</div><div class="ctl"><button class="btn red" id="shw">SHOW ME ▶</button></div></div>`);
  const st=[['The <b>ten thousands</b> digit is <b>7</b>: 372 845','Step 1: Find the place you are rounding to: the ten thousands. It holds the 7.'],['It sits between <b>370 000</b> and <b>380 000</b>','Step 2: The number is between 370 000 and 380 000.'],['Check the digit to the right: <b>2</b> thousands. 2 is <b>less than 5</b>','Step 3: Look one place to the right: the thousands digit is 2.'],['2 < 5, so round <b>DOWN</b>: 372 845 ≈ <b>370 000</b> ✔','Step 4: Less than 5 rounds down. 372 845 rounds to 370 000! 🎉']];
  say("Let's round <b>372 845</b> to the nearest <b>10 000</b>, step by step.");
  $('#shw',d).onclick=()=>{sfx.click();const[e,t]=st[s];$('#eq',d).innerHTML=e;say(t,s===3?'wow':'happy');if(s===3){confetti();sfx.win();$('#shw',d).hidden=true}s++;if(s<4)$('#shw',d).textContent='NEXT ▶'}}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen1.digit(1);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Which <b>place</b> is the red digit in?",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You know your place values!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Count the place from the right: ones, tens, hundreds, thousands…",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE DOJO CROWD',story:'Last year <b>458 000</b> people visited the dojo festival. This year there were <b>100 000 more</b> visitors. How many people visited <b>this year</b>?',plain:'Last year 458 000 people visited the dojo festival. This year there were 100 000 more visitors. How many people visited this year?',ans:558000,unit:'people',wrong:'100 000 more changes the hundred thousands digit.',
  hint:'Add <b>100 000</b> to 458 000. Only one digit changes.',sol:['More means add: 458 000 + 100 000.','The hundred thousands digit goes from 4 to 5.','458 000 + 100 000 = <b>558 000 people</b>.']},
 {t:'THE ROUNDED TICKETS',story:'A stadium sold <b>743 218</b> tickets. A news reporter <b>rounds</b> the number to the nearest <b>100 000</b>. What number does the reporter say?',plain:'A stadium sold 743 218 tickets. A news reporter rounds the number to the nearest 100 000. What number does the reporter say?',ans:700000,unit:'tickets',wrong:'Look at the ten thousands digit to decide whether to round up or down.',
  hint:'743 218 is between <b>700 000</b> and <b>800 000</b>. Which is it closer to? The halfway point is 750 000.',sol:['743 218 is between 700 000 and 800 000.','The halfway point is 750 000. 743 218 is less than 750 000.','So it rounds <b>down</b> to <b>700 000 tickets</b>.']},
 {t:'THE COUNTDOWN PATTERN',story:'A countdown pattern starts at <b>900 000</b> and goes <b>down by 100 000</b> each time: 900 000, 800 000, 700 000, … What is the <b>5th number</b> in the pattern?',plain:'A countdown pattern starts at 900 000 and goes down by 100 000 each time: 900 000, 800 000, 700 000, and so on. What is the 5th number in the pattern?',ans:500000,unit:'',wrong:'Write out the first five numbers. The 1st number is 900 000.',
  hint:'Write them out: 900 000, 800 000, 700 000, … and count to the 5th.',sol:['1st: 900 000, 2nd: 800 000, 3rd: 700 000.','4th: 600 000.','5th: <b>500 000</b>.']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 return[
 {t:'PLACES IN A NUMBER',kj:'位',run(done){
  let n=538204;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm teal" data-r="1">NEW NUMBER</button></div>`;
  const u=()=>{$('#gb').innerHTML=wrap(chart(n,{}),400);$('#rl').innerHTML=`<b>${words(n)}</b>`};B().onclick=e=>{if(e.target.closest('[data-r]')){sfx.hit();n=rnd(100000,999999);u()}};u();
  say("Each digit sits in a <b>place</b>: hundred thousands, ten thousands, thousands, hundreds, tens, ones. Each place is worth <b>10 times</b> the place to its right. Tap NEW NUMBER to try more.");
  check(chk('In 538 204, the 3 is in the…',['ten thousands place','thousands place','hundred thousands place'],0,'5 is hundred thousands, 3 is ten thousands.'),done)}},
 {t:'ZERO IS A PLACEHOLDER',kj:'零',run(done){
  B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div>`;$('#gb').innerHTML=wrap(chart(406052,{zeros:1}),400);$('#rl').innerHTML=`<b>${words(406052)}</b><br><span class="note">No ten thousands, no hundreds → we write 0 but do not say it.</span>`;
  say("A <b>0</b> holds a place that is empty so the other digits stay in the right places. 406 052 has <b>no ten thousands</b> and <b>no hundreds</b>.");
  check(chk('How many ten thousands are in 406 052?',['0','4','6'],0,'The ten thousands place has a 0.'),done)}},
 {t:'READ BIG NUMBERS',kj:'読',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:2rem">352 417</div><div class="rl" id="rl">Tap the groups.</div><div class="ctl"><button class="btn sm" data-g="1">LEFT GROUP</button><button class="btn sm teal" data-g="2">THOUSAND</button><button class="btn sm cream" data-g="3">RIGHT GROUP</button></div>`;
  const S=['352 → <b>three hundred and fifty-two</b>','then the word <b>thousand</b>','417 → <b>four hundred and seventeen</b>'];B().onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.g-1]};
  say("Read big numbers in <b>groups of three</b>: the group on the left, the word <b>thousand</b>, then the group on the right.");
  check(chk('"Two hundred and five thousand, three hundred" is…',['205 300','250 300','205 030'],0,'205 thousand and 300.'),done)}},
 {t:'COMPARE FROM THE LEFT',kj:'比',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:1.8rem">3<span style="color:#f0397e">4</span>7 120 vs 3<span style="color:#f0397e">5</span>2 960</div><div class="rl" id="rl">Same, then different at the pink digit.</div><div class="ctl"><button class="btn sm" data-g="1">100 000s</button><button class="btn sm teal" data-g="2">10 000s</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;sfx.hit();$('#rl').innerHTML=b.dataset.g==='1'?'3 and 3: <b>same</b>. Look at the next place.':'4 and 5: <b>different!</b> 5 is bigger, so <b>352 960 &gt; 347 120</b>.'};
  say("Start at the <b>left</b>. Skip any places that match. The first place that is <b>different</b> tells you which number is greater.");
  check(chk('Which is greater: 468 000 or 486 000?',['486 000','468 000','They are equal'],0,'6 tens of thousands vs 8: 486 000 is greater.'),done)}},
 {t:'ADD OR TAKE THE SAME',kj:'列',run(done){
  let st=10000,a=420000;B().innerHTML=`<div class="rl" id="rl"></div><div class="ctl"><button class="btn sm" data-s="10000">+10 000</button><button class="btn sm teal" data-s="100000">+100 000</button><button class="btn sm cream" data-s="-10000">−10 000</button></div>`;
  const u=()=>{$('#rl').innerHTML=[0,1,2,3].map(i=>`<b>${nf(a+st*i)}</b>`).join(', ')+`<br>Rule: ${st>0?'add':'subtract'} ${nf(Math.abs(st))}`};B().onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sfx.hit();st=+b.dataset.s;a=st>0?420000:720000;u()};u();
  say("In a pattern, find the <b>jump</b>: subtract two neighbours. Then keep adding (or subtracting) that jump.");
  check(chk('250 000, 350 000, 450 000, … What is next?',['550 000','460 000','500 000'],0,'Add 100 000 each time.'),done)}},
 {t:'ROUND TO THE NEAREST…',kj:'丸',run(done){
  let n=64000;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">number ${sl('sa',60000,69000,64000,1000)}</div>`;
  const u=()=>{const lo=60000,hi=70000,mid=65000,x=15+(n-lo)/10000*330,r=n>=mid?hi:lo;$('#gb').innerHTML=wrap(`<svg viewBox="0 0 360 80" style="width:100%"><line x1="15" y1="40" x2="345" y2="40" stroke="${INK}" stroke-width="5"/><text x="15" y="72" font-size="12" font-weight="900" text-anchor="middle">60 000</text><text x="180" y="72" font-size="12" font-weight="900" text-anchor="middle" fill="#d6246e">65 000</text><text x="345" y="72" font-size="12" font-weight="900" text-anchor="middle">70 000</text><circle cx="${x}" cy="40" r="11" fill="#f0397e" stroke="${INK}" stroke-width="4"/></svg>`,380);$('#rl').innerHTML=`${nf(n)} is ${n>=mid?'halfway or past':'before halfway'}: round to <b>${nf(r)}</b>`};
  B().oninput=()=>{n=+$('#sa').value;sfx.click();u()};u();
  say("Find the two numbers <b>either side</b>, then the <b>halfway point</b>. At or past halfway: round <b>up</b>. Before halfway: round <b>down</b>.");
  check(chk('Round 46 000 to the nearest 10 000.',['50 000','40 000','46 000'],0,'46 000 is past halfway (45 000), so up.'),done)}}
]};

CHAP[1]={learn,problems,gen:Gen1,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Reading, writing & place value'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Numbers to 1 000 000'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Comparing, patterns & rounding'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{read:2,write:2,digit:0,expand:1,compare:3,pattern:4,round:5,moreless:4},
 lbl:{read:'READ NUMBERS',write:'WORDS',digit:'PLACE VALUE',expand:'EXPANDED FORM',compare:'COMPARE',pattern:'NUMBER PATTERNS',round:'ROUNDING',moreless:'MORE OR LESS'}};
window.Gen1=Gen1;
})();
