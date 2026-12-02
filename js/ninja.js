/* ============ NINJA SLICE: the 5-minute bonus game ============ */
const Ninja=(()=>{
  const TIME=300;                                  // seconds
  const COL=[['#ff5c8a','#c2185b'],['#ffd23f','#e08a00'],['#5ce1a6','#0f9d6b'],['#5cc8ff','#1769c9'],['#b48cff','#6b3fd6']];
  const img={};['ninja_bg.jpg','ninja_bomb.png','ninja_title.png','ninja_sliced.png','ninja_legend.png','ninja_orb_1.png','ninja_orb_2.png','ninja_orb_3.png','ninja_orb_4.png','ninja_orb_5.png'].forEach(f=>{const i=new Image();i.onload=()=>img[f]=true;i.src='images/'+f});
  const css=document.createElement('style');css.textContent=`
#nj{position:fixed;inset:0;z-index:9999;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:radial-gradient(circle at 50% 28%,#4a2f8a 0,#1a1038 55%,#0b0720 100%);color:#fff}
#nj .bgi{position:absolute;inset:0;background-size:cover;background-position:center}
#nj .moon{position:absolute;left:50%;top:9%;width:min(34vw,34vh);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff7d6,#ffd96a 70%);box-shadow:0 0 90px 30px rgba(255,217,106,.35);opacity:.9}
#nj .bam{position:absolute;bottom:0;width:3.2vw;background:linear-gradient(90deg,#0a3d2a,#14805a,#0a3d2a);border-radius:6px 6px 0 0;opacity:.75}
#nj canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#nj .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:12px 16px;pointer-events:none;z-index:5}
#nj .hud>div,#nj .hud button{pointer-events:auto}
#nj .sc{font-size:clamp(2rem,6vw,3.6rem);font-weight:900;line-height:1;-webkit-text-stroke:3px #17111f;paint-order:stroke fill;text-shadow:0 5px 0 #17111f;color:#ffd23f}
#nj .tm{font-size:clamp(1.4rem,4vw,2.4rem);font-weight:900;-webkit-text-stroke:3px #17111f;paint-order:stroke fill;text-shadow:0 4px 0 #17111f;text-align:right}
#nj .cb{font-size:clamp(1rem,3vw,1.7rem);font-weight:900;color:#5ce1a6;-webkit-text-stroke:2px #17111f;paint-order:stroke fill;min-height:1.2em}
#nj .ban{position:absolute;left:50%;top:clamp(64px,13vh,110px);transform:translateX(-50%);max-width:min(92vw,820px);background:#fff7e6;color:#17111f;border:6px solid #17111f;border-radius:20px;box-shadow:0 7px 0 #17111f;padding:8px 20px;text-align:center;font-weight:900;font-size:clamp(1.1rem,3.4vw,2rem);z-index:4;pointer-events:none}
#nj .ban small{display:block;font-size:.5em;letter-spacing:2px;color:#d6246e}
#nj .qb{position:absolute;right:10px;bottom:10px;z-index:6;font-weight:900;border:4px solid #17111f;border-radius:14px;background:#fff7e6;color:#17111f;padding:8px 14px;box-shadow:0 4px 0 #17111f;font-size:1rem}
#nj .rob{position:absolute;left:8px;bottom:0;z-index:3;pointer-events:none;opacity:.95}
#nj .rob img{height:min(30vh,240px);width:auto}
#nj .njt{position:absolute;left:0;top:0;display:flex;align-items:center;justify-content:center;height:var(--d);min-width:var(--d);padding:0 20px;border-radius:999px;font-weight:900;color:#fff;font-size:var(--fs);border:6px solid #17111f;box-shadow:0 7px 0 rgba(0,0,0,.4),inset 0 -9px 0 rgba(0,0,0,.2),inset 0 9px 0 rgba(255,255,255,.35);text-shadow:0 3px 0 rgba(0,0,0,.5);will-change:transform;white-space:nowrap;pointer-events:none}
#nj .njt.pic{border:none;box-shadow:none;background-color:transparent!important;background-size:100% 100%;background-repeat:no-repeat;background-position:center;border-radius:0}
#nj .njt.bombp{background-size:contain!important;filter:drop-shadow(0 0 14px rgba(255,50,50,.7))}
#nj .njt.bomb{background:radial-gradient(circle at 35% 30%,#555,#111 70%)!important;border-color:#ff3b3b;box-shadow:0 0 28px 6px rgba(255,60,60,.65);font-size:calc(var(--d)*.55)}
#nj .fl{position:absolute;left:0;top:0;font-weight:900;font-size:clamp(1.4rem,4vw,2.4rem);-webkit-text-stroke:3px #17111f;paint-order:stroke fill;pointer-events:none;z-index:6;white-space:nowrap}
#nj .flash{position:absolute;inset:0;pointer-events:none;z-index:7;opacity:0}
#nj .panel{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;text-align:center;background:rgba(11,7,32,.86);z-index:10;padding:20px}
#nj .panel h1{margin:0;font-size:clamp(2.4rem,9vw,5rem);line-height:1;color:#ffd23f;-webkit-text-stroke:5px #17111f;paint-order:stroke fill;text-shadow:0 7px 0 #17111f}
#nj .njbtn{font:inherit;font-weight:900;font-size:clamp(1.3rem,4vw,2rem);color:#ffd23f;-webkit-text-stroke:3px #17111f;paint-order:stroke fill;background:#f0397e;border:6px solid #17111f;border-radius:20px;box-shadow:0 8px 0 #17111f;padding:12px 40px;margin-top:8px;cursor:pointer}
#nj .njbtn:active{transform:translateY(5px);box-shadow:0 3px 0 #17111f}
#nj .panel p{margin:0;font-size:clamp(1rem,2.6vw,1.4rem);font-weight:800;max-width:640px}
#nj .panel .big{font-size:clamp(3rem,14vw,7rem);font-weight:900;color:#ffd23f;-webkit-text-stroke:5px #17111f;paint-order:stroke fill;text-shadow:0 7px 0 #17111f}
@keyframes njshake{0%,100%{transform:translate(0)}20%{transform:translate(-9px,5px)}40%{transform:translate(8px,-6px)}60%{transform:translate(-6px,-4px)}80%{transform:translate(5px,6px)}}
#nj.shake{animation:njshake .35s}
`;document.head.append(css);

  const tx=s=>String(s).replace(/<[^>]*>/g,'').trim();
  const fmt=v=>String(parseFloat((+v).toFixed(6)));
  /* ----- generic "rule rounds" (number ninja) ----- */
  const RULES=[
    ()=>{const k=pick([2,5,10]);return{t:`Slice the multiples of ${k}`,pool:()=>rnd(2,k*8),ok:n=>n%k===0}},
    ()=>({t:'Slice the EVEN numbers',pool:()=>rnd(1,40),ok:n=>n%2===0}),
    ()=>({t:'Slice the ODD numbers',pool:()=>rnd(1,40),ok:n=>n%2===1}),
    ()=>{const N=pick([10,12,18,20]);return{t:`Slice the factors of ${N}`,pool:()=>rnd(1,N+4),ok:n=>N%n===0}},
    ()=>{const X=pick([20,30,50]);return{t:`Slice numbers BIGGER than ${X}`,pool:()=>rnd(X-18,X+25),ok:n=>n>X}},
    ()=>({t:'Slice the SQUARE numbers',pool:()=>pick([1,4,9,16,25,2,3,5,6,7,8,10,12,15,18,20]),ok:n=>Number.isInteger(Math.sqrt(n))}),
    ()=>{const a=rnd(2,5),b=rnd(2,6);return{t:`Slice the answer to ${a} × ${b}`,pool:()=>pick([a*b,a*b+a,a*b-b,a*b+1,a*b-1,a+b,a*b+2]),ok:n=>n===a*b}}
  ];

  function play(opts,done){
    const{gen,belt,robot}=opts;
    const root=document.createElement('div');root.id='nj';
    root.innerHTML=`<div class="bgi"></div><div class="moon"></div>${[3,12,20,78,88,95].map((x,i)=>`<div class="bam" style="left:${x}%;height:${30+i*7%25}vh"></div>`).join('')}<div class="rob"></div><canvas></canvas>
      <div class="hud"><div><div class="sc" id="njS">0</div><div class="cb" id="njC"></div></div><div class="tm" id="njT">5:00</div></div><div class="ban" id="njB" hidden></div><div class="flash" id="njF"></div><button class="qb" id="njQ">✖ FINISH</button>`;
    if(img['ninja_bg.jpg']){$('.bgi',root).style.backgroundImage='url(images/ninja_bg.jpg)';$('.moon',root).hidden=true;$$('.bam',root).forEach(b=>b.hidden=true)}
    document.body.append(root);
    const cv=$('canvas',root),cx=cv.getContext('2d');let W=0,H=0,dpr=Math.min(2,devicePixelRatio||1);
    const fit=()=>{W=root.clientWidth;H=root.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener('resize',fit);
    const setRob=m=>{$('.rob',root).innerHTML=typeof char==='function'?char('fox',m,240):''};setRob('happy');
    const panel=h=>{const p=document.createElement('div');p.className='panel';p.innerHTML=h;root.append(p);return p};

    /* ---- state ---- */
    let score=0,combo=0,tLeft=TIME,run=false,toks=[],parts=[],trail=[],mode='q',round=0,rule=null,ruleT=0,spawnT=0,qWait=0,cur=null,qLeft=0,last=null,raf=0,lastT=0,lastTrail=null,ended=false,robT=0;
    const D=()=>Math.max(78,Math.min(124,Math.min(W,H)*.17)),G=()=>H*0.3;

    function flash(c){const f=$('#njF',root);f.style.background=c;f.animate([{opacity:.55},{opacity:0}],{duration:380})}
    function float(x,y,t,c){const e=document.createElement('div');e.className='fl';e.textContent=t;e.style.color=c;e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;root.append(e);e.animate([{opacity:1,transform:`translate(${x}px,${y}px) translate(-50%,-50%) scale(.6)`},{opacity:1,transform:`translate(${x}px,${y-30}px) translate(-50%,-50%) scale(1.15)`,offset:.25},{opacity:0,transform:`translate(${x}px,${y-110}px) translate(-50%,-50%) scale(1)`}],{duration:900,easing:'ease-out'}).onfinish=()=>e.remove()}
    function burst(x,y,c,n=16){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=120+Math.random()*320;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-80,l:.55+Math.random()*.3,t:0,c,r:3+Math.random()*5})}}
    function slicedPop(x,y){if(!img['ninja_sliced.png'])return;const e=document.createElement('img');e.src='images/ninja_sliced.png';e.style.cssText='position:absolute;left:0;top:0;width:min(46vw,300px);pointer-events:none;z-index:8';root.append(e);const px=Math.max(150,Math.min(W-150,x)),py=Math.max(150,Math.min(H-150,y));e.animate([{opacity:0,transform:`translate(${px}px,${py}px) translate(-50%,-50%) scale(.3) rotate(-12deg)`},{opacity:1,transform:`translate(${px}px,${py}px) translate(-50%,-50%) scale(1.05) rotate(-6deg)`,offset:.25},{opacity:1,transform:`translate(${px}px,${py}px) translate(-50%,-50%) scale(1) rotate(-6deg)`,offset:.7},{opacity:0,transform:`translate(${px}px,${py-40}px) translate(-50%,-50%) scale(1.1) rotate(-6deg)`}],{duration:900,easing:'ease-out'}).onfinish=()=>e.remove()}
    function setScore(d){score=Math.max(0,score+d);$('#njS',root).textContent=score}
    const mult=()=>1+Math.min(4,Math.floor(combo/3));
    function setCombo(){$('#njC',root).textContent=combo>=3?`🔥 COMBO ×${mult()}`:''}

    /* ---- tokens ---- */
    function spawn(html,o={}){
      const d=D(),e=document.createElement('div'),bomb=!!o.bomb,ci=o.ci??rnd(0,4),vis=tx(html).length;
      const bi=bomb&&img['ninja_bomb.png'];e.className='njt'+(bomb&&!bi?' bomb':'')+(bi?' pic bombp':'');e.style.setProperty('--d',d+'px');e.style.setProperty('--fs',Math.max(.95,Math.min(2.2,d/46-Math.max(0,vis-3)*.13))+'rem');
      if(bomb){e.innerHTML=bi?'':'💣';if(bi)e.style.backgroundImage='url(images/ninja_bomb.png)'}
      else{e.innerHTML=html;if(img[`ninja_orb_${ci+1}.png`]){e.classList.add('pic');e.style.backgroundImage=`url(images/ninja_orb_${ci+1}.png)`}else e.style.background=`radial-gradient(circle at 35% 28%,${COL[ci][0]},${COL[ci][1]} 85%)`}
      root.insertBefore(e,$('.hud',root));
      const x0=o.x??(W*(.12+Math.random()*.76)),h=H*(.62+Math.random()*.22),vy=-Math.sqrt(2*G()*h),air=2*Math.abs(vy)/G(),tx2=W*(.2+Math.random()*.6);
      const t={e,x:x0,y:H+d,vx:(tx2-x0)/air,vy,rot:(Math.random()-.5)*(bomb?60:16),vr:(Math.random()-.5)*(bomb?200:34),ok:!!o.ok,bomb,html,ci,r:0,dead:false,seen:false};
      toks.push(t);place(t);t.r=Math.max(e.offsetHeight/2,e.offsetWidth/2*.78);return t}
    function place(t){t.e.style.transform=`translate(${t.x}px,${t.y}px) translate(-50%,-50%) rotate(${t.rot}deg)`}
    function halves(t){for(const side of[0,1]){const c=t.e.cloneNode(true);c.style.clipPath=side?'inset(0 0 0 50%)':'inset(0 50% 0 0)';c.style.zIndex=2;root.insertBefore(c,$('.hud',root));const dx=(side?1:-1)*(60+Math.random()*50),dy=H*.45;c.animate([{transform:`translate(${t.x}px,${t.y}px) translate(-50%,-50%) rotate(${t.rot}deg)`,opacity:1},{transform:`translate(${t.x+dx}px,${t.y+dy}px) translate(-50%,-50%) rotate(${t.rot+(side?1:-1)*90}deg)`,opacity:0}],{duration:650,easing:'ease-in'}).onfinish=()=>c.remove()}}
    function kill(t,fade){t.dead=true;if(fade)t.e.animate([{opacity:1},{opacity:0}],{duration:260}).onfinish=()=>t.e.remove();else t.e.remove()}

    function hit(t,x,y){
      if(t.dead||!run)return;sfx.hit&&sfx.hit();halves(t);kill(t);
      if(t.bomb){combo=0;setCombo();setScore(-10);flash('#ff2b2b');burst(t.x,t.y,'#ff8a3d',30);float(t.x,t.y,'💥 −10','#ff6b6b');root.classList.remove('shake');void root.offsetWidth;root.classList.add('shake');setRob('shock');robT=.9;sfx.bad&&sfx.bad();return}
      if(t.ok){combo++;const p=10*mult();setScore(p);setCombo();if(combo%5===0)slicedPop(t.x,t.y);burst(t.x,t.y,'#ffe45c',18);float(t.x,t.y,'+'+p,'#ffe45c');setRob('wow');robT=.7;
        if(mode==='q'&&cur&&!cur.done){cur.done=true;clearWave();qWait=.55}}
      else{combo=0;setCombo();setScore(-5);flash('#ff2b2b');burst(t.x,t.y,'#ff5c8a',12);float(t.x,t.y,'−5','#ff8aa8');setRob('dizzy');robT=.8;sfx.bad&&sfx.bad()}
    }
    function clearWave(){toks.forEach(t=>{if(!t.dead&&!t.bomb)kill(t,true);else if(!t.dead&&t.bomb)kill(t,true)})}

    /* ---- rounds ---- */
    const ban=(h,s)=>{const b=$('#njB',root);b.hidden=false;b.innerHTML=(s?`<small>${s}</small>`:'')+h};
    function newQ(){
      let q=null;for(let i=0;i<14&&!q;i++){let c;try{c=gen.make(pick([1,1,1,Math.max(1,belt-1)]),last)}catch(e){continue}
        if(!c||/<svg|<img|blk|class="blocks|grid/i.test(c.html)||tx(c.html).length<2||tx(c.html).length>70)continue;
        if(c.kind==='mc'&&c.opts.every(o=>tx(o).length>0&&tx(o).length<=8))q=c;
        else if(c.kind==='num'&&isFinite(+c.ans)&&String(c.ans).length<=3)q=c}
      if(!q){startRule();return}
      last=q.type;let opts,ans;
      if(q.kind==='mc'){opts=q.opts;ans=q.ans}else{const a=+q.ans,c=[a+1,a-1,a+10,a-10,a*2,a+.1,a-.1,a+100,a+2].map(fmt).filter(v=>+v>=0&&+v!==a&&isFinite(+v));opts=[fmt(a),...shuffle(c).slice(0,3)];opts=shuffle(opts);ans=opts.indexOf(fmt(a))}
      cur={done:false};ban(q.html.replace(/<br\s*\/?>/gi,' '),'SLICE THE RIGHT ANSWER');
      const xs=shuffle([.14,.38,.62,.86]);
      const my=cur;opts.forEach((o,i)=>setTimeout(()=>{if(run&&cur===my&&!my.done&&mode==='q'){const t=spawn(o,{ok:i===ans,x:W*xs[i],ci:i});if(i===ans)my.okTok=t}},i*650));
      if(Math.random()<.4)setTimeout(()=>{if(run&&cur&&!cur.done&&mode==='q')spawn('',{bomb:true,x:W*(.2+Math.random()*.6)})},500+Math.random()*700);
      cur.t=0;
    }
    function startRule(){mode='r';rule=pick(RULES)();ruleT=20;spawnT=.3;ban(rule.t,'NUMBER NINJA');flash('#ffd23f')}
    function nextRound(){round++;if(round%4===0){startRule()}else{mode='q';newQ()}}

    /* ---- input ---- */
    let down=false,prev=null;
    const pt=e=>{const r=root.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
    function sweep(a,b){toks.forEach(t=>{if(t.dead)return;const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy;let u=L?((t.x-a.x)*dx+(t.y-a.y)*dy)/L:0;u=Math.max(0,Math.min(1,u));const px=a.x+u*dx,py=a.y+u*dy;if(Math.hypot(px-t.x,py-t.y)<=t.r)hit(t,px,py)})}
    root.addEventListener('pointerdown',e=>{if(e.target.closest('button,.panel'))return;down=true;prev=pt(e);trail.push({...prev,t:performance.now()});sweep(prev,prev);try{root.setPointerCapture(e.pointerId)}catch(_){}});
    root.addEventListener('pointermove',e=>{if(!down)return;const p=pt(e);trail.push({...p,t:performance.now()});sweep(prev,p);prev=p});
    const up=()=>{down=false;prev=null};root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);

    /* ---- loop ---- */
    function frame(now){
      raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-lastT)/1000||0);lastT=now;
      if(run){
        tLeft-=dt;const s=Math.max(0,Math.ceil(tLeft));$('#njT',root).textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
        if(tLeft<=0)return end();
        if(robT>0){robT-=dt;if(robT<=0)setRob('happy')}
        if(mode==='r'){ruleT-=dt;spawnT-=dt;
          if(spawnT<=0){spawnT=1.1+Math.random()*.6;const r=Math.random();
            if(r<.12)spawn('',{bomb:true});else{let n,tries=0,want=Math.random()<.5;do{n=rule.pool();tries++}while(rule.ok(n)!==want&&tries<40);spawn(String(n),{ok:rule.ok(n)})}}
          if(ruleT<=0){clearWave();toks=[];nextRoundDelay()}}
        else if(cur){if(cur.done){qWait-=dt;if(qWait<=0){cur=null;nextRound()}}else{
          if(cur.okTok&&cur.okTok.dead){cur.done=true;combo=0;setCombo();float(W/2,H*.5,'MISSED!','#ff8aa8');clearWave();qWait=.7}}}
      }
      for(const t of toks){if(t.dead)continue;t.vy+=G()*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.rot+=t.vr*dt;place(t);if(t.y<H&&t.y>0)t.seen=true;if(t.vy>0&&t.y>H+D())kill(t)}
      toks=toks.filter(t=>!t.dead);
      cx.clearRect(0,0,W,H);
      for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t+=dt;if(p.t>p.l){parts.splice(i,1);continue}p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;cx.globalAlpha=1-p.t/p.l;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()}
      cx.globalAlpha=1;const n=performance.now();trail=trail.filter(p=>n-p.t<230);
      if(trail.length>1){cx.lineCap='round';cx.lineJoin='round';for(const[w,c,b]of[[16,'rgba(92,200,255,.55)',18],[7,'#ffffff',0]]){cx.shadowColor='#5cc8ff';cx.shadowBlur=b;cx.strokeStyle=c;for(let i=1;i<trail.length;i++){const a=trail[i-1],p=trail[i],k=1-(n-p.t)/230;cx.lineWidth=Math.max(1,w*k);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(p.x,p.y);cx.stroke()}}cx.shadowBlur=0}
    }
    let rd=0;function nextRoundDelay(){mode='q';cur={done:true};qWait=.6}

    /* ---- start / end ---- */
    function begin(){panelEl&&panelEl.remove();run=true;lastT=performance.now();flash('#ffffff');nextRound()}
    function end(){
      if(ended)return;ended=true;run=false;cancelAnimationFrame(raf);toks.forEach(t=>t.e.remove());toks=[];$('#njB',root).hidden=true;
      const prevBest=store.get('ninjaBest',0),nb=score>prevBest;if(nb)store.set('ninjaBest',score);
      const rank=score>=700?'NINJA LEGEND 🐉':score>=450?'NINJA MASTER 🥷':score>=250?'SHARP NINJA ⚔️':score>=100?'NINJA APPRENTICE 🌱':'NINJA RECRUIT 🥋';
      sfx.win&&sfx.win();const p=panel(`${score>=700&&img['ninja_legend.png']?'<img src="images/ninja_legend.png" style="width:min(46vw,300px)">':''}<h1>${tLeft<=0?"TIME'S UP!":'WELL FOUGHT!'}</h1><div class="big">${score}</div><p>${rank}${nb&&score>0?'<br>🏆 NEW PERSONAL BEST!':''}</p><p>Your score will be printed on your results PDF.</p><button class="njbtn" id="njDone">CONTINUE ▶</button>`);
      $('#njDone',p).onclick=()=>{removeEventListener('resize',fit);root.remove();done(score)}}
    $('#njQ',root).onclick=()=>{if(run)end()};
    const panelEl=panel(`${img['ninja_title.png']?'<img src="images/ninja_title.png" style="max-width:min(80vw,520px)">':'<h1>NINJA SLICE!</h1>'}<p>🥷 Swipe to <b>slice the right answers</b> as they fly up.<br>Wrong answers cost points. Avoid the 💣 bombs!<br>Chain right answers for a COMBO bonus.<br>You have <b>5 minutes</b>. This bonus game only unlocks once for each belt!</p><button class="njbtn" id="njGo">LET'S GO! ▶</button>`);
    $('#njGo',panelEl).onclick=begin;
    raf=requestAnimationFrame(frame);
  }
  return{play}
})();
