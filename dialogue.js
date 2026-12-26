import {idleFrame} from './personal.js'
import {wireRank} from './wire-rank.js'
import {afterDawn,waking,low,coldLine,grumpy} from './spirits.js'
import {L} from './journal.js'
import {outfitFor} from './wardrobe.js'
import {familiarOpportunity,finishFamiliar} from './familiar.js'
import {pressure,subdued,service,expression} from './service.js'
import {npcCap,navalRole} from './companions.js'
import {speak} from './speech.js'
import {eatFace} from './action.js'
import {gestureAt,movementNames,defaultMove,narrate,mouthNames,smileSteps,smileStep} from './konstantin.js'
import {drawFace,moods,fine} from './face.js'
const $=id=>document.getElementById(id)
const speakers={hagedorn:'Max Hagedorn',captain:'Moritz von Egidy',officer:'Matthias von Rohdewald',cafe:'Café proprietor',sailor:'Duty sailor',music:'Piano seller',books:'Bookseller',fish:'Fishmonger',news:'Newsagent',stamp:'Postcard seller',tram:'Conductor',boat:'Coxswain',crane:'Dock worker'}
const lines={
 officer:['“You’ve been standing there for a while, Falkensee. Did you want something?”','“Stay a moment?”','“Then give me a hand folding this paper. The wind has other ideas.”'],
 cafe:['“You’re just in time. Can you smell what’s come out of the oven?”','“Puff pastry?”','“The very same. I’ve saved you the corner with the most caramel.”'],
 music:['“How would you like the piano tuned?”','“Leave it as it is.”','“That’s a first. The last man who played here brought his own tuning fork.”'],
 books:['“Do you play, too?”','“A little.”','“Funny. That’s what the last pianist said. Then he stayed until closing.”'],
 sailor:['“I’m told you can recognise a man by the way he taps out a message.”','“Sometimes.”','“I’d know yours, sir. You never use a word you can leave out.”'],
 fish:['“The little dog by the café watches every basket I carry.”','“The smell?”','“Indeed. Even an empty basket has its admirers.”'],
 crane:['“Do I have to stand still for your picture?”','“The crane.”','“Good. It’s much better at standing still.”'],
 news:['“Any news from the fleet?”','“Nothing for print.”','“Worth a try. How about a photograph of the harbour instead?”'],
 stamp:['“Shall I pick one for you?”','“Bremen?”','“All the way here to buy a picture of home?”'],
 boat:['“A smooth crossing today. Any particular seat?”','“By the stern.”','“Good choice. The best view of the wake.”'],
 tram:['“Last time I saw you, you rode all the way to the end of the line.”','“I just fell asleep.”','“I know. I rang the bell three times.”']
}
const gestures={
 Calm:['He holds the look in silence.','“All right. No hurry.”'],
 Shy:['He draws his shoulders in, fidgets with his cuff and steals a glance.','“Oh. I didn’t mean to put you on the spot.”'],
 Tired:['He blinks slowly. “Long watch.”','“Take the seat by the window. Nobody will bother you there.”'],
 Happy:['The corners of his mouth lift.','“Stay a while, if you like.”'],
 Sad:['He lowers his eyes. “May I stay?”','“Of course. We can just sit here.”'],
 'Pretend sad':['He lets his lower lip fall a little. A tear gathers. He sneaks a look up.','“Oh dear. Wait a moment… are you having me on?”'],
 Focused:['He looks up and waits.','“Here, have a look.”']
}
export function conversations(api){
 const {show,btn,add,close,state,save,interact,adjust,toast,scene:playCG,relationship}=api
 let inTalk=false,bite=null,temp=null,clock=0,speechClock=0,loop,scene,delay=0,flash=null,previewUntil=0
 const restricted=()=>afterDawn(state())||low(state())||subdued(state())
 const current=()=>restricted()?expression(state()):temp||expression(state())||{name:state().energy<18?'Tired':'Calm'}
 function face(el,e,pose='still',role='hero'){
  if(!el)return
  if(eyes.includes(el.id)){
   if(el.look){const v=[...(e.v||moods[e.name]||moods.Calm)];[v[1],v[2]]=el.look;e={...e,v}}
  }
  // Keep the size adjustment while an everyday reaction changes the lids.
  const iris=state().expression?.v?.[8]
  if(role==='hero'&&!e.v&&iris&&!scene?.history&&!restricted()&&moods[e.name])e={...e,v:[...moods[e.name],iris]}
  const outfit=role==='hero'?outfitFor(state()):navalRole(role)?{cap:npcCap(state().day),officerRank:outfitFor(state()).officerRank}:undefined
  const snack=el.id=='miniFace'&&bite;const key=[e.name,e.v,pose,role,snack?.item,snack?.level,outfit&&Object.values(outfit).join(',')].join('|')
  if(el.dataset.drawing!=key){el.dataset.drawing=key;drawFace(el,e.name,e.v,snack?snack.level>.95?'blink':'still':pose,role,outfit);if(snack)eatFace(el,snack.item,snack.level)}
 }
 function animate(){
  let t=performance.now(),e=!restricted()&&flash&&t<delay?flash:current()
  function phase(a,role){
   if(!role&&a.pose)return a.pose
   if(!role&&temp&&t<previewUntil)return 'still'
   let tick=(t-clock)%3800
   if(!role||scene?.actor=='hero'){
    const formal=state().ship&&state().outfit?.coat!=='shirt'
    const dab=formal&&a.name==='Sad'&&(!a.g||a.g==='auto')&&Math.floor((t-clock)/3900)%6===3
    let beat=gestureAt(dab?{...a,g:"dab"}:a,t-clock)
    if(beat!='still'&&(!role||!scene?.speech||t-speechClock>590))return beat
   }
   if(a.name=='Tired'&&tick>1640&&tick<2220)return 'doze'
   if(tick>3000&&tick<3150)return 'blink'
   if(a.name=='Happy'&&tick>500&&tick<1120)return 'grin'
   if((a.v||moods[a.name])[6]>1&&tick>2100)return 'tear'
   if(role&&scene?.speech&&t-speechClock<760){const part=Math.floor((t-speechClock)/145)%5;return scene.actor==='hero'?['speakSmall','speakRound','speak','still','speakSmall'][part]:part%2?'speak':'still'}
   return 'still'
  }
  face($('miniFace'),e,phase(e))
  if($('speakerFace')&&scene){
   let q=scene.actor=='hero'?(scene.history?scene.e:current()):scene.e
   face($('speakerFace'),q,phase(q,true),scene.actor)
  }
  for(let id of [...eyes,'listeningFace'])if($(id))face($(id),current(),phase(current()))

 }
 const eyes=['editFace','statFace','dossierFace']
 const modal=$('modal')
 modal.addEventListener('pointermove',ev=>{
  for(const id of eyes){
   const el=$(id)
   if(!el)continue
   const r=el.getBoundingClientRect()
   if(!r.width||!r.height)continue
   const follow=(v,max)=>Math.max(-max,Math.min(max,Math.round(v)))
   el.look=[follow(4*(ev.clientX-r.left)/r.width-2,2),follow(2*(ev.clientY-r.top)/r.height-1,1)]
  }
 })
 modal.addEventListener('pointerleave',()=>{for(const id of eyes)if($(id))$(id).look=null})
 let mini=document.createElement('canvas');mini.id='miniFace';$('portrait').replaceChildren(mini)
 animate();loop=setInterval(()=>{if(!document.hidden)animate()},115)
 function react(name){if(restricted())return;delay=performance.now()+3400;clock=performance.now();flash={name};animate()}
 function set(q){q.manual=true;state().expression=q;temp=null;flash=null;clock=performance.now();save();animate()}
 function line(p,text,hero=false,emotion='Calm',speech=true,history=false){
  let role=hero||!speakers[p.id]?'hero':p.id
  let name=hero?'Konstantin':p.id==='officer'?'Matthias von Rohdewald':speakers[p.id]||p.name
  show(name,'talk','<div class="chat"><div class="picture"><canvas id="speakerFace"></canvas></div><div class="words"><span class="where"></span><h2></h2><p></p></div></div>')
  $('modal').classList.add('conversation',hero?'answering':'listening')
  let room=$('inside')
  room.querySelector('.where').textContent=p.room||(speakers[p.id]==p.name?'ON THE QUAY':String(p.name||name||'').toUpperCase())
  if(role==='officer'){
   const q=service(state())
   room.querySelector('.where').textContent=(wireRank(q.d))+' · '+(q.hull==='König'?L('值更军官','Watch officer'):L('第一无线电官','First Wireless Officer'))
  }
  room.querySelector('.words h2').textContent=name;speak(room.querySelector('.words p'),text)
  if(role!=='hero'&&!history){
   const s=state(),r=s.life?.relations?.[p.id]
   const greeting=api.greet?.(p.id)
   if(!greeting&&!inTalk&&r?.familiar>=15&&s.checkIn?.[p.id]!==s.day){
    const kind=s.mood<35?0:s.energy<30?1:s.expression?.name==='Shy'?2:s.mood>92?3:-1
    const note={
     captain:['Ich übernehme. Setzen Sie sich einen Augenblick.|我来接手。您先坐一会儿。|I’ll take over. Sit down for a moment.','Wann sind Sie abgelöst worden?|您上次交更是什么时候？|When were you relieved?','Lassen Sie sich Zeit.|慢慢说。|Take your time.','Gute Nachrichten aus Bremen?|不来梅有好消息？|Good news from Bremen?'],
     officer:['Ich bleibe hier. Sie brauchen nichts zu sagen.|我在这儿。您不必说什么。|I’ll stay. You needn’t speak.','Sie haben dieselbe Zeile zweimal gelesen.|这一行，您已经读两遍了。|You read that line twice.','Ich schaue schon weg.|好，我不看您。|I’m looking away now.','Was summen Sie da?|您在哼哪首曲子？|What are you humming?'],
     hagedorn:['Heute lasse ich die Witze lieber sein.|今天先不说笑了。|I’ll spare you the jokes today.','Den Kaffee stelle ich hierhin.|咖啡给您搁这儿。|I’ll put the coffee here.','Ist es wieder der Schnurrbart?|又是因为胡子？|The moustache again?','Jetzt will ich aber mitlachen.|什么好事？也让我乐一乐。|Let me in on the joke.']
    }[p.id]?.[kind]
    if(note){
     ;(s.checkIn??={})[p.id]=s.day
     const [de,zh,en]=note.split('|')
     room.querySelector('.words p').insertAdjacentHTML('beforebegin','<p class="greeting noTranslate"><span lang="de">„'+de+'“</span><small style="display:block">'+L(zh,en)+'</small></p>')
    }
   }
   if(greeting)room.querySelector('.words p').insertAdjacentHTML('beforebegin','<p class="greeting noTranslate">'+greeting+'</p>')
  }
  if(hero&&!history)room.querySelector('.words p').classList.add('asideThought')
  if(hero&&low(state())&&!history&&text){
   let words=room.querySelector('.words p'),reply=coldLine(text)
   if(!speech)words.textContent=L('他没作声，目光垂了下来。','He looks down without a word.')
   else words.innerHTML='<span lang="de">„'+reply[0]+'“</span><small style="display:block">'+L(reply[1],reply[2])+'</small>'
  }
  if(role!=='hero'&&!history){
   const response=document.createElement('canvas')
   response.id='listeningFace';response.setAttribute('aria-label','Konstantin’s reaction')
   room.querySelector('.chat').append(response)
  }
  inTalk=true;scene={history,actor:role,e:{name:emotion},speech:hero?speech&&text.includes('“'):speech};speechClock=performance.now();animate()
 }
 function say(p,txt){
  if(!speakers[p.id]){
   line(p,txt,false,'Calm',false)
   $('inside').querySelector('.words h2').textContent='Konstantin'
   return
  }
  line(p,txt,false,['cafe','books','stamp','fish'].includes(p.id)?'Happy':'Calm')
 }
 function choices(p){
  if(!speakers[p.id]||!lines[p.id])return
  let row=add('<div class="grid social"></div>')
  if(!['captain','hagedorn','officer','cafe'].includes(p.id))btn('Talk',()=>talk(p),'',false,row)
  btn('React',()=>edit(p),'',false,row)
 }
 function familiarAside(p,back){
  const s=state(),{scene:aside,changed}=familiarOpportunity(s,p.id)
  if(changed)save()
  if(!aside)return false
  line(p,aside.opening,false,'Calm')
  btn('Continue',()=>{
   if(state()!==s||!finishFamiliar(s)){back();return}
   line(p,aside.reply,true,'Calm');save()
   btn('Continue',()=>{line(p,aside.ending,false,'Calm');btn('Continue',back)})
  }).classList.add('hot')
  return true
 }
 function talk(p){
  if(familiarAside(p,()=>talk(p)))return
  let a=lines[p.id]
  if(!a)return
  line(p,a[0])
  btn(a[1],()=>{
   line(p,a[1],true)
   btn('Continue',()=>reply(p,a[2],'Happy'))
   btn('Change expression',()=>edit(p))
  })
  btn('Answer with a look',()=>edit(p))
  btn('Back',()=>interact(p))
 }
 function reply(p,txt,emotion){
  relationship?.(p.id,'conversation',4,'Completed a conversation.');
  line(p,txt,false,emotion)
  btn('Respond',()=>edit(p));btn('Back to '+p.name,()=>interact(p));btn('Leave',close)
 }
 function act(p,exp){
  let [mine,theirs]=gestures[exp.name]
  if(p.id=='officer'){
   if(exp.name=='Pretend sad')theirs='“Falkensee, what on earth—” He puts down his paper and reaches for a handkerchief. “Did you just look up to see if I was watching?”'
   if(exp.name=='Shy')theirs='He turns his attention to the passing launch. “I’m going to the café in a minute. Come along if you like.”'
   if(exp.name=='Tired')theirs='He slides the folded newspaper along the bench. “Here. You can have my seat.”'
   if(exp.name=='Sad')theirs='“As long as you like.” He folds the paper and makes room beside him.'
  }
  if(p.room=='CAFÉ MÖWE'){
   if(exp.name=='Shy')theirs='He looks out of the window for a moment. “I’m glad you asked me along.”'
   if(exp.name=='Tired')theirs='“Shall we stay here a little longer?” He folds his paper.'
   if(exp.name=='Sad')theirs='He puts his paper aside. “I can stay.”'
  }
  if(p.room?.startsWith('SMS ')){
   if(exp.name=='Shy')theirs='He looks towards the quay. “I’m glad you came.”'
   if(exp.name=='Tired')theirs='“A little longer, then.” He rests his arms on the rail.'
   if(exp.name=='Sad')theirs='He stays beside him at the rail. “I can stay.”'
  }
  if(exp.name!='Shy'&&exp.v&&exp.v.some((v,i)=>v!=(moods[exp.name][i]??0))&&exp.name!='Pretend sad')mine='He pauses for a moment, then looks back up.'
  if(exp.g&&exp.g!='auto'&&narrate[exp.g])mine=narrate[exp.g]+(exp.name=='Pretend sad'?' He sneaks a look up.':'')
  function answer(){
   if(exp.name!='Pretend sad'){if(exp.name=='Happy')adjust(2);if(exp.name=='Tired')adjust(0,3,0,4)}
   if(exp.name!='Pretend sad'||p.id!='officer')return reply(p,theirs,exp.name=='Happy'?'Happy':exp.name=='Sad'?'Calm':'Focused')
   line(p,theirs,false,'Focused')
   btn('Give him a small smile',()=>{set({name:'Happy'});line(p,'“You noticed.”',true);btn('Continue',()=>reply(p,'“I nearly sent for the surgeon.” He tries to keep a straight face. “Tea?”','Happy'))})
   btn('Keep a straight face',()=>{set({name:'Calm'});line(p,'He folds the handkerchief with a perfectly solemn nod.',true,'Calm',false);btn('Continue',()=>reply(p,'The officer glances at him over the top of the paper. “You can give that back when you’ve finished.”','Calm'))})
  }
  if(exp.name==='Pretend sad'&&p.id==='officer'&&!p.room){
   theirs='“Falkensee, what on earth—” He sets his newspaper aside. “Did you just look up to see if I was watching?”'
   playCG('handkerchief',answer)
   return
  }
  clock=performance.now();line(p,mine,true,'Calm',mine.includes('“'))
  btn('Continue',answer)
  btn('Try another look',()=>edit(p))
 }
 function edit(p=null,returnTo=null){
  if(afterDawn(state())){
   show('Konstantin','moon','<p lang="de">„Bitte, jetzt noch nicht.“</p><p class="noTranslate">'+L('请再等一会儿。','Please, not just yet.')+'</p><small>'+L('昨夜哭得太久了。还要缓一缓。','He is still worn out from last night.')+'</small>')
   btn('Back',returnTo||close);return
  }
  if(state().cryMinutes>0){show('Konstantin','heart','<p>'+L('他用袖口擦了擦眼睛。','He wipes his eyes on his sleeve.')+'</p>');btn('Back',returnTo||close);return}
  if(low(state())){
   show(L('心情低落','Low spirits'),'heart','<p>'+L('他垂着眼睛，没什么兴致。吃点东西、休息一会儿，或去弹琴吧。心情回到 35 就能再调表情。','He lowers his eyes. Food, rest or music might help. Expression controls return at 35 mood.')+'</p>')
   btn(L('知道了','Close'),returnTo||close);return
  }
  if(restricted()){
   const s=state(),b=pressure(s),e=b?[b.start,null,L('挂念','On my mind')]:service(s).effect
   show(e[2],'heart','<p>'+L('让我再缓一会儿。','Give me a little time, please.')+'</p>')
   btn('Ignore effects for this period',()=>{s.ignorePeriod=e[0];save();animate();edit(p,returnTo)})
   btn('Keep the story expression',returnTo||close);return
  }
  let original=state().expression||{name:'Calm'},q={name:original.name,g:original.g||'auto',speed:original.speed||'normal',loop:original.loop!==false,v:moods[original.name].map((value,i)=>original.v?.[i]??value)}
  q.v[8]=original.v?.[8]??0
  show('Expressions','heart','<div class="editor"><div class="picture"><canvas id="editFace"></canvas></div><div class="presets"></div></div><div class="gestureRow"><label for="motion">Gesture</label><select id="motion"></select><button class="choice" id="replayMotion">Replay</button></div><div class="loopOptions"><label><input type="checkbox" id="motionLoop"> Loop gesture</label><label>Tempo <select id="motionSpeed"><option value="slow">Slow</option><option value="normal">Normal</option><option value="quick">Quick</option></select></label></div><details id="fine"><summary>Fine-tune</summary><div id="rangers"></div><div class="mouthRow"><label for="mouthShape">Mouth shape</label><select id="mouthShape"></select></div></details>')
  $('modal').classList.add('emotions')
  const motion=$('motion'),replay=$('replayMotion'),mouth=$('mouthShape')
  for(let [i,name] of mouthNames.entries())mouth.add(new Option(name,i))
  mouth.onchange=()=>{q.v[7]=Number(mouth.value);previewUntil=performance.now()+950;redraw()}
  for(let [value,label] of Object.entries(movementNames))motion.add(new Option(label,value))
  $('motionLoop').onchange=()=>{q.loop=$('motionLoop').checked;redraw()}
  $('motionSpeed').onchange=()=>{q.speed=$('motionSpeed').value;redraw()}
  motion.onchange=()=>{q.g=motion.value;motion.blur();redraw()}
  replay.onclick=()=>{previewUntil=0;clock=performance.now();animate()}
  function redraw(){
   motion.options[0].text='Auto · '+movementNames[defaultMove[q.name]]
   $('motionLoop').checked=q.loop;$('motionSpeed').value=q.speed
   motion.value=q.g;mouth.value=q.v[7]??0;replay.disabled=q.g=='still'
   temp=q;flash=null;clock=performance.now()
   for(let b of document.querySelectorAll('.presets button'))b.setAttribute('aria-pressed',b.dataset.preset===q.name)
   document.querySelectorAll('#rangers input').forEach((el,i)=>{
    const value=i===4?smileSteps.indexOf(smileStep(q.v[4])):i===7?(q.v[8]||0):q.v[i]
    const fixed=i===4&&[3,5].includes(q.v[7])
    el.value=value;el.disabled=fixed
    el.nextElementSibling.textContent=fixed?'—':i===4?smileSteps[value]:value
    if(i===4){el.title=fixed?'This mouth shape has a fixed curve.':'Six levels from frown to smile';el.setAttribute('aria-valuetext',fixed?'Fixed curve':String(smileSteps[value]))}
   })
   animate()
  }
  for(let name of Object.keys(moods))btn(name,()=>{q={...q,name,g:name===q.name?q.g:'auto',v:[...moods[name],q.v[8]||0]};redraw()},'',false,document.querySelector('.presets')).dataset.preset=name
  for(let [i,[lab,min,max,step=1]] of fine.entries()){
   let row=document.createElement('label');row.innerHTML='<span>'+lab+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'"><output></output>'
   row.querySelector('input').oninput=e=>{q.v[i===7?8:i]=i===4?smileSteps[Number(e.target.value)]:Number(e.target.value);previewUntil=performance.now()+950;redraw()}
   $('rangers').append(row)
  }
  let bar=add('<div class="grid"></div>')
  btn('Reset',()=>{q.v=[...moods[q.name]];q.g='auto';q.loop=true;q.speed='normal';redraw()},'',false,bar)
  btn(p?'React now':'Apply',()=>{set(q);if(p)act(p,q);else if(returnTo)returnTo();else{close();toast('Expression saved')}},'',false,bar).classList.add('hot')
  if(p)btn('Back to conversation',()=>interact(p));else if(returnTo)btn('Back to the table',returnTo)
  redraw()
 }
 function idle(t,exp){
  if(waking(state()))return waking(state()).pose
  if(restricted()){
   const s=state()
   if(!low(s)&&!s.onWatch&&!afterDawn(s)&&pressure(s))return idleFrame(t)||'still'
   return 'still'
  }
  if(idleFrame(t))return idleFrame(t)
  let beat=gestureAt(state().expression||{name:exp},t-clock)
  if(beat!='still')return beat
  if(exp=='Happy'&&(t-clock)%3800>500&&(t-clock)%3800<1120)return 'grin'
  if(exp=='Tired'&&(t-clock)%3800>1640&&(t-clock)%3800<2220)return 'doze'
  return 'still'
 }
 function calm(){
  flash=null;delay=0;temp=null;clock=performance.now()
  state().expression={name:'Calm',g:'auto',v:[...moods.Calm]}
  animate();save()
 }
 return {calm,perform:name=>{temp={name};clock=performance.now();animate()},bite:a=>{bite=a},edit,say,line,talk,choices,familiarAside,react,animate,idle,reset:(end=false)=>{temp=null;scene=null
  if(end&&inTalk){inTalk=false;calm()}
 }}
}
