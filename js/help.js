'use strict';
/* ============ TOO HARD? Break it down into tiny steps ============ */
const Help=(()=>{
  let idx=0,reached=0,backTo='topic',timers=[];
  const box=()=>$('#hBox'),say=(t,m='happy')=>{const b=$('#hText');b.innerHTML=t;$('#hChar').innerHTML=char('dino',m,330);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
  const chk=(q,opts,ans,hint)=>({q,opts,ans,hint});
  const check=(c,done)=>{const el=h(`<div class="qbox" style="margin-top:8px"><div class="qt">${c.q}</div><div class="cc"></div></div>`);box().append(el);const o=opts=>shuffle(opts.map((t,i)=>({t,ok:i===c.ans})));const sh=o(c.opts),q={opts:sh.map(x=>x.t),ans:sh.findIndex(x=>x.ok)};
    mcUI(q,$('.cc',el),ok=>{if(ok){sfx.ok();confetti();say("🎉 Yes! You've got it. On to the next step!",'wow');done()}else{sfx.bad();say(`Almost! ${c.hint||'Have another look at the picture.'}`,'think')}},false)};
  const steps7=[
  {t:'ONE WHOLE',kj:'一',run(done){
    box().innerHTML=`<div class="bar whole"><div class="piece" style="flex:1"></div></div><div class="cap">1 WHOLE CHOCOLATE BAR = 1</div>`;
    say("Think of a <b>whole chocolate bar</b>. We call the whole bar <b>1</b>. Decimals are for amounts <i>smaller than a whole</i>, like a bit of the bar.");
    check(chk('A whole chocolate bar is worth…',['1','10','0.1'],0,'One whole thing is just 1.'),done)}},
  {t:'10 EQUAL PIECES',kj:'十',run(done){
    box().innerHTML=`<div class="bar" id="bar">${'<i class="piece"></i>'.repeat(10)}</div><div class="rl" id="rd">Tap pieces to eat them! 😋</div>`;
    say("Snap the bar into <b>10 equal pieces</b>. Each piece is <b>1 tenth</b>. Tap pieces to eat them and watch the decimal!");
    $('#bar').onclick=e=>{const p=e.target.closest('.piece');if(!p)return;sfx.click();p.classList.toggle('eaten');const n=$$('.eaten',box()).length;$('#rd').innerHTML=n===0?'Tap pieces to eat them! 😋':n===10?'All 10 tenths eaten = <b>1 whole</b> bar!':`You ate ${pl(n,'piece')} = ${fr(n,10)} = <b>0.${n}</b>`};
    check(chk('You ate 4 of the 10 pieces. As a decimal that is…',['0.4','4.0','0.04'],0,'Each piece is 1 tenth = 0.1, so 4 pieces = 4 tenths = 0.4.'),done)}},
  {t:'THE DECIMAL POINT',kj:'点',run(done){
    let w=3,t=7;box().innerHTML=`<div class="big0" id="bn"></div><div class="pv"><div class="pvc"><small>WHOLES</small><button data-c="w" data-d="1">▲</button><div class="dig" id="dw"></div><button data-c="w" data-d="-1">▼</button></div><div class="pvdot">.</div><div class="pvc"><small>TENTHS</small><button data-c="t" data-d="1">▲</button><div class="dig" id="dt"></div><button data-c="t" data-d="-1">▼</button></div></div><div id="bk"></div>`;
    const upd=()=>{$('#bn').textContent=`${w}.${t}`;$('#dw').textContent=w;$('#dt').textContent=t;$('#bk').innerHTML=blocksHTML({w,t})};
    box().onclick=e=>{const b=e.target.closest('button[data-c]');if(!b)return;sfx.click();const d=+b.dataset.d;if(b.dataset.c==='w')w=(w+d+6)%6;else t=(t+d+10)%10;upd()};upd();
    say("The <b>decimal point</b> is like a fence. <b>Whole</b> things go on the <b>left</b>. Little <b>pieces</b> go on the <b>right</b>. Change the digits!");
    check(chk('In <b>5.2</b>, which digit is the WHOLE number part?',['5','2','0.2'],0,'The whole number is on the left of the decimal point.'),done)}},
  {t:'MONEY HELPS!',kj:'金',run(done){
    let c=0;box().innerHTML=`<div class="coins">${[['$1',100],['10c',10],['5c',5],['1c',1]].map(([l,v])=>`<button class="coin" data-v="${v}">${l}</button>`).join('')}<button class="btn sm cream" id="cc0">CLEAR</button></div><div class="bignum" id="mt">$0.00</div><div class="rl" id="mr">Tap the coins!</div>`;
    const upd=()=>{$('#mt').textContent='$'+(c/100).toFixed(2);$('#mr').innerHTML=c===0?'Tap the coins!':`${pl(c,'cent')} = ${fr(c,100)} of a dollar = <b>$${(c/100).toFixed(2)}</b>`};
    box().onclick=e=>{const b=e.target.closest('.coin');if(b){sfx.hit();if(c+ +b.dataset.v<=500)c+=+b.dataset.v;upd()}if(e.target.id==='cc0'){c=0;upd()}};
    say("<b>Money is decimals!</b> $1 is 100 cents. So <b>1 cent</b> is 1 hundredth of a dollar = <b>0.01</b>. Tap coins to build amounts!");
    check(chk('7 cents is how many dollars?',['$0.07','$0.70','$7.00'],0,'100 cents = $1, so 1 cent = 0.01 and 7 cents = 0.07.'),done)}},
  {t:'TENTHS + HUNDREDTHS',kj:'百',run(done){
    box().innerHTML=`<div id="gh"></div><div class="rl" id="gr">Make <b>0.26</b>: 2 tenths and 6 hundredths</div><div class="ctl"><button class="btn sm teal" data-a="10">+1 TENTH</button><button class="btn sm" data-a="1">+1 HUNDREDTH</button><button class="btn sm cream" data-a="0">CLEAR</button></div>`;
    let ok=false;const g=makeGrid('tenths',n=>{$('#gr').innerHTML=`${pl(Math.floor(n/10),'tenth')} and ${pl(n%10,'hundredth')} = <b>${(n/100).toFixed(2)}</b> <span class="note">(target 0.26)</span>`;if(n===26&&!ok){ok=true;confetti();sfx.win();say("🎯 That's <b>0.26</b>: 2 tenths + 6 hundredths!",'wow')}});
    $('#gh').append(g.el);setTimeout(()=>g.mode('hundredths'),400);box().querySelector('.ctl').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;g.mode('hundredths');g.set(b.dataset.a==='0'?0:g.n+ +b.dataset.a)};
    say("Tenths are <b>strips</b>. Hundredths are <b>squares</b>. Build <b>0.26</b> using the buttons or by tapping the grid!");
    check(chk('0.52 is ___ tenths and ___ hundredths.',['5 tenths and 2 hundredths','2 tenths and 5 hundredths','52 tenths and 0 hundredths'],0,'The first digit after the point is tenths (5), the second is hundredths (2).'),done)}},
  {t:'THOUSANDTHS: TINY!',kj:'千',run(done){
    box().innerHTML=`<div class="lines">${[['1 whole','1',100],['1 tenth','0.1',10],['1 hundredth','0.01',1],['1 thousandth','0.001',.1]].map(([a,b,w])=>`<div class="lrow"><span>${a}<br>${b}</span><i data-w="${w}"></i></div>`).join('')}</div><div class="cap">EACH ONE IS 10 TIMES SMALLER!</div>`;
    setTimeout(()=>$$('i[data-w]',box()).forEach(i=>i.style.width=`calc(${i.dataset.w}% * .72)`),150);
    say("Every time we chop into 10 again, the pieces get <b>10 times smaller</b>. A <b>thousandth</b> is tiny, much smaller than a tenth!");
    check(chk('Which is the SMALLEST?',['0.1','0.01','0.001'],2,'More decimal places with a 1 at the end means a smaller piece. 0.001 is one thousandth.'),done)}},
  {t:'WHICH IS BIGGER?',kj:'大',run(done){
    box().innerHTML=`<div class="big0"><span>0.6</span><span style="font-size:2rem">VS</span><span>0.58</span></div><div id="cb"></div><div class="ctl"><button class="btn red" id="az">ADD A ZERO ✨</button></div>`;
    $('#az').onclick=()=>{sfx.hit();$('.big0 span',box()).innerHTML='0.6<u>0</u>';$('#cb').innerHTML=`<div class="lines"><div class="lrow"><span>0.60</span><i class="cmpbar" style="width:0" data-w="60"></i></div><div class="lrow"><span>0.58</span><i class="cmpbar" style="width:0" data-w="58"></i></div></div>`;setTimeout(()=>$$('.cmpbar',box()).forEach(i=>i.style.width=`calc(${i.dataset.w}% * .8)`),50);$('#az').hidden=true;say("Now both have <b>hundredths</b>: 60 hundredths beats 58 hundredths. <b>0.6 is bigger than 0.58!</b> Longer doesn't mean bigger.",'wow')};
    say("Which is bigger, <b>0.6</b> or <b>0.58</b>? Don't guess! Press the button to <b>make the places match</b>.");
    check(chk('Which is bigger?',['0.4','0.35'],0,'Make them match: 0.40 vs 0.35. 40 hundredths beats 35 hundredths.'),done)}}
  ];
  let steps=steps7,lastCh=7;
  const H={box,say,check,chk};
  function show(n){idx=n;$('#hTitle').textContent=`${n+1}. ${steps[n].t}`;let ok=n<reached;
    $('#hSteps').innerHTML=steps.map((s,k)=>`<button class="hs ${k===n?'on':k<reached?'done':''}" data-k="${k}" ${k>reached?'disabled':''}>${k+1}</button>`).join('');
    $('#hNext').disabled=!ok&&n===reached;$('#hNext').textContent=n===steps.length-1?"I'VE GOT IT! TRAINING ▶":'NEXT STEP ▶';
    box().onclick=null;steps[n].run(()=>{reached=Math.max(reached,n+1);$('#hNext').disabled=false;$$('.hs',$('#hSteps'))[n].classList.add('done');if(n+1<steps.length)$$('.hs',$('#hSteps'))[n+1].disabled=false;if(n===steps.length-1)S.done.help=true,saveS()})}
  document.addEventListener('DOMContentLoaded',()=>{
    $('#hSteps').onclick=e=>{const b=e.target.closest('.hs');if(b&&!b.disabled){sfx.click();show(+b.dataset.k)}};
    $('#hNext').onclick=()=>{sfx.click();if(idx<steps.length-1)show(idx+1);else go('practice')};
    $('#hBack').onclick=()=>go(backTo)});
  return{enter(arg){const c=chap();if(lastCh!==curCh){reached=0;lastCh=curCh}steps=c.help?c.help(H):steps7;backTo=['topic','learn','problems','practice'].includes(prev)?prev:'topic';if(backTo==='learn')backTo='topic';$('#helpBtn').classList.remove('nudge');reached=Math.max(reached,0);show(typeof arg==='number'?arg:0)},open(k){if(lastCh!==curCh){reached=0;lastCh=curCh}if(k>reached)reached=k;go('help',k)}}
})();
