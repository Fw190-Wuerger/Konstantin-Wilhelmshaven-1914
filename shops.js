import {observe,bubble,personal as moodNow} from './personal.js'
import {laundryItem,laundryArt} from './laundry.js'
import {personal} from './insignia.js'
import {mealKind} from './kitchen.js'
import {paper} from './art.js'
import {printArt,roomArt,trainFrame,keepsakeArt,shopScene} from './highstreet-art.js'
import {illustratedRow,provisions} from './menu.js'
import {people,seasonAt} from './life.js'
import {language,localize} from './zh.js'
import {boutique,editionArt} from './bookstore-art.js'
import {available,service} from './service.js'
import {speak,linesDE} from './speech.js'
import {food} from './parlour.js'
import {levelAt} from './routine.js'
import {recordPlayer,hotelRecordings,recordings} from './record-player.js'
const L=(zh,en)=>language()==='zh-CN'?zh:en
Object.assign(linesDE,{
 '“I nearly chose the same thing. May I try a little?”':'„Beinahe hätte ich dasselbe bestellt. Darf ich einmal kosten?“',
 '“The sole is excellent today, Falkensee.”':'„Die Seezunge ist heute ausgezeichnet, Falkensee.“',
 '“Another cup, Falkensee?”':'„Noch eine Tasse, Falkensee?“',
 '“I put the milk on your side.”':'„Ich habe die Milch auf Ihre Seite gestellt.“',
 '“Keep that corner. It has the most caramel.”':'„Nehmen Sie das Eckstück. Da ist am meisten Karamell dran.“'
})
const prints=['North Sea regatta','The swing bridge','Light on the coast','Bremen rooftops','Milk coffee','Moon over the Jade']
const library=[
 ['Theodor Storm','Der Schimmelreiter','The boy studies the dikes and tries to understand the water. Konstantin makes a little sketch of the coast in the margin.'],
 ['Jules Verne','Zwanzigtausend Meilen unter dem Meer','He turns back to the description of the library on board the Nautilus. One day, he thinks, he would like a cabin with room for more books.'],
 ['Annette von Droste-Hülshoff','Gedichte','He reads a few lines of Der Knabe im Moor. For the rest of the afternoon he can hear the rhythm of the poem in his footsteps.'],
 ['Heinrich Heine','Buch der Lieder','A dried cornflower slips out from between two poems. He keeps it between the same pages.'],
 ['Miguel de Cervantes','Don Quijote de la Mancha',L('西班牙语小说 · 书页翻到风车那一章。','Spanish novel · The chapter with the windmills.')],
 ['José de Espronceda','Canción del pirata',L('西班牙语诗集 · 一首海盗的歌。','Spanish verse · The pirate’s song.')],
 ['Heinrich Hertz','Untersuchungen über die Ausbreitung der elektrischen Kraft',L('专业书 · 电波实验与插图。','Technical studies · Experiments on electromagnetic waves.')],
 ['Frédéric Chopin','Nocturnes · Op. 9',L('钢琴谱 · 夜曲三首。','Piano score · Three nocturnes.')],
 ['J. S. Bach','Das Wohltemperierte Klavier I',L('钢琴谱 · 前奏曲与赋格。','Keyboard score · Preludes and fugues.')]
]
export const windowBook=s=>library[Math.abs(s.day)%library.length]
const keepsakes=['Brass compass charm','Enamel anchor pin','Painted wooden lighthouse','Jade Bay postcard set','Porcelain coffee cup','Pressed flower bookmark','Ship in a bottle','Brass pencil holder']
const musicGifts=['Blank music manuscript','Decorated record sleeve','Pitch pipe']
const editions=['Porcelain blossom brooch','Painted folding fan','Copper maple leaf','Red wool scarf','Straw Christmas star','Lucky horseshoe','Birthday parcel']
export function seasonalShelf(s){
 const md=service(s).d.slice(5),season=s.life?.season
 const idx=['spring','summer','autumn','winter'].indexOf(season&&season!=='auto'?season:seasonAt(s.day))
 const list=[Math.max(0,idx)]
 if(md>='12-20'&&md<='12-26')list.push(4)
 if(md==='12-31'||md==='01-01')list.push(5)
 if(md==='01-21')list.push(6)
 return list
}
const menus=[
 [['Buttered roll & honey','roll',14],['Soft egg with chives','egg',18],['Westphalian ham on rye','ham',26],['Apple porridge','porridge',19],['Smoked trout & toast','troutToast',36],['Gooseberry preserves','jam',12],['Curd cheese & pears','pears',22],['Herb omelette','omelette',32],['Warm currant bun','bun',18],['Soft pretzel & butter','pretzel',14],['Kipper with lemon','lemonKipper',34],['Buckwheat pancakes','pancakes',28]],
 [['Clear beef broth','broth',20],['Pea soup & croutons','pea',24],['Braised beef & red cabbage','beef',69],['Lemon sole in brown butter','sole',64],['Pike-perch with dill','pike',65],['Parsley potatoes','potato',17],['Bremen chicken ragout','ragout',52],['Pickled herring & apple','pickled',30],['Asparagus with butter','asparagus',38],['Mushroom vol-au-vent','mushroom',43],['North Sea shrimp on rye','shrimp',46],['Cucumber salad','cucumber',16]],
 [['Consommé with dumplings','consomme',22],['Celeriac soup','celeriac',24],['Roast duck & apples','duck',95],['Venison with lingonberries','venison',94],['Fillet of sole & potato purée','soleMash',78],['Lobster with herb butter','lobster',120],['Trout with almonds','almonds',75],['Viennese cutlet','cutlet',82],['Cauliflower gratin','gratin',38],['Spinach & poached eggs','spinach',32],['Potatoes in cream','creamed',28],['Cheese board & dark bread','cheese',29]]
]
const sweets=[['Vanilla mille-feuille','vanillaSlice',34],['Blackcurrant cream torte','berryTorte',38],['Chocolate soufflé','souffle',43],['Pear tart with almonds','pearTart',30],['Rote Grütze & cream','grutze',21],['Marzipan petit fours','petits',26],['Caramel custard','custard',28],['Chocolate truffle slice','truffle',35]]
const drinks=[['East Frisian tea with cream','frisian',20],['Coffee with extra milk','milk',25],['Strong black coffee','strong',20],['Hot chocolate','cocoa',30],['Apple spritzer','spritzer',15],['Table water','tableWater',0]]
const housePastry=[['Honeyed pear & quark','quark',24],['Warm plum cake','plum',31],['Baked apple with almonds','baked',38]]
const houseDrink=[['Spiced milk','spice',16],['Lemon barley water','barley',12],['Linden blossom tea','linden',18]]
const daily=[['Jade Bay almond crown','crown',47],['Bremen coffee cream torte','mocha',49],['Hazelnut parfait','parfait',42],['Hot apple dumpling','dumpling',39],['Rosewater meringue','meringue',40],['Walnut caramel slice','walnut',38],['Chocolate cherry gateau','gateau',46]]
for(const [n,k,c] of [...sweets,...daily])provisions[n]=[k,'cake',c,[10,12,10]]
// Remap unserved dishes from older saves by their stable English names.
const recipes=new Map([...menus.flat(),...daily,...sweets,...drinks,...housePastry,...houseDrink].map(([n,k])=>[n,k]))
for(const [name,id] of recipes)if(!provisions[name]){
 const kind=mealKind(id)
 provisions[name]=[id,kind==='savoury'?'fish':kind,0,kind==='cup'?[5,10,6]:kind==='cake'?[9,12,10]:[7,30,20]]
}
export const serviceAt=t=>t<360||t>=1320?-1:t<660?0:t<1020?1:2
export const navalStock=[
 ['Fleet lithograph','舰队石印海报',24,'三座烟囱的剪影映在落日里。','Three funnels stand out against a setting sun.'],
 ['Kiel regatta poster','基尔帆船赛海报',22,'红色三角旗，白帆。','A red pennant over white sails.'],
 ['Illustrated naval gazette','海军画报',8,'折页上印着舰艇识别图。','A foldout identifies the ships by silhouette.'],
 ['Pewter battlecruiser','锡制战列巡洋舰模型',85,'木座下有一行手刻的舰名。','A ship’s name is cut into the wooden base.'],
 ['Enamel cap tally pin','珐琅帽带别针',31,'黑底金字。','Gilt lettering on black enamel.'],
 ['Jade signal mug','亚德湾信号旗杯',37,'两面小旗之间画着一只锚。','An anchor between two signal flags.']
]
function navalArt(i){
 const {b,f,l,o,c}=paper(36,30),cream='#ffe5ab',ink='#25293b',red='#b5463d',sea='#51929a'
 if(i<3){
  b(cream,8,1,20,28);b(ink,10,3,16,3);b(i===2?'#dabd94':sea,10,7,16,16);b(red,12,25,12,1)
  if(i===2){for(let j=8;j<23;j+=3){b(ink,10,j,7,1);b(ink,19,j,6,1)}}
  else{o(red,19,14,6);if(i===1)f(cream,11,19,20,8,20,19);else for(let x of [14,18,22])b(ink,x,13,2,6);b(ink,11,19,14,2)}
 }else if(i===3){
  b('#885544',2,23,32,4);b(cream,8,24,18,1);f('#acbbc1',1,16,34,16,30,21,6,21);b('#707989',7,13,21,3);for(let x of [12,17,22])b(cream,x,8,3,6);l(cream,7,4,7,15);l(cream,7,4,31,16)
 }else if(i===4){b(cream,2,9,32,12);b(ink,3,10,30,10);for(let j=6;j<30;j+=3)b(cream,j,13,2,3+j%2)}
 else{o(cream,26,15,7);o(ink,26,15,4);b(cream,5,5,20,20);b(sea,5,7,20,2);b(red,6,11,4,4);b(red,20,11,4,4);l(ink,15,11,15,21);l(ink,12,14,18,14);l(ink,11,18,15,21);l(ink,19,18,15,21)}
 return c
}
export function highStreet(api){
 function navalShelf(){
  if(!service(state()).d.startsWith('1914'))return
  btn(L('1914 限定 · 海军印刷品与纪念品','1914 · Naval prints and keepsakes'),function browse(){
   show(L('海军纪念品','Naval keepsakes'),'bag')
   for(const [n,zh,cost] of navalStock)btn(L(zh,n),()=>{if(state().cash<cost)return;give(n);adjust(1,0,-cost,2);save();browse()},'× '+qty(n)+' · '+money(cost)+' M',state().cash<cost).prepend(itemArt(n))
  }).prepend(navalArt(3))
 }
 const {state,show,add,btn,close,clock,save,give,qty,adjust,record,finish,money,progress,relation,get,toast,eat,go,personName,darkness,book,faces,known}=api
 const guestList=()=>people.filter(([id])=>id!=='dog'&&available(state(),id)&&known(id))
 const special=()=>daily[(state().day%7+7)%7]
 let sample=null,hotelPlayer=null,hotelActive=false,musicPanel=null,status
 const musicEnabled=()=>state().hotelMusic!==false
 function reportMusic(v){
  status=v
  if(!musicPanel?.isConnected)return
  musicPanel.querySelector('strong').textContent=v.track?.title||'Restaurant music'
  musicPanel.querySelector('small').textContent=v.track?.detail||''
  musicPanel.querySelector('[data-toggle]').classList.toggle('playing',!!v.playing)
  musicPanel.querySelector('[data-toggle]').textContent=v.playing?'Pause music':'Play music'
 }
 function hotelMusic(){
  musicPanel=add('<div class="hotelMusic"><div><strong></strong><small></small></div><button data-toggle>Play music</button><button data-next>Next piece</button><button data-programme>Programme</button></div>')
  hotelPlayer??=recordPlayer({playlist:hotelRecordings,volume:.20,read:musicEnabled,write:v=>{state().hotelMusic=v;save()},display:reportMusic})
  if(!hotelActive){hotelActive=true;hotelPlayer.enter()}else if(status)reportMusic(status)
  musicPanel.querySelector('[data-toggle]').onclick=()=>hotelPlayer.toggle()
  musicPanel.querySelector('[data-next]').onclick=()=>hotelPlayer.next()
  musicPanel.querySelector('[data-programme]').onclick=()=>{
   let list=musicPanel.nextElementSibling
   if(list?.classList.contains('hotelProgramme')){list.remove();return}
   list=document.createElement('div');list.className='hotelProgramme';musicPanel.after(list)
   for(const track of hotelRecordings)btn(track.title,()=>{hotelPlayer.select(track);list.remove()},track.detail,false,list)
  }
 }
 function stopHotelMusic(){if(sample){sample.leave();sample=null}if(hotelActive){hotelActive=false;hotelPlayer.leave()}musicPanel=null}
 function giftButton(n,i,cost,again){
  const row=btn(n,()=>{give(n);adjust(2,0,-cost,2,'Gift');again()},(qty(n)?qty(n)+' owned · ':'')+money(cost)+' M',state().cash<cost)
  row.classList.add('giftRow');row.prepend(itemArt(n))
  return row
 }
 function shopArt(which,label,zones=[]){
  const image=boutique(which,state(),darkness()>.5)
  image.setAttribute('aria-label',label)
  image.style.cssText='max-height:none;height:auto;filter:var(--scene,none)'
  const wrap=add('<div></div>')
  wrap.style.cssText='width:min(100%,86vh);margin:auto'
  wrap.append(image)
  if(zones.length){
   image.style.cursor='pointer'
   image.onclick=evt=>{
    const box=image.getBoundingClientRect(),u=344*(evt.clientX-box.left)/box.width,v=154*(evt.clientY-box.top)/box.height
    const hit=zones.find(([x,y,w,h])=>u>=x&&u<x+w&&v>=y&&v<y+h)
    if(hit)hit[4]()
   }
  }
  return image
 }
 function shopPreview(){
  shopArt('music',L('乐器店里摆着一架立式钢琴，一把大提琴靠在唱片柜旁。','An upright piano, a cello and shelves of records.'))
 }
 function audition(back){
  show(L('试听唱片','Listening room'),'piano','',true)
  shopPreview()
  const line=add('<p class="note" aria-live="polite"></p>')
  line.textContent=L('唱针搁在一旁。挑一张试试。','The needle is off the groove. Choose a record to try.')
  let enabled=false
  const toggle=btn('Pause music',()=>sample?.toggle())
  toggle.disabled=true
  const player=sample=recordPlayer({playlist:recordings,volume:.20,read:()=>enabled,write:v=>{enabled=v},display:v=>{
   if(!line.isConnected||!enabled&&!v.track)return
   toggle.textContent=v.playing?'Pause music':'Play music'
   if(!toggle.disabled)line.textContent=v.blocked?L('唱片没放起来，再按一下播放。','Press play to try again.'):localize(v.track?.title||'')
  }})
  player.enter()
  const featured=recordings[Math.abs(Math.floor(state().day/7))%recordings.length]
  for(const track of [featured,...recordings.filter(r=>r!==featured)].filter(Boolean)){
   const row=btn(track.title,()=>{
    toggle.disabled=false
    player.select(track)
    for(const el of row.parentNode.querySelectorAll('.disc'))el.classList.toggle('hot',el===row)
   },(track===featured?L("本周推荐 · ","This week · "):"")+track.detail)
   row.classList.add('disc')
  }
  btn('Back to the music shop',back);btn('Leave',close)
 }
 function musicShop(play,back){
  show('Music shop','piano','<p>Sheet music, records and small musical keepsakes.</p>',true)
  const listen=()=>audition(()=>musicShop(play,back))
  shopArt('music',L('点钢琴试弹，点唱片柜试听。','Tap the piano to play or the record cabinet to listen.'),[[12,38,165,109,play],[197,7,147,142,listen]])
  btn('Play the piano',play,'K').classList.add('hot')
  btn(L('试听唱片','Listen to records'),listen,L('唱片柜','The record cabinet'))
  function browse(){
   show('Music shop','piano','<p>Small gifts from the music shop.</p>',true)
   shopPreview()
   musicGifts.forEach((n,i)=>giftButton(n,i+8,[24,36,48][i],browse))
   btn('Back to the music shop',()=>musicShop(play,back));btn('Open gift box',gifts);btn('Leave',close)
  }
  btn('Look through the music',browse)
  btn('Ask the shopkeeper',back)
  btn('Leave',close)
 }

 function display(guest,dishes=[]){
  const art=roomArt(state(),guest,darkness()>.5,dishes);art.className='dinnerScene'
  art.setAttribute('aria-label',L('康斯塔丁'+(guest?'和'+localize(personName(guest)):'')+'坐在临水的餐桌旁。','Konstantin '+(guest?'and '+personName(guest)+' ':'')+'at a candlelit table overlooking the water'))
  add('<div></div>').append(art)
 }
 function dining(table){
  const s=state(),guest=table.guest,remaining=table.remaining
  for(const row of remaining)row[1]=recipes.get(row[0])||row[1]
  const companionDish=guest==='hagedorn'?['bun','sole','soleMash'][table.meal]:guest==='officer'?['spice','milk','linden'][table.meal]:['roll','ragout','cutlet'][table.meal]
  show('Hotel zur Jade','coin','',true)
  const art=roomArt(s,guest,darkness()>.5)
  art.className='dinnerScene interactiveDinner';art.setAttribute('aria-label','Konstantin at the table. Click his food to eat, or his portrait to change expression.')
  add('<div class="dinnerArt"></div>').append(art)
  hotelMusic()
  const section=title=>add('<div class="counterBand">'+title+'</div>')
  section(L('桌上餐点','On the table'))
  const info=add('<div class="mealInfo"></div>'),plateList=add('<div class="tablePlates"></div>')
  let busy=false,start=0,item='',last=0,plateAt=0
  const picks=[86,122,197]
  function paint(t=performance.now()){
   if(!art.isConnected)return
   const phase=busy?levelAt(t-start):0
   const visible=remaining.slice(0,3).map(row=>row[1])
   if(busy)visible.splice(plateAt,0,item)
   visible.length=Math.min(visible.length,3)
   if(guest){while(visible.length<3)visible.push(null);visible.push(companionDish)}
   const img=roomArt(s,guest,darkness()>.5,visible,{pose:faces.idle(t,s.expression?.name||'Calm'),item:busy?kind(item):null,level:phase})
   art.getContext('2d').drawImage(img,0,0)
   last=t
  }
  const kind=mealKind
  function take(i){
   if(busy||!remaining[i])return
   const [name,id]=remaining.splice(i,1)[0]
   busy=true;item=id;plateAt=i<3?i:0;start=performance.now();table.eaten++
   adjust(3,kind(id)==='cup'?8:14,0,kind(id)==='cup'?3:7,'Hotel zur Jade')
   save();refresh(name)
  }
  function refresh(having=''){
   plateList.replaceChildren()
   info.textContent=having?'Enjoying · '+having:remaining.length?'Tap a plate to eat or drink.':'Everything is finished.'
   for(const [i,[name,id]] of remaining.entries()){
    const b=btn(name,()=>take(i),'',busy,plateList);b.prepend(food(id))
   }
   change.disabled=busy;next.disabled=busy||remaining.length>0;leave.disabled=busy
  }
  art.onclick=e=>{
   if(busy)return
   const r=art.getBoundingClientRect(),x=(e.clientX-r.left)*326/r.width,y=(e.clientY-r.top)*112/r.height
   if(y<75&&x>42&&x<129)return faces.edit(null,()=>dining(table))
   if(y<66&&(x<42||x>137&&x<205))return tableAction('window')
   if(y>=75){const i=picks.findIndex(p=>Math.abs(x-p)<=17);if(i>=0)take(i)}
  }
  section(L('席间','At the table'))
  const change=btn('Expressions',()=>faces.edit(null,()=>dining(table)))
  const line=add('<p class="dinnerConversation"></p>')
  function sayDinner(en,de){if(!guest)line.classList.add('asideThought');linesDE[en]=de;speak(line,en)}
  if(guest)speak(line,guest==='captain'?'“Another cup, Falkensee?”':guest==='officer'?'“I put the milk on your side.”':guest==='hagedorn'&&table.meal?'“The sole is excellent today, Falkensee.”':'“I nearly chose the same thing. May I try a little?”')
  else sayDinner('He sets the napkin beside his plate and looks out over the water.','Er legt die Serviette neben den Teller und blickt aufs Wasser.')
  function tableAction(k){
   if(busy)return
   const replies={
    window:guest?['“The light on the water changes every minute.”','„Das Licht auf dem Wasser ändert sich jede Minute.“']:['He watches the reflection of the lamps on the water.','Er betrachtet die Spiegelung der Lampen im Wasser.'],
    music:guest?['“I like this piece. Shall we listen for a moment?”','„Dieses Stück mag ich. Hören wir einen Augenblick zu?“']:['He listens to the music until the last notes fade.','Er hört zu, bis die letzten Töne verklingen.'],
    meal:guest=== 'officer'?['“There is still room for another little dessert, is there not?”','„Für ein kleines Dessert ist doch noch Platz?“']:['“The kitchen has done well today.”','„Die Küche hat sich heute Mühe gegeben.“'],
    quiet:guest?['“We need not say anything for a while.”','„Wir müssen eine Weile nichts sagen.“']:['He folds his napkin and rests his hands on the table.','Er faltet die Serviette und legt die Hände auf den Tisch.']
   }
   sayDinner(...replies[k]);if(guest)relation(guest,'dinner'+k,2,'Talked at Hotel zur Jade.')
   adjust(k==='quiet'?3:2,3,0,k==='music'?8:5);save()
  }
  const interactions=add('<div class="grid dinnerActions"></div>')
  btn('Look out the window',()=>tableAction('window'),'5 min',false,interactions)
  btn(guest?'Talk about the music':'Listen to the music',()=>tableAction('music'),'8 min',false,interactions)
  if(guest)btn('Talk about the meal',()=>tableAction('meal'),'5 min',false,interactions)
  btn('Sit quietly',()=>tableAction('quiet'),'5 min',false,interactions)
  if(guest)btn('Stay for a conversation',()=>{relation(guest,'dinnerTalk',3,'Talked over the last crumbs.');adjust(6,3,0,18);toast('A long conversation over coffee.');dining(table)},'18 min')
  section(L('已付 ','Paid ')+money(table.due)+' M')
  const check=add('<div class="grid billActions"></div>')
  const next=btn('Order another course',()=>{faces.calm?.();delete s.dinner;save();restaurant(guest)},'',false,check)
  const leave=btn('Leave the table',()=>{faces.calm?.();delete s.dinner;save();close()},'',false,check)
  refresh();paint()
  function animate(t){
   if(!art.isConnected)return
   if(busy&&t-start>2000){busy=false;item='';faces.calm?.();save();refresh()}
   if(t-last>90)paint(t)
   requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
 }
 function restaurant(guest){
  const s=state(),meal=serviceAt(s.time),party=guestList()
  if(s.dinner?.date!==service(s).d||s.dinner&&service(s).voyage)delete s.dinner
  if(s.dinner)return dining(s.dinner)

  if(guest===undefined)guest=party.find(([id])=>id===s.companion?.id)?.[0]||null
  if(!available(s,guest))guest=null
  show('Hotel zur Jade','coin','',true);display(guest);hotelMusic()
  if(meal<0){
   add('<h3>The dining room is closed</h3><p>Breakfast 06:00–11:00 · Lunch 11:00–17:00 · Dinner 17:00–22:00</p>')
   btn('Wait until breakfast',()=>{adjust(1,8,0,(360-s.time+1440)%1440);if(service(s).voyage)close();else restaurant(guest)},'06:00')
   btn('Leave',close);return
  }
  const german=['Frühstück','Mittagstisch','Abendessen'][meal],title=['Breakfast','Lunch','Dinner'][meal]
  const top=add('<div class="houseHead"><b><span lang="de">'+german+'</span> · '+title+'</b><small>'+clock()+' · '+(guest?'With '+personName(guest):'Table for one')+'</small></div>')
  btn(guest?'Change guest':'Invite someone',()=>{
   show('Invite a guest','talk','<p>Invite someone you have met. You pay for your order and your guest orders separately.</p>')
   for(let [id,n] of party)btn(n,()=>restaurant(id),get(id).deck?'From the ship':'In town')
   if(!party.length)add('<p>Talk to someone on the promenade first.</p>')
   btn('Dine alone',()=>restaurant(null))
  },'Table for two',false,top)
  api.recipe?.('hotel')
  const card=add('<div class="menuSheet jade"><div class="menuTabs"></div><div class="dishList"></div><div class="orderTotal"></div></div>'),tabs=card.firstChild,list=card.children[1]
  const categories=[['Kitchen',menus[meal]],['Pâtisserie',[special(),housePastry[meal],...sweets]],['Drinks',[houseDrink[meal],...drinks]]],all=categories.flatMap(x=>x[1])
  const basket=new Map(),total=()=>all.reduce((n,[title,,cost])=>n+(basket.get(title)||0)*cost,0),count=()=>[...basket.values()].reduce((n,k)=>n+k,0)
  const order=btn('Serve the order',()=>{
   if(total()>s.cash||count()===0)return
   const selected=all.flatMap(([n,k])=>Array(basket.get(n)||0).fill([n,k])),due=total()
   progress('breakfast')
   if(guest)relation(guest,'hotel',6,'Shared a table at Hotel zur Jade.')
   record('jade'+meal,'Hotel zur Jade · '+title+(guest?' with '+personName(guest):'')+'.')
   const table={guest,meal,date:service(s).d,due,remaining:selected,served:selected.length,eaten:0}
   s.dinner=table
   adjust(0,0,-due,3,'Hotel zur Jade');save()
   dining(table)
  })
  order.classList.add('hot')
  let views=[]
  function refresh(){
   for(const [n,update] of views)update(basket.get(n)||0,count()>=12)
   card.lastElementChild.textContent=count()+' selected · '+money(total())+' M  /  '+money(s.cash)+' M available'
   order.disabled=!count()||total()>s.cash
  }
  function tab(i){
   list.replaceChildren();views=[]
   for(let [j,button] of [...tabs.children].entries())button.classList.toggle('hot',i===j)
   for(const [n,k,c] of categories[i][1]){
    const update=illustratedRow(list,k,n,(n===special()[0]?'Today only · ':'')+money(c)+' M',delta=>{
     const x=basket.get(n)||0
     if(delta===1&&count()>=12||delta<0&&!x)return
     basket.set(n,x+delta);refresh()
    })
    views.push([n,update])
   }
   refresh()
  }
  categories.forEach(([title],i)=>{
   const b=btn(title,()=>tab(i),'',false,tabs)
   b.prepend(food(['plate','cake','tea'][i]))
  });tab(0)
  btn('Leave the dining room',close)
 }
 function pastry(){
  progress('pastry');show('Konditorei','coin','<p>From the pastry case · Today’s special is '+special()[0]+'.</p>',true)
  api.recipe?.('bakery')
  const menu=add('<div class="menuSheet pastryCase"><div class="dishList"></div></div>').firstChild
  const basket={},rows=[],cost=()=>Object.entries(basket).reduce((n,[item,x])=>n+provisions[item][2]*x,0)
  for(let [n,k,c] of [special(),...sweets]){
   if(n===special()[0]||n===sweets[0][0])menu.insertAdjacentHTML('beforeend','<div class="counterBand">'+(n===special()[0]?L('今日限定','Today’s special'):L('常备点心','From the pastry case'))+'</div>')
   basket[n]=0
   rows.push([n,illustratedRow(menu,k,n,money(c)+' M',d=>{if(basket[n]+d<0||basket[n]+d>8)return;basket[n]+=d;refresh()})])
  }
  const pack=btn('Pack in a paper box',()=>{
   let sum=cost();if(!sum||sum>state().cash)return
   for(let [n,x] of Object.entries(basket))if(x)give(n,x)
   finish('Pastries packed in the satchel.',1,0,-sum,3)
  },'0.00 M')
  function refresh(){for(let [n,row] of rows)row(basket[n],basket[n]===8);pack.disabled=!cost()||cost()>state().cash;pack.lastChild.textContent=money(cost())+' M'}
  refresh();btn('Leave',close)
 }
 function souvenirs(){
  progress('market')
  show('Andenken','bag','<div class="serviceTitle"><small>AM HAFEN · '+money(state().cash)+' M</small><h3>Souvenirs from the quay</h3><p>Keep a memento or give one to a friend.</p></div>')
  add('<div></div>').append(shopScene('gifts'))
  navalShelf()
  const names=language()==='zh-CN'?['春日限定','盛夏限定','秋日限定','冬日限定','圣诞限定','新年限定','生日限定']:['Spring edition','Summer edition','Autumn edition','Winter edition','Christmas edition','New Year edition','Birthday edition']
  for(const i of seasonalShelf(state()).reverse()){
   add('<div class="counterBand">'+names[i]+'</div>')
   giftButton(editions[i],i+11,[32,42,23,60,24,18,39][i],souvenirs)
  }
  add('<div class="counterBand">'+L('常备纪念品','Available all year')+'</div>')
  for(const [i,n] of keepsakes.entries())giftButton(n,i,[35,20,45,15,55,12,65,30][i],souvenirs)
  btn('Open gift box',gifts);btn('Leave',close)
 }
 function gifts(recipient){
  show('A little gift','bag','<p>Choose a keepsake to give away.</p>')
  const items=[...keepsakes,...musicGifts,...editions].filter(n=>qty(n))
  if(recipient)add('<small>For '+personName(recipient)+'</small>')
  if(!items.length)add('<p>There are no wrapped gifts in the satchel.</p>')
  function send(id,n){
   if(!qty(n)||!available(state(),id))return
   give(n,-1);relation(id,'gift',5,'Received a present · '+n+'.');adjust(4,0,0,6,'Gift')
   const replies=[['Das ist ja eine Überraschung. Vielen Dank!','What a surprise. Thank you!'],['Sie haben an mich gedacht? Das freut mich.','You thought of me? I’m glad.'],['Das bekommt einen besonderen Platz.','I’ll keep it somewhere special.']]
   const [de,en]=replies[Math.floor(Math.random()*replies.length)]
   linesDE['“'+en+'”']='„'+de+'“'
   const p=get(id)
   faces.line({...p,room:'A GIFT · '+n.toUpperCase()},'“'+en+'”',false,'Happy')
   btn('Continue',close)
  }
  for(const n of items)btn(n,()=>{
   if(recipient)return send(recipient,n)
   show(n,'heart','<p>Choose someone you know in town.</p>')
   if(!guestList().length)add('<p>Meet someone on your walk first.</p>')
   for(const [id,name] of guestList())btn(name,()=>send(id,n))
   btn('Back',gifts)
  }).prepend(itemArt(n))
  if(recipient){if(!service(state()).voyage)btn('Visit the souvenir shop',()=>go(get('souvenir')));btn('Leave',close)}
  else btn('Back to the shop',souvenirs)
 }
 const bookshopTitle=()=>L('书店','Bookshop')
 const recent=()=>library.find(x=>x[1]===state().lastBrowse)||library[0]
 const readByWindow=()=>reading(recent())
 function bookArt(){
  shopArt('shelf',L('左侧是书架，中间是窗户，右边是阅读角。点一下就能过去。','Select the shelves on the left, the window in the middle or the sofa on the right.'),[[0,0,134,154,shelves],[204,69,140,85,readByWindow],[134,0,121,154,windowView],[255,0,89,69,readByWindow]])
 }
 function bookButtons(){
  navalShelf()
  bookArt()
  btn('Browse the shelves',shelves,'Books').classList.add('hot')
  btn(L('到窗边看看','Watch the harbour'),()=>windowView())
  btn('Prints & posters',()=>{progress('print');printsShop()},'For the cabin')
 }
 function shelves(){
  show('Buchhandlung','book','',true)
  bookArt()
  add('<p>'+L('店里的书随意翻阅。想带走的话，每本 0.55 马克。','Read any book here. A clothbound copy costs 0.55 M.')+'</p>')
  const selected=windowBook(state())
  for(const v of [selected,...library.filter(b=>b!==selected)]){
   let [by,n]=v
   if(v===selected)by=L('今日选书 · ','Today’s pick · ')+by
   btn(n,()=>reading(v),by+(qty(n)?L(' · 已购',' · Owned'):'')).prepend(itemArt(n))
  }
  btn(L('到窗边看看','Watch the harbour'),()=>windowView())
  btn('Prints & posters',printsShop);btn('Leave',close)
 }
 const thoughts=[
  ['Noch einmal die Stelle mit dem Deich.','堤坝那段，再看一遍。','The part about the dike. Once more.'],
  ['So viele Bücher. In einer einzigen Kabine.','这么多书。就放在一间舱室里。','All those books. In a single cabin.'],
  ['Der Vers bleibt im Kopf.','这句倒是记住了。','That line stays with me.'],
  ['Die Blume bleibt hier.','花就夹在这里吧。','The flower stays here.']
 ]
 const afterthoughts=[
  [
   ['Die andere Seite auch.','另一边也画上。','The other side, too.'],
   ['Den Wind hatte ich vergessen.','把风给忘了。','I forgot the wind.']
  ],[
   ['Das Regal könnte über die Koje.','床头上面，倒是能钉个架子。','A shelf would fit above the bunk.'],
   ['Und wohin mit dem Grammophon?','……那留声机放哪儿？','…And where would the gramophone go?']
  ],[
   ['Noch einmal, ganz leise.','再念一遍。小声些。','Once more, very softly.'],
   ['Jetzt kann ich es auswendig.','这下会背了。','I know it by heart now.']
  ],[
   ['Eine Kornblume.','原来是矢车菊。','A cornflower.'],
   ['Wer hat sie wohl hineingelegt?','谁夹进去的呢？','I wonder who put it there.']
  ]
 ]
 const impressions=[
 '堤坝这一段，得画下来。|I ought to sketch that dyke.',
 '船上竟能放下那么多书。|All those books, on one ship.',
 '这几行，念快了就不像脚步声了。|Too quick and the lines no longer sound like footsteps.',
 '那朵矢车菊还夹在这里。|The cornflower is still here.',
 'Molinos. 读出声才有意思。|Molinos. Better read aloud.',
 'Con diez cañones… 后面还记得。|Con diez cañones… I remember the rest.',
 '接收器得转个角度。|The receiver needs turning.',
 '左手再轻一点。|A little softer in the left hand.',
 '第二个声部从这里进。|The second voice comes in here.']
 function impression(i){
  const s=state(),w=api.weather?.(),a=moodNow(s,w)
  const choices=[L('再看一遍。','Once more.'),L('记住这页。','Remember this page.')]
  if(w==='rain')choices.push(L('雨点正好打着拍子。','The rain keeps time.'))
  if(a.night)choices.push(L('看完这页就睡。','Bed after this page.'))
  if(a.echo)choices.push(a.lines[5][1])
  if(a.quiet||a.tired)return L('刚才读到哪儿了？','Where was I?')+' '+trBook(i)
  return trBook(i)+' '+choices[(s.day+Math.floor((s.readMinutes?.[i]||0)/18)+Math.floor(s.time/180))%choices.length]
 }
 function trBook(i){return L(...impressions[i].split('|'))}
 function spend(n){
  const s=state(),i=library.findIndex(v=>v[1]===n)
  if(i<0||!qty(n))return
  const line=impression(i)
  observe(s,'read',n);observe(s,'line',line);s.lastOwnedBook=n
  progress('chapter');s.readMinutes??={};s.readMinutes[i]=(s.readMinutes[i]||0)+18
  adjust(4,7,0,18);queueMicrotask(()=>bubble(line))
 }
 function inner([de,zh,en]){
  add('<div class="parallel asideThought"><span lang="de">'+de+'</span><small>'+L(zh,en)+'</small></div>')
 }
 function windowView(v){
  const s=state(),night=darkness()>.5
  show(bookshopTitle()+' · '+L('窗边','By the window'),'book','',true)
  shopArt('window',L('康斯塔丁望着窗外的港湾。','Konstantin looks out over the bay.'))
  const moments=night?[
   ['Das dritte Licht von links.','从左边数，第三盏。','The third light from the left.'],
   ['Der Laden gegenüber ist noch offen.','对面还没打烊。','The shop across the way is still open.'],
   ['Die Scheibe ist ganz kalt.','玻璃好凉。','The glass is quite cold.']
  ]:[
   ['Schon wieder das rote Fähnchen.','又是那面小红旗。','That little red pennant again.'],
   ['Ein Stück weiter nach links …','再往左一点……','A little farther to the left…'],
   ['Von hier sieht man den ganzen Hafen.','从这儿能望见整个港口。','You can see the whole harbour from here.']
  ]
  inner(moments[(s.windowLook||0)%moments.length])
  btn(L('再看一会儿','Stay by the window'),()=>{
   s.windowLook=(s.windowLook||0)+1
   adjust(3,4,0,5);if(service(s).voyage)return close()
   windowView(v)
  },L('5 分钟','5 min'))
  btn(L('坐到沙发上看书','Read on the sofa'),()=>reading(v||recent()),(v||recent())[1])
  btn('Back to books',shelves);btn('Leave',close)
 }
 function reading(v){
  const s=state(),[by,n,body]=v,i=library.indexOf(v)
  s.lastBrowse=n;save()
  show(L('书店 · 阅读角','Bookshop · Reading nook'),'book','',true)
  shopArt('reading',L('康斯塔丁坐在沙发上，手里捧着一本书。','Konstantin reads on the sofa.'))
  add('<div class="houseHead"><b>'+n+'</b><small>'+by+'</small></div>')
  add('<p>'+body+'</p>')
  const elapsed=s.readMinutes?.[i]||0
  if(thoughts[i]&&elapsed%36===0)inner([thoughts[i],...afterthoughts[i]][Math.floor(elapsed/18)%3])
  else add('<div class="asideThought noTranslate">'+impression(i)+'</div>')
  if(elapsed)add('<small>'+L('这本书已经读了 '+elapsed+' 分钟。','Time with this book · '+elapsed+' min')+'</small>')
  btn('Read for a while',()=>{
   observe(s,'read',n);observe(s,'line',impression(i))
   progress('chapter');s.readMinutes??={};s.readMinutes[i]=elapsed+18
   adjust(4,7,0,18)
   if(service(s).voyage)return close()
   reading(v)
  },L('18 分钟','18 min')).classList.add('hot')
  btn(L('到窗边看看','Watch the harbour'),()=>windowView(v))
  if(!qty(n))btn(L('买下这本书','Buy this book'),()=>{
   if(s.cash<55||qty(n))return
   s.lastOwnedBook=n;give(n);adjust(2,0,-55,2,'Bookshop')
   if(service(s).voyage)return close()
   reading(v);toast(L('书放进随身包了。','The book is in your satchel.'))
  },'0.55 M',s.cash<55)
  else add('<small>'+L('这一本已经买过了。','You own a copy.')+'</small>')
  btn('Back to books',shelves);btn('Leave',close)
 }
 function read(n){
  const volume=library.find(x=>x[1]===n);if(!volume)return
  show(n,'book','<div class="serviceTitle"><small>'+volume[0]+'</small><h3>'+n+'</h3></div><p>'+volume[2]+'</p>')
  add('<div class="asideThought noTranslate">'+impression(library.indexOf(volume))+'</div>')
  btn('Read for a while',()=>{spend(n);close()},'18 min')
  btn('Put away',close)
 }
 const designs=prints.map((_,i)=>printArt(i));let local=null
 function poster(){
  const s=state()
  if(s.wall==='custom'&&s.wallData){
   if(local?.key!==s.wallData){const img=new Image();img.src=s.wallData;local={key:s.wallData,img}}
   return local.img.complete&&local.img.naturalWidth?local.img:null
  }
  return designs[s.wall]
 }
 function select(n){state().wall=n;save();decorate()}
 function cards(shop){
  const grid=add('<div class="printShop"></div>')
  prints.forEach((name,i)=>{
   const key='Print · '+name,owned=qty(key)
   if(!shop&&!owned)return
   const el=btn(name,()=>{
    if(shop&&!owned){if(state().cash<30)return;give(key);adjust(2,0,-30,1,'Printed poster');printsShop()}
    else select(i)
   },!owned?'0.30 M':state().wall===i?'On wall':'Hang',!owned&&state().cash<30,grid)
   el.prepend(designs[i]);if(state().wall===i)el.classList.add('hot')
  })
 }
 function printsShop(){
  show('Prints & posters','book','<p>Choose a print to buy. Hang any owned print in the cabin.</p>',true);cards(true)
  btn('Manage cabin wall',decorate,'Import a picture');btn('Back to books',shelves);btn('Leave',close)
 }
 function decorate(){
  const s=state()
  show('Cabin wall','book','<p>Change the print in the frame. Your own picture is reduced to a small, warm-toned pixel print and saved on this browser only.</p>',true)
  cards(false)
  const area=add('<div class="frameEdit"><div></div><label>Import a picture<input aria-label="Import a picture" type="file" accept="image/png,image/jpeg,image/webp"></label></div>')
  const img=poster();if(img){const pic=img.cloneNode();if(img.getContext)pic.getContext('2d').drawImage(img,0,0);area.firstChild.append(pic)}
  else area.firstChild.append(printArt(0))
  const err=add('<small aria-live="polite"></small>')
  area.querySelector('input').onchange=async e=>{
   const file=e.target.files?.[0];if(!file)return
   const url=URL.createObjectURL(file)
   try{
    if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error()
    const img=new Image();img.src=url;await img.decode()
    if(!area.isConnected||s!==state())return
    let scale=Math.min(72/img.width,88/img.height),w=Math.max(1,Math.round(img.width*scale)),h=Math.max(1,Math.round(img.height*scale))
    const {c,g,b}=paper(w,h);b('#f5dfb6',0,0,w,h);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(img,0,0,w,h)
    const pic=g.getImageData(0,0,w,h),v=pic.data
    for(let j=0;j<v.length;j+=4){
     let gray=.25*v[j]+.61*v[j+1]+.14*v[j+2]
     for(let k=0;k<3;k++)v[j+k]=Math.round((v[j+k]*.71+gray*.17+[30,22,15][k])/16)*16
    }
    g.putImageData(pic,0,0)
    s.wallData=c.toDataURL('image/png');local=null;select('custom')
   }catch{err.textContent='This image could not be decoded. Try PNG, JPEG or WebP.'}
   finally{URL.revokeObjectURL(url)}
  }
  if(s.wallData){
   btn('Hang imported picture',()=>select('custom'),s.wall==='custom'?'On wall':'')
   btn('Forget imported picture',()=>{delete s.wallData;local=null;select(null)})
  }
  btn('Original sailboat',()=>select(null))
  if(!s.ship)btn('Shop for prints',printsShop)
  btn('Done',close)
 }
 function railway(){
  show('Harbour railway','map','<div class="serviceTitle"><small>HAFENBAHN · '+clock()+'</small><h3>Platform at the bridge</h3><p>The train continues beyond the yard gates. The promenade ends here.</p></div>',true)
  const panel=paper(300,112);panel.c.className='artPanel';add('<div></div>').append(panel.c)
  trainFrame(panel,0,darkness()>.5)
  const leave=btn('Watch the train depart',()=>{
   leave.disabled=true;progress('rail');record('train','Watched the steam train leave the harbour.')
   const start=performance.now()
   function frame(t){
    if(!panel.c.isConnected||!document.getElementById('modal').open)return
    const u=Math.min(1,(t-start)/5400)
    trainFrame(panel,u,darkness()>.5)
    if(u<1)setTimeout(()=>requestAnimationFrame(frame),48)
    else{leave.disabled=false;adjust(3,2,0,6)}
   }
   requestAnimationFrame(frame)
  },'6 min')
  btn('Return to the tram stop',()=>go(get('tram')));btn('Stay by the rail',close)
 }
 function itemArt(n){
  const naval=navalStock.findIndex(q=>q[0]===n);if(naval>=0)return navalArt(naval)
  if(n===laundryItem)return laundryArt()
  const special=personal(n)
  if(special)return special
  if(Object.hasOwn(provisions,n))return food(provisions[n][0])
  const i=[...keepsakes,...musicGifts,...editions].indexOf(n)
  if(i>=0)return i<11?keepsakeArt(i):editionArt(i)
  if(n.startsWith('Print · '))return printArt(Math.max(0,prints.indexOf(n.slice(8))))
  const {b,l,o,p,c,f}=paper(36,30),ink='#302535',w='#fff2cd',gold='#e0b364',sea='#517e91'
  if(n==='Postcard'||n==='Postage stamp'){
   const stamp=n==='Postage stamp'
   b(w,stamp?9:2,stamp?2:5,stamp?18:32,stamp?26:20)
   if(stamp){for(let j=2;j<28;j+=3)for(let x of [9,26])c.getContext('2d').clearRect(x,j,1,1);b('#8a4346',11,4,14,22);o(w,18,12,4,5);b(w,13,17,10,2);b(gold,15,21,6,2)}
   else{b('#96b7bc',4,7,28,10);b(sea,4,17,28,6);for(let x of [9,24])b(ink,x,9,2,11);p(ink,4,14,10,10,17,14,25,10,31,14);b(ink,4,15,28,2);b(w,14,20,6);b(gold,24,18,4)}
  }else if(n==='Pocket camera'){b(ink,3,7,30,19);b(gold,6,5,6,3);b('#945535',4,10,28,13);o(ink,18,16,9);o(gold,18,16,7);o(ink,18,16,5);b(w,16,13,2,2)}
  else if(n==='Plush orca'){o('#171d2b',16,16,13,8);o(w,15,20,10,4);o(w,10,14,3,2);f(ink,13,10,19,3,20,12);f(ink,25,16,33,10,33,21)}
  else if(n==='Dog biscuit'){for(let x of [8,27])for(let y of [12,18])o(gold,x,y,5);b(gold,7,12,20,7);for(let x=10;x<28;x+=5)b('#87562a',x,15,2)}
  else if(n==='Sheet music'){b(w,6,2,23,26);for(let j of [7,17]){for(let y=0;y<9;y+=2)b(sea,8,j+y,19);for(let x of [10,17,23]){o(ink,x,j+x%6,2,1);b(ink,x+1,j+x%6,1,-5)}}}
  else{const k=library.findIndex(v=>v[1]===n);b(ink,6,2,23,27);b(w,8,4,20,24);b(['#954535','#496567','#3e4e6d','#78533d'][(k+1)%4],6,2,22,24);b(gold,9,3,1,22);b(gold,13,6,12,2);b(gold,15,10,8);if(k<0)l(w,12,24,27,8,2);else o(gold,19,18,2+k%3,3)}
  return c
 }
 return {get dining(){return hotelActive},duck:v=>hotelPlayer?.duck(v),itemArt,restaurant,souvenirs,musicShop,shopPreview,readByWindow,stopHotelMusic,pastry,bookButtons,decorate,poster,railway,read,spend,volume:n=>library.some(v=>v[1]===n),gifts}
}
