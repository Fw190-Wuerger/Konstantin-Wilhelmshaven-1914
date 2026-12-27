import {reply} from './correspondence.js'
import {bulletin,heading} from './dispatch.js'
import {listen} from './wishes.js'
import {roster} from './rounds.js'
import {register} from './fleet-records.js'
import {pantry,ingredientName} from './pantry.js'
import {privateThought} from './reflection.js'
import {lived,recall,recover,grant,skipRest} from './feelings.js'
import {placeArt,development,latestRelease} from './paper.js'
import {mountClock,rollDay,landing,nextMonth,nextDate} from "./almanac.js"
import {personal,closeDay,observe,ambient,idleFrame,labelBubble,bubble,sweet} from './personal.js'
import {birthdayItems as datedItems} from './insignia.js'
import {markAction,symbolFor} from './interaction-art.js'
import {navalStock} from './shops.js'
import {repairAt,uprising,shuttered} from './harbour81.js'
import {destination,charts,sprout,flowers,catchArt} from './insignia.js'
import {dayCard} from "./collage.js"
import {decorate,pageClass,tabIcon,updateSlips} from './stationery.js'
import {scapa,interned,leaveScapa} from './scapa.js'
import {seasons as yearLight} from './life.js'
import {chronicle} from './chronicle.js'
import {bedtime} from './bedtime.js'
import {duties,rounds} from './watch.js'
import {nursery} from './nursery.js'
import {horizon} from './plates.js'
import {band} from './band.js'
import {wake,toSix,tears,switchSleep} from './spirits.js'
import {walkCost,low} from './spirits.js'
import {occasions,orcaName} from './occasions.js'
import {social} from './together.js'
import {scraps,thought} from './fragments.js'
import {L,diary,discover} from './journal.js'
import {appearance} from './appearance.js'
import {storyScenes} from './chapters.js'
import {datedGifts,migrate,archiveDay,midnight,resetDates} from './dates.js'
import {train} from './train.js'
import {villa} from './villa.js'
import {eligible,shoreLife} from './shoreleave.js'
import {pressure,shoreGuest,service,serviceNotes,available,posting,subdued,expression,moodLabel,chapters} from './service.js'
import {darkroom,expose,grade} from './light.js'
import {highStreet} from './shops.js'
import {deckActivity,hagedornTalk,historyLinks} from './visits.js'
import {achievementBook,pearlBite} from './achievements.js'
import {profile,jumpDate,jumpWorldDate,worldFirst,worldLast,dayFromDate} from './profile.js'
import {portrait as bustPortrait} from './face.js'
import {npcCap,companionMode,walkingCompanion} from './companions.js'
import {daybook} from './daybook.js'
import {provisions,counterMenu} from './menu.js'
import {specialEvents} from './events.js'
import {cabin} from './cabin.js'
import {wardroom} from './wardroom.js'
import {captainTalk,chartRoom} from './captain.js'
import {dress} from './dress.js'
import {outfitFor,rankAt,wardrobe} from './wardrobe.js'
import {speak} from './speech.js'
import {paper} from './art.js'
import {visitDog} from './hound.js'
import {plate,seats,names,foods,levelAt,calendar,dim,timeDialog} from './routine.js'
import {mounts,deckStops,halfBeam,halfLength} from './deck.js'
import {food} from './parlour.js'
import {coffeeHouse} from './cafe.js'
import {sketchbook} from './sketchbook.js'
import {conversations} from './dialogue.js'
import {piano as mountKeys} from './piano.js'
import {build} from './world.js'
import {icon,actor} from './art.js'
import {laundryArt,laundryItem,laundryKey,laundrySpot} from './laundry.js'
import {gridNavigator,rovingOfficers} from './roaming.js'
import {harborLife,people} from './life.js'
const $=q=>document.getElementById(q),G=build($('world'))
const updateDial=mountClock($('clock'))
for(let e of document.querySelectorAll('[data-icon]'))e.append(icon(e.dataset.icon))

const shopIcons=new Map([
 ['Buy a postcard','Postcard'],['买一张明信片','Postcard'],['Pick out a sample postcard','Postcard'],['Collect your prepaid stamp','Postage stamp'],
 ['Ask for a dog biscuit','Dog biscuit'],['Ask the waitress for a dog biscuit','Dog biscuit'],['Take the loose sheet','Sheet music'],
 ['Buy a pressed flower bookmark','Pressed flower bookmark'],['买一枚压花书签','Pressed flower bookmark'],['Buy illustrated harbour guide','Illustrated harbour guide'],['Take a sandwich for later','Fish sandwich']
])
const tools=[['map','M','Map'],['book','J','Journal'],['bag','B','Satchel'],['piano','K','Piano'],['camera','P','Camera'],['gear','Esc','Settings']]
for(let [key,shortcut,title] of tools){
 let el=document.createElement('button');el.className='frame tool';el.dataset.ui=key;el.setAttribute('aria-label',title);el.innerHTML='<small>'+shortcut+'</small>';el.prepend(icon(key));$('tools').append(el)
}
const points=[
 ['officer','Matthias von Rohdewald',-2.93,-1.4,'officer','quest'],
 ['cafe','Café Möwe',3.16,3.73,'lady','talk'],['terrace','Café terrace',3.44,1.2,null,'star'],
 ['sailor','Duty sailor',8.8,-2.52,'sailor','talk'],
 ['repairParty','Repair party',-11.15,-2.29,'engineer','talk'],
 ['bench','Quayside bench',-8.78,-2.29,null,'star'],['dog','Café dachshund',3.28,.61,'dog','talk'],
 ['grocer','Am Hafen · Grocer',1.71,34.05,null,'star'],['fish','Fish market',-24.8,2.88,'worker','talk'],['bridge','Kaiser Wilhelm Bridge',-30,-10,null,'star'],
 ['glass','West pier',-16,-14.7,null,'star'],['post','Imperial post office',4.9,9.52,null,'star'],
 ['news','Newsstand',1.12,12.43,'worker','talk'],['music','Music shop',-6.75,15.94,null,'star'],
 ['look','East pier',18,-16.9,null,'star'],['crane','Shipyard crane',23.3,-1.91,'worker','talk'],['boat','Steam launch',17.4,-6.8,'sailor','talk'],
 ['rest','Garden bench',-1.38,7.84,null,'star'],['books','Bookshop',5.73,18.81,null,'star'],
 ['stamp','Postcard stall',23.56,2.65,'lady','talk'],['tram','Tram stop',-18.7,6.87,'lady','talk'],
 ['marketSeat','Fish market bench',-27,-2.17,null,'star'],['eastSeat','East pier bench',15.92,-2.17,null,'star'],
 ['hotel','Hotel zur Jade',-22.94,15.66,null,'star'],['souvenir','Souvenir shop',-14.6,15.65,null,'star'],['bakery','Konditorei',-31.1,15.7,null,'star'],
 ['paperShop','Roonstraße · Papierhandlung',-15,33.5,null,'book'],['atelierSeat','Roonstraße · Terrasse',-27.5,32,null,'sun'],
 ['bahnhof','Bahnhof · Königstraße',23,33,null,'map'],['roon','Roonstraße · Photo-Atelier',-23,33,null,'camera'],
 ['platz','Friedrich-Wilhelm-Platz',0,29,null,'star'],['adalbert','Adalbertstraße · Zeitung',-11,25,null,'book'],['arcade','Königstraße · Blumen',13,26,null,'rose'],
 ['station','Harbour railway',-30,-26.75,null,'star'],
 ['railSeat','Shipyard bench',26,-2.17,null,'star'],['squareSeat','Square bench',16.4,8.6,null,'star'],
 ...duties,
 ['pen','Pig pen',21.7,-65.1,null,'star'],['fishing','Fishing rail',22.4,-56.95,null,'star'],['concert','Music stand',-21.25,-65.6,null,'star'],
 ...deckStops.map(([id,name,x,z,kind])=>[id,name,x,z-62,kind,kind?'talk':'star'])
].map(([id,name,x,z,kind,tag])=>{
 const deck=z<-40;const a=kind&&G.add(deck||id==='repairParty'?kind:id,x,z,id=='sailor'?'left':'front')
 const pin=document.createElement('button');pin.className='pin '+tag;pin.setAttribute('aria-label',name);pin.append(tag==='rose'?destination('arcade'):icon(tag));$('marks').append(pin)
 return {id,name,x,z,kind,tag,a,pin,deck}
})

const init=()=>({calendarSeed:Math.floor(Math.random()*4294967296),x:0,z:0,yaw:-.58,pitch:.63,zoom:1,mood:85,energy:74,cash:520,time:870,day:dayFromDate(worldFirst),dist:0,visits:[],done:[],bag:{'Milk chocolate':1,'Sketchbook':1,'Pocket camera':1},notes:[],muted:false,dailyHUD:true})
let fresh=true
let S=init(),album=[],canSave=true,awards
let protectedSave=false
try{
 const raw=localStorage.getItem('shore1914');fresh=!raw
 if(raw){const saved=JSON.parse(raw);if(!Number.isInteger(saved?.day)||!Number.isFinite(saved.time))throw Error('Bad calendar')
 S={...S,calendarSeed:0,...saved};migrate(S)}else S.calendarVersion=1
}catch{canSave=false;protectedSave=true}
try{album=JSON.parse(localStorage.getItem('shorePhotos')||'[]')}catch{canSave=false}
if(album.some(row=>row[2]==null)){
 for(const row of album)row[2]??=S.day
 try{localStorage.setItem('shorePhotos',JSON.stringify(album))}catch{canSave=false}
}
// Upgrade the original animal encounter in place, keeping the story flag and bag count.
if(S.bag.Herring){S.bag['Dog biscuit']=(S.bag['Dog biscuit']||0)+S.bag.Herring;delete S.bag.Herring}
S.visits=S.visits.map(key=>key=='cat'?'dog':key)
for(let n of S.notes)if(/\bcat\b/i.test(n[1]))n[1]='Met the dachshund at Café Möwe.'
if(S.day<dayFromDate(worldFirst))jumpWorldDate(S,worldFirst)
if(S.day>dayFromDate(worldLast)){S.dossierDay??=S.day;jumpWorldDate(S,worldLast)}
// Migrate the former fixed cap default to seasonal covers; preserve bareheaded outfits.
if(!S.capPrefsVersion){if(S.outfit&&S.outfit.cap!=='none')S.outfit.cap='auto';S.capPrefsVersion=1}
let life,companions,meal=null,portraitLoop=0,worn=outfitFor(S)
const darkness=()=>life?.darkness()??dim(S.time)
const get=id=>points.find(p=>p.id==id),clamp=(v,min=0,max=100)=>Math.min(max,Math.max(min,v)),money=n=>(n/100).toFixed(2),dist=(a,b)=>Math.hypot(a-S.x,b-S.z),distance=p=>dist(p.x,p.z),has=id=>S.done.includes(id),qty=a=>S.bag[a]||0,clock=()=>String(Math.floor(S.time/60)).padStart(2,'0')+':'+String(Math.floor(S.time%60)).padStart(2,'0')
G.showLaundry(!has(laundryKey));G.setService(service(S))
function save(){
 if(S.cash>99900)life?.data()
 if(protectedSave)return
 awards?.check()
 try{localStorage.setItem('shore1914',JSON.stringify(S))}
 catch(err){
  // A full photo store must not cost the player the rest of this save.
  if(err.name==='QuotaExceededError'&&S.dawnPrint?.image){
   const {image,...fitOnly}=S.dawnPrint
   try{
    localStorage.setItem('shore1914',JSON.stringify({...S,dawnPrint:fitOnly}))
    S.dawnPrint=fitOnly
    return
   }catch{}
  }
  canSave=false
 }
}
function give(a,n=1){if(n>0&&typeof a==='string'&&!a.startsWith('Kitchen · '))S.recentItem={day:S.day,a};if(n>0&&(provisions[a]?.[1]==='cake'||a==='Pearl Cake'||a==='Cream cake'))sweet(S,true,faces);S.bag[a]=qty(a)+n;if(!S.bag[a]){delete S.bag[a];if(S.homeVilla?.display===a)delete S.homeVilla.display}}
function log(t){S.notes.unshift([clock(),t,service(S).d]);S.notes.length=Math.min(120,S.notes.length)}
function record(key,txt){if(!has(key)){S.done.push(key);log(txt)}}
let audio
function primeSound(){
 if(S.muted)return
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
  if(audio.state==='suspended')audio.resume().catch(()=>{})
 }catch{}
}
window.addEventListener('keydown',e=>{if(!e.repeat)primeSound()},true)
window.addEventListener('pointerdown',primeSound,true)
function sound(freq=528,d=.09,v=.055,type='sine',delay=0){
 if(S.muted)return
 try{primeSound()
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;o.frequency.value=freq;o.type=type
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d+.03);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.05)}catch{}
}
let notice
function toast(msg){if(typeof msg==='string'&&/^[（(〔]/.test(msg))return bubble(msg);clearTimeout(notice);$('toast').textContent=msg;$('toast').style.opacity=1;notice=setTimeout(()=>$('toast').style.opacity=0,2800)}
function tomorrow(exact){
 const from=service(S).d
 closeDay(S,life.weatherKey())
 archiveDay(S)
 const prior=service(S),oldDay=S.day
 rollDay(S,exact)
 switchSleep(S,prior,service(S),oldDay)
 if(from===service(S).d)return
 for(const k of ['summer','jutland','mutiny'])recall(S,k,service(S).d)
 midnight(S,service(S).d)
 historyBook.schedule(from)
}
function advance(amount,exact=false){
 if(!Number.isFinite(amount)||amount<0)return
 while(S.time+amount>=1440){
  const step=1440-S.time
  lived(S,step,service(S).d);tears(S,step);S.griefMinutes=Math.max(0,(S.griefMinutes||0)-step)
  amount-=step;S.time=1439;tomorrow(exact);S.time=0
 }
 lived(S,amount,service(S).d);tears(S,amount)
 S.griefMinutes=Math.max(0,(S.griefMinutes||0)-amount)
 S.time+=amount
}
function adjust(m=0,e=0,c=0,t=0,reason){
 S.mood=clamp(S.mood+m);S.energy=clamp(S.energy+e);S.cash+=c;life?.ledger(c,reason||(c<0?mode||'Purchase':'Received payment'));advance(t);life?.tickPay();save();hud()
}
function area(){if(S.ship&&service(S).voyage)return service(S).voyage[2];if(S.ship)return S.x<-7?'Forecastle':S.x>6?'Quarterdeck':'Upper deck'
 if(S.z>21)return S.x<-16?'Roonstraße':S.x>8?'Königstraße':S.z>27?'Friedrich-Wilhelm-Platz':'Adalbertstraße'
 return S.z<-4?(S.x<-26?'Kaiser Wilhelm Bridge':S.x<0?'West Pier':'East Pier'):S.z>8?'Old Quarter':S.x<-18?'Fish Market':S.x>16?'Shipyard':'Grosser Hafen'}
function hud(){
 worn=outfitFor(S)
 G.setNpcCap(npcCap(S.day),worn.officerRank)
 if($('companyStatus')){
  $('companyStatus').hidden=!companions?.active||cafe?.active||cabinRoom?.active||messRoom?.active
  if(companions?.active)$('companyStatus').textContent=(S.companion.mode==='hand'?'Holding hands · ':'Walking with · ')+personName(companions.id)
 }
 $('mood').style.width=S.mood+'%';$('energy').style.width=S.energy+'%';$('heart').textContent=Math.floor(S.mood);$('power').textContent=Math.round(S.energy);$('money').textContent=money(S.cash)
 updateSlips(S,planner)
 placeArt($('place'),S.ship,area())
 if(life){const w=life.weather();$('weatherText').textContent=w.season[0].toUpperCase()+w.season.slice(1)+' · '+w.name;$('weatherToggle').title='Harbour weather · '+w.temp+' °C';$('momentButton').hidden=!life.pending()}
 $('hour').textContent=clock();$('area').textContent=area().toUpperCase();$('area').style.fontSize=area().length>15?'16px':'';$('town').textContent=S.ship?posting(S):service(S).port
 if(life)updateDial(S,life.weather(),darkness()>.68)
 $('extra').hidden=cafe.active||messRoom.active||cabinRoom.active||!(S.seat||S.hand)
 $('poseInfo').textContent=S.seat?'Stand up':S.hand?'Put away · '+names[S.hand]:service(S).voyage?'Passage options':'Go ashore'
 const routeIcon=service(S).voyage?'chart':'shore'
 markAction($('poseInfo'),S.seat?'rise':S.hand?null:routeIcon)
 markAction($('toPort'),routeIcon)
 markAction($('terraceOrder'),'tea')
 $('poseInfo').onclick=S.seat?stand:S.hand?()=>carry(''):ashore
 $('terraceOrder').hidden=S.seat?.id!=='terrace';$('toPort').textContent=service(S).voyage?'Passage options':'Go ashore';$('toPort').hidden=true
}
$('area').textContent='';$('place').querySelector('small').id='district';$('area').id='town';$('district').id='area';$('town').textContent='Wilhelmshaven'
let keys={},joy=[0,0],route=[],goal=null,near=null,mode='',lastDir='front',walk=2,hiddenWalk=false,lastActionPrompt=''
const modal=$('modal'),inside=$('inside')
function stop(){route=[];goal=null;hiddenWalk=false;keys={};joy=[0,0];$('stick').firstChild.style.transform=''}
let leaveInstrument=null
$('hud').insertAdjacentHTML('beforeend','<div id="extra" hidden><button class="frame" id="poseInfo"></button><button id="terraceOrder" class="frame" hidden>Order at table</button><button id="toPort" class="frame">Go ashore</button></div>')
$('terraceOrder').onclick=()=>orderAt('cafe',true);$('toPort').onclick=ashore
$('hud').insertAdjacentHTML('beforeend','<button class="frame" id="companyStatus" hidden></button>')
$('companyStatus').onclick=companionMenu
const personName=id=>people.find(x=>x[0]===id)?.[1]||get(id)?.name||id
function companionChoices(p){
 if(p.id!=='cafe')conversationsPlus.offer(p)
 const person=get(p.id);if(!person||!people.some(([id])=>id===p.id))return
 const r=life.data().relations[p.id],active=companions?.id===p.id
 if(!companionMode(r,p.id,'follow'))return
 const box=add('<div class="grid social"></div>')
 if(!active||S.companion.mode!=='follow')btn(p.id==='dog'?'Ask the dog to follow':'Walk with me',()=>requestCompany(person,'follow'),'',false,box)
 if(p.id!=='dog'&&companionMode(r,p.id,'hand')&&(!active||S.companion.mode!=='hand'))btn('Hold hands',()=>requestCompany(person,'hand'),'',false,box)
 friends.more(person,box)
 if(active)btn('Part ways',()=>{companions.dismiss();close();toast('Parted ways.')},'',false,box)
}
function invitation(p,mode){
 if(p.id==='captain')return mode==='coffee'?'“Certainly, Falkensee. A cup of coffee sounds reasonable.”':mode==='hand'?'“Very well. Just for a little while.”':'“Very well. Lead the way, Falkensee.”'
 if(p.id==='dog')return 'He wags his tail and comes to your side.'
 return mode==='coffee'?'“Certainly. Let us find a table.”':mode==='hand'?'“Of course. Here, take my hand.”':'“Gladly. Where shall we go?”'
}
function requestCompany(p,mode){
 if(!companionMode(life.data().relations[p.id],p.id,mode))return
 const goTogether=()=>{
  if(mode==='hand'){S.hand='';meal=null;faces.bite(null)}
  if(shoreGuest(S,p.id)&&S.ship)return ashore()
  companions.attach(p.id,mode);relation(p.id,mode==='hand'?'handhold':'walk',mode==='hand'?3:2,mode==='hand'?'Held hands during a walk.':'Went for a walk together.')
  close();toast(mode==='hand'?'Walking together · Holding hands':'Walking with '+personName(p.id))
 }
 if(p.id==='dog'){show('Café dachshund','heart','<p></p>');speak(inside.querySelector('p'),invitation(p,mode))}
 else faces.line({...p,room:p.deck?posting(S).toUpperCase():p.room},invitation(p,mode),false,'Happy')
 btn(mode==='hand'?'Hold hands':'Walk together',goTogether).classList.add('hot');btn('Perhaps later',close)
}
function companionMenu(){
 if(!companions?.active)return
 const p=companions.active.p
 if(p.id==='dog'){show('Café dachshund','heart','<p></p>');speak(inside.querySelector('p'),'He wags his tail and comes to your side.')}
 else faces.line({...p,name:personName(p.id)},'“Shall we walk a little further?”',false,'Happy')
 if(p.id!=='dog')conversationsPlus.respond(p,'walk')
 companionChoices(p)
 if(!service(S).voyage&&['captain','hagedorn','officer'].includes(p.id))btn('Invite for coffee',()=>inviteCoffee(p),'Café Möwe')
 if(p.id!=='dog'&&p.id!=='captain')faces.choices(p)
 btn('Keep walking',close)
}
function inviteCoffee(p){
 if(uprising(service(S).d))return interact(get('cafe'))
 if(service(S).voyage)return passage();if(!available(S,p.id))return
 faces.line({...p,room:p.deck?posting(S).toUpperCase():p.room},invitation(p,'coffee'),false,'Happy')
 btn('Go to Café Möwe',()=>{
  companions.attach(p.id,'follow')
  relation(p.id,'walk',2,'Walked to Café Möwe together.')
  go({...get('cafe'),together:p.id})
 }).classList.add('hot')
 btn('Perhaps later',close)
}
function freeHands(){if(S.companion?.mode==='hand'&&companions?.id)companions.attach(companions.id,'follow')}
function walkFromPage(where,id){
 if(!id&&(inVilla||S.inPotsdam||S.onWatch))return
 if(!get(where)||get(where).hidden)return
 if(!id&&cafe.active&&where==='cafe')return close()
 if(cafe.active){
  if(where==='cafe'){close();return cafe.plan(id)}
  if(S.coffee.served&&(S.coffee.sips<2||S.coffee.queue?.length)){
   show('Day plan','book','<p>Your order is still on the table. Finish your drinks or leave the café before setting out.</p>')
   btn('Return to the table',close);return
  }
  cafe.exit()
 }
 if(cabinRoom.active&&where==='berth'){close();return cabinRoom.plan(id)}
 go(get(where))
}
function daily(){
 bulletin(S,life.weather(),{show,add,btn,save,get,walk:walkFromPage,mail:fest.archive})
 menuHere=daily
}
const planner=daybook({state:()=>S,show,add,btn,save,adjust,log,clock,calendar,close,walk:walkFromPage,daily,heading})
const progress=planner.progress
const relation=(...args)=>life?.relationship(...args)
const historyBook=chronicle({state:()=>S,show,add,btn,save,close:backPage,toast})
const cg=specialEvents({history:memories,show,btn,add,has,record,journal,close,outfit:()=>({...worn,subdued:subdued(S)})})
awards=achievementBook({state:()=>S,show,add,btn,close,save,photos:()=>visiblePhotos().length,cg:cg.count})
const pup=visitDog({progress,relationship:relation,state:()=>S,show,btn,add,adjust,save,record,sound,has,qty,give,close,paper})
const faces=conversations({greet:id=>fest.greet(id),show,btn,add,close,state:()=>S,save,interact,adjust,toast,scene:cg.play,relationship:relation})
const episodes=storyScenes({state:()=>S,show,btn,add,save,record,relation,get,faces,close})
const conversationsPlus=social({remember:(title,render)=>{menuHere=render},subjects:p=>friends.subjects(p,true),state:()=>S,setting:()=>({...yearLight[life.seasonKey()],key:life.weatherKey(),time:S.time,room:messRoom.active?'mess':cafe.active?'cafe':cabinRoom.active?'cabin':'',ship:!!S.ship,sea:!!service(S).voyage}),add,btn,show,faces,relation,adjust,save,close,toast})
const fragments=scraps({bubble,state:()=>S,show,btn,add,save,close:backPage,toast,faces})
// All scene renderers share one reaction treatment, including replaced text.
new MutationObserver(records=>{
 for(const rec of records){
  const target=rec.target
  if(target.matches?.('.asideThought'))labelBubble(target)
  for(const node of rec.addedNodes)if(node.nodeType===1){
   if(node.matches('.asideThought'))labelBubble(node)
   node.querySelectorAll('.asideThought').forEach(labelBubble)
  }
 }
}).observe(inside,{childList:true,subtree:true})
function noticeObject(id){
 S.recentObject={day:S.day,id}
 for(const k of ['summer','jutland','mutiny'])recall(S,k,service(S).d,id)
 const more=fragments.visit(id)
 const reflection=!more&&privateThought(S,pressure(S),id)
 const msg=reflection?L(...reflection.split('|')):thought(id,S,life.weatherKey())
 if(!msg&&!more)return
 queueMicrotask(()=>{
  if(msg&&!reflection&&Math.random()<.32)faces.react(['music','cake','pearl','shelf','bakery','coffee'].includes(id)?'Happy':['seat','bunk','bench'].includes(id)?'Tired':'Focused')
  if(more&&!leaveInstrument&&!inVilla){
   if(modal.open&&!menuHere)menuHere=rememberPanel()
   more();return
  }
  if(modal.open&&inside.querySelector('.asideThought'))return
  if(modal.open&&!leaveInstrument){
   const row=add('<div class="asideThought"></div>')
   if(msg){row.classList.add('noTranslate');row.textContent=msg}

   inside.firstElementChild.after(row)
  }
  else if(msg&&!['cake','pearl','choc'].includes(id))bubble(msg)
 })
}
const writeDiary=diary({canRead:archiveHere,desk:()=>atDesk(writeDiary),state:()=>S,show,add,btn,save,toast,close,clock})
const book=sketchbook({show,btn,add,state:()=>S,has,save,toast,close,record,adjust,savable:()=>canSave,
 subjects:()=>cafe.active?cafe.subjects():near?.id=='bridge'?[['drawBridge','the bridge']]:near?.id=='crane'?[['drawCrane','the crane']]:[]})
function diningPlace(){
 if(inVilla)return [1,3,5,6].includes(S.homeVilla.room)?'home'+S.homeVilla.room:''
 return messRoom.active?'mess':cabinRoom.active?'desk':cafe.active?'cafe':''
}
function companyAt(place){
 if(place.startsWith('home'))return S.homeVilla.friends.filter(id=>id!=='officer'||S.homeVilla.guestRoom==null||S.time>=420&&S.time<1260)
 const id=place==='mess'?messRoom.guest:place==='cafe'?S.coffee?.guest:place==='galley'?null:companions.id
 return ['captain','officer','hagedorn'].includes(id)&&available(S,id)?[id]:[]
}
const edible=n=>!!S.homeMeals?.[n]||Object.hasOwn(provisions,n)
function table(place=diningPlace()){
 if(!place)return
 const n=S.tables?.[place]
 if(n)return serve(n,place,false,true)
 show(L('摆上餐桌','Set the table'),'bag')
 const choices=Object.keys(S.bag).filter(n=>edible(n)&&qty(n)>0)
 if(!choices.length)add('<p>'+L('随身包里没有餐食。','No food packed.')+'</p>')
 for(const k of choices)btn(provisionsDesk.dishName(k),()=>serve(k,place),'× '+qty(k)).prepend(provisionsDesk.pic(k)||food(provisions[k][0]))
 btn('Back',close)
}
function serve(n,place=diningPlace(),fresh=false,onTable=false){
 const s=S,m=s.homeMeals?.[n],item=provisions[n],name=provisionsDesk.dishName(n)
 if(!m&&!item)return
 const kind=m?['fish','fish','cake','plate','cup','cake'][m.method]:item[1]
 const stats=m?[5,Math.min(30,8+m.keys.length*4),12]:item[3]
 show(name,'bag')
 if(!inVilla)menuHere=()=>onTable?table(place):qty(n)>0?serve(n,place):bag()
 const plate=add('<div style="text-align:center"></div>'),pic=provisionsDesk.pic(n)||food(item[0])
 pic.style.cssText='width:136px;image-rendering:pixelated';plate.append(pic)
 if(fresh){
  const sweetDish=kind==='cake'||/Cream|Chocolate|Vanilla/.test(n)
  faces.react(s.energy<20?'Tired':sweetDish?'Happy':'Calm')
  add('<p>'+ (s.energy<20?L('我想坐下来慢慢吃。','I’ll sit down for this.'):sweetDish?L('边上这一小块……我先尝尝。','I’ll try that little corner first.'):kind==='cup'?L('先暖暖手。','I’ll warm my hands first.'):L('趁热端过去吧。','Best served warm.'))+'</p>')
 }
 let used=false
 function take(){
  if(used||S!==s||!plate.isConnected||(onTable?s.tables?.[place]!==n:qty(n)<1))return false
  used=true
  if(onTable)delete s.tables[place];else give(n,-1)
  return true
 }
 btn(kind==='cup'?'Drink':'Eat',()=>{if(take()){s.recentMeal={day:s.day,n,kind};save();eat(kind,stats)}})
 if(place&&!onTable)btn(L('摆在桌上','Place on table'),()=>{
  if(s.tables?.[place]||!take())return
  ;(s.tables??={})[place]=n
  if(place==='home3')delete s.homeVilla.display
  save();table(place)
 },'',!!s.tables?.[place])
 if(onTable)btn(L('收回随身包','Pack away'),()=>{if(take()){s.bag[n]=qty(n)+1;save();close()}})
 else btn(L('随身携带','Keep packed'),()=>close(),'× '+qty(n))
 for(const id of companyAt(place))btn(L('分给','Share with ')+people.find(x=>x[0]===id)[1],()=>{
  if(!companyAt(place).includes(id)||!take())return
  observe(s,'sharedDish',name);relation(id,'meal',4,'Shared '+name);adjust(3,0,0,8);close()
 })
 if(place==='galley'&&s.ship)btn(L('分给厨师','Share with the cook'),()=>{if(take()){observe(s,'sharedDish',name);adjust(2,0,0,3);close()}})
 if(fresh)btn(L('继续烹饪','Cook again'),provisionsDesk.stove)
}
const provisionsDesk=pantry({serve,table,travelToGrocer(){
 const p=get('grocer'),q=service(S)
 if(q.voyage||uprising(q.d)||!available(S,p.id))return false
 if(inVilla){delete S.inPotsdam;$('villaBackdrop')?.remove();inVilla=false}
 if(cabinRoom.active)cabinRoom.exit()
 if(messRoom.active)messRoom.exit()
 stand();close()
 if(S.ship)ashore()
 stop();S.x=p.x;S.z=p.z;near=null
 companions.transfer();syncWorld();save();hud()
 return true
},state:()=>S,show,add,btn,close,give,adjust,qty,money,save,log,toast})
function recipe(id){btn(L('购买食谱','Buy recipes'),()=>provisionsDesk.cards(id),'0.08 M')}
function stores(){btn(L('军官厨房','Officers’ galley'),provisionsDesk.kitchen)}
const cafe=coffeeHouse({recipe,chat:p=>conversationsPlus.topics(p),reading:readChoices,sweet:b=>sweet(S,b,faces),coffee:()=>observe(S,'coffee'),topics:p=>conversationsPlus.offer(p),night:id=>nights.visit(id),thought:noticeObject,appearance:()=>interfacePrefs(close),achievements:awards.open,progress,planner,state:()=>S,get,faces,book,btn,add,show,close,save,adjust,record,clock,money,sound,stop,time,piano,scene:cg.play,gallery:cg.gallery,relationship:relation,moment:()=>life.moment(),darkness,companion:()=>companions?.id,known:id=>companionMode(life?.data().relations[id],id,'follow'),personName})
const street=highStreet({recipe,weather:()=>life.weatherKey(),state:()=>S,show,add,btn,close,clock,save,give,qty,adjust,record,finish,money,progress,relation,get,toast,eat,go,personName,darkness,book,faces,known:id=>companionMode(life.data().relations[id],id,'follow')})
const cabinRoom=cabin({reading:readChoices,mail:()=>fest.desk(),arrival:()=>fest.arrival(),thought:noticeObject,toy:()=>fest.toy(),writeDiary,appearance:()=>interfacePrefs(close),story:episodes.offer,shipName:()=>posting(S),atSea:()=>!!service(S).voyage,poster:street.poster,decorate:street.decorate,progress,planner,state:()=>S,idle:faces.idle,time,gallery:cg.gallery,show,btn,add,clock,calendar,close,record,adjust,save,photos,
 outfit:()=>outfitFor(S),book:back=>{book.open();btn('Back to the cabin',back)},
 wardrobe:openWardrobe,scene:cg.play,moment:()=>life.moment(),darkness})
const messRoom=wardroom({dishArt:n=>provisionsDesk.pic(n)||food(provisions[n][0]),table:()=>table('mess'),galley:provisionsDesk.kitchen,calm:faces.calm,chat:id=>{
 const p={...get(id),room:posting(S)+' · '+L('军官餐厅','Wardroom')}
 const [de,zh,en]={
  officer:['Noch etwas Milch?','再添一点牛奶？','A little more milk?'],
  captain:['Lassen Sie das Wachbuch zu. Wir essen.','先把值更簿合上。吃饭。','Close the watch book. We’re eating.'],
  hagedorn:['Sehen Sie nach, ob ich noch Sahne am Schnurrbart habe.','替我看看，胡子上还有奶油吗？','Have I got cream on my moustache?']
 }[id]
 faces.line(p,'„'+de+'“',false,'Happy');add('<small class="noTranslate">'+L(zh,en)+'</small>')
 conversationsPlus.offer(p);btn('Back to the wardroom',close)
},birthday:()=>fest.party(),thought:id=>{nights.visit(id);noticeObject(id)},state:()=>S,show,btn,add,close,adjust,record,clock,calendar,save,appearance:()=>interfacePrefs(close),shipName:()=>posting(S),atSea:()=>!!service(S).voyage,darkness,idle:faces.idle,outfit:()=>outfitFor(S),story:episodes.offer,menu:()=>orderAt('mess'),book:()=>book.open(),time,expression:()=>faces.edit(),bag,name:personName,known:id=>!!life?.data().relations[id]?.familiar,relation,talk:id=>interact(get(id)),give,qty,toast})
const nights=bedtime({
 state:()=>S,btn,show,close,toast,save,faces,add,hud,bed:()=>{
 if(cafe.active)cafe.exit()
 if(messRoom.active)messRoom.exit()
 if(!service(S).hull){
  show(L('岸上的住处','Shore lodgings'),'book','<p>'+L('把窗帘拉好。','Draw the curtains.')+'</p>')
  btn('Sleep until morning',()=>{grant(S,'rest');const mins=toSix(S);advance(mins);S.time=360;S.energy=100;wake(S,mins);save();close()},'06:00');return
 }
 if(!S.ship)board('bedtime')
 if(!cabinRoom.active)cabinRoom.open();else close()
 cabinRoom.plan('bunk')
}})
const fest=occasions({backPage,inMess:()=>messRoom.active,show,add,btn,state:()=>S,faces,save,close,toast,celebrate:()=>messRoom.celebrate()})
life=harborLife({state:()=>S,save:()=>{save();hud()},show,btn,add,close,journal,clock,money,adjust,toast,scene:cg.play,go,get,log,invitations:()=>friends.invitations()})
$('weatherToggle').onclick=()=>time('weather');$('cashToggle').onclick=life.economy;$('momentButton').onclick=life.moment
function openWardrobe(back=close){
 wardrobe({show,add,btn,adjust,state:()=>S,back,portrait:full,
  save:()=>{worn=outfitFor(S);S.capPrefsVersion=1;save();faces.animate()},
  render:outfit=>dress(expression(S)||{name:'Calm'},'still','',outfit)})
}
function captainEncounter(){
 if(!service(S).captain)return;const captain=get('captain');if(captain.deck!==!!S.ship||distance(captain)>2.5)return go(captain)
 captainTalk({faces,btn,add,show,record,state:()=>S,has,close,observe:bridgeCharts,calendar,relationship:relation,company:companionChoices,invite:inviteCoffee},get('captain'))
}
function bridgeCharts(){
 chartRoom({show,btn,add,adjust,record,close,clock,captain:service(S).captain?captainEncounter:null})
}
function cleanup(nextTitle=''){leaveScapa();G.anchorage(S.anchorage?.dates?.[service(S).d]);if(!nextTitle||!street.dining||['Musikalien','Music shop'].includes(nextTitle))street.stopHotelMusic();else street.duck(nextTitle!=='Hotel zur Jade');cafe.duck(!!nextTitle&&cafe.active);clearInterval(portraitLoop);pup.dispose();leaveInstrument?.();leaveInstrument=null;faces.reset()}
let inVilla=false,trail=[],menuHere=null
function rememberPanel(){
 const last=mode,css=modal.className,children=Array.from(inside.childNodes)
 return ()=>{cleanup(last);mode=last;modal.className=css;inside.replaceChildren(...children);menuHere=null;faces.animate()}
}
function backPage(){
 const target=trail.pop()
 if(target){menuHere=null;target.render();modal.scrollTop=target.scroll;return}
 close()
}
function close(){
 if(inVilla){if(inside.querySelector('.villaRoom'))return journey(true);return home()}
 trail=[];menuHere=null;faces.reset(true);cleanup();expose(S);faces.animate();modal.close();mode='';stop();save();hud()}
function show(title,tag='book',body='',wide=false){
 if(modal.open&&(mode!==title||tag==='talk'&&body.includes('class="chat"'))&&menuHere){
  trail.push({title:mode,render:menuHere,scroll:modal.scrollTop})
 }
 const prior=trail.findIndex(e=>e.title===title)
 const returning=prior>=0&&!(tag==='talk'&&body.includes('class="chat"'))
 const scroll=returning?trail[prior].scroll:0
 if(returning)trail.splice(prior)
 menuHere=({'Photo album':()=>photos(),Sketchbook:()=>book.open(),'CG Gallery':cg.gallery,Achievements:awards.open,Logbook:entries,Konstantin:stats,Satchel:bag,Settings:settings,'Day plan':planner.open,'Historical notes':historyNotes,'Officer’s uniform':uniform,'Personal dossier':dossier,'Harbour map':map,'Deck plan':map,'Service & memories':memories,Acquaintances:life.relations,'Writing desk':()=>cabinRoom.desk(),[L('零散的记忆','Recollections')]:fragments.index,[L('信件与心愿','Letters & wishes')]:fest.archive})[title]||null
 cleanup(title);stop();cafe.cancel();mode=title;modal.className='frame '+pageClass(title)+(wide?' wide':'')
 inside.innerHTML='<header><h2>'+title+'</h2><button class="close" aria-label="Close">×</button></header>'+body
 if(S.ship)modal.classList.add('shipType');else if(cafe.active)modal.classList.add('cafeType')
 inside.querySelector('header').prepend(tag==='rose'?destination('arcade'):icon(tag));inside.querySelector('.close').onclick=backPage
 if(!modal.open)modal.showModal();modal.scrollTop=0
 if(scroll)queueMicrotask(()=>{if(mode===title)modal.scrollTop=scroll})
}
function stampItem(el,item){
 const pic=street.itemArt(item);pic.className='inventoryArt';el.prepend(pic)
}
function btn(label,fn,hint='',disabled=false,parent=inside){
 let el=document.createElement('button');el.type='button';el.className='choice';el.innerHTML=label+(hint?'<span>'+hint+'</span>':'');el.disabled=disabled
 if(label.startsWith('“')||/^\d+ lamps$/.test(label))speak(el,label)
 el.onclick=()=>{if(label.length>1)sound(465,.075,.04);if(fn===close&&trail.length)return backPage()
  // Preserve unregistered submenus without replaying their entry actions.
  const snapshot=modal.open&&!menuHere&&inside.contains(el)&&!leaveInstrument&&!inVilla&&!S.historyPause&&!inside.querySelector('.chat,.memoryPlate,.kielVoice')&&inside.querySelectorAll('.choice').length>1&&rememberPanel()
  if(snapshot)menuHere=snapshot
  try{fn()}finally{if(snapshot&&menuHere===snapshot)menuHere=null}};parent.append(el)
 const emblem=label==='Sit down'&&points.some(p=>p.name===mode&&seats[p.id]&&p.id!=='terrace')?'bench':symbolFor(label)
 if(parent.matches?.('#coffee .tray'))return el
 if(emblem&&mode!=='Writing desk'&&mode!=='Hotel zur Jade')markAction(el,emblem)
 else decorate(el,label,mode)
 const item=shopIcons.get(label)
 if(item)stampItem(el,item)
 return el
}
function add(html){inside.insertAdjacentHTML('beforeend',html);return inside.lastElementChild}
function say(p,txt){faces.say(p,txt)}
function finish(txt,m=0,e=0,c=0,t=5){adjust(m,e,c,t);close();if(m>=5)faces.react("Happy");else if(e<0)faces.react("Focused");toast(txt);sound(792,.23,.045,'sine',.08)}
function sell(name,c,fn,info=''){return btn(name,()=>{if(S.cash>=c){adjust(0,0,-c);fn()}},(info?info+' · ':'')+money(c)+' M',S.cash<c)}
function buy(item,c){
 if(!qty(item))sell('Buy '+item.toLowerCase(),c,()=>{give(item);finish(item+' added to your satchel.',2)})
}
const tasks=[
 ['coffee','A window table',()=>['officer','Invite the First Wireless Officer to Café Möwe and share a drink.']],
 ['signal','A short signal',()=>has('heard')?['sailor','Pass the decoded word to the duty sailor.']:['officer','Talk to the First Wireless Officer on the quay.']],
 ['egidy','On the bridge',()=>['captain','Look for Kapitän zur See Moritz von Egidy on his rounds.']],
 ['fed','Small paws at the café',()=>['dog','Offer your hand to the dachshund outside Café Möwe.']],
 ['sent','Dear Bremen',()=>qty('Postcard')&&qty('Postage stamp')?['post','Write a few lines and post the card.']:!qty('Postcard')?['stamp','Get a harbour postcard at the stall.']:['news','Pick up a stamp from the newsstand.']],
 ['tune','A tune for the crossing',()=>has('score')?['music','Play the phrase on the shop piano.']:['books','Find the loose sheet at the bookshop.']],
 ['prints','Two views of the Jade',()=>!has('westPhoto')?['glass','Take a photograph on the west pier.']:!has('eastPhoto')?['look','Take a photograph on the east pier.']:['news','Show both views to the newsagent.']],
 ['sketch','Steel and sunlight',()=>!has('drawBridge')?['bridge','Sketch the bridge from its deck.']:!has('drawCrane')?['crane','Sketch the crane beside the shipyard.']:['officer','Show your sketches to the officer.']]
]
function dossier(){profile({state:()=>S,show,add,btn,save,close,back:trail.length?backPage:stats,portrait:()=>bustPortrait(expression(S)?.name||'Calm',expression(S)?.v,'still','hero',worn),changeDate:date=>{if(!jumpDate(S,date))return false;save();return true}})}
function changeCalendar(date,minute,monthly=false){
 if(!jumpWorldDate({day:S.day},date))return false
 const from=service(S).d,oldTime=S.time,target=landing(S,date,monthly)
 if(!target)return false
 close()
 if(target!==from){
  if(target>from)closeDay(S,life.weatherKey())
  archiveDay(S)
  S.time=target.endsWith('-01-21')&&!S.birthdays?.[target.slice(0,4)]?540:target==='1917-05-01'?1090:target===date?(minute??S.time):840
  const prior=service(S),oldDay=S.day
  delete S.previousNight
  jumpWorldDate(S,target)
  switchSleep(S,prior,service(S),oldDay)
  skipRest(S,from,target,oldTime,S.time)
  for(const k of ['summer','jutland','mutiny'])recall(S,k,target)
  syncWorld();roam.reset(S.time)
 }
 save();hud()
 return target===date&&!modal.open
}
function scapaStop(station){
 scapa({station,cook:galley,s:S,show,btn,add,close,adjust,save,clock,weather:life.weatherKey,log,sound,visit:id=>nights.visit(id),walk:id=>go(get(id))})
}
function scapaLink(){
 if(interned(S))btn(L('斯卡帕湾 · 舰上活动','Scapa Flow · Life aboard'),()=>scapaStop(),L('国王号','SMS König')).classList.add('hot')
}
function archiveHere(){return inVilla||cabinRoom.active||!service(S).hull}
function atDesk(read){
 if(archiveHere())return read()
 show(L('舱里的书桌','The writing desk'),'book','<p>'+L('旧记录都收在舱室的书桌里。回去翻翻？','I left the older pages in my desk. Go back to the cabin?')+'</p>')
 btn(L('回舱室','Return to the cabin'),()=>go({...get('berth'),archive:read})).classList.add('hot')
 btn('Back to journal',()=>journal(2))
}
function journal(page=0){
 if(!Number.isInteger(page))page=0
 show('Journal','book');menuHere=()=>journal(page)
 const nav=add('<nav class="logTabs noTranslate"></nav>')
 ;[L('今天','Today'),L('往来','People'),L('手记','Papers'),L('收藏','Album')].forEach((label,i)=>btn(tabIcon(i)+label,()=>journal(i),'',false,nav).setAttribute('aria-pressed',i===page))
 const section=title=>{add('<h3 class="logHeading">'+title+'</h3>');return add('<div class="grid dayTabs"></div>')}
 const link=(box,label,fn,hint='')=>btn(label,fn,hint,false,box)
 if(page===0){
  const today=section(calendar(S,true)+'　·　'+clock())
  link(today,L('私人日记','Private diary'),writeDiary,'✎')
  link(today,'Day plan',planner.open,planner.count()+'/4')

  link(today,heading(S),daily)
  link(today,'Pocket ledger',life.economy,money(S.cash)+' M')
  scapaLink()
  section(L('今日记录','Today’s log'))
  const recent=S.notes.filter(n=>n[2]===service(S).d)
  for(const n of recent.slice(0,5))logRow(n)
  if(!recent.length)add('<p class="note">'+L('这一页还是空的。','A clean page.')+'</p>')
  btn(L('翻看往日记录','Past log entries'),()=>atDesk(entries))
  add('<p class="note">'+L('今日步行 ','Walked today ')+Math.floor(S.walked?.[S.day]||0)+' m　·　'+L('累计 ','Total ')+Math.floor(S.dist)+' m</p>')
 }else if(page===1){
  const company=section(L('身边的人','Company'))
  link(company,'Acquaintances',life.relations)
  if(!service(S).voyage)link(company,'Shore invitations',friends.invitations)
  link(company,'Harbour moments',life.moment,life.pending()?'New moment':'')
  link(company,'Character dossier',dossier)
  section(L('港口见闻','Harbour stories')+'　'+tasks.filter(t=>has(t[0])).length+'/'+tasks.length)
  for(let [key,name,next] of tasks){
   if(has(key)){add('<div class="row">✓ &nbsp;'+name+'</div>');continue}
   let [id,desc]=next();if(!available(S,id)||service(S).voyage&&!get(id)?.deck||['signal','sketch'].includes(key)&&!service(S).officer)continue
   btn('<div><b>'+name+'</b><small>'+desc+'</small></div>',()=>go(get(id)),'Walk')
  }
 }else if(page===2){
  const notes=section(L('随身手记','Field notes'))
  link(notes,L('零散的记忆','Recollections'),fragments.index)
  link(notes,'Service & memories',memories,S.historyQueue?.length?L('未读','Unread'):'')
  link(notes,L('舰艇档案','Ship records'),()=>{
   show(L('舰艇档案','Ship records'),'anchor')
   register(add,service(S).d,document.documentElement.lang==='zh-CN')
   btn(L('返回手记','Back to notes'),()=>journal(2))
  })
  const desk=section(service(S).hull?L('舱室 · 书桌','Cabin · Desk'):L('随行文件夹','Travelling file'))
  link(desk,L('日记本','Diary'),()=>atDesk(writeDiary))
  link(desk,L('信件与心愿','Letters & wishes'),()=>atDesk(fest.archive))
  link(desk,L('航海日志','Logbook'),()=>atDesk(entries))
 }else{
  const albumBox=section(L('收藏','Collection'))
  link(albumBox,'Sketchbook',()=>book.open(),'N')
  link(albumBox,'Photo album',photos,String(visiblePhotos().length))
  link(albumBox,'CG Gallery',cg.gallery,cg.count()+'/'+cg.total)
  link(albumBox,'Achievements',awards.open,awards.count()+'/'+awards.total)
 }
}
function logRow(n){
 const r=add('<div class="row logLine"><b></b><span></span></div>')
 r.firstChild.textContent=n[0];r.lastChild.textContent=n[1]
}
function entries(){
 show('Logbook','book');let date
 for(const n of S.notes){if(n[2]>service(S).d)continue;
  if(date!==(n[2]||'-')){date=n[2]||'-';add('<h3 class="logHeading">'+(n[2]||L('旧页','Earlier pages'))+'</h3>')}
  logRow(n)
 }
 if(!S.notes.length)add('<p>A new page. The afternoon is yours.</p>')
 btn('Back to journal',()=>journal(2))
}
function full(selected){portraitLoop=plate({full,selected,state:()=>S,show,btn,add,change:carry,stats,uniform,qty})}
// Confirmed at 14 and 18. Interpolate between them and extend the trend one year.
function profileHeight({age}){
 if(age===14)return '161 cm'
 if(age===18)return '165 cm'
 if(age===44)return '171 cm'
 if(age<14||age>19)return '—'
 return L('约 ','≈ ')+(161+age-14)+' cm'
}
function stats(){
 show('Konstantin','anchor','<div class="dialogue"><div><b>Konstantin Leopold von Falkensee</b><p>'+rankAt(S)+'<br>'+posting(S)+(service(S).hull?' · '+service(S).role:'')+'</p><small>Potsdam · 21 January 1900<br>Age '+service(S).age+' · '+profileHeight(service(S))+'</small></div></div>')
 let f=document.createElement('canvas');f.id='statFace';inside.querySelector('.dialogue').prepend(f);faces.animate()
 btn(L('个人状态','Personal condition'),condition,moodLabel(S)).classList.add('conditionLink')
 btn(L('表情调整','Expressions'),()=>faces.edit(),'X').classList.add('hot')
 btn('Full-length portrait',full,'L')
 btn('Character dossier',dossier,'KLvF')
 const quick=add('<div class="grid dayTabs"></div>')
 btn('Inspect uniform',uniform,'',false,quick)
 btn('Open satchel',bag,'B',false,quick)
}
function condition(){
 show(L('个人状态','Personal condition'),'bowTie')
 modal.classList.add('personalPage')
 inside.querySelector('header h2').insertAdjacentHTML('afterend','<small lang="de">PERSÖNLICHER ZUSTAND</small>')
 const {lines}=personal(S,life.weatherKey())
 const ideas=listen(S,life.weatherKey(),life.seasonKey())
 if(ideas.length)lines[6][1]=ideas[0]
 const sheet=add('<section class="conditionSheet"></section>')
 const date=document.createElement('time')
 date.textContent=service(S).d+'　·　'+clock();sheet.append(date)
 for(const [name,tag,indices] of [[L('心情与思绪','Mood and thoughts'),'heart',[0,1,5]],[L('身体与休息','Health and rest'),'moon',[2,3,4]],[L('此刻的心愿','At the moment'),'anchor',[6]]]){
  const panel=document.createElement('section'),head=document.createElement('h3'),dl=document.createElement('dl')
  const mark=document.createElement('i'),glyph=icon(tag),ink=glyph.getContext('2d')
  ink.globalCompositeOperation='source-in';ink.fillStyle='#d5bf99';ink.fillRect(0,0,glyph.width,glyph.height)
  mark.append(glyph)
  const german=document.createElement('small')
  german.lang='de';german.textContent={heart:'GEMÜT',moon:'KÖRPER & RUHE',anchor:'WUNSCH'}[tag]
  head.append(mark,name,german);panel.append(head,dl);sheet.append(panel)
  for(const i of indices){
   const [key,value]=lines[i],dt=document.createElement('dt'),dd=document.createElement('dd')
   dt.textContent=key;dd.textContent=value;dl.append(dt,dd)
  }
 }
 const gauge=(name,value)=>{
  const n=Math.max(0,Math.min(100,value))
  return '<span class="reading">'+name+'<b>'+n+' / 100</b><span class="scale"><i style="width:'+n+'%"></i></span></span>'
 }
 const status=add('<details class="statusGuide"><summary>'+gauge(L('心情','Mood'),Math.floor(S.mood))+gauge(L('精力','Energy'),Math.round(S.energy))+'</summary></details>')
 if(S.lastNight)status.innerHTML+='<p class="note">'+L('醒来时的心情　','Waking mood　')+S.lastNight.woke+'</p>'
 status.innerHTML+='<p class="note">'+L('心情有 80 以上，快走会省点力气。精力低于 10 时只能慢走。坐一坐，或者原地歇一会儿就能恢复精力。','At 80 mood or above, brisk walks cost less energy. Below 10 energy, you can only walk. Sit or stand still to recover.')+'</p><p class="note">'+L('深夜赶路、顶着风雨走、累了还跑，都会影响心情。低于 35 时暂时不能改表情、逗人或装哭。可以听听音乐，画张速写，吃点甜的。','Late walks, bad weather and running while tired lower his mood. Below 35, teasing, pretend tears and expression changes are unavailable. Try music, sketching or sweets.')+'</p><small>'+L('走了 ','Walked ')+Math.floor(S.dist)+' m　·　'+L('去过的地方 ','Places visited ')+S.visits.length+'/'+points.length+'</small>'

}
function uniform(){
 show('Officer’s uniform','anchor','<div class="uniform"></div><h3>Summer peaked cap</h3><small>White cover, black band and peak. Gold oak leaves surround the red, white and black cockade. The Imperial crown sits above it.</small><h3>Naval frock coat</h3><small>Five pairs of gilt buttons close the dark double-breasted coat. Three buttons flank each side of the rear vent. A single narrow stripe and crown mark the cuff of a Leutnant zur See.</small><p class="note">Pixel interpretation. The black and white bow belongs to Konstantin.</p>',true)
 let h=document.createElement('canvas');h.id='hat';h.width=25;h.height=24;h.getContext('2d').drawImage(actor(),21,3,25,24,0,0,25,24)
 const row=inside.querySelector('.uniform')
 for(let [img,label] of [[actor(),'Front'],[actor('hero','side'),'Profile'],[actor('hero','back'),'Back'],[h,'Cap badge']]){
  let view=document.createElement('figure'),name=document.createElement('figcaption')
  name.textContent=label;view.append(img,name);row.append(view)
 }
 add('<h3>Officer’s belt &amp; sabre</h3><small>The silver brocade reads as white in sunlight. Grey and red threads run through it. The gilt buckle bears a crowned anchor. The sheathed sabre hangs at the left hip.</small><p class="note">Dress study · Hermann Historica A109m, lot 7472 · Philipp Militaria 1646913247 · Australian War Memorial REL/07064. Ceremonial equipment is shown in the full-length portrait.</p>')
 btn('Full-length portrait',full,'L');btn('Visit the wardrobe',()=>cabinRoom.active?openWardrobe():S.ship?cabinRoom.open():go(get('berth')));btn('Character stats',stats)
}
function carry(item){
 if(S.orca==='hold'&&item!=='orca')S.orca='bag'
 if(item==='orca'){S.orca='hold';grant(S,'orca')}
 if(item)noticeObject(item)
 if(item)freeHands();meal=null;faces.bite(null);S.hand=item;lastDir='front';close()
 toast(item?'In hand · '+names[item]:'Hands free')
}
function eat(item,stats=foods[item]){
 if(item==='cup')grant(S,'coffee')
 S.recentMeal={day:S.day,kind:item}
 recover(S,15,service(S).d);observe(S,'ate',item)
 noticeObject(item)
 freeHands();const [m,e,t]=stats
 meal={item,since:performance.now()};lastDir='front'
 if(S.hand==item)S.hand=''
 if(['cake','pearl','choc'].includes(item))sweet(S,false,faces)
 if(item==='pearl'){pearlBite(S);faces.react('Happy')}
 adjust(m,e,0,t);if(mode==='Satchel'){save();hud();bag()}else if(trail.at(-1)?.title==='Satchel')backPage();else close();sound(288,.12,.023,'triangle')
 toast((item=='cup'?'A warm drink':names[item])+' · Energy +'+e)
}
function stand(){
 if(!S.seat)return
 let {x,z,yaw,pitch,zoom,guest}=S.seat
 Object.assign(S,{x,z,yaw,pitch,zoom});delete S.seat;lastDir='front'
 if(guest&&companions.id===guest)companions.transfer()
 hud();save()
}
function seatPosition(id){const [x,z]=seats[id];return {x,z:z+(id==='terrace'?.425:.101)}}
function seatedDirection(){let x=Math.sin(S.yaw),z=Math.cos(S.yaw);return Math.abs(x)>.73?(x>0?'left':'right'):z<0?'back':'front'}
function sit(id){
 if(!S.seat)grant(S,'sit')
 if(!S.seat)S.seat={id,x:S.x,z:S.z,yaw:S.yaw,pitch:S.pitch,zoom:S.zoom}
 S.seat.id=id;S.seat.layout=4
 S.seat.guest=id!=='terrace'&&companions.id&&companions.id!=='dog'?companions.id:null
 if(S.seat.guest)relation(S.seat.guest,'benchTogether',2,L('一起坐在长椅上，听了一会儿风。','Sat together, listening to the wind.'))
 Object.assign(S,seatPosition(id),{yaw:id==='terrace'?-1.32:-.38,pitch:id==='terrace'?.30:.36,zoom:id==='terrace'?1.78:1.72})
 lastDir='front';close()
}
function terraceMenu(){
 show('Café Möwe · Terrace','sun','<p>There is a small table beside the café door. Order coffee or a pastry and take your time with the harbour view.</p>')
 btn('Sit at the outdoor table',()=>sit('terrace')).classList.add('hot');btn('Order at the outdoor table',()=>{sit('terrace');orderAt('cafe',true)},'Menu');btn('Go inside',()=>{stand();cafe.enter()});btn('Speak to the proprietor',()=>cafe.owner(terraceMenu));btn('Leave',close)
}
function readChoices(parent,seat,after){
 for(const n of Object.keys(S.bag).filter(street.volume)){
  btn(L('阅读 · ','Read · ')+n,()=>{grant(S,'read');recover(S,30,service(S).d);seat?.();street.spend(n);if(after)after();else close()},'18 min',false,parent||inside).prepend(street.itemArt(n))
 }
}
function benchMenu(p){
 show(p.name,'sun','<p>'+ (S.seat?'The bench is warm under his hands.':'There is room by the armrest.')+'</p>')
 if(!S.seat)btn(companions.id&&companions.id!=='dog'?L('一起坐下','Sit together'):'Sit down',()=>sit(p.id)).classList.add('hot')
 else btn('Stand up',()=>{stand();close()})
 const guests=people.filter(([id])=>id!==companions.id&&['captain','officer','hagedorn'].includes(id)&&get(id)&&!get(id).hidden&&available(S,id)&&life.data().relations[id]?.familiar>0&&(!S.ship||['captain','hagedorn','officer','sailor'].includes(id)&&!shoreGuest(S,id)))
 readChoices(inside,()=>{if(!S.seat)sit(p.id)})
 if(guests.length)btn(L('叫个熟人来坐坐','Invite someone to sit'),()=>{
  show(L('长椅旁','Beside the bench'),'heart','<p>'+L('身旁还空着一个位置。','There is one seat left.')+'</p>')
  for(const [id,name] of guests)btn(name,()=>{
   if(S.seat)stand()
   if(companions.attach(id,'follow',true))sit(p.id)
  })
  btn(L('返回','Back'),()=>benchMenu(p))
 })
 btn('Rest for twenty minutes',()=>{progress('benchRest');sit(p.id);adjust(6,35,0,20);toast('Rested · Energy +35')},'20 min')
 btn('Take out the sketchbook',()=>{sit(p.id);carry('book')})
 if(qty('Milk chocolate'))btn('Eat milk chocolate',()=>{sit(p.id);give('Milk chocolate',-1);eat('choc')})
 btn('Watch the harbour until sunset',()=>{sit(p.id);adjust(10,50,0,(1270-S.time+1440)%1440)},'21:10')
 if(darkness()>.2)btn('Return to daylight',daylight,'14:00')
 btn('Close menu',close)
}
function board(reason){
 if(!service(S).hull)return noShip()
 stand();close()
 if(!S.ship){
  if(shoreGuest(S,companions.id))companions.dismiss()
  S.shore={x:S.x,z:S.z,yaw:S.yaw,pitch:S.pitch,zoom:S.zoom}
  S.ship=true;S.x=5.9;S.z=-56.8;S.pitch=.73;S.yaw=-.38;S.zoom=.96
  near=null;lastDir='front';companions?.transfer();record('ship'+service(S).hull,'Came aboard '+posting(S)+'.');adjust(2,0,0,reason==='bedtime'?0:5)
  toast(posting(S)+' · M for deck plan')
 }
}
function ashore(){
 if(messRoom.active)messRoom.exit()
 if(service(S).voyage)return passage()
 stand();close()
 if(S.ship){Object.assign(S,S.shore||{x:0,z:0});delete S.ship;delete S.shore;near=null;lastDir='front';companions?.transfer()
 adjust(0,0,0,5);toast('Back in '+service(S).port)}
}
function orderAt(id,terrace=false){counterMenu(id,{show,add,btn,close,state:()=>S,money,give,adjust,eat:id==='mess'&&messRoom.active?messRoom.consume:eat,toast,save,terrace});recipe(id);if(id==='mess')stores()}
function inspectLaundry(back=close){
 show('Personal effects','bag','<p>A pair of pale blue-and-white striped briefs, with a small laundry label: K. L. v. Falkensee.</p>')
 const pic=laundryArt();pic.className='laundry-pic';pic.setAttribute('aria-label','Pale blue and white striped briefs');inside.append(pic)
 btn('Put away',back)
}
function collectLaundry(){
 if(S.ship||has(laundryKey)||distance(laundrySpot)>1.18)return false
 S.done.push(laundryKey);give(laundryItem);G.showLaundry(false);save();stop();sound(523)
 inspectLaundry()
 return true
}
function galley(){
 show(L('军官厨房','Officers’ galley'),'bag')
 for(const fish of S.catchBox||[]){
  const name=[L('青鳕','Pollack'),L('鲭鱼','Mackerel'),L('鳕鱼','Cod'),L('鲽鱼','Plaice')][fish.n]
  btn(name,()=>{
   show(name,'bag')
   for(const [r,recipe] of [L('黄油煎','Pan fry in butter'),L('炭烤','Grill'),L('煮鱼汤','Fish soup'),L('清蒸','Steam')].entries())btn(recipe,()=>{
    show(recipe+' · '+name,'bag')
    add('<div></div>').append(food(['sole','troutToast','broth','pike'][r]))
    const serve=side=>{
     const i=S.catchBox.indexOf(fish)
     if(i<0||side&&!qty(side))return
     S.catchBox.splice(i,1)
     if(side){give(side,-1);if(side==='Pearl Cake')pearlBite(S)}
     log(recipe+' · '+name+(side?' + '+side:''));eat('fish',[9+(side?provisions[side][3][0]:0),30+(side?provisions[side][3][1]:0),22]);toast(recipe+' · '+name)
    }
    btn(L('趁热吃','Eat while hot'),()=>serve())
    add('<h3>'+L('从包里挑一份搭配','Choose a side or drink')+'</h3>')
    for(const item of Object.keys(provisions))if(qty(item))btn(item,()=>serve(item)).prepend(food(provisions[item][0]))
   }).prepend(food(['sole','troutToast','broth','pike'][r]))
  },fish.size+' cm').prepend(catchArt(fish.n))
 }
}
function bag(){
 show('Satchel','bag','<small>Personal effects · '+money(S.cash)+' marks</small>')
 if(S.catchBox?.length)btn(L('鲜鱼 · 军官厨房','Catch · Officers’ galley'),galley,'× '+S.catchBox.length)
 if(diningPlace())btn(L('餐桌','Table'),()=>table())
 const group=item=>ingredientName(item)?4:S.homeMeals?.[item]||Object.hasOwn(provisions,item)?0:street.volume(item)||item.startsWith('Print · ')?1:Object.values(names).includes(item)?2:3
 let last=-1
 for(let [item,n] of Object.entries(S.bag).sort(([a],[b])=>group(a)-group(b))){
  if(last!==group(item)){last=group(item);add('<h3>'+[L('点心与餐食','Provisions'),L('书与画','Books & prints'),L('随身物件','Personal effects'),L('礼物与杂物','Gifts & sundries'),L('厨房食材','Ingredients')][last]+'</h3>')}
  if(ingredientName(item)||S.homeMeals?.[item]){
   const m=S.homeMeals?.[item]
   const row=m?btn(provisionsDesk.dishName(item),()=>serve(item),'× '+n):btn(ingredientName(item),()=>provisionsDesk.inspect(item,bag),'× '+n)
   const pic=provisionsDesk.pic(item);pic.className='inventoryArt';row.prepend(pic);continue
  }
  const mark=row=>stampItem(row,item)
  const special=navalStock.find(q=>q[0]===item)
  if(special){const name=L(special[1],item);mark(btn(name,()=>{show(name,'bag');const pic=street.itemArt(item);pic.style.cssText='width:180px;image-rendering:pixelated';add('<div></div>').append(pic);add('<p>'+L(special[3],special[4])+'</p>');btn('Back',bag)},'× '+n));continue}
  if(item===orcaName){mark(btn(item,fest.toy));continue}
  if(street.volume(item)){mark(btn(item,()=>street.read(item),'Read'));continue}
  if(item.startsWith('Print · ')){mark(btn(item,street.decorate,'Hang'));continue}
  if(item===laundryItem){const row=btn(item,()=>inspectLaundry(bag),'Inspect');const pic=laundryArt();pic.style.cssText='width:36px;height:auto;image-rendering:pixelated';row.prepend(pic);continue}
  if(Object.hasOwn(provisions,item)){
   const [id,kind,,stats]=provisions[item]
   const row=btn(item+(n>1?' × '+n:''),()=>diningPlace()?serve(item):qty(item)>0&&(give(item,-1),eat(kind,stats)),kind==='cup'?'Drink':'Eat')
   row.classList.add('satchelFood');row.prepend(food(id))
   continue
  }
  let f={'Pocket camera':photo,'Sketchbook':()=>book.open(),'Dog biscuit':()=>go(get('dog')),'Postage stamp':()=>go(get(qty('Postcard')?'post':'stamp')),'Postcard':()=>go(get(qty('Postage stamp')?'post':'news')),'Sheet music':()=>go(get('music'))}[item]
  if(f)mark(btn(item+(n>1?' × '+n:''),f,item=='Pocket camera'?'Use':item=='Sketchbook'?'Open':'Walk'))
  else {const row=add('<div class="row"></div>');row.textContent=item+(n>1?' × '+n:'');mark(row)}
 }
 if(Object.values(S.seedlings||{}).some(n=>n>0)){
  add('<h3>'+L('花苗 · 带回波茨坦','Seedlings for Potsdam')+'</h3>')
  flowers.forEach((name,i)=>{if(S.seedlings[i]>0){
   const row=add('<div class="row"></div>')
   row.textContent=L(...name.split('|'))+' × '+S.seedlings[i];row.prepend(sprout(i))
  }})
 }
 add('<h3>Carry in hand</h3>')
 let row=add('<div class="grid"></div>')
 for(let [id,label] of Object.entries(names))if(qty(label)||id=='cup')stampItem(btn(label,()=>carry(id),'',false,row),label)
 if(S.hand)stampItem(btn('Put away '+names[S.hand],()=>carry('')),names[S.hand])
 btn('View photographs',photos,String(visiblePhotos().length))
}
function photo(){
 let a=document.createElement('canvas');a.width=520;a.height=Math.round(clamp(520*innerHeight/innerWidth,180,900))
 let g=a.getContext('2d');g.imageSmoothingEnabled=false;g.filter=grade(S);g.drawImage($('world'),0,0,a.width,a.height)
 let data=a.toDataURL('image/jpeg',.87),label=area()+' · '+clock()
 show('Pocket camera','camera','<img id="photo" alt="Your harbour photograph"><p>'+label+'</p>')
 $('photo').src=data
 btn('Keep photograph',()=>{
  progress('photo');album.unshift([data,label,S.day]);trimAlbum()
  for(let [id,flag,name] of [['glass','westPhoto','West'],['look','eastPhoto','East']])if(Math.abs(S.x-get(id).x)<2.4&&S.z<-4)record(flag,name+' pier photographed.')
  try{localStorage.setItem('shorePhotos',JSON.stringify(album))}catch{canSave=false}
  finish('Photograph saved · Album '+visiblePhotos().length+'/10',3,0,0,2)
 },'Last 10');btn('View album',photos);btn('Discard',close)
}
function removePhoto(row){album.splice(album.indexOf(row),1);try{localStorage.setItem('shorePhotos',JSON.stringify(album))}catch{canSave=false}}
function trimAlbum(){
 let count=0
 album=album.filter(row=>row[2]>S.day||++count<=10)
}
function visiblePhotos(){return album.filter(a=>a[2]<=S.day).slice(0,10)}
function photos(i=0){
 const album=visiblePhotos()
 if(!album.length){show('Photo album','camera','<p>You have no prints yet. Use the camera on your walk.</p>');btn('Take photograph',photo);return}
 let [data,label]=album[i];show('Photo album','camera','<img id="photo" alt="Harbour photograph"><p>'+label+'</p>');menuHere=()=>photos(Math.min(i,visiblePhotos().length-1));$('photo').src=data
 let grid=add('<div class="grid"></div>');btn('Previous',()=>photos((i+album.length-1)%album.length),'',false,grid);btn('Next',()=>photos((i+1)%album.length),i+1+' / '+album.length,false,grid)
 btn('Save image',()=>{let link=document.createElement('a');link.href=data;link.download='Wilhelmshaven-'+(i+1)+'.jpg';link.click()},'JPG')
 btn('Remove print',()=>{removePhoto(album[i]);photos()})
}
function signal(){
 show('Wireless practice','bolt','<p>“A word for the duty sailor. Can you read it, Falkensee?”</p><div id="code">· − · &nbsp; · &nbsp; − · ·</div><p class="note">R &nbsp; · − · &nbsp; &nbsp; D &nbsp; − · · &nbsp; &nbsp; E &nbsp; · &nbsp; &nbsp; N &nbsp; − · &nbsp; &nbsp; A &nbsp; · −</p>')
 const prompt=inside.querySelector('p')
 speak(prompt,prompt.textContent)
 btn(S.muted?'Sound is off':'Hear the signal',()=>{
  let t=0;for(let a of '.-. . -..'){if(a==' '){t+=.25;continue}let d=a=='.'?.095:.3;sound(682,d,.1,'sine',t);t+=d+.115}
 },'',S.muted)
 for(let a of ['END','RED','EAR'])btn(a,()=>{
  if(a=='RED'){record('heard','The practice word was RED. Find the duty sailor.');say(get('officer'),'“Precisely. The sailor beyond the café is waiting for the word.”');btn('Walk to the sailor',()=>go(get('sailor')));btn('Stay here',close);save()}
  else{addHint('Look at the first group. Dot, dash, dot is R.')}
 })
}
function addHint(t){let h=$('hint')||add('<p class="note" id="hint"></p>');h.textContent=t}
function piano(shop=false,resume=false){
 if(!resume){
  nights.visit('piano')
  const page=fragments.visit('piano')
  if(page){menuHere=null;page();trail.push({title:'piano',render:()=>piano(shop,true),scroll:0});return}
 }
 leaveInstrument=mountKeys({show,shop:shop===true,state:()=>S,has,save,mute:()=>{S.muted=!S.muted;save()},context:()=>{
  try{primeSound();return audio}catch{return null}
 },reward:(n,title)=>{
  let first=!has('played'+n)
  record('played'+n,'Played “'+title+'” on the upright.')
  if(n==0&&shop&&has('score')&&!has('tune')){
   record('tune','I tried the little étude at the music shop.');adjust(12,2,0,12);faces.react('Happy')
   return 'A tune for the crossing · Story complete. Choose another piece or keep playing freely.'
  }
  if(first){adjust(6,1,0,4);faces.react('Happy');return 'Finished “'+title+'”. Added to your logbook.'}
  save();return ''
 }})
 cafe.duck(true)
}
function railTicket(){
 if(!service(S).voyage&&service(S).d<'1918-12-06'){
  btn(L('休假 · 乘火车回波茨坦','Shore leave · Train to Potsdam'),()=>journey(false),'Potsdam').classList.add('hot')
 }
}
function home(){
 inVilla=true;S.inPotsdam=true;save();trail=[];menuHere=null
 villa({social:(id,k)=>relation(id,k,3,'Tea together in Potsdam.'),table:()=>table(),edible,stove:provisionsDesk.stove,picture:n=>provisionsDesk.pic(n)||(provisions[n]?food(provisions[n][0]):street.itemArt(n)),itemName:provisionsDesk.dishName,reading:readChoices,mail:()=>fest.desk(),show,btn,add,close,state:()=>S,adjust,save,toast,clock,get,personName,inside,
 guests:()=>people.map(([id])=>id).filter(id=>['captain','officer','hagedorn'].includes(id)&&get(id)&&life.data().relations[id]?.familiar>0&&(available(S,id)||eligible(S,id))),
 piano:()=>piano(false),train:()=>journey(true),writeDiary,wardrobe:()=>openWardrobe(home),
 talk:id=>{const p={...get(id),room:'POTSDAM'};faces.line(p,'“Good afternoon.”');conversationsPlus.offer(p);btn(L('回到房间','Back to the room'),home)}
 })
}
function journey(returning){
 if(returning){delete S.inPotsdam;save();$('villaBackdrop')?.remove();inVilla=false}
 trail=[];menuHere=null
 train({state:()=>S,show,btn,add,adjust,clock,arrive:()=>{
  inVilla=false
  const t=Math.min(300,Math.max(0,1439-S.time))
  adjust(4,6,0,t);log(returning?L('乘车返港。','Back at the harbour.'):L('回到波茨坦。','Home in Potsdam.'))
  if(returning){close();return}
  companions.dismiss();home()
 }},returning)
}
function sketch(id){
 let key=id=='bridge'?'drawBridge':'drawCrane'
 btn(has(key)?'Open the sketch':'Make a pencil sketch',()=>book.studyPage(key),has(key)?'View':'12 min')
}
function repairParty(){
 const job=repairAt(service(S).d)
 if(!job)return
 const key='yard-'+job[0],title=L(job[2],job[3])
 show(title,'gear','<small>'+L('港区抢修 · 战后情景演绎','Dockyard · fictional reconstruction')+'</small>')
 add('<p>'+L('一艘'+job[4]+'靠在泊位上。烟灰盖住了舷号，脚手架后面断断续续传来铆锤声。','A '+job[5]+' lies alongside. Soot hides her number. Riveting hammers sound behind the scaffolding.')+'</p>')
 const reply=add('<div class="noTranslate"></div>')
 const say=(de,zh,en)=>reply.innerHTML='<div class="asideThought"><span lang="de">„'+de+'“</span><small>'+L(zh,en)+'</small></div>'
 btn(L('观察舰体','Inspect the hull'),()=>say('Da. Unter der Wasserlinie.','那里。水线下面。','There. Below the waterline.'))
 btn(L('询问水兵','Speak to the sailor'),()=>{say('Ich löse Sie ab.','我来替您。','I’ll relieve you.');reply.insertAdjacentHTML('afterbegin',L('水兵　从凌晨起我就在清点工具。<br>','Sailor　I’ve been counting tools since dawn.<br>'))})
 btn(L('询问轮机人员','Speak to the engineer'),()=>{say('Die Liste, bitte.','请把清单给我。','The list, please.');reply.insertAdjacentHTML('afterbegin',L('轮机员　送来的泵只有两台，单上写着三台。<br>','Engineer　Two pumps arrived. Three on the manifest.<br>'))})
 btn(has(key)?L('已核完物资','Stores checked'):L('帮忙清点物资','Help check stores'),()=>{
  if(has(key))return
  record(key,title+L(' · 协助核对船厂物资。',' · Checked dockyard stores.'))
  adjust(2,-5,0,25);save();repairParty()
 },'25 min',has(key))
 if(has(key))say('Die dritte steht am Kran.','第三台在吊车旁。','The third is by the crane.')
}
function interact(p){
 if(cafe.active)return cafe.interact(p)
 if(p?.hidden||p&&!available(S,p.id))return
 if(p?.deck)p.room=posting(S).toUpperCase();else if(p?.room?.startsWith('SMS '))p.room=undefined
 if(!p)return
 if(p.id==='repairParty')return repairParty()
 if(uprising(service(S).d)&&shuttered.includes(p.id)){show(p.name,'book');add('<p>'+L('卷帘门拉下了。门缝里夹着一张被雨打湿的停业通知。','Shutters down. A rain-soaked closure notice is caught in the door.')+'</p>');btn('Back',close);return}
 if(/^duty[0-5]$/.test(p.id))return rounds(p,S,show,add,btn,close)
 if(!S.life?.errands||!Object.entries(S.life.errands).some(([key,r])=>r.day===S.day&&r.stage===1&&['news','books','post','stamp','cafe'].includes(p.id)))nights.visit(p.id)
 if(p.id!=='post')grant(S,p.id==='rest'?'gardenBench':p.id)
 noticeObject(p.id)
 if(roam.tracked(p))p.a.face(p.a.dir,0,false)
 if(p.id!=='dog')relation(p.id,'greeting',1,'Met on the daily rounds.')
 if(!S.visits.includes(p.id)){S.visits.push(p.id);log('Visited '+p.name+'.');adjust(2)}
 let talk=txt=>say(p,txt);sound(538)
 if(shoreGuest(S,p.id))return friends.reception(p)
 if(p.id==='terrace')return terraceMenu()
 if(seats[p.id])return benchMenu(p)
 switch(p.id){
 case 'pen':case 'fishing':case 'concert':return scapaStop(p.id)
 case 'bahnhof':
  show('Königstraße · Bahnhof','map','<p>'+L('站台的钟比我的表快两分钟。','The station clock is two minutes fast.')+'</p>')
  railTicket();btn(L('在候车室歇一会儿','Rest in the waiting room'),()=>finish(L('（还有时间。）','(There’s time.)'),2,8,0,15))
  return
 case 'paperShop':
  show('Roonstraße · Papierhandlung','book','<p>'+L('老板把信纸铺在柜台上。薄的那一摞，透得出底下的蓝线。','The stationer lays out his paper. Blue rules show through the thinnest sheets.')+'</p>')
  sell(L('买一张明信片','Buy a postcard'),5,()=>{give('Postcard');finish(L('（就这张，有花箱的。）','(This one. With the window boxes.)'),2)})
  btn(L('私人日记','Private diary'),writeDiary);return
 case 'atelierSeat':
  show('Roonstraße · Terrasse','sun','<p>'+L('风把吊牌吹得吱呀响。康斯塔丁把帽子搁在膝上。','The hanging sign creaks. Konstantin rests his cap on his knees.')+'</p>')
  btn(L('歇一会儿','Rest a while'),()=>finish(L('（这边背风。）','(Sheltered here.)'),3,5,0,12))
  btn(L('拍下街景','Photograph the lane'),photo);btn(L('去照相馆','Walk to the studio'),()=>go(get('roon')));return
 case 'roon':
  show('Roonstraße · Photo-Atelier','camera','<p>'+L('照相馆的黑绒布后面藏着一扇小窗。','A little window behind the black velvet.')+'</p>')
  btn(L('留一张制服照','Uniform portrait'),()=>{const f=dress(expression(S)||{name:'Calm'},'still','',worn);album.unshift([f.toDataURL(),'Konstantin · Roonstraße',S.day]);trimAlbum();try{localStorage.setItem('shorePhotos',JSON.stringify(album))}catch{canSave=false}progress('photo');photos()})
  btn(L('拍街景','Photograph the street'),photo);btn('View album',photos);return
 case 'arcade':
  show('Königstraße · Blumen','rose','<p>'+L('（花要是能带到舰上就好了。）','(If only they would keep aboard.)')+'</p>')
  btn(L('走进露天花圃','Walk through the nursery'),()=>nursery({show,add,btn,s:S,adjust,save,close})).classList.add('hot')
  sell(L('买一枚压花书签','Buy a pressed flower bookmark'),12,()=>{give('Pressed flower bookmark');finish(L('（夹在这里。）','(Right between these pages.)'),4)})
  btn('Open gift box',()=>street.gifts());return
 case 'adalbert':
  show('Adalbertstraße · Zeitung','book','<p>'+calendar(S)+'　'+life.weather().temp+' °C</p>')
  btn(L('翻开地方版','Read the local page'),()=>{add('<p>'+L('街角照相馆今天营业。国王街的花店收了新一批压花书签。','Portrait sittings today on Roonstraße. Fresh pressed-flower bookmarks on Königstraße.')+'</p>');btn('Roonstraße',()=>go(get('roon')));btn('Königstraße',()=>go(get('arcade')))})
  sell('Postcard',5,()=>{give('Postcard');finish(L('（寄给谁呢。）','(Who shall I write to?)'),2)}).prepend(street.itemArt('Postcard'));return
 case 'platz':
  show('Friedrich-Wilhelm-Platz','sun','<p>'+L('（在花坛边坐一会儿吧。）','(A little while by the flowers.)')+'</p>')
  btn(L('等到夕阳照进广场','Watch the evening light'),()=>{S.time=1100;S.pitch=.27;S.yaw=2.65;finish(L('（金色的。）','(Gold.)'),5,6,0,0)},'18:20',S.time>1100)
  btn('Pocket camera',photo);btn('Sketchbook',()=>book.open());return
 case 'station':street.railway();return railTicket()
 case 'hotel':return street.restaurant()
 case 'souvenir':return street.souvenirs()
 case 'bakery':return street.pastry()
 case 'wheelhouse':case 'quarter':case 'gallery':case 'locker':case 'engine':
  return deckActivity(p,{state:()=>S,show,add,btn,close,finish,progress,record,clock,darkness,service,weather:life.weather,go,get,book,passage,sound,chart:bridgeCharts,save,log})
 case 'hagedorn':return hagedornTalk(p,{state:()=>S,show,add,btn,close,faces,finish,record,relation,inviteCoffee,companionChoices})
 case 'ladder':
  if(service(S).voyage)return passage()
  show('Gangway','anchor','<p>The launch is alongside. The coxswain is waiting for passengers.</p>')
  btn('Go ashore',ashore,'5 min');btn('Deck plan',map);btn('Stay aboard',close);return
 case 'bell':
  show('Ship’s bell','anchor','<p>The bell rope hangs just above the deck.</p>')
  btn('Ring the bell',()=>{close();for(let i=0;i<3;i++)sound([516,1022,1558][i],1.6,.064/(i+1),'sine',.02);toast('A clear note across the water.')})
  btn('Check the time',time,clock());btn('Leave',close);return
 case 'bow':case 'stern':
  show(p.name,'anchor','<p>'+(service(S).voyage?'Wind combs the surface into bands of dark and light. He rests his hands on the rail.':darkness()>.65?'The reflections of the harbour lamps break apart in the wake of a launch.':'There is a slight swell against the hull. The breeze lifts the ends of his ribbon.')+'</p>')
  btn('Take a photograph',photo);btn('Open the sketchbook',()=>book.open())
  scapaLink()
  btn('Stay for a watch',()=>{S.onWatch=true;progress('watch');finish('Four hours on deck.',5,-12,0,240);delete S.onWatch;save()},'4 h');btn('Leave',close);return
 case 'chain':
  show('Anchor chains','anchor','<p>One link lies flat, the next stands on edge. A fleck of white paint marks the chain where it runs into the hawsepipe.</p>')
  btn('Sketch the links',()=>book.open());btn('Take a photograph',photo);btn('Back on deck',close);return
 case 'weather':
  show('Weather station','anchor','<p>The thermometer sits in a slatted white box. The pencil in the margin of the log has been sharpened at both ends.</p>')
  btn('Enter a weather observation',()=>{progress('weather');log('Weather at the stern · '+(life.weather().name+' · '+life.weather().wind+' · '+life.weather().temp+' °C.'));finish('Observation entered in the journal.',2,0,0,3)},'3 min')
  btn('Read the log',journal);btn('Back on deck',close);return
 case 'aftScope':
  show('Aft binoculars','anchor','<p>'+(service(S).voyage?'A gull circles above the distant water, its wings almost invisible when it turns.':darkness()>.55?'Across the water, a lantern swings in a slow arc, then vanishes behind a shed.':'A launch crosses the harbour. Through the glasses he can make out the white paint on its bow.')+'</p>')
  btn(service(S).voyage?'Watch the horizon':'Follow the launch',()=>{progress('launch');record('glasses','Watched the water through the binoculars.');finish('Ripples spread across the water.',4,3,0,8)},'8 min')
  btn('Take a photograph',photo);btn('Back on deck',close);return
 case 'berth':cabinRoom.open();if(p.archive)p.archive();return
 case 'captain':captainEncounter();return
 case 'chart':bridgeCharts();return
 case 'boats':
  show('Ship’s boats','anchor','<p>Two launches sit high in the davits. Canvas covers are lashed over the thwarts.</p>')
  btn('Inspect the canvas covers',()=>finish('The canvas is dry under his palm.',3,3,0,10),'10 min')
  btn('Take a photograph',photo);btn('Back on deck',close);return
 case 'signalBridge':
  show('Signal station','anchor','<p>Signal flags are folded into their locker. There is an unobstructed view over the water.</p>')
  btn('Take a look around',()=>{
   progress('signal');record('watchedEntrance','Scanned the water from the signal station.')
   finish('You make a note of the visibility.',3,1,0,12)
  },'12 min')
  btn('Go to the chart room',bridgeCharts);btn('Back on deck',close);return
 case 'mess':return messRoom.open()
 case 'telegraph':{
  show('Wireless station','anchor','<p>The ticking of a clock is just audible between bursts of static. A fresh page lies open in the log.</p>')
  btn('Check the station log',()=>{record('wireLog','Checked the wireless log.');finish('The columns are in order.',2,0,0,8)})
  if(service(S).officer)
  btn(L('找马蒂亚斯','Find Matthias'),()=>go(get('officer')),get('officer').deck?'Aboard':'Ashore')
  btn('Leave',close);return
 }
 case 'dog':pup.open();companionChoices(p);return
 case 'officer':
  if(p.deck){
   talk(darkness()>.5?'“Still up, Falkensee? I thought I heard your step on the ladder.”':'“I’m on my rounds. Walk with me for a moment, Falkensee.”')
   btn('Bring him a cup of coffee',()=>{record('cupDeck',L('给甲板上的马蒂亚斯送了咖啡。','Took coffee to Matthias on deck.'));faces.line(p,'“Black. You remembered.” He makes space at the rail.',false,'Happy');btn('Join him',()=>eat('cup'));btn('Stay a moment',()=>finish('A quiet moment at the rail.',6,4,0,10))})
  }else talk((life.data().relations.officer?.trust||0)>=20?'“Falkensee. Your usual table?”':has('signal')?'“Back already? I thought I might find you at the café.”':has('heard')?'“The duty sailor is on the far side of the café. Remember the word?”':'“Falkensee! I have a little wireless exercise for you, if you have a moment.”')
  conversationsPlus.respond(p,p.deck?(darkness()>.5?'awake':'walk'):(life.data().relations.officer?.trust||0)>=20?'coffee':has('signal')?'coffee':'wireless')
  if(!service(S).voyage)btn('Invite him for coffee',()=>inviteCoffee(p),'Café Möwe').classList.add('hot')
  if(!service(S).voyage&&!has('heard'))btn('Nod and take the slip',signal,'Morse')
  else if(!service(S).voyage&&!has('signal'))btn('Find the duty sailor',()=>go(get('sailor')))
  if(has('drawBridge')&&has('drawCrane')&&!has('sketch'))btn('Show him both sketches',()=>{record('sketch','He recognised the bridge from the shape of its towers.');talk('“You caught the line of the bridge beautifully. I’d know those towers anywhere.”');adjust(9);btn('Put the sketches away',close)})
  btn('Stay a moment',()=>{relation('officer','company',5,'Spent time watching the launches.');talk('He folds the newspaper and moves his cap off the seat beside him. For a while the two of you watch the launches go by.');adjust(5,8,0,10);btn('Return to the walk',close)})
  break
 case 'sailor':
  if(!service(S).officer){talk('“The launch is ready, sir.”');if(service(S).hull)btn('Go aboard',board,posting(S));break}
  talk(has('signal')?'“The practice is over, sir. The launch is by the east pier.”':has('heard')?'“What word did the officer send, sir?”':'“The First Wireless Officer was asking for you, sir. He’s back along the quay.”')
  if(has('heard')&&!has('signal'))for(let word of ['BLUE','RED','GREEN'])btn(word,()=>{if(word!='RED'){addHint('The three letters in the logbook spell RED.');return}record('signal','Passed the word to the sailor. He gave me a signal flag pin.');give('Signal flag pin');finish('Signal delivered · Flag pin received',10)})
  else btn(L('去找马蒂亚斯','Walk to Matthias'),()=>go(get('officer')))
  break
 case 'cafe':
  if(p.together)return cafe.enter(p.together===true?'officer':p.together)
  talk('“A table by the window? Or would you like something to take away?”')
  episodes.offer('cafe',()=>interact(p))
  btn('Go inside',()=>cafe.enter(),'Café Möwe').classList.add('hot')
  btn('Speak to the proprietor',()=>cafe.owner(()=>interact(p)))
  btn('Sit outside at the terrace',()=>go(get('terrace')),'Outdoor dining')
  if(service(S).officer&&S.visits.includes('officer'))btn(L('邀请马蒂亚斯','Invite Matthias'),()=>cafe.enter('officer'),'Table for two')
  if(available(S,'hagedorn')&&life.data().relations.hagedorn?.trust)btn('Invite Max Hagedorn',()=>cafe.enter('hagedorn'),'Table for two')
  if(available(S,'captain')&&companionMode(life.data().relations.captain,'captain','follow'))btn('Invite Captain von Egidy',()=>cafe.enter('captain'),'Table for two')
  btn('Ask for a dog biscuit',()=>{give('Dog biscuit');finish('A biscuit for the dachshund.',1,0,0,0)},'Free',!!qty('Dog biscuit'))
  btn('Takeaway menu',()=>orderAt('cafe'),'Order several')
  break
 case 'grocer':return provisionsDesk.supply()
 case 'fish':
  talk('“A little smoked fish on a roll? I can wrap it up for your walk.”')
  const fishMenu=btn('Fish market menu',()=>orderAt('fish'),'Eat or pack')
  fishMenu.classList.add('hot');markAction(fishMenu,'fish');break
 case 'post':
  talk(has('sent')?L('邮筒在窗下。','The postbox is beneath the window.'):'The letter box stands beneath the post office windows. You need a postcard and a stamp.')
  if(!has('sent')){
   if(!qty('Postcard'))btn('Go to the postcard stall',()=>go(get('stamp')))
   if(!qty('Postage stamp'))btn('Find a stamp',()=>go(get('news')))
   if(qty('Postcard')&&qty('Postage stamp'))for(let t of ['The water is very blue today.','I found a café you would like.'])btn('“'+t+'”',()=>{give('Postcard',-1);give('Postage stamp',-1);grant(S,'post');record('sent','To Bremen, with love. “'+t+'”');finish('Postcard sent to Bremen.',10,0,0,8)})
  }else{
   menuHere=()=>interact(p)
   if(!S.outbox?.['card'+S.day]){
    if(!qty('Postcard'))btn(L('去文具店挑明信片','Choose a postcard at the stationer’s'),()=>go(get('paperShop')))
    if(!qty('Postage stamp'))sell(L('买一张邮票','Buy a stamp'),5,()=>{give('Postage stamp');save();interact(p)})
    reply({state:()=>S,add,show,btn,save,backPage},'card'+S.day,inside)
   }else add('<p>'+L('今天的明信片已经寄出了。','Today’s card has gone out.')+'</p>')
   btn(L('信件与心愿','Letters & wishes'),fest.archive)
  }break
 case 'news': case 'stamp':
  talk(p.id=='news'?'“Evening papers! Stamps, too. Say, have you any photographs for our window?”':'“The bridge is our best seller. This one is a view from the south bank.”')
  if((!has('sent')&&!qty(p.id==='news'?'Postage stamp':'Postcard'))||(p.id==='news'&&has('westPhoto')&&has('eastPhoto')&&!has('prints')))add('<div class="counterBand">'+(p.id==='news'?L('报刊与邮票','Press & postage'):L('港口明信片','Harbour postcards'))+'</div>')
  if(!has('sent')){if(p.id=='news'&&!qty('Postage stamp'))btn('Collect your prepaid stamp',()=>{give('Postage stamp');finish('Postage stamp collected.')})
   if(p.id=='stamp'&&!qty('Postcard'))btn('Pick out a sample postcard',()=>{give('Postcard');finish('Bridge postcard received.')},'Free')}
  if(p.id=='news'&&has('westPhoto')&&has('eastPhoto')&&!has('prints'))btn('Lend both prints to the newsagent',()=>{record('prints','Both views of the Jade are in the newsstand window.');finish('Two views of the Jade · +1.00 M',8,0,100)})
  if(!qty('Illustrated harbour guide'))add('<div class="counterBand">'+L('旅行读物','Travel guides')+'</div>')
  buy('Illustrated harbour guide',15);break
 case 'music':
  talk(has('score')?'“You found my sheet music! Would you play the first bar?”':'“I left a page of music in a book across the square. I believe the bookseller has it.”')
  street.shopPreview();btn('Browse the music shop',()=>street.musicShop(()=>piano(true),()=>interact(p)));btn('Play the piano',()=>piano(true));if(!has('score'))btn('Visit the bookshop',()=>go(get('books')));break
 case 'books':
  talk('“A volume of sea stories, perhaps? Or have you come for that piece of music?”')
  street.bookButtons()
  if(!has('score'))btn('Take the loose sheet',()=>{give('Sheet music');record('score','The sheet belongs to the music shop.');finish('Sheet music · E G D C E')})
  btn('Read by the window',street.readByWindow);break
 case 'bridge':talk('Each half of the Kaiser Wilhelm Bridge can swing clear of the channel. Tram rails run down its wooden deck.');sketch('bridge');btn('Photograph the bridge',photo);break
 case 'crane':talk('“See the hook? Follow its line down to the quay. That’s the only bit of the drawing I’d start with.”');sketch('crane')
  if(!has('crate'))btn('Help check the manifest',()=>{talk('“Three crates of six lamps and two loose lamps. How many in all?”');for(let i of [18,20,24])btn(i+' lamps',()=>{if(i==20){record('crate','Checked the lamp delivery.');finish('Count confirmed · +0.50 M',4,-3,50)}else addHint('Remember the two loose lamps.')})});break
 case 'glass':case 'look':talk(p.id=='glass'?'A wake crosses the reflection of the bridge. This is the western view for the newsagent.':'A launch rocks quietly against its mooring. This is the eastern view for the newsagent.')
  btn('Take a photograph',photo)
  btn('Look through the telescope',()=>{
   const variant=(S.pierView??0)%3;S.pierView=variant+1
   show(p.name,'camera','')
   const scene=horizon(worn,variant,0);scene.className='memoryPlate';add('<div class="plateHolder"></div>').append(scene)
   const start=performance.now(),timer=setInterval(()=>{if(!scene.isConnected)return clearInterval(timer);const t=(performance.now()-start)/4500;scene.getContext('2d').drawImage(horizon(worn,variant,Math.min(1,t)),0,0);if(t>=1)clearInterval(timer)},100)
   add('<div class="asideThought">'+[L('帆影快到桥下了。','Almost under the bridge.'),L('好风。','A good breeze.'),L('嗯。看见了。','There it is.')][variant]+'</div>')
   btn('Close view',()=>{close();S.zoom=1.55;S.pitch=.39;S.yaw=0;toast('Close view · Press F to reset')})
  });break
 case 'tram':case 'boat':
  let boat=p.id=='boat'
  talk(boat?'“We’re leaving for the west pier. Coming along, sir?”':'“Next stop, the market square by the post office.”')
  if(boat&&service(S).hull)btn('Board '+posting(S),board,'5 min')
  if(!boat)btn('Go to the railway platform',()=>go(get('station')))
  sell(boat?'Ride to the west pier':'Take the tram',10,()=>{S.x=boat?-16:2;S.z=boat?-11:8.3;resetView();finish(boat?'West pier':'Market square',4,5,0,10)})
  break
 }
 life.atPoint(p);faces.choices(p);companionChoices(p)
 btn('Leave',close)
}


// Walking surface and routes, with a 40 cm grid for click-to-walk
function open(x,z){
 if(z<-40)return Math.abs(x)<halfLength-.86&&Math.abs(z+62)<halfBeam(x)-.58&&!G.walls.some(([X,Z,U,V])=>x>X-.29&&x<U+.29&&z>Z-.29&&z<V+.29)
 if(x< -33||x>32||z>37)return false
 if(z< -3.1)return !G.walls.some(([X,Z,U,V])=>x>X-.24&&x<U+.24&&z>Z-.24&&z<V+.24)&&((Math.abs(x+30)<1.62&&z>-28.6)||(Math.abs(x+16)<1.92&&z>-15.38)||(Math.abs(x-18)<1.92&&z>-17.38))
 return !G.walls.some(([X,Z,U,V])=>x>X-.24&&x<U+.24&&z>Z-.24&&z<V+.24)
}
// A saved position from a smaller deck can be inside a new fitting.
if(S.seat&&seats[S.seat.id]&&S.seat.layout!==4){Object.assign(S,seatPosition(S.seat.id),{yaw:S.seat.id==='terrace'?-1.32:-.38,pitch:.34,zoom:1.72});S.seat.layout=4}
if(!S.seat&&!open(S.x,S.z)){if(S.ship){S.x=5.9;S.z=-56.8}else{S.x=0;S.z=0}}
const cols=170,rows=275,N=cols*rows,walkable=new Uint8Array(N),gx=i=>(i%cols)*.4-34,gz=i=>Math.floor(i/cols)*.4-72
for(let i=0;i<N;i++)walkable[i]=open(gx(i),gz(i))?1:0
const nav=gridNavigator({cols,rows,walkable,gx,gz})
const anchors=new Map(points.map(p=>[p.id,{x:p.x,z:p.z}]))
let rosterKey,breaks=[]
function stopFor(id,t){
 const key=[S.day,Math.floor(t),companions?.id,S.visits.includes('officer'),Object.keys(S.shoreVisitors||{}).join()].join('/')
 if(rosterKey!==key){rosterKey=key;breaks=roster(S)}
 const a=breaks.find(b=>b.id===id)
 return a&&t>=a.start-10&&t<a.end?a.stop:null
}
const roam=rovingOfficers({stopFor,day:()=>S.day,people:[get('officer'),get('captain'),get('hagedorn')],anchors,nav,time:()=>S.time,ashore:id=>shoreGuest(S,id),forced:id=>!!service(S).voyage||id==='officer'&&!S.visits.includes('officer'),ship:()=>posting(S)})
companions=walkingCompanion({state:()=>S,get,nav,open,tracked:roam.tracked,onRelease:roam.release,save,create:p=>G.add(p.id,p.x,p.z)})
import {interval} from './intervals.js'
let nextNote=0
const friends=shoreLife({adjust,june:conversationsPlus.june,topics:p=>conversationsPlus.topics(p),respond:(p,k)=>conversationsPlus.respond(p,k),outing:(p,id)=>{companions.attach(p.id,'follow');go(get(id))},state:()=>S,get,show,add,btn,close,save,faces,go,personName,relation,chooseCompany:companionChoices,coffee:inviteCoffee,street,life,change:changeCalendar,sync:()=>syncWorld(true),roam,interact,clock,request:requestCompany})
companions.restore()
function otherOfficers(deck){
 const elsewhere=['officer','captain','hagedorn'].map(get).filter(p=>!p.hidden&&p.deck!==deck)
 if(elsewhere.length){
  const grid=add('<div class="grid"></div>')
  for(let p of elsewhere)btn(p.name,()=>go(p),p.deck?'Aboard':'Ashore',false,grid)
 }
}
function go(p,ground=false){
 if(!p||p.hidden||p.id&&!available(S,p.id))return
 if(!ground&&service(S).voyage&&!p.deck)return passage()
 if(!ground&&p.deck&&!service(S).hull)return noShip()
 if(cafe.active)cafe.exit()
 if(cabinRoom.active)cabinRoom.exit()
 if(messRoom.active)messRoom.exit()
 stand();close()
 if(!ground&&!!S.ship!=!!p.deck){if(p.deck)board();else ashore()}
 if(!ground&&distance(p)<2.06)return interact(p)
 let start=Math.round((S.x+34)/.4)+cols*Math.round((S.z+72)/.4),path=new Int32Array(N),queue=[start],best=999,end=start
 path.fill(-1);path[start]=start
 for(let j=0;j<queue.length;j++){
  let i=queue[j],d=Math.hypot(p.x-gx(i),p.z-gz(i))
  if(d<best){end=i;best=d}
  if(d<(ground?.28:1.33))break
  for(let dy of [0,cols,-cols])for(let dx of [-1,0,1]){
   let n=i+dy+dx
   if(walkable[n]&&path[n]==-1&&(!dy||!dx||walkable[i+dy]&&walkable[i+dx])){path[n]=i;queue.push(n)}
  }
 }
 if(best>2.05){toast('Choose a point on the promenade.');return}
 for(let i=end;i!=start;i=path[i])route.push([gx(i),gz(i)])
 route.reverse()
 if(!ground){goal=p;toast('Walking to '+p.name)}
}
const pointName=p=>p.id==='ladder'?(service(S).voyage?'Passage options':L('上岸','Go ashore')):p.id==='boat'&&service(S).hull?L('登舰 · 汽艇','Board · Steam launch'):p.name
for(const p of points)p.pin.onclick=()=>{
 if(p.tag!=='star'&&p.id!=='boat')return go(p)
 const hint=distance(p)<2.18?L('点下方图标互动','Use the action below'):L('走近后点下方图标','Move closer to interact')
 toast(pointName(p)+' · '+hint)
}
function mapStop(grid,p,i){
 return btn((p.deck&&p.id==='ladder'?'':i+'. ')+pointName(p),()=>navigateStop(p),'',false,grid)
}
function navigateStop(p){
 if(p.id==='ladder'||p.id==='boat'){if(distance(p)<2.18){close();return}go({x:p.x,z:p.z,deck:p.deck},true);return}
 go(p)
}
function inspectModel(){if(!service(S).hull)return noShip();G.inspect({show,btn,add,date:service(S).d,back:map,board,onDeck:!!S.ship})}
function map(){
 if(S.ship){
  show('Deck plan','map','<small>'+posting(S)+' · '+(service(S).voyage?.[2]||service(S).port)+' · Upper deck</small><canvas id="chart" width="720" height="258"></canvas>',true)
  let g=$('chart').getContext('2d'),scale=337/halfLength,X=x=>360+scale*x,Z=z=>129+(z+62)*scale
  g.fillStyle='#295975';g.fillRect(0,0,720,258)
  g.beginPath()
  for(let d of [-1,1])for(let i=-halfLength;i<=halfLength;i++)g.lineTo(X(i*d),Z(-62+d*halfBeam(i)))
  g.fillStyle='#d7aa72';g.fill();g.strokeStyle='#eff1cf';g.lineWidth=3;g.closePath();g.stroke()
  g.fillStyle='#526475';for(const [x,z,w,h] of [[-5.55,-1.84,8.6,3.68],[-14.9,-.8,4.4,.32],[-14.9,.44,4.4,.32],[13.3,-1.3,2.7,2.6],[8.7,-4.52,3.8,.96],[8.7,3.56,3.8,.96]])g.fillRect(X(x),Z(z-62),w*scale,h*scale)
  function mark(x,z,r,col){g.fillStyle=col;g.beginPath();g.arc(X(x),Z(z),r,0,6.29);g.fill()}
  for(const [x,z,d,up,r=1.82] of mounts[service(S).hull]||[]){
   mark(x,z-62,scale*r,up?'#455467':'#74889a');g.fillStyle='#3a4755'
   for(let k of [-1,1])g.fillRect(X(x),Z(z-62+k*.45),scale*3.7*d,3)
  }
  for(let x of service(S).hull==='Stettin'?[.4,3.28,5.95]:[.44,service(S).hull==='König'?10.63:5.14])mark(x,-62,11,'#263547')
  btn('Inspect ship in 3D',inspectModel,'O').classList.add('hot')
  btn('Enter Konstantin’s cabin',()=>go(get('berth')),'Below deck').classList.add('hot','deckCabin')
  const grid=add('<div class="grid"></div>'),stops=points.filter(p=>!p.hidden&&p.deck).sort((a,b)=>Number(a.id==='ladder')-Number(b.id==='ladder'))
  let gangway
  charts(g,stops,X,Z,S,street.itemArt,(p,i)=>{
   const node=mapStop(grid,p,i)
   if(p.id==='ladder')gangway=node
   return node
  },navigateStop)
  otherOfficers(true);if(gangway){gangway.style.marginTop='18px';inside.append(gangway)}return
 }
 show('Harbour map','map','<small>Choose a stop to walk there. Move manually to cancel.</small><p></p><canvas id="chart" width="720" height="337"></canvas>',true)
 const ch=$('chart'),g=ch.getContext('2d'),X=x=>(x+34)*10.5,Z=z=>(z+29)*5.07
 function rect(c,x,z,w,h){g.fillStyle=c;g.fillRect(X(x),Z(z),w*10.5,h*5.07)}
 rect('#42788b',-34,-29,70,68);rect('#e0c79e',-34,-4,70,42);rect('#b09d75',-32,25,64,7);rect('#80956e',-5,25,10,6);rect('#bb9771',-32,-29,4,25);rect('#a86c44',-18.4,-16,4.8,12);rect('#a86c44',15.6,-18,4.8,14)
 rect('#37475b',-4.5,-13,20.6,4.6);rect('#37475b',-13,-11.6,7,2.7);rect('#37475b',21.5,-17,3,11)
 for(let [x,z,u,v] of G.walls)if(u-x>=5)rect('#a4583f',x,z,u-x,v-z)
 for(let z of [4.2,5.5])rect('#92775c',-34,z,70,.25)
 btn(service(S).hull?'Board '+posting(S):service(S).role,board,'V').classList.add('hot')
 if(service(S).hull)btn('Inspect ship in 3D',inspectModel,'O')
 let grid=add('<div class="grid"></div>')
 charts(g,points.filter(p=>!p.hidden&&!p.deck),X,Z,S,street.itemArt,(p,i)=>mapStop(grid,p,i),navigateStop)
 otherOfficers(false)
}
function resetView(){if(S.seat){sit(S.seat.id);return}S.yaw=-.58;S.pitch=.63;S.zoom=1;lastDir='front'}
function daylight(){S.time=840;close();toast('Daylight · 14:00')}
$('clock').querySelector('button').title='Time of day · T'
function memories(){
 serviceNotes({stories:()=>historyBook.list(memories),state:()=>S,show,btn,add,close,save,go,get,time,back:memories,change:changeCalendar,cinema:(id,back)=>cg.play(id,back,has('cg:'+id)),play:episodes.play})
}
function filters(){time("filters")}
function renderFilters(render){darkroom({s:S,show:render,add,btn,close,save,source:messRoom.active?document.querySelector('#wardroom canvas'):cabinRoom.active?document.querySelector('#quarters canvas'):cafe.active?document.querySelector('#coffee .cafeScene canvas'):$('world')})}
function passage(){
 const q=service(S),voyage=q.voyage
 if(!voyage)return
 const [day,end,water,label]=voyage
 show(water,'anchor','<div class="serviceTitle"><small>'+q.d+' · '+clock()+'</small><h3>'+q.ship+'</h3><p>'+label+'</p></div><p>'+(end?'The gangway is in. Stay aboard or move the calendar to the next shore day.':'Shore leave is unavailable for the rest of this chapter. You can return to an earlier date.')+'</p>')
 scapaLink()
 if(end||S.freeDates)btn(end?'Skip to shore':'Rewind to shore',()=>{
  if(cabinRoom.active)cabinRoom.exit()
 if(messRoom.active)messRoom.exit()
  if(!changeCalendar(end||'1918-12-05',840)||service(S).voyage)return
  stand();if(S.ship){Object.assign(S,S.shore||{x:0,z:0});delete S.ship;delete S.shore;companions.transfer()}
  near=null;close()
 },end||'5 Dec 1918').classList.add('hot')
 btn('Stay aboard',close)
 btn('Choose another date',time)
}
function noShip(){
 const q=service(S)
 show(q.role,'book','<p>'+q.port+' · '+q.d+'</p><p>Konstantin has no shipboard posting during this interval.</p>')
 const d=q.d<'1916'?'1915-08-01':'1916-08-01'
 btn('Next posting',()=>changeCalendar(d),d)
 btn('Time of day',time);btn('Stay ashore',close)
}
function changeEffect(){
 S.storyEffects=S.storyEffects===false;delete S.ignorePeriod;save();faces.animate();expose(S);settings()
}
function dates(){
 if(!S.freeDates)return time('progress')
 const q=service(S)
 show('Choose a chapter','book','<p>Set the world date. Your photographs, friendships, purchases and keepsakes are preserved.</p><small>Suggested shore days and selected sea passages. Month-only postings start on the first. Sailing windows are simplified for play.</small>')
 for(let [d,name] of [[worldFirst,'First watch · SMS Seydlitz'],['1915-03-18','Aboard Seydlitz'],['1915-07-08','Wireless course'],['1915-08-15','SMS Lützow · Fitting out'],['1915-09-07','Skat at Café Möwe'],['1915-09-14','Baltic Sea · Trials'],['1916-06-12','Convalescence'],['1916-09-08','SMS König · In the wardroom'],['1917-04-18','A new rank'],['1917-05-08','An evening visitor · 18:00'],['1917-05-25','Baltic Sea · Exercises'],['1918-02-12','Flag lieutenant'],['1918-11-10','Kiel · November'],['1919-04-02','Scapa Flow · Internment']]){
  btn(name,()=>{changeCalendar(d,({'1917-05-08':1090,'1916-09-08':505,'1915-09-07':930})[d])},d,d===q.d)
 }
 btn('Back to the clock',time)
}
let prev=null,previousState=null
function syncWorld(force=false){
 if(!force&&prev?.d===service(S).d&&previousState===S)return
 const q=service(S),before=previousState===S?prev:null
 const matthias=get('officer')
 matthias.name='Matthias von Rohdewald'
 people.find(x=>x[0]==='officer')[1]=matthias.name
 matthias.pin.title=matthias.name
 const visitsExpired=before&&Object.values(S.shoreVisitors||{}).some(day=>day===dayFromDate(before.d))
 rosterKey=null
 const visitorChange=['officer','captain','hagedorn'].some(id=>get(id).hidden===!!available(S,id))
 const transfer=visitorChange||interned(S)!==(before?.voyage?.[2]==='Scapa Flow')||force||visitsExpired||!before||q.hull!==before.hull||!!q.voyage!==!!before.voyage||q.officer!==before.officer||q.hagedorn!==before.hagedorn
 if(before&&q.d!==before.d){
  delete S.celebrate
  const day=$('dawn')
  dayCard(day,q.d)
  day.getAnimations?.().forEach(a=>a.cancel())
  day.animate([{opacity:0,transform:'translate(-50%,-9px)'},{opacity:1,transform:'translate(-50%,0)',offset:.14},{opacity:1,offset:.78},{opacity:0}],{duration:3600})
 }
 datedGifts(S,q.d,datedItems)
 historyBook.schedule(before?.d)
 previousState=S;prev=q;worn=outfitFor(S)
 S.currentShip=q.ship;S.atSea=!!q.voyage
 if(visitsExpired&&!force)delete S.shoreVisitors
 if(transfer){
  friends.cancel();stop();near=null
  if(before&&S.seat&&(S.ship||q.voyage))stand()
  if(cafe.active&&(q.voyage||!available(S,S.coffee?.guest)||q.port!==before?.port))cafe.exit()
  if(S.coffee&&(q.voyage||!available(S,S.coffee.guest||'officer')&&S.coffee.pair))delete S.coffee
  if(cabinRoom.active&&(!q.hull||q.hull!==before?.hull))cabinRoom.exit()
  if(messRoom.active&&(!q.hull||q.hull!==before?.hull))messRoom.exit()
  if(companions.id&&(!available(S,companions.id)||shoreGuest(S,companions.id)&&S.ship||q.voyage&&!['officer','captain','hagedorn','sailor','ladder'].includes(companions.id)))companions.dismiss()
  if(S.ship&&!q.hull){
   stand();Object.assign(S,S.shore||{x:0,z:0});delete S.ship;delete S.shore
  }
  if(q.voyage&&!S.ship){
   stand();S.shore={x:S.x,z:S.z,yaw:S.yaw,pitch:S.pitch,zoom:S.zoom}
   S.ship=true;S.x=5.9;S.z=-56.8;S.pitch=.69;S.yaw=-.42;S.zoom=.95
  }
 }
 G.setService(q)
 const yard=get('repairParty')
 yard.hidden=!repairAt(q.d);yard.a.sp.visible=yard.a.sh.visible=!yard.hidden
 if(yard.hidden)yard.pin.hidden=true
 for(const id of shuttered){const a=get(id)?.a;if(a)a.sp.visible=a.sh.visible=!uprising(q.d)}
 G.anchorage(S.anchorage?.dates?.[q.d])
 for(const id of ['pen','fishing','concert']){const p=get(id);p.hidden=!interned(S);if(p.hidden)p.pin.hidden=true}
 if(transfer){
  for(let i=0;i<N;i++)walkable[i]=open(gx(i),gz(i))?1:0
  if(S.ship&&!S.seat&&(!open(S.x,S.z)||before&&before.hull!==q.hull)){S.x=5.9;S.z=-56.8}
  for(const id of ['captain','officer','hagedorn']){
   const p=get(id);p.hidden=!available(S,id)
   p.a.sp.visible=p.a.sh.visible=!p.hidden
   if(p.hidden)p.pin.hidden=true
  }
  roam.reset(S.time);companions.transfer()
 }
 expose(S);faces.animate();hud()
 const e=q.effect,latest=q.latest,trace=(S.readChapters??={})
 if(latest&&!trace[latest[0]]&&(before||q.d>='1914-08-01')){
  trace[latest[0]]=true;log(latest[1]+' · '+q.d)
  if(!e||!subdued(S))toast(latest[1]+' · See Service & memories')
 }
 if(e&&subdued(S)&&!trace['effect'+e[0]]){
  trace['effect'+e[0]]=true
  show(e[2],'heart','<div class="serviceTitle"><small>'+q.d+' · '+q.ship+'</small><h3>'+e[3]+'</h3></div><p>'+(S.historyQueue?.length?L('这段时间里，他很少笑。','He rarely smiles during this period.'):chapters.find(c=>c[0]===e[0])[3])+'</p><p>'+L('恢复需要时间。原来的表情和滤镜设置会保留。','Recovery takes time. Your expression and filter settings are kept.')+'</p><small>The colour change can also be switched off separately under Scene filters.</small>')
  btn('Keep chapter effects',close).classList.add('hot')
  btn('Ignore this period',()=>{S.ignorePeriod=e[0];close()})
  btn('Disable story effects',()=>{S.storyEffects=false;close()})
 }else if(q.voyage&&q.voyage!==before?.voyage)toast(q.voyage[2]+' · V for passage options')
 save()
}

function toggleTravel(back){
 btn(L('自由日期跳转','Free date travel'),()=>{S.freeDates=!S.freeDates;save();back()},S.freeDates?'On':'Off')
}
function time(page='clock'){
 const tabs={clock:L('时刻','Clock'),progress:L('日期推进','Advance'),weather:L('天气','Weather'),filters:L('滤镜','Filters')}
 if(!Object.hasOwn(tabs,page))page='clock'
 const render=(title,tag,body='')=>{
  show(L('航海日历','Naval calendar'),'anchor','<nav class="almanacTabs">'+Object.entries(tabs).map(([id,label])=>'<button type="button" data-sheet="'+id+'" aria-pressed="'+(id===page)+'">'+label+'</button>').join('')+'</nav>'+body)
  modal.classList.add('almanac')
  inside.querySelector('header').insertAdjacentHTML('beforeend','<small class="noTranslate">MARINEKALENDER</small>')
  menuHere=()=>time(page)
  for(const tab of inside.querySelectorAll('[data-sheet]'))tab.onclick=()=>time(tab.dataset.sheet)
 }
 if(page==='weather')return life.forecast(render)
 if(page==='filters')return renderFilters(render)
 if(page==='clock'){
  timeDialog({show:render,btn,add,S,clock,daylight,finish,close,aboard:S.ship})
  btn('Day plan',planner.open,planner.count()+' / 4').title='H'
  const leaf=document.createElement('section')
  leaf.className='clockLeaf'
  const tabs=inside.querySelector('.almanacTabs')
  while(tabs.nextSibling)leaf.append(tabs.nextSibling)
  inside.append(leaf)
  return
 }
 render()
 const today=service(S).d,next=nextDate(S),allowed=next<=worldLast&&landing(S,next)===next
 add('<p class="watchDate">'+today+'　·　'+clock()+'</p>')
 const increment=afternoon=>{
  if(!allowed)return
  const minute=afternoon?840:480
  advance(1440-S.time+minute,true);S.time=minute
  if(afternoon&&minute===840&&!(S.afternoons??={})[S.day]){
   S.afternoons[S.day]=true;S.energy=100;S.cash+=100;toast('A fresh afternoon · +1.00 M')
  }
  close();syncWorld();save()
 }
 btn(L('次日清晨','Next morning'),()=>increment(false),'08:00',!allowed)
 btn('Next afternoon',()=>increment(true),'14:00',!allowed)
 const month=nextMonth(S),goal=month>worldLast?worldLast:month,stop=landing(S,goal,true)
 btn(L('推进至下月','Next month'),()=>changeCalendar(goal,480,true),stop||'—',!stop||stop<=today).classList.add('hot')
 if(stop&&stop<month&&stop!=='1919-06-20')add('<small>'+L('推进至下月前，会先在这个日期停留。','The calendar will pause here before the next month.')+'</small>')
 if(service(S).voyage)btn('Passage options',passage,service(S).voyage[2])
 add('<p class="note">'+(S.freeDates?L('可直接选择日期。未度过的日子不会补写日记。','Choose any playable date. Skipped days have no diary entries.'):L('跨月时会在途中最早的重要事件或人物剧情停下。普通推进最晚可到 1919 年 6 月 20 日。','Month advances stop at the first important event or personal story, no later than 20 June 1919.'))+'</p>')
 toggleTravel(()=>time('progress'))
 if(S.freeDates){
  const row=add('<div class="setClock calendarSet"><label>'+L('日期','Date')+' <input type="date" required min="'+worldFirst+'" max="'+worldLast+'" value="'+today+'"></label></div>')
  const date=row.querySelector('input')
  btn('Set date',()=>{if(date.reportValidity())changeCalendar(date.value)},'',false,row)
  btn('Choose a chapter',dates,posting(S))
 }
}
function interfacePrefs(){
 appearance({show,btn,add,back:backPage,close:backPage})
}
function settings(){
 show('Settings','gear','<p class="note">V to board or go ashore · L for the full portrait · T for time · N for sketchbook · K for piano · X for expressions · G to salute · H for the day plan. WASD or arrows to walk · Shift to run · E to interact. Click a speech bubble to walk over. Drag or use Q / R to rotate, scroll to zoom, or press F to reset.</p>')
 btn('Interface & language',()=>interfacePrefs(),'中文 / EN')
 btn(L('航海日历','Naval calendar'),time,'T')
 toggleTravel(settings)
 btn(L('显示每日任务','Show daily task'),()=>{S.dailyHUD=!S.dailyHUD;save();hud();settings()},S.dailyHUD?'On':'Off')
 add('<details class="statusGuide"><summary>ⓘ '+L('剧情影响','Story effects')+'</summary><p>'+L('有些往事会暂时影响他的神情和眼前的色调。关掉后，日常心情和精力仍会起作用。','Some memories briefly change his expression and the scene colours. His everyday mood and energy still matter when this is off.')+'</p></details>')
 btn('Scene filters',filters,'I').classList.add('hot');btn('Story effects',changeEffect,S.storyEffects===false?'Off':'On');btn('Sound effects',()=>{S.muted=!S.muted;sound();settings()},S.muted?'Off':'On')
 let gr=add('<div class="grid"></div>')
 for(let [n,v] of [['Zoom out',-.16],['Zoom in',.16]])btn(n,()=>{S.zoom=clamp(S.zoom+v,.66,1.9);close()},'',false,gr)
 btn('Reset view',()=>{resetView();close()},'F')
 if(!service(S).voyage)btn('Return to the quay',()=>{ashore();S.x=0;S.z=0;resetView();close()})
 btn(L('港口军乐','Harbour band'),()=>{S.bandOff=!S.bandOff;save();settings()},S.bandOff?'Off':'On')
 const slide=add('<label>'+L('军乐音量','Band volume')+' <input type="range" min="0" max="100" value="'+Math.round(100*(S.bandLevel??.24))+'"></label>').querySelector('input')
 slide.oninput=()=>{S.bandLevel=+slide.value/100;save();playBand()}
 btn('Historical notes',historyNotes)
 btn('Reset hidden collectible',()=>{
  show('Reset hidden collectible?','bag','<p>Only this hidden discovery will be returned to the world. Your other items, money, relationships and journal stay unchanged.</p>')
  btn('Return the collectible',()=>{S.done=S.done.filter(id=>id!==laundryKey);delete S.bag[laundryItem];G.showLaundry(true);save();settings();toast('Hidden collectible reset.')}).classList.add('hot')
  btn('Cancel',settings)
 },has(laundryKey)?'Collected':'Available',!has(laundryKey)&&!qty(laundryItem))
 btn('Start a new walk',()=>{show('New walk?','book','<p>This clears the current walk, including your photographs, journal and achievements.</p>');btn('Keep playing',close);btn('Clear and restart',()=>{meal=null;faces.bite(null);companions.dismiss();resetDates();protectedSave=false;S=init();S.calendarVersion=1;life.data();G.showLaundry(true);roam.reset(S.time);worn=outfitFor(S);book.reset();album=[];try{localStorage.removeItem('shorePhotos')}catch{}resetView();close()})})
 add('<p class="note">'+(canSave?'Progress saves automatically in this browser.':'Storage unavailable. Progress lasts for this session.')+'</p>');btn('Resume',close)
 btn(L('开发日志','Development Changelog'),()=>development(show,add),'V'+latestRelease)
}
function historyNotes(){
 historyLinks({show,add,date:service(S).d})
 if(S.lastNight)add('<div class="row noTranslate">'+L('上次夜间睡眠','Last night’s sleep')+' · '+Math.floor(S.lastNight.minutes/60)+' h '+S.lastNight.minutes%60+' min · '+L('醒来心情 ','Waking mood ')+S.lastNight.woke+'</div>')
 add('<p class="note noTranslate">'+L('熬夜赶路、天冷下雨、体力不足时勉强跑步，心情都会掉得更快。低于 35 时暂时不能改表情、逗人或装哭。','Walking late at night, rough weather, running and fatigue cost extra mood. Below 35, teasing, pretend tears and expression changes are unavailable.')+'</p>')
 btn('Inspect uniform',uniform);btn('Back to settings',settings)
}
const ui={map,stats,piano,book:journal,bag,camera:photo,gear:settings,time}
for(let el of document.querySelectorAll('[data-ui]'))el.onclick=()=>{sound();ui[el.dataset.ui]()}
modal.addEventListener('cancel',e=>{e.preventDefault();backPage()})
modal.onclick=e=>{if(e.target==modal)backPage()}
function action(){
 if(S.seat)return stand()
 if(collectLaundry())return
 if(near&&distance(near)<2.18)interact(near)
 else{let a=points.filter(p=>!p.hidden&&p.deck==!!S.ship).sort((a,b)=>distance(a)-distance(b))[0];if(distance(a)<9)go(a);else map()}
}
$('action').onclick=()=>{if(goal){stop();toast('Walk cancelled')}else action()}
let saluteUntil=0
function salute(){
 if(S.seat)return
 saluteUntil=performance.now()+1750
 toast(L('敬礼。','Salute.'))
}
const playBand=band(()=>!street.dining&&!S.ship&&!S.inPotsdam&&!cafe.active&&!messRoom.active&&!cabinRoom.active&&!service(S).voyage&&service(S).d<'1914-08-01'&&S,()=>modal.open)
const quick={o:inspectModel,i:filters,h:planner.open,g:salute,u:life.moment,v:()=>S.ship?ashore():board(),l:full,t:time,n:()=>book.open(),k:piano,x:()=>faces.edit(),m:map,j:journal,b:bag,p:photo,c:stats,f:resetView,e:action,escape:settings,' ':action}
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase()
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(modal.open){if(leaveInstrument)return;if(['m','j','b','p','c','n','t','l','v','y'].includes(k)&&!e.target.matches('input,select,textarea,[contenteditable]')&&!e.repeat){e.preventDefault();close()}return}
 if(k==='y'){e.preventDefault();if(!e.repeat)awards.open();return}
 if(k==='i'){e.preventDefault();if(!e.repeat)filters();return}
 if(messRoom.active&&!['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','shift'].includes(k)){
  if(k==='tab'||e.target.tagName==='BUTTON'&&(k==='enter'||k===' '))return
  e.preventDefault();if(!e.repeat)messRoom.key(k);return
 }
 if(cabinRoom.active&&!['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','shift'].includes(k)){
  if(k==='tab'||e.target.tagName==='BUTTON'&&(k==='enter'||k===' '))return
  e.preventDefault();if(!e.repeat)cabinRoom.key(k);return
 }
 if(cafe.active&&!['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k)){
  if(k=='tab'||e.target.tagName=='BUTTON'&&(k=='enter'||k==' '))return
  e.preventDefault();if(!e.repeat)cafe.key(k);return
 }
 if(quick[k]){e.preventDefault();if(!e.repeat){if(!['e',' ','g'].includes(k))sound(465,.06,.035);quick[k]()}return}
 if(['w','a','s','d','q','r','arrowleft','arrowright','arrowup','arrowdown','shift'].includes(k)){
  e.preventDefault();keys[k]=1
  if(!['q','r','shift'].includes(k)){route=[];goal=null}
 }
})
window.onkeyup=e=>delete keys[e.key.toLowerCase()]
window.onblur=()=>{stop();save()}
window.addEventListener('pagehide',save)
let drag=null;const cv=$('world'),stick=$('stick')
cv.onpointerdown=e=>{if(e.button!==0)return;cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,S.yaw,S.pitch]}
cv.onpointermove=e=>{if(!drag)return;S.yaw=drag[2]-(e.clientX-drag[0])*.006;S.pitch=clamp(drag[3]+(e.clientY-drag[1])*.004,S.seat?.22:.36,S.seat?.49:1.16)}
cv.onpointercancel=()=>drag=null
cv.onpointerup=e=>{
 if(!drag)return
 if(Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
  if(!S.ship&&!has(laundryKey)&&G.hitLaundry(e.clientX,e.clientY)){
   if(!collectLaundry()){
    go({x:laundrySpot.approachX,z:laundrySpot.approachZ},true)
    hiddenWalk=true
   }
   drag=null;return
  }
  let a=G.project(S.x,0,S.z),b=G.project(S.x+Math.cos(S.yaw),0,S.z-Math.sin(S.yaw)),unit=b[0]-a[0]
  let U=(e.clientX-a[0])/unit,V=(e.clientY-a[1])/unit/Math.sin(S.pitch)
  if(companions?.active){
   const a=companions.active.a,o=G.project(a.x,0,a.z)
   if(Math.abs(o[0]-e.clientX)<unit*.52&&e.clientY<=o[1]&&e.clientY>o[1]-unit*a.sz){companionMenu();drag=null;return}
  }
  let p=points.find(p=>{if(p.hidden||p.deck!=!!S.ship)return false;let o=G.project(p.x,0,p.z);return p.kind&&Math.abs(o[0]-e.clientX)<unit*.58&&e.clientY<=o[1]&&e.clientY>o[1]-unit*2})
  if(p&&(p.tag==='star'||p.id==='boat'))go({x:p.x,z:p.z},true)
  else if(p)go(p)
  else if(Math.abs(U)<.55&&V<.1&&V>-2.15/Math.sin(S.pitch))stats()
  else go({x:S.x+U*Math.cos(S.yaw)+V*Math.sin(S.yaw),z:S.z-U*Math.sin(S.yaw)+V*Math.cos(S.yaw)},true)
 }
 drag=null
}
cv.onwheel=e=>{e.preventDefault();S.zoom=clamp(S.zoom*Math.exp(-e.deltaY*.001),.66,1.9)}
stick.onpointerdown=e=>{stop();stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return;let r=stick.getBoundingClientRect(),u=e.clientX-r.x-56,v=e.clientY-r.y-56,n=Math.max(34,Math.hypot(u,v));joy=[u/n,v/n];stick.firstChild.style.transform='translate('+joy[0]*35+'px,'+joy[1]*35+'px)'}
stick.onlostpointercapture=stick.onpointercancel=()=>{joy=[0,0];stick.firstChild.style.transform=''}
let last=0,then=0,fps=0,modalFrame=-Infinity,modalMode=''
let walkers=[
 [-12,1.2,'deckhand',3.4],[16,7.5,'porter'],[-5,12.5,'visitor'],[21,5.7,'lookout'],[-22,-.8,'clerk'],
 [-22,30.7,'retiree',7.1],[-11,27.25,'visitor',5.3],[10,31.05,'porter',5.2],
 [20.5,27.2,'traveller',6.5],[23,30.7,'signalman',4.6],[-10,33.42,'clerk',4.1]
].map(([x,z,k,radius=2.2])=>({a:G.add(k,x,z),x,z,radius}))
const sin=Math.sin,cos=Math.cos
const atmospheric=$('atmosphere'),rainCtx=atmospheric.getContext('2d')
let lastAtmos=-Infinity
function paintWeather(w,t,indoors){
 atmospheric.hidden=indoors||!['rain','snow'].includes(w.key)
 if(atmospheric.hidden)return
 if(t-lastAtmos<70)return
 lastAtmos=t
 const W=Math.min(420,Math.round(innerWidth/3)),H=Math.max(120,Math.round(W*innerHeight/innerWidth))
 if(atmospheric.width!==W||atmospheric.height!==H){atmospheric.width=W;atmospheric.height=H}
 rainCtx.clearRect(0,0,W,H);rainCtx.fillStyle=w.key==='snow'?'#f8fcf2b5':'#d6e6ed59'
 for(let i=0;i<104;i++){const x=(i*73+Math.floor(t*.021)+W)%W,y=(i*137+Math.floor(t*(w.key==='snow'?.022:.13)))%H
  if(w.key==='snow')rainCtx.fillRect(x+Math.round(Math.sin(t*.001+i)*3),y,i%4===0?2:1,i%4===0?2:1);else{rainCtx.fillRect(x,y,1,4);rainCtx.fillRect(x-1,y+4,1,3)}}
}
function tick(t){
 const dt=Math.min(.23,(t-last)*.001);last=t
 if(modal.open){
  // Finish the approaching step when a dialogue opens. The clock and position stay
  // paused, but the standing character can continue the same gesture behind a dialogue.
  const chatting=modal.classList.contains('conversation')||modal.classList.contains('emotions')
  if(!cabinRoom.active&&!cafe.active&&!messRoom.active&&(modalMode!==mode||modalFrame===-Infinity||chatting&&t-modalFrame>=115)){
   const exp=expression(S)?.name||(S.energy<18?'Tired':'Calm'),held=S.hand||''
   const pose=S.seat||held?(S.seat?'seat3d':'go')+':'+held+':0':faces.idle(t,exp)
   G.hero.face(S.seat?seatedDirection():lastDir,0,t%4900<135,exp,pose,worn,expression(S)?.v?.[7]||0,expression(S)?.v)
   G.hero.bob=0;G.hero.seated=S.seat?.id||null;G.hero.seatMate=S.seat?.guest&&S.seat.guest===companions.id?companions.active.a:null;G.hero.hideSilhouette=!!S.seat;G.frame(S.x,S.z,S.yaw,S.pitch,S.zoom,t/1000,darkness(),life.weather())
   modalFrame=t;modalMode=mode
  }
  requestAnimationFrame(tick);return
 }
 modalFrame=-Infinity;modalMode=''
 advance(dt/6);syncWorld()
 if(S.time>=360&&S.dayWishes?.day!==S.day)listen(S,life.weatherKey(),life.seasonKey())
 if(S.cryScene)nights.breakdown();if(!modal.open)historyBook.tick();if(!modal.open)fest.tick();if(!modal.open&&!goal&&!route.length&&!cabinRoom.resting)nights.tick();if(modal.open){requestAnimationFrame(tick);return}
 if(t>nextNote&&!goal&&!route.length&&!meal&&!S.hand&&!cafe.active&&!messRoom.active&&!cabinRoom.active&&!companions.id){
  nextNote=t+45000
  const note=interval(S,life.weatherKey());if(note){log(note);toast(note);save()}
 }
 ambient(S,t,cafe.active?'cafe':cabinRoom.active?'cabin':messRoom.active?'mess':'',modal.open||goal||route.length||S.hand||meal||S.companion?.mode==='hand'||t<saluteUntil||S.onWatch||S.cryMinutes>0||cabinRoom.resting||joy.some(Boolean)||Object.values(keys).some(Boolean),!!S.lastOwnedBook&&qty(S.lastOwnedBook),life.weatherKey())
 const weather=life.update(t,!goal&&!route.length);paintWeather(weather,t,cafe.active||cabinRoom.active||messRoom.active)
 G.setNpcCap(npcCap(S.day),worn.officerRank);roam.tick(dt,t,S.time,S.yaw,S,goal||(cafe.active&&S.coffee?.pair?get(S.coffee.guest||'officer'):null),cabinRoom.active||cafe.active||messRoom.active,companions.id)
 friends.tick(dt,cabinRoom.active||cafe.active||messRoom.active,!goal&&!route.length,companions.id)
 if(t-then>2200){then=t;save()}
 if(messRoom.active){messRoom.tick(t,dt,keys);requestAnimationFrame(tick);return}
 if(cabinRoom.active){cabinRoom.tick(t,dt,keys);requestAnimationFrame(tick);return}
 if(cafe.active){cafe.tick(t,dt,keys);requestAnimationFrame(tick);return}
 if(!modal.open){
  if(S.seat&&(joy.some(Boolean)||['a','s','d','w','arrowleft','arrowright','arrowdown','arrowup'].some(k=>keys[k])))stand()
  S.yaw+=((keys.r||0)-(keys.q||0))*dt*1.85
  let u=joy[0]+(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),v=joy[1]+(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)
  let dx=cos(S.yaw)*u+sin(S.yaw)*v,dz=-sin(S.yaw)*u+cos(S.yaw)*v,ox=S.x,oz=S.z
  let running=(keys.shift||Math.hypot(...joy)>.97)&&S.energy>=10&&S.companion?.mode!=='hand',travel=dt*(running?4.85:2.38)
  if(route.length){
   while(route.length&&travel>0){
    let [x,z]=route[0],d=dist(x,z)
    if(d<=travel){S.x=x;S.z=z;travel-=d;route.shift()}
    else{S.x+=(x-S.x)*travel/d;S.z+=(z-S.z)*travel/d;travel=0}
   }
  }else{
   let chunks=Math.ceil(travel/.18)||1,mult=travel/Math.max(1,Math.hypot(u,v))/chunks;for(let j=0;j<chunks;j++){
   if(open(S.x+dx*mult,S.z))S.x+=dx*mult
   if(open(S.x,S.z+dz*mult))S.z+=dz*mult}
  }
  dx=S.x-ox;dz=S.z-oz
  let moved=Math.hypot(dx,dz)
  if(moved>.0001){
   let a=dx*cos(S.yaw)-dz*sin(S.yaw),b=dx*sin(S.yaw)+dz*cos(S.yaw)
   // A small dead band stops a diagonal walk from flickering between two views.
   let horizontal=lastDir=='left'||lastDir=='right'
   lastDir=Math.abs(a)>Math.abs(b)*(horizontal?.87:1.15)?a<0?'left':'right':b<0?'back':'front'
   // One shoe lands every four frames. Advance by distance even on a slow device.
   let next=walk+4*moved/(running?1.48:1.14)
   if(Math.floor(next/4)!=Math.floor(walk/4))sound(98+Math.random()*25,.057,.025,'triangle')
   walk=next%8;S.dist+=moved;(S.walked??={})[S.day]=(S.walked[S.day]||0)+moved
   S.energy=clamp(S.energy-moved*(running?(S.mood>=80?.27:.42):.058)*(weather.key==='rain'||weather.key==='wind'?1.12:1))
   const was=low(S)
   S.mood=clamp(S.mood-walkCost(S,moved,weather.key,running))
   if(!was&&low(S)){S.expression={name:'Calm'};faces.animate();toast(L('心情低落。歇会儿，听首曲子吧。','Low spirits. Take a break or listen to music.'))}
   advance(moved*.16)
  }else{
   walk=walk>=4?6:2
   S.energy=clamp(S.energy+(S.dist>0?.074*dt:0))
  }
  let moving=moved>.0001,frame=moving?1+Math.floor(walk)+(running?8:0):0
  let exp=expression(S)?.name||(S.energy<18?'Tired':'Calm')
  if(meal&&t-meal.since>2250){meal=null;faces.calm()}
  let held=meal?.item||S.hand||'',level=meal?levelAt(t-meal.since):0
  faces.bite(meal?{item:held,level}:null)
  const company=companions.tick(dt,t,dx,dz,lastDir)
  if(moving&&companions.id){
   const id=companions.id,r=life.data().relations[id],a=companions.active.a
   if(r&&Math.hypot(a.x-S.x,a.z-S.z)<3.5){
    if(r.walkDay!==S.day){r.walkDay=S.day;r.todayWalk=0}
    const mark=Math.floor((r.todayWalk||0)/15)
    r.todayWalk=(r.todayWalk||0)+moved
    if(mark<5&&Math.floor(r.todayWalk/15)>mark&&relation(id,'stroll'+mark,1,'A walk together · '+area()+'.'))save()
   }
  }
  const readingPose=idleFrame(t)?.startsWith('go:book')&&!held&&!meal
  let pose=S.seat&&readingPose?'seat3d:book:0.4':S.seat||held?(S.seat?'seat3d':'go')+':'+held+':'+level:company.hand?'hold'+(company.hand>0?'Right':'Left'):moving?'still':faces.idle(t,exp)
  if(!S.seat&&t<saluteUntil)G.hero.face('front',frame,false,exp,'salute',worn,0,expression(S)?.v)
  else G.hero.face(S.seat?seatedDirection():lastDir,frame,t%4900<135||level>.95,exp,pose,worn,expression(S)?.v?.[7]||0,expression(S)?.v)
  for(let [index,p] of points.entries())if(!p.hidden&&p.a&&distance(p)<12&&!roam.tracked(p)&&companions.id!==p.id){
   let u=t+index*579
   if(p.id=='dog'){
    let d=distance(p),friendly=S.pup?.love,dogMode=d<2.5&&friendly?'happy':S.pup?.last=='rest'&&d>3?'rest':d<4?'sit':'watch'
    p.a.face('left',Math.floor(u/(friendly&&d<3?95:235))%8,u%3900<155,'Calm',dogMode)
    continue
   }
   if(p.id.startsWith('duty')||['sailor','fish','news','stamp'].includes(p.id)){
    const origin=anchors.get(p.id),phase=u*.00055,dx=Math.cos(phase)*.72*dt
    const x=p.x+dx,z=p.z+Math.sin(phase*2)*.28*dt
    const moving=goal!==p&&distance(p)>2.5&&Math.abs(x-origin.x)<1.65&&Math.abs(z-origin.z)<.8&&open(x,z)
    if(moving){p.a.x=p.x=x;p.a.z=p.z=z}
    p.a.face(moving?(dx*cos(S.yaw)>0?'right':'left'):'front',moving?Math.floor(u/160)%8:0,u%4800<140)
   }else p.a.face(p.a.dir,0,u%4800<140)
   p.a.sp.material.rotation=0
  }
  if(!route.length&&hiddenWalk){hiddenWalk=false;collectLaundry()}
  if(!route.length&&goal){let p=goal;goal=null;if(distance(p)<2.13){clearTimeout(notice);$('toast').style.opacity=0;interact(p)}}
  for(let [i,w] of walkers.entries()){
   w.a.sp.visible=w.a.sh.visible=!uprising(weather.date)
   if(!w.a.sp.visible)continue
   const pace=.84+(i%4)*.13,phase=t*.001*pace/w.radius+i*2.8
   const a=sin(phase),moving=Math.abs(a)<.95
   w.a.bob=moving?.036*Math.abs(sin(t*.007*pace)):0
   w.a.x=w.x+Math.max(-1,Math.min(1,a/.95))*w.radius
   w.a.z=w.z+(i>=5?.18*sin(phase*2):0)
   w.a.face(moving?(cos(phase)*cos(S.yaw)>0?'right':'left'):'front',moving?Math.sign(sin(t*.007*pace)):0,(t+i*614)%4510<135)
  }
  {
   for(const a of [...(S.ship?[]:walkers.map(w=>w.a)),...points.filter(p=>!p.hidden&&p.deck===!!S.ship&&p.a).map(p=>p.a)]){
    if(!['captain','hagedorn','officer','sailor','boat','lookout','deckhand','signalman','boatswain','engineer','rounds'].includes(a.kind))continue
    const d=Math.hypot(a.x-S.x,a.z-S.z)
    if(d<4.8&&t<saluteUntil&&a.replied!==saluteUntil){a.replied=saluteUntil;a.salute=t+1640}
    else if(d<2.8&&t>(a.again||0)){a.salute=t+1230;a.again=t+24000}
    const stride=Math.hypot(a.x-(a.saluteX??a.x),a.z-(a.saluteZ??a.z))
    a.saluteX=a.x;a.saluteZ=a.z
    if(t<a.salute)a.face('front',stride>.00001?1+Math.floor(t/115)%8:0,false,'Calm','salute')
   }
  }
  near=points.filter(p=>!p.hidden&&p.deck==!!S.ship).sort((a,b)=>distance(a)-distance(b)).find(a=>distance(a)<2.18)
  const msg=goal?'Cancel walk':S.seat?'':near?'<kbd>E</kbd>'+pointName(near):''
  const key=goal||!near||S.seat?null:near.id==='ladder'&&service(S).voyage?'chart':near.id
  markAction($('action'),key,street.itemArt)
  $('action').hidden=!msg;if(msg!==lastActionPrompt){lastActionPrompt=msg;$('action').innerHTML=msg;hud()}
  if(++fps%10==0)hud()
 }
 G.hero.bob=0;G.hero.seated=S.seat?.id||null;G.hero.seatMate=S.seat?.guest&&S.seat.guest===companions.id?companions.active.a:null;G.hero.hideSilhouette=!!S.seat;G.frame(S.x,S.z,S.yaw,S.pitch,S.zoom,t/1000,darkness(),life.weather())
 const markers=[]
 for(let p of points){
  if(p.hidden||p.deck!=!!S.ship||S.seat){p.pin.hidden=true;continue}
  let pos=G.project(p.x,0,p.z),d=distance(p),unit=G.project(p.x+cos(S.yaw),0,p.z-sin(S.yaw))[0]-pos[0]
  p.pin.hidden=d>(p.kind?8.2:5.6)||Math.abs(pos[0]-innerWidth/2)<unit*.65&&pos[1]-unit*(p.kind?2:.9)>innerHeight/2-unit*.8&&pos[1]-unit*(p.kind?2:.9)<innerHeight/2+unit
  if(p.pin.hidden)continue
  if(p.id=='officer'&&has('signal')&&p.tag=='quest'){p.pin.replaceChildren(icon('talk'));p.tag='talk'}
  const x=pos[0],base=pos[1]-(p.kind?p.a.sz+.04:1.35)*unit
  let y=base
  while(markers.some(m=>Math.abs(x-m.x)<34&&Math.abs(y-m.y)<34))y+=base<100?34:-34
  markers.push({x,y})
  p.pin.style.left=x+'px';p.pin.style.top=y+'px'
 }
 $('loading').hidden=true;requestAnimationFrame(tick)
}

syncWorld();hud();if(S.inPotsdam)home();if(S.coffee&&!modal.open)cafe.resume();tick(0)
if(fresh&&!modal.open)welcome()
function welcome(){
 $('loading').hidden=true
 show(L('初到威廉港','First shore leave'),'anchor','<p>'+L('点气泡，他会自己走过去。想随便逛逛，用方向键或左下角的摇杆。拖动画面可以转身。','Tap a marker to walk over, or explore with the arrow keys or thumbstick. Drag to turn the view.')+'</p><p>'+L('点左上角头像可以调表情。想找地方就翻地图，想记点什么就打开日志。','Tap the portrait to change his expression. Try the map for directions or the journal to jot down a thought.')+'</p>')
 menuHere=welcome
 btn(L('去走走','Take a walk'),close).classList.add('hot')
 btn('简体中文 / English',()=>interfacePrefs(close))
}
