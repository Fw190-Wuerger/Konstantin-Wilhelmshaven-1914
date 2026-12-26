import {grant} from './feelings.js'
import {traceObjects} from './focus.js'
import {L} from './journal.js'
import {outfitFor} from './wardrobe.js'
import {expression,available as onDuty} from './service.js'
import {npcCap} from './companions.js'
import {pearlOrder,pearlBite,regular,pearlUnlocked,discoverPearl} from './achievements.js'
import {illustratedRow} from './menu.js'
import {dim,levelAt} from './routine.js'
import {parlour,food} from './parlour.js'
import {recordPlayer,recordings} from './record-player.js'
const drinks={milk:['Coffee with extra milk',25,22],black:['Black coffee',20,18],tea:['Tea with cream',20,14],cocoa:['Hot chocolate',30,16],water:['Water',0,4]}
const sweets={cake:['Cream cake',40],pearl:['Pearl Cake',45],apple:['Apple tart',25],pastry:['Mille-feuille',35],choc:['Chocolate cake',35],none:['No dessert',0]}
const presets=()=>[{drink:'milk',sweet:null},{drink:'black',sweet:null}]
const cost=o=>drinks[o.drink][1]+(sweets[o.sweet]?.[1]||0)
const describe=o=>drinks[o.drink][0]+(o.sweet?' · '+sweets[o.sweet][0]:'')
export function coffeeHouse(api){
 const {state,get,faces,book,btn,add,show,close,save,adjust,record,clock,money,sound,stop,time}=api
 const room=document.createElement('section')
 room.id='coffee';room.hidden=true
 room.innerHTML='<div class="topTea"><strong>Café Möwe</strong><button title="Set the time" class="watch"></button><b></b><button class="exitCafe">Leave café</button></div><div class="cafeScene"><canvas aria-label="Café interior. Door on the left, window table in the middle, pastry counter on the right."></canvas></div><div class="desk"><div class="nowPlaying"><i></i><div><b></b><small></small></div><button type="button" class="musicToggle">Pause</button><button type="button" class="musicNext">Next piece</button></div><div role="status" class="tip"></div><div class="tray"></div></div>'
 if(api.appearance){
  const preferences=document.createElement('button');preferences.className='appearanceButton';preferences.textContent='UI';preferences.title='Interface & language';preferences.onclick=api.appearance
  room.querySelector('.exitCafe').before(preferences)
 }
 document.body.append(room)
 const find=s=>room.querySelector(s),canvas=find('canvas'),row=find('.tray')
 const player=recordPlayer({
  read:()=>state().cafeMusic!==false,
  write:on=>{state().cafeMusic=on;save()},
  display:({track,playing,enabled,blocked})=>{
   find('.nowPlaying i').textContent=playing?'♪':'♩'
   find('.nowPlaying b').textContent=track?.title||'Piano in the café'
   find('.nowPlaying small').textContent=track?.detail||''
   find('.musicToggle').textContent=blocked?'Play music':enabled?'Pause music':'Play music'
  }
 })
 find('.musicToggle').onclick=player.toggle
 find('.musicNext').onclick=player.next
 let guest={...get('officer'),room:'CAFÉ MÖWE'}
 const guestName=()=>api.personName?.(guest.id)||guest.name
 const captain=()=>guest.id==='captain'
 const radio=()=>v?.pair&&guest.id==='officer'
 const useGuest=id=>{
  const counts=state().cafeVisits??={}
  if(v.visitId!==id){
   v.visitId=id
   v.visitNo=counts[id]=(counts[id]??(state().done?.includes(id==='officer'?'coffee':'coffee-'+id)?1:0))+1
   v.responded=false
  }
  guest={...get(id),room:'CAFÉ MÖWE'};v.guest=id;v.pair=true}
 let tasting=0,draw,v=null,last=-100,target=null
 const paintFocus=traceObjects(canvas,[
  {id:'door',box:[11,29,87,178]},{id:'view',box:[97,6,336,98]},
  {id:'counter',box:[338,15,499,191]},{id:'tea',box:[129,97,290,193]},
  {id:'friend',box:[225,91,289,146]},{id:'owner',box:[346,76,398,131]}
 ])
 function paint(t=performance.now()){
  let exp=expression(state())?.name||(state().energy<18?'Tired':'Calm')
  v.dusk=api.darkness?.()??dim(state().time);v.cap=npcCap(state().day)
  const meal=tasting&&t-tasting<1900
  draw(t,v,exp,meal?'go:'+((v.sips==2&&v.order[0].sweet)?(v.order[0].sweet==='pearl'?'pearl':'cake'):'cup')+':'+levelAt(t-tasting):faces.idle(t,exp),expression(state())?.v?.[7]||0,expression(state())?.v);paintFocus();last=t
 }
 function update(){
  if(!v)return
  find('.watch').textContent=clock()
  find('.topTea b').textContent=money(state().cash)+' M'
 }
 function tip(txt){find('.tip').textContent=txt}
 function sipLabel(){
  if(!v.sips)return v.pair?'Drink together':'Take a sip'
  if(v.order[0].sweet==='pearl')return 'Eat pearl cake'
  return v.queue?.length?'Next round':'Finish drinks'
 }
 function bar(msg){
  if(!v)return
  row.replaceChildren()
  const button=(name,fn)=>btn(name,fn,'',false,row)
  const full=v.served&&v.sips<2
  if(full)button(sipLabel(),sip).classList.add('gold')
  button(full?'Your order':v.served?'Order again':'Order',full?receipt:menu).classList.toggle('gold',!full)
  button(v.pair?'Talk to '+guestName():'Invite someone',v.pair?chat:invite)
  button('Speak to the proprietor',()=>owner())
  button('Sketchbook',()=>book.open())
  button('Expressions',react)
  button('Harbour moments',api.moment)
  button('Piano',()=>api.piano())
  button('Programme',programme)
  button('Table games',tableGames)
  button('Achievements',api.achievements)
  button(v.seated?'Stand up':'Sit down',()=>seat(!v.seated))
  tip(msg||(v.seated?(full?'Your drinks are ready. Tap a cup to take a sip.':'Tap the counter to order or the floor to walk around.'):'Walk with WASD or tap the floor. Tap the table for a seat.'))
  update();save();paint()
 }
 function display(on){
  room.hidden=!on
  for(let id of ['marks','hud','world','vignette','loading'])document.getElementById(id).inert=on
  document.getElementById('loading').hidden=true
  document.body.classList.toggle('visiting',on)
 }
 function owner(backTo=()=>{close();if(v)bar()}){
  const p={...get('cafe'),room:'CAFÉ MÖWE'}
  faces.line(p,'“Good day, Lieutenant. Is there something you would like to ask?”')
  if(v)btn(L('看菜单','See the menu'),menu)
  btn(L('今天的生意','The day’s trade'),()=>faces.talk(p))
  btn(L('窗边的空桌','The window table'),()=>{
   const stories=[['Der Tisch am Fenster ist noch frei.','窗边那桌还空着，我给您留着呢。','I’ve kept the window table free for you.'],['Heute hat der Dackel die erste Lieferung verschlafen.','头一批面包送来时，那只腊肠狗还没睡醒。','The dachshund slept through our first delivery today.'],['Das Klavier ist frisch gestimmt. Möchten Sie?','琴刚调过。要弹一会儿吗？','The piano was tuned this morning. Care to play?']]
   const s=state(),[de,zh,en]=stories[(s.ownerChat??=0)%stories.length];s.ownerChat++;save()
   faces.line(p,'„'+de+'“',false,'Happy');add('<small class="noTranslate">'+L(zh,en)+'</small>');btn('Back',()=>owner(backTo))
  })
  btn(L('柜台上的小碟子','A saucer on the counter'),()=>{
   const say=(de,zh,en)=>{faces.line(p,'„'+de+'“');add('<p class="noTranslate">'+L(zh,en)+'</p>')}
   say('Für den neuen Kuchen fehlt mir noch etwas. Was würden Sie nehmen?','新蛋糕还缺点什么。您会加什么呢？','My new cake needs something. What would you add?')
   for(const [de,zh,en,choice] of [['Ein paar Kirschen.','几颗樱桃。','A few cherries.',0],['Die kleinen dunklen da. Die knacken so schön.','那几粒深色的。咬起来很脆。','Those little dark ones. I like the crunch.',1],['Nur ein wenig Sahne.','一点奶油就好。','Just a little cream.',2]])btn('„'+de+'“',()=>{
    if(choice===1){
     if(discoverPearl(state())){record('pearlRecipe','The proprietor added her Pearl Cake to the menu.');save()}
     say('Dann kommen die Perlen auf den Karamell. Ein Stück hebe ich Ihnen auf.','那就把小珍珠撒在焦糖上。珍珠蛋糕给您留一块。','Pearls on the caramel, then. I’ll keep a slice of Pearl Cake for you.')
    }else if(choice===0)say('Die kommen morgen frisch vom Markt.','明早市集上就有新鲜的了。','I’ll get them fresh tomorrow.')
    else say('Die schlage ich gleich frisch.','我这就去打些新鲜的。','I’ll whip some now.')
    btn('Back',()=>owner(backTo))
   },L(zh,en))
  })
  btn(L('说说近况','Catch up'),()=>api.chat(p))
  btn('Back',backTo)
 }
 function programme(){
  show('This afternoon at Café Möwe','piano','<p>The piano by the wall.</p>')
  for(const track of recordings){
   btn(track.title,()=>{player.select(track);close()},track.detail)
  }
  add('<p class="note"><a target="_blank" rel="noopener" href="music/CREDITS.txt">Performances and licences</a></p>')
  btn('Back to the table',close)
 }
 function enter(pair=false,resume=false){
  close();target=null
  const id=pair===true?'officer':typeof pair==='string'?pair:api.companion?.()
  const together=!!id&&id!=='dog'&&onDuty(state(),id)
  v=resume?state().coffee:state().coffee={pair:together,guest:together?id:null,seated:true,x:145,y:224,dir:'front',frame:0,served:false,order:presets(),sips:0}
  if(v.pair)useGuest(v.guest||'officer')
  else{v.guest=null;guest={...get('officer'),room:'CAFÉ MÖWE'}}

  v.frame=0
  if(v.sips>=2&&v.queue?.length){v.order=v.queue.shift();v.sips=0;v.shared=false}
  draw??=parlour(canvas,()=>outfitFor(state()));display(true);player.enter()
  bar(v.pair?'A table for two by the window. Tap the counter to order.':null)
 }
 function exit(){
  if(tasting)faces.calm()
  player.leave();close();target=null;v=null;tasting=0;delete state().coffee;display(false);save()
 }
 function leave(){
  if(v.served&&(v.sips<2||v.queue?.length)){
   show('Leave the café?','coin','<p>Your drinks are still on the table.</p>')
   btn('Stay for a while',close);btn('Leave without finishing',exit)
  }else exit()
 }
 find('.exitCafe').onclick=leave;find('.watch').onclick=time
 function seat(on){
  if(on)grant(state(),'sit')
  target=null;v.seated=on;v.x=148;v.y=222;v.frame=0;v.dir='front'
  bar()
 }
 function back(){btn('Back to the table',close)}
 function invite(){
  show('Invite someone','talk','<p>Who will join you at the window table?</p>')
  const available=['officer','captain','hagedorn'].filter(id=>onDuty(state(),id)&&(id!=='officer'||state().visits.includes(id)))
  for(const id of available)btn(api.personName?.(id)||get(id).name,()=>ask(id),'',id!=='officer'&&!api.known?.(id))
  btn('Perhaps later',close)
 }
 function ask(id){
  const p={...get(id),room:'CAFÉ MÖWE'}
  faces.line(p,id==='captain'?'“Certainly, Falkensee. A cup of coffee sounds reasonable.”':'“By the window? I’ll bring the paper.”',false,'Happy')
  btn('Take a seat together',()=>{
   useGuest(id)
   for(const round of v.queue||[])round[1]={drink:'water',sweet:null}
   if(v.served&&v.sips<2){v.order[1]=presets()[1];v.separate=true}
   close();seat(true)
   if(v.served&&v.sips<2)tip('Your guest orders a coffee and pays separately.')
  });btn('Perhaps later',close)
 }
 function react(){faces.edit(v.pair?guest:null)}
 function chat(){
  api.night?.('chat')
  if(!v.pair)return invite()
  seat(true)
  if(faces.familiarAside(guest,chat))return
  faces.line(guest,captain()?'“A good place to sit, Falkensee. It is quiet here.”':v.sips?'“Another few minutes? The launch hasn’t come round yet.”':'“You chose well. From here we can see the whole pier.”')
  function exchange(mine,reply,expression='Happy'){
   faces.line(guest,mine,true)
   btn('Continue',()=>{
    faces.line(guest,reply,false,expression)
    api.relationship?.(guest.id,'conversation',4,'Talked at the window table.');adjust(3,1,0,4);btn('Respond with an expression',react);back()
   })
  }
  if(radio()&&v.sips&&v.order[0].drink==='milk')btn('“You remembered.”',()=>api.scene('milk',afterMilk))
  api.topics?.(guest)
  btn('Play a table game',tableGames)
  btn('Ask about the music',()=>exchange('“Know this one?”',captain()?'“I recognise the melody. Please carry on playing.”':'“I know the first four bars. After that I wait for you to play.”'))
  btn(captain()?'Ask about the harbour':'Ask about the newspaper',()=>exchange('“Anything interesting?”',captain()?'“From here, one has a rather good view of the harbour.”':'“The chess problem. I was hoping you’d help. I’ve lost two rooks already.”'))
  btn('Ask him to sit for a sketch',()=>{
   faces.line(guest,captain()?'“If you wish. I shall try to sit still.”':'“Like this?” He folds the paper in half. “Mind you get my good side.”',false,'Happy')
   btn('Open the sketchbook',()=>radio()?book.studyPage('drawOfficer'):book.open());back()
  })
  if(v.served&&v.sips<2&&v.order[0].sweet&&!v.shared)btn('Share your dessert',()=>{
   v.shared=true;api.relationship?.(guest.id,'dessert',3,'Shared a dessert.');adjust(4,0,0,2)
   exchange('“Half?”',captain()?'“Thank you, Falkensee. Half will do nicely.”':'“Only if you keep the larger piece.” He sets a second fork beside the plate.')
  })
  btn('Stay a little longer',()=>exchange('“No hurry.”',captain()?'“We have another few minutes.”':'“Neither am I.” He turns the page without looking at it.'))
  btn('React',react);back()
 }
 function tableGames(){
  api.night?.('tableGames')
  seat(true)
  show('The window table','star','<p>Six pairs of illustrated cards are tucked inside the newspaper.</p>')
  btn('Find the pairs',()=>pairs(false),'Solo').classList.add('hot')
  if(v.pair)btn('Play '+guestName(),()=>pairs(true),'Take turns')
  else btn('Invite someone',invite)
  btn('Name that piece',quiz,'Listen & guess')
  btn('Listen to a piece',programme)
  btn('Day plan',api.planner.open,'H')
  api.reading?.()
  btn('Sketch the table',()=>v.pair&&v.visitNo===1&&!v.drewCups?(v.drewCups=true,book.studyPage('drawCoffee')):book.open())
  back()
 }
 function quiz(){
  const correct=recordings[Math.floor(Math.random()*recordings.length)]
  player.select(correct)
  show('Name that piece','piano','<p class="answer" role="status">Listen for the first few notes. Which piece is playing?</p>')
  const feedback=document.querySelector('.answer')
  const choices=add('<div class="grid"></div>')
  for(const r of recordings){
   const option=btn(r.title,()=>{
    if(!player.audible||player.track!==correct){player.select(correct);feedback.textContent='Playing from the beginning. Listen, then try again.';return}
    if(r!==correct){option.disabled=true;feedback.textContent='Listen again. The melody takes a different turn.';return}
    feedback.classList.add("solved")
    for(const el of choices.children)el.disabled=true
    option.classList.add('hot')
    feedback.textContent='Correct · '+r.detail
    api.progress('tuneQuiz');adjust(4,1,0,4)
    btn('Another piece',quiz)
   },'',false,choices)
  }
  btn('Play from the beginning',()=>player.select(correct))
  back()
 }
 function pairs(duel){
  const pack=['milk','tea','apple','cake','pastry','choc']
  const cards=[...pack,...pack]
  for(let i=cards.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[cards[i],cards[j]]=[cards[j],cards[i]]
  }
  show('Picture pairs','star','<p class="pairScore" role="status"></p>')
  const score=document.querySelector('.pairScore'),mat=add('<div class="cardTable"></div>')
  let mine=0,his=0,tries=0,turn=false,busy=false,first=-1
  const seen=new Set(),won=new Set()
  const label=i=>(drinks[cards[i]]||sweets[cards[i]])[0]
  const tiles=cards.map((id,i)=>{
   const tile=btn('✦',()=>pick(i),'',false,mat)
   tile.setAttribute('aria-label','Turn card '+(i+1))
   return tile
  })
  function status(){
   score.textContent=duel?(turn?'His turn':'Your turn')+' · Konstantin '+mine+' / '+guestName()+' '+his:'Pairs '+mine+' / 6 · Turns '+tries
  }
  function reveal(i){
   seen.add(i);tiles[i].replaceChildren(food(cards[i]));tiles[i].setAttribute('aria-label',label(i))
  }
  function conceal(i){
   tiles[i].textContent='✦';tiles[i].setAttribute('aria-label','Turn card '+(i+1))
  }
  const later=(fn,ms)=>setTimeout(()=>{if(mat.isConnected&&document.getElementById('modal').open)fn()},ms)
  function opponent(){
   const left=tiles.map((_,i)=>i).filter(i=>!won.has(i))
   const random=a=>a[Math.floor(Math.random()*a.length)]
   const mate=i=>left.find(j=>i!==j&&seen.has(j)&&cards[i]===cards[j])
   const known=left.find(i=>seen.has(i)&&mate(i)!==undefined)
   const a=known??random(left)
   reveal(a)
   later(()=>{
    const b=mate(a)??random(left.filter(i=>i!==a))
    reveal(b);resolve(a,b)
   },650)
  }
  function resolve(a,b){
   busy=true;tries++
   later(()=>{
    if(cards[a]===cards[b]){
     for(const i of [a,b]){tiles[i].disabled=true;won.add(i)}
     if(turn)his++;else mine++
     sound(815,.12)
    }else{conceal(a);conceal(b)}
    if(won.size===12){
     const best=state().pairsBest=Math.min(state().pairsBest||999,tries)
     score.textContent=(duel?'Konstantin '+mine+' / '+guestName()+' '+his:'All six pairs · '+tries+' turns')+' · Best '+best
     api.progress('pairs');record('cards','Found all six pairs at the window table.');adjust(6,2,0,8)
     if(duel)btn('“Again?”',()=>{
      faces.line(guest,mine>=his?'“Only if you let me shuffle this time.”':'“You kept looking at the same card.”',false,'Happy')
      btn('Deal again',()=>pairs(true));back()
     })
     else btn('Deal again',()=>pairs(false))
     return
    }
    turn=duel&&!turn;busy=turn;status()
    if(turn)later(opponent,560)
   },740)
  }
  function pick(i){
   if(busy||turn||i===first||won.has(i))return
   reveal(i)
   if(first===-1){first=i;return}
   const a=first;first=-1;resolve(a,i)
  }
  status();back()
 }
 function afterMilk(){
  faces.line(guest,'“Of course.” He moves the milk jug closer.',false,'Happy')
  if(v.visitNo===1&&!v.drewCups)btn('Sketch the two cups',()=>{v.drewCups=true;save();book.studyPage('drawCoffee')})
  back()
 }
 function sip(){
  api.thought?.(v.served&&v.sips===2?v.order?.[0]?.sweet||'cake':'cup')
  if(tasting)return
  if(!v.served||v.sips>=2)return menu()
  target=null;close();v.seated=true;v.sips++;tasting=performance.now()
  const first=v.sips===1,d=v.order[0],milk=d.drink=='milk',both=v.pair
  const pearl=!first&&d.sweet==='pearl'
  if(!first&&d.sweet)api.sweet?.(false)
  if(first)grant(state(),'coffee')
  if(first&&/milk|coffee/.test(d.drink))api.coffee?.()
  if(pearl){pearlBite(state(),v.shared);faces.react('Happy')}
  if(first)api.progress('sip')
  if(both&&first)api.relationship?.(guest.id,'coffee',6,'Shared coffee at Café Möwe.');
  if(both)record(radio()?'coffee':'coffee-'+guest.id,'A table by the window with '+guestName()+'. '+describe(d)+'.')
  adjust(first?4:2+(d.sweet?10:0),first?drinks[d.drink][2]:d.sweet?8:2,0,first?6:9)
  sound(984,.22,.035,'sine',.12)
  bar(pearl?(state().pearls.eaten===3?'The waiter now knows his usual. Look for it on the menu.':'He saves the last pearl for the last forkful of cream.'):first?'You take a sip. There is still time for a sketch.':'Empty cups. The boat has passed the window.')
  const start=tasting
  setTimeout(()=>{
  if(tasting!==start)return
  tasting=0;faces.calm()
  if(!v)return
  if(!first&&v.queue?.length){
   v.order=v.queue.shift();v.sips=0;v.shared=false
   bar('Next round · '+describe(v.order[0])+(v.pair?'   /   '+describe(v.order[1]):''))
   return
  }
  if(!both||!v.seated||document.getElementById('modal').open)return
  if(v.responded||guest.id!==v.visitId)return
  if(v.visitNo>1){
   if(first||v.visitNo%2)return
   v.responded=true;save()
   const replies=[
    ['咱们再坐一会儿吧。','“Let’s stay a little longer.”'],
    ['你看，窗上的雾都散了。','“Look, the window has cleared.”'],
    ['不用着急，慢慢吃。','“No hurry. Take your time.”'],
    ['下次也坐窗边吧。','“Shall we sit by the window next time?”']]
   const pair=replies[((v.visitNo/2|0)+(captain()?2:radio()?1:0))%4]
   faces.line(guest,L('“'+pair[0]+'”',pair[1]),false,'Happy');back();return
  }
  v.responded=true;save()
  if(!first){
   faces.line(guest,'He sets his empty cup in the saucer. “Same table next time?”',false,'Happy')
   btn('Nod',()=>{faces.line(guest,'He gives a small nod.',true,'Calm',false);btn('Back to the table',close)});btn('Linger by the window',chat);back()
  }else{
   faces.line(guest,captain()?'“To a quiet afternoon, Falkensee.”':milk?'“Here.” He slides the little jug across the table. “I remembered the extra milk.”':'He raises his cup. “To an afternoon with no one calling us back.”',false,'Happy')
   btn(milk&&radio()?'“You remembered.”':'Raise your cup',()=>{
    if(milk&&radio()){api.scene('milk',afterMilk);return}
    faces.line(guest,'He lifts his cup a little.',true,'Calm',false)
    btn('Look away',react);back()
   })
   if(v.visitNo===1&&!v.drewCups)btn('Sketch the two cups',()=>{v.drewCups=true;save();book.studyPage('drawCoffee')});back()
  }
  },1850)
 }
 function receipt(){
  show('At the window','coin')
  for(let i=0;i<(v.pair?2:1);i++){
   const meals=(v.ticket||[v.order]).map(row=>row[i]).filter(Boolean)
   add('<div class="row"><b>'+(i?guestName():'Konstantin')+'</b><small>'+meals.map(describe).join(' · ')+'</small>'+money(meals.reduce((a,r)=>a+cost(r),0))+' M</div>')
  }
  add('<p class="note">'+(v.separate?'Separate bills':'Paid')+' · You paid '+money(v.paid)+' M · '+(v.queue?.length||0)+' more rounds</p>')
  btn(sipLabel(),sip);back()
 }
 function menu(){
  api.night?.('counter');api.thought?.('counter')
  if(tasting&&v.sips>=2)return
  if(v.served&&v.sips<2)return receipt()
  const orders=presets().map(r=>({drink:[r.drink],sweet:[]}))
  let who=0,split=false
  show('Café Möwe','coin','',true);api.recipe?.('cafe')
  document.getElementById('modal').classList.add('carte')
  const tabs=add('<div class="diners"></div>'),items=[]
  for(let i=0;i<(v.pair?2:1);i++)btn(i?guestName():'Konstantin',()=>{who=i;updateMenu()},'',false,tabs)
  if(pearlUnlocked(state())&&regular(state()))btn('The usual · Pearl Cake & milky coffee',()=>{
   orders[who]={drink:['milk'],sweet:['pearl']};updateMenu()
  },'0.70 M · Set for one')
  const sheet=add('<div class="menuSheet"><h3>Kaffee &amp; Kuchen</h3><div class="dishList"></div></div>')
  for(const [key,list] of [['drink',drinks],['sweet',sweets]]){
   for(const [id,[name,price]] of Object.entries(list)){
    if(id==='none'||id==='pearl'&&!pearlUnlocked(state()))continue
    const row=illustratedRow(sheet.querySelector('.dishList'),id,name,price?money(price)+' M':'Free',(delta,choose)=>{
     const plate=orders[who][key]
     if(choose){plate.splice(0,plate.length,id)}
     else if(delta>0&&plate.length<6)plate.push(id)
     else if(delta<0&&plate.includes(id))plate.splice(plate.lastIndexOf(id),1)
     updateMenu()
    })
    items.push([row,key,id])
   }
  }
  add('<small>Tap a dish to choose it. Use + and − for more servings or a mix. Up to six rounds, with water for any empty cup.</small>')
  const bill=add('<div class="bill"></div>')
  if(v.pair)btn('Separate bills',()=>{split=!split;updateMenu()},'Off',false,bill)
  const summary=document.createElement('strong');bill.append(summary)
  function ticket(){
   const diners=orders.slice(0,v.pair?2:1)
   const length=Math.max(1,...diners.map(d=>Math.max(d.drink.length,d.sweet.length)))
   return Array.from({length},(_,j)=>diners.map(d=>({drink:d.drink[j]||'water',sweet:d.sweet[j]||null})))
  }
  const due=()=>ticket().reduce((sum,row)=>sum+cost(row[0])+(v.pair&&!split?cost(row[1]):0),0)
  const pay=btn('Place order',()=>{
   let total=due()
   if(v.served&&v.sips<2||total>state().cash)return
   const rounds=ticket()
   if(!pearlUnlocked(state())&&rounds.some(row=>row.some(dish=>dish.sweet==='pearl')))return
   pearlOrder(state(),rounds.reduce((n,row)=>n+row.filter((dish,i)=>(!i||!split)&&dish.sweet==='pearl').length,0))
   if(rounds.some(row=>row[0].sweet))api.sweet?.(true)
   tasting=0;Object.assign(v,{served:true,seated:true,order:rounds[0],ticket:rounds,queue:rounds.slice(1),sips:0,paid:total,separate:split,shared:false})
   target=null;adjust(0,0,-total,3);close();bar('Served · '+describe(v.order[0])+(v.pair?'   /   '+describe(v.order[1]):''))
   sound(876,.2,.04,'sine',.14)
  })
  pay.classList.add('hot')
  function updateMenu(){
   for(let [i,a] of [...tabs.children].entries()){
    a.setAttribute('aria-pressed',who==i)
    a.querySelector('small')?.remove()
    let label=document.createElement('small');label.textContent=orders[i].drink.length+(orders[i].drink.length===1?' drink':' drinks')+' · '+orders[i].sweet.length+(orders[i].sweet.length===1?' pastry':' pastries');a.append(label)
   }
   for(let [row,k,id] of items)row(orders[who][k].filter(x=>x===id).length,orders[who][k].length>=6)
   if(v.pair){bill.querySelector('span').textContent=split?'On':'Off';bill.querySelector('button').setAttribute('aria-pressed',split)}
   summary.textContent=ticket().length+' round'+(ticket().length===1?'':'s')+' · Purse '+money(state().cash)+' M'
   pay.disabled=due()>state().cash
   pay.textContent=pay.disabled?'Not enough marks · Water is free':'Place order  ·  '+money(due())+' M'
  }
  updateMenu()
 }
 function subjects(){
  if(!v?.pair)return []
  return [...(v.served&&v.sips<2?[['drawCoffee','the two cups']]:[]),...(radio()?[['drawOfficer','the First Wireless Officer']]:[])]
 }
 function act(){
  if(!v.seated&&v.x<95)return leave()
  if(!v.seated&&v.x>334)return menu()
  if(!v.seated)return seat(true)
  sip()
 }
 canvas.onclick=e=>{
  const r=canvas.getBoundingClientRect(),x=e.offsetX*500/r.width,y=e.offsetY*280/r.height
  if(x<94&&y<187)return leave()
  if(x>=346&&x<=398&&y>76&&y<131)return owner()
  if(x>337&&y<192)return menu()
  if(y<147&&x>225&&x<289&&y>90)return chat()
  if(y<193&&x>129&&x<290&&y>96){
   if(!v.seated)return seat(true)
   if(y<141&&x<190)return react()
   if(x>200&&x<222&&y>150)return book.open()
   return sip()
  }
  if(y<99&&x>=94&&x<=337)return book.open()
  if(v.seated)seat(false)
  target=[Math.max(23,Math.min(x,475)),Math.max(215,Math.min(y,252))]
 }
 function tick(t,dt,k){
  if(t-last<43&&!target&&!Object.keys(k).length)return
  update()
  let dx=(k.d||k.arrowright||0)-(k.a||k.arrowleft||0),dy=(k.s||k.arrowdown||0)-(k.w||k.arrowup||0)
  if(dx||dy){target=null;if(v.seated)seat(false)}
  if(target){dx=target[0]-v.x;dy=target[1]-v.y}
  let len=Math.hypot(dx,dy),d=dt*104
  if(len){
   if(target&&len<=d){d=len;target=null}
   v.x=Math.max(23,Math.min(475,v.x+d*dx/len));v.y=Math.max(215,Math.min(252,v.y+d*dy/len))
   v.dir=Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'front':'back'
   v.frame=1+Math.floor(t/105)%8
  }else v.frame=0
  paint(t)
 }
 function key(k){
  let fn={h:api.planner.open,g:api.gallery,escape:leave,e:act,' ':act,b:()=>book.open(),n:()=>book.open(),x:react,t:time,o:menu,k:api.piano}[k]
  if(fn)fn()
 }
 return {enter,exit,owner,plan:id=>id==='pairs'?tableGames():id==='tuneQuiz'?quiz():menu(),resume:()=>enter(false,true),get active(){return !!v},duck:player.duck,subjects,interact:chat,tick,key,cancel:()=>{target=null}}
}
