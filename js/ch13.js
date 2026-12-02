'use strict';
/* ============ CHAPTER 13: VOLUME ============ */
(()=>{
const INK='#17111f';
const wrap=(svg,w)=>`<div class="angbox" style="width:min(92vw,${w||380}px)">${svg}</div>`;
const sl=(id,min,max,v)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="1" value="${v}">`;
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" font-size="14" font-weight="900" text-anchor="middle" fill="${INK}" stroke="#fff7e6" stroke-width="4" paint-order="stroke" ${o}>${s}</text>`;

/* isometric stack of unit cubes. cols[y][x] = height */
const PAL=[['#ffd95a','#f58a2a','#d6641a'],['#9fe3ff','#4aa8e0','#2b78b4']];
function stackSVG(cols,o={}){const ny=cols.length,nx=cols[0].length,mh=Math.max(...cols.flat());
  const u=o.u||Math.min(38,330/((nx+ny)*.866+.5),230/((nx+ny)*.5+mh));const cw=u*.866,ch=u*.5;
  const P=(x,y,z)=>[(x-y)*cw,(x+y)*ch-z*u];const cubes=[];
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)for(let z=0;z<cols[y][x];z++)cubes.push([x,y,z]);
  cubes.sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2])||a[2]-b[2]);
  const pt=a=>a.map(p=>P(...p).map(v=>v.toFixed(1)).join(',')).join(' ');let s='';const op=o.xray?.5:1;
  cubes.forEach(([x,y,z])=>{const pal=PAL[o.col?o.col(x,y,z):0];
    s+=`<g fill-opacity="${op}" stroke="${INK}" stroke-width="${u>22?2.5:1.6}" stroke-linejoin="round"><polygon points="${pt([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]])}" fill="${pal[0]}"/><polygon points="${pt([[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]])}" fill="${pal[1]}"/><polygon points="${pt([[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]])}" fill="${pal[2]}"/></g>`});
  const xs=[],ys=[];for(let x=0;x<=nx;x++)for(let y=0;y<=ny;y++)for(const z of[0,mh]){const[a,b]=P(x,y,z);xs.push(a);ys.push(b)}
  const x0=Math.min(...xs)-8,x1=Math.max(...xs)+8,y0=Math.min(...ys)-8,y1=Math.max(...ys)+8;
  return `<svg viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" style="width:100%;height:auto;max-height:200px">${s}</svg>`}
const cub=(l,b,h,o)=>stackSVG(Array.from({length:b},()=>Array(l).fill(h)),o);

/* prism / non-prism shapes */
const SHP={
 cuboid:()=>cub(2,2,1,{u:30}),
 tri:()=>`<svg viewBox="0 0 130 110" style="width:100%"><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><polygon points="20,88 45,40 83,20 58,68" fill="#ffe27a"/><polygon points="70,88 108,68 83,20 45,40" fill="#d6641a"/><polygon points="20,88 70,88 45,40" fill="#f58a2a"/></g></svg>`,
 cyl:()=>`<svg viewBox="0 0 130 110" style="width:100%"><g stroke="${INK}" stroke-width="3.5"><path d="M30 30v50a35 14 0 0 0 70 0v-50z" fill="#9fe3ff"/><ellipse cx="65" cy="30" rx="35" ry="14" fill="#c9f0ff"/></g></svg>`,
 pyr:()=>`<svg viewBox="0 0 130 110" style="width:100%"><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><polygon points="20,80 60,98 112,76 66,60" fill="#ffd95a"/><polygon points="20,80 60,98 62,14" fill="#f58a2a"/><polygon points="60,98 112,76 62,14" fill="#d6641a"/></g></svg>`,
 cone:()=>`<svg viewBox="0 0 130 110" style="width:100%"><g stroke="${INK}" stroke-width="3.5"><path d="M30 80L65 14L100 80a35 14 0 0 1-70 0z" fill="#f58a2a"/></g></svg>`,
 hex:()=>`<svg viewBox="0 0 130 110" style="width:100%"><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><polygon points="28,36 52,26 88,26 110,36 88,46 52,46" fill="#c9f0ff"/><polygon points="28,36 52,46 52,90 28,80" fill="#9fe3ff"/><polygon points="52,46 88,46 88,90 52,90" fill="#4aa8e0"/><polygon points="88,46 110,36 110,80 88,90" fill="#2b78b4"/></g></svg>`};
const SHN={cuboid:['Cuboid',1,'two identical rectangle bases, flat faces'],tri:['Triangular prism',1,'two identical triangle bases, flat faces'],hex:['Hexagonal prism',1,'two identical hexagon bases, flat faces'],cyl:['Cylinder',0,'it has a curved surface, so it is NOT a prism'],pyr:['Square pyramid',0,'it has only ONE base and the sides meet at a point'],cone:['Cone',0,'it has a curved surface and a point']};

/* ---------- practice generators ---------- */
const Gen13=(()=>{
 const stk=(L)=>{const nx=rnd(2,L===1?3:4),ny=rnd(2,3);return Array.from({length:ny},()=>Array.from({length:nx},()=>rnd(1,L===1?2:3)))};
 const count=L=>{const cols=stk(L);const sum=cols.flat().reduce((a,b)=>a+b,0);const rows=cols.map(r=>r.join(' + ')).join(' + ');
  return{type:'count',kind:'num',html:`How many <b>unit cubes</b> make this solid? <span class="note">(count the hidden ones too!)</span>${wrap(stackSVG(cols),340)}`,ans:sum,explain:`Count column by column: ${rows} = <b>${sum} cubes</b>. Hidden cubes still count!`}};
 const vol=L=>{const l=rnd(2,L===1?4:L===2?9:12),b=rnd(2,L===1?3:L===2?7:10),h=rnd(2,L===1?3:L===2?6:9),pic=l<=5&&b<=4&&h<=4;
  return{type:'vol',kind:'num',html:`A cuboid is <b>${l} cm long</b>, <b>${b} cm wide</b> and <b>${h} cm high</b>. What is its <b>volume</b>? (cm³)${pic?wrap(cub(l,b,h),300):''}`,ans:l*b*h,explain:`Volume = length × breadth × height = ${l} × ${b} × ${h} = ${l*b} × ${h} = <b>${l*b*h} cm³</b>.`}};
 const unit=()=>{const D=[['the <b>volume of a dice</b>','cm³'],['the <b>volume of a classroom</b>','m³'],['the <b>volume of a stock cube</b>','cm³'],['the <b>space inside a shipping container</b>','m³'],['the <b>volume of a matchbox</b>','cm³'],['the <b>space inside a wardrobe</b>','m³']];
  const[w,c]=pick(D);const{opts,ans}=mkOpts(c,['cm³','m³','cm²','m²'].filter(x=>x!==c));return{type:'unit',kind:'mc',html:`Which unit is best for ${w}?`,opts,ans,explain:`Volume uses <b>cubic</b> units. Small things use <b>cm³</b>, big spaces use <b>m³</b>. Best: <b>${c}</b>.`}};
 const missD=L=>{const l=rnd(2,L===2?8:10),b=rnd(2,L===2?6:8),h=rnd(2,L===2?6:9),V=l*b*h,w=pick(['height','breadth','length']);const kn={height:[l,b],breadth:[l,h],length:[b,h]}[w],ans={height:h,breadth:b,length:l}[w],nm={height:['length','breadth'],breadth:['length','height'],length:['breadth','height']}[w];
  return{type:'missD',kind:'num',html:`A cuboid has a <b>volume of ${V} cm³</b>. Its ${nm[0]} is <b>${kn[0]} cm</b> and its ${nm[1]} is <b>${kn[1]} cm</b>. What is its <b>${w}</b>? (cm)`,ans,explain:`${kn[0]} × ${kn[1]} = ${kn[0]*kn[1]}. Divide the volume by that: ${V} ÷ ${kn[0]*kn[1]} = <b>${ans} cm</b>.`}};
 const dimsL=()=>{const bases=[[10,10],[20,10],[20,25],[10,25],[20,20],[50,20],[25,40]];const[l,b]=pick(bases);const hs=[];for(let h=4;h<=40;h++)if(l*b*h%1000===0)hs.push(h);return[l,b,pick(hs)]};
 const cap=L=>{const[l,b,h]=dimsL(),V=l*b*h;if(L<3)return{type:'cap',kind:'num',html:`A tank is <b>${l} cm long</b>, <b>${b} cm wide</b> and <b>${h} cm high</b>. What is its <b>volume</b> in <b>cm³</b>?`,ans:V,explain:`${l} × ${b} × ${h} = <b>${V} cm³</b>.`};
  return{type:'cap',kind:'num',html:`A tank is <b>${l} cm long</b>, <b>${b} cm wide</b> and <b>${h} cm high</b>. How many <b>litres</b> can it hold?`,ans:V/1000,explain:`Volume = ${l} × ${b} × ${h} = ${V} cm³. 1 cm³ = 1 mL, so ${V} mL. 1000 mL = 1 L: ${V} ÷ 1000 = <b>${V/1000} L</b>.`}};
 const conv=L=>{const up=Math.random()<.5;if(L===1||up){const v=pick(L===1?[1,2,3,4,5]:[1.5,2.5,0.5,3.2,4.5,0.25]);return{type:'conv',kind:'num',html:`<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">${v} L = ? mL</span>`,ans:v*1000,explain:`1 L = 1000 mL, so ${v} × 1000 = <b>${v*1000} mL</b>.`}}
  const v=pick([2000,3500,500,1250,4800,750]);return{type:'conv',kind:'num',html:`<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">${v} mL = ? L</span>`,ans:v/1000,explain:`Divide by 1000: ${v} ÷ 1000 = <b>${v/1000} L</b>.`}};
 const fill=L=>{const l=pick([20,25,40,50]),b=pick([10,20,40]),d=rnd(3,15),h=d+rnd(5,15),V=l*b*d;if(L===2)return{type:'fill',kind:'num',html:`A tank is <b>${l} cm by ${b} cm</b> across the bottom and <b>${h} cm</b> tall. It is filled with water <b>${d} cm deep</b>. How many <b>mL</b> of water is that?`,ans:V,explain:`Water is a cuboid ${l} × ${b} × ${d} = ${V} cm³ = <b>${V} mL</b>. (The ${h} cm is the tank height, not the water!)`};
  const dd=pick([5,8,10,12,15]),ll=pick([50,40,25,20]),bb=pick([20,40,50]),VV=ll*bb*dd;if(VV%1000)return fill(L);
  return{type:'fill',kind:'num',html:`A tank is <b>${ll} cm long</b> and <b>${bb} cm wide</b>. The water is <b>${dd} cm deep</b>. How many <b>litres</b> of water are in the tank?`,ans:VV/1000,explain:`Water: ${ll} × ${bb} × ${dd} = ${VV} cm³ = ${VV} mL. ${VV} ÷ 1000 = <b>${VV/1000} L</b>.`}};
 const comp=()=>{const a=[rnd(2,5),rnd(2,4),rnd(2,4)],c=[rnd(2,5),rnd(2,3),rnd(2,5)],A=a[0]*a[1]*a[2],C=c[0]*c[1]*c[2];
  return{type:'comp',kind:'num',html:`A solid is made of two cuboids joined together. <b>Cuboid A</b> is ${a[0]} × ${a[1]} × ${a[2]} cm. <b>Cuboid B</b> is ${c[0]} × ${c[1]} × ${c[2]} cm. What is the <b>total volume</b>? (cm³)`,ans:A+C,explain:`A: ${a[0]} × ${a[1]} × ${a[2]} = ${A}. B: ${c[0]} × ${c[1]} × ${c[2]} = ${C}. Total: ${A} + ${C} = <b>${A+C} cm³</b>.`}};
 const dbl=()=>{const s=rnd(2,5);return{type:'dbl',kind:'num',html:`A cube has sides of <b>${s} cm</b>. Each side is <b>doubled</b> to ${2*s} cm. What is the volume of the new cube? (cm³)`,ans:(2*s)**3,explain:`New side ${2*s} cm: ${2*s} × ${2*s} × ${2*s} = <b>${(2*s)**3} cm³</b>. That is <b>8 times</b> bigger than the old cube (${s**3} cm³)!`}};
 const prism=()=>{if(Math.random()<.5){const ks=Object.keys(SHN),k=pick(ks);const p=SHN[k][1];const opts4=['Cuboid','Triangular prism','Cylinder','Square pyramid','Cone','Hexagonal prism'];const c=SHN[k][0];const{opts,ans}=mkOpts(c,opts4.filter(x=>x!==c).slice(0,5));
   return{type:'prism',kind:'mc',html:`What is this 3D shape called?${wrap(SHP[k](),230)}`,opts,ans,explain:`It is a <b>${c}</b>: ${SHN[k][2]}.`}}
  const yes=Math.random()<.5,pool=Object.keys(SHN).filter(k=>!!SHN[k][1]===yes),k=pick(pool);const{opts,ans}=mkOpts(yes?'Yes, it is a prism':'No, it is not a prism',[yes?'No, it is not a prism':'Yes, it is a prism']);
  return{type:'prism',kind:'mc',html:`Is a <b>${SHN[k][0]}</b> a prism?${wrap(SHP[k](),200)}`,opts:['Yes, it is a prism','No, it is not a prism'],ans:yes?0:1,explain:`A <b>prism</b> has <b>two identical bases</b> and flat faces. The ${SHN[k][0].toLowerCase()}: ${SHN[k][2]}.`}};
 const G={count,vol,unit,missD,cap,conv,fill,comp,dbl,prism};
 const pools={1:['count','count','vol','unit','conv','prism'],2:['vol','count','missD','cap','conv','fill','comp','prism'],3:['cap','fill','missD','comp','dbl','conv','vol']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,later,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 const sliders=(d,defs,draw)=>{const upd=()=>draw(...defs.map(x=>+$('#'+x[0],d).value));d.oninput=()=>{sfx.click();upd()};upd()};
 return[
 {t:'WHAT IS VOLUME?',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">length ${sl('sa',1,5,3)}<br>breadth ${sl('sb',1,4,2)}<br>height ${sl('sc',1,4,2)}</div></div>`);
  sliders(d,[['sa'],['sb'],['sc']],(l,b,h)=>{$('#gb',d).innerHTML=wrap(cub(l,b,h,{col:(x,y,z)=>0}),340);$('#rv',d).textContent=`${l*b*h} cubes`;$('#rl',d).innerHTML=`<b>Volume</b> = how much space a solid takes up.<br>One layer: ${l} × ${b} = ${l*b} cubes<br>${h} layer${h>1?'s':''}: ${l*b} × ${h} = <b>${l*b*h}</b>`});
  say("<b>Volume</b> is how much <b>space</b> a solid takes up. We measure it by counting <b>unit cubes</b>. Build a cuboid with the sliders and count the layers!")}},
 {t:'CUBIC UNITS',run(){
  let m=1;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['1','1 cm³'],['2','1 m³','teal']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(cub(1,1,1,{u:m===1?40:100}),m===1?200:300);$('#rv',d).textContent=m===1?'1 cm³':'1 m³';$('#rl',d).innerHTML=m===1?'<b>1 cubic centimetre</b>: a cube about as big as a <b>sugar cube</b> or a fingertip. 1 cm long, 1 cm wide, 1 cm high.':'<b>1 cubic metre</b>: a cube as big as a <b>big wardrobe box</b>. 1 m wide, 1 m long, 1 m high. It holds <b>1,000,000 cm³</b>!'};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();m=+b.dataset.a;upd()});upd();
  say("Volume is measured in <b>cubic units</b>. A <b>cubic centimetre (cm³)</b> is tiny, perfect for small boxes. A <b>cubic metre (m³)</b> is huge, for rooms and containers. We write the little <b>³</b> because it has 3 dimensions.")}},
 {t:'HIDDEN CUBES',run(){
  let x=false;const cols=[[1,2,3],[1,2,3],[2,3,3]];const sum=cols.flat().reduce((a,b)=>a+b,0);
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['0','NORMAL VIEW'],['1','X-RAY VIEW','teal']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(stackSVG(cols,{xray:x}),360);$('#rv',d).textContent=x?`${sum} cubes!`:'How many?';$('#rl',d).innerHTML=x?`Count each column: 1+2+3 + 1+2+3 + 2+3+3 = <b>${sum}</b><br>Some cubes were <b>hidden</b> behind others!`:'You can only see some cubes. Tap <b>X-RAY</b> to see them all.'};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();x=b.dataset.a==='1';upd()});upd();
  say("Careful! In a solid, <b>some cubes are hidden</b> behind others. They <b>still count</b> toward the volume. Think of each column: a stack of cubes <b>from the floor up</b>. Try the X-ray!")}},
 {t:'THE VOLUME FORMULA',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">length ${sl('sa',1,6,4)}<br>breadth ${sl('sb',1,4,3)}<br>height ${sl('sc',1,4,2)}</div></div>`);
  sliders(d,[['sa'],['sb'],['sc']],(l,b,h)=>{$('#gb',d).innerHTML=wrap(cub(l,b,h),340);$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=`${l} × ${b} × ${h} = ${l*b*h}`;$('#rl',d).innerHTML=`<b>Volume = length × breadth × height</b><br>= <b>${l*b*h} cm³</b><br><span class="note">Bottom layer (length × breadth) × number of layers (height)</span>`});
  say("You don't need to count every cube! <b>Volume = length × breadth × height</b>. The bottom layer is <b>length × breadth</b>, then you stack <b>height</b> layers on top. Always write <b>cm³</b> or <b>m³</b>.")}},
 {t:'JOIN TWO SOLIDS',run(){
  let sp=false;const cols=[[3,3,1,1],[3,3,1,1]];const A=2*2*3,Bv=2*1*1;
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['0','ONE SOLID'],['1','SPLIT IT','teal']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(stackSVG(cols,{col:(x,y,z)=>sp&&x>=2?1:0}),360);$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=sp?`${12} + ${4} = ${16} cubes`:'?';
   $('#rl',d).innerHTML=sp?`<b>Yellow</b> cuboid: 2 × 2 × 3 = <b>12</b><br><b>Blue</b> cuboid: 2 × 2 × 1 = <b>4</b><br>Total = 12 + 4 = <b>16 cm³</b>`:'This solid is made of <b>two cuboids</b>. Tap <b>SPLIT IT</b>.'};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();sp=b.dataset.a==='1';upd()});upd();
  say("For an odd solid, <b>split it into cuboids</b>. Find each volume with <b>l × b × h</b>, then <b>add</b>. Just like adding areas of rectangles!")}},
 {t:'LITRES AND CAPACITY',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">water depth (cm) ${sl('sa',0,20,10)}</div></div>`);
  sliders(d,[['sa']],(dp)=>{const H=20,fh=dp/H*150;$('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 260 190" style="width:100%"><rect x="50" y="20" width="160" height="150" fill="#fff7e6" stroke="${INK}" stroke-width="5"/><rect x="52" y="${170-fh}" width="156" height="${fh}" fill="#4aa8e0" fill-opacity=".85"/><line x1="50" y1="${170-fh}" x2="210" y2="${170-fh}" stroke="${INK}" stroke-width="3"/>${T(30,100,'20 cm','text-anchor="middle"')}${T(130,186,'10 cm × 10 cm base')}</svg>`,300);
   const V=10*10*dp;$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=`${V} cm³ = ${V} mL`;$('#rl',d).innerHTML=`10 × 10 × ${dp} = <b>${V} cm³</b><br><b>1 cm³ = 1 mL</b> and <b>1000 mL = 1 L</b><br>= <b>${V/1000} L</b>`});
  say("<b>Capacity</b> is how much a container <b>holds</b>. <b>1 cm³ holds exactly 1 mL</b> of liquid, and <b>1000 mL = 1 litre</b>. So a 10 × 10 × 10 cm box (1000 cm³) holds <b>1 litre</b>! Slide the water level.")}},
 {t:'PRISMS',run(){
  const ks=['cuboid','tri','cyl','pyr','hex','cone'];const seen={};
  const d=sc(`<div class="ctl" id="pg" style="gap:10px;justify-content:center">${ks.map(k=>`<button class="btn cream" data-k="${k}" style="width:min(29vw,150px);padding:6px"><div style="pointer-events:none">${SHP[k]()}</div><div class="note" id="n_${k}" style="margin-top:4px">tap me</div></button>`).join('')}</div><div class="rl" id="rl">Tap each shape to find out!</div>`);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;sfx.hit();const k=b.dataset.k,s=SHN[k];seen[k]=1;$('#n_'+k,d).innerHTML=`<b style="color:${s[1]?'#1f9d55':'#d6246e'}">${s[1]?'✔ PRISM':'✘ NOT'}</b><br>${s[0]}`;$('#rl',d).innerHTML=`<b>${s[0]}</b>: ${s[2]}.`});
  say("A <b>prism</b> has <b>two identical bases</b> at opposite ends and <b>flat faces</b> joining them. Name it by its base: a <b>triangular prism</b> has triangle bases. Cylinders, cones and pyramids are <b>not</b> prisms. Tap each shape!")}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen13.unit();const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Which unit fits?",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 Cubic units for volume!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Volume uses <b>cubic</b> units (³). Small things: cm³. Big spaces: m³.",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE KOI TANK',story:'The dojo koi tank is <b>50 cm long</b>, <b>30 cm wide</b> and <b>20 cm high</b>. How many <b>litres</b> of water can it hold when it is completely full?',plain:'The dojo koi tank is 50 cm long, 30 cm wide and 20 cm high. How many litres of water can it hold when it is completely full?',ans:30,unit:'L',wrong:'Find the volume in cm³ first. Then change cm³ into mL and litres.',
  hint:'Volume = 50 × 30 × 20 (cm³). Then <b>1000 cm³ = 1 L</b>.',sol:['Volume = 50 × 30 × 20 = 1500 × 20 = <b>30 000 cm³</b>.','1 cm³ holds 1 mL, so that is 30 000 mL.','30 000 ÷ 1000 = <b>30 L</b>.']},
 {t:'THE MYSTERY BOX',story:'A cuboid box has a <b>volume of 120 cm³</b>. Its <b>length is 6 cm</b> and its <b>breadth is 5 cm</b>. How <b>high</b> is the box in <b>cm</b>?',plain:'A cuboid box has a volume of 120 cm³. Its length is 6 cm and its breadth is 5 cm. How high is the box in cm?',ans:4,unit:'cm',wrong:'Volume = l × b × h. Work backwards with division.',
  hint:'First multiply <b>6 × 5</b>. Then divide the volume by that.',sol:['Bottom layer: 6 × 5 = <b>30</b>.','Volume ÷ bottom layer = height: 120 ÷ 30.','120 ÷ 30 = <b>4 cm</b> high.']},
 {t:'THE HALF-FULL TANK',story:'A tank has a base of <b>50 cm by 40 cm</b> and is <b>45 cm tall</b>. It is filled with water to a depth of <b>8 cm</b>. How many <b>litres</b> of water are in the tank?',plain:'A tank has a base of 50 cm by 40 cm and is 45 cm tall. It is filled with water to a depth of 8 cm. How many litres of water are in the tank?',ans:16,unit:'L',wrong:'The water is only 8 cm deep. Use 8 cm, not 45 cm.',
  hint:'The water makes a cuboid <b>50 × 40 × 8</b>. Ignore the 45 cm tank height!',sol:['Water: 50 × 40 × 8 = 2000 × 8 = <b>16 000 cm³</b>.','16 000 cm³ = 16 000 mL.','16 000 ÷ 1000 = <b>16 L</b>.']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 const three=(draw,max=[5,4,4],start=[3,2,2])=>{B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">length ${sl('sa',1,max[0],start[0])}<br>breadth ${sl('sb',1,max[1],start[1])}<br>height ${sl('sc',1,max[2],start[2])}</div>`;const u=()=>draw(+$('#sa').value,+$('#sb').value,+$('#sc').value);B().oninput=()=>{sfx.click();u()};u()};
 return[
 {t:'COUNT THE CUBES',kj:'数',run(done){
  let x=false;const cols=[[1,2],[2,3],[1,3]];const sum=cols.flat().reduce((a,b)=>a+b,0);B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm" data-a="0">NORMAL</button><button class="btn sm teal" data-a="1">X-RAY</button></div>`;
  const u=()=>{$('#gb').innerHTML=wrap(stackSVG(cols,{xray:x}),300);$('#rl').innerHTML=x?`1+2 + 2+3 + 1+3 = <b>${sum} cubes</b>`:'Some cubes are hidden. Try X-RAY!'};B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();x=b.dataset.a==='1';u()};u();
  say("<b>Volume</b> = the number of <b>unit cubes</b> that fill a solid. Count <b>column by column</b>, and remember the <b>hidden</b> cubes behind. Tap X-RAY.");
  check(chk('Volume is a measure of…',['the space inside a solid','the distance around','the flat surface'],0,'Volume = how much space a solid takes up.'),done)}},
 {t:'CM³ AND M³',kj:'立',run(done){
  B().innerHTML=`<div id="gb"></div><div class="rl" id="rl">A <b>cm³</b> cube is as small as a sugar cube.<br>A <b>m³</b> cube is as big as a wardrobe box.</div><div class="ctl"><button class="btn sm" data-a="1">1 cm³</button><button class="btn sm teal" data-a="2">1 m³</button></div>`;
  const u=m=>{$('#gb').innerHTML=wrap(cub(1,1,1,{u:m===1?40:90}),240)};B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();u(+b.dataset.a)};u(1);
  say("Volume uses <b>cubic</b> units because it has <b>3</b> dimensions (length, breadth, height). <b>cm³</b> for small things, <b>m³</b> for big spaces.");
  check(chk('Best unit for the volume of a small matchbox?',['cm³','m³','cm²'],0,'A matchbox is small, so cm³.'),done)}},
 {t:'LENGTH × BREADTH × HEIGHT',kj:'式',run(done){
  three((l,b,h)=>{$('#gb').innerHTML=wrap(cub(l,b,h),300);$('#rl').innerHTML=`${l} × ${b} × ${h} = <b>${l*b*h} cm³</b>`});
  say("<b>Volume = length × breadth × height</b>. Multiply the bottom layer (l × b) by how many layers high. Slide to see it grow!");
  check(chk('Volume of a 4 × 3 × 2 cm cuboid?',['24 cm³','9 cm³','12 cm³'],0,'4 × 3 = 12, then 12 × 2 = 24.'),done)}},
 {t:'ADD TWO SOLIDS',kj:'足',run(done){
  const cols=[[2,2,1],[2,2,1]];B().innerHTML=`<div id="gb"></div><div class="rl" id="rl">Yellow: 2 × 2 × 2 = <b>8</b><br>Blue: 1 × 2 × 1 = <b>2</b><br>Total: 8 + 2 = <b>10 cm³</b></div>`;
  $('#gb').innerHTML=wrap(stackSVG(cols,{col:(x)=>x>=2?1:0}),300);
  say("Split an odd solid into cuboids. Work out <b>each volume</b>, then <b>add</b> them together. The two colours show the two cuboids.");
  check(chk('Two cuboids have volumes 20 cm³ and 15 cm³. Together…',['35 cm³','5 cm³','300 cm³'],0,'Add: 20 + 15.'),done)}},
 {t:'CM³ ↔ MILLILITRES ↔ LITRES',kj:'水',run(done){
  B().innerHTML=`<div class="bignum" id="rv" style="font-size:2rem">1 cm³ = 1 mL</div><div class="rl" id="rl">Tap to see the links.</div><div class="ctl"><button class="btn sm" data-s="1">cm³ → mL</button><button class="btn sm teal" data-s="2">mL → L</button><button class="btn sm cream" data-s="3">L → mL</button></div>`;
  const S={1:['1 cm³ = 1 mL','2500 cm³ = <b>2500 mL</b> (same number!)'],2:['1000 mL = 1 L','2500 mL ÷ 1000 = <b>2.5 L</b>'],3:['1 L = 1000 mL','3 L × 1000 = <b>3000 mL</b>']};
  B().onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sfx.hit();$('#rv').textContent=S[b.dataset.s][0];$('#rl').innerHTML=S[b.dataset.s][1]};
  say("<b>1 cm³ = 1 mL</b> (same number!). Then <b>1000 mL = 1 L</b>. To get litres from cm³: <b>divide by 1000</b>. Litres to mL: <b>multiply by 1000</b>.");
  check(chk('4000 cm³ holds how many litres?',['4 L','40 L','400 L'],0,'4000 cm³ = 4000 mL = 4 L.'),done)}},
 {t:'PARTLY FULL',kj:'半',run(done){
  B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">water depth ${sl('sa',1,20,8)}</div>`;
  const u=()=>{const dp=+$('#sa').value,fh=dp/20*150;$('#gb').innerHTML=wrap(`<svg viewBox="0 0 260 190" style="width:100%"><rect x="50" y="20" width="160" height="150" fill="#fff7e6" stroke="${INK}" stroke-width="5"/><rect x="52" y="${170-fh}" width="156" height="${fh}" fill="#4aa8e0" fill-opacity=".85"/>${T(130,186,'base 20 cm × 10 cm')}</svg>`,280);$('#rl').innerHTML=`Water cuboid: 20 × 10 × ${dp} = <b>${200*dp} cm³</b> = ${200*dp} mL`};B().oninput=()=>{sfx.click();u()};u();
  say("If a container is <b>not full</b>, use the <b>depth of the water</b> as the height, not the height of the container! Slide the water level.");
  check(chk('Base 10 cm × 10 cm, water 5 cm deep. Volume of water?',['500 cm³','100 cm³','50 cm³'],0,'10 × 10 × 5 = 500.'),done)}},
 {t:'PRISM OR NOT?',kj:'柱',run(done){
  B().innerHTML=`<div class="ctl" style="gap:8px;justify-content:center">${['tri','cyl','pyr'].map(k=>`<button class="btn cream" data-k="${k}" style="width:min(28vw,140px);padding:5px"><div style="pointer-events:none">${SHP[k]()}</div></button>`).join('')}</div><div class="rl" id="rl">Tap a shape!</div>`;
  B().onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;sfx.hit();const s=SHN[b.dataset.k];$('#rl').innerHTML=`<b>${s[0]}</b>: ${s[1]?'✔ prism':'✘ not a prism'}<br>${s[2]}`};
  say("A <b>prism</b> has <b>two identical bases</b> and <b>flat faces</b>. Name it by its base shape. Cylinders, cones and pyramids are <b>not</b> prisms.");
  check(chk('A prism with triangle bases is called a…',['triangular prism','cone','square pyramid'],0,'Name it by its base.'),done)}}
]};

CHAP[13]={learn,problems,gen:Gen13,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Counting cubes & cubic units'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Volume of cuboids & capacity'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Litres, partly full & word problems'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{count:0,vol:2,unit:1,missD:2,cap:4,conv:4,fill:5,comp:3,dbl:2,prism:6},
 lbl:{count:'COUNT THE CUBES',vol:'VOLUME OF A CUBOID',unit:'CUBIC UNITS',missD:'MISSING DIMENSION',cap:'CAPACITY',conv:'LITRES & MILLILITRES',fill:'PARTLY FULL',comp:'COMPOSITE SOLIDS',dbl:'DOUBLING A CUBE',prism:'PRISMS'}};
window.Gen13=Gen13;
})();
