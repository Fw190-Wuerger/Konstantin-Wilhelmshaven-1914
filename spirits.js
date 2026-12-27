import {recover} from './feelings.js'
// Fatigue and everyday mood are independent of the optional chapter overlays.
export const sleepyTears=s=>s.mood<40&&!s.onWatch&&(s.energy<15||!!s.bedtime?.asked&&s.bedtime.night===nightIndex(s))
export const low=s=>sleepyTears(s)||s.mood<35||s.griefMinutes>0||s.cryMinutes>0
export const lowFace={name:'Sad',v:[3,0,1,2,-2,0,0,0,0],g:'still',loop:false}
export const toSix=s=>(360-Math.floor(s.time)+1440)%1440||1440
const mornings=new WeakMap()
export const afterDawn=s=>s.dawnRest>0
const spent={name:'Tired',v:[1,0,1,2,-2,0,0,0,0],pose:'still',g:'still',loop:false}

export function waking(s){
 if(afterDawn(s))return spent
 const m=mornings.get(s)
 if(!m)return
 const t=performance.now()-m.start
 if(t<0||t>5400||low(s))return
 return m.good?{name:'Happy',v:[4,0,0,0,1,1,0,0],pose:t<1980?['lift','knuckle','rub','rub2','rub','rub2','rub','knuckle','settle'][Math.floor(t/220)]:'still'}:{name:'Tired',v:[1,0,1,1,-2,0,0,0],pose:'doze'}
}
export function tears(s,minutes=0){
 if(afterDawn(s))s.dawnRest=Math.max(0,s.dawnRest-minutes)
 if(s.cryMinutes>0)s.cryMinutes=s.mood>=40?0:Math.max(0,s.cryMinutes-minutes)
 if(s.mood>0){s.atZero=false;return}
 if(!s.atZero&&!s.cryMinutes){s.cryMinutes=180;s.atZero=true;if((s.bedtime?.steps||s.bedtime?.penalties)&&s.bedtime.night===nightIndex(s)&&s.dawnNight!==s.bedtime.night)s.cryScene=true}
}
export function nap(s,delay=0){
 mornings.set(s,{good:false,start:performance.now()+delay})
}
const previousNight=s=>s.previousNight?.day===s.day?s.previousNight.from:s.day-1
export function wake(s,minutes,delay=0){
 recover(s,Math.min(240,minutes/2),new Date(Date.UTC(1914,5,s.day)).toISOString().slice(0,10))
 const rough=s.dawnNight!=null && s.dawnNight===previousNight(s)
 delete s.dawnNight
 if(rough)s.dawnRest=120
 mornings.set(s,{good:!rough&&minutes>=360,start:performance.now()+delay})
 s.atZero=false;delete s.bedtime
 s.mood=minutes<360?55:s.mood>=90?(s.mood>=95&&minutes>=480?100:95):85
 s.lastNight={day:s.day,minutes,woke:s.mood}
 if(s.expression?.name==='Pretend sad')s.expression={name:'Calm'}
}
export function walkCost(s,meters,weather,running){
 const wet=['rain','snow','wind'].includes(weather)
 const tired=s.energy<15?.085:s.energy<35?.04:0
 return meters*(.018+tired+(running?.027:0)+(wet?.027:0)+(s.time<300||s.time>=1380?.052:0))
}
export function coldLine(line){
 if(!line)return
 if(/thank|danke/i.test(line))return ['Danke.','谢谢。','Thank you.']
 if(/coffee|milk|tea\b/i.test(line))return ['Ja, bitte.','嗯。','Yes, please.']
 if(/half\?/i.test(line))return ['Hier.','给。','Here.']
 if(/music|know this/i.test(line))return ['Kennen Sie das?','听过么？','Know it?']
 if(/hour|stay|hurry/i.test(line))return ['Wie Sie wollen.','随您。','As you wish.']
 if(/\?/.test(line))return ['Und?','然后呢？','And?']
 return ['Verstanden.','知道了。','Understood.']
}
export const nightIndex=s=>s.time>=1380?s.day:s.time<360?previousNight(s):null
export const grumpy=s=>s.bedtime?.penalties>0&&s.bedtime.night===nightIndex(s)
const working=new Set(['berth','ladder','boat','bow','stern','wheelhouse','chart','quarter','locker','signalBridge','telegraph','weather','engine','chain','work','clock','bell','papers','bunk','lamp','time'])
export function stayOut(s,id){
 const b=s.bedtime
 if(!b||b.night!==nightIndex(s)||!b.asked||working.has(id)||s.onWatch)return 0
 if(s.mood<=0||s.cryScene)return 0
 b.steps=(b.steps??(3*b.penalties+b.count))+1
 b.rate=Math.min(100,5+5*b.steps)
 s.mood=Math.round(s.mood*(100-b.rate))/100
 if(s.mood<1)s.mood=0
 const prompt=++b.count>=3
 if(prompt){b.count=0;b.penalties++}
 if(!s.mood)b.pending=false
 tears(s)
 b.pending=s.mood>0&&(prompt||!!b.pending)
 s.expression={name:'Calm'}
 return 2
}

// Freeze only the unfinished night when leaving a posting. Keep the CG archive global.
export function switchSleep(s,from,to,oldDay){
 const key=q=>q.voyage?.[2]==='Scapa Flow'?'Scapa':q.hull||q.role
 const a=key(from),b=key(to)
 if(a===b)return
 mornings.delete(s)
 const fields=['cryMinutes','cryScene','atZero','dawnNight','dawnRest','bedtime']
 const active=s.cryMinutes>0||s.cryScene||s.atZero||s.dawnNight!=null||s.dawnRest>0
 const saved=s.sleepByPosting?.[b]
 if(active||s.bedtime){
  const row={day:oldDay}
  for(const k of fields){if(s[k]!=null)row[k]=s[k];delete s[k]}
  if(active&&s.mood<40){
   row.mood=s.mood
   s.mood=saved?.returnMood??(s.lastNight?.woke>=40?s.lastNight.woke:85)
  }
  ;(s.sleepByPosting??={})[a]=row
 }
 if(saved){
  const {day,returnMood,...values}=saved
  if(values.mood!=null&&!active)(s.sleepByPosting[a]??={day:oldDay}).returnMood=s.mood
  if(values.dawnNight!=null)values.dawnNight+=s.day-day
  if(values.bedtime?.night!=null)values.bedtime.night+=s.day-day
  Object.assign(s,values)
  delete s.sleepByPosting[b]
 }
}
