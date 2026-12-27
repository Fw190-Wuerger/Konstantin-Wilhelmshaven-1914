// Identifiers only in saves. Localise when presenting, including on a restored date.
import {service,subdued} from './service.js'
import {afterDawn} from './spirits.js'
import {uprising} from './harbour81.js'
import {tr} from './journal.js'
const wishes={
 rest:'要是能早点躺下就好了。|I’d like to lie down a little earlier.',
 sit:'让我坐一会儿吧。|I’d like to sit down for a while.',
 orca:'想抱一会儿小虎鲸。|I’d like to hold my little orca.',
 read:'我还想再读两页。|I’d like to read another page or two.',
 books:'今天想去书店看看。|I’d like to stop at the bookshop today.',
 coffee:'想坐下来，慢慢喝一杯。|I’d like to take my time over a cup.',
 sweet:'还想吃一点甜的。|I could do with something sweet.',
 bridge:'想看看桥那边的光。|I’d like to see the light on the far side of the bridge.',
 restGarden:'想在花园的长椅边待一会儿。|I’d like to linger by the garden bench.',
 glass:'想去西栈桥吹吹风。|I’d like a little air on the west pier.',
 music:'想去琴行看看。也许能弹一会儿。|I might stop at the music shop and play a little.',
 bow:'想去舰艏看看。|I’d like a look over the bow.',
 stern:'想在舰尾待一会儿。|I’d like a few minutes at the stern.',
 mess:'想去军官餐厅坐坐。|I’d like to spend some time in the wardroom.',
 aftScope:'想用望远镜看看远处。|I’d like a look through the glasses.',
 captain:'想见见舰长。几句话就好。|I’d like a word with the captain.',
 hagedorn:'想和哈格多恩先生聊两句。|I’d like a word with Herr Hagedorn.',
 officer:'想去看看马蒂亚斯。|I’d like to see Matthias.',
 arcade:'想去看看花店的橱窗。|I’d like to see the florist’s window.',
 bakery:'想看看点心店今天烤了什么。|I wonder what they baked today.',
 post:'有点想家。想寄张明信片。|A little homesick. I’d like to send a card.'
}
export function wishList(s,w,season){
 if(s.onWatch||s.fineDays?.[s.day])return []
 const q=service(s),land=!q.voyage&&!s.inPotsdam,shops=land&&!uprising(q.d)
 const deck=q.hull&&!s.inPotsdam,wet=['mist','wind','snow','rain'].includes(w)
 const a=s.impressions?.[s.day]||{},recent=r=>r&&r.day<=s.day&&(r.day>=s.day-1||s.previousNight?.day===s.day&&s.previousNight.from===r.day)
 const orca=deck&&q.d>='1915-01-21'&&s.bag?.['Plush orca']&&s.hand!=='orca'
 const read=s.lastOwnedBook&&s.bag?.[s.lastOwnedBook]&&!a.read
 const quiet=s.mood<35||s.cryMinutes>0||s.griefMinutes>0||subdued(s)||afterDawn(s)
 const tired=s.energy<35||s.time>=1320||s.time<360
 const rest=deck||s.inPotsdam?'rest':'sit'
 if(quiet||tired)return [...new Set([tired&&rest,orca&&'orca','sit',read&&'read'].filter(Boolean))].slice(0,2)
 const special=[
  recent(s.recentMeal)&&s.recentMeal.kind==='cake'&&shops&&!a.coffee&&'coffee',
  recent(s.recentItem)&&read&&s.recentItem.a===s.lastOwnedBook&&'read',
  recent(s.recentObject)&&s.recentObject.id==='orca'&&orca&&'orca',
  wet&&read&&'read',wet&&shops&&!a.coffee&&'coffee',
  s.energy<50&&'sit'
 ].filter(Boolean)
 const pool=[]
 if(shops){
  pool.push('books',({spring:'arcade',summer:'glass',autumn:'bakery',winter:'music'})[season])
  if(!a.ate&&!(recent(s.recentMeal)&&s.recentMeal.kind==='cake'))pool.push('sweet')
  if(!wet)pool.push('restGarden','bridge')
  if(s.bag?.Postcard&&s.bag?.['Postage stamp']&&!s.outbox?.['card'+s.day])pool.push('post')
 }
 if(deck){
  const favourite={Seydlitz:'bow','Lützow':'stern','König':'aftScope'}[q.hull]
  pool.push('mess',...(wet?['sit']:[favourite,'stern','bow','aftScope']))
 }
 if(orca)pool.push('orca')
 if(read)pool.push('read')
 for(const id of ['captain','hagedorn','officer']){
  const r=s.life?.relations?.[id]
  if(deck&&q[id]&&r?.trust>0&&r.firstDay<=s.day&&!r.daily?.[s.day]&&a.partner!==id)pool.push(id)
 }
 if(!pool.length)pool.push('sit')
 const options=pool.filter(k=>k&&(!recent(s.recentObject)||s.recentObject.id!==k))
 const i=Math.abs(s.day+q.hull.length)%Math.max(1,options.length)
 return [...new Set([...special,...options.slice(i),...options.slice(0,i),'sit'])].slice(0,3)
}
export const wishText=id=>tr(wishes[id])
export function listen(s,w,season){
 const ids=wishList(s,w,season)
 s.dayWishes={day:s.day,ids:ids.map(id=>id==='restGarden'?'gardenBench':id)}
 return ids.map(wishText)
}
