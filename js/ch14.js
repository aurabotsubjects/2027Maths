'use strict';
/* ============ CHAPTER 14: ALGEBRA ============ */
(()=>{
const INK='#17111f';
const wrap=(svg,w)=>`<div class="angbox" style="width:min(92vw,${w||380}px)">${svg}</div>`;
const sl=(id,min,max,v)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="1" value="${v}">`;
const BIGN=s=>`<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">${s}</span>`;
/* counters: n groups of a (gold) + b extras (pink) */
function patSVG(a,b,n,o={}){const d=26,g=14,cols=n+(b?1:0),W=cols*(d+g)+10,Hh=Math.max(a,b,1)*d+16;let s='';
  for(let i=0;i<n;i++)for(let j=0;j<a;j++)s+=`<circle cx="${14+i*(d+g)+d/2}" cy="${Hh-12-j*d-d/2}" r="10.5" fill="#fbc92e" stroke="${INK}" stroke-width="3"/>`;
  for(let j=0;j<b;j++)s+=`<circle cx="${14+n*(d+g)+d/2}" cy="${Hh-12-j*d-d/2}" r="10.5" fill="#f0397e" stroke="${INK}" stroke-width="3"/>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" style="width:100%;height:auto;max-height:${o.mh||170}px">${s}</svg>`}
const term=(a,b,n)=>`${a===1?'':a}n${b>0?' + '+b:b<0?' − '+(-b):''}`;
const ex=(a,b)=>`${a===1?'n':a+'n'}${b?(b>0?' + '+b:' − '+(-b)):''}`;
const PATS=[[2,1],[3,0],[1,2]];

/* ---------- practice generators ---------- */
const Gen14=(()=>{
 const seq=(a,b,k)=>Array.from({length:k},(_,i)=>a*(i+1)+b);
 const next=L=>{const a=rnd(2,L===1?5:9),b=L===1?rnd(0,3):rnd(-1,6),s=seq(a,b,4),t=a*5+b;
  return{type:'next',kind:'num',html:`What is the <b>next number</b> in this pattern?<br>${BIGN(s.join(', ')+', ?')}`,ans:t,explain:`The numbers go up by <b>${a}</b> each time. ${s[3]} + ${a} = <b>${t}</b>.`}};
 const nth=L=>{const a=rnd(2,L===2?5:9),b=rnd(0,L===2?4:7),s=seq(a,b,3),n=L===2?rnd(8,12):rnd(15,25),t=a*n+b;
  return{type:'nth',kind:'num',html:`A pattern starts: ${BIGN(s.join(', ')+', …')} What is the <b>${n}th term</b>?`,ans:t,explain:`Each term goes up by ${a}, so the rule is <b>${a} × n${b?' + '+b:''}</b>. For n = ${n}: ${a} × ${n}${b?' + '+b:''} = <b>${t}</b>.`}};
 const sub=L=>{const n=rnd(2,L===1?6:9);let a,b,txt,val;
  if(L===1){const k=pick(['p','m','a']);if(k==='p'){b=rnd(2,9);txt=`n + ${b}`;val=n+b}else if(k==='m'){a=rnd(2,5);txt=`${a}n`;val=a*n}else{b=rnd(1,Math.min(n-1,5));txt=`n − ${b}`;val=n-b}}
  else if(L===2){a=rnd(2,6);b=rnd(1,9);txt=`${a}n + ${b}`;val=a*n+b}
  else{a=rnd(3,8);b=rnd(1,Math.min(a*n-1,9));if(Math.random()<.5){txt=`${a}n − ${b}`;val=a*n-b}else{b=rnd(2,9);txt=`${b} + ${a}n`;val=b+a*n}}
  return{type:'sub',kind:'num',html:`Find the value of ${BIGN(txt)} when <b>n = ${n}</b>.`,ans:val,explain:`Put ${n} in place of n: ${txt.replace(/(\d)n/g,'$1 × n').replace(/n/g,n)} = <b>${val}</b>.`}};
 const write=L=>{const D=[['<b>5 more than</b> x','x + 5',['5x','x − 5','x5']],['<b>3 less than</b> y','y − 3',['3y','y + 3','3 − y']],['<b>twice</b> m','2m',['m + 2','m2','m − 2']],['<b>4 times</b> n','4n',['n4','n + 4','4 + n']],['x <b>take away 7</b>','x − 7',['7x','x + 7','7 − x']],['<b>one more than</b> a','a + 1',['a − 1','1a','2a']],['<b>half</b> of p','p ÷ 2',['2p','p − 2','p + 2']],['<b>6 times</b> k, then add 1','6k + 1',['k6 + 1','6 + k + 1','7k']]];
  const[q,c,o]=pick(D);const{opts,ans}=mkOpts(c,o);return{type:'write',kind:'mc',html:`Which expression means ${q}?`,opts,ans,explain:`${q.replace(/<\/?b>/g,'')} is written <b>${c}</b>. (A number goes in front of the letter: 4n, not n4.)`}};
 const notation=()=>{const k=rnd(2,9),v=pick(['n','p','x','m','t']);const c=k+v;const{opts,ans}=mkOpts(c,[v+k,k+'+'+v,v+'+'+k]);
  return{type:'notation',kind:'mc',html:`What is the correct way to write <b>${k} × ${v}</b>?`,opts,ans,explain:`${k} times ${v} is written <b>${k}${v}</b>. The number goes first. "${v}${k}" is not used for multiplying.`}};
 const consec=L=>{const v=pick(['m','n','x']);const D=L===1?[[`${v} is a whole number. What is the <b>next consecutive number</b>?`,`${v} + 1`,[`${v} − 1`,`${v} + 2`,`2${v}`]],[`${v} is a whole number. What is the <b>number just before</b> ${v}?`,`${v} − 1`,[`${v} + 1`,`${v} − 2`,`${v}1`]],[`Consecutive numbers: ${v}, ${v} + 1, ?`,`${v} + 2`,[`${v} + 3`,`2${v}`,`${v} + 1`]]]
  :[[`${v} is an <b>even</b> number. What is the <b>next consecutive even number</b>?`,`${v} + 2`,[`${v} + 1`,`${v} + 3`,`2${v}`]],[`${v} is an <b>odd</b> number. What is the <b>next consecutive odd number</b>?`,`${v} + 2`,[`${v} + 1`,`${v} + 3`,`${v} + 4`]],[`${v} is an <b>even</b> number. What is the <b>even number just before</b> it?`,`${v} − 2`,[`${v} − 1`,`${v} + 2`,`${v} − 3`]],[`Three consecutive even numbers: ${v}, ${v} + 2, ?`,`${v} + 4`,[`${v} + 3`,`${v} + 6`,`${v} + 2`]]];
  const[q,c,o]=pick(D);const{opts,ans}=mkOpts(c,o);return{type:'consec',kind:'mc',html:q,opts,ans,explain:`Consecutive whole numbers go up by <b>1</b>. Consecutive <b>even</b> or <b>odd</b> numbers go up by <b>2</b>. Answer: <b>${c}</b>.`}};
 const eq=L=>{let q,a,n,r;
  if(L===2){if(Math.random()<.5){n=rnd(2,12);a=rnd(3,12);q=`${BIGN(`n + ${a} = ${n+a}`)}`;r=n;return{type:'eq',kind:'num',html:`Solve for <b>n</b>.<br>${q}`,ans:n,explain:`Take ${a} from both sides: ${n+a} − ${a} = <b>${n}</b>.`}}
   a=rnd(2,9);n=rnd(2,9);return{type:'eq',kind:'num',html:`Solve for <b>n</b>.<br>${BIGN(`${a}n = ${a*n}`)}`,ans:n,explain:`${a}n means ${a} × n. Divide both sides by ${a}: ${a*n} ÷ ${a} = <b>${n}</b>.`}}
  a=rnd(2,7);n=rnd(2,9);const b=rnd(1,9);const minus=Math.random()<.4;
  return{type:'eq',kind:'num',html:`Solve for <b>n</b>.<br>${BIGN(`${a}n ${minus?'−':'+'} ${b} = ${a*n+(minus?-b:b)}`)}`,ans:n,explain:`${minus?'Add':'Take away'} ${b} from both sides: ${a*n} = ${a}n. Then divide by ${a}: ${a*n} ÷ ${a} = <b>${n}</b>.`}};
 const wp=L=>{const k=pick([0,1,2,3]);
  if(L<3&&k<2){const c=rnd(2,9);return{type:'wp',kind:'mc',...(()=>{const cc=`${c}n`;const{opts,ans}=mkOpts(cc,[`n${c}`,`n + ${c}`,`${c} + n`]);return{opts,ans,html:`One ticket costs <b>$${c}</b>. <b>n</b> tickets cost…`,explain:`n tickets at $${c} each: ${c} × n = <b>${cc}</b> dollars.`}})()}}
  if(L<3){const c=rnd(2,8);const cc=`p + ${c}`;const{opts,ans}=mkOpts(cc,[`${c}p`,`p − ${c}`,`${c} − p`]);return{type:'wp',kind:'mc',html:`Mia has <b>p</b> pencils. Sam has <b>${c} more</b>. How many pencils does Sam have?`,opts,ans,explain:`${c} more than p is <b>p + ${c}</b>.`}}
  if(k<2){const s=rnd(3,12);return{type:'wp',kind:'num',html:`The perimeter of a square with side <b>s</b> is <b>4s</b>. Find the perimeter when <b>s = ${s} cm</b>. (cm)`,ans:4*s,explain:`4s = 4 × ${s} = <b>${4*s} cm</b>.`}}
  const l=rnd(4,12),w=rnd(2,l-1);return{type:'wp',kind:'num',html:`The perimeter of a rectangle is <b>2l + 2w</b>. Find the perimeter when <b>l = ${l}</b> and <b>w = ${w}</b>.`,ans:2*l+2*w,explain:`2 × ${l} + 2 × ${w} = ${2*l} + ${2*w} = <b>${2*l+2*w}</b>.`}};
 const G={next,nth,sub,write,notation,consec,eq,wp};
 const pools={1:['next','sub','write','notation','consec','wp'],2:['nth','sub','write','consec','eq','wp','next'],3:['nth','sub','eq','consec','wp','write','eq']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,later,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 return[
 {t:'PATTERNS GROW',run(){
  let p=0,n=3;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">term n = <b id="nn"></b>${sl('sa',1,8,3)}</div>${ctl([['0','PATTERN 1'],['1','PATTERN 2','teal'],['2','PATTERN 3','cream']])}</div>`);
  const upd=()=>{const[a,b]=PATS[p];$('#nn',d).textContent=n;$('#gb',d).innerHTML=wrap(patSVG(a,b,n),380);$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=`${a*n+b} counters`;
   const row=[1,2,3,4,5].map(i=>a*i+b).join(', ');$('#rl',d).innerHTML=`Terms 1, 2, 3, 4, 5: <b>${row}</b><br>Rule: <b>${a===1?'':a+' × '}n${b?' + '+b:''}</b> = ${a} × ${n}${b?' + '+b:''} = <b>${a*n+b}</b>`};
  d.oninput=e=>{if(e.target.id==='sa'){n=+e.target.value;sfx.click();upd()}};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();p=+x.dataset.a;upd()});upd();
  say("A pattern <b>grows</b> by a rule. Here, each term has <b>n groups</b> of gold counters plus a few <b>extra</b> pink ones. The rule uses <b>n</b>, the <b>term number</b>. Slide n and switch patterns!")}},
 {t:'A LETTER STANDS FOR A NUMBER',run(){
  let p=0,v=4;const E=[['n + 3',n=>n+3],['2n',n=>2*n],['n − 1',n=>n-1]];const d=sc(`<div class="readout"><div class="bignum" id="rv" style="font-size:2.8rem"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">n is <b id="nn"></b>${sl('sa',1,12,4)}</div>${ctl([['0','n + 3'],['1','2n','teal'],['2','n − 1','cream']])}</div><div id="tb"></div>`);
  const upd=()=>{const[t,f]=E[p];$('#nn',d).textContent=v;$('#rv',d).textContent=`${t} = ${f(v)}`;$('#rl',d).innerHTML=`n is a <b>variable</b>: it can be <b>any number</b>.<br>When n = ${v}, ${t} = <b>${f(v)}</b>`;
   $('#tb',d).innerHTML=`<table class="tm" style="margin:0 auto"><tr><td><b>n</b></td>${[1,2,3,4,5].map(i=>`<td>${i}</td>`).join('')}</tr><tr><td><b>${t}</b></td>${[1,2,3,4,5].map(i=>`<td>${f(i)}</td>`).join('')}</tr></table>`};
  d.oninput=e=>{if(e.target.id==='sa'){v=+e.target.value;sfx.click();upd()}};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();p=+x.dataset.a;upd()});upd();
  say("In algebra, a <b>letter stands for a number</b>. It does <b>not</b> have just one value! <b>n + 3</b> means 'take any number and add 3'. Change n and see the answer change.")}},
 {t:'WRITE AN EXPRESSION',run(){
  let z=8;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2.2rem"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">Mia's age z = <b id="nn"></b>${sl('sa',1,12,8)}</div></div>`);
  const upd=()=>{$('#nn',d).textContent=z;const bar=(y,n,c,l)=>`<rect x="10" y="${y}" width="${n*20}" height="34" rx="8" fill="${c}" stroke="${INK}" stroke-width="3.5"/><text x="${n*20+20}" y="${y+23}" font-size="16" font-weight="900" fill="${INK}">${l}</text>`;
   $('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 340 100" style="width:100%"><text x="10" y="14" font-size="13" font-weight="900" fill="${INK}">MIA = z</text>${bar(18,z,'#fbc92e','z = '+z)}${bar(62,z,'#f78ab8','')}<rect x="${10+z*20}" y="62" width="40" height="34" rx="8" fill="#4aa8e0" stroke="${INK}" stroke-width="3.5"/><text x="${10+z*20+60}" y="85" font-size="16" font-weight="900" fill="${INK}">z + 2 = ${z+2}</text></svg>`,360);
   $('#rv',d).textContent=`Sam: z + 2 = ${z+2}`;$('#rl',d).innerHTML=`Sam is <b>2 years older</b> than Mia.<br>Check with a number: if z = ${z}, Sam is ${z} + 2 = <b>${z+2}</b> ✔`};
  d.oninput=()=>{sfx.click();z=+$('#sa',d).value;upd()};upd();
  say("Sam is <b>2 years older</b> than Mia. If Mia's age is <b>z</b>, Sam's age is <b>z + 2</b>. Slide z to <b>check</b> it works with real numbers every time!")}},
 {t:'CONSECUTIVE NUMBERS',run(){
  let mode='all',s=5;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">m is <b id="nn"></b>${sl('sa',1,10,5)}</div>${ctl([['all','CONSECUTIVE'],['even','EVEN','teal'],['odd','ODD','cream']])}</div>`);
  const upd=()=>{const st=mode==='all'?1:2,m=mode==='all'?s:mode==='even'?2*s:2*s+1;$('#nn',d).textContent=m;const lab=[0,1,2,3].map(i=>i===0?'m':`m + ${i*st}`);
   $('#gb',d).innerHTML=`<div style="display:flex;gap:8px;justify-content:center">${lab.map((l,i)=>`<div style="background:#fff7e6;border:4px solid ${INK};border-radius:12px;padding:8px 10px;text-align:center;min-width:64px"><div style="font-weight:900;font-size:1.2rem">${l}</div><div class="bignum" style="font-size:1.8rem;-webkit-text-stroke-width:4px">${m+i*st}</div></div>`).join('')}</div>`;
   $('#rl',d).innerHTML=mode==='all'?'<b>Consecutive</b> numbers follow each other: add <b>1</b> each time.':`<b>Consecutive ${mode}</b> numbers: add <b>2</b> each time. m is ${mode}.`};
  d.oninput=()=>{sfx.click();s=+$('#sa',d).value;upd()};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();mode=x.dataset.a;upd()});upd();
  say("<b>Consecutive</b> means <b>one after another</b>. If one number is <b>m</b>, the next is <b>m + 1</b>. For consecutive <b>even</b> or <b>odd</b> numbers, you jump by <b>2</b>: m, m + 2, m + 4. Any letter works!")}},
 {t:'3n MEANS 3 × n',run(){
  let k=3,n=4;const d=sc(`<div class="readout"><div class="bignum" id="rv" style="font-size:2.6rem"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">n is <b id="nn"></b>${sl('sa',1,10,4)}</div>${ctl([['2','2n'],['3','3n','teal'],['4','4n','cream'],['5','5n']])}</div>`);
  const upd=()=>{$('#nn',d).textContent=n;$('#rv',d).textContent=`${k}n = ${k*n}`;$('#rl',d).innerHTML=`${k}n means <b>${k} × n</b> = ${k} × ${n} = <b>${k*n}</b> ✔<br><span style="color:#d6246e"><b>n${k}</b> ✘</span> is <b>wrong</b>. It looks like the number "${n}${k}" (digits next to each other)!`};
  d.oninput=()=>{sfx.click();n=+$('#sa',d).value;upd()};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();k=+x.dataset.a;upd()});upd();
  say("In algebra we leave out the × sign: <b>3 × n</b> is written <b>3n</b>. The <b>number goes first</b>. Never write n3! Try different multipliers and values.")}},
 {t:'SOLVE IT: BALANCE',run(){
  let s=0;const d=sc(`<div style="width:100%;text-align:center"><div class="qt" style="font-family:var(--display);font-size:1.1rem;color:var(--cream);text-shadow:3px 3px 0 var(--ink)">Solve <b>3n + 2 = 14</b></div><div class="eq" id="eq" style="margin:12px auto;max-width:540px">Press <b>SHOW ME</b> to balance the scales.</div><div class="ctl"><button class="btn red" id="shw">SHOW ME ▶</button></div></div>`);
  const st=[['3n + 2 = 14','Start: a number n is multiplied by 3, then 2 is added, giving 14.'],['3n + 2 <b>− 2</b> = 14 <b>− 2</b><br>3n = 12','Step 1: Do the same to <b>both sides</b> to keep it balanced. Take away 2 from each side.'],['3n <b>÷ 3</b> = 12 <b>÷ 3</b><br><b>n = 4</b>','Step 2: Divide both sides by 3. Now n is alone!'],['Check: 3 × 4 + 2 = 14 ✔','Always <b>check</b> by putting the answer back in. 🎉']];
  const show=()=>{const[e,t]=st[s];$('#eq',d).innerHTML=e;say(t,s===3?'wow':'happy');if(s===3){confetti();sfx.win();$('#shw',d).hidden=true}};
  say("An <b>equation</b> is a balance: both sides are equal. What you do to <b>one side</b>, you do to the <b>other</b>. Let's find <b>n</b>.");
  $('#shw',d).onclick=()=>{sfx.click();show();s++;if(s<4)$('#shw',d).textContent='NEXT ▶';else s=3}}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen14.notation();const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Remember the <b>number goes first</b>.",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You write algebra like a pro!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. <b>3 × n</b> is written <b>3n</b>: the number first, no × sign.",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE SHURIKEN PATTERN',story:'Taro lines up shurikens in a pattern. <b>Term 1 has 5</b>, <b>term 2 has 8</b> and <b>term 3 has 11</b> shurikens. Each term has <b>3 more</b> than the one before. How many shurikens are in <b>term 10</b>?',plain:'Taro lines up shurikens in a pattern. Term 1 has 5, term 2 has 8 and term 3 has 11 shurikens. Each term has 3 more than the one before. How many shurikens are in term 10?',ans:32,unit:'shurikens',wrong:'Find the rule first (3 × n and then something extra), then use n = 10.',
  hint:'The pattern goes up by <b>3</b>, so the rule starts with <b>3n</b>. Term 1 is 5, but 3 × 1 = 3. What extra is needed?',sol:['Each term goes up by 3, so the rule is <b>3n + something</b>.','For n = 1: 3 × 1 = 3, but the term is 5, so add <b>2</b>. Rule: <b>3n + 2</b>.','Term 10: 3 × 10 + 2 = 30 + 2 = <b>32</b>.']},
 {t:'THE TOURNAMENT TICKETS',story:'Each tournament ticket costs <b>$4</b>, so <b>t</b> tickets cost <b>4t</b> dollars. Kenji buys <b>9 tickets</b> and pays with a <b>$50</b> note. How many <b>dollars change</b> does he get?',plain:'Each tournament ticket costs $4, so t tickets cost 4t dollars. Kenji buys 9 tickets and pays with a $50 note. How many dollars change does he get?',ans:14,unit:'dollars',wrong:'First find the cost of 9 tickets by putting t = 9 in 4t. Then take it from $50.',
  hint:'Put <b>t = 9</b> into <b>4t</b>, then subtract from 50.',sol:['Cost: 4t with t = 9 is 4 × 9 = <b>$36</b>.','Change = 50 − 36.','50 − 36 = <b>$14</b>.']},
 {t:'THE MYSTERY NUMBER',story:'Aroha thinks of a number <b>n</b>. She <b>multiplies it by 3</b> and then <b>adds 5</b>. The answer is <b>26</b>. What is the number <b>n</b>?',plain:'Aroha thinks of a number n. She multiplies it by 3 and then adds 5. The answer is 26. What is the number n?',ans:7,unit:'',wrong:'Write it as 3n + 5 = 26, then undo the +5 first and the ×3 second.',
  hint:'The equation is <b>3n + 5 = 26</b>. Take 5 off both sides, then divide by 3.',sol:['Write it: <b>3n + 5 = 26</b>.','Take away 5 from both sides: 3n = 21.','Divide both sides by 3: n = 21 ÷ 3 = <b>7</b>. (Check: 3 × 7 + 5 = 26 ✔)']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 return[
 {t:'PATTERN RULES',kj:'型',run(done){
  let n=3;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">term n = <b id="nn"></b>${sl('sa',1,8,3)}</div>`;
  const u=()=>{$('#nn').textContent=n;$('#gb').innerHTML=wrap(patSVG(2,1,n),320);$('#rl').innerHTML=`Term ${n}: 2 × ${n} + 1 = <b>${2*n+1}</b> counters<br>Rule: <b>2n + 1</b>`};B().oninput=()=>{n=+$('#sa').value;sfx.click();u()};u();
  say("Look at each term: there are <b>n groups of 2</b> gold counters plus <b>1</b> pink extra. So the rule is <b>2n + 1</b>. Slide n to check it!");
  check(chk('Rule 2n + 1. How many counters in term 4?',['9','8','6'],0,'2 × 4 + 1 = 9.'),done)}},
 {t:'N IS ANY NUMBER',kj:'数',run(done){
  let v=3;B().innerHTML=`<div class="bignum" id="rv" style="font-size:2.2rem"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">n is <b id="nn"></b>${sl('sa',1,10,3)}</div>`;
  const u=()=>{$('#nn').textContent=v;$('#rv').textContent=`n + 4 = ${v+4}`;$('#rl').innerHTML=`Put n = ${v}: ${v} + 4 = <b>${v+4}</b><br>Change n and the answer changes!`};B().oninput=()=>{v=+$('#sa').value;sfx.click();u()};u();
  say("A <b>letter</b> in algebra is a <b>number we don't know yet</b> (or that can change). To find the value, <b>swap the letter for the number</b>. This is called <b>substituting</b>.");
  check(chk('When n = 5, what is n + 4?',['9','54','1'],0,'Swap n for 5: 5 + 4 = 9.'),done)}},
 {t:'WORDS → ALGEBRA',kj:'式',run(done){
  const P=[['5 more than x','x + 5'],['3 less than y','y − 3'],['twice m','2m'],['4 times n','4n'],['half of p','p ÷ 2']];
  B().innerHTML=`<div class="ctl">${P.map((x,i)=>`<button class="btn sm ${i%2?'teal':''}" data-i="${i}">${x[0]}</button>`).join('')}</div><div class="bignum" id="rv" style="font-size:2.2rem">?</div><div class="rl" id="rl">Tap a phrase!</div>`;
  B().onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;sfx.hit();const x=P[+b.dataset.i];$('#rv').textContent=x[1];$('#rl').innerHTML=`"${x[0]}" is written <b>${x[1]}</b>`};
  say("Key words: <b>more than / plus</b> → add. <b>less than / take away</b> → subtract. <b>twice / times</b> → multiply. Tap each phrase to see how it is written.");
  check(chk('"7 more than k" is…',['k + 7','7k','k − 7'],0,'More than means add.'),done)}},
 {t:'CHECK WITH NUMBERS',kj:'確',run(done){
  let z=6;B().innerHTML=`<div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">Mia is z = <b id="nn"></b>${sl('sa',1,12,6)}</div>`;
  const u=()=>{$('#nn').textContent=z;$('#rv').textContent=`Sam: z + 2 = ${z+2}`;$('#rl').innerHTML=`Sam is 2 years older than Mia.<br>z = ${z} → Sam is ${z} + 2 = <b>${z+2}</b> ✔`};B().oninput=()=>{z=+$('#sa').value;sfx.click();u()};u();
  say("To <b>check</b> an expression, try a real number. If it gives the right answer for <b>different numbers</b>, your expression works!");
  check(chk('Mia is z years old, Sam is 2 years older. If z = 10, Sam is…',['12','102','8'],0,'z + 2 = 10 + 2.'),done)}},
 {t:'CONSECUTIVE',kj:'連',run(done){
  B().innerHTML=`<div class="ctl">${['m','m + 1','m + 2','m + 3'].map((l,i)=>`<button class="btn sm ${i%2?'teal':''}" data-i="${i}">${l}</button>`).join('')}</div><div class="rl" id="rl">If m = 7, tap each box.</div>`;
  B().onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;sfx.hit();const i=+b.dataset.i;$('#rl').innerHTML=`When m = 7: <b>${['m','m + 1','m + 2','m + 3'][i]}</b> = <b>${7+i}</b><br>Consecutive numbers go up by 1.`};
  say("<b>Consecutive</b> numbers follow one another: <b>m, m + 1, m + 2</b>. For consecutive <b>even</b> or <b>odd</b> numbers, add <b>2</b> each time: m, m + 2, m + 4.");
  check(chk('m is even. The next consecutive even number is…',['m + 2','m + 1','2m'],0,'Evens are 2 apart.'),done)}},
 {t:'3n NOT n3',kj:'乗',run(done){
  let n=4;B().innerHTML=`<div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">n is <b id="nn"></b>${sl('sa',1,10,4)}</div>`;
  const u=()=>{$('#nn').textContent=n;$('#rv').textContent=`3n = ${3*n}`;$('#rl').innerHTML=`3n = 3 × ${n} = <b>${3*n}</b> ✔<br><span style="color:#d6246e">n3 would look like "${n}3" ✘</span>`};B().oninput=()=>{n=+$('#sa').value;sfx.click();u()};u();
  say("<b>3n</b> means <b>3 × n</b>. We drop the × and put the <b>number first</b>. 3n and n × 3 are the same, but <b>n3 is never used</b>.");
  check(chk('3n when n = 6 is…',['18','36','9'],0,'3 × 6 = 18.'),done)}},
 {t:'BALANCE THE EQUATION',kj:'解',run(done){
  let s=0;B().innerHTML=`<div class="eq" id="eq" style="margin:8px auto">2n + 3 = 11</div><div class="ctl"><button class="btn sm" id="nx">NEXT STEP ▶</button></div>`;
  const S=['2n + 3 = 11','2n + 3 <b>− 3</b> = 11 <b>− 3</b><br>2n = 8','2n <b>÷ 2</b> = 8 <b>÷ 2</b><br><b>n = 4</b> ✔'];
  $('#nx').onclick=()=>{sfx.click();s=Math.min(2,s+1);$('#eq').innerHTML=S[s];if(s===2)$('#nx').hidden=true};
  say("Think of a <b>balance scale</b>. Do the <b>same thing to both sides</b>. Undo the <b>+3</b> first, then undo the <b>× 2</b> by dividing.");
  check(chk('Solve 2n = 14. n is…',['7','12','28'],0,'14 ÷ 2 = 7.'),done)}}
]};

CHAP[14]={learn,problems,gen:Gen14,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Patterns, letters & writing 3n'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Rules, substituting & simple equations'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Bigger terms & two-step equations'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{next:0,nth:0,sub:1,write:2,notation:5,consec:4,eq:6,wp:3},
 lbl:{next:'NEXT IN THE PATTERN',nth:'FIND THE NTH TERM',sub:'SUBSTITUTE',write:'WORDS → ALGEBRA',notation:'WRITING 3n',consec:'CONSECUTIVE NUMBERS',eq:'SOLVE AN EQUATION',wp:'ALGEBRA PROBLEMS'}};
window.Gen14=Gen14;
})();
