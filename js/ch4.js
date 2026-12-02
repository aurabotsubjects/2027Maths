'use strict';
/* ============ CHAPTER 4: WORD PROBLEMS & BAR MODELS ============ */
(()=>{
const INK='#17111f';
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const sl=(id,min,max,v,st=1)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}">`;
const wrap=(h,w)=>`<div class="angbox" style="width:min(94vw,${w||420}px);background:#fff7e6;padding:10px">${h}</div>`;
const BIGN=s=>`<span class="bignum" style="font-size:2.1rem;-webkit-text-stroke-width:5px">${s}</span>`;
const COLS=['#fbc92e','#f0397e','#6fd3e8','#8fdc3a'];
/* rows:[{lab,segs:[[val,text,colorIdx]]}] */
function bar(rows,total){const W=380,L=70,mx=total||Math.max(...rows.map(r=>r.segs.reduce((a,s)=>a+s[0],0)));let y=8,s='';
  rows.forEach(r=>{s+=`<text x="2" y="${y+26}" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="${INK}">${r.lab||''}</text>`;let x=L;
   r.segs.forEach(g=>{const w=Math.max(18,(W-L-8)*g[0]/mx);s+=`<rect x="${x}" y="${y}" width="${w}" height="38" fill="${g[2]===-1?'#fff':COLS[g[2]||0]}" stroke="${INK}" stroke-width="3.5" ${g[2]===-1?'stroke-dasharray="6 4"':''}/><text x="${x+w/2}" y="${y+25}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="${INK}">${g[1]}</text>`;x+=w});y+=52});
  return `<svg viewBox="0 0 ${W} ${y}" style="width:100%;height:auto">${s}</svg>`}

/* ---------- practice generators ---------- */
const Gen4=(()=>{
 const R=rnd,I=['pencils','stickers','marbles','cards','coins','books','shells'],P=['A shop','A school','A club','A farm','A library'];
 const eqg=L=>{const g=R(L===1?4:6,L===1?9:15),n=R(L===1?3:12,L===1?9:40),it=pick(I);
  if(Math.random()<.5)return{type:'eqg',kind:'num',html:`There are <b>${g}</b> ${it} in each box. How many ${it} in <b>${n}</b> boxes?`,ans:g*n,explain:`Equal groups: ${n} × ${g} = <b>${nf(g*n)}</b>.`};
  return{type:'eqg',kind:'num',html:`<b>${nf(g*n)}</b> ${it} are packed <b>${g}</b> to a box. How many boxes are needed?`,ans:n,explain:`Share into groups of ${g}: ${nf(g*n)} ÷ ${g} = <b>${n}</b> boxes.`}};
 const part=L=>{const a=R(L===1?20:200,L===1?90:900)*(L===1?1:10),b=R(L===1?10:100,L===1?80:800)*(L===1?1:10);
  if(Math.random()<.5)return{type:'part',kind:'num',html:`${bar([{lab:'Total',segs:[[a+b,'?',0]]},{lab:'Parts',segs:[[a,nf(a),1],[b,nf(b),2]]}])}<br>What is the <b>total</b>?`,ans:a+b,explain:`Parts are put together, so <b>add</b>: ${nf(a)} + ${nf(b)} = <b>${nf(a+b)}</b>.`};
  return{type:'part',kind:'num',html:`${bar([{lab:'Total',segs:[[a+b,nf(a+b),0]]},{lab:'Parts',segs:[[a,nf(a),1],[b,'?',-1]]}])}<br>What is the <b>missing part</b>?`,ans:b,explain:`Total minus the known part: ${nf(a+b)} − ${nf(a)} = <b>${nf(b)}</b>.`}};
 const cmp=L=>{const s=R(L===1?20:200,L===1?80:700)*(L===1?1:10),d=R(L===1?10:50,L===1?40:300)*(L===1?1:10),n=pick(['Ana','Ben','Mia','Sam','Eli']),m=pick(['Zoe','Tom','Lily','Jack','Kai']);
  const k=pick([0,1]);if(k===0)return{type:'cmp',kind:'num',html:`${bar([{lab:n,segs:[[s+d,nf(s+d),0]]},{lab:m,segs:[[s,nf(s),1],[d,'?',-1]]}])}<br>How many <b>more</b> does ${n} have than ${m}?`,ans:d,explain:`Difference: ${nf(s+d)} − ${nf(s)} = <b>${nf(d)}</b>.`};
  return{type:'cmp',kind:'num',html:`${n} has <b>${nf(s)}</b> stickers. ${m} has <b>${nf(d)}</b> more than ${n}. How many does ${m} have?`,ans:s+d,explain:`"More than" → add: ${nf(s)} + ${nf(d)} = <b>${nf(s+d)}</b>.`}};
 const op=()=>{const D=[['A baker puts <b>8</b> buns in each tray and bakes <b>12</b> trays. How many buns altogether?','multiply',['divide','add','subtract']],['<b>72</b> pencils are shared equally among <b>9</b> children.','divide',['multiply','add','subtract']],['A shop sold <b>450</b> pies on Monday and <b>380</b> on Tuesday. How many in total?','add',['subtract','multiply','divide']],['A tank holds <b>900</b> L. <b>350</b> L is used. How much is left?','subtract',['add','multiply','divide']]];
  const[q,c,o]=pick(D);const{opts,ans}=mkOpts(c,o);return{type:'op',kind:'mc',html:`Which <b>operation</b> solves this?<br>${q}`,opts,ans,explain:`The key idea is <b>${c}</b>: ${c==='multiply'?'equal groups, find the total':c==='divide'?'share equally or make groups':c==='add'?'put amounts together':'take away or find what is left'}.`}};
 const two=L=>{const k=pick([0,1,2,3]);
  if(k===0){const a=R(3,9),b=R(12,30),c=R(10,60);return{type:'two',kind:'num',html:`Tia buys <b>${a}</b> books at <b>$${b}</b> each. She pays with <b>$${a*b+c}</b>. How much <b>change</b> does she get?`,ans:c,explain:`Step 1: ${a} × ${b} = ${a*b}. Step 2: ${a*b+c} − ${a*b} = <b>${c}</b>.`}}
  if(k===1){const a=R(120,400),b=R(100,300),c=R(2,5);const t=(a+b);return{type:'two',kind:'num',html:`A farm has <b>${a}</b> sheep and <b>${b}</b> cows. Each animal eats <b>${c} kg</b> of food a day. How many kg of food is needed each day?`,ans:t*c,explain:`Step 1: ${a} + ${b} = ${t}. Step 2: ${t} × ${c} = <b>${t*c}</b> kg.`}}
  if(k===2){const q=R(12,40),n=R(3,8),a=R(5,40);return{type:'two',kind:'num',html:`<b>${q*n+a}</b> sweets are put into bags of <b>${n}</b>. After filling as many bags as possible, how many sweets are <b>left over</b>?`,ans:a%n,explain:`${q*n+a} ÷ ${n}: ${n} × ${q+Math.floor(a/n)} = ${q*n+n*Math.floor(a/n)}. Left over: <b>${a%n}</b>.`}}
  const t=R(300,900),a=R(50,200),b=R(40,150);return{type:'two',kind:'num',html:`A bus has <b>${t}</b> seats. <b>${a}</b> get on at stop 1, then <b>${b}</b> more at stop 2. How many seats are still <b>empty</b>?`,ans:t-a-b,explain:`Step 1: ${a} + ${b} = ${a+b}. Step 2: ${t} − ${a+b} = <b>${t-a-b}</b>.`}};
 const ratio=()=>{const u=R(3,12),n=R(2,5),m=R(2,5);if(n===m)return ratio();return{type:'ratio',kind:'num',html:`${bar([{lab:'Ali',segs:Array.from({length:n},()=>[1,'?',0])},{lab:'Bea',segs:Array.from({length:m},()=>[1,'?',1])}],Math.max(n,m))}<br>Ali has <b>${n}</b> units and Bea has <b>${m}</b> units. One unit is <b>${u}</b>. How many does <b>Ali</b> have?`,ans:n*u,explain:`${n} units × ${u} = <b>${n*u}</b>.`}};
 const G={eqg,part,cmp,op,two,ratio};
 const pools={1:['eqg','part','cmp','op'],2:['eqg','part','cmp','op','two'],3:['two','cmp','ratio','eqg','two']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,ty=pick(pools[L].filter(t=>t!==last)),q=G[ty](L);q.level=L;return q}}})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 return[
 {t:'EQUAL GROUPS',run(){
  let g=6,n=4;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">in each group: <b id="ng"></b>${sl('sa',2,9,6)}<br>groups: <b id="nn"></b>${sl('sb',2,8,4)}</div></div>`);
  const upd=()=>{$('#ng',d).textContent=g;$('#nn',d).textContent=n;$('#gb',d).innerHTML=wrap(`<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${Array.from({length:n},()=>`<div style="border:4px solid ${INK};border-radius:12px;background:#fff;padding:6px;display:flex;flex-wrap:wrap;gap:3px;width:${Math.min(g,5)*16+14}px">${Array.from({length:g},()=>`<span style="width:13px;height:13px;border-radius:50%;background:#f0397e;border:2px solid ${INK}"></span>`).join('')}</div>`).join('')}</div>`,460);
   $('#rv',d).textContent=`${n} × ${g} = ${n*g}`;$('#rl',d).innerHTML=`<b>Multiply</b> to find the total: ${n} groups of ${g} = <b>${n*g}</b>.<br><b>Divide</b> to share: ${n*g} ÷ ${n} = ${g} each, or ${n*g} ÷ ${g} = ${n} groups.`};
  d.oninput=()=>{g=+$('#sa',d).value;n=+$('#sb',d).value;sfx.click();upd()};upd();
  say("Many word problems are about <b>equal groups</b>. Know the groups and size? <b>Multiply</b> for the total. Know the total? <b>Divide</b> to find the group size or number of groups.")}},
 {t:'PART-WHOLE BAR MODEL',run(){
  let a=35,b=25,hide=2;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">part A: <b id="na"></b>${sl('sa',10,80,35)}<br>part B: <b id="nb"></b>${sl('sb',10,80,25)}</div>${ctl([['0','HIDE TOTAL'],['1','HIDE PART A','teal'],['2','HIDE PART B','cream']])}</div>`);
  const upd=()=>{$('#na',d).textContent=a;$('#nb',d).textContent=b;const T=a+b;$('#gb',d).innerHTML=wrap(bar([{lab:'Total',segs:[[T,hide===0?'?':T,hide===0?-1:0]]},{lab:'Parts',segs:[[a,hide===1?'?':a,hide===1?-1:1],[b,hide===2?'?':b,hide===2?-1:2]]}]),420);
   $('#rl',d).innerHTML=hide===0?`Parts → total: <b>add</b>. ${a} + ${b} = <b>${T}</b>`:hide===1?`Missing part: <b>subtract</b>. ${T} − ${b} = <b>${a}</b>`:`Missing part: <b>subtract</b>. ${T} − ${a} = <b>${b}</b>`};
  d.oninput=()=>{a=+$('#sa',d).value;b=+$('#sb',d).value;sfx.click();upd()};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();hide=+x.dataset.a;upd()});upd();
  say("A <b>bar model</b> shows how amounts fit together. The long bar is the <b>total</b>; the short bars are the <b>parts</b>. Find the total? <b>Add</b>. Find a missing part? <b>Subtract</b>.")}},
 {t:'COMPARISON BAR MODEL',run(){
  let a=70,b=45;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">Ana: <b id="na"></b>${sl('sa',30,100,70)}<br>Ben: <b id="nb"></b>${sl('sb',10,90,45)}</div></div>`);
  const upd=()=>{$('#na',d).textContent=a;$('#nb',d).textContent=b;const hi=Math.max(a,b),lo=Math.min(a,b),df=hi-lo;$('#gb',d).innerHTML=wrap(bar([{lab:'Ana',segs:[[a,a,0]]},{lab:'Ben',segs:[[b,b,1]]}].concat(df?[{lab:'Diff',segs:[[df,df,3]]}]:[]),100),420);
   $('#rl',d).innerHTML=df?`The <b>difference</b> is how much longer one bar is: ${hi} − ${lo} = <b>${df}</b>.<br>${a>b?'Ana':'Ben'} has <b>${df} more</b>.`:'Same size: the difference is 0.'};
  d.oninput=()=>{a=+$('#sa',d).value;b=+$('#sb',d).value;sfx.click();upd()};upd();
  say("To <b>compare</b>, draw one bar for each amount. The extra bit on the longer bar is the <b>difference</b>: <b>subtract</b> to find it. 'How many more?' and 'how many fewer?' both use it.")}},
 {t:'PICK THE OPERATION',run(){
  const W=[['Equal groups, find the total','×','MULTIPLY: "each", "every", "groups of"'],['Share equally / make groups','÷','DIVIDE: "shared equally", "how many boxes"'],['Put together','+','ADD: "total", "altogether", "in all"'],['Take away / compare','−','SUBTRACT: "left", "more than", "difference"']];
  const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)">Tap a card!</div>${ctl(W.map((w,i)=>[i,w[1]+' '+['GROUPS','SHARE','TOTAL','LEFT'][i],['','teal','cream','pink'][i]]))}</div>`);
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();const w=W[+x.dataset.a];$('#gb',d).innerHTML=wrap(`<div style="text-align:center"><div class="bignum" style="font-size:3rem;font-family:Arial,sans-serif;-webkit-text-stroke:0;font-weight:900">${w[1]}</div><div style="font-weight:900">${w[0]}</div></div>`,300);$('#rl',d).innerHTML=w[2]});
  say("Pick the <b>operation</b> by the story's clues. Look for words like <b>each</b>, <b>shared</b>, <b>altogether</b>, <b>left</b> and <b>more than</b>. Tap the cards!")}},
 {t:'TWO-STEP PROBLEMS',run(){
  let k=0;const S=[`Tia buys <b>4 books at $15 each</b> and pays with <b>$80</b>. How much change?`];
  const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['n','NEXT STEP ▶'],['r','START AGAIN','teal']])}</div>`);
  const upd=()=>{const st=k>=1?60:null,fin=k>=2?20:null;$('#gb',d).innerHTML=wrap(`<div style="font-weight:900;text-align:center;margin-bottom:6px">4 books at $15 each, pay $80. Change?</div>`+bar([{lab:'Pay',segs:[[80,'$80',0]]},{lab:'Books',segs:[[60,k>=1?'4 × 15 = 60':'?',k>=1?1:-1],[20,k>=2?'$20':'?',k>=2?3:-1]]}]),420);
   $('#rl',d).innerHTML=k===0?'Read it twice. There are <b>two steps</b>. What do we find first? Tap NEXT.':k===1?'<b>Step 1:</b> total cost of books: 4 × 15 = <b>$60</b>.':'<b>Step 2:</b> change = $80 − $60 = <b>$20</b> ✔'};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();if(x.dataset.a==='r')k=0;else if(k<2){k++;if(k===2){confetti(innerWidth/2,300,26);sfx.ok()}}upd()});upd();
  say("<b>Multi-step</b> problems need more than one calculation. Break them up: <b>find the hidden number first</b>, then use it for the next step. Draw a bar model to keep track!")}},
 {t:'CHECK YOUR ANSWER',run(){
  let k=0;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['n','NEXT CHECK ▶'],['r','AGAIN','teal']])}</div>`);
  const C=['<b>1. Re-read:</b> does your answer answer the question that was asked?','<b>2. Estimate:</b> 4 × 15 is about 4 × 10 = 40 up to 4 × 20 = 80. 60 fits!','<b>3. Reverse it:</b> 60 + 20 = 80 ✔ the numbers match the story.','<b>4. Units:</b> write the answer with its label: <b>$20 change</b>.'];
  const upd=()=>{$('#gb',d).innerHTML=wrap(`<div style="text-align:center;font-weight:900;font-size:1.3rem;line-height:1.5">${C.slice(0,k).map(c=>c).join('<br>')||'Tap NEXT CHECK'}</div>`,440);$('#rl',d).innerHTML=k>=4?'✔ A great problem-solver checks every time!':''};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();if(x.dataset.a==='r')k=0;else if(k<4)k++;upd()});upd();
  say("Always <b>check</b>: re-read, estimate, reverse the operation, and write the units. It takes 10 seconds and catches most mistakes!")}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen4.part(1);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try the bar model!",'think');lock(true);
  numUI($('#ans',d),v=>{const ok=Math.abs(+v-q.ans)<1e-9;if(ok){sfx.ok();confetti();say("YES! 🎉 Bar model master!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Parts → add. Missing part → subtract.",'dizzy')}})}}
]};

const problems=[
 {t:'THE DOJO UNIFORMS',story:'A dojo orders <b>18 boxes</b> of belts. Each box has <b>24 belts</b>. They give out <b>150</b> belts. How many belts are <b>left</b>?',plain:'A dojo orders 18 boxes of belts. Each box has 24 belts. They give out 150 belts. How many belts are left?',ans:282,unit:'belts',wrong:'Step 1: multiply to find all the belts. Step 2: subtract the belts given out.',hint:'First find the total: <b>18 × 24</b>. Then take away 150.',sol:['Step 1: 18 × 24 = 432 belts.','Step 2: 432 − 150 = <b>282 belts</b>.']},
 {t:'THE RAMEN SHOP',story:'On Saturday a ramen shop sold <b>348</b> bowls. On Sunday it sold <b>127 fewer</b> bowls than Saturday. How many bowls did it sell <b>over the two days</b>?',plain:'On Saturday a ramen shop sold 348 bowls. On Sunday it sold 127 fewer bowls than Saturday. How many bowls over the two days?',ans:569,unit:'bowls',wrong:'Find Sunday first (348 − 127), then add both days.',hint:'Sunday = 348 − 127. Then add Saturday + Sunday.',sol:['Sunday: 348 − 127 = 221.','Total: 348 + 221 = <b>569 bowls</b>.']},
 {t:'THE SPORTS DAY',story:'<b>184</b> students are split <b>equally</b> into <b>8</b> teams. Each student earns <b>3 points</b> for their team. How many points does <b>one team</b> earn?',plain:'184 students are split equally into 8 teams. Each student earns 3 points. How many points does one team earn?',ans:69,unit:'points',wrong:'Find the students in one team (184 ÷ 8), then multiply by 3.',hint:'Students per team = 184 ÷ 8 = 23. Then × 3.',sol:['Students per team: 184 ÷ 8 = 23.','Points per team: 23 × 3 = <b>69 points</b>.']}];

const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 const tap=(btns,msgs,intro,q)=>(done)=>{B().innerHTML=`<div class="rl" id="rl">Tap one!</div><div class="ctl">${btns.map((b,i)=>`<button class="btn sm ${['','teal','cream'][i%3]}" data-j="${i}">${b}</button>`).join('')}</div>`;B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=msgs[+b.dataset.j]};say(intro);check(chk(...q),done)};
 return[
 {t:'WHICH OPERATION?',kj:'式',run:tap(['EACH / GROUPS','SHARED','ALTOGETHER','LEFT'],['<b>×</b> multiply: groups of the same size → total.','<b>÷</b> divide: share equally or make groups.','<b>+</b> add: put amounts together.','<b>−</b> subtract: take away or find what is left.'],"Look at the <b>clue words</b> in the story. They tell you which operation to use.",['“Shared equally among 5” means…',['divide','add','multiply'],0,'Sharing = dividing.'])},
 {t:'DRAW A BAR MODEL',kj:'図',run(done){B().innerHTML=`<div id="gb"></div><div class="rl" id="rl">Total = ? Parts: 30 and 45</div>`;$('#gb').innerHTML=wrap(bar([{lab:'Total',segs:[[75,'?',-1]]},{lab:'Parts',segs:[[30,'30',1],[45,'45',2]]}]),360);say("Draw a bar for each amount. If you know the parts and want the total, <b>add</b>. 30 + 45 = 75.");check(chk('A total bar, parts 30 and 45. Total =',['75','15','1 350'],0,'Parts together → add.'),done)}},
 {t:'FIND THE DIFFERENCE',kj:'差',run(done){B().innerHTML=`<div id="gb"></div><div class="rl">Ana 70, Ben 45: Ana has <b>25 more</b></div>`;$('#gb').innerHTML=wrap(bar([{lab:'Ana',segs:[[70,'70',0]]},{lab:'Ben',segs:[[45,'45',1],[25,'?',-1]]}]),360);say("The <b>difference</b> is the gap between the bars. <b>Subtract</b> the smaller from the bigger: 70 − 45 = 25.");check(chk('Ana has 90, Ben has 60. How many more does Ana have?',['30','150','5 400'],0,'90 − 60.'),done)}},
 {t:'TWO STEPS',kj:'二',run:tap(['STEP 1','STEP 2'],['Find the <b>hidden number</b> first, for example 3 × $12 = $36.','Use it to answer the question, for example $50 − $36 = $14.'],"Two-step: <b>first find a number the story did not give you</b>, then use it.",['A pen costs $3. You buy 4 and pay $20. Step 1 is…',['4 × 3 = 12','20 − 3 = 17','20 + 12'],0,'Find the total cost first.'])},
 {t:'MULTIPLY OR DIVIDE?',kj:'掛割',run:tap(['I KNOW THE TOTAL','I KNOW THE GROUPS'],['Know the total and want groups or size → <b>divide</b>.','Know the group size and number of groups → <b>multiply</b>.'],"Ask: do I know the <b>total</b> already? If yes → divide. If I am building the total → multiply.",['6 bags of 8 apples. Total apples?',['48','14','2'],0,'6 × 8.'])},
 {t:'REMAINDERS',kj:'余',run:tap(['FULL TEAMS','EXTRA BOXES'],['Ignore the remainder when only <b>full</b> groups count: 23 ÷ 4 = 5 full teams (3 left).','Round <b>up</b> if everything must fit: 23 ÷ 4 needs 6 boxes.'],"Read what the question wants. Sometimes the remainder is <b>dropped</b>, sometimes you must <b>round up</b>.",['25 people, cars hold 4. How many cars are needed?',['7','6','25'],0,'6 cars hold 24; one person is left, so you need 7.'])},
 {t:'CHECK IT',kj:'確',run:tap(['ESTIMATE','REVERSE'],['Round the numbers: 48 × 5 is about 50 × 5 = 250.','Check 240 ÷ 5 = 48 ✔ undoing the multiplication.'],"Check with an <b>estimate</b> or by <b>reversing</b> the operation.",['Best check for 56 + 38 = 94?',['94 − 38 = 56','94 + 38','56 × 38'],0,'Reverse the addition with subtraction.'])}
]};

CHAP[4]={learn,problems,gen:Gen4,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Equal groups & bar models'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Compare & choose operation'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Multi-step problems'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{eqg:4,part:1,cmp:2,op:0,two:3,ratio:1},
 lbl:{eqg:'EQUAL GROUPS',part:'PART-WHOLE BARS',cmp:'COMPARE BARS',op:'CHOOSE THE OPERATION',two:'TWO-STEP PROBLEMS',ratio:'UNIT BARS'}};
window.Gen4=Gen4;
})();
