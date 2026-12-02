'use strict';
/* ============ WHITEBOARD with screen recording to video ============ */
function Whiteboard(host,opts){
  const W=1200,H=760,HH=210;
  host.innerHTML=`<div class="wb-bar"><span class="sw on" style="background:#17111f"></span><span class="sw" style="background:#f0397e"></span><span class="sw" style="background:#2b9fe3"></span><span class="sw" style="background:#f58a2a"></span><span class="sw" style="background:#35c486"></span>
  <button class="btn sm cream" data-sz="5">● S</button><button class="btn sm cream" data-sz="10">● M</button><button class="btn sm cream" data-sz="20">● L</button>
  <button class="btn sm teal" data-t="eraser">🧽 ERASER</button><button class="btn sm cream" data-t="undo">↶ UNDO</button><button class="btn sm cream" data-t="clear">🗑 CLEAR</button></div>
  <div class="wb-wrap"><canvas class="wb" width="${W}" height="${H}"></canvas><div class="rec-badge" hidden>● REC <span class="rt">0:00</span></div></div>
  <div class="wb-rec"><label class="note"><input type="checkbox" class="mic"> 🎤 Talk through it (mic)</label><button class="btn red recbtn">● START RECORDING</button><button class="btn stopbtn" hidden>■ STOP</button></div>
  <div class="note rnote">Press <b>START RECORDING</b>, solve it on the whiteboard, then <b>STOP</b> and download your video to send to your teacher.</div>
  <div class="wb-out" hidden><video controls playsinline></video><div class="row" style="margin-top:10px"><a class="btn green dl" download>⬇ DOWNLOAD VIDEO</a><button class="btn teal share" hidden>📤 SHARE</button><button class="btn cream again">↺ RECORD AGAIN</button></div></div>`;
  const cv=$('canvas.wb',host),ctx=cv.getContext('2d');
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;{const g=bg.getContext('2d');g.fillStyle='#fffdf4';g.fillRect(0,0,W,H);g.strokeStyle='rgba(43,159,227,.18)';g.lineWidth=2;for(let x=0;x<=W;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<=H;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}}
  const ink=document.createElement('canvas');ink.width=W;ink.height=H;const ic=ink.getContext('2d');
  let strokes=[],cur=null,color='#17111f',size=6,eraser=false;
  const seg=(s,a,b)=>{ic.save();ic.globalCompositeOperation=s.er?'destination-out':'source-over';ic.strokeStyle=s.c;ic.lineWidth=s.w;ic.lineCap='round';ic.lineJoin='round';ic.beginPath();ic.moveTo(a.x,a.y);ic.lineTo(b.x,b.y);ic.stroke();ic.restore()};
  const dot=(s,p)=>{ic.save();ic.globalCompositeOperation=s.er?'destination-out':'source-over';ic.fillStyle=s.c;ic.beginPath();ic.arc(p.x,p.y,s.w/2,0,7);ic.fill();ic.restore()};
  const redrawInk=()=>{ic.clearRect(0,0,W,H);strokes.forEach(s=>{dot(s,s.pts[0]);for(let k=1;k<s.pts.length;k++)seg(s,s.pts[k-1],s.pts[k])})};
  const draw=()=>{ctx.drawImage(bg,0,0);ctx.drawImage(ink,0,0)};
  const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);const p=pt(e);cur={c:color,w:eraser?36:size,er:eraser,pts:[p]};strokes.push(cur);dot(cur,p);draw()});
  cv.addEventListener('pointermove',e=>{if(!cur)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];(evs.length?evs:[e]).forEach(ev=>{const p=pt(ev),l=cur.pts[cur.pts.length-1];cur.pts.push(p);seg(cur,l,p)});draw()});
  const end=()=>{cur=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  draw();
  $$('.sw',host).forEach((s,k)=>s.onclick=()=>{$$('.sw',host).forEach(x=>x.classList.remove('on'));s.classList.add('on');color=['#17111f','#f0397e','#2b9fe3','#f58a2a','#35c486'][k];eraser=false;$('[data-t=eraser]',host).classList.remove('red')});
  $$('[data-sz]',host).forEach(b=>b.onclick=()=>{size=+b.dataset.sz;eraser=false;$('[data-t=eraser]',host).classList.remove('red')});
  $('[data-t=eraser]',host).onclick=e=>{eraser=!eraser;e.currentTarget.classList.toggle('red',eraser)};
  $('[data-t=undo]',host).onclick=()=>{strokes.pop();redrawInk();draw()};
  $('[data-t=clear]',host).onclick=()=>{strokes.length=0;redrawInk();draw()};
  /* ----- recording ----- */
  const comp=document.createElement('canvas');comp.width=W;comp.height=HH+H;comp.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.02;pointer-events:none;z-index:-1';document.body.append(comp);
  const wrap=(g,text,x,y,mw,lh,max)=>{const words=text.split(' ');let line='',n=0;for(const w of words){const t=line?line+' '+w:w;if(g.measureText(t).width>mw&&line){g.fillText(line,x,y+n*lh);n++;line=w;if(n>=max)return}else line=t}g.fillText(line,x,y+n*lh)};
  let rec=null,stream=null,raf=0,t0=0,chunks=[],micStream=null,timerI=0,url=null;
  const drawComp=()=>{const g=comp.getContext('2d'),hd=opts.getHeader();g.fillStyle='#1668a8';g.fillRect(0,0,W,comp.height);g.textBaseline='top';g.fillStyle='#fbc92e';g.font='900 34px "Dela Gothic One","Arial Black",sans-serif';g.fillText(hd.title,28,16);g.fillStyle='#fff';g.font='600 27px "Zen Maru Gothic",Arial,sans-serif';wrap(g,hd.text,28,62,W-56,33,3);g.fillStyle='#fdeccb';g.font='700 26px "Zen Maru Gothic",Arial,sans-serif';g.fillText('Name: '+(opts.getName()||'—')+'     My answer: '+(opts.getAnswer()||'…'),28,HH-44);const s=Math.floor((Date.now()-t0)/1000);g.textAlign='right';g.fillText('● '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),W-28,16);g.textAlign='left';g.drawImage(cv,0,HH);raf=requestAnimationFrame(drawComp)};
  const types=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
  const mt=(window.MediaRecorder&&MediaRecorder.isTypeSupported&&types.find(t=>MediaRecorder.isTypeSupported(t)))||'';
  const supported=!!(window.MediaRecorder&&comp.captureStream);
  if(!supported)$('.rnote',host).innerHTML='⚠️ Video recording needs Safari (iPad iOS 14.5+) or Chrome. You can still use the whiteboard and take a screenshot.';
  const recb=$('.recbtn',host),stopb=$('.stopbtn',host),badge=$('.rec-badge',host),out=$('.wb-out',host),vid=$('video',host);
  recb.onclick=async()=>{if(!supported){alert('Recording is not supported in this browser.');return}
    out.hidden=true;if(url){URL.revokeObjectURL(url);url=null}
    try{if(document.fonts)await Promise.all([document.fonts.load('900 34px "Dela Gothic One"'),document.fonts.load('700 26px "Zen Maru Gothic"')]).catch(()=>{});t0=Date.now();drawComp();stream=comp.captureStream(30);
      if($('.mic',host).checked){try{micStream=await navigator.mediaDevices.getUserMedia({audio:true});micStream.getAudioTracks().forEach(t=>stream.addTrack(t))}catch(e){$('.rnote',host).textContent='🎤 Mic not allowed, recording without sound.'}}
      chunks=[];rec=new MediaRecorder(stream,mt?{mimeType:mt}:undefined);rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};rec.onstop=finish;rec.start(1000);
      recb.hidden=true;stopb.hidden=false;badge.hidden=false;opts.onRecState&&opts.onRecState(true);
      timerI=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);$('.rt',host).textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s>=300)stopb.click()},500);sfx.click()
    }catch(err){cancelAnimationFrame(raf);alert('Could not start recording: '+err.message)}};
  stopb.onclick=()=>{if(rec&&rec.state!=='inactive')rec.stop()};
  function finish(){clearInterval(timerI);cancelAnimationFrame(raf);micStream&&micStream.getTracks().forEach(t=>t.stop());micStream=null;stream&&stream.getVideoTracks().forEach(t=>t.stop());
    recb.hidden=false;recb.textContent='● RECORD AGAIN';stopb.hidden=true;badge.hidden=true;opts.onRecState&&opts.onRecState(false);
    const type=(rec.mimeType||mt||'video/webm').split(';')[0],ext=type.includes('mp4')?'mp4':'webm';const blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);vid.src=url;out.hidden=false;
    const fname=(opts.fileBase()||'maths').replace(/[^\w\-]+/g,'_')+'.'+ext;const dl=$('.dl',host);dl.href=url;dl.download=fname;dl.textContent='⬇ DOWNLOAD VIDEO ('+ext.toUpperCase()+')';
    const file=new File([blob],fname,{type});const sh=$('.share',host);if(navigator.canShare&&navigator.canShare({files:[file]})){sh.hidden=false;sh.onclick=()=>navigator.share({files:[file],title:fname}).catch(()=>{})}
    opts.onRecorded&&opts.onRecorded();sfx.win()}
  $('.again',host).onclick=()=>{out.hidden=true;vid.removeAttribute('src')};
  return{load(arr){strokes=arr;redrawInk();draw()},isRecording:()=>!!rec&&rec.state==='recording',hideOut(){out.hidden=true}}
}

/* ============ WORD PROBLEMS ============ */
const Problems=(()=>{
  const P7=[
   {t:'THE RAMEN SHOP',kj:'麺',story:'Kiko\'s noodle shop has two bowls. Bowl A holds <b>0.45 kg</b> of noodles. Bowl B holds <b>0.5 kg</b>. How many <b>kg heavier</b> is the heavier bowl?',plain:'Kiko\'s noodle shop has two bowls. Bowl A holds 0.45 kg of noodles. Bowl B holds 0.5 kg. How many kg heavier is the heavier bowl?',ans:0.05,unit:'kg',
    hint:'Careful! Which is bigger, 0.45 or 0.5? Write 0.5 as <b>0.50</b> so both have hundredths.',sol:['Write 0.5 as <b>0.50</b> so both numbers have hundredths.','0.50 (50 hundredths) is bigger than 0.45 (45 hundredths), so <b>Bowl B</b> is heavier.','Subtract: 0.50 − 0.45 = <b>0.05 kg</b>.']},
   {t:'MOCHI\'S SAVINGS',kj:'貯',story:'Mochi saved <b>$2.35</b> on Monday and <b>$1.60</b> on Tuesday. How many <b>dollars</b> has Mochi saved altogether?',plain:'Mochi saved $2.35 on Monday and $1.60 on Tuesday. How many dollars has Mochi saved altogether?',ans:3.95,unit:'$',
    hint:'Line up the <b>decimal points</b>, then add hundredths, then tenths, then ones.',sol:['Line up the decimal points:<br>&nbsp;&nbsp;2.35<br>+ 1.60','Hundredths: 5 + 0 = 5. Tenths: 3 + 6 = 9. Ones: 2 + 1 = 3.','Total: <b>$3.95</b>.']},
   {t:'THE SECRET SCROLL',kj:'巻',story:'A ninja scroll is <b>1 metre</b> long. Taro has unrolled <b>3 tenths and 7 hundredths</b> of a metre. How many <b>metres</b> are still rolled up?',plain:'A ninja scroll is 1 metre long. Taro has unrolled 3 tenths and 7 hundredths of a metre. How many metres are still rolled up?',ans:0.63,unit:'m',
    hint:'First write 3 tenths and 7 hundredths as a decimal. Then take it away from <b>1.00</b>.',sol:['3 tenths + 7 hundredths = <b>0.37 m</b> unrolled.','Subtract from the whole: 1.00 − 0.37.','1.00 − 0.37 = <b>0.63 m</b> still rolled up.']}];
  let P=P7,idx=0,wb=null,strokes=[[],[],[]],tries=[0,0,0],solved={},recorded={};
  const render=()=>{
    $$('.tab',$('#pTabs')).forEach((t,k)=>{t.classList.toggle('on',k===idx);t.classList.toggle('ok',!!solved[k])});
    const p=P[idx];$('#pBody').innerHTML=`<div class="row" style="flex-direction:column;align-items:center;text-align:center"><div class="bobber">${char(['fox','cat','bear'][idx],'think',250)}</div><div><div class="title t-m t-y">${p.t}</div></div></div><div class="story">${p.story}</div>
      <div class="ans"><input id="pIn" inputmode="decimal" placeholder="answer" value="${solved[idx]?p.ans:''}"><b>${p.unit==='$'?'dollars':p.unit}</b><button class="btn red" id="pCheck">CHECK ✔</button></div>
      <div class="row" style="margin-top:10px"><button class="btn sm teal" id="pHint">💡 HINT</button><button class="btn sm cream" id="pSol" ${tries[idx]>=2||solved[idx]?'':'hidden'}>👀 SHOW STEPS</button></div><div id="pFb"></div>
      <p class="note" style="margin-top:12px">📹 <b>Solve it on the whiteboard</b> and record your thinking. Then send the video to your teacher.</p>`;
    wb.load(strokes[idx]);wb.hideOut();$('.recbtn',$('#pWb')).textContent='● START RECORDING';
    $('#pCheck').onclick=check;$('#pIn').onkeydown=e=>{if(e.key==='Enter')check()};
    $('#pHint').onclick=()=>{sfx.click();$('#pFb').innerHTML=`<div class="fb hint">💡 ${p.hint}</div>`};
    $('#pSol').onclick=()=>{$('#pFb').innerHTML=`<div class="fb hint"><b>Steps:</b><ol>${p.sol.map(s=>`<li>${s}</li>`).join('')}</ol></div>`}};
  const check=()=>{const p=P[idx],v=parseFloat(($('#pIn').value||'').replace(/[$,\s%]|kg|m$/gi,''));if(isNaN(v)){$('#pFb').innerHTML='<div class="fb bad">Type your answer first!</div>';return}
    if(Math.abs(v-p.ans)<1e-6){const first=!solved[idx];solved[idx]=true;S.done.probs=solved;if(first){addXP(50);setTimeout(()=>awardSticker('Word problem solved!'),1200)}saveS();sfx.ok();confetti();$('#pFb').innerHTML=`<div class="fb good">🎉 <b>Correct!</b> ${first?'+50 XP! ':''}Now make sure your video shows <i>how</i> you solved it.<ol>${p.sol.map(s=>`<li>${s}</li>`).join('')}</ol></div>`;$$('.tab',$('#pTabs'))[idx].classList.add('ok');$('#pSol').hidden=false;
      if(Object.keys(solved).length>=3)setTimeout(()=>confetti(innerWidth/2,200,80),500)}
    else{tries[idx]++;sfx.bad();$('#pFb').innerHTML=`<div class="fb bad">Not quite. Try again! ${p.wrong||'Check your decimal places.'} ${tries[idx]>=2?'Press <b>SHOW STEPS</b> if you need help.':'Press 💡 HINT for a clue.'}</div>`;$('#pIn').parentElement.style.animation='shake .4s';setTimeout(()=>$('#pIn')&&($('#pIn').parentElement.style.animation=''),450);if(tries[idx]>=2)$('#pSol').hidden=false}};
  const buildTabs=()=>{$('#pTabs').innerHTML=P.map((p,k)=>`<button class="tab">${k+1}. ${p.t}</button>`).join('');
    $$('.tab',$('#pTabs')).forEach((t,k)=>t.onclick=()=>{if(wb.isRecording()){alert('Stop your recording first!');return}sfx.click();idx=k;render()})};
  document.addEventListener('DOMContentLoaded',()=>{
    wb=Whiteboard($('#pWb'),{getHeader:()=>({title:chap().t.toUpperCase()+' · PROBLEM '+(idx+1)+': '+P[idx].t,text:P[idx].plain}),getAnswer:()=>($('#pIn')||{}).value,getName:()=>S.name,fileBase:()=>`${S.name||'student'}_${chap().t.replace(/\W/g,'')}_Problem${idx+1}`,onRecorded:()=>{recorded[idx]=true}});
  });
  return{enter(){const c=chap();P=c.problems||P7;solved=S.done.probs||{};strokes=[[],[],[]];tries=[0,0,0];recorded={};buildTabs();idx=0;render()}}
})();
