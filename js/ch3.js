'use strict';
/* ============ CHAPTER 3: MULTIPLICATION & DIVISION ============ */
(()=>{
const INK='#17111f';
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const sl=(id,min,max,v,st=1)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}">`;
const wrap=(h,w)=>`<div class="angbox" style="width:min(94vw,${w||420}px);background:#fff7e6;padding:10px">${h}</div>`;
const BIGN=s=>`<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">${String(s).replace(/−/g,'–')}</span>`;
const facs=n=>{const f=[];for(let i=1;i<=n;i++)if(n%i===0)f.push(i);return f};
const gcf=(a,b)=>b?gcf(b,a%b):a;
const cellT=(t,o={})=>`<td style="width:44px;height:44px;text-align:center;font-weight:900;font-size:${o.s||'1.6rem'};color:${o.c||INK};${o.bg?'background:'+o.bg+';':''}">${t}</td>`;

/* one-digit multiplier column view */
function mulView(a,m,k){const S=String(a),n=S.length,N=n+1;const digs=S.split('').map(Number);const res=Array(N).fill(null),car=Array(N).fill('');let c=0;const notes=[];
  for(let i=0;i<Math.min(k,n);i++){const col=n-1-i,p=digs[col]*m+c;res[col+1]=p%10;c=Math.floor(p/10);if(c&&col>=0)car[col]=c;notes.push(`${digs[col]} × ${m}${i&&car[col+1]?' + '+car[col+1]:''} = ${p}${p>9?` → write ${p%10}, carry ${c}`:''}`);if(i===n-1&&c===0)res[0]=null;if(i===n-1&&c)res[0]=c}
  const cur=k<n?n-1-k+1:-1;const row=(arr,o)=>`<tr>${arr.map((v,i)=>cellT(v===null?'':v,{bg:i===cur?'#ffe27a':'',...(o||{})})).join('')}</tr>`;
  const html=`<div style="display:flex;align-items:center;justify-content:center;gap:6px"><div style="font-weight:900;font-size:2.4rem">×</div><table style="border-collapse:collapse"><tbody><tr>${car.map((v,i)=>cellT(v,{s:'.9rem',c:'#d6246e'})).join('')}<td></td></tr>${row(['',...digs])}<tr>${Array(N).fill(0).map((_,i)=>cellT(i===N-1?m:'')).join('')}</tr><tr><td colspan="${N}" style="border-top:5px solid ${INK};height:2px"></td></tr>${row(res,{c:'#d6246e'})}</tbody></table></div>`;
  return{html,notes,done:k>=n,result:a*m}}

/* short division steps */
function divSteps(a,b){const S=String(a).split('').map(Number);let r=0,q='';const steps=[];S.forEach((d,i)=>{const cur=r*10+d,qd=Math.floor(cur/b),rem=cur%b;q+=qd;steps.push({i,cur,qd,rem,txt:`${r?`Bring down the ${d}: ${cur}`:`${cur}`} ÷ ${b} = ${qd}${rem?` remainder ${rem}`:''}`});r=rem});return{steps,q:+q,r}}

/* ---------- practice generators ---------- */
const Gen3=(()=>{
 const R=rnd;
 const multiple=L=>{if(Math.random()<.5){const n=R(3,L===1?9:12),k=R(4,L===1?9:12);return{type:'multiple',kind:'num',html:`What is the <b>${k}th multiple</b> of <b>${n}</b>?`,ans:n*k,explain:`The ${k}th multiple of ${n} is ${n} × ${k} = <b>${n*k}</b>.`}}
  const n=R(3,12),t=n*R(2,12);const wrong=[t+1,t-1,t+2,t-2].filter(x=>x%n!==0&&x>0);const{opts,ans}=mkOpts(String(t),wrong.map(String).slice(0,4));return{type:'multiple',kind:'mc',html:`Which number is a <b>multiple of ${n}</b>?`,opts,ans,explain:`${t} ÷ ${n} = ${t/n}, with no remainder, so <b>${t}</b> is a multiple of ${n}.`}};
 const factor=L=>{const n=pick(L===1?[12,18,20,24,15,16]:[24,30,36,40,42,48,60,72]),f=facs(n),c=pick(f.filter(x=>x>1&&x<n));const bad=[];for(let i=2;i<n&&bad.length<5;i++)if(n%i)bad.push(String(i));const{opts,ans}=mkOpts(String(c),shuffle(bad).slice(0,4));
  return{type:'factor',kind:'mc',html:`Which number is a <b>factor</b> of <b>${n}</b>?`,opts,ans,explain:`A factor divides exactly. ${n} ÷ ${c} = ${n/c}, so <b>${c}</b> is a factor. (Factors of ${n}: ${f.join(', ')}.)`}};
 const countf=()=>{const n=pick([12,18,20,24,28,30,36,40,48]);return{type:'countf',kind:'num',html:`How many <b>factors</b> does <b>${n}</b> have?`,ans:facs(n).length,explain:`Factors of ${n}: ${facs(n).join(', ')}. That is <b>${facs(n).length}</b> factors.`}};
 const common=L=>{const P=[[12,18],[8,12],[12,20],[16,24],[18,24],[20,30],[24,36],[28,42],[30,45],[36,48]],[a,b]=pick(P);const g=gcf(a,b);
  if(L===2){const cf=facs(g).filter(x=>x>1);if(!cf.length)return common(L);const c=pick(cf);const bad=[];for(let i=2;i<=a;i++)if(a%i||b%i)bad.push(String(i));const{opts,ans}=mkOpts(String(c),shuffle(bad).slice(0,4));return{type:'common',kind:'mc',html:`Which number is a <b>common factor</b> of <b>${a}</b> and <b>${b}</b>?`,opts,ans,explain:`${c} divides both ${a} and ${b}. Factors of ${a}: ${facs(a).join(', ')}. Factors of ${b}: ${facs(b).join(', ')}.`}}
  return{type:'common',kind:'num',html:`What is the <b>greatest common factor</b> of <b>${a}</b> and <b>${b}</b>?`,ans:g,explain:`Factors of ${a}: ${facs(a).join(', ')}. Factors of ${b}: ${facs(b).join(', ')}. The biggest one in both lists is <b>${g}</b>.`}};
 const tens=L=>{const m=pick([10,100,1000]),div=L>1&&Math.random()<.5,nm={10:'10',100:'100',1000:'1 000'}[m];
  if(!div){const n=R(2,L===1?99:999);return{type:'tens',kind:'num',html:`${BIGN(`${nf(n)} × ${nm}`)}<br>= ?`,ans:n*m,explain:`Multiplying by ${nm} moves every digit ${Math.log10(m)} place${m>10?'s':''} to the <b>left</b> (add ${Math.log10(m)} zero${m>10?'s':''}): <b>${nf(n*m)}</b>.`}}
  const n=R(2,99)*m;return{type:'tens',kind:'num',html:`${BIGN(`${nf(n)} ÷ ${nm}`)}<br>= ?`,ans:n/m,explain:`Dividing by ${nm} moves every digit ${Math.log10(m)} place${m>10?'s':''} to the <b>right</b>: <b>${nf(n/m)}</b>.`}};
 const mul=L=>{let a,b;if(L===1){a=R(12,99);b=R(2,9)}else if(L===2){if(Math.random()<.5){a=R(1000,9999);b=R(2,9)}else{a=R(12,99);b=R(12,99)}}else{if(Math.random()<.5){a=R(101,999);b=R(11,99)}else{a=R(1000,9999);b=R(3,9)}}
  return{type:'mul',kind:'num',html:`${BIGN(`${nf(a)} × ${b}`)}<br>= ?`,ans:a*b,explain:b<10?`Multiply each digit by ${b} from the right, carrying as needed: ${nf(a)} × ${b} = <b>${nf(a*b)}</b>.`:`Split ${b} into tens and ones: ${nf(a)} × ${Math.floor(b/10)*10} = ${nf(a*Math.floor(b/10)*10)} and ${nf(a)} × ${b%10} = ${nf(a*(b%10))}. Add: <b>${nf(a*b)}</b>.`}};
 const div=L=>{const b=R(2,9),q=L===1?R(12,99):R(101,999),a=b*q;if(L<3||Math.random()<.4)return{type:'div',kind:'num',html:`${BIGN(`${nf(a)} ÷ ${b}`)}<br>= ?`,ans:q,explain:`${nf(a)} ÷ ${b} = <b>${nf(q)}</b>. (Check: ${nf(q)} × ${b} = ${nf(a)}.)`};
  const r=R(1,b-1),A=a+r;return{type:'divr',kind:'num',html:`${BIGN(`${nf(A)} ÷ ${b}`)}<br>What is the <b>remainder</b>?`,ans:r,explain:`${nf(A)} ÷ ${b} = ${q} remainder <b>${r}</b>, because ${b} × ${q} = ${nf(a)} and ${nf(A)} − ${nf(a)} = ${r}.`}};
 const wp=L=>{const k=pick([0,1,2]);if(k===0){const b=R(12,L===1?24:48),n=R(11,L===1?15:30);return{type:'wp',kind:'num',html:`A box holds <b>${b}</b> pencils. A school buys <b>${n}</b> boxes. How many pencils is that?`,ans:b*n,explain:`${n} boxes of ${b}: ${n} × ${b} = <b>${b*n}</b> pencils.`}}
  if(k===1){const s=R(3,9),q=R(120,950),t=s*q;return{type:'wp',kind:'num',html:`<b>${nf(t)}</b> stickers are shared <b>equally</b> among <b>${s}</b> classes. How many stickers does each class get?`,ans:q,explain:`Share equally means divide: ${nf(t)} ÷ ${s} = <b>${q}</b>.`}}
  const b=R(4,9),q=R(20,90),r=R(1,b-1),t=b*q+r;return{type:'wp',kind:'num',html:`<b>${t}</b> students are put into teams of <b>${b}</b>. How many <b>full teams</b> can be made?`,ans:q,explain:`${t} ÷ ${b} = ${q} remainder ${r}. The remainder cannot make a full team, so there are <b>${q}</b> full teams.`}};
 const G={multiple,factor,countf,common,tens,mul,div,wp};
 const pools={1:['multiple','factor','tens','mul','div','countf','wp'],2:['factor','common','tens','mul','div','wp','multiple'],3:['common','mul','div','tens','wp','mul','countf']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,later,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 const box=(t,hl)=>`<div style="background:${hl?'#f7c948':'#fff'};border:4px solid ${INK};border-radius:10px;padding:6px 10px;font-weight:900;font-size:1.1rem;${hl?'box-shadow:0 0 0 3px #f0397e':''}">${t}</div>`;
 return[
 {t:'MULTIPLES',run(){
  let n=6;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2.2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">number: <b id="nn"></b>${sl('sa',2,12,6)}</div></div>`);
  const upd=()=>{$('#nn',d).textContent=n;$('#gb',d).innerHTML=wrap(`<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${Array.from({length:12},(_,i)=>box(n*(i+1),i===4)).join('')}</div>`,460);$('#rv',d).textContent=`${n}, ${n*2}, ${n*3}, …`;$('#rl',d).innerHTML=`The <b>multiples of ${n}</b> are what you get when you <b>multiply ${n} by 1, 2, 3, …</b><br>The 5th multiple of ${n} is ${n} × 5 = <b>${n*5}</b> (gold).`};
  d.oninput=()=>{n=+$('#sa',d).value;sfx.click();upd()};upd();
  say("<b>Multiples</b> are the numbers in a times table: skip-count by the number! Slide to see the multiples of any number. Multiples of <b>6</b> are 6, 12, 18, 24…")}},
 {t:'FACTORS',run(){
  let n=24;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">number: <b id="nn"></b>${sl('sa',4,60,24)}</div></div>`);
  const upd=()=>{$('#nn',d).textContent=n;const f=facs(n),pairs=f.filter(x=>x*x<=n).map(x=>[x,n/x]);
   $('#gb',d).innerHTML=wrap(`<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${pairs.map(([a,b])=>{const dots=a<=b?[a,b]:[b,a];return `<div style="background:#fff;border:4px solid ${INK};border-radius:10px;padding:6px;text-align:center"><svg viewBox="0 0 ${Math.min(b,12)*9+6} ${Math.min(a,12)*9+6}" style="width:${Math.min(b,12)*7+8}px">${Array.from({length:Math.min(a,12)*Math.min(b,12)},(_,i)=>`<circle cx="${6+(i%Math.min(b,12))*9}" cy="${6+Math.floor(i/Math.min(b,12))*9}" r="3.3" fill="#f0397e"/>`).join('')}</svg><div style="font-weight:900">${a} × ${b}</div></div>`}).join('')}</div>`,460);
   $('#rl',d).innerHTML=`<b>Factors of ${n}</b>: ${f.join(', ')}<br><span class="note">${f.length} factors. Every pair of factors multiplies to ${n}.</span>`};
  d.oninput=()=>{n=+$('#sa',d).value;sfx.click();upd()};upd();
  say("<b>Factors</b> are numbers that <b>divide exactly</b> into another number. Each pair of factors makes a rectangle (array) of dots. Slide to find the factors of any number!")}},
 {t:'COMMON FACTORS',run(){
  let a=12,b=18;const P=[[12,18],[8,12],[16,24],[20,30],[24,36],[28,42]];const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl(P.map((p,i)=>[i,`${p[0]} & ${p[1]}`,['','teal','cream'][i%3]]))}</div>`);
  const upd=()=>{const fa=facs(a),fb=facs(b),cm=fa.filter(x=>fb.includes(x));$('#gb',d).innerHTML=wrap(`<div style="font-weight:900;margin:2px 0">Factors of ${a}</div><div style="display:flex;gap:5px;flex-wrap:wrap">${fa.map(x=>box(x,cm.includes(x))).join('')}</div><div style="font-weight:900;margin:8px 0 2px">Factors of ${b}</div><div style="display:flex;gap:5px;flex-wrap:wrap">${fb.map(x=>box(x,cm.includes(x))).join('')}</div>`,460);
   $('#rv',d).textContent=`GCF = ${Math.max(...cm)}`;$('#rl',d).innerHTML=`<b>Common factors</b> (gold): ${cm.join(', ')}<br>The <b>greatest common factor</b> is <b>${Math.max(...cm)}</b>.`};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();[a,b]=P[+x.dataset.a];upd()});upd();
  say("A <b>common factor</b> is a factor that <b>two numbers share</b>: it is on both lists (gold). The biggest one is the <b>greatest common factor</b>. Try different pairs!")}},
 {t:'× 10, × 100, × 1 000',run(){
  let n=47,p=10;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">number: <b id="nn"></b>${sl('sa',2,99,47)}</div>${ctl([['10','× 10'],['100','× 100','teal'],['1000','× 1 000','cream'],['-10','÷ 10'],['-100','÷ 100','teal']])}</div>`);
  const upd=()=>{$('#nn',d).textContent=n;const mul=p>0,k=Math.abs(p),r=mul?n*k:n*100000/k/100000;let src=n*(mul?1:k);
   const base=mul?n:n*k,res=mul?n*k:n;$('#gb',d).innerHTML=wrap(`<div style="text-align:center;font-weight:900">${mul?nf(n):nf(n*k)} ${mul?'×':'÷'} ${nf(k)}</div><div style="display:flex;justify-content:center;gap:4px;margin-top:6px">${(mul?String(n)+'0'.repeat(Math.log10(k)):String(n*k)).split('').map((c,i,a)=>`<div style="width:42px;height:50px;border:4px solid ${INK};border-radius:8px;background:${mul&&i>=String(n).length?'#ffe27a':'#fff'};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.6rem">${c}</div>`).join('')}</div><div style="text-align:center;font-weight:900;margin-top:6px">${mul?`digits move ${Math.log10(k)} place${k>10?'s':''} LEFT, zeros fill the gaps`:`digits move ${Math.log10(k)} place${k>10?'s':''} RIGHT`}</div>`,460);
   $('#rv',d).textContent=mul?`${nf(n)} × ${nf(k)} = ${nf(n*k)}`:`${nf(n*k)} ÷ ${nf(k)} = ${nf(n)}`;$('#rl',d).innerHTML=mul?`Each digit becomes <b>${k}</b> times bigger, so it moves left ${Math.log10(k)} place${k>10?'s':''}.`:`Each digit becomes <b>${k}</b> times smaller, so it moves right ${Math.log10(k)} place${k>10?'s':''}.`};
  d.oninput=()=>{n=+$('#sa',d).value;sfx.click();upd()};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();p=+x.dataset.a;upd()});upd();
  say("Multiplying by <b>10, 100 or 1 000</b> makes each digit move <b>left</b> 1, 2 or 3 places (zeros hold the empty places). Dividing is the <b>opposite</b>: the digits move <b>right</b>. Try them!")}},
 {t:'2-DIGIT × 2-DIGIT: THE GRID',run(){
  let a=23,b=14;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">first: <b id="na"></b>${sl('sa',11,49,23)}<br>second: <b id="nb"></b>${sl('sb',11,49,14)}</div></div>`);
  const upd=()=>{$('#na',d).textContent=a;$('#nb',d).textContent=b;const at=Math.floor(a/10)*10,ao=a%10,bt=Math.floor(b/10)*10,bo=b%10;const c=(t,bg)=>`<td style="border:4px solid ${INK};background:${bg};text-align:center;font-weight:900;padding:10px 6px;font-size:1.1rem;min-width:70px">${t}</td>`;const h=t=>`<td style="text-align:center;font-weight:900;padding:4px 6px">${t}</td>`;
   $('#gb',d).innerHTML=wrap(`<table style="border-collapse:separate;border-spacing:4px;margin:0 auto"><tr><td></td>${h(at)}${h(ao)}</tr><tr>${h(bt)}${c(at*bt,'#ffe27a')}${c(ao*bt,'#c9f0ff')}</tr><tr>${h(bo)}${c(at*bo,'#ffd1e3')}${c(ao*bo,'#d6f5c2')}</tr></table>`,420);
   $('#rv',d).textContent=`${a} × ${b} = ${a*b}`;$('#rl',d).innerHTML=`Split each number into tens and ones, multiply the parts, then <b>add</b>:<br>${at*bt} + ${ao*bt} + ${at*bo} + ${ao*bo} = <b>${a*b}</b>`};
  d.oninput=()=>{a=+$('#sa',d).value;b=+$('#sb',d).value;sfx.click();upd()};upd();
  say("The <b>grid method</b> splits both numbers into <b>tens and ones</b>. Fill each box with a smaller multiplication, then <b>add all four boxes</b>. Slide the numbers and watch the boxes change!")}},
 {t:'MULTIPLY WITH CARRYING',run(){
  let a=4736,m=6,k=0;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['n','NEXT COLUMN ▶'],['r','NEW NUMBER','teal']])}</div>`);
  const upd=()=>{const v=mulView(a,m,k);$('#gb',d).innerHTML=wrap(v.html,400);$('#rv',d).textContent=v.done?`${nf(a)} × ${m} = ${nf(v.result)}`:`${nf(a)} × ${m}`;$('#rl',d).innerHTML=k===0?'Start with the <b>ones</b> on the right. Tap <b>NEXT COLUMN</b>.':v.notes[Math.min(k,v.notes.length)-1]+(v.done?'<br>✔ Done!':'')};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();if(x.dataset.a==='r'){k=0;a=rnd(1000,9999);m=rnd(3,9)}else{if(!mulView(a,m,k).done)k++;if(mulView(a,m,k).done){confetti(innerWidth/2,300,30);sfx.ok()}}upd()});upd();
  say("Multiply <b>each digit</b> by the bottom number, starting at the <b>ones</b>. If the answer is <b>10 or more</b>, write the ones digit and <b>carry</b> the tens (pink) to the next column. Tap through it!")}},
 {t:'DIVIDE STEP BY STEP',run(){
  let a=2856,b=6,k=0;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['n','NEXT STEP ▶'],['r','NEW SUM','teal'],['m','WITH REMAINDER','cream']])}</div>`);
  const upd=()=>{const D=divSteps(a,b),S=String(a).split('');const q=D.steps.slice(0,k).map(s=>s.qd).join('');const done=k>=S.length;
   $('#gb',d).innerHTML=wrap(`<div style="display:flex;justify-content:center;align-items:flex-start;gap:6px"><div style="font-weight:900;font-size:2rem;padding-top:34px">${b}</div><div><div style="display:flex;gap:4px;margin-left:6px">${S.map((c,i)=>`<div style="width:42px;text-align:center;font-weight:900;font-size:1.6rem;color:#d6246e">${i<k?(D.steps[i].qd):''}&nbsp;</div>`).join('')}</div><div style="border-top:5px solid ${INK};border-left:5px solid ${INK};padding:4px 6px;display:flex;gap:4px;border-radius:6px 0 0 0">${S.map((c,i)=>`<div style="width:42px;text-align:center;font-weight:900;font-size:1.6rem;background:${i===k-1?'#ffe27a':'transparent'}">${c}</div>`).join('')}</div></div></div>`,360);
   $('#rv',d).textContent=done?`${nf(a)} ÷ ${b} = ${D.q}${D.r?' r '+D.r:''}`:`${nf(a)} ÷ ${b}`;$('#rl',d).innerHTML=k===0?'Start at the <b>left</b>. Tap <b>NEXT STEP</b>.':D.steps[Math.min(k,S.length)-1].txt+(done?`<br>✔ Answer: <b>${D.q}${D.r?' remainder '+D.r:''}</b>`:'')};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();const t=x.dataset.a;if(t==='n'){if(k<String(a).length)k++;if(k===String(a).length){confetti(innerWidth/2,300,30);sfx.ok()}}else{k=0;b=rnd(3,9);const q=rnd(100,999);a=b*q+(t==='m'?rnd(1,b-1):0)}upd()});upd();
  say("<b>Short division</b>: work from the left. How many times does the divisor go into the digit (or the number made with the leftover)? Write that above, then carry the <b>remainder</b> to the next digit. Try one with a remainder too!")}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen3.factor(1);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! A factor divides <b>exactly</b>.",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You know your factors!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Does it divide exactly with no remainder?",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE NINJA SCROLLS',story:'A scroll shop packs <b>24 scrolls</b> in each box. A dojo orders <b>36 boxes</b>. How many scrolls does the dojo get <b>altogether</b>?',plain:'A scroll shop packs 24 scrolls in each box. A dojo orders 36 boxes. How many scrolls does the dojo get altogether?',ans:864,unit:'scrolls',wrong:'Equal groups means multiply: 36 groups of 24.',
  hint:'Multiply <b>24 × 36</b>. Try the grid method: split 36 into 30 + 6.',sol:['36 boxes of 24 scrolls: 24 × 36.','24 × 30 = 720 and 24 × 6 = 144.','720 + 144 = <b>864 scrolls</b>.']},
 {t:'SHARING THE RICE BALLS',story:'<b>1 248</b> rice balls are shared <b>equally</b> among <b>6</b> tables. How many rice balls does <b>each table</b> get?',plain:'1 248 rice balls are shared equally among 6 tables. How many rice balls does each table get?',ans:208,unit:'rice balls',wrong:'Share equally means divide by the number of tables.',
  hint:'Divide <b>1 248 ÷ 6</b>. Start with 12 hundreds ÷ 6.',sol:['Share equally: 1 248 ÷ 6.','12 hundreds ÷ 6 = 2 hundreds, 4 tens ÷ 6 = 0 tens (carry 4), 48 ÷ 6 = 8.','1 248 ÷ 6 = <b>208 rice balls</b> each.']},
 {t:'THE FULL TEAMS',story:'<b>155</b> students go to a sports day. They are put into teams of <b>8</b>. How many <b>full teams</b> can be made?',plain:'155 students go to a sports day. They are put into teams of 8. How many full teams can be made?',ans:19,unit:'teams',wrong:'Divide 155 by 8. The remainder does not make a full team.',
  hint:'155 ÷ 8 = ? Ignore the remainder because only <b>full</b> teams count.',sol:['155 ÷ 8: 8 × 19 = 152.','155 − 152 = 3 left over (remainder 3).','The 3 students cannot make a full team, so there are <b>19 full teams</b>.']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 const stepper=(kind)=>(intro,q)=>(done)=>{let a=kind==='mul'?3846:1728,m=kind==='mul'?4:6,k=0;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm" data-n="1">NEXT ▶</button></div>`;
  const u=()=>{if(kind==='mul'){const v=mulView(a,m,k);$('#gb').innerHTML=wrap(v.html,360);$('#rl').innerHTML=k?v.notes[Math.min(k,v.notes.length)-1]+(v.done?`<br>= <b>${nf(v.result)}</b> ✔`:''):'Tap NEXT to start at the ones.'}
   else{const D=divSteps(a,m),S=String(a);$('#gb').innerHTML=wrap(`<div style="text-align:center;font-weight:900;font-size:1.8rem">${nf(a)} ÷ ${m}</div><div class="bignum" style="font-size:2rem;text-align:center">${D.steps.slice(0,k).map(s=>s.qd).join('')||'?'}</div>`,320);$('#rl').innerHTML=k?D.steps[Math.min(k,S.length)-1].txt+(k>=S.length?`<br>= <b>${D.q}</b> ✔`:''):'Tap NEXT to start from the left.'}};
  B().onclick=e=>{if(!e.target.closest('[data-n]'))return;sfx.hit();const lim=String(a).length;if(k<lim)k++;u()};u();say(intro);check(chk(...q),done)};
 return[
 {t:'MULTIPLES AND FACTORS',kj:'倍',run(done){
  B().innerHTML=`<div class="ctl"><button class="btn sm" data-j="1">MULTIPLES OF 4</button><button class="btn sm teal" data-j="2">FACTORS OF 12</button></div><div class="rl" id="rl">Tap one!</div>`;
  const S=['4, 8, 12, 16, 20, 24… (the 4 times table)<br>Multiples are <b>bigger</b> and keep going.','1, 2, 3, 4, 6, 12 (they divide 12 exactly)<br>Factors are <b>smaller or equal</b> and there are only a few.'];B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.j-1]};
  say("<b>Multiples</b> = the times table of a number (you multiply). <b>Factors</b> = numbers that divide <b>into</b> it exactly. A good way to remember: <b>M</b>ultiples go <b>M</b>ore, <b>F</b>actors are <b>F</b>ew.");
  check(chk('Which is a factor of 20?',['5','8','60'],0,'20 ÷ 5 = 4 exactly.'),done)}},
 {t:'FACTOR PAIRS',kj:'因',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:1.8rem">Factors of 18</div><div class="rl" id="rl">Tap a pair!</div><div class="ctl"><button class="btn sm" data-j="1">1 × 18</button><button class="btn sm teal" data-j="2">2 × 9</button><button class="btn sm cream" data-j="3">3 × 6</button></div>`;
  const S=['1 × 18 = 18 → factors <b>1 and 18</b>','2 × 9 = 18 → factors <b>2 and 9</b>','3 × 6 = 18 → factors <b>3 and 6</b><br>All factors of 18: 1, 2, 3, 6, 9, 18'];B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.j-1]};
  say("Find factors in <b>pairs</b>: ask 'what times what makes this number?' Start with 1 and work up. Stop when the pairs start to repeat.");
  check(chk('Factors of 10 are…',['1, 2, 5, 10','2, 4, 6, 8, 10','1, 10'],0,'1×10 and 2×5.'),done)}},
 {t:'COMMON FACTORS',kj:'共',run(done){
  B().innerHTML=`<div class="rl" id="rl">12: 1, 2, 3, <b>4</b>, <b>6</b>, 12<br>18: 1, 2, 3, 6, 9, 18<br><br>Tap to find what they share!</div><div class="ctl"><button class="btn sm" data-j="1">COMMON FACTORS</button><button class="btn sm teal" data-j="2">GREATEST</button></div>`;
  const S=['Both lists have <b>1, 2, 3 and 6</b>','The biggest in both lists is <b>6</b>: the greatest common factor'];B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML='Factors of 12: 1, 2, 3, 4, 6, 12<br>Factors of 18: 1, 2, 3, 6, 9, 18<br>'+S[b.dataset.j-1]};
  say("List the factors of <b>both</b> numbers. The ones that appear on <b>both</b> lists are the <b>common factors</b>. The largest of them is the <b>greatest common factor</b>.");
  check(chk('Greatest common factor of 8 and 12?',['4','2','24'],0,'Common factors are 1, 2, 4. Greatest is 4.'),done)}},
 {t:'× AND ÷ BY 10, 100, 1 000',kj:'十',run(done){
  let n=35;B().innerHTML=`<div class="bignum" id="rv" style="font-size:2rem">35 × 10 = 350</div><div class="rl" id="rl">Digits move LEFT.</div><div class="ctl"><button class="btn sm" data-p="10">× 10</button><button class="btn sm teal" data-p="100">× 100</button><button class="btn sm cream" data-p="1000">× 1 000</button><button class="btn sm" data-p="-10">÷ 10</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;sfx.hit();const p=+b.dataset.p;if(p>0){$('#rv').textContent=`35 × ${nf(p)} = ${nf(35*p)}`;$('#rl').innerHTML=`Digits move <b>${Math.log10(p)}</b> place${p>10?'s':''} LEFT. Add ${Math.log10(p)} zero${p>10?'s':''}.`}else{$('#rv').textContent='350 ÷ 10 = 35';$('#rl').innerHTML='Digits move 1 place RIGHT.'}};
  say("<b>× 10</b> = 1 zero on the end. <b>× 100</b> = 2 zeros. <b>× 1 000</b> = 3 zeros. Dividing takes the zeros <b>off</b> again.");
  check(chk('45 × 100 =',['4 500','450','45 000'],0,'Add two zeros.'),done)}},
 {t:'GRID METHOD',kj:'表',run(done){
  B().innerHTML=`<div id="gb"></div><div class="rl" id="rl">24 × 13 = ?</div>`;const c=(t,bg)=>`<td style="border:4px solid ${INK};background:${bg};text-align:center;font-weight:900;padding:8px;min-width:64px">${t}</td>`,h=t=>`<td style="text-align:center;font-weight:900;padding:3px 6px">${t}</td>`;
  $('#gb').innerHTML=wrap(`<table style="border-collapse:separate;border-spacing:4px;margin:0 auto"><tr><td></td>${h(20)}${h(4)}</tr><tr>${h(10)}${c(200,'#ffe27a')}${c(40,'#c9f0ff')}</tr><tr>${h(3)}${c(60,'#ffd1e3')}${c(12,'#d6f5c2')}</tr></table>`,320);$('#rl').innerHTML='200 + 40 + 60 + 12 = <b>312</b>';
  say("Split each number into <b>tens and ones</b>: 24 = 20 + 4 and 13 = 10 + 3. Multiply to fill each box, then <b>add the boxes</b>: 200 + 40 + 60 + 12 = 312.");
  check(chk('In the grid for 24 × 13, the box for 20 × 10 holds…',['200','30','24'],0,'20 × 10 = 200.'),done)}},
 {t:'MULTIPLY WITH CARRYING',kj:'乗',run:stepper('mul')("Multiply each digit by the bottom number, from the <b>ones</b>. If a column makes 10 or more, <b>carry</b> the tens.",['In 8 × 4 = 32, you write…',['2 and carry 3','3 and carry 2','32 and carry 0'],0,'Write the ones digit (2), carry the tens (3).'])},
 {t:'DIVIDE STEP BY STEP',kj:'割',run:stepper('div')("Start at the <b>left</b>. See how many times the divisor goes into each digit, write it above, and carry any <b>remainder</b> to the next digit.",['1 728 ÷ 6: how many 6s in 17?',['2, with remainder 5','3, with remainder 1','1, with remainder 11'],0,'6 × 2 = 12, 6 × 3 = 18 (too big). 17 − 12 = 5.'])}
]};

CHAP[3]={learn,problems,gen:Gen3,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Multiples, factors & × 10, 100'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Common factors, multiplying & dividing'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Bigger multiplication, remainders'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{multiple:0,factor:1,countf:1,common:2,tens:3,mul:5,div:7,divr:7,wp:7},
 lbl:{multiple:'MULTIPLES',factor:'FACTORS',countf:'COUNT FACTORS',common:'COMMON FACTORS',tens:'× AND ÷ BY 10, 100, 1 000',mul:'MULTIPLICATION',div:'DIVISION',divr:'REMAINDERS',wp:'WORD PROBLEMS'}};
window.Gen3=Gen3;
})();
