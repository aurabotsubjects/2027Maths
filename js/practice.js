'use strict';
/* ============ QUESTION GENERATORS ============ */
const Gen=(()=>{
  const pad=(n,d)=>String(n).padStart(d,'0');
  const blocks=L=>{const dp=L===1?1:L===2?2:3;const w=rnd(0,2),t=rnd(1,9),hh=dp>=2?rnd(1,9):0,th=dp>=3?rnd(1,9):0;const ds=[t,hh,th].slice(0,dp),c=`${w}.${ds.join('')}`;
    const cand=[`${w}.${ds.slice().reverse().join('')}`,`${w}.0${ds.join('')}`,`${w}${ds.join('')}`,`${w}.${ds.map((d,i)=>i===dp-1?(d+1)%10:d).join('')}`,`${ds.join('')}.${w}`];
    const{opts,ans}=mkOpts(c,cand);const parts=[];if(w)parts.push(pl(w,'whole'));parts.push(pl(t,'tenth'));if(hh)parts.push(pl(hh,'hundredth'));if(th)parts.push(pl(th,'thousandth'));
    return{type:'blocks',kind:'mc',html:`What number do these blocks show?${blocksHTML({w,t,h:hh,th})}`,opts,ans,explain:`Count each kind: ${parts.join(', ')} → <b>${c}</b>`}};
  const words=L=>{let txt,c,cand;
    if(L===1){const t=rnd(1,9);txt=pl(t,'tenth');c=`0.${t}`;cand=[`${t}.0`,`0.0${t}`,`0.${t}${t}`,`${t}`]}
    else if(L===2){const t=rnd(1,9),hh=rnd(1,9);txt=`${pl(t,'tenth')} and ${pl(hh,'hundredth')}`;c=`0.${t}${hh}`;cand=[`0.${hh}${t}`,`0.${t}0${hh}`,`${t}.${hh}`,`0.0${t}${hh}`]}
    else if(Math.random()<.5){const t=rnd(1,9),th=rnd(1,9);txt=`${pl(t,'tenth')} and ${pl(th,'thousandth')}`;c=`0.${t}0${th}`;cand=[`0.${t}${th}`,`0.${th}0${t}`,`0.0${t}${th}`,`${t}.${th}`]}
    else{const hh=rnd(1,9),th=rnd(1,9);txt=`${pl(hh,'hundredth')} and ${pl(th,'thousandth')}`;c=`0.0${hh}${th}`;cand=[`0.${hh}${th}`,`0.${hh}0${th}`,`0.00${hh}${th}`,`${hh}.${th}`]}
    const{opts,ans}=mkOpts(c,cand);return{type:'words',kind:'mc',html:`Write <b>${txt}</b> as a decimal.`,opts,ans,explain:`Tenths come first after the point, then hundredths, then thousandths. Use a <b>0</b> to hold an empty place → <b>${c}</b>`}};
  const frac=L=>{
    if(L===1){const w=rnd(0,2),t=rnd(1,9),c=`${w}.${t}`;const cand=w?[`${t}.${w}`,`${w}.0${t}`,`${w}${t}`,`${w}.${t}${t}`]:[`${t}.0`,`0.0${t}`,`0.${t}${t}`,`${t}`];const{opts,ans}=mkOpts(c,cand);
      return{type:'frac',kind:'mc',html:`Write ${w?w+' ':''}${fr(t,10)} as a decimal.`,opts,ans,explain:`${fr(t,10)} means ${pl(t,'tenth')} → <b>${c}</b>`}}
    if(L===2){let n=rnd(1,99);if(Math.random()<.7&&n%10===0)n++;
      if(Math.random()<.5){const{opts,ans}=mkOpts(fr(n,100),[fr(n,10),fr(n,1000),fr(n*10,100),fr(100,n)]);return{type:'frac',kind:'mc',html:`Which fraction equals <b>0.${pad(n,2)}</b>?`,opts,ans,explain:`0.${pad(n,2)} is ${n} hundredths = ${fr(n,100)}`}}
      const c=`0.${pad(n,2)}`;const cand=n<10?[`0.${n}`,`0.00${n}`,`${n}.0`,`${n}.00`]:[`${(n/10).toFixed(1)}`,`0.0${n}`,`0.${n%10}${Math.floor(n/10)}`,`${n}.0`];const{opts,ans}=mkOpts(c,cand);
      return{type:'frac',kind:'mc',html:`Write ${fr(n,100)} as a decimal.`,opts,ans,explain:`${fr(n,100)} means ${pl(n,'hundredth')}. Two decimal places → <b>${c}</b>`}}
    const n=rnd(1,999),c=`0.${pad(n,3)}`;const{opts,ans}=mkOpts(c,[`0.${n}`,`0.0${n}`,`0.${pad(n,3).split('').reverse().join('')}`,`${n}.0`]);
    return{type:'frac',kind:'mc',html:`Write ${fr(n,1000)} as a decimal.`,opts,ans,explain:`${fr(n,1000)} means ${pl(n,'thousandth')}. Three decimal places → <b>${c}</b>`}};
  const place=L=>{const dp=L===2?2:3,ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,dp+1),k=rnd(0,dp);const d=ds[k];
    const s=ds.map((x,j)=>(j===1?'.':'')+(j===k?`<u style="color:var(--red);text-decoration-thickness:5px">${x}</u>`:x)).join('');
    const val=p=>p===0?String(d):'0.'+'0'.repeat(p-1)+d,c=val(k);const names=['ones','tenths','hundredths','thousandths'];
    const cand=[0,1,2,3].filter(p=>p!==k).map(val);const{opts,ans}=mkOpts(c,cand);
    return{type:'place',kind:'mc',html:`What is the <b>value</b> of the red digit in <span class="bignum" style="font-size:2.2rem;-webkit-text-stroke-width:5px">${s}</span>?`,opts,ans,explain:`The ${d} is in the <b>${names[k]}</b> place, so it is worth ${d} ${names[k]} = <b>${c}</b>`}};
  const compare=L=>{
    if(L===3&&Math.random()<.6){let vals;do{const b=rnd(2,7)*100;vals=[b,b-rnd(2,9)*10,b+rnd(1,9),b+rnd(1,9)*10]}while(new Set(vals).size<4);const sh=shuffle(vals),mx=Math.max(...vals);const opts=sh.map(v=>trim(v/1000));
      return{type:'compare',kind:'mc',html:'Which number is the <b>BIGGEST</b>?',opts,ans:sh.indexOf(mx),explain:`Give them all 3 decimal places: ${sh.map(v=>(v/1000).toFixed(3)).join(', ')}. The biggest is <b>${trim(mx/1000)}</b>`}}
    let x,y;const gt=Math.random()<.5;
    if(L===1){do{x=rnd(1,29);y=rnd(1,29)}while(x===y);x/=10;y/=10;const a=gt?Math.max(x,y):Math.min(x,y);return qCmp(x,y,gt,`Compare the tenths: ${trim(x)} is ${Math.round(x*10)} tenths, ${trim(y)} is ${Math.round(y*10)} tenths. The ${gt?'greater':'smaller'} is <b>${trim(a)}</b>`)}
    const d=rnd(2,9);x=d/10;y=Math.random()<.6?(d-1)/10+rnd(1,9)/100:d/10+rnd(1,9)/100;const a=gt?Math.max(x,y):Math.min(x,y);
    return qCmp(x,y,gt,`Make the places match: ${x.toFixed(2)} vs ${y.toFixed(2)}. Compare hundredths: ${Math.round(x*100)} vs ${Math.round(y*100)}. The ${gt?'greater':'smaller'} is <b>${trim(a)}</b>`)};
  const qCmp=(x,y,gt,ex)=>{const arr=shuffle([x,y]),a=gt?Math.max(x,y):Math.min(x,y);return{type:'compare',kind:'mc',html:`Which is <b>${gt?'GREATER':'SMALLER'}</b>?`,opts:arr.map(trim),ans:arr.indexOf(a),explain:ex}};
  const addsub=L=>{let A,B,dp,add=Math.random()<.5,money=false;
    if(L===1){dp=1;if(add){A=rnd(1,9);B=rnd(1,9)}else{A=rnd(2,9);B=rnd(1,A-1)}}
    else if(L===2){dp=2;money=true;const c1=rnd(1,19)*5,c2=rnd(1,19)*5;A=rnd(1,5)*100+c1;B=rnd(1,4)*100+c2;if(!add&&A<B)[A,B]=[B,A];if(!add&&A===B)A+=100}
    else{dp=2;A=rnd(101,999);B=rnd(101,999);if(!add&&A<B)[A,B]=[B,A];if(!add&&A===B)A+=17}
    const sc=dp===1?10:100,r=add?A+B:A-B,f=n=>(money?'$':'')+(n/sc).toFixed(dp);
    return{type:'addsub',kind:'num',html:`<span class="bignum" style="font-size:2.4rem;-webkit-text-stroke-width:5px">${f(A)} ${add?'+':'−'} ${f(B)}</span><br>= ?`,ans:r/sc,explain:`Line up the decimal points and ${add?'add':'subtract'} from the right: ${f(A)} ${add?'+':'−'} ${f(B)} = <b>${f(r)}</b>`}};
  const pair=L=>{let n,sc,dp;if(L===1){sc=10;dp=1;n=rnd(1,9)}else if(L===2){sc=100;dp=2;n=rnd(1,99)}else{sc=1000;dp=3;n=rnd(1,999)}
    return{type:'pair',kind:'num',html:`<span class="bignum" style="font-size:2.4rem;-webkit-text-stroke-width:5px">${(n/sc).toFixed(dp)} + ? = 1</span>`,ans:(sc-n)/sc,explain:`1 whole = ${sc} ${['','tenths','hundredths','thousandths'][dp]}. ${sc} − ${n} = ${sc-n}, so the missing number is <b>${((sc-n)/sc).toFixed(dp)}</b>`}};
  const G={blocks,words,frac,place,compare,addsub,pair};
  const pools={1:['blocks','words','frac','compare','pair','addsub'],2:['blocks','words','frac','place','compare','addsub','pair'],3:['blocks','words','frac','place','compare','addsub','pair']};
  return{...G,make(belt,last){let L=belt===4?pick([2,3,3]):belt,pool=pools[L].filter(t=>t!==last);const ty=pick(pool);if(ty==='place'&&L===1)L=2;const q=G[ty](L);q.level=L;return q}}
})();

/* ============ PRACTICE: the Training Dojo ============ */
const Practice=(()=>{
  const BELTS7=[{id:1,n:'WHITE BELT',k:'白',c:'#fff7e6',d:'Tenths, hundredths, comparing & adding'},{id:2,n:'YELLOW BELT',k:'黄',c:'#fbc92e',d:'Hundredths, money & number pairs'},{id:3,n:'GREEN BELT',k:'緑',c:'#8fdc3a',d:'Thousandths & place value'},{id:4,n:'BLACK BELT',k:'黒',c:'#9a8fb0',d:'BOSS MIX: everything!'}];
  const HELP7={blocks:1,words:4,frac:4,place:2,compare:6,addsub:3,pair:3},LBL7={blocks:'BLOCK COUNT',words:'WORDS → DECIMAL',frac:'FRACTIONS',place:'PLACE VALUE',compare:'COMPARE',addsub:'ADD & SUBTRACT',pair:'MAKE ONE WHOLE'};
  let BELTS=BELTS7,HELP=HELP7,LBL=LBL7,GEN=Gen,MASTER='DECIMAL MASTER';
  let bonus=null,belt=1,qn=0,score=0,combo=0,best=0,q=null,last=null,wrongRow=0,miss={},busy=false,log=[];
  const view=v=>{['pMenu','pGame','pDone'].forEach(id=>$('#'+id).hidden=id!==v)};
  const unlocked=id=>TEACHER||id===1||S.belts[id-1]===true;
  function menu(){view('pMenu');activeNum=null;$('#pBelts').innerHTML=BELTS.map(b=>`<div class="belt ${unlocked(b.id)?'':'lock'}" data-b="${b.id}" style="background:${b.c};color:${b.id===4?'#fff7e6':'#17111f'}${b.id===4?';background:#2a2238':''}"><img class="bimg" src="images/belt_${b.id}.png" alt="${b.k}"><h3>${b.n}</h3><div>${b.d}</div><div class="note" style="margin-top:8px;font-weight:800">${S.belts[b.id]===true?'✅ BELT EARNED':unlocked(b.id)?'▶ READY':'🔒 Pass the previous belt (8/10)'}</div></div>`).join('');
    $$('.belt',$('#pBelts')).forEach(el=>el.onclick=()=>{const id=+el.dataset.b;if(unlocked(id)){sfx.click();start(id)}else{sfx.bad();el.style.animation='shake .4s';setTimeout(()=>el.style.animation='',450)}})}
  function start(id){bonus=null;belt=id;qn=0;score=0;combo=0;best=0;last=null;wrongRow=0;miss={};log=[];view('pGame');$('#pHero').innerHTML=char('fox','happy',270);$('#pDummy').innerHTML=dummy();next()}
  const dummy=()=>`<svg viewBox="0 0 120 190"><rect x="53" y="110" width="14" height="76" fill="#8b5a2b" stroke="#17111f" stroke-width="5"/><rect x="30" y="170" width="60" height="14" rx="4" fill="#5a3418" stroke="#17111f" stroke-width="5"/><circle cx="60" cy="62" r="52" fill="#fff7e6" stroke="#17111f" stroke-width="5"/><circle cx="60" cy="62" r="38" fill="#f0397e" stroke="#17111f" stroke-width="4"/><circle cx="60" cy="62" r="24" fill="#fff7e6" stroke="#17111f" stroke-width="4"/><circle cx="60" cy="62" r="10" fill="#fbc92e" stroke="#17111f" stroke-width="4"/></svg>`;
  function hud(){$('#pBeltName').textContent=BELTS[belt-1].k+' '+BELTS[belt-1].n;$('#pQ').textContent=`Q ${Math.min(qn,10)}/10`;$('#pCombo').textContent=combo>1?`🔥 x${combo}`:'⚔ READY';$('#pProg').style.width=((qn-(busy?0:1))*10)+'%'}
  function next(){if(qn>=10)return finish();qn++;busy=false;q=GEN.make(belt,last);last=q.type;hud();$('#pProg').style.width=((qn-1)*10)+'%';$('#pFb').innerHTML='';activeNum=null;
    $('#pCard').innerHTML=`<div class="qt" style="font-size:.85rem;color:var(--red-d)">${LBL[q.type]}</div><div class="qt" style="margin-top:6px">${q.html}</div><div id="pAns"></div>`;
    $('#pHero').innerHTML=char('fox','think',270);const box=$('#pAns');
    if(q.kind==='mc')mcUI(q,box,(ok,i)=>answered(ok,q.opts[i]),true);else numUI(box,v=>{if(busy)return;busy=true;answered(Math.abs(parseFloat(v)-q.ans)<1e-6,v)})}
  function answered(ok,chosen){busy=true;const arena=$('#pArena');log.push({n:qn,lbl:LBL[q.type],html:q.html,kind:q.kind,chosen:String(chosen),correct:q.kind==='mc'?q.opts[q.ans]:String(q.ans),ok,explain:q.explain});
    if(ok){score++;combo++;best=Math.max(best,combo);wrongRow=0;const xp=10+(combo>=3?5:0);addXP(xp);sfx.ok();$('#pHero').innerHTML=char('fox','throw',270);throwStar(xp);$('#pProg').style.width=(qn*10)+'%';hud();setTimeout(next,1250)}
    else{combo=0;wrongRow++;miss[q.type]=(miss[q.type]||0)+1;sfx.bad();$('#pHero').innerHTML=char('fox','dizzy',270);hud();
      $('#pFb').innerHTML=`<div class="fb bad"><b>Not quite!</b> ${q.explain}${q.kind==='num'?`<br>The answer was <b>${q.ans}</b>.`:''}</div><div class="row center" style="margin-top:12px"><button class="btn big red" id="pNx">NEXT ▶</button>${wrongRow>=2?'<button class="btn teal" id="pSlow">😵 SLOW IT DOWN</button>':''}</div>`;
      if(q.kind==='num'){$('#pAns').innerHTML=$('#pFb').innerHTML;activeNum=null}else{$('#pAns').insertAdjacentHTML('beforeend',$('#pFb').innerHTML)}$('#pFb').innerHTML='';
      $('#pNx').onclick=()=>{sfx.click();$('#pProg').style.width=(qn*10)+'%';next()};const s=$('#pSlow');if(s)s.onclick=()=>Help.open(HELP[q.type]);if(wrongRow>=2)$('#helpBtn').classList.add('nudge');$('#pNx').scrollIntoView({block:'nearest',behavior:'smooth'})}}
  async function pdf(){const btn=$('#dPdf'),old=btn.textContent;btn.textContent='⏳ MAKING PDF…';btn.disabled=true;
    try{const{jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'}),PW=210,M=10,CW=PW-2*M,PH=297;const topic=$('#tTitle')?$('#tTitle').textContent:'';
      const host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;width:760px;background:#fff;color:#17111f;font-family:Inter,Arial,sans-serif;padding:0';document.body.append(host);
      const blocks=[];const stars='★'.repeat(score===10?3:score>=8?2:score>=6?1:0)+'☆'.repeat(3-(score===10?3:score>=8?2:score>=6?1:0));
      const date=new Date().toLocaleDateString('en-NZ',{day:'numeric',month:'long',year:'numeric'});
      blocks.push(`<div style="padding:18px 22px;border:5px solid #17111f;border-radius:16px;background:#fbc92e"><div style="font-size:30px;font-weight:900">MATHS DOJO RESULTS</div><div style="font-size:18px;font-weight:800;margin-top:4px">${topic.replace(/[^\x20-\x7E]/g,'').trim()} · ${BELTS[belt-1].n}</div><div style="display:flex;justify-content:space-between;margin-top:12px;font-size:17px;font-weight:800"><span>Name: ${S.name?`<u style="text-decoration:underline;text-underline-offset:4px">${S.name.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</u>`:'______________________'}</span><span>${date}</span></div><div style="margin-top:12px;font-size:34px;font-weight:900">Score: ${score}/10 <span style="color:#d6246e;letter-spacing:3px">${stars}</span> ${score>=8?'· BELT EARNED!':''}</div>${bonus!==null?`<div style="margin-top:10px;font-size:22px;font-weight:900;color:#17111f">🥷 Ninja Slice bonus game score: ${bonus}</div>`:''}</div>`);
      log.forEach(r=>{const c=r.ok?'#1f9d55':'#d6246e';
        blocks.push(`<div style="border:4px solid ${c};border-radius:14px;padding:14px 18px;background:${r.ok?'#effaf3':'#fff1f6'}"><div style="display:flex;justify-content:space-between;font-weight:900;font-size:15px"><span>Q${r.n} · ${r.lbl}</span><span style="color:${c};font-size:22px">${r.ok?'✔ CORRECT':'✘ NOT QUITE'}</span></div><div style="font-size:19px;font-weight:700;margin:8px 0">${r.html}</div><div style="font-size:17px;font-weight:800">Your answer: <span style="color:${c}">${r.chosen}</span></div>${r.ok?'':`<div style="font-size:17px;font-weight:800">Correct answer: <span style="color:#1f9d55">${r.correct}</span></div><div style="margin-top:8px;padding:10px 12px;background:#fff;border:3px dashed #d6246e;border-radius:10px;font-size:16px;line-height:1.4"><b>💡 Why:</b> ${r.explain}</div>`}</div>`)});
      host.innerHTML=blocks.map(b=>`<div class="pdfb" style="margin:0 0 14px;color:#17111f">${b}</div>`).join('');
      let y=M;const els=$$('.pdfb',host);
      for(const el of els){const cv=await html2canvas(el,{scale:2,backgroundColor:'#ffffff',useCORS:true});const hh=cv.height*CW/cv.width;if(y+hh>PH-M&&y>M){doc.addPage();y=M}doc.addImage(cv.toDataURL('image/jpeg',.92),'JPEG',M,y,CW,hh);y+=hh+4}
      host.remove();doc.save(`${S.name?S.name.replace(/\W+/g,'_')+'-':''}maths-dojo-${BELTS[belt-1].n.split(' ')[0].toLowerCase()}-belt-${score}of10.pdf`)}
    catch(e){console.error(e);alert('Sorry, the PDF could not be made. Try again!')}
    btn.textContent=old;btn.disabled=false}
  function throwStar(xp){const ar=$('#pArena'),hr=$('#pHero').getBoundingClientRect(),dr=$('#pDummy').getBoundingClientRect(),ab=ar.getBoundingClientRect();
    const s=h('<svg class="shur" viewBox="0 0 40 40"><path d="M20 1l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#fbc92e" stroke="#17111f" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="20" r="4" fill="#17111f"/></svg>');
    const sx=hr.left-ab.left+hr.width*.6,sy=hr.top-ab.top+hr.height*.4,dx=dr.left-ab.left+dr.width*.4-sx,dy=dr.top-ab.top+dr.height*.3-sy;s.style.left=sx+'px';s.style.top=sy+'px';ar.append(s);
    s.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${dx}px,${dy}px) rotate(900deg)`}],{duration:420,easing:'ease-in'}).onfinish=()=>{s.remove();sfx.hit();const dm=$('#pDummy');dm.classList.remove('hit');void dm.offsetWidth;dm.classList.add('hit');const f=h(`<div class="float">+${xp}</div>`);f.style.left=(dr.left-ab.left+20)+'px';f.style.top=(dr.top-ab.top)+'px';ar.append(f);f.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-70px)',opacity:0}],{duration:900}).onfinish=()=>f.remove();confetti(dr.left+dr.width/2,dr.top+dr.height/3,combo>=3?40:18)}}
  function finish(){view('pDone');activeNum=null;$('#helpBtn').classList.remove('nudge');const pass=score>=8,stars=score===10?3:score>=8?2:score>=6?1:0;
    $('#dStars').textContent='★'.repeat(stars)+'☆'.repeat(3-stars);$('#dScore').textContent=`${score}/10`;
    const worst=Object.entries(miss).sort((a,b)=>b[1]-a[1])[0];
    let msg=pass?`🥋 BELT EARNED! ${belt<4?'Next belt unlocked!':'You are a '+MASTER+'!'}`:'So close! Score 8 or more to earn this belt.';if(worst)msg+=`<br><span class="note">Tricky one: <b>${LBL[worst[0]]}</b></span>`;$('#dMsg').innerHTML=msg;$('#dChar').innerHTML=char('fox',pass?'wow':'think',330);
    const nb=$('#dNinja'),nn=$('#dNinjaNote'),key=curCh+'-'+belt,usedK=store.get('ninjaUsed',[]);nb.hidden=true;nn.textContent='';
    if(score===10){if(TEACHER||!usedK.includes(key)){nb.hidden=false;nb.onclick=()=>{if(!TEACHER){usedK.push(key);store.set('ninjaUsed',usedK)}nb.hidden=true;Ninja.play({gen:GEN,belt},s=>{bonus=s;nn.innerHTML=`🥷 Ninja Slice bonus score: <b>${s}</b> (it will print on your PDF!)`})}}else nn.textContent='🥷 You already used the bonus game on this belt. Get 100% on a different belt to unlock it again!'}
    $('#dSlow').hidden=!worst;$('#dSlow').onclick=()=>Help.open(worst?HELP[worst[0]]:0);
    $('#dBanner').innerHTML=pass?'<div class="banner v"><img src="images/victory.jpg" alt="Victory"></div>':'';
    if(pass){const first=S.belts[belt]!==true;S.belts[belt]=true;S.done.practice=true;addXP(50);confetti(innerWidth/2,220,90);sfx.win();if(first||score===10)setTimeout(()=>awardSticker(score===10?'Perfect 10/10!':'Belt earned!'),1400)}else sfx.bad();saveS()}
  document.addEventListener('DOMContentLoaded',()=>{$('#dAgain').onclick=()=>start(belt);$('#dPdf').onclick=pdf;$('#dMenu').onclick=menu;$('#pQuit').onclick=menu;$('#pBack').onclick=()=>go('topic')});
  return{enter(){const c=chap();BELTS=c.belts||BELTS7;HELP=c.helpMap||HELP7;LBL=c.lbl||LBL7;GEN=c.gen||Gen;MASTER=c.master||'DECIMAL MASTER';menu()}}
})();
