import {mayOffer,mark,reserved} from './intervals.js'
import {career} from './laufbahn.js'
import {credit} from './dates.js'
import {L} from './journal.js'
import {available,service} from './service.js'
// Shore-leave simulation; amounts, appointments and weather are fictional game values.
const conditions={
 clear:{name:'Clear',sky:'#b5dce8',fog:0,shade:0,wind:'Light breeze',temp:19},
 overcast:{name:'Overcast',sky:'#9da9ba',fog:.1,shade:.14,wind:'Westerly breeze',temp:16},
 rain:{name:'Rain',sky:'#8398ab',fog:.23,shade:.25,wind:'Fresh breeze',temp:14},
 mist:{name:'Sea fog',sky:'#c4c9c8',fog:.41,shade:.06,wind:'Nearly calm',temp:13},
 wind:{name:'Windy',sky:'#a4becf',fog:.05,shade:.07,wind:'Strong westerly',temp:17},
 snow:{name:'Snow',sky:'#becbd5',fog:.35,shade:.12,wind:'Cold northerly',temp:0}
}
const officer=id=>['officer','captain','hagedorn'].includes(id)
export const people=[['hagedorn','Max Hagedorn'],['officer','Matthias von Rohdewald'],['captain','Moritz von Egidy'],['sailor','Duty sailor'],['cafe','Café proprietor'],['books','Bookseller'],['music','Music seller'],['news','Newsagent'],['fish','Fishmonger'],['stamp','Postcard seller'],['boat','Coxswain'],['tram','Conductor'],['crane','Dock worker'],['dog','Café dachshund']]
const stamp=s=>s.day*1440+Math.floor(s.time)
const band=(n)=>n<15?'Acquaintance':n<35?'Recognises him':n<60?'Familiar':n<85?'Trusted':L('朋友','Friend')
const cap=n=>Math.max(0,Math.min(100,n))
function random(n){let x=(Math.imul(n|0,1664525)+1013904223)>>>0;x^=x>>>16;x=Math.imul(x,2246822519);return (x>>>0)/4294967296}
export const seasons={spring:{name:'Spring',temp:-4,dawn:340,dusk:1140},summer:{name:'Summer',temp:0,dawn:300,dusk:1220},autumn:{name:'Autumn',temp:-7,dawn:410,dusk:1050},winter:{name:'Winter',temp:-13,dawn:475,dusk:940}}
export function seasonAt(day){const m=new Date(Date.UTC(1914,5,day)).getUTCMonth();return m>=2&&m<=4?'spring':m>=5&&m<=7?'summer':m>=8&&m<=10?'autumn':'winter'}
export function weatherAt(day,time,season=seasonAt(day)){
 const block=Math.floor(time/180),r=random(day*31+block*167+1914)
 return r<.34?'clear':r<.57?'overcast':r<.75?(season==='winter'?'snow':'rain'):r<.87?'wind':'mist'
}
export function lifeState(s){
 s.life??={}
 for(const [k,v] of Object.entries({relations:{},ledger:[],reserve:0,payDay:s.day-(s.time<420?1:0),errands:{},weather:'auto',season:'auto',stories:{},lastStory:stamp(s),pending:null}))s.life[k]??=v
 if(s.cash>99900){s.life.reserve+=s.cash-99900;s.cash=99900}
 if(s.life.pending?.id==='countChange')s.life.pending=null
 return s.life
}
const records=[
 {id:'rainShelter',title:'Rain at the awning',need:(s,w)=>!s.ship&&!s.coffee&&w==='rain',text:'The first drops have darkened the paving stones. There is room beneath an awning.',action:'Wait for the shower',m:5,e:5,t:15},
 {id:'fogRail',title:'Beyond the fog',need:(s,w)=>s.ship&&w==='mist',text:'The rail is cold. The farther end of the harbour has disappeared into white.',action:'Watch the water',m:4,e:2,t:10},
 {id:'sketchPause',title:'A page in the wind',need:(s,w)=>!s.ship&&!s.coffee&&['clear','overcast','wind'].includes(w)&&s.time>=420&&s.time<1120,text:'A folded sketchbook, a sheltered seat and ten minutes to spare.',action:'Stop to sketch',m:7,e:3,t:12},
 {id:'quietWindow',title:'A quiet window',need:(s)=>!!s.coffee,text:'The piano is playing. There is a moment before the next cup arrives.',action:'Stay at the window',m:6,e:4,t:9},
 {id:'nightRail',title:'The last lights',need:(s)=>s.time>=1140||s.time<365,text:'The evening lamps leave a narrow line of light along the rail.',action:'Watch the lights',m:5,e:2,t:10},
 {id:'winterCup',title:'A little warmth',need:(s,w,l)=>!s.ship&&!s.coffee&&w==='snow',text:'The snow gathers along the edge of the pavement. He cups his hands together.',action:'Warm his hands',m:5,e:2,t:6},
 {id:'windCap',title:'A sudden gust',need:(s,w)=>!s.coffee&&w==='wind',text:'A fresh gust lifts the loose curls at his nape. He catches his cap.',action:'Set the cap right',m:3,e:0,t:3}
]
export {conditions,records}
export function harborLife({nextPlayable,state,save,show,btn,add,close,journal,clock,money,adjust,toast,scene,go,get,log,invitations}){
 let lastWeather='',lastRoll=0
 const data=()=>lifeState(state())
 const seasonKey=()=>{const l=data();return seasons[l.season]?l.season:seasonAt(state().day)}
 function conditionAt(day,time){
  const l=data(),date=service({day}).d
  if(date>='1918-11-03'&&date<'1918-12-01')return 'rain'
  if(l.weather!=='auto')return l.weather
  if(!state().ship){
   if(date<'1914-08-01')return 'clear'
   if(date.startsWith('1916-06'))return 'overcast'
   if(date.startsWith('1918-11'))return 'rain'
  }
  return weatherAt(day,time,seasons[l.season]?l.season:seasonAt(day))
 }
 const weatherKey=()=>conditionAt(state().day,state().time)
 const weather=()=>{let key=weatherKey(),w=conditions[key],season=seasonKey();return {...w,date:service(state()).d,minute:state().time,season,key,temp:key==='snow'?(state().time<360||state().time>=1200?-2:0):w.temp+seasons[season].temp-(state().time<360||state().time>=1200?3:0)}}
 const darkness=()=>{let t=state().time,{dawn,dusk}=seasons[seasonKey()];return Math.max(0,Math.min(1,Math.max((t-dusk)/120,(dawn-t)/100)))}
 function ledger(amount,label){
  if(!amount)return
  const l=data();l.ledger.unshift({amount,label,day:state().day,time:clock()});l.ledger.length=Math.min(60,l.ledger.length)
 }
 function tickPay(){
  const s=state(),l=data(),day=s.day-(s.time<420?1:0)
  if(day>l.payDay){let n=0;const paid=l.paid??={}
   for(let d=l.payDay+1;d<=day;d++)if(!paid[d]){paid[d]=true;n++}
   l.payDay=day;if(!n)return;s.cash+=n*150;ledger(n*150,n===1?'Shore allowance':'Shore allowance · '+n+' days');log('Shore allowance received · '+money(n*150)+' M.');save();toast('Shore allowance · +'+money(n*150)+' M')}
 }
 function relationship(id,kind='talk',amount=3,label='A short conversation'){
  if(!people.some(x=>x[0]===id)||id==='officer'&&service(state()).d>='1918-11-05')return false
  let s=state(),l=data(),r=l.relations[id]??={familiar:0,trust:0,visits:0,last:{},memories:[]}
  // Unique interaction categories earn progress once per game day. Dialogue repetition isn't a money or relationship farm.
  const day=credit(r,s.day)
  if(day[kind])return false
  amount=Math.max(0,amount)
  r.firstDay=Math.min(r.firstDay??s.day,s.day);r.longestDay??=s.day
  r.earned={day:s.day,value:day.value};day[kind]=true
  const gain=Math.max(0,Math.min(5-r.earned.value,Math.ceil(amount/2)))
  const duty=/delivery|work|signal|promise|watch|duty|errand|help|wireless/i.test(kind)
  const privateTime=/gift|tea|coffee|cafe|meal|walk|sweet|hug|kiss/i.test(kind)
  const affection=duty?Math.floor(gain/2):gain
  const confidence=privateTime?Math.floor(gain/2):duty||id==='dog'?gain:Math.ceil(gain*.65)
  day.value=r.earned.value+=gain
  if(!/delivery|gift/.test(kind)&&!s.privateDays?.[s.day])Object.assign((s.impressions??={})[s.day]??={},{talk:people.find(x=>x[0]===id)?.[1]||id,partner:id})
  r.last[kind]=s.day;r.familiar=cap((r.familiar||0)+affection);r.trust=cap((r.trust||0)+confidence);r.visits++;r.memories.unshift({day:s.day,label});l.relations[id]=r;save();return true
 }
 function relationLine(id){
  const r=data().relations[id];if(!r)return ''
  return officer(id)?band(Math.min(r.familiar,r.trust)):L('相识','Acquaintance')
 }
 function relations(){
  show('Acquaintances','talk','<p>Familiarity grows through time spent together. Trust grows through completed conversations, shared activities and kept promises.</p>',true)
  btn('Shore invitations',invitations,'Wilhelmshaven').classList.add('hot')

  const l=data(),deck=add('<div class="lifePeople"></div>')
  for(let [id,name] of people){
   if(id==='officer'&&service(state()).d>='1918-11-05'){
    const card=document.createElement('article');card.className='lifeCard memorial'
    card.innerHTML='<h3>'+name+'</h3><small>† 5. XI. 1918　·　'+L('已故','Deceased')+'</small>'
    btn(L('翻看回忆','Remember'),()=>memories(id,name),'',false,card)
    deck.append(card);continue
   }
   if(!available(state(),id)&&(!l.relations[id]?.trust&&!l.relations[id]?.familiar)&&id!=='captain'&&!(id==='hagedorn'&&service(state()).d>='1914-08-01'))continue
   const r=l.relations[id]||{familiar:0,trust:0,visits:0,memories:[]}
   const item=document.createElement('article');item.className='lifeCard'
   const p=available(state(),id)?get(id):null
   item.innerHTML='<h3>'+name+'</h3><small>'+(officer(id)?band(Math.min(r.familiar,r.trust)):L('相识','Acquaintance'))+(p?' · '+(p.deck?'Aboard':'Ashore'):' · Away')+'</small><label>Familiarity <b>'+r.familiar+' / 100</b></label><progress value="'+r.familiar+'" max="100"></progress><label>Trust <b>'+r.trust+' / 100</b></label><progress value="'+r.trust+'" max="100"></progress><p class="lifeMemory"></p>'
   item.querySelector('.lifeMemory').textContent=r.memories.find(m=>m.day<=state().day)?.label||'No shared memories yet.'
   if(p&&(!service(state()).voyage||p.deck))btn('Find',()=>go(p),'',false,item)
   if(!p)btn('Check shore leave',invitations,'',false,item)
   if(id==='captain'||id==='hagedorn')btn(L('历史服役履历','Service record'),()=>{
    show(name,'anchor',career(id,service(state()).d,L(true,false)))
    btn('Back',relations)
   },service(state()).d.slice(0,7),false,item)
   if(r.memories.length)btn('Memories',()=>memories(id,name),'',false,item)
   deck.append(item)
  }
  btn('Back to journal',journal)
 }
 function memories(id,name){
  show(name,'book','<p>Shared memories</p>')
  if(id==='officer'&&service(state()).d>='1918-11-05'){
   const s=state(),n=s.remembered=(s.remembered||0)+1
   const [de,zh,en]=[['Seine Schrift.','是他的字。','His handwriting.'],['Zweimal. So hat er immer geklopft.','两下。他敲门总是敲两下。','Twice. He always knocked twice.'],['Ich hab gestern wieder zwei Tassen hingestellt.','昨天我又摆了两只杯子。','Yesterday I set out two cups again.'],['Matthias, du fehlst mir.','马蒂亚斯，我想你了。','Matthias, I miss you.'],['Bitte. Jetzt nicht mehr.','够了。先合上吧。','Please. Let’s put it away.']][Math.min(n-1,4)]
   if(n>=3)s.griefMinutes=25
   add('<div class="asideThought noTranslate"><span lang="de">„'+de+'“</span><br>'+L(zh,en)+(n>=3?L('　他低下头，眼泪落在手背上。','　Tears fall on the back of his hand.'):'')+'</div>')
   save()
  }
  for(let m of data().relations[id]?.memories||[]){if(m.day>state().day)continue;let row=add('<div class="row"></div>');row.textContent='Day '+m.day+' · '+m.label}
  btn('Back to acquaintances',relations)
 }
 function economy(){
  const s=state(),l=data()
  show('Pocket ledger','coin','<div class="ledgerSummary"><div><small>In pocket</small><strong>'+money(s.cash)+' M</strong></div><div><small>Kept in reserve</small><strong>'+money(l.reserve)+' M</strong></div></div><p class="note">Shore allowance: 1.50 M each day at 07:00 (game balance). Save extra coins in reserve or earn small errand payments.</p>')
  const field=add('<div class="ledgerTransfer"><label>Set pocket money (M) <input type="number" min="0" max="999" step="0.01" inputmode="decimal"></label></div>').querySelector('input')
  field.value=money(s.cash)
  btn('Set balance',()=>{
   const n=field.valueAsNumber
   if(!Number.isFinite(n)||n<0||n>999||!field.validity.valid)return toast('Enter an amount from 0 to 999 marks.')
   const cents=Math.round(n*100);ledger(cents-s.cash,'Set balance');s.cash=cents;save();economy()
  },'0–999 M')
  add('<small>Extra earnings go into reserve.</small>')
  const amount=add('<div class="ledgerTransfer"><label>Amount (M) <input type="number" min=".01" step=".01" value="1.00"></label></div>').querySelector('input')
  const transfer=dir=>{const cents=Math.round(Number(amount.value)*100);if(!Number.isSafeInteger(cents)||cents<=0||cents>(dir===1?s.cash:l.reserve)){toast('Not enough marks.');return}if(dir<0&&s.cash+cents>99900)return toast("Pocket limit reached.")
  l.reserve+=dir*cents;s.cash-=dir*cents;ledger(-dir*cents,dir===1?'Put in reserve':'Taken from reserve');save();economy()}
  const row=add('<div class="grid"></div>')
  btn('Put in reserve',()=>transfer(1),'',false,row);btn('Withdraw',()=>transfer(-1),'',false,row)
  btn('Harbour errands',errandList)
  add('<h3>Recent transactions</h3>')
  if(!l.ledger.length)add('<p>No transactions yet.</p>')
  for(let entry of l.ledger.slice(0,12)){
   const row=add('<div class="ledgerEntry"><span></span><b></b></div>')
   row.firstChild.textContent=entry.time+' · '+entry.label;row.lastChild.textContent=(entry.amount>=0?'+':'−')+money(Math.abs(entry.amount))+' M';row.lastChild.className=entry.amount>0?'credit':'debit'
  }
  btn('Back to journal',journal)
 }
 const jobs=[{id:'press',name:'Deliver a newspaper',from:'news',to:'post',pay:35},{id:'postcards',name:'Deliver the postcard bundle',from:'stamp',to:'news',pay:45},{id:'parcel',name:'Carry a wrapped book',from:'books',to:'cafe',pay:40}]
 function jobState(j){if(state().delivered?.[j.id+":"+state().day])return 2;const l=data(),r=l.errands[j.id];return r?.day===state().day?r.stage:0}
 function errandList(){
  show('Harbour errands','coin','<p>Pick up one small delivery, then bring it to its destination. Each errand can be completed once per day.</p>')
  for(let j of jobs){let n=jobState(j);btn(j.name,()=>go(get(n===1?j.to:j.from)),n===2?'Delivered':n===1?'Deliver · '+money(j.pay)+' M':'Collect · '+money(j.pay)+' M',n===2)}
  btn('Back to pocket ledger',economy)
 }
 function atPoint(p){
  for(let j of jobs){
   let n=jobState(j)
   if(p.id===j.from&&n===0)btn('Collect · '+j.name,()=>{data().errands[j.id]={day:state().day,stage:1};save();toast('Delivery collected');errandList()},money(j.pay)+' M on delivery')
   if(p.id===j.to&&n===1)btn('Hand over the delivery',()=>{data().errands[j.id]={day:state().day,stage:2};relationship(p.id,'delivery',5,'Delivered a parcel.');adjust(2,-1,j.pay,4,'Errand · '+j.name);toast('Delivery completed · +'+money(j.pay)+' M');errandList()},money(j.pay)+' M')
  }
 }
 function forecast(showPanel=show){
  const s=state(),w=weather(),l=data()
  showPanel('Harbour weather','sun','<div class="weatherReport"><small>'+seasons[w.season].name+'</small><strong>'+w.name+'</strong><b>'+w.temp+' °C</b><small>'+w.wind+' · '+(w.key==='mist'?'Poor visibility':w.key==='rain'?'Wet paving':w.key==='snow'?'Snow flurries':'Normal visibility')+'</small></div><p class="note">Weather changes in three-hour watches. These are simulated conditions, not an archival weather record.</p>')
  const row=add('<div class="forecast"></div>')
  const tomorrow=nextPlayable?nextPlayable(s):s.day+1
  for(let i=1;i<=4;i++){
   const n=Math.floor(s.time/180)*180+i*180,d=n<1440?s.day:tomorrow,h=n%1440,w=conditions[conditionAt(d,h)]
   const e=document.createElement('div');e.innerHTML='<small>'+String(Math.floor(h/60)).padStart(2,'0')+':00</small><b>'+w.name+'</b>';row.append(e)}
  const select=add('<label class="weatherSelect">Conditions <select aria-label="Conditions"><option value="auto">Automatic weather</option>'+Object.entries(conditions).map(([k,w])=>'<option value="'+k+'">'+w.name+'</option>').join('')+'</select></label>').querySelector('select')
  select.value=l.weather;select.onchange=()=>{l.weather=select.value;save();forecast(showPanel)}
  const sel=add('<label class="weatherSelect">Season <select aria-label="Season"><option value="auto">Calendar season</option>'+Object.entries(seasons).map(([k,v])=>'<option value="'+k+'">'+v.name+'</option>').join('')+'</select></label>').querySelector('select');sel.value=l.season||'auto';sel.onchange=()=>{l.season=sel.value;save();forecast(showPanel)}
  add('<p class="note">Choose a season to change scenery and daylight without altering the date. Calendar season follows the in-game date.</p>')
  btn('Return to the harbour',close)
 }
 function deferMoment(){
  const l=data(),e=l.pending
  if(!e)return
  if(records.some(r=>r.id===e.id)&&l.stories[e.id]==null)(l.deferred??={})[e.id]=e.day
  l.pending=null
 }
 function storyRoll(now,eligible){
  const s=state(),l=data(),current=stamp(s)
  if(current<l.lastStory)l.lastStory=current-12
  if(l.pending&&(l.pending.day!==s.day||!records.some(e=>e.id===l.pending.id)))deferMoment()
  if(!eligible||l.pending||now-lastRoll<12000||current-l.lastStory<12)return
  lastRoll=now
  if(!mayOffer(s)||s.inPotsdam||s.onWatch)return
  const available=records.filter(e=>e.need(s,weatherKey(),l)&&!s.done.includes('cg:'+e.id)&&l.stories[e.id]===undefined)
  if(!available.length)return
  // Clock and player position determine the available stories, not blind modal interruptions.
  const deferred=available.filter(e=>l.deferred?.[e.id]<s.day).sort((a,b)=>l.deferred[a.id]-l.deferred[b.id])[0]
  if(!deferred&&(reserved(s,'notice')||reserved(s,'visit'))&&s.time<1080)return
  const e=deferred||available[Math.floor(random(current+s.day*17)*available.length)]
  mark(s,"moment"+s.day)
  l.pending={id:e.id,day:s.day};save()
 }
 function pending(){const l=data();if(l.pending&&l.pending.day!==state().day)deferMoment();return l.pending?records.find(e=>e.id===l.pending.id):null}
 function moment(){
  const e=pending(),l=data()
  if(!e){show('Harbour moments','star','<p>No new moment right now. Walk, visit the café or spend time on deck. The weather, hour and acquaintances will change what happens.</p>');btn('Back to journal',journal);return}
  show('Harbour moment','star','<h3>'+e.title+'</h3><p>'+e.text+'</p>')
  const finishStory=()=>{l.stories[e.id]=state().day;if(l.deferred)delete l.deferred[e.id];l.pending=null;l.lastStory=stamp(state());save()}
  btn(e.action,()=>{finishStory();adjust(e.m,e.e,0,e.t);scene(e.id,close)}).classList.add('hot')
  btn('Let the moment pass',()=>{finishStory();close()});btn('Decide later',close)
 }
 function update(now,eligible){
  tickPay()
  const w=weatherKey()
  if(lastWeather!==w){lastWeather=w}
  storyRoll(now,eligible)
  return weather()
 }
 return {deferMoment,data,weather,weatherKey,seasonKey,darkness,ledger,tickPay,relationship,relationLine,relations,economy,errandList,atPoint,forecast,update,pending,moment}
}
