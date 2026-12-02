'use strict';
/* ============ CHAPTER 9: GEOMETRY (angles, turns, compass) ============ */
(()=>{
const DIRS=['NORTH','NORTH-EAST','EAST','SOUTH-EAST','SOUTH','SOUTH-WEST','WEST','NORTH-WEST'];
const nm=a=>a===90?'RIGHT ANGLE':a===180?'STRAIGHT LINE':a<90?'ACUTE':a<180?'OBTUSE':a<360?'REFLEX':'FULL TURN';
const why=a=>a===90?'exactly 90°, a square corner':a===180?'exactly 180°, a flat straight line':a<90?'smaller than a right angle (less than 90°)':a<180?'bigger than a right angle but smaller than a straight line (90° to 180°)':'bigger than a straight line (180° to 360°)';
const BIG='<span class="bignum" style="font-size:2.4rem;-webkit-text-stroke-width:5px">';

/* ---------- angle drawing ---------- */
function angSVG(deg,o={}){
  const half=!!o.half,cx=160,cy=half?150:145,L=120,r=o.r||46,rad=deg*Math.PI/180;
  const ex=cx+L*Math.cos(rad),ey=cy-L*Math.sin(rad);let g='';
  if(o.protr){let t='';for(let d=0;d<=180;d+=10){const c=Math.cos(d*Math.PI/180),s=Math.sin(d*Math.PI/180),len=d%30===0?14:8;
      t+=`<line x1="${cx+130*c}" y1="${cy-130*s}" x2="${cx+(130-len)*c}" y2="${cy-(130-len)*s}" stroke="#17111f" stroke-width="2"/>`;
      if(d%30===0){t+=`<text x="${cx+108*c}" y="${cy-108*s+4}" font-size="11" font-weight="800" text-anchor="middle" fill="#17111f">${d}</text><text x="${cx+88*c}" y="${cy-88*s+4}" font-size="10" font-weight="700" text-anchor="middle" fill="#b81f5c">${180-d}</text>`}}
    g+=`<path d="M${cx-130},${cy} A130,130 0 0 1 ${cx+130},${cy} Z" fill="rgba(255,255,255,.55)" stroke="#17111f" stroke-width="3"/>${t}<circle cx="${cx}" cy="${cy}" r="4" fill="#17111f"/>`}
  if(deg>0&&deg<360&&!o.nopie){const ax=cx+r*Math.cos(rad),ay=cy-r*Math.sin(rad);g+=`<path d="M${cx+r},${cy} A${r},${r} 0 ${deg>180?1:0} 0 ${ax},${ay} L${cx},${cy} Z" fill="${o.fill||'rgba(251,201,46,.8)'}" stroke="#17111f" stroke-width="3"/>`}
  if(deg===90)g+=`<path d="M${cx+22},${cy} v-22 h-22" fill="none" stroke="#17111f" stroke-width="3"/>`;
  g+=`<line x1="${cx}" y1="${cy}" x2="${cx+L}" y2="${cy}" stroke="#17111f" stroke-width="7" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="#f0397e" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="#fbc92e" stroke="#17111f" stroke-width="3"/>`;
  return `<svg viewBox="0 0 320 ${half?172:290}" style="width:100%;height:auto;overflow:visible">${g}</svg>`}
function lineSVG(a){const cx=160,cy=150,L=130,r=44,rad=a*Math.PI/180,ex=cx+L*Math.cos(rad),ey=cy-L*Math.sin(rad),ax=cx+r*Math.cos(rad),ay=cy-r*Math.sin(rad);
  return `<svg viewBox="0 0 320 172" style="width:100%;height:auto;overflow:visible"><path d="M${cx+r},${cy} A${r},${r} 0 0 0 ${ax},${ay} L${cx},${cy} Z" fill="rgba(251,201,46,.85)" stroke="#17111f" stroke-width="3"/><path d="M${ax},${ay} A${r},${r} 0 0 0 ${cx-r},${cy} L${cx},${cy} Z" fill="rgba(247,138,184,.9)" stroke="#17111f" stroke-width="3"/><line x1="${cx-L}" y1="${cy}" x2="${cx+L}" y2="${cy}" stroke="#17111f" stroke-width="7" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="#f0397e" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="#fbc92e" stroke="#17111f" stroke-width="3"/></svg>`}
function compassSVG(rot){let t='';DIRS.forEach((d,i)=>{const a=i*45*Math.PI/180,x=130+Math.sin(a)*112,y=130-Math.cos(a)*112,short=i%2===0;t+=`<text x="${x}" y="${y+5}" text-anchor="middle" font-family="Dela Gothic One,Impact,sans-serif" font-size="${short?20:12}" fill="${i===0?'#f0397e':'#17111f'}" stroke="#fff7e6" stroke-width="${short?4:3}" paint-order="stroke">${short?d[0]:d.split('-').map(w=>w[0]).join('')}</text>`});
  return `<svg viewBox="0 0 260 260" style="width:100%;height:auto"><circle cx="130" cy="130" r="92" fill="#fff7e6" stroke="#17111f" stroke-width="5"/><circle cx="130" cy="130" r="70" fill="none" stroke="#63c0f2" stroke-width="3" stroke-dasharray="3 6"/>${t}<g id="arrow" style="transform:rotate(${rot}deg);transform-origin:130px 130px;transition:transform .7s cubic-bezier(.3,1.4,.5,1)"><polygon points="130,48 150,130 130,118 110,130" fill="#f0397e" stroke="#17111f" stroke-width="5" stroke-linejoin="round"/><polygon points="130,212 150,130 130,142 110,130" fill="#fbc92e" stroke="#17111f" stroke-width="5" stroke-linejoin="round"/><circle cx="130" cy="130" r="8" fill="#17111f"/></g></svg>`}
const dirAt=rot=>DIRS[(((Math.round(rot/45))%8)+8)%8];
const sl=(min,max,v,step=1)=>`<input type="range" class="rng" id="sl" min="${min}" max="${max}" step="${step}" value="${v}">`;

/* ---------- practice generators ---------- */
const Gen9=(()=>{
  const type=L=>{const pools=L===1?[[20,80],[100,170],[190,340],[90,90]]:[[10,85],[95,175],[185,350],[90,90]];const k=pick(pools),a=k[0]===k[1]?90:rnd(k[0]/5|0,k[1]/5|0)*5||k[0];
    const ans=['ACUTE','RIGHT','OBTUSE','REFLEX'];const c=a<90?0:a===90?1:a<180?2:3;const ops=['Acute','Right','Obtuse','Reflex'];const{opts,ans:i}=mkOpts(ops[c],ops.filter(x=>x!==ops[c]));
    return{type:'type',kind:'mc',html:`What type of angle is this?<div class="angbox sm">${angSVG(a,{nopie:false})}</div>`,opts,ans:i,explain:`This angle is ${a}°, which is ${why(a)}. So it is <b>${ops[c].toLowerCase()}</b>.`}};
  const read=L=>{let a;do{a=L===1?rnd(1,17)*10:rnd(2,35)*5}while(a===90||a>175);
    const{opts,ans}=mkOpts(a+'°',[(180-a)+'°',(a+10)+'°',(a-10)+'°',(a+5)+'°'].filter(x=>parseInt(x)>0&&parseInt(x)<=180),()=>rnd(1,35)*5+'°');
    return{type:'read',kind:'mc',html:`What does the protractor read?<div class="angbox">${angSVG(a,{half:true,protr:true,nopie:true})}</div>`,opts,ans,explain:`Start at the <b>0</b> on the arm along the bottom. The pink arm points to <b>${a}°</b>. (The other scale says ${180-a}°, the wrong one!)`}};
  const line=L=>{const a=L===1?rnd(2,17)*10:rnd(1,35)*5;if(a===90)return line(L);
    return{type:'line',kind:'num',html:`${BIG}${a}° + ? = 180°</span><div class="angbox sm">${lineSVG(a)}</div>`,ans:180-a,explain:`Angles on a straight line add to 180°. 180 − ${a} = <b>${180-a}°</b>`}};
  const reflex=()=>{const a=rnd(4,17)*10;
    return{type:'reflex',kind:'num',html:`A full turn is 360°. The angle inside a wedge is <b>${a}°</b>. What is the <b>reflex</b> angle on the outside?`,ans:360-a,explain:`360° − ${a}° = <b>${360-a}°</b>`}};
  const turndeg=L=>{const T=L===1?[['a quarter turn',90],['a half turn',180],['a three-quarter turn',270],['a full turn',360]]:[['two right angles',180],['three right angles',270],['a half turn plus a quarter turn',270],['half of a half turn',90]];const[t,d]=pick(T);
    return{type:'turndeg',kind:'num',html:`How many <b>degrees</b> is ${t}?`,ans:d,explain:`A full turn is 360°. ${t[0].toUpperCase()+t.slice(1)} is <b>${d}°</b>.`}};
  const turn=L=>{const idx=L===1?0:pick([0,2,4,6]),amt=L===1?pick([90,180]):pick([90,180,270]),acw=L>1&&Math.random()<.5,rot=acw?-amt:amt;
    const label={90:'a quarter turn',180:'a half turn',270:'a three-quarter turn'}[amt];const res=(idx+rot/45+16)%8;const correct=DIRS[res],pool=DIRS.filter((d,i)=>i%2===0&&d!==correct);
    const{opts,ans}=mkOpts(correct[0]+correct.slice(1).toLowerCase(),pool.map(d=>d[0]+d.slice(1).toLowerCase()));
    return{type:'turn',kind:'mc',html:`You face <b>${DIRS[idx][0]+DIRS[idx].slice(1).toLowerCase()}</b>. You turn <b>${label} ${acw?'anticlockwise':'clockwise'}</b>. Which way do you face now?`,opts,ans,explain:`${label[0].toUpperCase()+label.slice(1)} is ${amt}°. Turning ${acw?'anticlockwise':'clockwise'} from ${DIRS[idx].toLowerCase()} you end up facing <b>${correct.toLowerCase()}</b>.`}};
  const G={type,read,line,reflex,turndeg,turn};
  const pools={1:['type','type','read','turndeg','line','turn'],2:['type','read','line','turn','turndeg','reflex'],3:['read','line','turn','reflex','type','turn']};
  return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,sc,later,lock,finish}=H;return[
 {t:'TYPES OF ANGLES',run(){
  let a=45;const d=sc(`<div class="angbox" id="ab"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${sl(1,359,45)}${ctl([['45','ACUTE'],['90','RIGHT','teal'],['135','OBTUSE'],['180','STRAIGHT','cream'],['270','REFLEX','teal']])}</div>`);
  const upd=()=>{$('#ab',d).innerHTML=angSVG(a);$('#rv',d).textContent=a+'°';$('#rl',d).innerHTML=`<b>${nm(a)}</b><br>${why(a)}`;$('#sl',d).value=a};
  $('#sl',d).oninput=e=>{a=+e.target.value;upd()};d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){sfx.click();a=+b.dataset.a;upd()}});upd();
  say("An <b>angle</b> is how far a line turns from another line. Drag the slider to open the pink arm. <b>Acute</b> is small, <b>right</b> is a square corner (90°), <b>obtuse</b> is wider, <b>reflex</b> is bigger than a straight line!")}},

 {t:'MEASURE WITH A PROTRACTOR',run(){
  let a=50;const d=sc(`<div class="angbox" id="ab"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${sl(5,175,50,5)}</div>`);
  const upd=()=>{$('#ab',d).innerHTML=angSVG(a,{half:true,protr:true});$('#rv',d).textContent=a+'°';$('#rl',d).innerHTML=`Black numbers start at <b>0</b> on the bottom arm: <b>${a}°</b><br><span style="color:var(--red-d)">Pink numbers start at the other side: ${180-a}°</span>`};
  $('#sl',d).oninput=e=>{a=+e.target.value;upd()};upd();
  say("A <b>protractor</b> measures angles in <b>degrees</b>. It has <b>two scales</b>! Always start from the <b>0</b> that sits on the arm along the bottom. Slide the pink arm and watch both numbers.")}},

 {t:'ANGLES ON A STRAIGHT LINE',run(){
  let a=70;const d=sc(`<div class="angbox" id="ab"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${sl(10,170,70,5)}</div>`);
  const upd=()=>{$('#ab',d).innerHTML=lineSVG(a);$('#rv',d).textContent='180°';$('#rl',d).innerHTML=`<b style="color:#a77a00">${a}°</b> + <b style="color:var(--red-d)">${180-a}°</b> = <b>180°</b>`};
  $('#sl',d).oninput=e=>{a=+e.target.value;upd()};upd();
  say("A straight line is a <b>half turn = 180°</b>. When a line splits it into two angles they <b>always add up to 180°</b>. Move the arm: one angle grows, the other shrinks!")}},

 {t:'TURNS AND COMPASS POINTS',run(){
  let rot=0;const d=sc(`<div class="angbox sm" id="cp">${compassSVG(0)}</div><div class="readout"><div class="bignum" id="rv">NORTH</div><div class="rl" id="rl">Facing North. Press a turn!</div>${ctl([['90','¼ TURN ↻'],['180','½ TURN ↻','teal'],['270','¾ TURN ↻'],['-90','¼ TURN ↺','cream'],['0','RESET','cream']])}</div>`);
  const upd=(r)=>{$('#arrow',d).style.transform=`rotate(${rot}deg)`;$('#rv',d).textContent=dirAt(rot);$('#rl',d).innerHTML=r?`${r}<br>You now face <b>${dirAt(rot)}</b>`:'Facing North. Press a turn!'};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();const v=+b.dataset.a;if(v===0){rot=0;upd()}else{rot+=v;const lab={90:'a quarter turn clockwise (90°)',180:'a half turn (180°)',270:'a three-quarter turn clockwise (270°)','-90':'a quarter turn anticlockwise (90°)'}[v];upd('Turned '+lab)}});
  say("A <b>compass</b> shows directions. <b>Clockwise ↻</b> goes the way a clock's hands go. <b>Anticlockwise ↺</b> goes the other way. A <b>quarter turn is 90°</b>, a half is 180°, three-quarters is 270° and a full turn is 360°.<br>Start facing North, then try turns!")}},

 {t:'DRAW AN ANGLE',run(){
  const T=[65,120,40];let k=0,a=90,ok=false;const d=sc(`<div class="angbox" id="ab"></div><div class="readout"><div class="rl" id="tg"></div><div class="bignum" id="rv"></div>${sl(5,175,90,5)}</div>`);
  const upd=()=>{$('#ab',d).innerHTML=angSVG(a,{half:true,protr:true});$('#rv',d).textContent=a+'°';$('#tg',d).innerHTML=k<3?`🎯 Make an angle of <b>${T[k]}°</b>`:'🏆 All three drawn!'};
  $('#sl',d).oninput=e=>{a=+e.target.value;upd();if(k<3&&a===T[k]&&!ok){ok=true;sfx.ok();confetti();say(`✅ <b>${a}°</b>! ${a<90?'That is an <b>acute</b> angle':'That is an <b>obtuse</b> angle'}. Remember to read the scale that starts at <b>0</b>.`,'wow');setTimeout(()=>{k++;ok=false;upd();if(k<3)say(`Next! Make <b>${T[k]}°</b>. Is it acute or obtuse?`);else{say("You drew all three angles. 🥋",'wow');sfx.win()}},1400)}};upd();
  say(`Time to <b>draw angles</b>. Slide the pink arm to make <b>${T[0]}°</b>. Hint: acute angles are less than 90°, so use the scale that starts at 0 on the bottom arm.`)}},

 {t:'WORKED EXAMPLE',run(){
  let s=0;const d=sc(`<div style="width:100%;text-align:center"><div class="qt" style="font-family:var(--display);font-size:1.2rem;color:var(--cream);text-shadow:3px 3px 0 var(--ink)">Measure this angle</div><div class="angbox" id="ab">${angSVG(130,{half:true,nopie:true})}</div><div class="eq" id="eq">Press <b>SHOW ME</b> to measure it step by step.</div><div class="ctl"><button class="btn red" id="shw">SHOW ME ▶</button></div></div>`);
  const st=[['Estimate first: it is wider than a right angle, so it is <b>obtuse</b> (between 90° and 180°).','Step 1: <b>Estimate</b>. Wider than a square corner but not flat. That means <b>obtuse</b>.',{half:true,nopie:true}],
   ['Put the protractor\'s <b>centre</b> exactly on the <b>vertex</b> (the corner point).','Step 2: Put the <b>middle</b> of the protractor on the <b>vertex</b>.',{half:true,protr:true,nopie:true}],
   ['Line the <b>baseline</b> up with one arm so that arm points to <b>0</b>.','Step 3: Turn it so the bottom arm sits on <b>0</b>.',{half:true,protr:true,nopie:true}],
   ['Read the scale that starts at <b>0</b>: the arm points to <b>130°</b>. Check: obtuse ✔','Step 4: Read the number where the pink arm crosses: <b>130°</b>! It is more than 90°, just like our estimate. 🎉',{half:true,protr:true}]];
  say("Let's measure an angle properly. First, always <b>estimate</b>!");
  $('#shw',d).onclick=()=>{sfx.click();const[e,t,o]=st[s];$('#ab',d).innerHTML=angSVG(130,o);$('#eq',d).innerHTML=e;say(t,s===3?'wow':'happy');if(s===3){confetti();sfx.win();$('#shw',d).hidden=true}s++;if(s<4)$('#shw',d).textContent='NEXT ▶'}}},

 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen9.type(1);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Is this angle acute, right, obtuse or reflex?",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You can name angles!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Compare it to a <b>right angle</b> (90°) and a <b>straight line</b> (180°).",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE SKATE RAMP',story:'A straight board is split by a ramp into two angles. One angle is <b>125°</b>. What is the <b>other angle</b> in degrees?',plain:'A straight board is split by a ramp into two angles. One angle is 125 degrees. What is the other angle in degrees?',ans:55,unit:'°',wrong:'Angles on a straight line add up to 180°.',
  hint:'A straight line is <b>180°</b>. Take away the angle you know.',sol:['Angles on a straight line add to <b>180°</b>.','180° − 125° = <b>55°</b>.','The other angle is <b>55°</b> (an acute angle).']},
 {t:'THE TURNING NINJA',story:'Kiko faces <b>North</b> and turns <b>clockwise</b> through <b>three-quarters</b> of a full turn. How many <b>degrees</b> did Kiko turn?',plain:'Kiko faces North and turns clockwise through three-quarters of a full turn. How many degrees did Kiko turn?',ans:270,unit:'°',wrong:'A full turn is 360°. Find three quarters of that.',
  hint:'A full turn is <b>360°</b>. A quarter turn is 90°. How many quarters?',sol:['A full turn is 360°, so a quarter turn is 360 ÷ 4 = <b>90°</b>.','Three quarters: 3 × 90°.','3 × 90 = <b>270°</b>. Kiko now faces West.']},
 {t:'THE DOJO DOOR',story:'A door opens to make an <b>obtuse angle of 110°</b>. What is the <b>reflex angle</b> on the other side of the door, in degrees?',plain:'A door opens to make an obtuse angle of 110 degrees. What is the reflex angle on the other side of the door, in degrees?',ans:250,unit:'°',wrong:'Both angles together make a full turn: 360°.',
  hint:'Together the two angles make a <b>full turn (360°)</b>.',sol:['A full turn around the hinge is <b>360°</b>.','Subtract the angle you know: 360° − 110°.','360 − 110 = <b>250°</b> (a reflex angle).']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box,say,check,chk}=H;const B=()=>box();return[
 {t:'THE RIGHT ANGLE',kj:'°',run(done){
  let a=60;B().innerHTML=`<div class="angbox sm" id="ab"></div><div class="rl" id="rv"></div>${sl(10,170,60,10)}`;
  const upd=()=>{$('#ab').innerHTML=angSVG(a);$('#rv').innerHTML=a===90?'<b>90° = a RIGHT ANGLE</b>, a square corner! 🎯':`${a}°: ${a<90?'smaller':'bigger'} than a right angle`};
  $('#sl').oninput=e=>{a=+e.target.value;upd();if(a===90){sfx.win();confetti();say("🎯 That's a <b>right angle</b>: <b>90°</b>. Like the corner of a book or door!",'wow')}};upd();
  say("A <b>right angle</b> is the corner of a book. It is <b>90°</b>. Slide the arm until you find it!");
  check(chk('A right angle measures…',['90°','180°','45°'],0,'The corner of a book: 90°.'),done)}},
 {t:'ACUTE OR OBTUSE?',kj:'°',run(done){
  let a=45;B().innerHTML=`<div class="angbox sm" id="ab"></div><div class="rl" id="rv"></div>${sl(10,350,45,5)}`;
  const upd=()=>{$('#ab').innerHTML=angSVG(a);$('#rv').innerHTML=`${a}° is <b>${nm(a)}</b>`};
  $('#sl').oninput=e=>{a=+e.target.value;upd()};upd();
  say("<b>Acute</b> = small, <b>sharp</b> (less than 90°). <b>Obtuse</b> = wide (90° to 180°). <b>Reflex</b> = very wide (more than 180°). Slide to see all three.");
  check(chk('An angle of 130° is…',['obtuse','acute','reflex'],0,'It is more than 90° and less than 180°.'),done)}},
 {t:'READ THE PROTRACTOR',kj:'°',run(done){
  B().innerHTML=`<div class="angbox sm">${angSVG(70,{half:true,protr:true,nopie:true})}</div>`;
  say("Put the middle on the <b>vertex</b>. Start at the <b>0</b> on the bottom arm and follow that scale up to the pink arm.");
  check(chk('What does this protractor read?',['70°','110°','20°'],0,'Start at the 0 on the bottom arm: it says 70°.'),done)}},
 {t:'WHICH SCALE?',kj:'°',run(done){
  B().innerHTML=`<div class="angbox sm">${angSVG(40,{half:true,protr:true,nopie:true})}</div><div class="rl">Two numbers line up: <b>40</b> and <b style="color:var(--red-d)">140</b>.</div>`;
  say("Two scales means two numbers! <b>Estimate first</b>: is the angle small or wide? This one is smaller than a right angle, so it must be the <b>small number</b>.");
  check(chk('The angle is smaller than a right angle. Which number do you choose?',['40°','140°'],0,'Smaller than 90° means acute, so 40°.'),done)}},
 {t:'STRAIGHT LINE = 180°',kj:'°',run(done){
  let a=70;B().innerHTML=`<div class="angbox sm" id="ab"></div><div class="rl" id="rv"></div>${sl(10,170,70,5)}`;
  const upd=()=>{$('#ab').innerHTML=lineSVG(a);$('#rv').innerHTML=`${a}° + ${180-a}° = <b>180°</b>`};
  $('#sl').oninput=e=>{a=+e.target.value;upd()};upd();
  say("A straight line is <b>180°</b>. If you know one angle, <b>take it away from 180</b> to find the other!");
  check(chk('One angle is 125°. The other angle on the line is…',['55°','65°','305°'],0,'180 − 125 = 55.'),done)}},
 {t:'QUARTER, HALF, FULL',kj:'°',run(done){
  B().innerHTML=`<div class="bignum" id="rv">360°</div><div class="rl" id="rl">A FULL TURN</div><div class="ctl"><button class="btn sm" data-a="90">¼ TURN</button><button class="btn sm teal" data-a="180">½ TURN</button><button class="btn sm" data-a="270">¾ TURN</button><button class="btn sm cream" data-a="360">FULL TURN</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();const v=+b.dataset.a;$('#rv').textContent=v+'°';$('#rl').textContent={90:'A QUARTER TURN',180:'A HALF TURN',270:'THREE-QUARTER TURN',360:'A FULL TURN'}[v]};
  say("Turns are <b>fractions of 360°</b>. A quarter of 360 is 90. A half is 180. Three quarters is 270. Tap each turn!");
  check(chk('A half turn is…',['180°','90°','360°'],0,'Half of 360 is 180.'),done)}},
 {t:'COMPASS TURNS',kj:'°',run(done){
  let rot=0;B().innerHTML=`<div class="angbox sm" id="cp">${compassSVG(0)}</div><div class="rl" id="rl">Facing NORTH</div><div class="ctl"><button class="btn sm" data-a="90">¼ ↻</button><button class="btn sm teal" data-a="180">½ ↻</button><button class="btn sm cream" data-a="-90">¼ ↺</button><button class="btn sm cream" data-a="0">RESET</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();const v=+b.dataset.a;rot=v===0?0:rot+v;$('#arrow').style.transform=`rotate(${rot}deg)`;$('#rl').innerHTML=`Facing <b>${dirAt(rot)}</b>`};
  say("Turn <b>clockwise ↻</b> (like a clock) to go North → East → South → West. <b>Anticlockwise ↺</b> goes the other way.");
  check(chk('You face East and turn a half turn. You now face…',['West','North','South'],0,'A half turn flips you around: East becomes West.'),done)}}
]};

CHAP[9]={learn,problems,gen:Gen9,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Angle types & turns'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Protractor & straight lines'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Compass turns & reflex angles'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{type:1,read:2,line:4,turn:6,turndeg:5,reflex:4},
 lbl:{type:'ANGLE TYPES',read:'READ THE PROTRACTOR',line:'STRAIGHT LINE 180°',turn:'COMPASS TURNS',turndeg:'TURNS & DEGREES',reflex:'REFLEX ANGLES'}};
window.Gen9=Gen9;
})();
