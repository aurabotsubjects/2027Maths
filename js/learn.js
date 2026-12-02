'use strict';
/* ============ LEARN: interactive animation + worked example ============ */
const Learn=(()=>{
  let i=0,timers=[],locked=false,doneSet=new Set();
  const stage=()=>$('#lStage'),later=(f,ms)=>timers.push(setTimeout(f,ms));
  const say=(html,mood='happy')=>{const b=$('#lText');b.innerHTML=html;$('#lChar').innerHTML=char('fox',mood,360);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
  const ctl=(items)=>`<div class="ctl">${items.map(([a,t,c])=>`<button class="btn sm ${c||''}" data-a="${a}">${t}</button>`).join('')}</div>`;
  const lock=(v)=>{locked=v;$('#lNext').disabled=v};
  const sc=(inner)=>{stage().innerHTML='';const d=h(`<div class="sc">${inner}</div>`);stage().append(d);return d};

  const scenes7=[
  {t:'ONE WHOLE',run(){
    const g=makeGrid('whole');g.set(100);g.el.classList.add('intro');$$('.gcell',g.el).forEach((c,k)=>c.style.animationDelay=k*7+'ms');
    const d=sc('<div id="gh"></div><div class="readout"><div class="bignum">1</div><div class="rl">1 WHOLE</div></div>');$('#gh',d).append(g.el);
    say("Meet <b>1 whole</b>: this big square is worth <b>1</b>.<br>But what if we need <i>less</i> than one whole? Let's slice it! ✂️")}},

  {t:'SLICE IT: TENTHS',run(){
    const d=sc('<div id="gh"></div><div class="readout"><div class="bignum" id="rv">1</div><div class="rl" id="rl">1 whole</div>'+ctl([['1','+1 TENTH'],['-1','−1','cream'],['all','ALL','teal'],['0','CLEAR','cream']])+'</div>');
    const upd=n=>{if(g.el.dataset.mode==='whole'&&n===100){return}const t=n/10;$('#rv',d).textContent=n===100?'1':n===0?'0':'0.'+t;$('#rl',d).innerHTML=n===0?'nothing yet':n===100?'10 tenths = 1 whole':`${pl(t,'tenth')} = ${fr(t,10)} = <b>0.${t}</b>`;if(n>0&&n<100)sfx.hit()};
    const g=makeGrid('whole',upd);g.set(100);$('#gh',d).append(g.el);
    say("Chop the whole into <b>10 equal strips</b>. Each strip is <b>1 tenth</b>, that's <b>1/10</b> or <b>0.1</b>.<br>Tap the strips (or use the buttons) to build tenths!");
    later(()=>{g.mode('tenths');later(()=>{g.set(30)},900)},900);
    d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;g.mode('tenths');const a=b.dataset.a;g.set(a==='all'?100:a==='0'?0:g.n+(+a)*10)})}},

  {t:'SLICE AGAIN: HUNDREDTHS',run(){
    const d=sc('<div id="gh"></div><div class="readout"><div class="bignum" id="rv">0.00</div><div class="rl" id="rl">nothing yet</div>'+ctl([['1','+1 HUNDREDTH'],['10','+1 TENTH','teal'],['-1','−1','cream'],['0','CLEAR','cream']])+'</div>');
    const upd=n=>{const t=Math.floor(n/10),hs=n%10;$('#rv',d).textContent=n===100?'1':(n/100).toFixed(2);const parts=[];if(t)parts.push(pl(t,'tenth'));if(hs)parts.push(pl(hs,'hundredth'));$('#rl',d).innerHTML=n===0?'nothing yet':`${parts.join(' and ')}<br>${fr(n,100)} = <b>${n===100?'1':(n/100).toFixed(2)}</b>`;if(n>0){sfx.hit();if(n%10===0&&n<100)say(`🎉 <b>10 hundredths = 1 tenth!</b> You filled a whole strip: ${n/10} tenth${n==10?'':'s'} = ${(n/100).toFixed(1)}`,'wow')}};
    const g=makeGrid('tenths',upd);$('#gh',d).append(g.el);g.set(0);
    say("Now slice <b>each tenth</b> into <b>10 tiny squares</b>. Each one is <b>1 hundredth</b>: <b>1/100</b> or <b>0.01</b>.<br>Tap any square, or build a number like <b>0.37</b>!");
    later(()=>g.mode('hundredths'),700);
    d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;g.mode('hundredths');const a=b.dataset.a;g.set(a==='0'?0:g.n+(+a))})}},

  {t:'ZOOM IN: THOUSANDTHS',run(){
    const d=sc('<div id="gh" style="width:min(40vw,170px)"></div><div style="font-size:3rem">🔍➡️</div><div><div class="sliverbox" id="sb"></div></div><div class="readout"><div class="bignum" id="rv">0.000</div><div class="rl" id="rl">tap the slivers!</div></div>');
    const g=makeGrid('hundredths');g.set(0);$('#gh',d).append(g.el);g.el.style.width='100%';$$('.gcell',g.el)[0].classList.add('hl');
    const sb=$('#sb',d);for(let k=0;k<10;k++)sb.append(h('<i class="sl"></i>'));let m=0;
    const set=n=>{m=n;$$('.sl',sb).forEach((s,k)=>s.classList.toggle('on',k<m));$('#rv',d).textContent=m===10?'0.01':(m/1000).toFixed(3);$('#rl',d).innerHTML=m===0?'tap the slivers!':m===10?'10 thousandths = <b>1 hundredth</b> (0.01)':`${pl(m,'thousandth')} = ${fr(m,1000)} = <b>${(m/1000).toFixed(3)}</b>`;if(m)sfx.hit()};
    sb.addEventListener('click',e=>{const s=e.target.closest('.sl');if(!s)return;const k=$$('.sl',sb).indexOf(s);set(m===k+1?k:k+1)});
    say("Zoom into <b>one tiny hundredth</b> square and cut it into <b>10 slivers</b>. Each sliver is <b>1 thousandth</b>: <b>1/1000</b> or <b>0.001</b>. Super tiny! 🔬");
    later(()=>sb.classList.add('open'),600)}},

  {t:'THE PLACE VALUE CHART',run(){
    const dg=[0,0,0,0],cols=[['ONES',0],['.'],['TENTHS',1],['HUNDREDTHS',2],['THOUSANDTHS',3]];
    const d=sc(`<div style="width:100%"><div class="pv">${cols.map(c=>c.length===1?'<div class="pvdot">.</div>':`<div class="pvc"><small>${c[0]}</small><button data-c="${c[1]}" data-d="1">▲</button><div class="dig" id="d${c[1]}">0</div><button data-c="${c[1]}" data-d="-1">▼</button></div>`).join('')}</div><div class="wordsline" id="wl"></div><div id="bl"></div></div>`);
    const upd=()=>{dg.forEach((v,k)=>$('#d'+k,d).textContent=v);const raw=`${dg[0]}.${dg[1]}${dg[2]}${dg[3]}`;const t=raw.replace(/0+$/,'').replace(/\.$/,'');$('#wl',d).innerHTML=`<span class="bignum" style="font-size:2.4rem;-webkit-text-stroke-width:5px">${raw}</span><br>${decWords(t)}`;$('#bl',d).innerHTML=blocksHTML({w:dg[0],t:dg[1],h:dg[2],th:dg[3]})};
    d.addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b)return;sfx.click();const c=+b.dataset.c;dg[c]=(dg[c]+ +b.dataset.d+10)%10;upd()});
    dg[0]=1;dg[1]=3;dg[2]=4;upd();
    say("This chart tells every digit its <b>value</b>. Press ▲ ▼ to build a number.<br>Watch the <b>blocks</b> and the <b>words</b> change! Try <b>2.305</b>: what happens when a place is <b>0</b>?")}},

  {t:'WORKED EXAMPLE',run(){
    const ex={w:1,t:2,h:6,th:3};let step=0;
    const d=sc(`<div style="width:100%;text-align:center"><div class="qt" style="font-family:var(--display);font-size:1.2rem;color:var(--cream);text-shadow:3px 3px 0 var(--ink)">What number do these blocks show?</div><div id="bk">${blocksHTML(ex).replace('class="blocks"','class="blocks dim" id="bb"')}</div><div class="slots"><b id="s0">_</b><b class="dp">.</b><b id="s1">_</b><b id="s2">_</b><b id="s3">_</b></div><div class="eq" id="eq">Press <b>SHOW ME</b> to count each kind of block.</div><div class="ctl"><button class="btn red" id="shw">SHOW ME ▶</button></div></div>`);
    const labels={w:['wholes',ex.w,'s0','flat squares'],t:['tenths',ex.t,'s1','rods'],h:['hundredths',ex.h,'s2','small squares'],th:['thousandths',ex.th,'s3','dots']};
    const order=['w','t','h','th'],SG={w:'whole',t:'tenth',h:'hundredth',th:'thousandth'},lab=k=>pl(labels[k][1],SG[k]);
    // add labels
    $$('.bgrp',d).forEach(g=>{const k=g.dataset.k;g.append(h(`<div class="bgl">${lab(k)}</div>`))});
    say("Let's count each kind of block, <b>biggest to smallest</b>, and write the number in the place value slots.");
    const says=['Start with the <b>big flat squares</b>. Each one is a whole.','Next the <b>rods</b>: each rod is one <b>tenth</b>.','Now the <b>small squares</b>: each is one <b>hundredth</b>.','Finally the tiny <b>dots</b>: each is one <b>thousandth</b>.'];
    $('#shw',d).onclick=()=>{sfx.click();
      if(step<4){const k=order[step];$$('.bgrp',d).forEach(g=>g.classList.toggle('hi',g.dataset.k===k));const s=$('#'+labels[k][2],d);s.textContent=labels[k][1];s.classList.add('fill');$('#eq',d).innerHTML=`${lab(k)} → write <b>${labels[k][1]}</b> in the ${labels[k][0]} place`;say(says[step]);sfx.hit();step++;if(step===4)$('#shw',d).textContent='PUT IT TOGETHER ▶'}
      else if(step===4){$$('.bgrp',d).forEach(g=>g.classList.add('hi'));const n='1.263';$('#eq',d).innerHTML=`<b>${n}</b> = 1 + 0.2 + 0.06 + 0.003<br>In words: <b>${decWords(n)}</b>`;say("The blocks show <b>1.263</b>! Notice the <b>decimal point</b> goes right after the wholes. 🎉",'wow');confetti();sfx.win();step++;$('#shw',d).hidden=true}};
  }},

  {t:'YOUR TURN!',gate:true,run(){
    const q=Gen.blocks(2);const d=sc(`<div class="qbox"><div class="qt">${q.html}</div><div id="ans"></div><div id="fb"></div></div>`);
    say("Now <b>you</b> try! Count the blocks and pick the right decimal.",'think');lock(true);
    mcUI(q,$('#ans',d),(ok)=>{if(ok){sfx.ok();confetti();say("YES! 🎉 You can read decimals from blocks!",'wow');$('#fb',d).innerHTML=`<div class="fb good">${q.explain}</div>`;doneSet.add(i);if(!S.done.learn){S.done.learn=true;saveS();setTimeout(()=>awardSticker('You finished the lesson!'),900)}lock(false);$('#lNext').textContent='WORD PROBLEMS ▶'}else{sfx.bad();say("Not quite. Count <b>each kind</b> of block again, <b>tenths first</b> after the point!",'dizzy')}},false)}}
  ];
  let scenes=scenes7;
  const finish=()=>{doneSet.add(i);if(!S.done.learn){S.done.learn=true;saveS();setTimeout(()=>awardSticker('You finished the lesson!'),900)}lock(false);$('#lNext').textContent='WORD PROBLEMS ▶'};
  const H={say,ctl,sc,later,lock,finish,stage};

  function show(n){timers.forEach(clearTimeout);timers=[];i=n;lock(false);$('#lNext').textContent='NEXT ▶';$('#lTitle').textContent=`${n+1}. ${scenes[n].t}`;
    $('#lDots').innerHTML=scenes.map((_,k)=>`<i class="${k===n?'on':k<n?'done':''}"></i>`).join('');$('#lPrev').disabled=n===0;scenes[n].run()}
  document.addEventListener('DOMContentLoaded',()=>{
    $('#lPrev').onclick=()=>{sfx.click();if(i>0)show(i-1)};
    $('#lNext').onclick=()=>{sfx.click();if(locked)return;if(i<scenes.length-1)show(i+1);else go('problems')};
  });
  return{enter(){const c=chap();scenes=c.learn?c.learn(H):scenes7;show(0)},show};
})();
