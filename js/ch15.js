'use strict';
/* ============ CHAPTER 15: PROBABILITY ============ */
(()=>{
const INK='#17111f';
const wrap=(svg,w)=>`<div class="angbox" style="width:min(92vw,${w||360}px)">${svg}</div>`;
const sl=(id,min,max,v,st=1)=>`<input type="range" class="rng" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}">`;
const BIGN=s=>`<span class="bignum" style="font-size:2.3rem;-webkit-text-stroke-width:5px">${s}</span>`;
/* spinner: t equal wedges, r coloured */
function pie(t,r,o={}){const R=90,C=100;let s='';
  for(let i=0;i<t;i++){const a0=-Math.PI/2+i*2*Math.PI/t,a1=-Math.PI/2+(i+1)*2*Math.PI/t;const p=a=>[C+R*Math.cos(a),C+R*Math.sin(a)];const[x0,y0]=p(a0),[x1,y1]=p(a1);
    s+=t===1?'':`<path d="M${C} ${C}L${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${i<r?'#f0397e':'#ffe27a'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`}
  if(t===1)s=`<circle cx="${C}" cy="${C}" r="${R}" fill="${r?'#f0397e':'#ffe27a'}" stroke="${INK}" stroke-width="4"/>`;
  s+=`<circle cx="${C}" cy="${C}" r="8" fill="${INK}"/><polygon points="${C+R+8},${C-8} ${C+R-10},${C} ${C+R+8},${C+8}" fill="${INK}"/>`;
  return `<svg viewBox="0 0 215 200" style="width:100%;height:auto;max-height:200px">${s}</svg>`}
/* bag of marbles */
function bag(t,r){const cols=Math.min(t,10),rows=Math.ceil(t/cols),d=22;let s='';for(let i=0;i<t;i++){const x=14+(i%cols)*d,y=14+Math.floor(i/cols)*d;s+=`<circle cx="${x}" cy="${y}" r="9" fill="${i<r?'#f0397e':'#ffe27a'}" stroke="${INK}" stroke-width="2.5"/>`}
  return `<svg viewBox="0 0 ${cols*d+6} ${rows*d+6}" style="width:100%;height:auto;max-height:150px">${s}</svg>`}
const WORDS=[[0,'IMPOSSIBLE','#7a6f8c'],[1,'UNLIKELY','#4aa8e0'],[2,'EVEN CHANCE','#f58a2a'],[3,'LIKELY','#8fdc3a'],[4,'CERTAIN','#1f9d55']];
const band=p=>p<=0?0:p<40?1:p<=60?2:p<100?3:4;
const EV=[
 [0,'A <b>dog</b> will lay an egg today.'],[0,'You will <b>walk through a solid wall</b>.'],[0,'It will be <b>25 hours</b> long today.'],
 [1,'You will <b>win the lottery</b> this week.'],[1,'It will <b>snow in Auckland</b> in summer.'],[1,'A <b>coin</b> lands on its edge.'],
 [2,'A <b>coin</b> lands on heads.'],[2,'The <b>next baby</b> born is a girl.'],
 [3,'The sun will be <b>out at some point</b> this week.'],[3,'You will <b>eat something</b> this week.'],[3,'A <b>die</b> rolls a number more than 1.'],
 [4,'The sun will <b>rise tomorrow</b>.'],[4,'Tomorrow comes after <b>today</b>.'],[4,'A die rolls a number <b>between 1 and 6</b>.']];

/* ---------- practice generators ---------- */
const Gen15=(()=>{
 const word=()=>{const[b,t]=pick(EV);const names=['impossible','unlikely','an even chance','likely','certain'];const{opts,ans}=mkOpts(names[b],names.filter((_,i)=>i!==b).filter((n,i,a)=>true).sort(()=>Math.random()-.5).slice(0,3));
  return{type:'word',kind:'mc',html:`How likely is it? <br>${t}`,opts,ans,explain:`This event is <b>${names[b]}</b>.`}};
 const pct=()=>{const D=[['<b>impossible</b>','0%',['10%','50%','100%']],['<b>certain</b>','100%',['0%','50%','90%']],['an <b>even chance</b>','50%',['0%','25%','100%']],['<b>likely</b>','80%',['10%','20%','0%']],['<b>unlikely</b>','10%',['90%','100%','50%']],['<b>very likely</b>','90%',['10%','50%','0%']]];
  const[w,c,o]=pick(D);const{opts,ans}=mkOpts(c,o);return{type:'pct',kind:'mc',html:`Which percentage best matches an event that is ${w}?`,opts,ans,explain:`0% = impossible, 50% = even chance, 100% = certain. ${w.replace(/<\/?b>/g,'')} matches <b>${c}</b>.`}};
 const frac=L=>{const t=pick(L===1?[2,4,5,10]:[4,5,8,10]),r=rnd(1,t-1);const f=`${r}/${t}`;const fmt=(a,b)=>`${a}/${b}`;const{opts,ans}=mkOpts(fmt(r,t),[fmt(t-r,t),fmt(r,t-r),fmt(t,r),fmt(r+1,t+1)].filter(x=>x!==fmt(r,t)));
  return{type:'frac',kind:'mc',html:`A spinner has <b>${t} equal sections</b>. <b>${r}</b> ${r===1?'is':'are'} pink. What is the <b>probability</b> of landing on pink?${wrap(pie(t,r),200)}`,opts,ans,explain:`Probability = pink sections ÷ all sections = <b>${r}/${t}</b>.`}};
 const toPct=L=>{const t=pick(L===1?[10,20,5,4]:[10,20,25,50,4,5,2]),r=rnd(1,t-1),p=r*100/t;
  const hide=Math.random()<.5;return{type:'toPct',kind:'num',html:`A bag has <b>${t}</b> marbles and <b>${r}</b> are pink. What is the chance of picking pink as a <b>percentage</b>? (%)${wrap(bag(t,r),300)}`,ans:p,explain:`${r}/${t}. To get a denominator of 100, multiply top and bottom by ${100/t}: ${r*100/t}/100 = <b>${p}%</b>.`}};
 const dice=L=>{const D=[['an <b>even</b> number',3],['a number <b>greater than 4</b>',2],['a <b>6</b>',1],['a number <b>less than 3</b>',2],['a number <b>1 to 6</b>',6],['a <b>7</b>',0],['an <b>odd</b> number',3],['a number <b>greater than 2</b>',4]];
  const[w,n]=pick(D);const p=n/6*100;if(L===2){const pp=[0,50,100,'about 17%','about 33%','about 67%'];
   const c=p===0?'0%':p===100?'100%':p===50?'50%':p<20?'about 17%':p<40?'about 33%':'about 67%';const{opts,ans}=mkOpts(c,['0%','50%','100%','about 17%','about 33%','about 67%'].filter(x=>x!==c).slice(0,5).sort(()=>Math.random()-.5).slice(0,3));
   return{type:'dice',kind:'mc',html:`A fair die is rolled. What is the chance of rolling ${w}?`,opts,ans,explain:`${n} out of 6 outcomes. ${n}/6 ≈ <b>${c}</b>.`}}
  const e=pick([[3,50],[6,100],[0,0]]);return{type:'dice',kind:'num',html:`A fair die is rolled. What is the chance (%) of rolling ${e[0]===3?'an <b>even</b> number':e[0]===6?'a number <b>from 1 to 6</b>':'a <b>7</b>'}?`,ans:e[1],explain:`${e[0]} outcomes out of 6. ${e[0]}/6 = <b>${e[1]}%</b>.`}};
 const order=()=>{const ps=shuffle([5,20,35,50,65,80,95]).slice(0,3);const names=ps.map(p=>`${p}%`);const most=Math.random()<.5,t=most?Math.max(...ps):Math.min(...ps);
  return{type:'order',kind:'mc',html:`Which event is the <b>${most?'MOST':'LEAST'} likely</b>?`,opts:names,ans:ps.indexOf(t),explain:`A bigger percentage means more likely. ${most?'Biggest':'Smallest'} is <b>${t}%</b>.`}};
 const comp=()=>{const p=pick([10,20,25,30,40,60,75]);return{type:'comp',kind:'num',html:`The chance of rain tomorrow is <b>${p}%</b>. What is the chance it does <b>not</b> rain? (%)`,ans:100-p,explain:`The chances add to 100%: 100 − ${p} = <b>${100-p}%</b>.`}};
 const count=()=>{const t=pick([20,10,50,40,25]),p=pick([10,20,25,50,40].filter(x=>(t*x)%100===0));const n=t*p/100;return{type:'count',kind:'num',html:`A bag has <b>${t}</b> marbles. The chance of picking a pink one is <b>${p}%</b>. How many marbles are pink?`,ans:n,explain:`${p}% of ${t}: ${p}/100 × ${t} = <b>${n}</b> marbles.`}};
 const G={word,pct,frac,toPct,dice,order,comp,count};
 const pools={1:['word','word','pct','pct','order','frac'],2:['frac','toPct','toPct','dice','word','order','comp'],3:['toPct','dice','comp','count','toPct','order']};
 return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------- learn scenes ---------- */
const learn=(H)=>{const{say,ctl,later,lock,finish}=H;const sc=x=>H.sc(`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${x}</div>`);
 return[
 {t:'THE CHANCE METER',run(){
  let p=50;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,360px)">chance: <b id="nn"></b>%${sl('sa',0,100,50,5)}</div></div>`);
  const upd=()=>{const b=band(p),[,w,c]=WORDS[b];$('#nn',d).textContent=p;$('#rv',d).style.fontSize='2.2rem';$('#rv',d).textContent=`${p}% · ${w}`;
   $('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 340 90" style="width:100%"><rect width="340" height="90" rx="12" fill="#fff7e6"/><defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#7a6f8c"/><stop offset=".3" stop-color="#4aa8e0"/><stop offset=".5" stop-color="#f58a2a"/><stop offset=".75" stop-color="#8fdc3a"/><stop offset="1" stop-color="#1f9d55"/></linearGradient></defs><rect x="15" y="30" width="310" height="26" rx="13" fill="url(#gg)" stroke="${INK}" stroke-width="4"/><polygon points="${15+p*3.1},64 ${7+p*3.1},82 ${23+p*3.1},82" fill="#f0397e" stroke="${INK}" stroke-width="3"/><text x="15" y="22" font-size="12" font-weight="900" fill="${INK}">0% impossible</text><text x="325" y="22" font-size="12" font-weight="900" text-anchor="end" fill="${INK}">100% certain</text></svg>`,370);
   $('#rl',d).innerHTML=`<b>${w}</b><br><span class="note">e.g. ${[ 'a dog laying an egg','winning the lottery','a coin landing heads','eating something this week','the sun rising tomorrow'][b]}</span>`};
  d.oninput=()=>{p=+$('#sa',d).value;sfx.click();upd()};upd();
  say("We describe <b>chance</b> with words and with <b>percentages</b>. <b>0%</b> means <b>impossible</b>. <b>100%</b> means <b>certain</b>. <b>50%</b> is an <b>even chance</b>, like a coin toss. Slide the meter!")}},
 {t:'SORT THE EVENTS',run(){
  let i=0,ok=0;const E=shuffle(EV).slice(0,5);const d=sc(`<div class="qbox" style="width:min(94vw,560px)"><div class="qt" id="qq"></div><div class="ctl" id="bt" style="gap:8px;justify-content:center">${WORDS.map(w=>`<button class="btn sm" data-a="${w[0]}" style="background:${w[2]};color:#fff">${w[1]}</button>`).join('')}</div><div id="fb"></div></div>`);
  const show=()=>{$('#qq',d).innerHTML=`<b>${i+1}/5</b> How likely?<br>${E[i][1]}`;$('#fb',d).innerHTML=''};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=+b.dataset.a;if(a===E[i][0]){sfx.ok();ok++;i++;say(i<5?'Correct! Next one:':"Brilliant! You've sorted all five. 🎉",i<5?'happy':'wow');if(i>=5){confetti();sfx.win();$('#bt',d).hidden=true;$('#qq',d).innerHTML='🏆 All sorted!'}else show()}else{sfx.bad();b.disabled=true;b.style.opacity=.35;say(`Not quite. Think: could it <b>never</b> happen, or <b>always</b> happen, or somewhere in between?`,'dizzy')}});show();
  say("Time to <b>sort</b>! Tap the best word for each event: impossible, unlikely, even chance, likely or certain.")}},
 {t:'PROBABILITY AS A FRACTION',run(){
  let r=3;const t=10;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">pink sections: <b id="nn"></b> of 10${sl('sa',0,10,3)}</div></div>`);
  const upd=()=>{$('#nn',d).textContent=r;$('#gb',d).innerHTML=wrap(pie(t,r),260);$('#rv',d).textContent=`${r}/${t}`;$('#rl',d).innerHTML=`<b>Probability</b> = favourable outcomes ÷ all possible outcomes<br>= ${r} ÷ ${t} = <b>${r}/${t}</b> = <b>${r*10}%</b>`};
  d.oninput=()=>{r=+$('#sa',d).value;sfx.click();upd()};upd();
  say("<b>Probability</b> is a fraction: <b>the outcomes you want</b> over <b>all the possible outcomes</b>. A spinner with <b>10 equal sections</b> where 3 are pink gives <b>3/10</b>. Slide the pink sections!")}},
 {t:'FRACTION → PERCENT',run(){
  let t=5,r=2;const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,340px)">pink marbles: <b id="nn"></b>${sl('sa',0,5,2)}</div>${ctl([['2','OUT OF 2'],['4','OUT OF 4','teal'],['5','OUT OF 5','cream'],['10','OUT OF 10'],['20','OUT OF 20','teal'],['25','OUT OF 25','cream']])}</div>`);
  const upd=()=>{r=Math.min(r,t);const s=$('#sa',d);s.max=t;s.value=r;$('#nn',d).textContent=`${r} of ${t}`;const m=100/t;$('#gb',d).innerHTML=wrap(bag(t,r),300);$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=`${r}/${t} = ${r*m}%`;
   $('#rl',d).innerHTML=`Make the bottom number <b>100</b>: ×${m}<br>${r}/${t} = <b>${r*m}/100</b> = <b>${r*m}%</b>`};
  d.oninput=()=>{r=+$('#sa',d).value;sfx.click();upd()};d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();t=+x.dataset.a;upd()});upd();
  say("To turn a probability fraction into a <b>percentage</b>, make an <b>equivalent fraction out of 100</b>. Out of <b>5</b>? Multiply top and bottom by <b>20</b>. Out of <b>20</b>? Multiply by <b>5</b>. Try different bags!")}},
 {t:'RUN A TRIAL: 3 COINS',run(){
  const cnt=[0,0,0,0];let n=0;const pr=[12.5,37.5,37.5,12.5];
  const d=sc(`<div id="gb"></div><div class="readout"><div class="bignum" id="rv"></div><div class="rl" id="rl"></div>${ctl([['1','TOSS ×1'],['10','TOSS ×10','teal'],['100','TOSS ×100','cream'],['0','RESET']])}</div>`);
  const upd=()=>{let s='';const mx=Math.max(1,...cnt.map(c=>n?c/n*100:0),40);
   for(let h=0;h<4;h++){const f=n?cnt[h]/n*100:0,hh=f/mx*120,ph=pr[h]/mx*120;s+=`<rect x="${30+h*80}" y="${150-hh}" width="40" height="${hh}" fill="#f0397e" stroke="${INK}" stroke-width="3"/><rect x="${72+h*80-0}" y="${150-ph}" width="14" height="${ph}" fill="#4aa8e0" stroke="${INK}" stroke-width="2.5"/><text x="${50+h*80}" y="168" font-size="13" font-weight="900" text-anchor="middle" fill="${INK}">${h} heads</text><text x="${50+h*80}" y="${144-hh}" font-size="12" font-weight="900" text-anchor="middle" fill="${INK}">${n?Math.round(f)+'%':''}</text>`}
   $('#gb',d).innerHTML=wrap(`<svg viewBox="0 0 350 180" style="width:100%"><rect width="350" height="180" rx="12" fill="#fff7e6"/>${s}</svg>`,380);$('#rv',d).style.fontSize='2rem';$('#rv',d).textContent=`${n} tosses`;
   $('#rl',d).innerHTML=`<span style="color:#d6246e"><b>Pink</b></span> = your results · <span style="color:#1668a8"><b>blue</b></span> = predicted<br>Predicted: 0 heads 12.5%, 1 head 37.5%, 2 heads 37.5%, 3 heads 12.5%<br><span class="note">More tosses → results get closer to the prediction</span>`};
  d.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;sfx.hit();const k=+x.dataset.a;if(k===0){cnt.fill(0);n=0}else for(let i=0;i<k;i++){let h=0;for(let j=0;j<3;j++)if(Math.random()<.5)h++;cnt[h]++;n++}upd()});upd();
  say("Let's <b>test</b> a prediction! Toss <b>3 coins</b>. There are 8 equal outcomes, so 1 head happens <b>3/8 = 37.5%</b> of the time. Toss a few times, then 100 times. Do your <b>results</b> match the <b>prediction</b>?")}},
 {t:'WORKED EXAMPLE',run(){
  let s=0;const d=sc(`<div style="width:100%;text-align:center"><div class="qt" style="font-family:var(--display);font-size:1.1rem;color:var(--cream);text-shadow:3px 3px 0 var(--ink)">A bag has <b>20</b> marbles, <b>3</b> are gold. What is the chance of gold?</div><div class="eq" id="eq" style="margin:12px auto;max-width:540px">Press <b>SHOW ME</b>.</div><div class="ctl"><button class="btn red" id="shw">SHOW ME ▶</button></div></div>`);
  const st=[['Favourable outcomes = <b>3</b><br>All possible outcomes = <b>20</b>','Step 1: Count the outcomes you want (3 gold) and <b>all</b> the outcomes (20 marbles).'],['Probability = <b>3/20</b>','Step 2: Write the fraction: <b>wanted ÷ total</b>.'],['3/20 = <b>?/100</b><br>20 × 5 = 100, so 3 × 5 = 15','Step 3: Make an equivalent fraction out of 100. 20 × 5 = 100, so multiply the top by 5 too.'],['3/20 = 15/100 = <b>15%</b> ✔','Step 4: Out of 100 means percent. A <b>15%</b> chance: unlikely, but possible! 🎉']];
  say("Let's find a probability <b>as a percentage</b>. What do we count first?");
  $('#shw',d).onclick=()=>{sfx.click();const[e,t]=st[s];$('#eq',d).innerHTML=e;say(t,s===3?'wow':'happy');if(s===3){confetti();sfx.win();$('#shw',d).hidden=true}s++;if(s<4)$('#shw',d).textContent='NEXT ▶'}}},
 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen15.pct();const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Match the word to the percentage.",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You can talk chance!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. <b>0%</b> impossible, <b>50%</b> even chance, <b>100%</b> certain.",'dizzy')}},false)}}
]};

/* ---------- word problems ---------- */
const problems=[
 {t:'THE LUCKY DRAW',story:'A lucky-draw bag has <b>20 tiles</b>. <b>5 tiles are red</b> and the rest are blue. Taro picks one tile without looking. What is the <b>percentage chance</b> that it is <b>red</b>?',plain:'A lucky-draw bag has 20 tiles. 5 tiles are red and the rest are blue. Taro picks one tile without looking. What is the percentage chance that it is red?',ans:25,unit:'%',wrong:'Write 5 out of 20 as a fraction, then make the bottom number 100.',
  hint:'Probability = <b>5/20</b>. Multiply top and bottom by <b>5</b> to get hundredths.',sol:['Probability of red = 5 out of 20 = <b>5/20</b>.','20 × 5 = 100, so multiply the top by 5 as well: 5 × 5 = 25.','5/20 = 25/100 = <b>25%</b>.']},
 {t:'THE SPINNER',story:'A spinner has <b>5 equal sections</b>. <b>2 sections are gold</b> and 3 are black. What is the <b>percentage chance</b> of landing on <b>gold</b>?',plain:'A spinner has 5 equal sections. 2 sections are gold and 3 are black. What is the percentage chance of landing on gold?',ans:40,unit:'%',wrong:'Use gold sections ÷ all sections, then change it to hundredths.',
  hint:'The probability is <b>2/5</b>. What do you multiply 5 by to get 100?',sol:['Gold: 2 out of 5 sections = <b>2/5</b>.','5 × 20 = 100, so 2 × 20 = 40.','2/5 = 40/100 = <b>40%</b>.']},
 {t:'THE TOURNAMENT DRAW',story:'In a draw there are <b>25 name cards</b>. <b>5 cards</b> have a prize on them. What is the <b>percentage chance</b> of picking a card with <b>NO prize</b>?',plain:'In a draw there are 25 name cards. 5 cards have a prize on them. What is the percentage chance of picking a card with NO prize?',ans:80,unit:'%',wrong:'Be careful: the question asks about cards with NO prize.',
  hint:'First find the number of cards with <b>no</b> prize: 25 − 5.',sol:['Cards with no prize: 25 − 5 = <b>20</b>.','Probability = 20/25. 25 × 4 = 100, so 20 × 4 = 80.','20/25 = 80/100 = <b>80%</b>. (Check: 20% prize + 80% no prize = 100% ✔)']}];

/* ---------- too-hard help steps ---------- */
const help=(H)=>{const{box:bx,say,check,chk}=H;const B=()=>bx();
 return[
 {t:'CHANCE WORDS',kj:'言',run(done){
  B().innerHTML=`<div class="ctl">${WORDS.map(w=>`<button class="btn sm" data-a="${w[0]}" style="background:${w[2]};color:#fff">${w[1]}</button>`).join('')}</div><div class="bignum" id="rv" style="font-size:2.2rem">?</div><div class="rl" id="rl">Tap a word!</div>`;
  const P=['0%','10–30%','50%','70–90%','100%'],X=['A dog lays an egg.','Winning the lottery.','A coin lands heads.','Eating something this week.','The sun rises tomorrow.'];
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();const i=+b.dataset.a;$('#rv').textContent=P[i];$('#rl').innerHTML=`<b>${WORDS[i][1]}</b>: ${X[i]}`};
  say("Chance words go from <b>impossible</b> (can never happen) to <b>certain</b> (always happens). In between: <b>unlikely</b>, <b>even chance</b>, <b>likely</b>. Tap each word.");
  check(chk('The sun will rise tomorrow. This is…',['certain','impossible','unlikely'],0,'It always happens: certain, 100%.'),done)}},
 {t:'0%, 50%, 100%',kj:'率',run(done){
  let p=50;B().innerHTML=`<div class="bignum" id="rv" style="font-size:2.2rem"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">chance <b id="nn"></b>%${sl('sa',0,100,50,10)}</div>`;
  const u=()=>{$('#nn').textContent=p;const w=WORDS[band(p)];$('#rv').textContent=`${p}% · ${w[1]}`;$('#rl').innerHTML='0% = never · 50% = half the time · 100% = always'};B().oninput=()=>{p=+$('#sa').value;sfx.click();u()};u();
  say("<b>Percentages</b> measure chance from <b>0%</b> (impossible) to <b>100%</b> (certain). A coin landing heads is <b>50%</b>: half the time. Slide to see the words change.");
  check(chk('A coin landing heads has a chance of…',['50%','100%','0%'],0,'Half the time: 50%.'),done)}},
 {t:'WANTED ÷ TOTAL',kj:'分',run(done){
  let r=2;B().innerHTML=`<div id="gb"></div><div class="rl" id="rl"></div><div class="rl" style="width:min(92vw,330px)">pink sections ${sl('sa',1,5,2)}</div>`;
  const u=()=>{$('#gb').innerHTML=wrap(pie(5,r),220);$('#rl').innerHTML=`Pink: <b>${r}</b> · All sections: <b>5</b><br>Probability = <b>${r}/5</b>`};B().oninput=()=>{r=+$('#sa').value;sfx.click();u()};u();
  say("<b>Probability</b> = <b>the outcomes you want</b> ÷ <b>all the possible outcomes</b>. Count the pink wedges (wanted) and all the wedges (total).");
  check(chk('A spinner has 8 equal sections, 3 are pink. Probability of pink?',['3/8','8/3','5/8'],0,'Wanted (3) over total (8).'),done)}},
 {t:'MAKE IT OUT OF 100',kj:'百',run(done){
  B().innerHTML=`<div class="bignum" id="rv" style="font-size:2rem">3/5 = ?/100</div><div class="rl" id="rl">Tap a step!</div><div class="ctl"><button class="btn sm" data-s="1">STEP 1</button><button class="btn sm teal" data-s="2">STEP 2</button><button class="btn sm cream" data-s="3">STEP 3</button></div>`;
  const S=['What do you multiply <b>5</b> by to make <b>100</b>? → <b>× 20</b>','Do the <b>same</b> to the top: 3 × 20 = <b>60</b>','3/5 = 60/100 = <b>60%</b> ✔'];
  B().onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sfx.hit();$('#rl').innerHTML=S[b.dataset.s-1]};
  say("To change a fraction to a <b>percentage</b>, make the bottom number <b>100</b> by multiplying. Whatever you do to the bottom, do to the top. <b>Out of 100 = percent</b>!");
  check(chk('1/4 as a percentage?',['25%','14%','4%'],0,'4 × 25 = 100, so 1 × 25 = 25.'),done)}},
 {t:'PREDICT AND TEST',kj:'試',run(done){
  let n=0,h=0;B().innerHTML=`<div class="bignum" id="rv" style="font-size:2rem">0 tosses</div><div class="rl" id="rl">Predicted: heads 50%. Toss to test it!</div><div class="ctl"><button class="btn sm" data-a="10">TOSS ×10</button><button class="btn sm teal" data-a="100">TOSS ×100</button><button class="btn sm cream" data-a="0">RESET</button></div>`;
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.hit();const k=+b.dataset.a;if(!k){n=h=0}else for(let i=0;i<k;i++){n++;if(Math.random()<.5)h++}$('#rv').textContent=`${n} tosses`;$('#rl').innerHTML=n?`Heads: ${h} of ${n} = <b>${Math.round(h/n*100)}%</b><br>Prediction was 50%. Close!`:'Predicted: heads 50%.'};
  say("A <b>prediction</b> says what <i>should</i> happen. A <b>trial</b> shows what <i>did</i> happen. They are usually close, but not exactly the same. <b>More tosses = closer</b>!");
  check(chk('You toss a coin 10 times and get 6 heads. The prediction was 50%. This is…',['close, but not exact','impossible','exactly right'],0,'Trials rarely match exactly.'),done)}}
]};

CHAP[15]={learn,problems,gen:Gen15,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Chance words & 0%, 50%, 100%'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Probability fractions & percentages'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Dice, opposites & finding counts'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{word:0,pct:1,frac:2,toPct:3,dice:2,order:1,comp:3,count:3},
 lbl:{word:'CHANCE WORDS',pct:'WORDS → PERCENT',frac:'PROBABILITY FRACTION',toPct:'FRACTION → PERCENT',dice:'DICE',order:'ORDER BY CHANCE',comp:'OPPOSITE EVENTS',count:'HOW MANY?'}};
window.Gen15=Gen15;
})();
