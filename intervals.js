import {service} from './service.js'
import {tr,L} from './journal.js'
// Ordinary incidental details share a calendar ledger. No replay of missed days.
export function mayOffer(s,days=4){
 return !Object.values(s.incidents||{}).some(d=>Math.abs(s.day-d)<days)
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
 ['洗好的桌布已放回配餐柜。|Fresh linen is back in the pantry cupboard.',s=>s.time<820]
]
export const post=[
 ['hagedorn','马克斯·哈格多恩|Max Hagedorn','那家书店还在。老板换了招牌，我险些也走过头。|The bookshop is still there. They changed the sign and I nearly walked past it myself.'],
 ['captain','莫里茨·冯·埃吉迪|Moritz von Egidy','你的字仍旧很小，倒是一点也不难认。这里的天气还好，风却很大。|Your handwriting is still tiny, yet perfectly legible. It is fine here, though very windy.'],
 ['officer','马蒂亚斯|Matthias','我把那支铅笔削好了。一动手就削得太短，等见面您可别笑。|I sharpened that pencil. I got carried away and now it is rather short. Try not to laugh when you see it.'],
 ['hagedorn','马克斯·哈格多恩|Max Hagedorn','天气凉了。旧大衣的口袋里找到一张威廉港的车票，竟还看得清日期。|It’s getting cold. I found a Wilhelmshaven ticket in my old coat. I could still read the date.']
]
export function interval(s,w){
 const {d,hull}=service(s)
 if(!s.ship||!hull||d>='1918-11-03'||s.onWatch||s.time<470||s.time>1200||s.life?.pending?.day===s.day&&s.life?.lastStory>=s.day*1440||s.lastHail===s.day||due(s)||!mayOffer(s)||((Math.imul(s.day,2654435761)>>>16)%7!==2))return
 const sent=s.incidents||{}
 if(sent.care2!=null&&s.day>sent.care2&&s.day-sent.care2<60&&s.impressions?.[s.day]?.read&&sent.bookAgain==null){
  mark(s,'bookAgain')
  const text=L('翻开书，那张窄窄的纸条还夹在原处。','The narrow slip of paper is still tucked between the pages.')
  s.impressions[s.day].detail=text
  return text
 }
 if(s.day%3===0&&!service(s).voyage){
  const i=post.findIndex(([id],i)=>s.life?.relations?.[id]?.familiar>=20&&!service(s)[id]&&sent['post'+i]==null&&(id!=='officer'||d<'1918-11-05')&&(i!==3||+d.slice(5,7)>9))
  if(i>=0){mark(s,'post'+i);return tr(post[i][1])+L(' · 来信',' · Letter')}
 }
 const options=notes.map((n,i)=>i).filter(i=>notes[i][1](s,w)&&sent['notice'+i]==null)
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
export function gesture(s,w){
 if(s.experienced?.juneTalk||!mayOffer(s)||s.life?.relations?.officer?.familiar<15)return
 const i=care.findIndex(([k],i)=>s.incidents?.['care'+i]==null&&[w==='rain',s.energy<50&&s.ship,s.impressions?.[s.day]?.read,s.time>=980][i])
 if(i<0)return
 mark(s,'care'+i)
 const [,de,zh,en]=care[i]
 if(!s.privateDays?.[s.day])((s.impressions??={})[s.day]??={}).detail=L(zh,en)
 return L(zh,en)
}
