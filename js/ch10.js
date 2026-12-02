'use strict';
/* ============ CHAPTER 10: POSITION & MOVEMENT ============ */
(()=>{
const CS=30,N=10,OX=34,OY=N*CS+8,W=N*CS+52,Hh=N*CS+44;
const px=x=>OX+x*CS,py=y=>OY-y*CS;
const BIG='<span class="bignum" style="font-size:2.4rem;-webkit-text-stroke-width:5px">';
const cp=(x,y)=>`(${x}, ${y})`;

/* grid drawing: shapes, mirror line, dots, clickable points */
function gridSVG(o={}){
  let s='';for(let i=0;i<=N;i++){s+=`<line x1="${px(i)}" y1="${py(0)}" x2="${px(i)}" y2="${py(N)}" stroke="rgba(23,17,31,.18)" stroke-width="1.5"/><line x1="${px(0)}" y1="${py(i)}" x2="${px(N)}" y2="${py(i)}" stroke="rgba(23,17,31,.18)" stroke-width="1.5"/>`;
    s+=`<text x="${px(i)}" y="${py(0)+18}" font-size="12" font-weight="800" text-anchor="middle" fill="#17111f">${i}</text>`;if(i>0)s+=`<text x="${px(0)-10}" y="${py(i)+4}" font-size="12" font-weight="800" text-anchor="end" fill="#17111f">${i}</text>`}
  s+=`<line x1="${px(0)}" y1="${py(0)}" x2="${px(N)+6}" y2="${py(0)}" stroke="#17111f" stroke-width="4"/><line x1="${px(0)}" y1="${py(0)}" x2="${px(0)}" y2="${py(N)-6}" stroke="#17111f" stroke-width="4"/><text x="${px(N)+14}" y="${py(0)+4}" font-size="13" font-weight="900" fill="#f0397e">x</text><text x="${px(0)}" y="${py(N)-12}" font-size="13" font-weight="900" text-anchor="middle" fill="#f0397e">y</text>`;
  if(o.mirror){const m=o.mirror;s+=m.v!=null?`<line x1="${px(m.v)}" y1="${py(0)}" x2="${px(m.v)}" y2="${py(N)}" stroke="#2b9fe3" stroke-width="5" stroke-dasharray="9 6"/>`:`<line x1="${px(0)}" y1="${py(m.h)}" x2="${px(N)}" y2="${py(m.h)}" stroke="#2b9fe3" stroke-width="5" stroke-dasharray="9 6"/>`}
  (o.links||[]).forEach(([a,b])=>{s+=`<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${px(b[0])}" y2="${py(b[1])}" stroke="#17111f" stroke-width="2" stroke-dasharray="3 5"/>`});
  (o.shapes||[]).forEach(sh=>{s+=`<polygon points="${sh.pts.map(p=>px(p[0])+','+py(p[1])).join(' ')}" fill="${sh.fill||'#fbc92e'}" fill-opacity="${sh.op??.9}" stroke="#17111f" stroke-width="3.5" stroke-linejoin="round" ${sh.dash?'stroke-dasharray="8 6"':''}/>`;
    (sh.names||[]).forEach((n,i)=>{const p=sh.pts[i];s+=`<text x="${px(p[0])+8}" y="${py(p[1])-8}" font-size="13" font-weight="900" fill="#17111f" stroke="#fff7e6" stroke-width="3" paint-order="stroke">${n}</text>`})});
  (o.cross||[]).forEach(c=>{s+=`<line x1="${px(c.x)}" y1="${py(c.x*0+c.y)}" x2="${px(c.x)}" y2="${py(0)}" stroke="#f0397e" stroke-width="3" stroke-dasharray="5 5"/><line x1="${px(c.x)}" y1="${py(c.y)}" x2="${px(0)}" y2="${py(c.y)}" stroke="#2b9fe3" stroke-width="3" stroke-dasharray="5 5"/>`});
  (o.dots||[]).forEach(d=>{s+=`<circle cx="${px(d.x)}" cy="${py(d.y)}" r="9" fill="${d.c||'#f0397e'}" stroke="#17111f" stroke-width="3.5"/>`+(d.l?`<text x="${px(d.x)+12}" y="${py(d.y)-10}" font-size="13" font-weight="900" fill="#17111f" stroke="#fff7e6" stroke-width="3" paint-order="stroke">${d.l}</text>`:'')});
  if(o.click){for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)s+=`<circle class="gp" data-x="${x}" data-y="${y}" cx="${px(x)}" cy="${py(y)}" r="13" fill="transparent" style="cursor:pointer"/>`}
  return `<svg viewBox="0 0 ${W} ${Hh}" class="cgrid" style="width:100%;height:auto;background:#fff7e6;border:4px solid #17111f;border-radius:14px">${s}</svg>`}
const box=(svg,sm)=>`<div class="angbox ${sm?'sm':''}" style="${sm?'':'width:min(92vw,360px)'}">${svg}</div>`;
const T0=[[1,1],[3,1],[1,4]];
const rotCW=(p,c,k)=>{let [dx,dy]=[p[0]-c[0],p[1]-c[1]];for(let i=0;i<((k%4)+4)%4;i++)[dx,dy]=[dy,-dx];return[c[0]+dx,c[1]+dy]};
const SQ=['A','B','C'];

/* ---------- practice generators ---------- */
const Gen10=(()=>{
  const coord=L=>{let x,y;do{x=rnd(1,L===1?6:9);y=rnd(1,L===1?6:9)}while(x===y);const{opts,ans}=mkOpts(cp(x,y),[cp(y,x),cp(x,Math.min(10,y+1)),cp(Math.min(10,x+1),y),cp(Math.max(0,x-1),y)]);
    return{type:'coord',kind:'mc',html:`What are the <b>coordinates</b> of the pink dot?${box(gridSVG({dots:[{x,y}]}),true)}`,opts,ans,explain:`Go <b>across</b> to ${x}, then <b>up</b> to ${y}: <b>${cp(x,y)}</b>. (x first, then y)`}};
  const axis=()=>{let x,y;do{x=rnd(1,9);y=rnd(1,9)}while(x===y);const wantY=Math.random()<.5;const c=String(wantY?y:x);const{opts,ans}=mkOpts(c,[String(wantY?x:y),String(x+y),String(Math.abs(x-y))]);
    return{type:'axis',kind:'mc',html:`In the point <b>${cp(x,y)}</b>, which number is the <b>${wantY?'y':'x'}-coordinate</b>?`,opts,ans,explain:`Coordinates are written (x, y). The ${wantY?'y':'x'}-coordinate is the ${wantY?'second':'first'} number: <b>${c}</b>.`}};
  const trans=L=>{const x=rnd(2,6),y=rnd(2,6);let dx=rnd(1,4),dy=rnd(1,4),rx='right',ry='up';if(L>1){if(Math.random()<.5){dx=-dx;rx='left'}if(Math.random()<.5){dy=-dy;ry='down'}}
    if(x+dx<0){dx=-dx;rx='right'}if(y+dy<0){dy=-dy;ry='up'}
    const nx=x+dx,ny=y+dy;const{opts,ans}=mkOpts(cp(nx,ny),[cp(x+dy,y+dx),cp(nx,y),cp(x,ny),cp(x-dx,y-dy)].filter(s=>!/-/.test(s)));
    return{type:'trans',kind:'mc',html:`The point <b>${cp(x,y)}</b> is <b>translated</b> ${Math.abs(dx)} ${rx} and ${Math.abs(dy)} ${ry}. Where does it land?`,opts,ans,explain:`${rx} changes x: ${x} ${dx>0?'+':'−'} ${Math.abs(dx)} = ${nx}. ${ry} changes y: ${y} ${dy>0?'+':'−'} ${Math.abs(dy)} = ${ny}. New point <b>${cp(nx,ny)}</b>.`}};
  const refl=L=>{const vert=L===1||Math.random()<.5,m=rnd(3,5);let x=rnd(1,m-1),y=rnd(1,m-1);if(!vert){[x,y]=[rnd(1,9),rnd(1,m-1)]}
    const r=vert?[2*m-x,y]:[x,2*m-y];const o=[cp(x,y),vert?cp(x,2*m-y):cp(2*m-x,y),cp(y,x),cp(r[0]+1,r[1])];const{opts,ans}=mkOpts(cp(...r),o);
    return{type:'refl',kind:'mc',html:`Reflect the point <b>${cp(x,y)}</b> in the ${vert?'vertical':'horizontal'} mirror line <b>${vert?'x':'y'} = ${m}</b>.${box(gridSVG({mirror:vert?{v:m}:{h:m},dots:[{x,y}]}),true)}`,opts,ans,explain:`${x===r[0]&&!vert?'':''}The point is ${vert?m-x:m-y} from the mirror, so its image is ${vert?m-x:m-y} on the <i>other</i> side: ${vert?`x = ${m} + ${m-x} = ${r[0]}`:`y = ${m} + ${m-y} = ${r[1]}`}. Image <b>${cp(...r)}</b>.`}};
  const rot=L=>{const T=L===1?[['A <b>quarter turn</b> is how many degrees?','90°',['180°','45°','270°']],['A <b>half turn</b> is how many degrees?','180°',['90°','360°','270°']],['A <b>full turn</b> is how many degrees?','360°',['180°','90°','270°']],['A <b>three-quarter turn</b> is how many degrees?','270°',['90°','180°','360°']]]
    :[['A rotation of <b>270°</b> is the same as a…','three-quarter turn',['quarter turn','half turn','full turn']],['A rotation of <b>180°</b> is the same as a…','half turn',['quarter turn','three-quarter turn','full turn']],['You rotate a shape <b>90° clockwise twice</b>. How many degrees in total?','180°',['90°','270°','360°']],['You rotate a shape <b>a half turn twice</b>. It ends up…','back where it started',['upside down','turned a quarter','flipped over']]];
    const[q,c,o]=pick(T);const{opts,ans}=mkOpts(c,o);return{type:'rot',kind:'mc',html:q,opts,ans,explain:`A full turn is 360°. Quarter = 90°, half = 180°, three-quarter = 270°. Answer: <b>${c}</b>.`}};
  const which=()=>{const D=[['A shape <b>slides</b> 3 squares right. It does not turn or flip.','Translation'],['A shape is <b>flipped</b> like its mirror image.','Reflection'],['A shape <b>turns</b> around a fixed point.','Rotation'],['Every side of a shape gets <b>3 times longer</b>.','Enlargement'],['Every side of a shape is <b>divided by 2</b>.','Reduction']];
    const[q,c]=pick(D),all=['Translation','Reflection','Rotation','Enlargement','Reduction'];const{opts,ans}=mkOpts(c,all.filter(x=>x!==c));
    return{type:'which',kind:'mc',html:`${q}<br>What is this movement called?`,opts,ans,explain:`<b>${c}</b>: ${{Translation:'slides without turning',Reflection:'flips over a mirror line',Rotation:'turns around a centre',Enlargement:'makes every side longer by the same factor',Reduction:'makes every side shorter by the same factor'}[c]}.`}};
  const scale=L=>{const k=rnd(2,5),n=rnd(2,6);
    if(L===1)return{type:'scale',kind:'num',html:`A banner side is <b>${n} cm</b>. It is <b>enlarged ×${k}</b>. How long is the side now? (cm)`,ans:n*k,explain:`Enlarge means multiply: ${n} × ${k} = <b>${n*k} cm</b>.`};
    if(L===2)return{type:'scale',kind:'num',html:`A flag side is <b>${n*k} cm</b>. It is <b>reduced ÷${k}</b>. How long is the side now? (cm)`,ans:n,explain:`Reduce means divide: ${n*k} ÷ ${k} = <b>${n} cm</b>.`};
    return{type:'scale',kind:'num',html:`A side grows from <b>${n} cm</b> to <b>${n*k} cm</b>. What is the <b>scale factor</b>?`,ans:k,explain:`${n*k} ÷ ${n} = <b>${k}</b>, so it was enlarged ×${k}.`}};
  const G={coord,axis,trans,refl,rot,which,scale};
  const pools={1:['coord','coord','axis','trans','which','rot'],2:['coord','trans','refl','which','rot','scale'],3:['trans','refl','refl','rot','scale','which','coord']};
  return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,sc,later,lock,finish}=H;return[
 {t:'X FIRST, THEN Y',run(){
  let pt=[3,2];const d=sc(`<div id="gb">${box(gridSVG({click:1}))}</div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div></div>`);
  const upd=()=>{$('#gb',d).innerHTML=box(gridSVG({click:1,cross:[{x:pt[0],y:pt[1]}],dots:[{x:pt[0],y:pt[1],l:cp(...pt)}]}));$('#rv',d).textContent=cp(...pt);$('#rl',d).innerHTML=`<b style="color:var(--red-d)">x = ${pt[0]}</b>: walk <b>across</b> ${pt[0]}<br><b style="color:#1668a8">y = ${pt[1]}</b>: then climb <b>up</b> ${pt[1]}`};
  d.addEventListener('click',e=>{const c=e.target.closest('.gp');if(!c)return;sfx.hit();pt=[+c.dataset.x,+c.dataset.y];upd()});upd();
  say("Every point has two numbers, its <b>coordinates</b>. They go in the order <b>(x, y)</b>. Walk <b>along the corridor</b> first (x), then <b>up the stairs</b> (y). Tap any point on the grid!")}},

 {t:'PLOT THE POINT',run(){
  const T=[[rnd(1,9),rnd(1,9)],[rnd(1,9),rnd(1,9)],[rnd(1,9),rnd(1,9)]];let k=0,wrong=null,ok=false;
  const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="tg"></div><div class="bignum" id="rv"></div></div>`);
  const upd=()=>{$('#gb',d).innerHTML=box(gridSVG({click:1,dots:wrong?[{x:wrong[0],y:wrong[1],c:'#2b9fe3',l:cp(...wrong)}]:[]}));$('#tg',d).innerHTML=k<3?`🎯 Tap the point <b>${cp(...T[k])}</b>`:'🏆 All three plotted!';$('#rv',d).textContent=k<3?cp(...T[k]):'✔'};
  d.addEventListener('click',e=>{const c=e.target.closest('.gp');if(!c||k>=3||ok)return;const p=[+c.dataset.x,+c.dataset.y];if(p[0]===T[k][0]&&p[1]===T[k][1]){ok=true;wrong=null;sfx.ok();confetti();$('#gb',d).innerHTML=box(gridSVG({click:1,dots:[{x:p[0],y:p[1],l:cp(...p)}]}));say(`✅ <b>${cp(...p)}</b>: ${p[0]} across, ${p[1]} up!`,'wow');setTimeout(()=>{k++;ok=false;upd();if(k<3)say(`Next: plot <b>${cp(...T[k])}</b>. Remember <b>x first</b>!`);else{say("All three plotted! You are a map master. 🥋",'wow');sfx.win()}},1300)}else{sfx.bad();wrong=p;upd();say(`That is ${cp(...p)}. You need <b>${T[k][0]} across</b> and <b>${T[k][1]} up</b>. Try again!`,'dizzy')}});upd();
  say(`Now <b>you</b> plot points! Find <b>${cp(...T[0])}</b>: go <b>across ${T[0][0]}</b> then <b>up ${T[0][1]}</b>.`)}},

 {t:'SLIDE: TRANSLATION',run(){
  let dx=0,dy=0;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['u','▲ UP'],['d','▼ DOWN','teal'],['l','◀ LEFT','cream'],['r','RIGHT ▶'],['z','RESET','cream']])}</div>`);
  const upd=()=>{const img=T0.map(p=>[p[0]+dx,p[1]+dy]);$('#gb',d).innerHTML=box(gridSVG({shapes:[{pts:T0,fill:'#fbc92e',op:.35,dash:1,names:['A','B','C']},{pts:img,fill:'#f78ab8',names:["A'","B'","C'"]}],links:T0.map((p,i)=>[p,img[i]])}));
    $('#rv',d).style.fontSize='2.2rem';$('#rv',d).textContent=`${Math.abs(dx)} right, ${Math.abs(dy)} up`;$('#rl',d).innerHTML=`A ${cp(1,1)} → A' <b>${cp(1+dx,1+dy)}</b><br>Same shape, same size, same way up!`};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.click();const a=b.dataset.a;if(a==='u')dy=Math.min(6,dy+1);if(a==='d')dy=Math.max(-0,dy-1);if(a==='r')dx=Math.min(6,dx+1);if(a==='l')dx=Math.max(0,dx-1);if(a==='z')dx=dy=0;upd()});upd();
  say("A <b>translation</b> slides a shape. It moves <b>right/left</b> (x changes) and <b>up/down</b> (y changes). It <b>does not turn, flip or change size</b>. Move the pink shape and watch the coordinates of A!")}},

 {t:'FLIP: REFLECTION',run(){
  let m=4,vert=true;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl"></div>${ctl([['-','◀ MIRROR ▼','cream'],['+','MIRROR ▶ ▲'],['t','VERTICAL ⇄ HORIZONTAL','teal']])}</div>`);
  const upd=()=>{const img=T0.map(p=>vert?[2*m-p[0],p[1]]:[p[0],2*m-p[1]]);$('#gb',d).innerHTML=box(gridSVG({mirror:vert?{v:m}:{h:m},shapes:[{pts:T0,names:['A','B','C']},{pts:img,fill:'#f78ab8',names:["A'","B'","C'"]}],links:T0.map((p,i)=>[p,img[i]])}));
    $('#rl',d).innerHTML=`Mirror line: <b>${vert?'x':'y'} = ${m}</b><br>A ${cp(1,1)} is <b>${Math.abs(m-(vert?1:1))}</b> from the mirror, so A' is <b>${Math.abs(m-1)}</b> on the other side: <b>${cp(...img[0])}</b>`};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.click();const a=b.dataset.a;if(a==='-')m=Math.max(2,m-1);if(a==='+')m=Math.min(5,m+1);if(a==='t')vert=!vert;upd()});upd();
  say("A <b>reflection</b> flips a shape over a <b>mirror line</b> to make a mirror image. Every point is the <b>same distance from the mirror</b>, just on the <b>other side</b>. Move the mirror and see what happens!")}},

 {t:'TURN: ROTATION',run(){
  let k=0;const C=[5,5],S0=[[5,5],[8,5],[5,7]];const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['1','¼ TURN ↻'],['-1','¼ TURN ↺','cream'],['2','½ TURN','teal'],['0','RESET','cream']])}</div>`);
  const upd=()=>{const img=S0.map(p=>rotCW(p,C,k));$('#gb',d).innerHTML=box(gridSVG({shapes:[{pts:S0,fill:'#fbc92e',op:.35,dash:1},{pts:img,fill:'#f78ab8'}],dots:[{x:5,y:5,c:'#2b9fe3',l:'centre'}]}));const deg=((k%4)+4)%4*90;
    $('#rv',d).textContent=deg+'°';$('#rl',d).innerHTML=`${['No turn','A quarter turn clockwise','A half turn','A three-quarter turn clockwise'][((k%4)+4)%4]}<br>Turned around the <b>centre</b> (5, 5). Same size, same shape!`};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();const a=+b.dataset.a;k=a===0?0:k+a;upd()});upd();
  say("A <b>rotation</b> turns a shape around a fixed <b>centre of rotation</b> (the blue dot). You say the <b>angle</b> and the <b>direction</b>: clockwise ↻ or anticlockwise ↺. A quarter turn is 90°, a half turn is 180°.")}},

 {t:'ENLARGE AND REDUCE',run(){
  let k=2;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['1','×1','cream'],['2','×2'],['3','×3','teal'],['4','×4']])}</div>`);
  const upd=()=>{const img=[[1,1],[1+k,1],[1,1+2*k]];$('#gb',d).innerHTML=box(gridSVG({shapes:[{pts:[[1,1],[2,1],[1,3]],fill:'#fbc92e',op:.35,dash:1},{pts:img,fill:'#f78ab8'}]}));$('#rv',d).textContent='×'+k;
    $('#rl',d).innerHTML=`Base: 1 × ${k} = <b>${k}</b><br>Height: 2 × ${k} = <b>${2*k}</b><br><span class="note">Go back with <b>÷ ${k}</b> (reduction)</span>`};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();k=+b.dataset.a;upd()});upd();
  say("An <b>enlargement</b> multiplies <b>every side</b> by the same <b>scale factor</b>. A <b>reduction</b> divides. They are <b>opposites</b>: ×3 then ÷3 gets you back home!")}},

 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen10.coord(1);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Read the coordinates. <b>Across first</b>, then up!",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You can read coordinates!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. <b>Across (x)</b> first, then <b>up (y)</b>!",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE SHURIKEN SLIDE',story:'A shuriken sits at <b>(3, 2)</b>. It is <b>translated 4 units right</b> and <b>5 units up</b>. What is its NEW <b>y-coordinate</b>?',plain:'A shuriken sits at (3, 2). It is translated 4 units right and 5 units up. What is its new y-coordinate?',ans:7,unit:'',wrong:'Up and down change the y-coordinate (the second number).',
  hint:'Moving <b>up</b> changes the <b>y</b> number. Start with y = 2.',sol:['Moving right 4 changes x: 3 + 4 = 7.','Moving up 5 changes y: <b>2 + 5 = 7</b>.','The shuriken lands at (7, 7), so the new y-coordinate is <b>7</b>.']},
 {t:'THE MIRROR DOJO',story:'Point A is at <b>(2, 5)</b>. The mirror line is the vertical line <b>x = 6</b>. What is the <b>x-coordinate</b> of the reflection of A?',plain:'Point A is at (2, 5). The mirror line is the vertical line x = 6. What is the x-coordinate of the reflection of A?',ans:10,unit:'',wrong:'Find how far A is from the mirror, then go the same distance on the other side.',
  hint:'How far is x = 2 from the mirror at x = 6? Go that far again on the <b>other</b> side.',sol:['A is 6 − 2 = <b>4</b> units from the mirror line.','The image is 4 units on the other side: 6 + 4.','6 + 4 = <b>10</b>. A\' is at (10, 5).']},
 {t:'THE BIG BANNER',story:'A banner is <b>6 cm</b> long and <b>4 cm</b> tall. It is <b>enlarged with a scale factor of 3</b>. How long is the new banner in <b>cm</b>?',plain:'A banner is 6 cm long and 4 cm tall. It is enlarged with a scale factor of 3. How long is the new banner in cm?',ans:18,unit:'cm',wrong:'Enlarge means multiply every side by the scale factor.',
  hint:'Multiply the <b>length</b> by the scale factor <b>3</b>.',sol:['Enlargement multiplies every side by 3.','Length: 6 × 3.','6 × 3 = <b>18 cm</b> long. (Height: 4 × 3 = 12 cm.)']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();return[
 {t:'X FIRST, THEN Y',kj:'+',run(done){
  let pt=[4,7];B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div>`;
  const upd=()=>{$('#gb').innerHTML=box(gridSVG({click:1,cross:[{x:pt[0],y:pt[1]}],dots:[{x:pt[0],y:pt[1]}]}),true);$('#rl').innerHTML=`${cp(...pt)}: <b>${pt[0]}</b> across, <b>${pt[1]}</b> up`};
  B().onclick=e=>{const c=e.target.closest('.gp');if(c){sfx.hit();pt=[+c.dataset.x,+c.dataset.y];upd()}};upd();
  say("Coordinates are <b>(x, y)</b>. <b>x</b> = how far <b>across</b> (the corridor). <b>y</b> = how far <b>up</b> (the stairs). Tap the grid and watch!");
  check(chk('In (4, 7), the x-coordinate is…',['4','7','11'],0,'x is the FIRST number.'),done)}},
 {t:'PLOT A POINT',kj:'+',run(done){
  let hit=false;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl">🎯 Tap <b>(5, 3)</b></div>`;
  const draw=(p)=>{$('#gb').innerHTML=box(gridSVG({click:1,dots:p?[{x:p[0],y:p[1],l:cp(...p)}]:[]}),true)};draw();
  B().onclick=e=>{const c=e.target.closest('.gp');if(!c)return;const p=[+c.dataset.x,+c.dataset.y];draw(p);if(p[0]===5&&p[1]===3&&!hit){hit=true;sfx.win();confetti();say("🎯 Yes! 5 across and 3 up.",'wow');$('#rl').innerHTML='✅ <b>(5, 3)</b>'}else if(!hit){sfx.bad();$('#rl').innerHTML=`That is ${cp(...p)}. Need <b>5 across</b>, <b>3 up</b>.`}};
  say("Plot <b>(5, 3)</b>: start at <b>0</b>, go <b>across 5</b>, then <b>up 3</b>. Tap the spot.");
  check(chk('The point (2, 6) is…',['2 across, 6 up','6 across, 2 up','2 up, 6 across then back'],0,'x first: across 2, then up 6.'),done)}},
 {t:'SLIDE: TRANSLATE',kj:'+',run(done){
  let dx=0,dy=0;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm" data-a="u">▲</button><button class="btn sm teal" data-a="d">▼</button><button class="btn sm cream" data-a="l">◀</button><button class="btn sm" data-a="r">▶</button></div>`;
  const upd=()=>{const img=T0.map(p=>[p[0]+dx,p[1]+dy]);$('#gb').innerHTML=box(gridSVG({shapes:[{pts:T0,fill:'#fbc92e',op:.35,dash:1},{pts:img,fill:'#f78ab8'}]}),true);$('#rl').innerHTML=`A: ${cp(1,1)} → <b>${cp(1+dx,1+dy)}</b>`};
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.click();const a=b.dataset.a;if(a==='u')dy=Math.min(5,dy+1);if(a==='d')dy=Math.max(0,dy-1);if(a==='r')dx=Math.min(5,dx+1);if(a==='l')dx=Math.max(0,dx-1);upd()};upd();
  say("To <b>slide</b> a shape, add to x for <b>right</b> and add to y for <b>up</b>. The shape stays the same size and faces the same way.");
  check(chk('(2, 2) slides 3 right. The new point is…',['(5, 2)','(2, 5)','(5, 5)'],0,'Right changes x only: 2 + 3 = 5.'),done)}},
 {t:'FLIP: REFLECT',kj:'+',run(done){
  let m=4;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm cream" data-a="-">◀ MIRROR</button><button class="btn sm" data-a="+">MIRROR ▶</button></div>`;
  const upd=()=>{const img=T0.map(p=>[2*m-p[0],p[1]]);$('#gb').innerHTML=box(gridSVG({mirror:{v:m},shapes:[{pts:T0},{pts:img,fill:'#f78ab8'}],links:T0.map((p,i)=>[p,img[i]])}),true);$('#rl').innerHTML=`Mirror <b>x = ${m}</b>: A is ${m-1} away, A' is ${m-1} away on the other side`};
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.click();m=b.dataset.a==='-'?Math.max(2,m-1):Math.min(5,m+1);upd()};upd();
  say("A <b>reflection</b> makes a mirror image. Each point is <b>the same distance from the mirror line</b>, on the <b>other</b> side. The dotted lines are the same length!");
  check(chk('A point is 2 squares from the mirror line. Its image is…',['2 squares away on the other side','2 squares away on the same side','4 squares away on the same side'],0,'Same distance, other side.'),done)}},
 {t:'TURN: ROTATE',kj:'+',run(done){
  let k=0;const C=[5,5],S0=[[5,5],[8,5],[5,7]];B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm" data-a="1">¼ TURN ↻</button><button class="btn sm cream" data-a="-1">¼ TURN ↺</button></div>`;
  const upd=()=>{const img=S0.map(p=>rotCW(p,C,k));$('#gb').innerHTML=box(gridSVG({shapes:[{pts:S0,fill:'#fbc92e',op:.35,dash:1},{pts:img,fill:'#f78ab8'}],dots:[{x:5,y:5,c:'#2b9fe3'}]}),true);$('#rl').innerHTML=`Turned <b>${((k%4)+4)%4*90}°</b> clockwise around the blue dot`};
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();k+=+b.dataset.a;upd()};upd();
  say("A <b>rotation</b> spins the shape around a <b>fixed centre</b> (blue dot). One quarter turn = 90°. Press the buttons to spin it!");
  check(chk('A half turn is…',['180°','90°','360°'],0,'Half of 360° is 180°.'),done)}},
 {t:'BIGGER, SMALLER',kj:'+',run(done){
  let k=2;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="ctl"><button class="btn sm cream" data-a="1">×1</button><button class="btn sm" data-a="2">×2</button><button class="btn sm teal" data-a="3">×3</button><button class="btn sm" data-a="4">×4</button></div>`;
  const upd=()=>{$('#gb').innerHTML=box(gridSVG({shapes:[{pts:[[1,1],[2,1],[1,3]],fill:'#fbc92e',op:.35,dash:1},{pts:[[1,1],[1+k,1],[1,1+2*k]],fill:'#f78ab8'}]}),true);$('#rl').innerHTML=`Every side × ${k}: base <b>${k}</b>, height <b>${2*k}</b>`};
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();k=+b.dataset.a;upd()};upd();
  say("<b>Enlarge</b> = multiply <b>every side</b> by the scale factor. <b>Reduce</b> = divide every side. Try ×1, ×2, ×3, ×4.");
  check(chk('Every side is enlarged ×3. A 4 cm side becomes…',['12 cm','7 cm','3 cm'],0,'4 × 3 = 12.'),done)}},
 {t:'WHICH MOVE?',kj:'+',run(done){
  const A=[[1,1],[3,1],[1,3]];B().innerHTML=`<div class="ctl" style="align-items:flex-start;gap:10px">${[['SLIDE',A.map(p=>[p[0]+4,p[1]+2]),{}],['FLIP',A.map(p=>[10-p[0],p[1]]),{mirror:{v:5}}],['TURN',A.map(p=>rotCW(p,[1,1],1)),{dots:[{x:1,y:1,c:'#2b9fe3'}]}]].map(([n,img,o])=>`<div style="text-align:center;width:min(30vw,170px)">${box(gridSVG({shapes:[{pts:A,fill:'#fbc92e',op:.4,dash:1},{pts:img,fill:'#f78ab8'}],...o}),true).replace('angbox sm','angbox sm" style="width:100%')}<div class="rl" style="margin:4px auto"><b>${n}</b></div></div>`).join('')}</div>`;
  say("Three moves, three names: <b>slide = translation</b>, <b>flip = reflection</b>, <b>turn = rotation</b>. Look at how the pink shape moved each time.");
  check(chk('A shape turns around a point. That is a…',['rotation','translation','reflection'],0,'Turn = rotation.'),done)}}
]};

CHAP[10]={learn,problems,gen:Gen10,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Coordinates & move names'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Slides, flips & turns'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Reflections & scale factors'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{coord:0,axis:0,trans:2,refl:3,rot:4,which:6,scale:5},
 lbl:{coord:'READ COORDINATES',axis:'X AND Y',trans:'TRANSLATION',refl:'REFLECTION',rot:'ROTATION',which:'WHICH MOVE?',scale:'ENLARGE & REDUCE'}};
window.Gen10=Gen10;
})();
