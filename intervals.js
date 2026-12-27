import {service} from './service.js'
import {tr,L} from './journal.js'
// Ordinary incidental details share a calendar ledger. No replay of missed days.
// Stable per game date, so polling, reopening and loading cannot reroll.
export function reserved(s,kind){
 const slot=s.dailyOpportunity
 return slot?.day===s.day&&(!kind||slot.kind===kind)
}
export function mayOffer(s){
 let x=Math.imul(s.day,0x9e3779b1)
 x=Math.imul(x^(x>>>16),0x85ebca6b)
 if((s.dailyOpportunity?.month===service(s).d.slice(0,7)?!reserved(s):(x>>>16)%6!==0)||s.life?.pending?.day===s.day||due(s))return false
 const recent=d=>Number.isFinite(d)&&Math.abs(s.day-d)<6
 return !recent(s.lastHail)&&!Object.values(s.incidents||{}).some(recent)&&
  !Object.values(s.life?.stories||{}).some(recent)
}
export function mark(s,key){(s.incidents??={})[key]=s.day}
export function due(s){
 const r=s.life?.relations?.officer
 return service(s).d.startsWith('1917-06')&&r?.familiar>=85&&r.trust>=85&&!s.experienced?.juneTalk
}
const notes=[
 ['雨衣晾在后甲板内侧，值更前请各自取回。|Oilskins are drying inside the quarterdeck. Collect yours before watch.',(s,w)=>w==='rain'],
 ['晨间校钟提前。钟表交给当值军官即可。|The morning clock check is early. Leave watches with the officer on duty.',s=>s.time<660],
 ['配餐间留了热汤，换更后仍可领取。|Hot soup is being kept in the pantry for the returning watch.',s=>s.time>960],
 ['晚间灯火检查由本更负责。|The present watch will make the evening lighting rounds.',s=>s.time>1020],
 ['海图库的改正表已经送到。|Corrections are ready in the chart room.',s=>!service(s).voyage],
 ['备用耳机已经送回无线电室。|The spare headphones are back in the wireless room.',s=>service(s).role.includes('Wireless')],
 ['甲板刚冲洗过，梯口湿滑。|Decks washed. Mind the wet ladderways.',s=>s.time<780],
 ['浓雾未散，瞭望人员已换班。|Fog persists. The lookouts have been relieved.',(s,w)=>w==='mist'],
 ['有一箱新书寄到了军官餐厅。|A case of books has arrived in the wardroom.',s=>!service(s).voyage],
 ['帆布罩已缝补好，搁在储物间。|Mended canvas covers are in the storeroom.',s=>s.time>780],
 ['今晚的面包切得厚些。轮晚更的也有份。|Thick slices of bread tonight. Some are set aside for the late watch.',s=>s.time>=1020],
 ['洗好的桌布已放回配餐柜。|Fresh linen is back in the pantry cupboard.',s=>s.time<820],
 ['后更接替前，请把两副望远镜留在海图室。|Leave both pairs of binoculars in the chart room before relief.',s=>s.time>870],
 ['雨停后再收天幕。水手长已派人查看绳索。|The awning will come down after the rain. The boatswain has sent men to check the lines.',(s,w)=>w==='rain'&&!service(s).voyage],
 ['今日的信袋提早半小时封口。|The mailbag closes half an hour early today.',s=>!service(s).voyage&&s.time<720],
 ['无线电室校对时钟，交更时请核对记录。|Wireless room clocks checked. Compare the entries at relief.',s=>service(s).role.includes('Wireless')],
 ['小艇靠在左舷，送来的包裹按姓氏放好了。|The launch is alongside to port. Parcels are sorted by surname.',s=>!service(s).voyage],
 ['甲板上的铜件明早再擦，今晚先把帆布收好。|Brass can wait until morning. Stow the canvas tonight.',s=>s.time>1000],
 ['北风很硬，露天值更可多领一件外套。|Extra coats are available for the open watch in this north wind.',(s,w)=>w==='wind'],
 ['值更簿换了新的一本。旧册留在原处备查。|A fresh watch book is in use. The old volume remains beside it.',s=>s.time<800],
 ['灯罩已用淡水擦过。晚更留意玻璃上的水汽。|Lamp glasses cleaned with fresh water. Evening watch to check for misting.',s=>s.time>=900],
 ['船厂来人量配件尺寸，右舷通道请留空。|Yard fitters are taking measurements. Keep the starboard passage clear.',s=>!service(s).voyage&&s.time<970],
 ['信号旗已晾干。请按字母顺序放回旗柜。|Signal flags dry. Return them to the locker in alphabetical order.',(s,w)=>w==='clear'&&s.time>720],
 ['航海图室的圆规已经找到了，不必再找。|The chart room dividers have been found. No further search is needed.',s=>s.time>810],
 ['右舷梯暂留给运菜的小艇，请从左舷上舰。|The starboard ladder is reserved for provisions. Board to port.',s=>!service(s).voyage&&s.time<680],
 ['军官餐厅有几份过期报纸，读完请留给下一更。|Old papers in the wardroom. Please leave them for the next watch.',s=>s.time>=905],
 ['雾中信号试验完毕。|Tests of the fog signals are complete.',(s,w)=>w==='mist'],
 ['今早甲板有薄冰，梯下已经铺了沙。|Ice on deck this morning. Sand has been laid at the foot of the ladders.',(s,w)=>w==='snow'&&s.time<710],
 ['练习用的电报稿已装订成册，放在无线电室。|Practice signals have been bound and filed in the wireless room.',s=>service(s).role.includes('Wireless')&&s.time>870],
 ['今晚更换海图桌的灯泡，旧灯泡交还电工。|Chart table lamp to be changed tonight. Return the old bulb to the electrician.',s=>s.time>=1050]
]
// A player opening the bulletin can read a quiet work note without another pop-up.
export function bulletinNote(s,w){
 const existing=noticeToday(s)
 if(existing||!s.ship||s.inPotsdam||s.onWatch||!service(s).hull||service(s).d>='1918-11-03'||s.time<470||s.time>1200||due(s))return existing
 if(reserved(s)||s.day%3!==0||s.life?.pending?.day===s.day||[...Object.values(s.incidents||{}),...Object.values(s.readBulletins||{})].some(day=>Math.abs(day-s.day)<6))return ''
 const pool=notes.map((_,i)=>i).filter(i=>s.incidents?.['notice'+i]==null&&s.readBulletins?.[i]==null&&notes[i][1](s,w))
 if(!pool.length)return ''
 ;(s.readBulletins??={})[pool[Math.floor(s.day/7)%pool.length]]=s.day
 return noticeToday(s)
}
export function noticeToday(s){
 const index=notes.findIndex((_,i)=>s.incidents?.['notice'+i]===s.day||s.readBulletins?.[i]===s.day)
 return index<0?'':tr(notes[index][0])
}
export const post=[
 ['hagedorn','马克斯·哈格多恩|Max Hagedorn','那家书店还在。老板换了招牌，我险些也走过头。|The bookshop is still there. They changed the sign and I nearly walked past it myself.'],
 ['captain','莫里茨·冯·埃吉迪|Moritz von Egidy','你的字仍旧很小，倒是一点也不难认。这里的天气还好，风却很大。|Your handwriting is still tiny, yet perfectly legible. It is fine here, though very windy.'],
 ['officer','马蒂亚斯|Matthias','我把那支铅笔削好了。一动手就削得太短，等见面您可别笑。|I sharpened that pencil. I got carried away and now it is rather short. Try not to laugh when you see it.'],
 ['hagedorn','马克斯·哈格多恩|Max Hagedorn','天气凉了。旧大衣的口袋里找到一张威廉港的车票，竟还看得清日期。|It’s getting cold. I found a Wilhelmshaven ticket in my old coat. I could still read the date.'],
 ['captain','莫里茨·冯·埃吉迪|Moritz von Egidy','今天翻到一张旧海图，想起你画的那几张。铅笔画的细线比墨水清楚，往后仍这样画吧。|An old chart reminded me of your drawings. The fine pencil lines are clearer than ink. Keep drawing them that way.'],
 ['hagedorn','马克斯·哈格多恩|Max Hagedorn','书里夹了一张旧节目单。那天坐在后排的两位，恐怕从头到尾都没醒过。|I found an old programme in a book. I doubt those two in the back row woke up once.'],
 ['captain','莫里茨·冯·埃吉迪|Moritz von Egidy','今早经过码头，有人用左手写值更记录。字也很小。我想起了你。|At the quay this morning I saw a man writing up the watch with his left hand. Tiny script, too. I thought of you.'],
 ['hagedorn','马克斯·哈格多恩|Max Hagedorn','上次说的那本书终于找到了。别急着回信。我先把最后一章读完。|I finally found that book we discussed. No hurry to reply. Let me finish the last chapter first.']
]
// Deliver each eligible letter once, even if the player stays ashore.
// Forward only, no delivery backlog after a date jump.
export function deliver(s){
 const q=service(s),sent=s.incidents||{}
 if(q.voyage||q.d>='1918-11-03'||!reserved(s,'mail')||!mayOffer(s))return
 const options=post.map(([id],i)=>({id,i})).filter(({id,i})=>{
  const r=s.life?.relations?.[id]
  return r?.familiar>=20&&(r.firstDay??0)<=s.day&&q.d>=(id==='officer'?'1915-08-01':'1914-08-01')&&!q[id]&&sent['post'+i]==null&&(i!==3||+q.d.slice(5,7)>9)
 })
 const letter=options.find(x=>x.id==='officer')||options.find(x=>x.i===3)||options[0]
 if(!letter)return
 mark(s,'post'+letter.i)
 return tr(post[letter.i][1])+L(' · 来信',' · Letter')
}
export function interval(s,w){
 const {d,hull}=service(s)
 if(s.inPotsdam||!s.ship||!hull||d>='1918-11-03'||s.onWatch||s.time<470||s.time>1200||s.life?.pending?.day===s.day&&s.life?.lastStory>=s.day*1440||s.lastHail===s.day||due(s)||!mayOffer(s))return
 const sent=s.incidents||{}
 if(sent.care2!=null&&s.day>sent.care2&&s.day-sent.care2<60&&s.impressions?.[s.day]?.read&&sent.bookAgain==null){
  mark(s,'bookAgain')
  const text=L('翻开书，那张窄窄的纸条还夹在原处。','The narrow slip of paper is still tucked between the pages.')
  s.impressions[s.day].detail=text
  return text
 }
 if(reserved(s)){
  const mail=deliver(s)
  if(mail)return mail
  if(!reserved(s,'notice'))return
 }else if((Math.imul(s.day,2654435761)>>>16)%7!==2)return
 if(!reserved(s)&&s.day%3===0&&!service(s).voyage){
  const i=post.findIndex(([id],i)=>s.life?.relations?.[id]?.familiar>=20&&(s.life.relations[id].firstDay??0)<=s.day&&d>=(id==='officer'?'1915-08-01':'1914-08-01')&&!service(s)[id]&&sent['post'+i]==null&&(id!=='officer'||d<'1918-11-05')&&(i!==3||+d.slice(5,7)>9))
  if(i>=0){mark(s,'post'+i);return tr(post[i][1])+L(' · 来信',' · Letter')}
 }
 const options=notes.map((n,i)=>i).filter(i=>notes[i][1](s,w)&&sent['notice'+i]==null&&s.readBulletins?.[i]==null)
 if(!options.length)return
 const i=options[Math.floor(s.day/7)%options.length]
 mark(s,'notice'+i)
 return tr(notes[i][0])
}
const care=[
 ['rain','Er hängt seinen Mantel neben Ihren und stellt die nassen Schuhe zum Trocknen hinaus.','他把两件大衣挂在一起，又把湿鞋挪到通风处。','He hangs the coats together and sets the damp shoes out to dry.'],
 ['tired','Er dreht den Schirm der Lampe ein wenig zur Seite.','他稍稍转了转灯罩，把光从我眼前挪开。','He turns the lampshade so the light no longer shines in my eyes.'],
 ['book','Zwischen den Seiten liegt ein sauber gefalteter Papierstreifen.','他把纸条折得很窄，夹在我刚才读到的地方。','He folds a narrow strip of paper and marks the page I was reading.'],
 ['late','Er stellt eine zweite Tasse hin. Meine ist bis zum Rand voll.','他又搁下一杯。给我的那杯倒得满满的。','He sets down a second cup. Mine is full to the brim.']
]
export function gesture(s,w,answered=false){
 if(s.experienced?.juneTalk||(!answered&&!mayOffer(s))||(s.life?.relations?.officer?.familiar??0)<15)return
 const i=care.findIndex(([k],i)=>s.incidents?.['care'+i]==null&&[w==='rain',s.energy<50&&s.ship,s.impressions?.[s.day]?.read,s.time>=980][i])
 if(i<0)return
 mark(s,'care'+i)
 const [,de,zh,en]=care[i]
 if(!s.privateDays?.[s.day])((s.impressions??={})[s.day]??={}).detail=L(zh,en)
 return L(zh,en)
}
