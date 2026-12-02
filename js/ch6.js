'use strict';
/* ============ CHAPTER 6: FRACTIONS ============ */
(()=>{
const INK='#17111f';
const sl=(id,min,max,v,st=1)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}">`;
const wrap=(h,w)=>`<div class="angbox" style="width:min(94vw,${w||420}px);background:#fff7e6;padding:10px">${h}</div>`;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const T=(n,d)=>`${n}/${d}`;
const mixT=(n,d)=>{const w=Math.floor(n/d),r=n%d;return r?(w?`${w} ${r}/${d}`:`${r}/${d}`):String(w)};
/* strip: shows total amount n/d across ceil(n/d) bars */
function strips(n,d,col,o={}){const bars=Math.max(1,Math.ceil(n/d)),W=360,bw=W-20,h=34;let s='',k=n;
 for(let b=0;b<bars;b++){const y=6+b*(h+10);for(let i=0;i<d;i++){const on=k>0;if(on)k--;s+=`<rect x="${10+i*bw/d}" y="${y}" width="${bw/d}" height="${h}" fill="${on?(col||'#f0397e'):'#fff'}" stroke="${INK}" stroke-width="3"/>`}}
 return `<svg viewBox="0 0 ${W} ${6+bars*(h+10)}" style="width:100%;height:auto;max-height:${o.mh||200}px">${s}</svg>`}
/* aligned strip for comparing two fractions */
function twoStrips(a,b,c,d){const W=360,bw=W-20,h=34;let s='';
 [[a,b,'#f0397e'],[c,d,'#2a9d8f']].forEach(([n,m,col],r)=>{const y=6+r*(h+12);for(let i=0;i<m;i++)s+=`<rect x="${10+i*bw/m}" y="${y}" width="${bw/m}" height="${h}" fill="${i<n?col:'#fff'}" stroke="${INK}" stroke-width="3"/>`;});
 return `<svg viewBox="0 0 ${W} ${2*(h+12)+4}" style="width:100%;height:auto">${s}</svg>`}
function pie(n,d){const r=60,cx=70,cy=70;let s='';for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2,x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);s+=`<path d="M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${1/d>.5?1:0} 1 ${x1} ${y1}Z" fill="${i<n?'#fbc92e':'#fff'}" stroke="${INK}" stroke-width="3"/>`}
 return `<svg viewBox="0 0 140 140" style="width:130px">${s}</svg>`}

const Gen6=(()=>{
 const R=rnd;
 const name=L=>{const d=pick(L===1?[3,4,5,6,8]:[6,8,10,12]),n=R(1,d-1);return{type:'name',kind:'mc',html:`${strips(n,d)}<br>What fraction is <b>shaded</b>?`,...mkOpts(T(n,d),[T(d-n,d),T(n,d+1),T(d,n)].filter(x=>x!==T(n,d))),explain:`${n} of the ${d} equal parts are shaded: <b>${T(n,d)}</b>.`}};
 const equiv=L=>{const d=pick([2,3,4,5,6]),n=R(1,d-1),m=R(2,L===1?4:9),g=gcd(n,d);if(g>1)return equiv(L);const miss=Math.random()<.5;
  if(miss)return{type:'equiv',kind:'num',html:`${fr(n,d)} = ${fr('?',d*m)}`,ans:n*m,explain:`${d} × ${m} = ${d*m}, so multiply the top by ${m} too: ${n} × ${m} = <b>${n*m}</b>.`};
  return{type:'equiv',kind:'num',html:`${fr(n*m,d*m)} = ${fr('?',d)}`,ans:n,explain:`Divide the bottom and top by ${m}: ${n*m} ÷ ${m} = <b>${n}</b>.`}};
 const simp=L=>{const d=pick([2,3,4,5,6,7]),n=R(1,d-1);if(gcd(n,d)>1)return simp(L);const m=R(2,6);return{type:'simp',kind:'mc',html:`Simplify ${fr(n*m,d*m)}`,...mkOpts(T(n,d),[T(n,d*m),T(n*m,d),T(n+1,d)]),explain:`Divide top and bottom by ${m}: ${T(n*m,d*m)} = <b>${T(n,d)}</b>.`}};
 const cmp=L=>{let a,b,c,d;do{b=pick([2,3,4,5,6,8,10]);d=pick(L===1?[b]:[2,3,4,5,6,8,10]);a=R(1,b-1);c=R(1,d-1)}while(a*d===b*c);const big=a*d>b*c;
  return{type:'cmp',kind:'mc',html:`${twoStrips(a,b,c,d)}<br>Which fraction is <b>bigger</b>?`,...mkOpts(big?T(a,b):T(c,d),[big?T(c,d):T(a,b)]),explain:`Make the denominators the same: ${a}/${b} = ${a*d}/${b*d} and ${c}/${d} = ${c*b}/${d*b}. The bigger top wins: <b>${big?T(a,b):T(c,d)}</b>.`}};
 const imp=L=>{const d=R(2,L===1?5:9),w=R(1,L===1?3:5),r=R(1,d-1),n=w*d+r;
  if(Math.random()<.5)return{type:'imp',kind:'mc',html:`Write ${fr(n,d)} as a <b>mixed number</b>.`,...mkOpts(mixT(n,d),[`${w+1} ${r}/${d}`,`${w} ${d-r}/${d}`,`${r} ${w}/${d}`]),explain:`${n} ÷ ${d} = ${w} remainder ${r}, so <b>${mixT(n,d)}</b>.`};
  return{type:'imp',kind:'num',html:`Write <b>${w} ${r}/${d}</b> as an improper fraction. What is the <b>top number</b> (numerator)?`,ans:n,explain:`${w} × ${d} + ${r} = <b>${n}</b>, so ${w} ${r}/${d} = ${T(n,d)}.`}};
 const add=L=>{const d=R(4,L===1?10:12),a=R(1,d-2),b=R(1,d-a-(L===1?0:-1));const n=a+b;
  if(L===3){const d2=pick([2,3,4,5,6]),k=pick([2,3]),a2=R(1,d2-1),b2=R(1,d2*k-1),N=a2*k+b2;return{type:'add',kind:'mc',html:`${fr(a2,d2)} + ${fr(b2,d2*k)} = ?`,...mkOpts(mixT(N,d2*k),[mixT(a2+b2,d2*k+d2),mixT(N+1,d2*k),mixT(N-1,d2*k)]),explain:`Same denominator: ${a2}/${d2} = ${a2*k}/${d2*k}. Then ${a2*k} + ${b2} = ${N}, so <b>${mixT(N,d2*k)}</b>.`}}
  return{type:'add',kind:'mc',html:`${fr(a,d)} + ${fr(b,d)} = ?`,...mkOpts(mixT(n,d),[mixT(n,d*2),mixT(n+1,d),mixT(n-1,d)].filter(x=>x!==mixT(n,d))),explain:`Same denominator, so add the tops only: ${a} + ${b} = ${n}. Answer <b>${mixT(n,d)}</b>.`}};
 const sub=L=>{const d=R(4,12),a=R(3,d-1),b=R(1,a-1);const n=a-b;return{type:'sub',kind:'mc',html:`${fr(a,d)} − ${fr(b,d)} = ?`,...mkOpts(T(n,d),[T(n,0+d*0+d+1),T(a+b,d),T(n+1,d)].filter(x=>x!==T(n,d))),explain:`Same denominator: subtract the tops: ${a} − ${b} = ${n}. Answer <b>${T(n,d)}</b>.`}};
 const mulw=L=>{const d=pick([2,3,4,5,6,8]),n=R(1,d-1),w=d*R(2,L===1?6:9);
  if(L<3)return{type:'mulw',kind:'num',html:`${fr(n,d)} of <b>${w}</b> = ?`,ans:w/d*n,explain:`Divide by ${d}: ${w} ÷ ${d} = ${w/d}. Multiply by ${n}: ${w/d} × ${n} = <b>${w/d*n}</b>.`};
  const x=R(2,9);return{type:'mulw',kind:'mc',html:`${x} × ${fr(n,d)} = ?`,...mkOpts(mixT(x*n,d),[mixT(x*n,d*x),mixT(x+n,d),mixT(x*n+1,d)]),explain:`${x} × ${n} = ${x*n}, over ${d}: ${T(x*n,d)} = <b>${mixT(x*n,d)}</b>.`}};
 const wp=L=>{const d=pick([3,4,5,6,8]),n=R(1,d-1),w=d*R(3,9);return{type:'wp',kind:'num',html:`A class has <b>${w}</b> students. ${fr(n,d)} of them walk to school. How many <b>walk</b>?`,ans:w/d*n,explain:`${w} ÷ ${d} = ${w/d}; × ${n} = <b>${w/d*n}</b> students.`}};
 const G={name,equiv,simp,cmp,imp,add,sub,mulw,wp};
 const pools={1:['name','equiv','cmp','imp','add','sub'],2:['equiv','simp','cmp','imp','add','sub','mulw','wp'],3:['simp','cmp','imp','add','add','sub','mulw','wp']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,ty=pick(pools[L].filter(t=>t!==last)),q=G[ty](L);q.level=L;return q}}})();

const learn=(H)=>{const{say,ctl,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 return[
 {t:'WHAT IS A FRACTION?',run(){
  let n=3,d=4;const dd=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2.2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">parts in the whole (bottom): <b id="nd"></b>${sl('sd',2,12,4)}<br>parts shaded (top): <b id="nn"></b>${sl('sn',1,12,3)}</div></div>`);
  const upd=()=>{if(n>d)n=d;$('#nd',dd).textContent=d;$('#nn',dd).textContent=n;$('#sn',dd).value=n;$('#gb',dd).innerHTML=wrap(`<div style="display:flex;align-items:center;justify-content:center;gap:12px">${strips(n,d)}${pie(n,d)}</div>`,460);$('#rv',dd).innerHTML=fr(n,d);$('#rl',dd).innerHTML=`The <b>denominator (${d})</b> says how many equal parts the whole is split into. The <b>numerator (${n})</b> says how many parts we have.`};
  dd.oninput=()=>{d=+$('#sd',dd).value;n=+$('#sn',dd).value;sfx.click();upd()};upd();
  say("A <b>fraction</b> shows equal parts of a whole. The <b>bottom</b> number counts all the equal parts; the <b>top</b> number counts the parts we are talking about.")}},
 {t:'IMPROPER & MIXED',run(){
  let n=11,d=4;const dd=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">denominator: <b id="nd"></b>${sl('sd',2,8,4)}<br>numerator: <b id="nn"></b>${sl('sn',1,30,11)}</div></div>`);
  const upd=()=>{$('#nd',dd).textContent=d;$('#nn',dd).textContent=n;const w=Math.floor(n/d),r=n%d;$('#gb',dd).innerHTML=wrap(strips(n,d,'#f58a2a'),420);$('#rv',dd).textContent=`${n}/${d} = ${mixT(n,d)}`;$('#rl',dd).innerHTML=n<d?`A <b>proper fraction</b>: the top is smaller than the bottom.`:`${n} ÷ ${d} = ${w} remainder ${r}.<br>That is <b>${w} whole${w>1?'s':''}</b>${r?` and <b>${r}/${d}</b>`:''} → a <b>mixed number</b>${r?'':' (a whole number!)'}.`};
  dd.oninput=()=>{d=+$('#sd',dd).value;n=+$('#sn',dd).value;sfx.click();upd()};upd();
  say("An <b>improper fraction</b> has a top number bigger than the bottom, so it is more than one whole. Split it into whole bars and a leftover: that is a <b>mixed number</b>. Slide to see it!")}},
 {t:'EQUIVALENT FRACTIONS',run(){
  let m=2;const n=2,d=3;const dd=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">multiply top & bottom by: <b id="nn"></b>${sl('sa',1,6,2)}</div></div>`);
  const upd=()=>{$('#nn',dd).textContent=m;$('#gb',dd).innerHTML=wrap(twoStrips(n,d,n*m,d*m),420);$('#rv',dd).textContent=`${n}/${d} = ${n*m}/${d*m}`;$('#rl',dd).innerHTML=`Multiply the top and bottom by the <b>same number</b> (${m}) → the same amount, cut into smaller pieces.<br><span class="note">The shaded part is the same length in both bars!</span>`};
  dd.oninput=()=>{m=+$('#sa',dd).value;sfx.click();upd()};upd();
  say("<b>Equivalent fractions</b> are the same amount with different names. Multiply (or divide) the top and bottom by the <b>same number</b>. The shaded lengths match!")}},
 {t:'COMPARING FRACTIONS',run(){
  const P=[[2,3,3,4],[3,5,1,2],[5,6,3,4],[1,4,2,8],[4,5,7,10]];let i=0;const dd=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl(P.map((p,j)=>[j,`${p[0]}/${p[1]} vs ${p[2]}/${p[3]}`,['','teal','cream','pink','teal'][j]]))}</div>`);
  const upd=()=>{const[a,b,c,d]=P[i];const L=b*d/gcd(b,d);$('#gb',dd).innerHTML=wrap(twoStrips(a,b,c,d),420);const x=a*L/b,y=c*L/d;$('#rl',dd).innerHTML=`Same denominator (${L}): ${a}/${b} = <b>${x}/${L}</b> and ${c}/${d} = <b>${y}/${L}</b>.<br>${x>y?`${a}/${b} is <b>bigger</b>`:x<y?`${c}/${d} is <b>bigger</b>`:'They are <b>equal</b>'}.`};
  dd.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();i=+x.dataset.a;upd()});upd();
  say("To <b>compare</b> fractions, turn them into <b>equivalent fractions with the same denominator</b>. Then the bigger numerator is the bigger fraction. The bars show it too!")}},
 {t:'ADDING FRACTIONS',run(){
  let a=2,b=3,d=8;const dd=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">denominator: <b id="nd"></b>${sl('sd',3,12,8)}<br>first top: <b id="na"></b>${sl('sa',1,11,2)}<br>second top: <b id="nb"></b>${sl('sb',1,11,3)}</div></div>`);
  const upd=()=>{if(a>=d)a=d-1;if(b>=d)b=d-1;$('#nd',dd).textContent=d;$('#na',dd).textContent=a;$('#nb',dd).textContent=b;const N=a+b;$('#gb',dd).innerHTML=wrap(`<div style="font-weight:900;text-align:center">${a}/${d} + ${b}/${d}</div>${twoStrips(a,d,b,d)}<div style="font-weight:900;text-align:center">= ${N}/${d}</div>${strips(N,d,'#f58a2a',{mh:140})}`,420);$('#rv',dd).textContent=`${a}/${d} + ${b}/${d} = ${mixT(N,d)}`;$('#rl',dd).innerHTML=`Same denominator: <b>add the tops</b>, keep the bottom: ${a} + ${b} = ${N}.${N>d?`<br>${N}/${d} is more than 1, so it is the mixed number <b>${mixT(N,d)}</b>.`:''}`};
  dd.oninput=()=>{d=+$('#sd',dd).value;a=+$('#sa',dd).value;b=+$('#sb',dd).value;sfx.click();upd()};upd();
  say("Adding fractions with the <b>same denominator</b>: add the numerators, keep the denominator. The pieces are the same size, so you just count them!")}},
 {t:'SUBTRACTING FRACTIONS',run(){
  let a=7,b=3,d=8;const dd=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:2rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">denominator: <b id="nd"></b>${sl('sd',3,12,8)}<br>start: <b id="na"></b>${sl('sa',2,11,7)}<br>take away: <b id="nb"></b>${sl('sb',1,10,3)}</div></div>`);
  const upd=()=>{if(a>=d)a=d-1;if(b>=a)b=a-1;if(b<1)b=1;$('#nd',dd).textContent=d;$('#na',dd).textContent=a;$('#nb',dd).textContent=b;const N=a-b;$('#gb',dd).innerHTML=wrap(`<svg viewBox="0 0 360 50" style="width:100%">${Array.from({length:d},(_,i)=>`<rect x="${10+i*340/d}" y="8" width="${340/d}" height="34" fill="${i<N?'#f0397e':i<a?'#fff':'#fff'}" stroke="${INK}" stroke-width="3"/>${i>=N&&i<a?`<line x1="${10+i*340/d+4}" y1="12" x2="${10+(i+1)*340/d-4}" y2="38" stroke="#d6246e" stroke-width="4"/><line x1="${10+i*340/d+4}" y1="38" x2="${10+(i+1)*340/d-4}" y2="12" stroke="#d6246e" stroke-width="4"/>`:''}`).join('')}</svg>`,420);$('#rv',dd).textContent=`${a}/${d} − ${b}/${d} = ${N}/${d}`;$('#rl',dd).innerHTML=`Same denominator: <b>subtract the tops</b>: ${a} − ${b} = ${N}. Crossed-out parts are taken away.`};
  dd.oninput=()=>{d=+$('#sd',dd).value;a=+$('#sa',dd).value;b=+$('#sb',dd).value;sfx.click();upd()};upd();
  say("Subtracting fractions with the <b>same denominator</b>: subtract the numerators and keep the denominator. The crossed-out pieces are the ones you take away!")}},
 {t:'FRACTION × WHOLE NUMBER',run(){
  let w=12,d=4,n=3;const dd=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv" style="font-size:1.9rem"></div><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">denominator: <b id="nd"></b>${sl('sd',2,6,4)}<br>numerator: <b id="nn"></b>${sl('sn',1,5,3)}<br>groups of whole: <b id="nw"></b>${sl('sw',2,9,3)}</div></div>`);
  let g=3;const upd=()=>{if(n>=d)n=d-1;const W=d*g;$('#nd',dd).textContent=d;$('#nn',dd).textContent=n;$('#nw',dd).textContent=g;$('#gb',dd).innerHTML=wrap(`<div style="display:flex;flex-wrap:wrap;gap:3px;justify-content:center">${Array.from({length:W},(_,i)=>`<span style="width:16px;height:16px;border-radius:50%;border:2px solid ${INK};background:${(i%d)<n?'#f0397e':'#fff'}"></span>`).join('')}</div>`,420);$('#rv',dd).innerHTML=`${n}/${d} of ${W} = ${W/d*n}`;$('#rl',dd).innerHTML=`<b>Divide</b> ${W} by ${d} → ${g} in each part. <b>Multiply</b> by ${n} → ${g} × ${n} = <b>${g*n}</b>.`};
  dd.oninput=()=>{d=+$('#sd',dd).value;n=+$('#sn',dd).value;g=+$('#sw',dd).value;sfx.click();upd()};upd();
  say("To find a <b>fraction of a number</b>: <b>divide</b> by the denominator, then <b>multiply</b> by the numerator. Pink dots show the part we keep!")}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen6.cmp(1);const dd=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Look at the bars.",'think');lock(true);
  mcUI(q,$('#ans',dd),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 Fraction ninja!",'wow');$('#fb',dd).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Which shaded part is longer?",'dizzy')}},false)}}
]};

const problems=[
 {t:'THE PIZZA PARTY',story:'A dojo has <b>48</b> students. <b>3/8</b> of them wear a <b>red belt</b>. How many students wear a red belt?',plain:'A dojo has 48 students. 3/8 of them wear a red belt. How many wear a red belt?',ans:18,unit:'students',wrong:'Divide 48 by 8 first, then multiply by 3.',hint:'48 ÷ 8 = 6 in each eighth. Then 6 × 3.',sol:['48 ÷ 8 = 6.','6 × 3 = <b>18 students</b>.']},
 {t:'THE RICE BOWLS',story:'Kai ate <b>3/10</b> of a rice cake. Mei ate <b>4/10</b>. What fraction did they eat <b>altogether</b>? Give the <b>numerator</b> over 10.',plain:'Kai ate 3/10 of a rice cake. Mei ate 4/10. What fraction altogether? Give the numerator over 10.',ans:7,unit:'tenths',wrong:'Same denominator: add the tops, 3 + 4.',hint:'3/10 + 4/10 = ?/10.',sol:['Same denominator: add the numerators.','3 + 4 = 7.','Together they ate <b>7/10</b> (answer: 7).']},
 {t:'THE SCROLL LENGTHS',story:'A scroll is <b>9/12</b> m long. A piece <b>4/12</b> m long is cut off. How many <b>twelfths</b> of a metre are <b>left</b>?',plain:'A scroll is 9/12 m long. A piece 4/12 m long is cut off. How many twelfths of a metre are left?',ans:5,unit:'twelfths',wrong:'Subtract the tops: 9 − 4.',hint:'9/12 − 4/12 = ?/12.',sol:['Same denominator: subtract the tops.','9 − 4 = 5.','<b>5/12</b> m is left (answer: 5).']}];

const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 const tap=(btns,msgs,intro,q)=>(done)=>{B().innerHTML=`<div class="rl" id="rl">Tap one!</div><div class="ctl">${btns.map((b,i)=>`<button class="btn sm ${['','teal','cream'][i%3]}" data-j="${i}">${b}</button>`).join('')}</div>`;B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=msgs[+b.dataset.j]};say(intro);check(chk(...q),done)};
 return[
 {t:'TOP & BOTTOM',kj:'分',run:tap(['NUMERATOR','DENOMINATOR'],['The <b>numerator</b> is the <b>top</b> number: how many parts we have.','The <b>denominator</b> is the <b>bottom</b> number: how many equal parts in the whole.'],"Remember: <b>D</b>enominator = <b>D</b>own below. The top is the numerator.",['In 3/5, the denominator is…',['5','3','8'],0,'The bottom number.'])},
 {t:'IMPROPER & MIXED',kj:'帯',run:tap(['TO MIXED','TO IMPROPER'],['<b>11/4</b>: 11 ÷ 4 = 2 remainder 3 → <b>2 3/4</b>.','<b>2 3/4</b>: 2 × 4 + 3 = 11 → <b>11/4</b>.'],"<b>Divide</b> to make a mixed number; <b>multiply and add</b> to go back to an improper fraction.",['7/3 as a mixed number is…',['2 1/3','1 2/3','3 1/2'],0,'7 ÷ 3 = 2 remainder 1.'])},
 {t:'EQUIVALENT',kj:'同',run:tap(['× 2','× 3'],['1/2 = <b>2/4</b> (×2 top and bottom).','1/2 = <b>3/6</b> (×3 top and bottom).'],"Multiply (or divide) the top and bottom by the <b>same</b> number to get equivalent fractions.",['2/3 = ?/12',['8','6','4'],0,'3 × 4 = 12, so 2 × 4 = 8.'])},
 {t:'COMPARE',kj:'比',run:tap(['SAME BOTTOM','DIFFERENT BOTTOM'],['Same denominator: the bigger <b>top</b> is the bigger fraction (5/8 > 3/8).','Make the denominators the same first: 1/2 = 4/8, so 1/2 > 3/8.'],"Compare by getting the <b>same denominator</b>, then look at the tops.",['Which is bigger: 3/4 or 5/8?',['3/4','5/8','They are equal'],0,'3/4 = 6/8, which is more than 5/8.'])},
 {t:'ADD & SUBTRACT',kj:'足引',run:tap(['ADD','SUBTRACT'],['3/8 + 2/8 = <b>5/8</b>. Add the tops, keep the bottom.','5/8 − 2/8 = <b>3/8</b>. Subtract the tops, keep the bottom.'],"With the <b>same denominator</b>, only the tops change. The bottom stays!",['2/7 + 3/7 =',['5/7','5/14','6/7'],0,'Add tops 2 + 3, keep 7.'])},
 {t:'OVER ONE WHOLE',kj:'超',run:tap(['5/4','7/5'],['5/4 = 1 whole and 1/4 → <b>1 1/4</b>.','7/5 = 1 whole and 2/5 → <b>1 2/5</b>.'],"If the answer has a top bigger than the bottom, change it to a <b>mixed number</b>.",['5/6 + 3/6 = 8/6 = ?',['1 2/6','1 3/6','8 6'],0,'8 ÷ 6 = 1 remainder 2.'])},
 {t:'FRACTION OF A NUMBER',kj:'数',run:tap(['3/4 OF 20'],['20 ÷ 4 = 5. Then 5 × 3 = <b>15</b>.'],"<b>Divide</b> by the bottom, <b>multiply</b> by the top.",['2/5 of 30 =',['12','6','15'],0,'30 ÷ 5 = 6; 6 × 2 = 12.'])}
]};

CHAP[6]={learn,problems,gen:Gen6,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Naming, comparing & simple adding'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Equivalent, mixed & fraction of number'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Adding, subtracting & × whole numbers'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{name:0,equiv:2,simp:2,cmp:3,imp:1,add:4,sub:4,mulw:6,wp:6},
 lbl:{name:'NAMING FRACTIONS',equiv:'EQUIVALENT FRACTIONS',simp:'SIMPLIFYING',cmp:'COMPARING',imp:'MIXED & IMPROPER',add:'ADDING FRACTIONS',sub:'SUBTRACTING FRACTIONS',mulw:'FRACTION × WHOLE',wp:'FRACTION WORD PROBLEMS'}};
window.Gen6=Gen6;
})();
