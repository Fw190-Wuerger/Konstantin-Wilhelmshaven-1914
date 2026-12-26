// Thirty-seven keys, two computer keyboard rows. Notes are offsets from C3.
const names='C C♯ D D♯ E F F♯ G G♯ A A♯ B'.split(' ')
const label=n=>names[n%12]+(3+Math.floor(n/12))
const keys='zsxdcvgbhnjmq2w3er5t6y7ui'
const lessons=[
 ['The crossing','A tune for the crossing',82,'E G D C E:2'],
 ['Ode to Joy','Beethoven · theme',105,'E E F G G F E D C C D E E:1.5 D:0.5 D:2 E E F G G F E D C C D E D:1.5 C:0.5 C:2'],
 ['The little ferry','Andante',96,'a C E A:2 G F E D G:2 E F A B H:2 B A E F G:2 E D C b a:3'],
 ['A walk in Bremen','Waltz',114,'g C E G:2 E A:2 G E:3 f A F D:2 C b:2 a g:3 g C E G:2 E A:2 B H:3 B A G F# G B C:3'],
 ['After the rain','Adagio',76,'d a D E F A D:2 g b D F E D C:2 f a C E D C b:2 e g b D:2 C a:3']
].map(([title,sub,bpm,s])=>({title,sub,bpm,notes:s.split(' ').map(k=>{let [a,d]=k.split(':');return {n:a=='H'?24:names.indexOf(a[0].toUpperCase())+(a[0]==a[0].toUpperCase()?12:0)+(a[1]=='#'?1:0),len:+d||1}})}))
const $=id=>document.getElementById(id)
export function piano(api){
 const {show,state,context,reward,save,mute}=api
 show('Upright piano','piano',`
 <div class="pModes"><button id="free">Free play</button><button id="guide">Practice</button><button id="mute">Sound on</button></div>
 <div id="musicPanel">
 <div id="practiceBar"><select id="piece" aria-label="Choose piece"></select><button id="demo">Listen</button><button id="tempo">1×</button><button id="restart">Restart</button></div>
 <div id="recordBar"><button id="rec">● Record</button><button id="play">Play take</button><span id="count"></span></div>
 <div id="score" aria-live="polite"></div>
 </div>
 <div class="woodcase"><div class="brand">Wilhelmshaven</div><div id="ivories"></div></div>
 <div class="pedals"><button id="register">Keys · C3–C5</button><span id="keyhint">Z &amp; Q rows · Space for sustain</span><button id="pedal">Sustain off</button></div>
 <small id="instruction"></small>`)
 $('modal').classList.add('instrument')
 const S=state(),el=$('ivories'),buttons=[],held=new Map(),fingers=new Map(),ring=new Set(),lights=new Map(),timeouts=new Set(),voices=new Set(),byKey=new Map()
 let lesson=api.shop&&api.has('score')&&!api.has('tune')?0:Math.min(lessons.length-1,S.piece??1),guided=!!(api.shop&&api.has('score')&&!api.has('tune')),octave=0,pedal=false,space=false,slower=false,step=0,replay=false,recording=false,take=[],start=0,errors=0,counter=0,alive=true
 function later(fn,delay){let h=setTimeout(()=>{timeouts.delete(h);if(alive)fn()},delay);timeouts.add(h)}
 function glow(n,val){let c=Math.max(0,(lights.get(n)||0)+val);lights.set(n,c);buttons[n].classList.toggle('down',c>0)}
 function strike(n){
  if(S.muted)return ()=>{}
  let ctx=context();if(!ctx)return ()=>{}
  let t=ctx.currentTime,amp=ctx.createGain(),freq=130.81278*2**(n/12)
  let partials=[],ended=false
  amp.connect(ctx.destination);amp.gain.setValueAtTime(.001,t);amp.gain.linearRampToValueAtTime(.132,t+.006);amp.gain.setTargetAtTime(.061,t+.01,.19);amp.gain.setTargetAtTime(.001,t+.28,.98)
  for(let [m,gain,decay] of [[1,.84,2.4],[1.001,.18,2.2],[2.002,.37,1.45],[3.007,.21,.56],[4.012,.08,.23],[5.03,.043,.12],[7.07,.035,.06]]){
   let o=ctx.createOscillator(),g=ctx.createGain()
   o.frequency.value=freq*m;g.gain.setValueAtTime(gain,t);g.gain.setTargetAtTime(.0001,t,decay);o.connect(g).connect(amp);o.start(t);o.stop(t+5);partials.push(o)
  }
  function off(){
   if(ended)return;ended=true
   let u=Math.max(t+.055,ctx.currentTime);amp.gain.cancelScheduledValues(u);amp.gain.setTargetAtTime(.00001,u,.045)
   for(let o of partials)o.stop(u+.25)
   voices.delete(off);ring.delete(off)
  }
  voices.add(off);partials[0].onended=()=>{voices.delete(off);ring.delete(off);amp.disconnect()}
  if(voices.size>28)voices.values().next().value()
  return off
 }
 function sustain(){let on=space||pedal;$('pedal').textContent='Sustain '+(on?'on':'off');$('pedal').classList.toggle('chosen',on);if(!on)for(let off of ring)off()}
 function up(id,immediate=false){
  let a=held.get(id);if(!a)return;held.delete(id);glow(a.n,-1)
  if(a.ev)a.ev[2]=Math.max(80,Math.round(performance.now()-a.time))
  if(!immediate&&(pedal||space))ring.add(a.stop);else a.stop()
 }
 function hush(){
  for(let id of held.keys())up(id,true)
  for(let fn of voices)fn()
  for(let t of timeouts)clearTimeout(t);timeouts.clear();byKey.clear();fingers.clear();space=false;sustain()
  replay=false;$('demo').textContent='Listen';$('play').textContent='Play take'
 }
 function updateTake(){
  let n=(recording?take:S.take)?.length||0
  $('count').textContent=recording?n+' / 256 notes':n?n+' notes saved':'No recording'
  $('play').disabled=recording||!n;$('rec').textContent=recording?'■ Stop':'● Record';$('rec').classList.toggle('recording',recording)
 }
 function endTake(){
  if(!recording)return
  hush();recording=false;if(take.length){S.take=take;save()}
  updateTake()
 }
 function page(){
  let result=$('score');result.replaceChildren()
  for(let el of buttons)el.classList.remove('aim')
  if(!guided){
   result.innerHTML='<b>Free play</b><span>Try a chord or record your own tune.</span>'
   $('instruction').textContent='Hold several keys together. Record keeps your latest take in this browser.'
   return
  }
  let {notes,sub}=lessons[lesson],done=step==notes.length
  let status=document.createElement('b');status.textContent=done?'Finished · '+(notes.length)+' notes':sub+' · '+step+' / '+notes.length;result.append(status)
  let row=document.createElement('div');row.className='phrase';result.append(row)
  let count=innerWidth<540?6:11,lo=Math.max(0,Math.min(step-1,notes.length-count))
  for(let j=lo;j<Math.min(lo+count,notes.length);j++){
   let span=document.createElement('span');span.textContent=label(notes[j].n);span.className=j<step?'passed':j==step?'target':'';row.append(span)
  }
  if(!done)buttons[notes[step].n].classList.add('aim')
  $('instruction').textContent=done?'Well played. '+(errors?'Try it again for a clean performance.':'Every note right on the first try!'):'Follow the gold key at your own pace. A missed note won’t reset the piece.'
 }
 function down(id,n,auto=false){
  if(n<0||n>36||held.has(id))return
  if(!auto&&replay){hush();page()}
  let time=performance.now(),ev
  if(recording&&!auto){
   if(!take.length)start=time
   ev=[n,Math.round(time-start),200];take.push(ev);updateTake()
  }
  let stop=strike(n);held.set(id,{n,stop,time,ev});glow(n,1)
  if(!auto&&guided){
   let piece=lessons[lesson]
   if(step<piece.notes.length){
    if(n==piece.notes[step].n){
     step++;page()
     if(step==piece.notes.length){
      let text=reward(lesson,piece.title)
      if(text)$('instruction').textContent=text
     }
    }else{errors++;$('instruction').textContent='You played '+label(n)+'. Try '+label(piece.notes[step].n)+' next.'}
   }
  }else if(!guided){
   let a=[...held.values()].map(v=>label(v.n))
   $('score').innerHTML='<b>'+a.slice(-9).join(' · ')+'</b><span>'+(auto?'Playback':recording?'Recording':'Free play')+'</span>'
  }
  if(take.length>=256&&recording)endTake()
 }
 function play(){
  if(replay){hush();page();return}
  hush();if(!S.muted)context()
  let events=[]
  if(guided){
   let t=0,piece=lessons[lesson],beat=60000/piece.bpm*(slower?1.5:1)
   events=piece.notes.map(a=>{let event=[a.n,t,beat*a.len*.87];t+=beat*a.len;return event})
  }else events=S.take||[]
  if(!events.length)return
  replay=true;let last=0
  $(guided?'demo':'play').textContent='Stop'
  events.forEach(([n,t,d],i)=>{
   let id='auto'+i
   later(()=>{down(id,n,true);if(guided)$('instruction').textContent='Listening · '+label(n)+' · '+(i+1)+' / '+events.length},t)
   later(()=>up(id,true),t+d);last=Math.max(last,t+d)
  })
  later(()=>{hush();page()},last+160)
 }
 function labels(){
  $('register').textContent=octave?'Keys · C4–C6':'Keys · C3–C5'
  for(let n=0;n<=36;n++){let key=(keys[n-octave]||'').toUpperCase();buttons[n].querySelector('i').textContent=key}
 }
 let white=0
 for(let n=0;n<=36;n++){
  let elKey=document.createElement('button'),black=names[n%12].endsWith('♯')
  elKey.className=black?'ebony':'ivory';elKey.setAttribute('aria-label',label(n));elKey.dataset.note=n;elKey.title=label(n)
  elKey.style.left=(white-(black?.31:0))*100/22+'%'
  elKey.innerHTML='<i></i><span>'+(black?'':label(n))+'</span>';buttons.push(elKey);el.append(elKey)
  elKey.onclick=e=>{if(e.detail===0){let id='click'+counter++;down(id,n);later(()=>up(id),255)}}
  if(!black)white++
 }
 function touch(e){
  let t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-note]'),n=t?Number(t.dataset.note):-1,id='p'+e.pointerId
  if(fingers.get(id)==n)return;up(id);down(id,n);fingers.set(id,n)
 }
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);touch(e)}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))touch(e)}
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{let id='p'+e.pointerId;up(id);fingers.delete(id)}
 el.oncontextmenu=e=>e.preventDefault()
 function press(e){
  if(e.metaKey||e.altKey||e.ctrlKey||e.target.tagName=='SELECT')return
  let key=e.code.replace(/^(Key|Digit)/,'').toLowerCase()
  if(key=='space'){e.preventDefault();space=true;sustain();return}
  let i=keys.indexOf(key);if(i<0||key.length!=1)return;e.preventDefault()
  if(!e.repeat){down(key,i+octave);byKey.set(e.code,key)}
 }
 function release(e){if(e.code=='Space'){space=false;sustain()}let k=byKey.get(e.code);if(k){up(k);byKey.delete(e.code)}}
 function reset(practice){
  endTake();hush();guided=practice;step=0;errors=0;octave=0;labels()
  $('practiceBar').hidden=!guided;$('recordBar').hidden=guided
  $('free').classList.toggle('chosen',!guided);$('guide').classList.toggle('chosen',guided)
  $('piece').innerHTML=lessons.map((a,i)=>'<option value="'+i+'">'+(api.has('played'+i)?'✓ ':'')+a.title+'</option>').join('')
  $('piece').value=lesson;page();updateTake()
 }
 $('piece').onchange=()=>{lesson=Number($('piece').value);S.piece=lesson;reset(true);$('piece').blur();save()}
 $('rec').onclick=()=>{if(recording){endTake();page();return}hush();take=[];recording=true;page();updateTake();$('instruction').textContent='Ready. The first key starts a new take, replacing the previous one when you stop.'}
 $('free').onclick=()=>reset(false);$('guide').onclick=$('restart').onclick=()=>reset(true)
 $('demo').onclick=$('play').onclick=play
 $('tempo').onclick=()=>{let active=replay;hush();slower=!slower;$('tempo').textContent=slower?'⅔×':'1×';if(active)play()}
 $('register').onclick=()=>{hush();octave=octave?0:12;labels();page()}
 $('pedal').onclick=()=>{pedal=!pedal;sustain()}
 let soundState=()=>{$('mute').textContent=S.muted?'Sound off':'Sound on'}
 $('mute').onclick=()=>{hush();mute();soundState();page()}
 reset(guided);soundState()
 function blur(){endTake();hush()}
 window.addEventListener('keydown',press);window.addEventListener('keyup',release);window.addEventListener('blur',blur);window.addEventListener('pagehide',blur)
 return ()=>{alive=false;blur();window.removeEventListener('keydown',press);window.removeEventListener('keyup',release);window.removeEventListener('blur',blur);window.removeEventListener('pagehide',blur)}
}
