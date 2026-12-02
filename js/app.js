'use strict';
window.TOPICS=[
 {n:1,t:'Numbers to 1 000 000',k:'数',d:'Place value, comparing, patterns & rounding',live:true,master:'NUMBER MASTER',chips:['PLACE VALUE','READ & WRITE','COMPARE','PATTERNS','ROUNDING']},
 {n:2,t:'Addition & Subtraction',k:'足引',d:'Column methods, estimating & word problems',live:true,master:'ADD & SUBTRACT MASTER',chips:['COUNT ON','COLUMN ADD','ESTIMATE','COUNT BACK','RENAMING']},
 {n:3,t:'Multiplication & Division',k:'掛割',d:'Factors, multiples, long multiplication & division',live:true,master:'TIMES & SHARE MASTER',chips:['MULTIPLES','FACTORS','× 10 100','GRID METHOD','SHORT DIVISION']},
  {n:4,t:'Word Problems',k:'文題',d:'Bar models, multi-step & choosing the operation',live:true,master:'PROBLEM SOLVER MASTER',chips:['EQUAL GROUPS','BAR MODELS','COMPARE','TWO-STEP','CHECK']},
  {n:5,t:'Tables & Graphs',k:'図表',d:'Reading tables, timetables & line graphs',live:true,master:'GRAPH MASTER',chips:['TABLES','TIMETABLES','LINE GRAPHS','SCALES','CHANGE']},
  {n:6,t:'Fractions',k:'分数',d:'Equivalent, mixed numbers, add, subtract & multiply',live:true,master:'FRACTION MASTER',chips:['EQUIVALENT','COMPARE','MIXED','ADD & SUBTRACT','× WHOLE']},
  {n:7,t:'Decimals',k:'小数',d:'Tenths, hundredths, thousandths, compare, add & subtract',live:true,master:'DECIMAL MASTER',chips:['WRITE DECIMALS','TENTHS','HUNDREDTHS','THOUSANDTHS','COMPARE','ADD & SUBTRACT']},
 {n:8,t:'Percentages',k:'百分',d:'Percent, fractions & decimals',live:true,master:'PERCENT MASTER',chips:['PER CENT','FRACTIONS','DECIMALS','BENCHMARKS','COMPARE']},
 {n:9,t:'Geometry',k:'図形',d:'Angles, turns & compass points',live:true,master:'ANGLE MASTER',chips:['TYPES OF ANGLES','MEASURING','STRAIGHT LINES','TURNS','COMPASS']},
 {n:10,t:'Position & Movement',k:'位置',d:'Coordinates, reflections, rotations',live:true,master:'MOVEMENT MASTER',chips:['COORDINATES','TRANSLATION','REFLECTION','ROTATION','ENLARGE']},
 {n:11,t:'Measurements',k:'測定',d:'Length, mass & volume conversions',live:true,master:'MEASURE MASTER',chips:['UNITS','LENGTH','MASS','VOLUME','TIME']},
 {n:12,t:'Area & Perimeter',k:'面積',d:'Rectangles and composite shapes',live:true,master:'AREA MASTER',chips:['PERIMETER','AREA','COMPOSITE','ESTIMATE','SCALE']},
 {n:13,t:'Volume',k:'体積',d:'Cuboids, cubic units & liquids',live:true,master:'VOLUME MASTER',chips:['CUBES','CUBIC UNITS','CUBOIDS','LIQUIDS','PRISMS']},
 {n:14,t:'Algebra',k:'代数',d:'Patterns and letters for numbers',live:true,master:'ALGEBRA MASTER',chips:['PATTERNS','LETTERS','EXPRESSIONS','CONSECUTIVE','3n']},
 {n:15,t:'Probability',k:'確率',d:'Likelihood as a percentage',live:true,master:'CHANCE MASTER',chips:['CHANCE WORDS','PERCENTAGES','FRACTIONS','TRIALS','PREDICT']}];
const Topic={enter(){
  const dn=S.done,c=chap();$('#tKj').textContent=c.k;$('#tTitle').textContent='CHAPTER '+c.n+' · '+c.t.toUpperCase();$('#tChips').innerHTML=c.chips.map(x=>`<span>${x.replace('&','&amp;')}</span>`).join('');
  $('#stations').innerHTML=`
   <div class="st s1" data-go="learn"><div class="kj">学</div><span class="no">STEP 1</span><h3>LEARN &amp; SEE</h3><p>Play with the animation, then watch a worked example.</p><div class="tick">${dn.learn?'✅ DONE':'▶ START HERE'}</div></div>
   <div class="st s2" data-go="problems"><div class="kj">問</div><span class="no">STEP 2</span><h3>WORD PROBLEMS</h3><p>3 stories. Solve on the whiteboard and record a video of your thinking.</p><div class="tick">${Object.keys(dn.probs||{}).length}/3 SOLVED</div></div>
   <div class="st s3" data-go="practice"><div class="kj">修</div><span class="no">STEP 3</span><h3>PRACTICE DOJO</h3><p>Earn your belts! Throw ninja stars and build combos.</p><div class="tick">${Object.values(S.belts).filter(v=>v===true).length}/4 BELTS</div></div>
   <div class="st s4" data-go="help"><div class="kj">助</div><span class="no">ANYTIME</span><h3>TOO HARD?</h3><p>No stress! We'll break it into tiny steps, one at a time.</p><div class="tick">${dn.help?'✅ COMPLETED':'TAP WHEN STUCK'}</div></div>`;
  $('#book').innerHTML=[...Array(NSTK).keys()].map(i=>S.stk.includes(i)?`<div class="slot got"><img src="images/stk_${i+1}.png" alt=""></div>`:'<div class="slot"><span>?</span></div>').join('');
  $('#bookN').textContent=`${S.stk.length}/${NSTK}`}};
function renderHome(){
  $('#topics').innerHTML=TOPICS.map(t=>`<div class="tcard ${t.live?'live':'locked'}" ${t.live?`data-ch="${t.n}"`:''}><div class="kj">${t.k}</div><span class="ch">CHAPTER ${t.n}</span><h3>${t.t}</h3><p>${t.d}</p><span class="tag">${t.live?'PLAY NOW':'COMING SOON'}</span></div>`).join('');
  $$('.tcard[data-ch]').forEach(el=>el.onclick=()=>{sfx.click();loadChapter(+el.dataset.ch);go('topic')});
  $('#nameIn').value=S.name}
document.addEventListener('DOMContentLoaded',()=>{
  updateTop();renderHome();
  $('#nameIn').oninput=e=>{S.name=e.target.value.trim().slice(0,16);saveS()};
  $('#startBtn').onclick=()=>{S.name=$('#nameIn').value.trim().slice(0,16);saveS();sfx.win();confetti(innerWidth/2,300,50);go('topic')};
  $('#muteBtn').textContent=muted?'🔇':'🔊';
  $('#muteBtn').onclick=()=>{muted=!muted;store.set('muted',muted);$('#muteBtn').textContent=muted?'🔇':'🔊';sfx.click()};
  $('#helpBtn').onclick=()=>{sfx.click();go('help')};
  $('#tBack').onclick=()=>go('home');$('#stkOk').onclick=()=>{$('#stkPop').hidden=true;sfx.click()};
  $$('.screen').forEach(s=>s.hidden=s.id!=='home');$('#helpBtn').hidden=true;
});
