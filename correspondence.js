import {L} from './journal.js'
import {service,worldDate} from './service.js'
import {post} from './intervals.js'
import {grant} from './feelings.js'

const replies=[
 'Steht der kleine Tisch noch am Fenster?|窗边那张小桌子还在吗？|Is the little table still by the window?',
 'Ich werde mich um etwas größere Buchstaben bemühen.|那我尽量把字写大一点。|I’ll try to write a little larger.',
 'Dann bringe ich eben zwei mit.|那我就带两支来吧。|Then I’ll bring two along.',
 'Heben Sie die Karte doch auf. Ich möchte das Datum erraten.|您先留着那张票吧。我想猜猜是哪一天。|Do keep the ticket. I’d like to guess the date.',
 'Die nächste Zeichnung schicke ich Ihnen mit.|下回我把画也一起寄来。|I’ll enclose the next drawing.',
 'Wissen Sie noch, wie laut die beiden geklatscht haben?|您还记得那两位鼓掌有多响吗？|Do you remember how loudly those two applauded?',
 'Ich versuche gerade, größer zu schreiben. Merkt man es?|我正在试着把字写大些。看得出来吗？|I’m trying to write a little larger. Can you tell?',
 'Verraten Sie mir bitte nur nicht, wie es ausgeht.|请您千万别告诉我结局。|Please don’t tell me how it ends.'
]
const family=[
 'Lieber Vater, die Uniform sitzt gut. Danke für deinen Brief.|父亲，军服很合身。谢谢你的来信。|Dear Father, the uniform fits well. Thank you for your letter.',
 'Die Handschuhe habe ich noch. Sie sind schön warm.|手套我还留着呢。很暖和。|I still have the gloves. They’re lovely and warm.',
 'Deinen Brief habe ich gleich zweimal gelesen.|你的信我一口气读了两遍。|I read your letter twice in a row.',
 'Das nächste Bild gehört dir, Vater.|父亲，下一张照片留给你。|The next photograph is yours, Father.',
 'Ich habe deinen Brief hier bei mir.|我把你的信带在身边了。|I keep your letter with me.'
]
const cards=[
 'Heute hätte ich dir gern den Himmel gezeigt.|今天真想让你看看这片天。|I wish I could have shown you the sky today.',
 'Diese Karte hat mir besonders gefallen.|我特别喜欢这张明信片。|I particularly liked this card.',
 'Ich habe an unseren letzten Spaziergang gedacht.|我想起了我们上回一起散步的情形。|I was thinking of our last walk.',
 'Auf der Rückseite ist gerade noch Platz für einen Gruß.|背面刚好够我写一句问候。|Just room on the back to send my love.'
]
export function lineFor(key){
 if(key.startsWith('card'))return cards[Math.abs(+key.slice(4))%cards.length]
 if(key.startsWith('family'))return family[+key.slice(6)-1915]
 return replies[+key.slice(4)]
}
export function canWrite(s,key){
 if(s.outbox?.[key]||!lineFor(key))return false
 const q=service(s)
 if(key.startsWith('card'))return key==='card'+s.day&&!q.voyage&&!s.inPotsdam&&s.done?.includes('sent')&&s.bag?.Postcard>0&&s.bag?.['Postage stamp']>0
 if(key.startsWith('family')){
  const year=key.slice(6)
  return s.birthdays?.[year]?.letter==='kept'&&year+'-01-21'<=q.d
 }
 const day=s.incidents?.[key],id=post[+key.slice(4)]?.[0]
 return !!id&&day!=null&&day<=s.day&&(id!=='officer'||q.d<'1918-11-05')
}
export function send(s,key){
 if(!canWrite(s,key))return false
 const card=key.startsWith('card')
 if(card){
  for(const item of ['Postcard','Postage stamp'])if(!--s.bag[item])delete s.bag[item]
  grant(s,'post')
 }
 ;(s.outbox??={})[key]={day:s.day}
 if(!s.privateDays?.[s.day])((s.impressions??={})[s.day]??={})[card?'card':'posted']=true
 return true
}
function quote(key){
 const [de,zh,en]=lineFor(key).split('|')
 return '<p lang="de">„'+de+'“</p><p>'+L(zh,en)+'</p>'
}
export function reply(api,key,entry){
 const {state,add,show,btn,save,backPage}=api,s=state()
 const receipt=s.outbox?.[key]
 if(receipt?.day<=s.day){
  entry.insertAdjacentHTML('beforeend','<small>'+worldDate(receipt)+L(' · 回信留底',' · Copy of reply')+'</small>'+quote(key))
  return
 }
 if(!canWrite(s,key))return
 const card=key.startsWith('card')
 btn(card?L('给父亲寄明信片','Send Father a postcard'):L('写回信','Write a reply'),()=>{
  show(card?L('明信片','Postcard'):L('回信','Reply'),'book')
  add('<article class="paperEntry familyLetter noTranslate">'+quote(key)+'</article>')
  btn(card?L('寄出','Post'):L('交给邮差','Send with the next post'),()=>{
   if(state()===s&&send(s,key)){save();backPage()}
  },card?L('明信片、邮票各一张','One card and one stamp'):'')
  btn(L('先不寄','Not yet'),backPage)
 },'',false,entry)
}
export function copies(s,add){
 for(const [key,m] of Object.entries(s.outbox||{}).filter(([k,r])=>k.startsWith('card')&&r.day<=s.day).sort((a,b)=>b[1].day-a[1].day)){
  add('<details class="paperEntry familyLetter noTranslate"><summary>'+worldDate(m)+L(' · 寄给父亲的明信片',' · Postcard to Father')+'</summary>'+quote(key)+'</details>')
 }
}
