'use strict';
/* ============ CHAPTER 11: MEASUREMENTS ============ */
(()=>{
const BIG='<span class="bignum" style="font-size:2.4rem;-webkit-text-stroke-width:5px">';
const U={
 mm:{b:'cm',s:'mm',f:10,bn:'centimetres',sn:'millimetres',fam:'length'},
 cm:{b:'m',s:'cm',f:100,bn:'metres',sn:'centimetres',fam:'length'},
 km:{b:'km',s:'m',f:1000,bn:'kilometres',sn:'metres',fam:'length'},
 kg:{b:'kg',s:'g',f:1000,bn:'kilograms',sn:'grams',fam:'mass'},
 l:{b:'L',s:'mL',f:1000,bn:'litres',sn:'millilitres',fam:'volume'}};
const r6=x=>Math.round(x*1e6)/1e6;
const fmt=x=>String(r6(x));

/* number-line ruler: big units on top, small units below */
function ruler(v,max,u){const x0=20,w=400,sc=w/max;let t='';const minor=u.f===10?.1:.25;
  for(let i=0;i<=max/minor+1e-9;i++){const x=x0+i*minor*sc,major=Math.abs(i*minor-Math.round(i*minor))<1e-9;t+=`<line x1="${x}" y1="${major?24:34}" x2="${x}" y2="46" stroke="#17111f" stroke-width="${major?3:1.5}"/>`;
    if(major){const k=Math.round(i*minor);t+=`<text x="${x}" y="18" font-size="13" font-weight="900" text-anchor="middle" fill="#17111f">${k}</text><text x="${x}" y="66" font-size="11" font-weight="800" text-anchor="middle" fill="#b81f5c">${k*u.f}</text>`}}
  return `<svg viewBox="0 0 440 84" style="width:100%;height:auto;overflow:visible"><rect x="${x0}" y="26" width="${w}" height="20" rx="6" fill="#fff7e6" stroke="#17111f" stroke-width="3"/><rect x="${x0}" y="26" width="${Math.max(0,v*sc)}" height="20" rx="6" fill="#f58a2a" stroke="#17111f" stroke-width="3"/>${t}<text x="${x0+w+24}" y="18" font-size="12" font-weight="900" fill="#17111f">${u.b}</text><text x="${x0+w+24}" y="66" font-size="11" font-weight="900" fill="#b81f5c">${u.s}</text></svg>`}
const slider=(max,v,step)=>`<input type="range" class="rng" id="sl" min="0" max="${max}" step="${step}" value="${v}">`;

/* reusable conversion explorer (learn + help) */
function convBox(host,key,max,step,start){const u=U[key];let v=start;
  host.innerHTML=`<div class="angbox" id="rl0" style="width:min(92vw,440px)"></div><div class="readout"><div class="bignum" id="cvv"></div><div class="rl" id="cvl"></div>${slider(max,start,step)}</div>`;
  const upd=()=>{$('#rl0',host).innerHTML=ruler(v,max,u);$('#cvv',host).style.fontSize='2.4rem';$('#cvv',host).textContent=`${fmt(v)} ${u.b} = ${fmt(v*u.f)} ${u.s}`;
    $('#cvl',host).innerHTML=`${u.b} → ${u.s}: <b>× ${u.f}</b> (${fmt(v)} × ${u.f} = ${fmt(v*u.f)})<br>${u.s} → ${u.b}: <b>÷ ${u.f}</b> (${fmt(v*u.f)} ÷ ${u.f} = ${fmt(v)})`};
  $('#sl',host).oninput=e=>{v=+e.target.value;upd()};upd()}

/* ---------- practice generators ---------- */
const Gen11=(()=>{
  const keys=Object.keys(U);
  const unit=()=>{const D=[['the <b>length of a pencil</b>','centimetres','length'],['the <b>thickness of a coin</b>','millimetres','length'],['the <b>height of a door</b>','metres','length'],['the <b>distance to the next town</b>','kilometres','length'],['the <b>mass of an apple</b>','grams','mass'],['the <b>mass of a bag of potatoes</b>','kilograms','mass'],['the <b>volume of a spoonful of medicine</b>','millilitres','volume'],['the <b>water in a bath</b>','litres','volume']];
    const[w,c,f]=pick(D),F={length:['millimetres','centimetres','metres','kilometres'],mass:['milligrams','grams','kilograms','tonnes'],volume:['millilitres','litres','kilolitres','grams']}[f];const{opts,ans}=mkOpts(c,F.filter(x=>x!==c));
    return{type:'unit',kind:'mc',html:`Which unit is best to measure ${w}?`,opts,ans,explain:`For ${w.replace(/<\/?b>/g,'')} the sensible unit is <b>${c}</b>.`}};
  const muldiv=()=>{const k=pick(keys),u=U[k],up=Math.random()<.5;const c=up?`divide by ${u.f}`:`multiply by ${u.f}`;
    const{opts,ans}=mkOpts(c,[up?`multiply by ${u.f}`:`divide by ${u.f}`,up?`divide by ${u.f===10?100:u.f/10}`:`multiply by ${u.f===10?100:u.f/10}`,up?`multiply by ${u.f===10?100:u.f/10}`:`divide by ${u.f===10?100:u.f/10}`]);
    return{type:'muldiv',kind:'mc',html:`To change <b>${up?u.sn:u.bn}</b> into <b>${up?u.bn:u.sn}</b>, you…`,opts,ans,explain:up?`${u.sn[0].toUpperCase()+u.sn.slice(1)} are small, so you get <i>fewer</i> big ${u.bn}. <b>Divide by ${u.f}</b>.`:`${u.bn[0].toUpperCase()+u.bn.slice(1)} are big, so you get <i>more</i> small ${u.sn}. <b>Multiply by ${u.f}</b>.`}};
  const conv=L=>{const k=pick(keys),u=U[k];let up=L>1&&Math.random()<(L===2?.65:.5),a,ans,from,to,fn,tn;
    if(!up){const choices=L===1?[1,2,3,4,5,6,7,8,9]:[0.5,1.5,2.5,3.2,4.8,1.2,0.25,0.75,2.4,3.6];do{a=pick(choices)}while(r6(a*u.f)%1!==0);ans=r6(a*u.f);from=u.b;to=u.s;fn=u.bn;tn=u.sn}
    else{const s=pick(u.f===10?[15,25,45,70,36,82,5]:u.f===100?[150,235,75,420,310,60]:[1500,2400,350,4200,750,3600]);a=s;ans=r6(s/u.f);from=u.s;to=u.b;fn=u.sn;tn=u.bn}
    return{type:'conv',kind:'num',html:`${BIG}${fmt(a)} ${from} = ? ${to}</span>`,ans,explain:up?`${tn[0].toUpperCase()+tn.slice(1)} are bigger, so ÷ ${u.f}: ${fmt(a)} ÷ ${u.f} = <b>${fmt(ans)} ${to}</b>`:`${fn[0].toUpperCase()+fn.slice(1)} are bigger, so × ${u.f}: ${fmt(a)} × ${u.f} = <b>${fmt(ans)} ${to}</b>`}};
  const cmp=()=>{const k=pick(['cm','km','kg','l']),u=U[k],big=Math.random()<.5;const vals=[];while(vals.length<3){const s=rnd(3,60)*(u.f===10?10:u.f===100?50:200);if(!vals.includes(s))vals.push(s)}
    const txt=vals.map((s,i)=>i===0?`${fmt(s)} ${u.s}`:i===1?`${fmt(s/u.f)} ${u.b}`:(Math.random()<.5?`${fmt(s)} ${u.s}`:`${fmt(s/u.f)} ${u.b}`));
    const word={length:big?'LONGEST':'SHORTEST',mass:big?'HEAVIEST':'LIGHTEST',volume:big?'MOST':'LEAST'}[u.fam];const t=big?Math.max(...vals):Math.min(...vals),idx=vals.indexOf(t);
    return{type:'cmp',kind:'mc',html:`Which is the <b>${word}</b>${u.fam==='volume'?' liquid':''}?`,opts:txt,ans:idx,explain:`Change them all to ${u.s}: ${vals.map(s=>fmt(s)+' '+u.s).join(', ')}. The ${word.toLowerCase()} is <b>${txt[idx]}</b>.`}};
  const time=L=>{const T=L===1?[()=>{const h=rnd(2,6);return[`${h} hours = ? minutes`,h*60,`1 hour = 60 minutes. ${h} × 60 = <b>${h*60}</b>`]},()=>{const m=rnd(2,9);return[`${m} minutes = ? seconds`,m*60,`1 minute = 60 seconds. ${m} × 60 = <b>${m*60}</b>`]},()=>{const d=rnd(2,5);return[`${d} days = ? hours`,d*24,`1 day = 24 hours. ${d} × 24 = <b>${d*24}</b>`]}]
    :[()=>{const h=rnd(1,4),m=pick([15,30,45,10,20]);return[`${h} hours ${m} minutes = ? minutes`,h*60+m,`${h} × 60 = ${h*60}, then + ${m} = <b>${h*60+m}</b>`]},()=>{const h=rnd(2,6);return[`${h*60} minutes = ? hours`,h,`${h*60} ÷ 60 = <b>${h}</b>`]},()=>{const h=pick([1.5,2.5,0.5,3.5]);return[`${h} hours = ? minutes`,h*60,`${h} × 60 = <b>${h*60}</b>`]},()=>{const d=rnd(2,4);return[`${d*24} hours = ? days`,d,`${d*24} ÷ 24 = <b>${d}</b>`]},()=>{const m=rnd(2,5);return[`${m*60} seconds = ? minutes`,m,`${m*60} ÷ 60 = <b>${m}</b>`]}];
    const[q,a,e]=pick(T)();return{type:'time',kind:'num',html:`${BIG}${q}</span>`,ans:a,explain:e}};
  const wp=()=>{const k=pick([0,1,2,3]);
    if(k===0){const a=pick([1,1.5,2,2.5]),b=pick([100,200,250,300,400,500]);return{type:'wp',kind:'num',html:`A bottle holds <b>${a} L</b>. You pour out <b>${b} mL</b>. How many <b>mL</b> are left?`,ans:a*1000-b,explain:`${a} L = ${a*1000} mL. ${a*1000} − ${b} = <b>${a*1000-b} mL</b>`}}
    if(k===1){const a=pick([2,3,1.5,2.5]),b=pick([20,35,50,75,120]);return{type:'wp',kind:'num',html:`A rope is <b>${a} m</b> long. You cut off <b>${b} cm</b>. How many <b>cm</b> are left?`,ans:a*100-b,explain:`${a} m = ${a*100} cm. ${a*100} − ${b} = <b>${a*100-b} cm</b>`}}
    if(k===2){const a=pick([2,2.5,1.5,3]),b=pick([300,450,600,750,250]);return{type:'wp',kind:'num',html:`A bag holds <b>${a} kg</b> of rice. You use <b>${b} g</b>. How many <b>grams</b> are left?`,ans:a*1000-b,explain:`${a} kg = ${a*1000} g. ${a*1000} − ${b} = <b>${a*1000-b} g</b>`}}
    const a=pick([3.2,4.5,2.5,5]),b=pick([1000,1500,800,1200,2000]);return{type:'wp',kind:'num',html:`A run is <b>${a} km</b>. You have run <b>${b} m</b>. How many <b>metres</b> are left?`,ans:r6(a*1000-b),explain:`${a} km = ${a*1000} m. ${a*1000} − ${b} = <b>${r6(a*1000-b)} m</b>`}};
  const G={unit,muldiv,conv,cmp,time,wp};
  const pools={1:['unit','conv','conv','muldiv','time'],2:['conv','cmp','muldiv','time','conv','unit'],3:['conv','wp','cmp','time','wp','conv']};
  return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const mk=(t,key,max,step,start,txt)=>({t,run(){const H=this.H;const d=H.sc('<div style="width:100%;display:flex;flex-direction:column;align-items:center" id="cb"></div>');convBox($('#cb',d),key,max,step,start);H.say(txt)}});
const learn=(H)=>{const{say,ctl,sc,later,lock,finish}=H;const m=(...a)=>{const s=mk(...a);s.H=H;return s};return[
 m('CENTIMETRES AND MILLIMETRES','mm',10,.5,3,"A <b>centimetre</b> is split into <b>10 millimetres</b>. So <b>1 cm = 10 mm</b>. Slide the bar! Going from <b>cm to mm</b> you get <b>more</b> pieces, so you <b>multiply by 10</b>."),
 m('METRES AND CENTIMETRES','cm',3,.25,1.5,"<b>1 metre = 100 centimetres</b> (not 10!). Slide the bar. <b>m → cm</b>: multiply by 100. <b>cm → m</b>: divide by 100, and you get <b>decimals</b> like 0.25 m = 25 cm."),
 m('KILOMETRES AND METRES','km',5,.25,2.5,"<b>1 kilometre = 1000 metres</b>. A kilometre is <b>long</b>, so it holds lots of metres. <b>km → m</b> multiply by 1000. <b>m → km</b> divide by 1000: 2500 m = 2.5 km."),
 m('KILOGRAMS AND GRAMS','kg',3,.25,1.5,"Heavy things use <b>kilograms</b>, light things use <b>grams</b>. <b>1 kg = 1000 g</b>, so <b>100 g = 0.1 kg</b>. Slide to change the mass and watch both numbers."),
 m('LITRES AND MILLILITRES','l',3,.25,1.5,"Big containers use <b>litres</b>, small ones use <b>millilitres</b>. <b>1 L = 1000 mL</b>, so <b>100 mL = 0.1 L</b>. Slide the bar to fill it up!"),
 {t:'TIME CONVERSIONS',run(){const d=sc('<div style="width:100%;display:flex;flex-direction:column;align-items:center" id="cb"></div>');const U2={b:'hours',s:'minutes',f:60};
   let v=1.5;const box=$('#cb',d);box.innerHTML=`<div class="angbox" id="rl0" style="width:min(92vw,440px)"></div><div class="readout"><div class="bignum" id="cvv"></div><div class="rl" id="cvl"></div>${slider(4,1.5,.25)}</div>`;
   const upd=()=>{$('#rl0',box).innerHTML=ruler(v,4,U2);$('#cvv',box).style.fontSize='2.2rem';$('#cvv',box).textContent=`${fmt(v)} h = ${fmt(v*60)} min`;$('#cvl',box).innerHTML=`hours → minutes: <b>× 60</b><br>minutes → hours: <b>÷ 60</b><br><span class="note">1 min = 60 s · 1 day = 24 h</span>`};
   $('#sl',box).oninput=e=>{v=+e.target.value;upd()};upd();
   say("Time is <b>not</b> in tens! <b>1 hour = 60 minutes</b>, <b>1 minute = 60 seconds</b>, <b>1 day = 24 hours</b>. So <b>2 h 15 min</b> is 2 + ¼ = <b>2¼ hours</b> = 135 minutes.")}},
 {t:'WORKED EXAMPLE',run(){
  let s=0;const d=sc(`<div style="width:100%;text-align:center"><div class="qt" style="font-family:var(--display);font-size:1.2rem;color:var(--cream);text-shadow:3px 3px 0 var(--ink)">Change <b>2.4 km</b> into <b>metres</b></div><div class="eq" id="eq" style="margin:12px auto;max-width:540px">Press <b>SHOW ME</b> to do it step by step.</div><div class="ctl"><button class="btn red" id="shw">SHOW ME ▶</button></div></div>`);
  const st=[['Kilometres are <b>BIG</b> units. Metres are <b>small</b>. Big → small means there are <b>more</b> of them.','Step 1: Ask <b>which unit is bigger</b>. A kilometre is much longer than a metre, so we will get a <b>bigger number</b>.'],
   ['<b>1 km = 1000 m</b>','Step 2: Remember the link: <b>1 km = 1000 m</b>.'],
   ['2.4 × 1000 = <b>2400</b>','Step 3: More pieces means <b>multiply</b>: 2.4 × 1000. The decimal point jumps 3 places right!'],
   ['<b>2.4 km = 2400 m</b> ✔ (a bit less than 2.5 km = 2500 m)','Step 4: Check it makes sense: 2400 m is just under 2.5 km. 🎉 And to go back? Divide by 1000.']];
  say("Let's change <b>2.4 km</b> into metres. First think: is the new number going to be <b>bigger or smaller</b>?");
  $('#shw',d).onclick=()=>{sfx.click();const[e,t]=st[s];$('#eq',d).innerHTML=e;say(t,s===3?'wow':'happy');if(s===3){confetti();sfx.win();$('#shw',d).hidden=true}s++;if(s<4)$('#shw',d).textContent='NEXT ▶'}}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen11.muldiv();const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Big to small, or small to big? <b>Multiply or divide?</b>",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You know when to multiply and when to divide!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Going to a <b>smaller</b> unit gives <b>more</b> of them: multiply. Going to a <b>bigger</b> unit gives <b>fewer</b>: divide.",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE RAMEN BROTH',story:'Kiko has <b>2.5 litres</b> of broth. Each bowl uses <b>250 mL</b>. How many <b>bowls</b> can Kiko fill?',plain:'Kiko has 2.5 litres of broth. Each bowl uses 250 mL. How many bowls can Kiko fill?',ans:10,unit:'bowls',wrong:'Put both amounts in the SAME unit first (mL), then divide.',
  hint:'Change <b>2.5 L</b> into <b>mL</b> first (× 1000). Then see how many 250s fit.',sol:['1 L = 1000 mL, so 2.5 L = 2.5 × 1000 = <b>2500 mL</b>.','How many 250 mL bowls? 2500 ÷ 250.','2500 ÷ 250 = <b>10 bowls</b>.']},
 {t:'THE DOJO RUN',story:'The dojo run is <b>3.2 km</b> long. Taro has run <b>1500 m</b>. How many <b>metres</b> are left to run?',plain:'The dojo run is 3.2 km long. Taro has run 1500 m. How many metres are left to run?',ans:1700,unit:'m',wrong:'Change the kilometres into metres before you subtract.',
  hint:'Turn <b>3.2 km</b> into metres (× 1000), then subtract.',sol:['3.2 km = 3.2 × 1000 = <b>3200 m</b>.','Subtract what Taro has run: 3200 − 1500.','3200 − 1500 = <b>1700 m</b> left.']},
 {t:'TRAINING TIME',story:'Mochi trains for <b>2 hours 15 minutes</b> every day. How many <b>minutes</b> is that?',plain:'Mochi trains for 2 hours 15 minutes every day. How many minutes is that?',ans:135,unit:'minutes',wrong:'There are 60 minutes in an hour (not 100).',
  hint:'<b>1 hour = 60 minutes</b>. Change the hours first, then add the extra minutes.',sol:['2 hours = 2 × 60 = <b>120 minutes</b>.','Add the extra 15 minutes.','120 + 15 = <b>135 minutes</b>.']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();return[
 {t:'PICK THE RIGHT UNIT',kj:'m',run(done){
  const items=[['🖍 a crayon','centimetres','A crayon is a few <b>cm</b> long.'],['🚪 a door','metres','A door is about 2 <b>metres</b> tall.'],['🛣 a road trip','kilometres','Long distances use <b>kilometres</b>.'],['🐜 an ant','millimetres','An ant is only a few <b>mm</b> long.']];
  B().innerHTML=`<div class="ctl">${items.map((x,i)=>`<button class="btn sm ${i%2?'teal':''}" data-i="${i}">${x[0]}</button>`).join('')}</div><div class="rl" id="rl">Tap an object!</div>`;
  B().onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;sfx.hit();const x=items[+b.dataset.i];$('#rl').innerHTML=`${x[0]}: best unit is <b>${x[1]}</b><br>${x[2]}`};
  say("Different sizes need different units. <b>mm</b> for tiny things, <b>cm</b> for small, <b>m</b> for rooms, <b>km</b> for far away. Tap each object!");
  check(chk('Best unit for the length of your classroom?',['metres','millimetres','kilometres'],0,'A classroom is a few metres long.'),done)}},
 {t:'THE × 10 LADDER',kj:'m',run(done){
  const h=document.createElement('div');B().innerHTML='';B().append(h);convBox(h,'mm',10,1,3);
  say("<b>1 cm = 10 mm</b>. Slide the bar. Every centimetre has <b>10 tiny millimetre marks</b>, so cm → mm is <b>× 10</b>.");
  check(chk('3 cm = ? mm',['30','0.3','300'],0,'3 × 10 = 30.'),done)}},
 {t:'× 100 AND × 1000',kj:'m',run(done){
  const h=document.createElement('div');B().innerHTML='';B().append(h);let key='cm';
  const draw=()=>{h.innerHTML='<div class="ctl"><button class="btn sm" data-k="cm">m ↔ cm</button><button class="btn sm teal" data-k="km">km ↔ m</button><button class="btn sm cream" data-k="kg">kg ↔ g</button><button class="btn sm" data-k="l">L ↔ mL</button></div><div id="cx"></div>';convBox($('#cx',h),key,key==='cm'?3:key==='km'?5:3,key==='cm'?.5:.5,1)};
  h.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;sfx.click();key=b.dataset.k;draw()};draw();
  say("<b>1 m = 100 cm</b>. <b>1 km = 1000 m</b>. <b>1 kg = 1000 g</b>. <b>1 L = 1000 mL</b>. Tap each pair and slide the bar!");
  check(chk('1 km = ? m',['1000','100','10'],0,'Kilo means one thousand.'),done)}},
 {t:'BIG → SMALL = MULTIPLY',kj:'m',run(done){
  B().innerHTML=`<div class="bignum" id="rv" style="font-size:2.3rem">2 kg = 2000 g</div><div class="rl" id="rl">Big unit → small unit: lots of little pieces!</div><div class="ctl"><button class="btn sm" data-d="1">BIG → SMALL</button><button class="btn sm teal" data-d="0">SMALL → BIG</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;sfx.hit();const dn=b.dataset.d==='1';$('#rv').textContent=dn?'2 kg = 2000 g':'3000 g = 3 kg';$('#rl').innerHTML=dn?'Going to a <b>small</b> unit: you need <b>MORE</b> pieces → <b>multiply</b>':'Going to a <b>big</b> unit: you need <b>FEWER</b> pieces → <b>divide</b>'};
  say("Think of <b>big bricks</b> and <b>tiny bricks</b>. It takes <b>more tiny bricks</b> to build the same wall! So <b>big → small: multiply</b>. <b>Small → big: divide</b>.");
  check(chk('Changing km to m, you…',['multiply by 1000','divide by 1000','divide by 100'],0,'More small metres than big kilometres: multiply.'),done)}},
 {t:'KILOGRAMS AND GRAMS',kj:'m',run(done){
  const h=document.createElement('div');B().innerHTML='';B().append(h);convBox(h,'kg',3,.1,.5);
  say("<b>1 kg = 1000 g</b>. So <b>500 g is half a kilogram: 0.5 kg</b> and 100 g = 0.1 kg. Slide to see!");
  check(chk('500 g = ? kg',['0.5','5','50'],0,'500 ÷ 1000 = 0.5.'),done)}},
 {t:'LITRES AND MILLILITRES',kj:'m',run(done){
  const h=document.createElement('div');B().innerHTML='';B().append(h);convBox(h,'l',3,.1,.5);
  say("<b>1 L = 1000 mL</b>. A small bottle of 500 mL is half a litre: <b>0.5 L</b>. Slide to fill the bar!");
  check(chk('2.5 L = ? mL',['2500','250','25'],0,'2.5 × 1000 = 2500.'),done)}},
 {t:'TIME IS 60!',kj:'m',run(done){
  B().innerHTML=`<div class="bignum" id="rv" style="font-size:2.3rem">1 h = 60 min</div><div class="ctl">${[[1,'1 HOUR'],[2,'2 HOURS'],[3,'3 HOURS'],[.5,'½ HOUR']].map(([h,l],i)=>`<button class="btn sm ${i%2?'teal':''}" data-h="${h}">${l}</button>`).join('')}</div><div class="rl" id="rl">60 minutes in each hour</div>`;
  B().onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;sfx.hit();const h=+b.dataset.h;$('#rv').textContent=`${h} h = ${h*60} min`;$('#rl').innerHTML=`${h} × 60 = <b>${h*60}</b> minutes`};
  say("Careful! Time is <b>not</b> based on 10 or 100. <b>1 hour = 60 minutes</b>. <b>1 minute = 60 seconds</b>. <b>1 day = 24 hours</b>. Tap to see!");
  check(chk('2 hours = ? minutes',['120','200','20'],0,'2 × 60 = 120. There are 60 minutes in an hour.'),done)}}
]};

CHAP[11]={learn,problems,gen:Gen11,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Units & whole-number conversions'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Decimals & comparing'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Measurement word problems'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{unit:0,muldiv:3,conv:3,cmp:3,time:6,wp:3},
 lbl:{unit:'CHOOSE THE UNIT',muldiv:'MULTIPLY OR DIVIDE',conv:'CONVERT UNITS',cmp:'COMPARE',time:'TIME',wp:'WORD PROBLEMS'}};
window.Gen11=Gen11;
})();
