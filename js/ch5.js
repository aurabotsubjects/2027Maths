'use strict';
/* ============ CHAPTER 5: TABLES & LINE GRAPHS ============ */
(()=>{
const INK='#17111f';
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const sl=(id,min,max,v,st=1)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}">`;
const wrap=(h,w)=>`<div class="angbox" style="width:min(94vw,${w||420}px);background:#fff7e6;padding:10px">${h}</div>`;
const MON=['Jan','Feb','Mar','Apr','May','Jun'],DAY=['Mon','Tue','Wed','Thu','Fri'];
/* table */
function tbl(head,rows,hl){const th=t=>`<th style="background:#17111f;color:#fff7e6;padding:6px 10px;font-weight:900">${t}</th>`;
 return `<table style="border-collapse:collapse;margin:0 auto;font-weight:900;font-size:1.05rem"><tr>${head.map(th).join('')}</tr>${rows.map((r,i)=>`<tr>${r.map((c,j)=>`<td style="border:3px solid ${INK};padding:6px 12px;text-align:center;background:${hl&&hl[0]===i&&(hl[1]===undefined||hl[1]===j)?'#ffe27a':'#fff'}">${c}</td>`).join('')}</tr>`).join('')}</table>`}
/* line graph */
function line(vals,labs,o={}){const W=380,H=230,L=46,B=34,T=14,R=14,mx=o.max||Math.ceil(Math.max(...vals)/ (o.step||10))*(o.step||10)+(o.step||10)*0,st=o.step||mx/5;let s='';
 const X=i=>L+(W-L-R)*i/(vals.length-1),Y=v=>T+(H-T-B)*(1-v/mx);
 for(let v=0;v<=mx+1e-9;v+=st){s+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#d9cdb4" stroke-width="1.5"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end" font-family="Arial" font-weight="900" font-size="11" fill="${INK}">${v}</text>`}
 s+=`<line x1="${L}" x2="${L}" y1="${T}" y2="${H-B}" stroke="${INK}" stroke-width="3"/><line x1="${L}" x2="${W-R}" y1="${H-B}" y2="${H-B}" stroke="${INK}" stroke-width="3"/>`;
 labs.forEach((l,i)=>s+=`<text x="${X(i)}" y="${H-B+16}" text-anchor="middle" font-family="Arial" font-weight="900" font-size="12" fill="${INK}">${l}</text>`);
 s+=`<polyline points="${vals.map((v,i)=>X(i)+','+Y(v)).join(' ')}" fill="none" stroke="#f0397e" stroke-width="4.5" stroke-linejoin="round"/>`;
 vals.forEach((v,i)=>{const h=o.hl&&o.hl.includes(i);if(h)s+=`<line x1="${L}" x2="${X(i)}" y1="${Y(v)}" y2="${Y(v)}" stroke="#2a9d8f" stroke-width="3" stroke-dasharray="5 4"/><line x1="${X(i)}" x2="${X(i)}" y1="${Y(v)}" y2="${H-B}" stroke="#2a9d8f" stroke-width="3" stroke-dasharray="5 4"/>`;s+=`<circle cx="${X(i)}" cy="${Y(v)}" r="${h?8:6}" fill="${h?'#fbc92e':'#fff'}" stroke="${INK}" stroke-width="3.5"/>`;if(o.show)s+=`<text x="${X(i)}" y="${Y(v)-12}" text-anchor="middle" font-family="Arial" font-weight="900" font-size="12" fill="#d6246e">${v}</text>`});
 if(o.yl)s+=`<text x="4" y="10" font-family="Arial" font-weight="900" font-size="11" fill="${INK}">${o.yl}</text>`;
 return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${s}</svg>`}

const Gen5=(()=>{
 const R=rnd;
 const data=(n,lo,hi,st)=>Array.from({length:n},()=>R(lo/st,hi/st)*st);
 const lookup=L=>{const sh=['Cats','Dogs','Birds','Fish'],pet=pick(['Class A','Class B','Class C']),v=data(4,L===1?10:100,L===1?60:900,L===1?5:10),k=R(0,3);
  return{type:'lookup',kind:'num',html:`${tbl(['Pet','Number'],sh.map((a,i)=>[a,v[i]]))}<br>How many <b>${sh[k].toLowerCase()}</b> are there?`,ans:v[k],explain:`Find the row for ${sh[k]}: the number is <b>${v[k]}</b>.`}};
 const tot=L=>{const v=data(3,L===1?20:100,L===1?90:900,L===1?10:10);const nm=['Mon','Tue','Wed'];const k=R(0,1);
  if(k===0)return{type:'tot',kind:'num',html:`${tbl(['Day','Visitors'],nm.map((a,i)=>[a,nf(v[i])]))}<br>How many visitors came <b>altogether</b>?`,ans:v[0]+v[1]+v[2],explain:`Add all rows: ${v.map(nf).join(' + ')} = <b>${nf(v[0]+v[1]+v[2])}</b>.`};
  const d=Math.abs(v[0]-v[1]);if(!d)return tot(L);return{type:'tot',kind:'num',html:`${tbl(['Day','Visitors'],nm.map((a,i)=>[a,nf(v[i])]))}<br>How many <b>more</b> visitors on ${v[0]>v[1]?'Mon than Tue':'Tue than Mon'}?`,ans:d,explain:`Subtract: ${nf(Math.max(v[0],v[1]))} − ${nf(Math.min(v[0],v[1]))} = <b>${nf(d)}</b>.`}};
 const tt=L=>{const buses=['Bus 1','Bus 2','Bus 3'],t=[[8,15],[9,5],[9,50]],st=[['School','8:00','8:50','9:35'],['Park','8:15','9:05','9:50'],['Mall','8:40','9:30','10:15']];
  const k=pick([0,1,2]);if(k===0){return{type:'tt',kind:'mc',html:`${tbl(['Stop','Bus 1','Bus 2','Bus 3'],st)}<br>What time does <b>Bus 2</b> leave the <b>Park</b>?`,...mkOpts('9:05',['8:15','9:50','9:30']),explain:`Row Park, column Bus 2: <b>9:05</b>.`}}
  if(k===1)return{type:'tt',kind:'mc',html:`${tbl(['Stop','Bus 1','Bus 2','Bus 3'],st)}<br>Which bus gets to the <b>Mall</b> at <b>9:30</b>?`,...mkOpts('Bus 2',['Bus 1','Bus 3','None']),explain:`Row Mall: 9:30 is under <b>Bus 2</b>.`};
  return{type:'tt',kind:'num',html:`${tbl(['Stop','Bus 1','Bus 2','Bus 3'],st)}<br>How many <b>minutes</b> does Bus 1 take from School (8:00) to the Mall (8:40)?`,ans:40,explain:`8:00 to 8:40 is <b>40 minutes</b>.`}};
 const lg=L=>{const sc=L===1?10:L===2?50:100,v=Array.from({length:5},(_,i)=>R(2,9)*sc),k=R(0,4);const D=['Mon','Tue','Wed','Thu','Fri'];
  return{type:'lg',kind:'num',html:`${line(v,D,{step:sc*2,max:Math.ceil(Math.max(...v)/(sc*2))*sc*2,hl:[k]})}<br>What is the value on <b>${D[k]}</b>?`,ans:v[k],explain:`Go up from ${D[k]} to the point, then across to the side scale: <b>${v[k]}</b>.`}};
 const chg=L=>{const sc=L===1?10:50,v=Array.from({length:5},(_,i)=>R(2,12)*sc),i=R(0,3),j=i+1,d=Math.abs(v[j]-v[i]);if(!d)return chg(L);const D=['Mon','Tue','Wed','Thu','Fri'];
  return{type:'chg',kind:'num',html:`${line(v,D,{step:sc*2,max:Math.ceil(Math.max(...v)/(sc*2))*sc*2,show:true})}<br>By how much did the value ${v[j]>v[i]?'<b>increase</b>':'<b>decrease</b>'} from <b>${D[i]}</b> to <b>${D[j]}</b>?`,ans:d,explain:`${nf(Math.max(v[i],v[j]))} − ${nf(Math.min(v[i],v[j]))} = <b>${nf(d)}</b>.`}};
 const peak=L=>{const sc=L<3?10:100,v=Array.from({length:6},()=>R(1,9)*sc);if(new Set(v).size<6)return peak(L);const hi=Math.random()<.5;const t=hi?Math.max(...v):Math.min(...v);
  return{type:'peak',kind:'mc',html:`${line(v,MON,{step:sc*2,max:Math.ceil(Math.max(...v)/(sc*2))*sc*2,show:true})}<br>In which month was the value the <b>${hi?'highest':'lowest'}</b>?`,...mkOpts(MON[v.indexOf(t)],MON.filter((_,i)=>i!==v.indexOf(t)).slice(0,3)),explain:`The ${hi?'highest':'lowest'} point is <b>${MON[v.indexOf(t)]}</b> (${t}).`}};
 const mid=()=>{const a=R(2,8)*10,b=a+R(2,6)*10;return{type:'mid',kind:'num',html:`${line([a,b],['Mon','Tue'],{step:10,max:Math.ceil(b/10)*10+10,show:true})}<br>A straight line joins Mon (<b>${a}</b>) and Tue (<b>${b}</b>). What is the value <b>halfway</b> between?`,ans:(a+b)/2,explain:`Halfway = (${a} + ${b}) ÷ 2 = <b>${(a+b)/2}</b>.`}};
 const G={lookup,tot,tt,lg,chg,peak,mid};
 const pools={1:['lookup','tot','tt','lg','peak'],2:['tot','tt','lg','chg','peak'],3:['chg','peak','mid','tt','tot','lg']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,ty=pick(pools[L].filter(t=>t!==last)),q=G[ty](L);q.level=L;return q}}})();

const learn=(H)=>{const{say,ctl,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 return[
 {t:'READING A TABLE',run(){
  const rows=[['Cats',35],['Dogs',48],['Birds',20],['Fish',27]];let r=1;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl(rows.map((x,i)=>[i,x[0].toUpperCase(),['','teal','cream','pink'][i]]).concat([['t','TOTAL','']]))}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(tbl(['Pet','Number'],rows,r===-1?null:[r,undefined]),340);$('#rl',d).innerHTML=r===-1?`Add every row: 35 + 48 + 20 + 27 = <b>130</b> pets in total.`:`Read across the <b>${rows[r][0]}</b> row: there are <b>${rows[r][1]}</b>.`};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();r=x.dataset.a==='t'?-1:+x.dataset.a;if(r===-1){d.querySelectorAll('td').forEach(c=>c.style.background='#ffe27a')}upd();if(r===-1)d.querySelectorAll('td').forEach(c=>c.style.background='#ffe27a')});upd();
  say("A <b>table</b> puts data in rows and columns. Find the row you want, then read across. Tap a pet to highlight its row, or tap <b>TOTAL</b> to add them all.")}},
 {t:'TIMETABLES',run(){
  const T=[['School','8:00','8:50','9:35'],['Park','8:15','9:05','9:50'],['Mall','8:40','9:30','10:15']];let r=1,c=2;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['0','STOP: SCHOOL'],['1','STOP: PARK','teal'],['2','STOP: MALL','cream'],['b1','BUS 1','pink'],['b2','BUS 2'],['b3','BUS 3','teal']])}</div>`);
  const upd=()=>{$('#gb',d).innerHTML=wrap(tbl(['Stop','Bus 1','Bus 2','Bus 3'],T,[r,c]),420);$('#rl',d).innerHTML=`<b>${T[r][0]}</b>, <b>Bus ${c}</b> → <b>${T[r][c]}</b>.<br>The bus takes ${c===1?'50':'45'} min from the first stop to the second.`};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();const a=x.dataset.a;if(a[0]==='b')c=+a[1];else r=+a;upd()});upd();
  say("A <b>timetable</b> is a table of times. Pick a <b>row</b> (stop) and a <b>column</b> (bus) and the gold box shows the time where they cross. Try different pairs.")}},
 {t:'LINE GRAPH PARTS',run(){
  const v=[20,35,30,55,45,70];let h=3;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">month: <b id="nn"></b>${sl('sa',0,5,3)}</div></div>`);
  const upd=()=>{$('#nn',d).textContent=MON[h];$('#gb',d).innerHTML=wrap(line(v,MON,{step:10,max:80,hl:[h],yl:'Sales'}),420);$('#rl',d).innerHTML=`<b>${MON[h]}</b> → look up to the point → then across to the scale: <b>${v[h]}</b>.<br>The <b>x-axis</b> (bottom) shows months. The <b>y-axis</b> (side) shows the amount.`};
  d.oninput=()=>{h=+$('#sa',d).value;sfx.click();upd()};upd();
  say("A <b>line graph</b> shows how something <b>changes</b> over time. Slide to a month: the dashed lines show how to read the point — up from the month, then across to the scale.")}},
 {t:'READ THE SCALE',run(){
  let step=10,val=30;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div>${ctl([['10','SCALE: 10s'],['20','SCALE: 20s','teal'],['50','SCALE: 50s','cream']])}</div>`);
  const upd=()=>{const vals=[1,3,2,5,4].map(m=>m*step);$('#gb',d).innerHTML=wrap(line(vals,['A','B','C','D','E'],{step,max:step*6,hl:[3]}),420);$('#rl',d).innerHTML=`Check the scale first! Each gridline goes up by <b>${step}</b>. Point D = <b>${vals[3]}</b>.`};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();step=+x.dataset.a;upd()});upd();
  say("Always check the <b>scale</b> before reading a graph. The gridlines might go up in 10s, 20s or 50s, so the same height can mean very different numbers!")}},
 {t:'CHANGE & TREND',run(){
  const v=[40,40,60,50,30,70];let i=2;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">compare month <b id="nn"></b> with the next${sl('sa',0,4,2)}</div></div>`);
  const upd=()=>{$('#nn',d).textContent=MON[i];const a=v[i],b=v[i+1],df=b-a;$('#gb',d).innerHTML=wrap(line(v,MON,{step:10,max:80,hl:[i,i+1],show:true}),420);$('#rl',d).innerHTML=df>0?`${MON[i]} ${a} → ${MON[i+1]} ${b}: the line goes <b>UP</b> (increase of <b>${df}</b>).`:df<0?`${MON[i]} ${a} → ${MON[i+1]} ${b}: the line goes <b>DOWN</b> (decrease of <b>${-df}</b>).`:`${MON[i]} ${a} → ${MON[i+1]} ${b}: <b>flat</b>. No change.`};
  d.oninput=()=>{i=+$('#sa',d).value;sfx.click();upd()};upd();
  say("Going <b>up</b> means an <b>increase</b>; going <b>down</b> means a <b>decrease</b>. Find the change by <b>subtracting</b> the two values. A steep line means a big change!")}},
 {t:'BETWEEN THE POINTS',run(){
  let a=20,b=60;const d=sc(`<div id="gb"></div><div class="readout"><div class="rl" id="rl" style="max-width:min(94vw,460px)"></div><div class="rl" style="width:min(92vw,360px)">Mon: <b id="na"></b>${sl('sa',10,70,20,10)}<br>Tue: <b id="nb"></b>${sl('sb',10,70,60,10)}</div></div>`);
  const upd=()=>{$('#na',d).textContent=a;$('#nb',d).textContent=b;$('#gb',d).innerHTML=wrap(line([a,b],['Mon','Tue'],{step:10,max:80,show:true}),420);$('#rl',d).innerHTML=`Halfway between ${a} and ${b}: (${a} + ${b}) ÷ 2 = <b>${(a+b)/2}</b>.<br><span class="note">On a straight line, the middle of the line is the average.</span>`};
  d.oninput=()=>{a=+$('#sa',d).value;b=+$('#sb',d).value;sfx.click();upd()};upd();
  say("When a line joins two points, the value <b>halfway</b> between them is a good estimate for in-between times. Add the two values and <b>halve</b> it!")}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen5.lg(1);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> read the graph! Check the scale first.",'think');lock(true);
  numUI($('#ans',d),v=>{const ok=Math.abs(+v-q.ans)<1e-9;if(ok){sfx.ok();confetti();say("YES! 🎉 Graph reader!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. Go up from the month to the point, then across to the scale.",'dizzy')}})}}
]};

const problems=[
 {t:'THE DOJO TRAINING TABLE',story:'The table shows training minutes: <b>Mon 45, Tue 60, Wed 35, Thu 70</b>. How many minutes did the dojo train <b>in total</b>?',plain:'Training minutes: Mon 45, Tue 60, Wed 35, Thu 70. How many minutes in total?',ans:210,unit:'minutes',wrong:'Add every row of the table.',hint:'Add all four numbers: 45 + 60 + 35 + 70.',sol:['45 + 60 = 105.','35 + 70 = 105.','105 + 105 = <b>210 minutes</b>.']},
 {t:'THE RAINFALL GRAPH',story:'A line graph shows rainfall: <b>Jan 40 mm, Feb 65 mm, Mar 50 mm</b>. How many <b>more</b> mm of rain fell in <b>Feb</b> than in <b>Mar</b>?',plain:'Rainfall: Jan 40 mm, Feb 65 mm, Mar 50 mm. How many more mm in Feb than in Mar?',ans:15,unit:'mm',wrong:'Subtract the smaller from the bigger: 65 − 50.',hint:'The difference between Feb (65) and Mar (50).',sol:['Feb 65, Mar 50.','65 − 50 = <b>15 mm</b> more.']},
 {t:'THE BUS TIMETABLE',story:'Bus 1 leaves the school at <b>8:15</b> and arrives at the mall at <b>9:00</b>. The bus then waits <b>10 minutes</b> and drives back, taking the same time. How many <b>minutes</b> is the whole round trip, <b>including the wait</b>?',plain:'Bus 1 leaves school 8:15, arrives mall 9:00. It waits 10 minutes and drives back, taking the same time. How many minutes is the whole round trip including the wait?',ans:100,unit:'minutes',wrong:'The trip is 45 minutes each way: 45 + 10 + 45.',hint:'8:15 to 9:00 is 45 minutes. Add 45 + 10 + 45.',sol:['8:15 to 9:00 = 45 minutes.','Trip there 45 + wait 10 + trip back 45.','45 + 10 + 45 = <b>100 minutes</b>.']}];

const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 const tap=(btns,msgs,intro,q)=>(done)=>{B().innerHTML=`<div class="rl" id="rl">Tap one!</div><div class="ctl">${btns.map((b,i)=>`<button class="btn sm ${['','teal','cream'][i%3]}" data-j="${i}">${b}</button>`).join('')}</div>`;B().onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;sfx.hit();$('#rl').innerHTML=msgs[+b.dataset.j]};say(intro);check(chk(...q),done)};
 return[
 {t:'ROWS & COLUMNS',kj:'表',run:tap(['ROW','COLUMN'],['A <b>row</b> goes <b>across</b> (side to side).','A <b>column</b> goes <b>down</b> (up and down).'],"Read tables with your finger: find the <b>row</b>, find the <b>column</b>, and meet in the middle.",['Rows go…',['across','down','diagonally'],0,'Think of rows of seats in a cinema.'])},
 {t:'READ THE AXES',kj:'軸',run:tap(['X-AXIS','Y-AXIS'],['The <b>x-axis</b> runs along the bottom: days or months.','The <b>y-axis</b> runs up the side: the amounts.'],"Look at the labels on both <b>axes</b> first, so you know what the graph is about.",['The scale on the side of a graph is the…',['y-axis','x-axis','title'],0,'The y-axis goes up.'])},
 {t:'READ A POINT',kj:'点',run:tap(['UP','ACROSS'],['Start at the month on the bottom and go <b>UP</b> to the point.','From the point go <b>ACROSS</b> to the side scale and read the number.'],"To read a point: go <b>up</b> from the label to the point, then <b>across</b> to the scale.",['To read a value, after going up to the point you go…',['across to the scale','back down','to the title'],0,'Across to the side scale.'])},
 {t:'CHECK THE SCALE',kj:'目盛',run:tap(['SCALE OF 10','SCALE OF 50'],['If gridlines go 0, 10, 20, 30… a point at the 3rd line is 30.','If they go 0, 50, 100, 150… the 3rd line is 150!'],"Count how much each gridline is worth <b>before</b> reading a point.",['Gridlines go 0, 20, 40, 60. The 3rd line is…',['60','30','3'],0,'3 lines × 20.'])},
 {t:'INCREASE & DECREASE',kj:'増減',run:tap(['LINE GOES UP','LINE GOES DOWN'],['<b>Increase</b>: the new value is bigger. Subtract old from new.','<b>Decrease</b>: the new value is smaller. Subtract new from old.'],"Subtract to find the <b>change</b>. Always take the smaller from the bigger.",['Mon 60 → Tue 45. The change is…',['a decrease of 15','an increase of 15','105'],0,'It went down by 15.'])},
 {t:'TIMETABLE TIMES',kj:'時',run:tap(['8:15 → 9:00','9:20 + 45'],['8:15 to 9:00 is 45 minutes (to 8:60 = 9:00).','9:20 + 45 min = 10:05 (20 + 45 = 65 → 1 hour 5 min).'],"For times, count up to the <b>next hour</b> first, then the rest. 60 minutes = 1 hour.",['From 8:30 to 9:10 is…',['40 minutes','80 minutes','30 minutes'],0,'30 min to 9:00, then 10 more.'])}
]};

CHAP[5]={learn,problems,gen:Gen5,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Tables & simple graphs'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Timetables & graph change'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Scales & in-between values'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{lookup:0,tot:0,tt:5,lg:2,chg:4,peak:1,mid:3},
 lbl:{lookup:'READING TABLES',tot:'TABLE TOTALS',tt:'TIMETABLES',lg:'READING GRAPHS',chg:'GRAPH CHANGE',peak:'HIGHEST & LOWEST',mid:'IN-BETWEEN VALUES'}};
window.Gen5=Gen5;
})();
