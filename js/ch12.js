'use strict';
/* ============ CHAPTER 12: AREA & PERIMETER ============ */
(()=>{
const BIG='<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">';
const INK='#17111f';
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" font-size="15" font-weight="900" text-anchor="middle" fill="${INK}" stroke="#fff7e6" stroke-width="4" paint-order="stroke" ${o}>${s}</text>`;
const wrap=(svg,w)=>`<div class="angbox" style="width:min(92vw,${w||400}px)">${svg}</div>`;
const sl=(id,min,max,v)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="1" value="${v}">`;

/* rectangle: grid of unit squares, optional highlighted border/fill */
function rectSVG(l,b,o={}){const u=Math.min(300/l,190/b,42),P=44,w=l*u,hh=b*l*0+b*u,u1=u,W=w+2*P,H=hh+2*P-6,un=o.unit||'cm';let s='';
  s+=`<rect x="${P}" y="${P-10}" width="${w}" height="${hh}" fill="${o.fill?'#f7c948':'#fff7e6'}" stroke="none"/>`;
  if(o.grid!==false){for(let i=0;i<=l;i++)s+=`<line x1="${P+i*u1}" y1="${P-10}" x2="${P+i*u1}" y2="${P-10+hh}" stroke="rgba(23,17,31,.3)" stroke-width="1.5"/>`;for(let j=0;j<=b;j++)s+=`<line x1="${P}" y1="${P-10+j*u1}" x2="${P+w}" y2="${P-10+j*u1}" stroke="rgba(23,17,31,.3)" stroke-width="1.5"/>`}
  s+=`<rect x="${P}" y="${P-10}" width="${w}" height="${hh}" fill="none" stroke="${o.border?'#f0397e':INK}" stroke-width="${o.border?9:5}" stroke-linejoin="round"/>`;
  const L=o.lbl||[`${l} ${un}`,`${b} ${un}`];s+=T(P+w/2,P-18,L[0])+T(P+w+4,P-10+hh/2+5,L[1],'text-anchor="start"');
  if(o.cell)s+=T(P+w/2,P-10+hh/2+6,o.cell,'font-size="18"');
  return `<svg viewBox="0 0 ${Math.max(W+40,340)} ${H+14}" style="width:100%;height:auto;overflow:visible">${s}</svg>`}

/* L-shape: W x H with a w x h notch cut from bottom-right */
function compSVG(W,H,w,h,o={}){const u=Math.min(290/W,190/H,34),P=40,un=o.unit||'cm',X=i=>P+i*u,Y=j=>P+j*u;let s='';
  const pts=[[0,0],[W,0],[W,H-h],[W-w,H-h],[W-w,H],[0,H]];
  const poly=pp=>pp.map(p=>X(p[0])+','+Y(p[1])).join(' ');
  if(o.split==='h'){s+=`<polygon points="${poly([[0,0],[W,0],[W,H-h],[0,H-h]])}" fill="#f7c948"/><polygon points="${poly([[0,H-h],[W-w,H-h],[W-w,H],[0,H]])}" fill="#7ad0f5"/>`}
  else if(o.split==='v'){s+=`<polygon points="${poly([[0,0],[W-w,0],[W-w,H],[0,H]])}" fill="#f7c948"/><polygon points="${poly([[W-w,0],[W,0],[W,H-h],[W-w,H-h]])}" fill="#7ad0f5"/>`}
  else s+=`<polygon points="${poly(pts)}" fill="${o.fill?'#f7c948':'#fff7e6'}"/>`;
  if(o.grid){for(let i=0;i<=W;i++)for(let j=0;j<=H;j++){}}
  if(o.split==='h')s+=`<line x1="${X(0)}" y1="${Y(H-h)}" x2="${X(W-w)}" y2="${Y(H-h)}" stroke="${INK}" stroke-width="4" stroke-dasharray="8 6"/>`;
  if(o.split==='v')s+=`<line x1="${X(W-w)}" y1="${Y(0)}" x2="${X(W-w)}" y2="${Y(H-h)}" stroke="${INK}" stroke-width="4" stroke-dasharray="8 6"/>`;
  s+=`<polygon points="${poly(pts)}" fill="none" stroke="${o.border?'#f0397e':INK}" stroke-width="${o.border?8:5}" stroke-linejoin="round"/>`;
  const sh=o.show||['t','l','b','r','nh','nv'],lab={t:[X(W/2),Y(0)-8,W],l:[X(0)-6,Y(H/2)+5,H,'text-anchor="end"'],b:[X((W-w)/2),Y(H)+19,W-w],r:[X(W)+6,Y((H-h)/2)+5,H-h,'text-anchor="start"'],nh:[X(W-w/2),Y(H-h)+19,w],nv:[X(W-w)+6,Y(H-h/2)+5,h,'text-anchor="start"']};
  sh.forEach(k=>{const[x,y,v,a]=lab[k];s+=T(x,y,`${v} ${un}`,a||'')});
  return `<svg viewBox="0 0 ${P*2+W*u+70} ${P*2+H*u+10}" style="width:100%;height:auto;overflow:visible">${s}</svg>`}

/* irregular blob on a grid for estimating */
function blob(n,cx,cy,r){let whole=0,part=0,s='';for(let i=0;i<n;i++)for(let j=0;j<n;j++){let ins=0;for(let a=0;a<5;a++)for(let b=0;b<5;b++){const x=i+(a+.5)/5-cx,y=j+(b+.5)/5-cy;if(x*x+y*y<=r*r)ins++}
  const k=ins===25?'w':ins===0?'e':'p';if(k==='w')whole++;if(k==='p')part++;blob.cells.push([i,j,k])}return{whole,part}}

/* ---------- practice generators ---------- */
const Gen12=(()=>{
 const ob=(a,b)=>(Array.isArray(b)?b:[b]);
 const dims=(L)=>{const un=Math.random()<.7?'cm':'m';let l,b;do{l=rnd(L===1?3:4,L===1?9:L===2?14:18);b=rnd(2,L===1?7:L===2?10:12)}while(l===b);return{l,b,un}};
 const perim=L=>{if(L===1&&Math.random()<.25){const s=rnd(3,9);return{type:'perim',kind:'num',html:`A <b>square</b> has sides of <b>${s} cm</b>. What is its <b>perimeter</b>? (cm)${wrap(rectSVG(s,s,{lbl:[`${s} cm`,`${s} cm`]}),300)}`,ans:4*s,explain:`A square has 4 equal sides: 4 × ${s} = <b>${4*s} cm</b>.`}}
  const{l,b,un}=dims(L);return{type:'perim',kind:'num',html:`Find the <b>perimeter</b> of this rectangle. (${un})${wrap(rectSVG(l,b,{unit:un,grid:L<3}),340)}`,ans:2*(l+b),explain:`Perimeter = 2 × (length + breadth) = 2 × (${l} + ${b}) = 2 × ${l+b} = <b>${2*(l+b)} ${un}</b>.`}};
 const area=L=>{const{l,b,un}=dims(L);return{type:'area',kind:'num',html:`Find the <b>area</b> of this rectangle. (${un}²)${wrap(rectSVG(l,b,{unit:un,grid:L<3,fill:1}),340)}`,ans:l*b,explain:`Area = length × breadth = ${l} × ${b} = <b>${l*b} ${un}²</b>. (Count the squares to check!)`}};
 const missP=L=>{const l=rnd(4,L===2?12:16),b=rnd(2,l-1),P=2*(l+b);return{type:'missP',kind:'num',html:`A rectangle has a <b>perimeter of ${P} cm</b> and a <b>length of ${l} cm</b>. What is its <b>breadth</b>? (cm)`,ans:b,explain:`Half the perimeter is length + breadth: ${P} ÷ 2 = ${P/2}. Take away the length: ${P/2} − ${l} = <b>${b} cm</b>.`}};
 const missA=L=>{const l=rnd(3,L===2?10:14),b=rnd(2,L===2?8:12),A=l*b;return{type:'missA',kind:'num',html:`A rectangle has an <b>area of ${A} cm²</b> and a <b>length of ${l} cm</b>. What is its <b>breadth</b>? (cm)`,ans:b,explain:`Area = length × breadth, so breadth = area ÷ length: ${A} ÷ ${l} = <b>${b} cm</b>.`}};
 const comp=(L,which)=>{const W=rnd(6,10),H=rnd(5,8),w=rnd(2,W-3),h=rnd(2,H-3);
  if(which==='P'){const show=L===2?['t','l','b','r','nh','nv']:['t','l','nh','nv'];return{type:'compP',kind:'num',html:`Find the <b>perimeter</b> of this shape. (cm)${wrap(compSVG(W,H,w,h,{show,border:1}),360)}`,ans:2*(W+H),explain:`Work out the missing sides, then add every side. Bottom = ${W} − ${w} = ${W-w}, right side = ${H} − ${h} = ${H-h}. Total: ${W}+${H-h}+${w}+${h}+${W-w}+${H} = <b>${2*(W+H)} cm</b>. (Shortcut: the same as a ${W} by ${H} rectangle!)`}}
  return{type:'compA',kind:'num',html:`Find the <b>area</b> of this shape. (cm²) <br><span class="note">Hint: split it into two rectangles.</span>${wrap(compSVG(W,H,w,h,{show:['t','l','nh','nv'],split:Math.random()<.5?'h':'v'}),360)}`,ans:W*H-w*h,explain:`Split into rectangles: top ${W} × ${H-h} = ${W*(H-h)}, bottom ${W-w} × ${h} = ${(W-w)*h}. Add: ${W*(H-h)} + ${(W-w)*h} = <b>${W*H-w*h} cm²</b>.`}};
 const which=()=>{const D=[['How much <b>fencing</b> goes around a garden?','Perimeter'],['How much <b>carpet</b> covers a floor?','Area'],['How much <b>ribbon</b> goes around a picture frame?','Perimeter'],['How much <b>paint</b> covers a wall?','Area'],['The <b>distance around</b> a shape','Perimeter'],['The <b>space inside</b> a shape','Area'],['How many <b>tiles</b> cover a kitchen floor?','Area'],['How far do you walk <b>around the edge</b> of a field?','Perimeter']];
  const[q,c]=pick(D);const{opts,ans}=mkOpts(c,['Perimeter','Area','Volume'].filter(x=>x!==c));return{type:'which',kind:'mc',html:q,opts,ans,explain:`<b>${c}</b> ${c==='Area'?'measures the flat space inside a shape (cm², m²)':'is the distance around the edge of a shape (cm, m)'}.`}};
 const scale=L=>{const k=pick([2,5,10,20]);if(L<3){const d=rnd(2,9);return{type:'scale',kind:'num',html:`A map scale is <b>1 cm = ${k} m</b>. A path measures <b>${d} cm</b> on the map. How long is the real path? (m)`,ans:d*k,explain:`Each 1 cm is ${k} m: ${d} × ${k} = <b>${d*k} m</b>.`}}
  const l=rnd(2,6),b=rnd(2,5),kk=pick([2,3,5]);return{type:'scale',kind:'num',html:`A room is drawn <b>${l} cm by ${b} cm</b> with the scale <b>1 cm = ${kk} m</b>. What is the real <b>area</b> of the room? (m²)${wrap(rectSVG(l,b,{lbl:[`${l} cm`,`${b} cm`]}),300)}`,ans:l*kk*b*kk,explain:`Real length = ${l} × ${kk} = ${l*kk} m. Real breadth = ${b} × ${kk} = ${b*kk} m. Area = ${l*kk} × ${b*kk} = <b>${l*kk*b*kk} m²</b>.`}};
 const est=()=>{const w=rnd(8,24),p=rnd(6,16);return{type:'est',kind:'num',html:`An irregular shape covers <b>${w} whole squares</b> and <b>${p} part squares</b> on a grid. Estimate its area by counting each part square as <b>half</b>. (squares)`,ans:w+p/2,explain:`${p} part squares ÷ 2 = ${p/2}. Add the whole squares: ${w} + ${p/2} = <b>${w+p/2}</b> squares (an estimate!).`}};
 const G={perim,area,missP,missA,compP:L=>comp(L,'P'),compA:L=>comp(L,'A'),which,scale,est};
 const pools={1:['perim','perim','area','area','which'],2:['perim','area','missP','missA','compP','compA','which'],3:['compP','compA','missP','missA','scale','est','area']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,later,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 const two=(d,draw,info)=>{d.oninput=()=>{draw()};draw()};
 return[
 {t:'PERIMETER: AROUND THE EDGE',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,360px)">length ${sl('sa',2,12,6)}<br>breadth ${sl('sb',2,9,3)}</div></div>`);
  const upd=()=>{const l=+$('#sa',d).value,b=+$('#sb',d).value;$('#gb',d).innerHTML=wrap(rectSVG(l,b,{border:1,grid:false}),360);$('#rv',d).textContent=`${2*(l+b)} cm`;$('#rl',d).innerHTML=`<b>Perimeter</b> = 2 × (length + breadth)<br>= 2 × (${l} + ${b}) = <b>${2*(l+b)} cm</b>`};
  d.oninput=()=>{sfx.click();upd()};upd();
  say("The <b>perimeter</b> is the distance <b>all the way around</b> the edge, like a fence! A rectangle has 2 lengths and 2 breadths, so <b>2 × (length + breadth)</b>. Slide the sizes. A <b>square</b> is a rectangle with 4 equal sides.")}},
 {t:'AREA: COUNT THE SQUARES',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,360px)">length ${sl('sa',2,10,5)}<br>breadth ${sl('sb',2,8,3)}</div></div>`);
  const upd=()=>{const l=+$('#sa',d).value,b=+$('#sb',d).value;$('#gb',d).innerHTML=wrap(rectSVG(l,b,{fill:1}),360);$('#rv',d).innerHTML=`${l*b} cm²`;$('#rl',d).innerHTML=`<b>Area</b> = length × breadth<br>= ${l} × ${b} = <b>${l*b} square cm</b><br><span class="note">${b} rows of ${l} squares</span>`};
  d.oninput=()=>{sfx.click();upd()};upd();
  say("<b>Area</b> is the flat space <b>inside</b> a shape, counted in <b>unit squares</b>. Count every square, or multiply: <b>length × breadth</b>. We write <b>cm²</b> (square centimetres) or <b>m²</b>.")}},
 {t:'PERIMETER OR AREA?',run(){
  let m='p';const l=6,b=4;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['p','PERIMETER (edge)'],['a','AREA (inside)','teal']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(rectSVG(l,b,m==='p'?{border:1,grid:false}:{fill:1}),360);$('#rv',d).textContent=m==='p'?'2 × (6 + 4) = 20 cm':'6 × 4 = 24 cm²';$('#rl',d).innerHTML=m==='p'?'<b>Perimeter</b> = the pink <b>edge</b> (a line). Units: <b>cm</b>':'<b>Area</b> = the yellow <b>inside</b> (a surface). Units: <b>cm²</b>'};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();m=x.dataset.a;upd()});upd();
  say("Same rectangle, two different questions! <b>Perimeter</b> = fence around the edge (cm). <b>Area</b> = carpet inside (cm²). Tap the buttons to switch.")}},
 {t:'COMPOSITE PERIMETER',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,360px)">notch width ${sl('sa',2,5,3)}<br>notch height ${sl('sb',2,4,2)}</div></div>`);
  const W=9,H=7;const upd=()=>{const w=+$('#sa',d).value,h=+$('#sb',d).value;$('#gb',d).innerHTML=wrap(compSVG(W,H,w,h,{border:1,show:['t','l','nh','nv']}),380);$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=`${2*(W+H)} cm`;
   $('#rl',d).innerHTML=`Missing: bottom = ${W} − ${w} = <b>${W-w}</b>, right = ${H} − ${h} = <b>${H-h}</b><br>Add ALL sides: ${W}+${H-h}+${w}+${h}+${W-w}+${H} = <b>${2*(W+H)} cm</b>`};
  d.oninput=()=>{sfx.click();upd()};upd();
  say("A <b>composite</b> shape is made of rectangles. First find the <b>missing sides</b> (use the sides you know), then <b>add every side</b>. Move the notch: did you spot that the perimeter <b>never changes</b>? It's the same as the outer rectangle!")}},
 {t:'COMPOSITE AREA: SPLIT IT',run(){
  let m='h';const W=9,H=7,w=4,h=3;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['h','SPLIT ACROSS'],['v','SPLIT DOWN','teal']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(compSVG(W,H,w,h,{split:m,show:['t','l','nh','nv']}),380);$('#rv',d).style.fontSize='2rem';
   const A=m==='h'?[W*(H-h),(W-w)*h]:[(W-w)*H,w*(H-h)];$('#rv',d).textContent=`${A[0]} + ${A[1]} = ${A[0]+A[1]} cm²`;
   $('#rl',d).innerHTML=m==='h'?`Top: ${W} × ${H-h} = <b>${A[0]}</b><br>Bottom: ${W-w} × ${h} = <b>${A[1]}</b>`:`Left: ${W-w} × ${H} = <b>${A[0]}</b><br>Right: ${w} × ${H-h} = <b>${A[1]}</b>`};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();m=x.dataset.a;upd()});upd();
  say("To find the <b>area</b> of an odd shape, <b>split it into rectangles</b>, find each area, and <b>add</b>. You can cut it more than one way, but the total is <b>always the same</b>! Try both.")}},
 {t:'ESTIMATE AN AREA',run(){
  blob.cells=[];const n=8,r=3.1,cx=4,cy=4,{whole,part}=blob(n,cx,cy,r);let step=0;const u=34;
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['1','WHOLE SQUARES'],['2','PART SQUARES','teal'],['3','ESTIMATE!','cream']])}</div>`);
  const draw=()=>{let s='';blob.cells.forEach(([i,j,k])=>{const fill=(step>=1&&k==='w')?'#f7c948':(step>=2&&k==='p')?'#f78ab8':'#fff7e6';s+=`<rect x="${10+i*u}" y="${10+j*u}" width="${u}" height="${u}" fill="${fill}" stroke="rgba(23,17,31,.3)" stroke-width="1.5"/>`});
   s+=`<circle cx="${10+cx*u}" cy="${10+cy*u}" r="${r*u}" fill="none" stroke="${INK}" stroke-width="5"/>`;$('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 ${n*u+20} ${n*u+20}" style="width:100%;height:auto">${s}</svg>`,340);
   $('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=step===0?'?':step===1?`${whole} whole`:step===2?`${whole} whole + ${part} part`:`≈ ${whole+part/2} squares`;
   $('#rl',d).innerHTML=['Tap the buttons to count.','<b>Yellow</b> squares are completely inside. Count them.','<b>Pink</b> squares are partly covered. Count them.',`Count each part square as <b>half</b>:<br>${whole} + ${part} ÷ 2 = <b>${whole+part/2}</b> square units<br><span class="note">It is an <b>estimate</b>, not an exact area.</span>`][step]};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();step=+x.dataset.a;draw()});draw();
  say("How do you find the area of a <b>curvy</b> shape? <b>Estimate!</b> Count the whole squares, count the part squares, and treat every <b>two part squares as one whole</b>.")}},
 {t:'SCALE DRAWINGS',run(){
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,360px)">scale: 1 cm = <b id="kk">3</b> m<br>drawing length ${sl('sa',1,8,4)}<br>drawing breadth ${sl('sb',1,6,3)}<br>scale ${sl('sk',1,6,3)}</div></div>`);
  const upd=()=>{const l=+$('#sa',d).value,b=+$('#sb',d).value,k=+$('#sk',d).value;$('#kk',d).textContent=k;$('#gb',d).innerHTML=wrap(rectSVG(l,b,{unit:'cm',lbl:[`${l} cm`,`${b} cm`]}),340);$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=`${l*k*b*k} m²`;
   $('#rl',d).innerHTML=`Real length: ${l} × ${k} = <b>${l*k} m</b><br>Real breadth: ${b} × ${k} = <b>${b*k} m</b><br>Real area: ${l*k} × ${b*k} = <b>${l*k*b*k} m²</b>`};
  d.oninput=()=>{sfx.click();upd()};upd();
  say("A <b>scale drawing</b> is a small picture of something big. <b>1 cm = 3 m</b> means every centimetre on the drawing is 3 metres in real life. Multiply each side by the scale <b>first</b>, then find the area!")}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen12.which();const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Is it the <b>edge</b> or the <b>inside</b>?",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You know area from perimeter!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. <b>Perimeter</b> = edge (cm). <b>Area</b> = inside (cm²).",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE DOJO GARDEN FENCE',story:'The dojo rock garden is a rectangle <b>12 m long</b> and <b>7 m wide</b>. Taro wants to put a fence <b>all the way around</b> it. How many <b>metres</b> of fence does he need?',plain:'The dojo rock garden is a rectangle 12 m long and 7 m wide. Taro wants to put a fence all the way around it. How many metres of fence does he need?',ans:38,unit:'m',wrong:'A fence goes around the edge: that is the perimeter, not the area.',
  hint:'Fencing goes <b>around</b> the edge. Use <b>2 × (length + breadth)</b>.',sol:['Fence around the edge means <b>perimeter</b>.','Perimeter = 2 × (12 + 7) = 2 × 19.','2 × 19 = <b>38 m</b> of fence.']},
 {t:'THE TATAMI FLOOR',story:'A training room is shaped like an L. It is a <b>9 m by 7 m</b> rectangle with a <b>4 m by 3 m</b> corner cut out. What is the <b>area</b> of the floor in <b>m²</b>?',plain:'A training room is shaped like an L. It is a 9 m by 7 m rectangle with a 4 m by 3 m corner cut out. What is the area of the floor in square metres?',ans:51,unit:'m²',wrong:'Find the big rectangle first, then take away the missing corner.',
  hint:'Area of the big rectangle <b>minus</b> the area of the cut-out corner.',sol:['Big rectangle: 9 × 7 = <b>63 m²</b>.','Cut-out corner: 4 × 3 = <b>12 m²</b>.','63 − 12 = <b>51 m²</b>.']},
 {t:'THE MISSING SIDE',story:'A rectangular banner has an <b>area of 72 cm²</b> and is <b>9 cm long</b>. How <b>wide</b> is the banner in <b>cm</b>?',plain:'A rectangular banner has an area of 72 cm² and is 9 cm long. How wide is the banner in cm?',ans:8,unit:'cm',wrong:'Area = length × width, so use division to find the width.',
  hint:'Area = length × width. So <b>width = area ÷ length</b>.',sol:['Area = length × width, so 72 = 9 × width.','Width = 72 ÷ 9.','72 ÷ 9 = <b>8 cm</b> wide.']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 const slider2=(draw,o)=>{B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">length ${sl('sa',2,10,5)}<br>breadth ${sl('sb',2,7,3)}</div>`;const u=()=>{draw(+$('#sa').value,+$('#sb').value)};B().oninput=()=>{sfx.click();u()};u()};
 return[
 {t:'WHAT IS PERIMETER?',kj:'周',run(done){
  slider2((l,b)=>{$('#gb').innerHTML=wrap(rectSVG(l,b,{border:1,grid:false}),300);$('#rl').innerHTML=`Walk all the way round: ${l} + ${b} + ${l} + ${b} = <b>${2*(l+b)} cm</b>`});
  say("<b>Perimeter</b> is the distance <b>around</b> the edge, like walking round the outside. Add up <b>all 4 sides</b>. Slide to change the sizes.");
  check(chk('Perimeter measures…',['the distance around','the space inside','how heavy it is'],0,'Perimeter = around the edge.'),done)}},
 {t:'THE PERIMETER SHORTCUT',kj:'周',run(done){
  slider2((l,b)=>{$('#gb').innerHTML=wrap(rectSVG(l,b,{border:1,grid:false}),300);$('#rl').innerHTML=`2 × (${l} + ${b}) = 2 × ${l+b} = <b>${2*(l+b)} cm</b>`});
  say("A rectangle has <b>2 equal lengths</b> and <b>2 equal breadths</b>. So add <b>length + breadth</b>, then <b>double</b> it: <b>2 × (l + b)</b>.");
  check(chk('Perimeter of a 6 cm by 4 cm rectangle?',['20 cm','24 cm','10 cm'],0,'2 × (6 + 4) = 20.'),done)}},
 {t:'COUNT FOR AREA',kj:'面',run(done){
  slider2((l,b)=>{$('#gb').innerHTML=wrap(rectSVG(l,b,{fill:1}),300);$('#rl').innerHTML=`${b} rows of ${l} squares = ${l} × ${b} = <b>${l*b} cm²</b>`});
  say("<b>Area</b> is the space <b>inside</b>. Count the unit squares: it is <b>rows × squares in a row</b>, which is <b>length × breadth</b>.");
  check(chk('Area of a 5 cm by 3 cm rectangle?',['15 cm²','16 cm²','8 cm²'],0,'5 × 3 = 15 square cm.'),done)}},
 {t:'MISSING SIDE',kj:'欠',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:2rem">Area 40 cm², length 8 cm</div><div class="rl" id="rl">Tap a step!</div>${H.ctl?'':''}<div class="ctl"><button class="btn sm" data-s="1">STEP 1</button><button class="btn sm teal" data-s="2">STEP 2</button><button class="btn sm cream" data-s="3">STEP 3</button></div>`;
  const S=['Area = length × breadth, so <b>40 = 8 × ?</b>','Go backwards with <b>division</b>: ? = 40 ÷ 8','40 ÷ 8 = <b>5 cm</b> ✔ (8 × 5 = 40)'];
  B().onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.s-1]};
  say("To find a <b>missing side</b>: area ÷ known side. For perimeter: <b>half the perimeter</b>, then take away the known side. Tap the steps for an example.");
  check(chk('Area 30 cm², length 6 cm. The breadth is…',['5 cm','24 cm','36 cm'],0,'30 ÷ 6 = 5.'),done)}},
 {t:'SPLIT THE SHAPE',kj:'分',run(done){
  let m='h';B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm" data-a="h">SPLIT ACROSS</button><button class="btn sm teal" data-a="v">SPLIT DOWN</button></div>`;
  const W=8,Hh=6,w=3,h=2;const u=()=>{$('#gb').innerHTML=wrap(compSVG(W,Hh,w,h,{split:m,show:['t','l','nh','nv']}),320);const A=m==='h'?[W*(Hh-h),(W-w)*h]:[(W-w)*Hh,w*(Hh-h)];$('#rl').innerHTML=`${A[0]} + ${A[1]} = <b>${A[0]+A[1]} cm²</b> (same either way!)`};
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();m=b.dataset.a;u()};u();
  say("<b>Split</b> an odd shape into <b>rectangles</b> with a dotted line. Find each area, then <b>add</b>. Calculate any missing sides first!");
  check(chk('A shape is split into 12 cm² and 8 cm². The total area is…',['20 cm²','4 cm²','96 cm²'],0,'Add the parts: 12 + 8.'),done)}},
 {t:'ESTIMATE BY COUNTING',kj:'推',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:2rem">14 whole + 10 part</div><div class="rl" id="rl">Part squares: count <b>2 parts = 1 whole</b></div><div class="ctl"><button class="btn sm" data-s="1">HALVE THE PARTS</button><button class="btn sm teal" data-s="2">ADD UP</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sfx.hit();$('#rl').innerHTML=b.dataset.s==='1'?'10 part squares ÷ 2 = <b>5</b>':'14 + 5 = <b>19 squares</b> (an estimate)'};
  say("For a <b>curvy</b> shape, <b>estimate</b>: whole squares + (part squares ÷ 2). It is only an estimate because the parts are not exact.");
  check(chk('8 whole squares and 6 part squares. Estimate?',['11','14','8'],0,'6 ÷ 2 = 3, then 8 + 3 = 11.'),done)}},
 {t:'READ A SCALE',kj:'尺',run(done){
  B().innerHTML=`<div class="bignum" style="font-size:2rem">1 cm = 5 m</div><div class="rl" id="rl">Drawing 4 cm → ?</div><div class="ctl"><button class="btn sm" data-s="1">1 CM</button><button class="btn sm teal" data-s="2">2 CM</button><button class="btn sm cream" data-s="3">4 CM</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sfx.hit();const c=[1,2,4][b.dataset.s-1];$('#rl').innerHTML=`${c} cm × 5 = <b>${c*5} m</b> in real life`};
  say("A <b>scale</b> tells you what each centimetre on the drawing means in real life. <b>Multiply</b> the drawing length by the scale. For an area, multiply <b>each side first</b>, then find the area.");
  check(chk('Scale 1 cm = 5 m. A drawing of 3 cm is really…',['15 m','8 m','3 m'],0,'3 × 5 = 15.'),done)}}
]};

CHAP[12]={learn,problems,gen:Gen12,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Perimeter & area of rectangles'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Missing sides & L-shapes'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Composite shapes, estimates & scale'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{perim:1,area:2,missP:3,missA:3,compP:4,compA:4,which:0,scale:6,est:5},
 lbl:{perim:'PERIMETER',area:'AREA',missP:'MISSING SIDE (PERIMETER)',missA:'MISSING SIDE (AREA)',compP:'COMPOSITE PERIMETER',compA:'COMPOSITE AREA',which:'PERIMETER OR AREA?',scale:'SCALE DRAWINGS',est:'ESTIMATE AREA'}};
window.Gen12=Gen12;
})();
