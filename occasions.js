import {copies,reply} from './correspondence.js'
import {grant} from './feelings.js'
import {dayCard} from "./collage.js"
import {L,tr,discover} from './journal.js'
import {speechText} from './fragments.js'
import {service,worldDate,available} from './service.js'
import {plate} from './plates.js'
import {outfitFor} from './wardrobe.js'
import {people} from './life.js'
const originals={
 1915:'Mein lieber Konstantin, zum fünfzehnten Geburtstag alles Gute! Das Geld ist unterwegs. Passt Dir der Rock noch? Die Zeile, in der Du von Deiner ersten eigenen Wache schreibst, habe ich meinen Kollegen zweimal vorgelesen. Dein Vater',
 1916:'Mein lieber Konstantin, ich gratuliere Dir zum sechzehnten Geburtstag. Das Geld habe ich wie immer geschickt. Trag bei der Kälte Deine Handschuhe. Das kleine Fenster am Ende Deines Briefs habe ich lange betrachtet. Schlaf heute Nacht gut. Dein Vater',
 1917:'Mein lieber Konstantin, alles Gute zum siebzehnten Geburtstag! Das Geld ist abgeschickt. Was Deine Frage betrifft, so wollen wir es dieses Jahr doch einrichten, dass wir uns sehen. So vieles möchte ich Dir selber sagen. Dein Vater',
 1918:'Mein Konstantin, zu Deinem achtzehnten Geburtstag meinen herzlichsten Glückwunsch. Das Bild vom letzten Jahr steht noch auf meinem Schreibtisch. Du saßest auf meiner Armlehne, und ich wagte kaum, mich zu rühren. Wenn Du wieder nach Hause kommst, setz Dich doch wieder zu mir. Dein Vater',
 1919:'Mein Konstantin, ich weiß nicht, wann dieser Brief Dich erreichen wird. Alles Gute zum neunzehnten Geburtstag! Wegen des Geldes und der Pakete erkundige ich mich noch. Schreib mir, und sei es nur ein Wort. Wenn Du nach Hause kommst, hole ich Dich ab. Dein Vater'
}
const letterText=y=>'<p lang="de">'+originals[y]+'</p><p class="translation">'+tr(birthdays[y][5])+'</p>'
const birthdays={
1915:['草莓奶油蛋糕|Strawberry cream cake','哈格多恩把一只小虎鲸塞进他掌心。莫里茨送的是一只黄铜镜头盖，里面刻了 K. L. F.。|Hagedorn slips a plush orca into his hand. Moritz gives him a brass lens cap engraved K. L. F.',
'Fünfzehn! Jetzt haben Sie zwei bei der Wache.|十五岁了！值更时多了个伴。|Fifteen! You have a watchmate now.',
'Der bleibt bei mir.|它归我了。|He’s staying with me.','Wie heißt er?|它叫什么？|What’s his name?',
'亲爱的康斯塔丁，祝你十五岁生日快乐。钱已寄出。制服可还合身？你来信说已能独立值更，我把那一行念给同僚听了两遍。父亲。|My dear Konstantin, happy fifteenth birthday. The money is on its way. Does your coat still fit? I read the line about your first watch aloud to my colleagues twice. Father.'],
1916:['巧克力夹心蛋糕|Chocolate layer cake','第一无线电官把一只皮套推过来。一支自动铅笔，旁边还藏了一小管替芯。|The First Wireless Officer slides over a leather case. A propelling pencil, with spare leads tucked inside.',
'Sechzehn. Heute schreibe ich für Sie mit.|十六岁了。今天我替你记。|Sixteen. I’ll keep the notes for you today.',
'Nur heute?|只限今天？|Only today?','Die Schrift kenne ich.|我认得您的字。|I know your hand.',
'亲爱的康斯塔丁，十六岁生日快乐。钱照例寄了。天冷记得戴手套。你上次在信末画的那扇窗，我看了很久。愿你今晚睡得踏实。父亲。|My dear Konstantin, happy sixteenth birthday. I sent the usual sum. Wear gloves in the cold. I spent a long time looking at the window you drew at the end of your letter. Sleep well tonight. Father.'],
1917:['樱桃奶油蛋糕|Cherry cream cake','同僚替他留了靠灯的位置。礼盒里的唱片正是那首弹到一半总会停一停的夜曲。|They save him the place by the lamp. The record is the nocturne that always makes him pause halfway through.',
'Siebzehn. Schön, dass Sie wieder da sind.|十七岁。你回来了，真好。|Seventeen. Good to have you back.',
'Bleiben Sie noch?|您再坐会儿？|Will you stay?','Spielen wir sie gleich.|现在就放吧。|Let’s play it now.',
'亲爱的康斯塔丁，祝你十七岁生日快乐。钱寄了。至于你一直问的那件事，今年我们想办法见一面。我有许多话想亲口对你说。父亲。|My dear Konstantin, happy seventeenth birthday. The money is sent. About the question you keep asking, let us find a way to meet this year. There is much I want to tell you in person. Father.'],
1918:['焦糖千层蛋糕|Caramel layer cake','蝴蝶结下面压着一本小相册，第一页夹着一张合照。他的手指在相片边上停了停。|A little album under the ribbon. On the first page, a photograph of them together. His fingers linger at the edge.',
'Mit achtzehn dürfen Sie mit aufs Bild.|十八岁了，这回也得让人拍一张。|At eighteen you must let someone photograph you too.',
'Zusammen, bitte.|请一起。|Together, please.','Noch eine Aufnahme.|再拍一张。|One more exposure.',
'我的康斯塔丁，十八岁生日快乐。去年的照片还立在我桌上。你挤在我椅子的扶手上，害得我一动都不敢动。下次回家，还是坐这边吧。父亲。|My Konstantin, happy eighteenth birthday. Last year’s photograph is still on my desk. You perched on the arm of my chair and I hardly dared move. Save that seat for next time. Father.'],
1919:['小果干面包蛋糕|A little fruit loaf','斯卡帕湾。面包切成很薄的片。一副手织的深蓝手套放在他面前，没有人催他吹蜡烛。|Scapa Flow. Thin slices of fruit loaf. Someone leaves a pair of hand-knitted navy gloves. No one hurries him.',
'Neunzehn. Für Sie ist immer ein Platz frei.|十九岁了。这里总有你的位置。|Nineteen. There will always be a place for you.',
'Danke. Ich bleibe.|谢谢。我坐一会儿。|Thank you. I’ll stay.','Ein Stück, bitte.|请给我一片。|One slice, please.',
'我的康斯塔丁，我不知道这封信几时能到。十九岁生日快乐。钱和包裹的事我还在打听。回信哪怕只写一个字也好。你回家的那一天，我去接你。父亲。|My Konstantin, I do not know when this will reach you. Happy nineteenth birthday. I am still asking about parcels and money. Even a single word in reply will do. I shall meet you when you come home. Father.']}
import {birthdayItems} from './insignia.js'
export const orcaName='Plush orca'
export function picture(node,id,beat,s,year){
 const frame=plate(id,beat,outfitFor(s),year)
 frame.className='memoryPlate';node.append(frame)
}
import {post} from './intervals.js'
export function occasions(api){
 const {show,add,btn,state,save,close,toast,enter,celebrate,faces}=api
 function archive(){
  const s=state()
  show(L('信件与心愿','Letters & wishes'),'book')
  const list=Object.keys(s.birthdays||{}).filter(y=>s.birthdays[y].letter!=='waiting'&&y+'-01-21'<=worldDate(s)).sort().reverse()
  const mail=post.map(([id,name,body],i)=>({name,body,i,day:s.incidents?.['post'+i]})).filter(m=>m.day!=null&&m.day<=s.day).sort((a,b)=>b.day-a.day)
  copies(s,add)
  for(const m of mail){
   const entry=add('<details class="paperEntry familyLetter noTranslate"><summary>'+worldDate(m)+' · '+tr(m.name)+'</summary><p>'+tr(m.body)+'</p></details>')
   reply(api,'post'+m.i,entry)
  }
  if(!list.length&&!mail.length&&!Object.values(s.outbox||{}).some(m=>m.day<=s.day))add('<p>'+L('还没有收进来的信。','No letters filed yet.')+'</p>')
  for(const y of list){
   const a=s.birthdays[y],b=birthdays[y]
   add('<h3 class="inkYear">'+y+'</h3>')
   const item=add('<details class="paperEntry familyLetter noTranslate"><summary>'+y+' · '+L('父亲的信','From Father')+'</summary>'+letterText(y)+'<p></p></details>')
   item.lastChild.textContent=a.wish?L('心愿　','Wish　')+a.wish:''
   reply(api,'family'+y,item)
  }
  btn('Leave',close)
 }
 function waiting(){
  const s=state()
  return Object.keys(s.birthdays||{}).filter(y=>s.birthdays[y].letter==='waiting'&&y+'-01-21'<=worldDate(s))
 }
 function arrival(){
  const s=state(),post=waiting().filter(y=>!s.birthdays[y].notified)
  if(!post.length)return ''
  post.forEach(y=>s.birthdays[y].notified=true)
  save()
  return L('父亲的信到了。','A letter from Father has arrived.')
 }
 function desk(){
  for(const y of waiting())btn(L('拆开父亲的来信','Open Father’s letter'),()=>{
   const s=state();s.birthdays[y].letter='kept'
   show(L('父亲的来信','A letter from Father'),'book','<small>'+y+'</small><article class="paperEntry familyLetter noTranslate">'+letterText(y)+'</article>')
   discover(s,'birthdayPost','父亲每年都给他写生日信。','His father writes every birthday.',api)
   save();btn(L('收进信匣','File the letter'),close);btn(L('翻看旧信','Earlier letters'),archive)
  },y).classList.add('hot')
  if(state().outbox||Object.keys(state().incidents||{}).some(k=>k.startsWith('post'))||Object.keys(state().birthdays||{}).some(y=>state().birthdays[y].letter!=='waiting'))btn(L('信件与心愿','Letters & wishes'),archive)
 }
 function party(){
  const s=state(),q=service(s),year=+q.d.slice(0,4),b=birthdays[year]
  if(!b||!q.d.endsWith('01-21')||s.time<1020||s.birthdays?.[year])return
  celebrate()
  show(L(q.age+' 岁的生日','Birthday · '+q.age),'star','<small>'+q.d+' · '+q.ship+' · '+tr(b[0])+'</small>')
  picture(add('<div></div>'),'birthday',0,s,year)
  add('<p>'+speechText(b[2])+'</p><p>'+tr(b[1])+'</p>')
  for(const reply of b.slice(3,5))btn(speechText(reply),()=>{
   show(L('吹蜡烛以前','Before blowing out the candles'),'book','<p>'+speechText(reply)+'</p>')
   faces.react(year===1919?'Sad':year===1917?'Shy':'Happy')
   const wish=add('<textarea class="inkPage noTranslate" maxlength="500" rows="2"></textarea>')
   wish.placeholder=L('今年想许什么愿？可以留空。','A wish for this year, if you like…')
   wish.value=s.bdayDraft?.[year]||''
   wish.oninput=()=>{(s.bdayDraft??={})[year]=wish.value;save()}
   btn(L('吹灭蜡烛','Blow out the candles'),()=>{
    ;(s.birthdays??={})[year]={wish:wish.value.trim(),reply,letter:'waiting',place:s.inPotsdam?'Potsdam':s.ship?service(s).ship:service(s).port};delete (s.bdayDraft||{})[year]
    s.bag[birthdayItems[year-1915]]=1
    if(year===1915){s.recentObject={day:s.day,id:'orca'};s.orca='hold';s.bag[orcaName]=1;s.hand='orca'}
    save();close();faces.calm?.()
   })
  })
 }
 const trFor=(str,n)=>str.split('|')[n]
 function toy(){
  const s=state()
  show(L('小虎鲸','Little orca'),'heart','<p>'+L('哈格多恩送的。肚子那块白绒已经被摸得很顺了。','From Hagedorn. The white plush on its belly is worn smooth.')+'</p>')
  for(const [v,name] of [['hold','拿在手上|Carry'],['bed','放在枕边|Leave on the bunk'],['hug','抱着睡觉|Cuddle at bedtime'],['bag','放回包里|Pack away']])btn(tr(name),()=>{
   if(v==='hold'||v==='hug'){grant(s,'orca');s.recentObject={day:s.day,id:'orca'}};s.orca=v;if(v==='hold')s.hand='orca';else if(s.hand==='orca')s.hand=''
   if(v==='hug')toast(L('上铺躺下或睡觉时就会抱着它。','He’ll cuddle it when he lies down.'))
   save();api.backPage()
  },v===s.orca?'✓':'')
 }
 function greet(id){
  const s=state(),q=service(s),d=q.d.slice(5),year=+q.d.slice(0,4)
  const birthday=d==='01-21',eve=d==='12-24'
  if((!birthday&&!eve&&d!=='12-25')||!available(s,id)||id==='dog'||!people.some(p=>p[0]===id))return ''
  if(birthday&&(!(s.life?.relations[id]?.familiar>=15)||s.time<360))return ''
  const key=q.d+id
  if((s.holidays??={})[key]||!birthday&&(s.holidays[year+'-12-24'+id]||s.holidays[year+'-12-25'+id]))return ''
  s.holidays[key]=1;save()
  let text=birthday?['Alles Gute zum '+q.age+'. Geburtstag!|祝你 '+q.age+' 岁生日快乐！|Happy birthday, '+q.age+' today!','Zum Geburtstag alles Gute, schon '+q.age+'!|生日快乐，都 '+q.age+' 岁了！|Best wishes, already '+q.age+'!','Herzlichen Glückwunsch zum '+q.age+'.!|恭喜，今天满 '+q.age+' 岁了。|Many happy returns on your '+q.age+'th birthday!'][(year+id.length)%3]:eve?'Einen schönen Heiligabend!|祝您平安夜愉快。|A peaceful Christmas Eve!':'Frohe Weihnachten!|圣诞快乐！|Merry Christmas!'
  return speechText(text)
 }
 function tick(){
  const s=state(),q=service(s)
  if(!q.d.endsWith('01-21')||!birthdays[q.d.slice(0,4)])return
  const y=q.d.slice(0,4)
  if(s.time>=360&&s.time<1020&&s.morning!==y&&!s.birthdays?.[y]&&!(s.greeted??={})[y]){s.greeted[y]=true
   s.morning=y
   show(L('生日快乐，康斯塔丁。','Happy birthday, Konstantin.'),'heart','<p>'+L('今天满 '+q.age+' 岁了。','You turn '+q.age+' today.')+'</p>')
   dayCard(add("<div></div>"),q.d)
   btn('Continue',close)
   save()
  }
  if(s.time>=1020&&!s.birthdays?.[y]&&s.partyOffer!==y&&!(s.offered??={})[y]){s.offered[y]=true
   s.partyOffer=y;save()
   show(L('餐厅里留了个位置','A seat in the wardroom'),'heart','<p>'+L('今天满 '+q.age+' 岁了。有人敲了敲门，说军官们在餐厅等他。','He turns '+q.age+' today. A knock at the door. The officers are waiting in the wardroom.')+'</p>')
   btn(L('知道了','Understood'),()=>{close();api.inMess?.()&&party()})
  }
 }
 return {archive,party,toy,tick,greet,arrival,desk}
}
