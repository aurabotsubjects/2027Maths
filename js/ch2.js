'use strict';
/* ============ CHAPTER 2: ADDITION & SUBTRACTION ============ */
(()=>{
const INK='#17111f';
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const sl=(id,min,max,v,st=1)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}">`;
const wrap=(h,w)=>`<div class="angbox" style="width:min(94vw,${w||420}px);background:#fff7e6;padding:10px">${h}</div>`;
const BIGN=s=>`<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">${String(s).replace(/\u2212/g,'\u2013')}</span>`;

/* column method view: k = columns completed */
function colView(a,b,op,k){const N=7,A=String(a).padStart(N,'0').split('').map(Number),B=String(b).padStart(N,'0').split('').map(Number);
  const nd=Math.max(String(a).length,String(b).length)+(op==='+'?1:0);const res=Array(N).fill(null),mark=Array(N).fill('');let carry=0;const notes=[];
  for(let i=0;i<Math.min(k,N);i++){const c=N-1-i;if(op==='+'){const s=A[c]+B[c]+carry;res[c]=s%10;carry=Math.floor(s/10);if(carry&&c>0)mark[c-1]=`+1`;notes.push(`${A[c]} + ${B[c]}${i&&mark[c]?' + 1':''} = ${s}${s>9?` → write ${s%10}, carry 1`:''}`)}
   else{let top=A[c]-carry,w=carry;if(top<B[c]){const t=top+10;res[c]=t-B[c];notes.push(`${A[c]-carry} is less than ${B[c]}: rename → ${t} − ${B[c]} = ${t-B[c]}`);carry=1;if(c>0)mark[c-1]='−1'}else{res[c]=top-B[c];notes.push(`${top} − ${B[c]} = ${top-B[c]}`);carry=0}}}
  const cell=(t,o={})=>`<td style="width:44px;height:44px;text-align:center;font-weight:900;font-size:${o.s||'1.6rem'};color:${o.c||INK};${o.bg?'background:'+o.bg+';':''}">${t}</td>`;
  const cur=k<N?N-1-k:-1;const row=(arr,own)=>`<tr>${arr.map((v,c)=>c<N-nd?cell(''):cell(v===null?'':v,{bg:c===cur?'#ffe27a':'',...(own||{})})).join('')}</tr>`;
  const carr=`<tr>${mark.map((m,c)=>c<N-nd?cell(''):cell(m,{s:'.9rem',c:'#d6246e'})).join('')}</tr>`;
  const sep=nf(0);let html=`<table style="border-collapse:collapse;margin:0 auto"><tbody>${carr}${`<tr>${A.map((v,c)=>c<N-nd||c<N-String(a).length?cell('',{bg:c===cur?'#ffe27a':''}):cell(v,{bg:c===cur?'#ffe27a':''})).join('')}</tr>`}<tr><td colspan="${N}" style="height:0"></td></tr>${`<tr>${B.map((v,c)=>c<N-nd?cell(''):cell(c>=N-String(b).length?v:'',{bg:c===cur?'#ffe27a':''})).join('')}</tr>`}<tr><td colspan="${N}" style="border-top:5px solid ${INK};height:2px"></td></tr>${row(res,{c:'#d6246e'})}</tbody></table>`;
  /* operator sign in the left blank cell of B row */
  return{html:`<div style="display:flex;align-items:center;justify-content:center;gap:6px"><div class="bignum" style="font-size:2rem;-webkit-text-stroke-width:4px">${op==='-'?'\u2013':op}</div>${html}</div>`,notes,done:k>=nd,result:op==='+'?a+b:a-b,nd}}

/* ---------- practice generators ---------- */
const Gen2=(()=>{
 const R=rnd;
 const pair=(L,op)=>{let a,b;if(op==='+'){if(L===1){a=R(1000,9999);b=R(100,9999-0)}else if(L===2){a=R(10000,99999);b=R(1000,99999)}else{a=R(100000,799999);b=R(10000,999999-a)}}
  else{if(L===1){a=R(2000,9999);b=R(100,a-100)}else if(L===2){a=R(20000,99999);b=R(1000,a-1000)}else{a=R(200000,999999);b=R(10000,a-10000)}}return[a,b]};
 const add=L=>{const[a,b]=pair(L,'+');return{type:'add',kind:'num',html:`${BIGN(`${nf(a)} + ${nf(b)}`)}<br>= ?`,ans:a+b,explain:`Add column by column from the right, carrying when a column is 10 or more: ${nf(a)} + ${nf(b)} = <b>${nf(a+b)}</b>.`}};
 const sub=L=>{const[a,b]=pair(L,'-');return{type:'sub',kind:'num',html:`${BIGN(`${nf(a)} − ${nf(b)}`)}<br>= ?`,ans:a-b,explain:`Subtract column by column from the right, renaming (borrowing) when the top digit is smaller: ${nf(a)} − ${nf(b)} = <b>${nf(a-b)}</b>.`}};
 const est=L=>{const u=pick(L===1?[100,1000]:[1000,10000,100000]),isAdd=Math.random()<.5;const a=R(u===100000?200000:u*12,u===100000?900000:Math.min(999000,u*95)),b=R(u*4,u===100000?Math.min(a-u,600000):Math.min(a-u,u*70));const ra=Math.round(a/u)*u,rb=Math.round(b/u)*u;
  const nm={100:'hundred',1000:'thousand',10000:'ten thousand',100000:'hundred thousand'}[u];const r=isAdd?ra+rb:ra-rb;
  return{type:'est',kind:'num',html:`Estimate ${BIGN(`${nf(a)} ${isAdd?'+':'−'} ${nf(b)}`)}<br>by rounding each number to the nearest <b>${nm}</b>.`,ans:r,explain:`Round first: ${nf(a)} ≈ ${nf(ra)} and ${nf(b)} ≈ ${nf(rb)}. Then ${nf(ra)} ${isAdd?'+':'−'} ${nf(rb)} = <b>${nf(r)}</b>.`}};
 const missing=L=>{const a=R(L===1?1000:10000,L===1?5000:60000),t=a+R(L===1?500:5000,L===1?4000:90000);const add=Math.random()<.5;
  return add?{type:'missing',kind:'num',html:`${BIGN(`${nf(a)} + ? = ${nf(t)}`)}`,ans:t-a,explain:`Use the opposite: ${nf(t)} − ${nf(a)} = <b>${nf(t-a)}</b>.`}:{type:'missing',kind:'num',html:`${BIGN(`${nf(t)} − ? = ${nf(a)}`)}`,ans:t-a,explain:`The missing number is the difference: ${nf(t)} − ${nf(a)} = <b>${nf(t-a)}</b>.`}};
 const comp=()=>{const a=pick([100000,250000,350000,450000,500000,650000,750000,800000,900000,990000,999000,999900]);return{type:'comp',kind:'num',html:`How many more to make <b>1 000 000</b>?<br>${BIGN(`${nf(a)} + ? = 1 000 000`)}`,ans:1000000-a,explain:`1 000 000 − ${nf(a)} = <b>${nf(1000000-a)}</b>. (Count on to the next round number.)`}};
 const ctx=[['cans','A school collected','in Term 1 and','in Term 2'],['tickets','A theatre sold','on Saturday and','on Sunday'],['visitors','A museum had','in May and','in June'],['stickers','A shop sold','in March and','in April']];
 const wpc=L=>{const[u,p,m,e]=pick(ctx);const a=L===1?R(2000,6000):R(20000,90000),b=L===1?R(500,a-500):R(5000,a-5000);const k=pick([0,1,2]);
  if(k===0)return{type:'wpc',kind:'num',html:`${p} <b>${nf(a)}</b> ${u} ${m} <b>${nf(b)}</b> ${e}. How many ${u} <b>altogether</b>?`,ans:a+b,explain:`Altogether means add: ${nf(a)} + ${nf(b)} = <b>${nf(a+b)}</b>.`};
  if(k===1)return{type:'wpc',kind:'num',html:`${p} <b>${nf(a)}</b> ${u} ${m} <b>${nf(b)}</b> ${e}. How many <b>more</b> ${u} were there in the <b>first</b> than in the <b>second</b>?`,ans:a-b,explain:`How many more means find the <b>difference</b>: ${nf(a)} − ${nf(b)} = <b>${nf(a-b)}</b>.`};
  return{type:'wpc',kind:'num',html:`A shop has <b>${nf(a+b)}</b> ${u}. It sells <b>${nf(b)}</b>. How many ${u} are <b>left</b>?`,ans:a,explain:`Left means take away: ${nf(a+b)} − ${nf(b)} = <b>${nf(a)}</b>.`}};
 const check=()=>{const a=R(2000,9000),b=R(1000,8000),s=a+b;const c=`${nf(s)} − ${nf(b)} = ${nf(a)}`;const{opts,ans}=mkOpts(c,[`${nf(s)} + ${nf(b)} = ${nf(a)}`,`${nf(a)} − ${nf(b)} = ${nf(s)}`,`${nf(b)} − ${nf(s)} = ${nf(a)}`]);
  return{type:'check',kind:'mc',html:`${nf(a)} + ${nf(b)} = ${nf(s)}. Which subtraction <b>checks</b> this answer?`,opts,ans,explain:`Addition and subtraction are opposites. Take one part away from the total to get the other part: <b>${c}</b>.`}};
 const G={add,sub,est,missing,comp,wpc,check};
 const pools={1:['add','sub','add','sub','wpc','check','missing'],2:['add','sub','est','missing','wpc','comp','check'],3:['add','sub','est','missing','wpc','comp','wpc']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,later,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 const stepper=(op,a0,b0,intro)=>{let a=a0,b=b0,k=0;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['n','NEXT COLUMN ▶'],['r','NEW NUMBERS','teal']])}</div>`);
  const upd=()=>{const v=colView(a,b,op,k);$('#gb',d).innerHTML=wrap(v.html,430);$('#rv',d).textContent=v.done?`${nf(a)} ${op} ${nf(b)} = ${nf(v.result)}`:`${nf(a)} ${op} ${nf(b)}`;$('#rl',d).innerHTML=k===0?`Start with the <b>ones</b> column on the right. Tap <b>NEXT COLUMN</b>.`:v.notes[Math.min(k,v.notes.length)-1]+(v.done?'<br>✔ Done! Check: '+(op==='+'?`${nf(v.result)} − ${nf(b)} = ${nf(a)}`:`${nf(v.result)} + ${nf(b)} = ${nf(a)}`):'')};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();if(x.dataset.a==='r'){k=0;if(op==='+'){a=rnd(2000,9999);b=rnd(1000,9999)}else{a=rnd(5000,9999);b=rnd(1000,a-500)}}else{const v=colView(a,b,op,k);if(!v.done)k++;if(colView(a,b,op,k).done){confetti(innerWidth/2,300,30);sfx.ok()}}upd()});upd();say(intro)};
 return[
 {t:'COUNTING ON TO ADD',run(){
  let a=3450,b=2685;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['n','NEW NUMBERS','teal']])}</div>`);
  const upd=()=>{const parts=[Math.floor(b/1000)*1000,Math.floor(b%1000/100)*100,Math.floor(b%100/10)*10,b%10].filter(x=>x>0);let cur=a,pts=[a];parts.forEach(p=>{cur+=p;pts.push(cur)});
   const W=380,x=i=>20+i*(W-30)/(pts.length-1);let s=`<line x1="10" y1="70" x2="${W}" y2="70" stroke="${INK}" stroke-width="4"/>`;
   pts.forEach((p,i)=>{s+=`<circle cx="${x(i)}" cy="70" r="7" fill="${i===0?'#4aa8e0':i===pts.length-1?'#f0397e':'#fbc92e'}" stroke="${INK}" stroke-width="3"/><text x="${x(i)}" y="98" font-size="11" font-weight="900" text-anchor="middle">${nf(p)}</text>`;if(i<pts.length-1)s+=`<path d="M${x(i)} 62 Q${(x(i)+x(i+1))/2} 14 ${x(i+1)} 62" fill="none" stroke="#d6246e" stroke-width="3.5"/><text x="${(x(i)+x(i+1))/2}" y="22" font-size="12" font-weight="900" text-anchor="middle" fill="#d6246e">+${nf(parts[i])}</text>`});
   $('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 ${W+20} 110" style="width:100%">${s}</svg>`,470);$('#rv',d).textContent=`${nf(a)} + ${nf(b)} = ${nf(a+b)}`;$('#rl',d).innerHTML=`Count on in <b>jumps</b>: thousands, then hundreds, then tens, then ones.<br>Start at <b>${nf(a)}</b>, jump ${parts.map(p=>nf(p)).join(', ')}.`};
  d.addEventListener('click',e=>{if(!e.target.closest('[data-a]'))return;sfx.hit();a=rnd(1000,9000)+rnd(0,9)*10;b=rnd(1000,5000)+rnd(1,9)*100+rnd(1,9)*10+rnd(1,9);upd()});upd();
  say("<b>Counting on</b> is a friendly way to add. Start with the bigger number and jump on by <b>place value</b>: thousands, hundreds, tens, then ones. Press NEW NUMBERS to see more jumps.")}},
 {t:'ADD WITH THE COLUMN METHOD',run(){stepper('+',48736,25689,"Line up the digits by <b>place value</b>. Add from the <b>ones</b> on the right. If a column makes <b>10 or more</b>, write the ones digit and <b>carry</b> 1 to the next column (the pink +1). Tap NEXT COLUMN!")}},
 {t:'ESTIMATE FIRST',run(){
  const u=10000;let a=48392,b=21705,k=0;const d=sc(`<div class="readout"><div class="rl" id="q" style="max-width:min(94vw,460px)"></div><div id="gb"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['go','','teal']])}</div>`);
  const R=n=>Math.round(n/u)*u;
  const nl=n=>{const lo=Math.floor(n/u)*u,hi=lo+u,mid=lo+u/2,near=n>=mid?hi:lo,X=v=>30+(v-lo)/u*300;
   return `<svg viewBox="0 0 360 96" style="width:100%"><line x1="24" y1="44" x2="336" y2="44" stroke="${INK}" stroke-width="4"/>`+
   [lo,hi].map(v=>`<circle cx="${X(v)}" cy="44" r="${v===near?11:7}" fill="${v===near?'#f0397e':'#fff'}" stroke="${INK}" stroke-width="3"/><text x="${X(v)}" y="78" font-size="13" font-weight="900" text-anchor="middle">${nf(v)}</text>`).join('')+
   `<line x1="${X(mid)}" y1="30" x2="${X(mid)}" y2="58" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 3"/><text x="${X(mid)}" y="22" font-size="11" font-weight="900" text-anchor="middle" fill="#666">halfway</text>`+
   `<path d="M${X(n)} 14 L${X(n)-7} 3 L${X(n)+7} 3 Z" fill="#fbc92e" stroke="${INK}" stroke-width="2.5"/><circle cx="${X(n)}" cy="44" r="6" fill="#fbc92e" stroke="${INK}" stroke-width="3"/></svg>`};
  const ap=(n)=>`<b>${nf(n)}</b> <span style="color:#d6246e;font-size:1.4em">≈</span> <b style="color:#d6246e">${nf(R(n))}</b>`;
  const upd=()=>{
   $('#q',d).innerHTML=`❓ <b>Estimate:</b> about how much is<br><span style="font-size:1.5em"><b>${nf(a)} + ${nf(b)}</b></span> ?`;
   let g='',r='',btn='',sp='';
   if(k===0){r=`An <b>estimate</b> is a quick answer that is <b>close</b>, not exact. We round each number to an easy one first.`;btn='STEP 1: ROUND THE FIRST NUMBER';sp="We want an <b>estimate</b>: a quick answer that is <b>close</b> but not exact. First we swap each number for an easy <b>round</b> number. Tap the button to start!"}
   else if(k===1){g=`<div class="rl" style="margin:.2rem 0">Is <b>${nf(a)}</b> closer to ${nf(Math.floor(a/u)*u)} or ${nf(Math.floor(a/u)*u+u)}?</div>${nl(a)}`;r=`${ap(a)}<br><span class="note">The squiggly = sign means <b>"is about"</b>. It is not exactly equal!</span>`;btn='STEP 2: ROUND THE SECOND NUMBER';sp=`Look at the number line. The yellow arrow is <b>${nf(a)}</b>. It is closer to the <b>pink dot</b>, so we round it to <b>${nf(R(a))}</b>. The squiggly <b>≈</b> means <b>"is about"</b>: ${nf(a)} is <b>about</b> ${nf(R(a))}, not exactly.`}
   else if(k===2){g=`<div class="rl" style="margin:.2rem 0">Is <b>${nf(b)}</b> closer to ${nf(Math.floor(b/u)*u)} or ${nf(Math.floor(b/u)*u+u)}?</div>${nl(b)}`;r=`${ap(a)}<br>${ap(b)}`;btn='STEP 3: ADD THE ROUND NUMBERS';sp=`Same again! The arrow is closer to the pink dot, so <b>${nf(b)} ≈ ${nf(R(b))}</b>. Now both numbers are easy to add in your head.`}
   else{r=`${nf(R(a))} + ${nf(R(b))} = <b>${nf(R(a)+R(b))}</b><br><span style="font-size:1.4em"><b>${nf(a)} + ${nf(b)} <span style="color:#d6246e">≈</span> ${nf(R(a)+R(b))}</b></span><br><span class="note">Check: the exact answer is ${nf(a+b)}. Our estimate is close!</span>`;btn='TRY NEW NUMBERS';sp=`Easy! <b>${nf(R(a))} + ${nf(R(b))} = ${nf(R(a)+R(b))}</b>, so ${nf(a)} + ${nf(b)} is <b>about ${nf(R(a)+R(b))}</b>. If your real answer is far from this, you know to check your working!`}
   $('#gb',d).innerHTML=g?wrap(g,440):'';$('#rl',d).innerHTML=r;$('[data-a=go]',d).textContent=btn;say(sp)};
  d.addEventListener('click',e=>{if(!e.target.closest('[data-a]'))return;sfx.hit();if(k<3)k++;else{k=0;a=rnd(20000,79000)+rnd(1,999);b=rnd(10000,40000)+rnd(1,999)}upd()});upd()}},
 {t:'COUNTING BACK TO SUBTRACT',run(){
  let a=7240,b=2655;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['n','NEW NUMBERS','teal']])}</div>`);
  const upd=()=>{const parts=[Math.floor(b/1000)*1000,Math.floor(b%1000/100)*100,Math.floor(b%100/10)*10,b%10].filter(x=>x>0);let cur=a,pts=[a];parts.forEach(p=>{cur-=p;pts.push(cur)});
   const W=380,x=i=>W-10-i*(W-30)/(pts.length-1);let s=`<line x1="10" y1="70" x2="${W}" y2="70" stroke="${INK}" stroke-width="4"/>`;
   pts.forEach((p,i)=>{s+=`<circle cx="${x(i)}" cy="70" r="7" fill="${i===0?'#4aa8e0':i===pts.length-1?'#f0397e':'#fbc92e'}" stroke="${INK}" stroke-width="3"/><text x="${x(i)}" y="98" font-size="11" font-weight="900" text-anchor="middle">${nf(p)}</text>`;if(i<pts.length-1)s+=`<path d="M${x(i)} 62 Q${(x(i)+x(i+1))/2} 14 ${x(i+1)} 62" fill="none" stroke="#d6246e" stroke-width="3.5"/><text x="${(x(i)+x(i+1))/2}" y="22" font-size="12" font-weight="900" text-anchor="middle" fill="#d6246e">−${nf(parts[i])}</text>`});
   $('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 ${W+20} 110" style="width:100%">${s}</svg>`,470);$('#rv',d).textContent=`${nf(a)} − ${nf(b)} = ${nf(a-b)}`;$('#rl',d).innerHTML=`<b>Count backwards</b> in jumps from <b>${nf(a)}</b>.<br>Jump back ${parts.map(p=>nf(p)).join(', ')} and land on <b>${nf(a-b)}</b>.`};
  d.addEventListener('click',e=>{if(!e.target.closest('[data-a]'))return;sfx.hit();a=rnd(5000,9000)+rnd(0,9)*10;b=rnd(1000,a-2500)+rnd(1,9)*10+rnd(1,9);if(b>=a)b=a-1234;upd()});upd();
  say("To <b>subtract</b>, count <b>backwards</b> from the bigger number in jumps of thousands, hundreds, tens and ones. You land on the answer. Subtraction is the <b>opposite</b> of addition!")}},
 {t:'SUBTRACT WITH RENAMING',run(){stepper('-',72406,38759,"When the top digit is <b>smaller</b> than the bottom digit, you must <b>rename</b> (borrow): take <b>1</b> from the next column to the left (the pink −1) and add <b>10</b> to this column. Tap NEXT COLUMN to see it happen!")}},
 {t:'HOW MANY MORE? (COMPARING)',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">Term 1: <b id="na"></b> ${sl('sa',10,90,62,1)}<br>Term 2: <b id="nb"></b> ${sl('sb',10,90,41,1)}<span class="note">(thousands of cans)</span></div></div>`);
  const upd=()=>{const a=+$('#sa',d).value*1000,b=+$('#sb',d).value*1000,mx=Math.max(a,b),bw=v=>v/100000*300;$('#na',d).textContent=nf(a);$('#nb',d).textContent=nf(b);
   $('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 360 120" style="width:100%"><rect x="10" y="12" width="${bw(a)}" height="34" rx="6" fill="#fbc92e" stroke="${INK}" stroke-width="3.5"/><text x="${bw(a)+16}" y="35" font-size="13" font-weight="900">Term 1</text><rect x="10" y="62" width="${bw(b)}" height="34" rx="6" fill="#7ad0f5" stroke="${INK}" stroke-width="3.5"/><text x="${bw(b)+16}" y="85" font-size="13" font-weight="900">Term 2</text><rect x="${10+bw(Math.min(a,b))}" y="${a>b?12:62}" width="${bw(Math.abs(a-b))}" height="34" rx="6" fill="#f0397e" stroke="${INK}" stroke-width="3.5"/><text x="${10+bw(Math.min(a,b))+bw(Math.abs(a-b))/2}" y="${a>b?34:84}" font-size="12" font-weight="900" text-anchor="middle" fill="#fff">?</text></svg>`,420);
   $('#rv',d).textContent=`${nf(Math.abs(a-b))} more`;$('#rl',d).innerHTML=`<b>How many more?</b> Find the <b>difference</b>: subtract.<br>${nf(mx)} − ${nf(Math.min(a,b))} = <b>${nf(Math.abs(a-b))}</b><br><span class="note">Total altogether: ${nf(a+b)}</span>`};
  d.oninput=()=>{sfx.click();upd()};upd();
  say("A <b>bar model</b> helps with comparing. The pink part is the <b>difference</b>: how many <b>more</b> one bar is than the other. To find it, <b>subtract</b>. To find the total, <b>add</b> the bars together.")}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen2.check();const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Addition and subtraction are <b>opposites</b>.",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You can check your answers!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. To check an addition, take one part away from the total.",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE TOURNAMENT CROWD',story:'On Saturday <b>48 365</b> fans watched the dojo tournament. On Sunday <b>37 948</b> fans watched. How many fans watched <b>altogether</b>?',plain:'On Saturday 48 365 fans watched the dojo tournament. On Sunday 37 948 fans watched. How many fans watched altogether?',ans:86313,unit:'fans',wrong:'Altogether means add. Carry when a column reaches 10 or more.',
  hint:'Add the two numbers with the <b>column method</b>. Start with the ones column.',sol:['Altogether means <b>add</b>: 48 365 + 37 948.','Ones: 5 + 8 = 13 (write 3, carry 1). Tens: 6 + 4 + 1 = 11 (write 1, carry 1). Hundreds: 3 + 9 + 1 = 13 (write 3, carry 1). Thousands: 8 + 7 + 1 = 16 (write 6, carry 1). Ten thousands: 4 + 3 + 1 = 8.','48 365 + 37 948 = <b>86 313 fans</b>.']},
 {t:'THE RICE DELIVERY',story:'A warehouse had <b>720 500</b> kg of rice. It sent <b>284 750</b> kg to shops. How many kg of rice are <b>left</b>?',plain:'A warehouse had 720 500 kg of rice. It sent 284 750 kg to shops. How many kg of rice are left?',ans:435750,unit:'kg',wrong:'Left means take away: subtract and rename when you need to.',
  hint:'<b>Subtract</b>: 720 500 − 284 750. Rename when the top digit is smaller.',sol:['Left means <b>subtract</b>: 720 500 − 284 750.','Rename where needed, working from the ones column.','720 500 − 284 750 = <b>435 750 kg</b>. (Check: 435 750 + 284 750 = 720 500 ✔)']},
 {t:'HOW MANY MORE?',story:'<b>63 400</b> people visited the castle in July. <b>47 850</b> people visited in August. How many <b>more</b> people visited in July than in August?',plain:'63 400 people visited the castle in July. 47 850 people visited in August. How many more people visited in July than in August?',ans:15550,unit:'people',wrong:'How many more means find the difference: subtract the smaller from the larger.',
  hint:'Find the <b>difference</b>: bigger number − smaller number.',sol:['How many <b>more</b> = the difference.','63 400 − 47 850.','63 400 − 47 850 = <b>15 550 people</b> more.']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 const stp=(op,a,b,intro,q)=>(done)=>{let k=0;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm" data-n="1">NEXT COLUMN ▶</button></div>`;
  const u=()=>{const v=colView(a,b,op,k);$('#gb').innerHTML=wrap(v.html,380);$('#rl').innerHTML=k?v.notes[Math.min(k,v.notes.length)-1]+(v.done?`<br>= <b>${nf(v.result)}</b> ✔`:''):'Tap NEXT COLUMN to start on the ones.'};
  B().onclick=e=>{if(!e.target.closest('[data-n]'))return;sfx.hit();if(!colView(a,b,op,k).done)k++;u()};u();say(intro);check(chk(...q),done)};
 return[
 {t:'COUNT ON IN JUMPS',kj:'足',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:1.8rem">3 450 + 2 600</div><div class="rl" id="rl">Tap the jumps.</div><div class="ctl"><button class="btn sm" data-j="1">+2 000</button><button class="btn sm teal" data-j="2">+600</button></div>`;
  const S=['3 450 + 2 000 = <b>5 450</b>','5 450 + 600 = <b>6 050</b> ✔'];B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.j-1]};
  say("Break the number you add into <b>thousands, hundreds, tens and ones</b> and jump on one at a time. It is easy to do in your head!");
  check(chk('4 000 + 3 500 =',['7 500','7 000','43 500'],0,'4 000 + 3 000 = 7 000, then + 500.'),done)}},
 {t:'ADD WITH CARRYING',kj:'加',run:stp('+',3468,2574,"Add each column from the right. When a column is <b>10 or more</b>, <b>carry</b> the tens digit to the next column (pink +1).",['6 + 7 in the ones column makes…',['13, so carry 1','67','7'],0,'6 + 7 = 13: write 3 and carry 1.'])},
 {t:'ESTIMATE TO CHECK',kj:'推',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:1.8rem">38 400 + 21 700</div><div class="rl" id="rl">Tap to round.</div><div class="ctl"><button class="btn sm" data-j="1">ROUND</button><button class="btn sm teal" data-j="2">ADD</button></div>`;
  const S=['38 400 ≈ <b>40 000</b> and 21 700 ≈ <b>20 000</b>','40 000 + 20 000 = <b>60 000</b>. The exact answer should be close to 60 000.'];B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.j-1]};
  say("<b>Round</b> both numbers to something easy, then add or subtract. If your exact answer is far from the estimate, check your working!");
  check(chk('Estimate 49 800 + 30 100 to the nearest 10 000.',['80 000','70 000','90 000'],0,'50 000 + 30 000 = 80 000.'),done)}},
 {t:'COUNT BACK TO SUBTRACT',kj:'引',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:1.8rem">7 250 − 2 600</div><div class="rl" id="rl">Tap the jumps.</div><div class="ctl"><button class="btn sm" data-j="1">−2 000</button><button class="btn sm teal" data-j="2">−600</button></div>`;
  const S=['7 250 − 2 000 = <b>5 250</b>','5 250 − 600 = <b>4 650</b> ✔'];B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.j-1]};
  say("<b>Count back</b> from the bigger number: take away the thousands, then the hundreds, tens and ones.");
  check(chk('5 000 − 1 200 =',['3 800','4 200','3 200'],0,'5 000 − 1 000 = 4 000, then − 200 = 3 800.'),done)}},
 {t:'RENAME TO SUBTRACT',kj:'減',run:stp('-',5204,2867,"If the top digit is <b>smaller</b> than the bottom digit, <b>rename</b>: borrow 1 from the next column and add <b>10</b> to this one (pink −1).",['In the ones column of 5 204 − 2 867, you need to…',['rename (borrow), because 4 is less than 7','subtract 7 from 4','add 7 to 4'],0,'4 is smaller than 7, so rename.'])},
 {t:'WHICH OPERATION?',kj:'選',run(done){
  const W=[['altogether','add ➕'],['in total','add ➕'],['how many more','subtract ➖ (difference)'],['left / remain','subtract ➖'],['difference','subtract ➖'],['how many fewer','subtract ➖']];
  B().innerHTML=`<div class="ctl">${W.map((w,i)=>`<button class="btn sm ${i%2?'teal':''}" data-i="${i}">${w[0]}</button>`).join('')}</div><div class="rl" id="rl">Tap a key word!</div>`;
  B().onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;sfx.hit();const w=W[+b.dataset.i];$('#rl').innerHTML=`"${w[0]}" → <b>${w[1]}</b>`};
  say("Key words tell you what to do: <b>altogether / in total</b> means add. <b>How many more / left / difference</b> means subtract. Tap each one!");
  check(chk('"How many more?" means you…',['subtract to find the difference','add the numbers','multiply'],0,'Difference = subtract.'),done)}}
]};

CHAP[2]={learn,problems,gen:Gen2,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Add & subtract to 4 digits'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Bigger numbers & estimating'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Within 1 000 000 & word problems'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{add:1,sub:4,est:2,missing:3,comp:0,wpc:5,check:3},
 lbl:{add:'ADDITION',sub:'SUBTRACTION',est:'ESTIMATE',missing:'MISSING NUMBER',comp:'MAKE 1 000 000',wpc:'WORD PROBLEMS',check:'CHECK YOUR ANSWER'}};
window.Gen2=Gen2;
})();
