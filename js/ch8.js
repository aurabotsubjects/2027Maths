'use strict';
/* ============ CHAPTER 8: PERCENTAGES ============ */
(()=>{
const SIMPLE=[[1,2,50],[1,4,25],[3,4,75],[1,10,10],[1,5,20],[2,5,40],[3,5,60],[4,5,80],[3,10,30],[7,10,70],[9,10,90],[1,20,5]];
const BIG='<span class="bignum" style="font-size:2.4rem;-webkit-text-stroke-width:5px">';
const tri=(n)=>`<div class="tri"><span>${fr(n,100)}</span><em>=</em><span>${(n/100).toFixed(2)}</span><em>=</em><span>${n}%</span></div>`;
const miniGrid=n=>`<div class="mg">${Array.from({length:100},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`;
const pc=n=>n+'%';

/* ---------------- practice generators ---------------- */
const Gen8=(()=>{
  const grid=L=>{const n=L===1?rnd(1,9)*10:L===2?rnd(2,19)*5:rnd(1,99);
    const{opts,ans}=mkOpts(pc(n),[pc(n+10),pc(100-n),pc(Math.max(1,n-5)),pc(Math.max(1,Math.round(n/10)))].filter(x=>parseInt(x)<=100),()=>pc(rnd(1,99)));
    return{type:'grid',kind:'mc',html:`What <b>percent</b> of the grid is shaded?${miniGrid(n)}`,opts,ans,explain:`${n} squares out of 100 → ${fr(n,100)} = <b>${n}%</b>`}};
  const f2p=L=>{const dens=L===1?[2,4,5,10]:L===2?[20,25,50,10]:[4,5,20,25,50];const den=pick(dens);let nu=rnd(1,den-1);if(den===2)nu=1;
    const m=100/den,p=nu*m;const{opts,ans}=mkOpts(pc(p),[pc(nu),pc(100-p),pc(Math.round(p/10)||1),pc(p+10),pc(den)].filter(x=>parseInt(x)<=100),()=>pc(rnd(1,99)));
    return{type:'f2p',kind:'mc',html:`Write ${fr(nu,den)} as a <b>percentage</b>.`,opts,ans,explain:`${den} × ${m} = 100, so multiply top and bottom by ${m}: ${fr(nu,den)} = ${fr(nu*m,100)} = <b>${p}%</b>`}};
  const p2f=L=>{const c=pick(SIMPLE.slice(0,L===1?6:12));const others=shuffle(SIMPLE.filter(s=>s[2]!==c[2])).slice(0,3);
    const arr=shuffle([c,...others]);return{type:'p2f',kind:'mc',html:`Which fraction equals <b>${c[2]}%</b>?`,opts:arr.map(s=>fr(s[0],s[1])),ans:arr.indexOf(c),explain:`${c[2]}% = ${fr(c[2],100)}. Simplify it: ${fr(c[0],c[1])}`}};
  const d2p=()=>{const n=rnd(1,99);const{opts,ans}=mkOpts(pc(n),[pc(Math.max(1,Math.round(n/10))),pc(Math.min(100,n*10)),pc(100-n)].filter(x=>parseInt(x)<=100),()=>pc(rnd(1,99)));
    return{type:'d2p',kind:'mc',html:`Write <b>${(n/100).toFixed(2)}</b> as a percentage.`,opts,ans,explain:`${(n/100).toFixed(2)} is ${n} hundredths = ${fr(n,100)} = <b>${n}%</b>`}};
  const p2d=()=>{const n=rnd(1,99);const c=(n/100).toFixed(2);const{opts,ans}=mkOpts(c,[(n/10).toFixed(1),n.toFixed(1),(n/1000).toFixed(3),(n/100+.1).toFixed(2)],()=>(rnd(1,99)/100).toFixed(2));
    return{type:'p2d',kind:'mc',html:`Write <b>${n}%</b> as a decimal.`,opts,ans,explain:`${n}% = ${fr(n,100)} = <b>${c}</b> (two decimal places)`}};
  const raw=()=>{const den=pick([20,25,50,10]),nu=rnd(2,den-1),p=nu*100/den;
    const{opts,ans}=mkOpts(pc(p),[pc(nu),pc(100-p),pc(den-nu)].filter(x=>parseInt(x)<=100),()=>pc(rnd(1,99)));
    return{type:'raw',kind:'mc',html:`A quiz has <b>${den}</b> questions. Mochi got <b>${nu}</b> right. What <b>percent</b> is that?`,opts,ans,explain:`Careful: ${nu} is a <i>count</i>, not a percent! Out of ${den} → ${fr(nu,den)} = ${fr(p,100)} = <b>${p}%</b>`}};
  const convert=L=>{const den=pick(L===1?[2,4,5,10]:[20,25,50,5]);let nu=rnd(1,den-1);if(den===2)nu=1;const m=100/den;
    return{type:'convert',kind:'num',html:`${BIG}${fr(nu,den)} = ? %</span>`,ans:nu*m,explain:`${den} × ${m} = 100, so ${nu} × ${m} = <b>${nu*m}</b>. ${fr(nu,den)} = ${nu*m}%`}};
  const ofamt=L=>{let p,base,money=false;
    if(L===1){p=pick([50,10,25]);base=pick(p===25?[20,40,60,80,100,200]:p===10?[30,50,70,90,150,200]:[20,40,60,80,100,200])}
    else{p=pick(L===2?[20,30,75,5,40]:[15,35,45,60,80,5,25]);base=pick([20,40,60,80,100,120,200]);money=L===3&&Math.random()<.6}
    const ans=p*base/100,F=n=>(money?'$':'')+n;
    let ex;if(p===50)ex=`50% is half: ${base} ÷ 2 = <b>${ans}</b>`;else if(p===25)ex=`25% is a quarter: ${base} ÷ 4 = <b>${ans}</b>`;
    else if(p%10===0)ex=`10% of ${base} = ${base/10}. ${p}% is ${p/10} lots of that: ${p/10} × ${base/10} = <b>${ans}</b>`;
    else ex=`5% of ${base} = ${base/20}. ${p}% is ${p/5} lots of that: ${p/5} × ${base/20} = <b>${ans}</b>`;
    return{type:'ofamt',kind:'num',html:`${BIG}${p}% of ${F(base)}</span><br>= ?`,ans,explain:ex}};
  const compare=L=>{let a;do{a=[];const used=new Set();while(a.length<3){const den=pick([4,5,10,20,25,50]);const nu=rnd(1,den-1);const p=nu*100/den;if(p>=10&&p<=95&&!used.has(p)){used.add(p);a.push({nu,den,p})}}}while(false);
    const gt=L===2?true:Math.random()<.65,t=gt?Math.max(...a.map(x=>x.p)):Math.min(...a.map(x=>x.p));
    return{type:'compare',kind:'mc',html:`Which fraction is the <b>${gt?'GREATEST':'SMALLEST'}</b>?`,opts:a.map(x=>fr(x.nu,x.den)),ans:a.findIndex(x=>x.p===t),explain:`Turn each into a percent: ${a.map(x=>`${x.nu}/${x.den} = ${x.p}%`).join(', ')}. The ${gt?'greatest':'smallest'} is <b>${t}%</b>.`}};
  const G={grid,f2p,p2f,d2p,p2d,raw,convert,ofamt,compare};
  const pools={1:['grid','grid','f2p','p2f','d2p','convert','ofamt'],2:['grid','f2p','p2f','d2p','p2d','raw','convert','ofamt','compare'],3:['f2p','p2d','raw','convert','ofamt','ofamt','compare','compare','d2p']};
  return{...G,make(belt,last){const L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last),ty=pick(pool),q=G[ty](L);q.level=L;return q}}
})();

/* ---------------- learn scenes ---------------- */
const learn=(H)=>{const{say,ctl,sc,later,lock,finish}=H;return[
 {t:'WHAT IS PER CENT?',run(){
  const d=sc('<div id="gh"></div><div class="readout"><div class="bignum" id="rv">0%</div><div class="rl" id="rl">tap the squares!</div>'+ctl([['1','+1'],['10','+10','teal'],['-1','−1','cream'],['0','CLEAR','cream']])+'</div>');
  const upd=n=>{$('#rv',d).textContent=n+'%';$('#rl',d).innerHTML=n===0?'nothing shaded yet':`<b>${n}</b> out of 100 squares<br>= <b>${n} per cent</b> = <b>${n}%</b>`;if(n>0)sfx.hit()};
  const g=makeGrid('hundredths',upd);$('#gh',d).append(g.el);g.set(0);
  say("<b>Per cent</b> means <b>out of 100</b>. The sign <b>%</b> is a little 1 and two zeros!<br>This grid has <b>100 squares</b>, so every square is <b>1%</b>. Tap to shade some!");
  later(()=>g.set(37),900);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;g.set(a==='0'?0:g.n+ +a)})}},

 {t:'FRACTION = DECIMAL = PERCENT',run(){
  const d=sc('<div id="gh"></div><div class="readout"><div id="rv"></div><div class="rl" id="rl"></div>'+ctl([['1','+1'],['10','+10','teal'],['-1','−1','cream'],['0','CLEAR','cream']])+'</div>');
  const upd=n=>{$('#rv',d).innerHTML=tri(n);$('#rl',d).innerHTML=`${n} hundredths = ${n} per cent<br><span class="note">Three ways to say the <b>same amount</b>!</span>`;if(n>0)sfx.hit()};
  const g=makeGrid('hundredths',upd);$('#gh',d).append(g.el);g.set(0);
  say("Every shaded amount can be written <b>3 ways</b>: as a <b>fraction</b> out of 100, a <b>decimal</b>, and a <b>percentage</b>. Build <b>0.07</b>: what is that as a percent?");
  later(()=>g.set(24),800);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;g.set(a==='0'?0:g.n+ +a)})}},

 {t:'BENCHMARK PERCENTAGES',run(){
  const B=[[50,fr(1,2)],[25,fr(1,4)],[75,fr(3,4)],[10,fr(1,10)],[20,fr(1,5)],[1,fr(1,100)]];
  const d=sc('<div id="gh"></div><div class="readout"><div class="bignum" id="rv">?</div><div class="rl" id="rl">Pick a fraction!</div>'+ctl(B.map(([p,f])=>[p,f,p===25?'teal':p===50||p===75?'':'cream']))+'</div>');
  const g=makeGrid('hundredths');$('#gh',d).append(g.el);
  const info={50:'Half of the grid',25:'One quarter',75:'Three quarters',10:'One tenth',20:'One fifth',1:'One hundredth'};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const p=+b.dataset.a;g.set(p);sfx.hit();$('#rv',d).textContent=p+'%';$('#rl',d).innerHTML=`${info[p]}<br>${B.find(x=>x[0]===p)[1]} = ${fr(p,100)} = <b>${(p/100).toFixed(2)}</b> = <b>${p}%</b>`});
  say("Some percentages are <b>super useful</b>. Learn these <b>benchmarks</b>: <b>50% = half</b>, <b>25% = quarter</b>, <b>75% = three quarters</b>, <b>10% = tenth</b>. Tap each one!");
  later(()=>d.querySelector('[data-a="50"]').click(),900)}},

 {t:'MAKE 100!',run(){
  let den=4,nu=1;
  const d=sc('<div id="gh"></div><div class="readout"><div class="eq" id="eq"></div><div class="bignum" id="rv"></div>'+'<div class="note"><b>BOTTOM NUMBER</b></div>'+ctl([['d2','2','cream'],['d4','4'],['d5','5','teal'],['d10','10','cream'],['d20','20'],['d25','25','teal'],['d50','50','cream']])+ctl([['+','+1 TOP'],['-','−1 TOP','cream']])+'</div>');
  const g=makeGrid('hundredths');$('#gh',d).append(g.el);
  const upd=()=>{const m=100/den,p=nu*m;g.set(p);$('#eq',d).innerHTML=`${fr(nu,den)} <b>× ${m}</b> on the top <i>and</i> the bottom<br>= ${fr(nu*m,100)}`;$('#rv',d).textContent=p+'%'};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;sfx.click();if(a[0]==='d'){den=+a.slice(1)||2;if(a==='d2')den=2;nu=Math.min(nu,den)||1}else if(a==='+')nu=Math.min(den,nu+1);else nu=Math.max(1,nu-1);upd()});
  upd();
  say("To change a fraction into a percent, <b>make the bottom number 100</b>! Multiply the bottom by something to reach 100, then do the <b>same to the top</b>.<br>Try different bottoms: 2, 4, 5, 10, 20, 25 and 50 all go into 100.")}},

 {t:'WHO WON? COMPARE!',run(){
  const T=[['TIGERS',3,5],['SHARKS',7,10],['EAGLES',15,20]];let seen=new Set();
  const d=sc(`<div style="width:min(92vw,600px)"><div class="cap">Who won the biggest SHARE of their games?</div><div class="lines">${T.map(([n,a,b],k)=>`<div class="lrow tm" data-k="${k}" style="cursor:pointer"><span>${n}<br>${fr(a,b)}</span><i data-w="0"></i><b class="pcl"></b></div>`).join('')}</div><div class="eq" id="eq">Tap a team to turn its fraction into a percent.</div></div>`);
  say("Three teams, three different fractions. <b>It's hard to tell who did best!</b> Tap each team to change its fraction to a <b>percent</b> so we can compare fairly.");
  d.addEventListener('click',e=>{const r=e.target.closest('.tm');if(!r)return;const k=+r.dataset.k,[n,a,b]=T[k],p=a*100/b;sfx.hit();seen.add(k);const bar=$('i',r);bar.style.width=`calc(${p}% * .8)`;$('.pcl',r).textContent=p+'%';$('.pcl',r).style.cssText='color:#fff7e6;font-family:var(--display)';
   $('#eq',d).innerHTML=`${n}: ${fr(a,b)} = ${fr(p,100)} = <b>${p}%</b>`;
   if(seen.size===3){say("<b>EAGLES win with 75%!</b> Once everything is out of 100, we can compare easily. That's why percentages are so handy. 🏆",'wow');confetti();sfx.win()}})}},

 {t:'WORKED EXAMPLE',run(){
  let s=0;
  const d=sc(`<div style="width:100%;text-align:center"><div class="qt" style="font-family:var(--display);font-size:1.2rem;color:var(--cream);text-shadow:3px 3px 0 var(--ink)">12 out of 20 students are wearing a hat.<br>What percent is that?</div><div id="gh" style="display:flex;justify-content:center"></div><div class="eq" id="eq">Press <b>SHOW ME</b> to work it out step by step.</div><div class="ctl"><button class="btn red" id="shw">SHOW ME ▶</button></div></div>`);
  const g=makeGrid('hundredths');$('#gh',d).append(g.el);
  const steps=[
   [`Write it as a fraction: ${fr(12,20)}`,'Step 1: <b>12 out of 20</b> is the fraction <b>12/20</b>.',0],
   [`${fr(12,20)} = ${fr('12 × 5','20 × 5')}`,'Step 2: How many 20s make 100? <b>20 × 5 = 100</b>. So multiply the top and the bottom by <b>5</b>.',0],
   [`${fr('12 × 5','20 × 5')} = ${fr(60,100)}`,'Step 3: 12 × 5 = 60 and 20 × 5 = 100. That makes <b>60 out of 100</b>!',60],
   [`${fr(60,100)} = 0.60 = <b>60%</b>`,"Step 4: 60 out of 100 is <b>60 per cent</b>. 🎉 Notice 12 is <i>not</i> the percent: the count changes when the bottom changes!",60]];
  say("Let's change <b>12/20</b> into a percent. First, <b>make the bottom number 100</b>.");
  $('#shw',d).onclick=()=>{sfx.click();const[eq,txt,n]=steps[s];$('#eq',d).innerHTML=eq;g.set(n);say(txt,s===3?'wow':'happy');if(s===3){confetti();sfx.win();$('#shw',d).hidden=true}s++;if(s<4)$('#shw',d).textContent='NEXT ▶'}}},

 {t:'YOUR TURN!',gate:true,run(){
  const q=Gen8.f2p(1);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
  say("Now <b>you</b> try! Turn the fraction into a percent. Make the bottom 100!",'think');lock(true);
  mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You can change fractions into percentages!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;finish()}else{sfx.bad();say("Not quite. What do you multiply the <b>bottom</b> by to get 100? Do the same to the <b>top</b>!",'dizzy')}},false)}}
]};

/* ---------------- word problems ---------------- */
const problems=[
 {t:'THE SUSHI TRAY',story:'A sushi tray holds <b>20 pieces</b>. <b>5</b> of them are salmon. What <b>percent</b> of the tray is salmon?',plain:'A sushi tray holds 20 pieces. 5 of them are salmon. What percent of the tray is salmon?',ans:25,unit:'%',wrong:'Remember: 5 is the count, not the percent. Change 5/20 to a fraction out of 100.',
  hint:'Write 5 out of 20 as a fraction. Then make the bottom <b>100</b>: what do you multiply 20 by?',sol:['Write the fraction: <b>5/20</b>.','20 × 5 = 100, so multiply the top by 5 as well: 5 × 5 = 25.','5/20 = 25/100 = <b>25%</b> salmon.']},
 {t:'DOJO TEAMS',story:'Team Fox won <b>7 out of 10</b> games. Team Cat won <b>16 out of 20</b> games. What <b>percent</b> did the <b>better</b> team win?',plain:'Team Fox won 7 out of 10 games. Team Cat won 16 out of 20 games. What percent did the better team win?',ans:80,unit:'%',wrong:'Change BOTH teams into percentages first, then pick the bigger one.',
  hint:'Turn each fraction into a percent so you can compare fairly: 7/10 and 16/20.',sol:['Team Fox: 7/10 → 10 × 10 = 100, so 70/100 = <b>70%</b>.','Team Cat: 16/20 → 20 × 5 = 100, so 80/100 = <b>80%</b>.','80% is more than 70%, so the better team (Cat) won <b>80%</b>.']},
 {t:'THE SCOOTER SALE',story:'Taro saved <b>$150</b>. He spent <b>30%</b> of it on a new scooter. How many <b>dollars</b> did the scooter cost?',plain:'Taro saved $150. He spent 30% of it on a new scooter. How many dollars did the scooter cost?',ans:45,unit:'$',wrong:'Find 10% first (divide by 10), then work out 30%.',
  hint:'Find <b>10%</b> of $150 first (divide by 10). Then 30% is three lots of that.',sol:['10% of $150 = 150 ÷ 10 = <b>$15</b>.','30% is 3 lots of 10%: 3 × $15.','3 × 15 = <b>$45</b> for the scooter.']}];

/* ---------------- too-hard help steps ---------------- */
const help=(H)=>{const{box,say,check,chk}=H;const B=()=>box();return[
 {t:'PER CENT = OUT OF 100',kj:'%',run(done){
  B().innerHTML=`<div id="gh"></div><div class="rl" id="gr">Tap the squares!</div>`;
  const g=makeGrid('hundredths',n=>{$('#gr').innerHTML=n?`<b>${n}</b> out of 100 = <b>${n}%</b>`:'Tap the squares!'});$('#gh').append(g.el);g.set(0);
  say("<b>Per cent</b> means <b>out of 100</b>. A century is 100 years. A <i>cent</i>ury! This grid has 100 squares, so <b>1 square = 1%</b>.");
  check(chk('Per cent means out of…',['100','10','1000'],0,'Think of a century: 100 years.'),done)}},
 {t:'SHADE THE GRID',kj:'%',run(done){
  B().innerHTML=`<div id="gh"></div><div class="rl" id="gr">Shade <b>40</b> squares</div>`;let ok=false;
  const g=makeGrid('hundredths',n=>{$('#gr').innerHTML=`<b>${n}</b> out of 100 = <b>${n}%</b> <span class="note">(target 40%)</span>`;if(n===40&&!ok){ok=true;confetti();sfx.win();say("🎯 40 squares out of 100 is <b>40%</b>!",'wow')}});$('#gh').append(g.el);g.set(0);
  say("Shade exactly <b>40 squares</b>. Tap square 40 and everything before it fills in. What percent is that?");
  check(chk('40 squares out of 100 squares is…',['40%','4%','60%'],0,'Out of 100, so the number of squares is the percent.'),done)}},
 {t:'HALF, QUARTER, 3 QUARTERS',kj:'%',run(done){
  B().innerHTML=`<div id="gh"></div><div class="rl" id="gr">Pick one!</div><div class="ctl"><button class="btn sm" data-p="50">½</button><button class="btn sm teal" data-p="25">¼</button><button class="btn sm" data-p="75">¾</button></div>`;
  const g=makeGrid('hundredths');$('#gh').append(g.el);
  B().onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=+b.dataset.p;sfx.hit();g.set(p);$('#gr').innerHTML=`${{50:'Half',25:'A quarter',75:'Three quarters'}[p]} = ${fr(p,100)} = <b>${p}%</b>`};
  say("Three amounts you'll use <b>all the time</b>: <b>half = 50%</b>, <b>a quarter = 25%</b>, <b>three quarters = 75%</b>. Tap each one!");
  check(chk('A quarter (¼) is the same as…',['25%','14%','4%'],0,'Four quarters make 100%, and 100 ÷ 4 = 25.'),done)}},
 {t:'MAKE THE BOTTOM 100',kj:'%',run(done){
  let den=5;B().innerHTML=`<div class="eq" id="eq"></div><div class="ctl">${[2,4,5,10,20,25].map(d=>`<button class="btn sm ${d===5?'':'cream'}" data-d="${d}">${d}</button>`).join('')}</div><div class="bignum" id="rv"></div>`;
  const upd=()=>{const m=100/den;$('#eq').innerHTML=`${fr(1,den)} <b>× ${m}</b> top and bottom = ${fr(m,100)}`;$('#rv').textContent=m+'%'};
  B().onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;sfx.click();den=+b.dataset.d;upd()};upd();
  say("How many times does the bottom number go into 100? Multiply the <b>bottom</b> by that to make <b>100</b>, then <b>multiply the top by the same number</b>. Try different bottoms!");
  check(chk('3/5 = ?/100',['60/100','35/100','30/100'],0,'5 × 20 = 100, so multiply 3 by 20 too: 60.'),done)}},
 {t:'DECIMALS AND PERCENT',kj:'%',run(done){
  let n=7;B().innerHTML=`<div id="rv"></div><div class="ctl"><button class="btn sm" data-a="1">+1</button><button class="btn sm teal" data-a="10">+10</button><button class="btn sm cream" data-a="-1">−1</button><button class="btn sm cream" data-a="0">CLEAR</button></div>`;
  const upd=()=>{$('#rv').innerHTML=tri(n)};
  B().onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.click();const a=+b.dataset.a;n=a===0?0:Math.max(0,Math.min(100,n+a));upd()};upd();
  say("A percent is just <b>hundredths</b>! <b>7%</b> is 7 hundredths = <b>0.07</b>. To change a percent into a decimal, think: hundredths means <b>two decimal places</b>.");
  check(chk('9% as a decimal is…',['0.09','0.9','9.0'],0,'9 hundredths = 0.09. Two decimal places.'),done)}},
 {t:'THE 10% TRICK',kj:'%',run(done){
  B().innerHTML=`<div class="bar" id="bar" style="margin-bottom:10px">${'<i class="piece"></i>'.repeat(10)}</div><div class="rl" id="rd">Tap bars: each is 10% of <b>60</b></div>`;
  B().onclick=e=>{const p=e.target.closest('.piece');if(!p)return;sfx.click();p.classList.toggle('eaten');const n=$$('.eaten',B()).length;$('#rd').innerHTML=n?`${n} bar${n>1?'s':''} = <b>${n*10}%</b> of 60 = ${n} × 6 = <b>${n*6}</b>`:'Tap bars: each is 10% of <b>60</b>'};
  say("This bar is <b>60</b>. Cut it into <b>10 equal bars</b>. Each bar is <b>10%</b>, and 60 ÷ 10 = <b>6</b>. Tap bars to find <b>20%, 30%, 40%…</b>");
  check(chk('10% of 80 is…',['8','80','10'],0,'10% means ÷10. 80 ÷ 10 = 8.'),done)}},
 {t:"WHO'S BIGGER?",kj:'%',run(done){
  B().innerHTML=`<div class="big0"><span>3/5</span><span style="font-size:2rem">VS</span><span>7/10</span></div><div id="cb"></div><div class="ctl"><button class="btn red" id="az">MAKE THEM %</button></div>`;
  $('#az').onclick=()=>{sfx.hit();$('#cb').innerHTML=`<div class="lines"><div class="lrow"><span>3/5 = 60%</span><i class="cmpbar" style="width:0" data-w="60"></i></div><div class="lrow"><span>7/10 = 70%</span><i class="cmpbar" style="width:0" data-w="70"></i></div></div>`;setTimeout(()=>$$('.cmpbar',B()).forEach(i=>i.style.width=`calc(${i.dataset.w}% * .8)`),50);$('#az').hidden=true;say("60% vs 70%: <b>7/10 is bigger!</b> Change both to percentages and the comparing is easy.",'wow')};
  say("Which is bigger, <b>3/5</b> or <b>7/10</b>? The bottoms are different, so it's tricky! Press the button to turn <b>both into percentages</b>.");
  check(chk('Which is bigger?',['4/5','7/10'],0,'4/5 = 80% and 7/10 = 70%.'),done)}}
]};

CHAP[8]={learn,problems,gen:Gen8,help,
 belts:[{id:1,n:'WHITE BELT',k:'🥋',c:'#fff7e6',d:'Per cent, grids & benchmarks'},{id:2,n:'YELLOW BELT',k:'🥋',c:'#fbc92e',d:'Fractions, decimals & percents'},{id:3,n:'GREEN BELT',k:'🥋',c:'#8fdc3a',d:'Comparing & % of an amount'},{id:4,n:'BLACK BELT',k:'🥋',c:'#9a8fb0',d:'BOSS MIX: everything!'}],
 helpMap:{grid:1,f2p:3,p2f:2,d2p:4,p2d:4,raw:1,convert:3,ofamt:5,compare:6},
 lbl:{grid:'SHADED GRID',f2p:'FRACTION → PERCENT',p2f:'PERCENT → FRACTION',d2p:'DECIMAL → PERCENT',p2d:'PERCENT → DECIMAL',raw:'COUNT vs PERCENT',convert:'MAKE 100',ofamt:'PERCENT OF AN AMOUNT',compare:'COMPARE'}};
window.Gen8=Gen8;
})();
