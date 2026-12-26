// Durations are game minutes. The original left/seen fields remain valid in old saves.
const threads={
 dogger:{start:'1915-01-24',span:720,kind:'alert',lines:[
  '炮声好像还在耳边。|I can still hear the guns.',
  '原来只是有人在挪椅子。|It was only someone moving a chair.']},
 summer:{start:'1915-07-01',span:8640,kind:'alert',place:'desk',lines:[
  '门在身后响时，我还是会停一下。|I still pause when a door shuts behind me.',
  '想坐在能看见门的地方。|I’d like a seat where I can see the door.',
  '这次听见了脚步声。我没回头。|I heard footsteps this time. I didn’t turn around.']},
 jutland:{start:'1916-06-01',span:20160,kind:'spent',place:'telegraph',lines:[
  '有时还在等那封电报的下半句。|Sometimes I still wait for the rest of that signal.',
  '记得很清楚。只是写到这里，手就停了。|I remember it clearly. My hand just stops there.',
  '还会想起吕佐夫号。|I still think of Lützow.']},
 mutiny:{start:'1918-11-05',span:30240,kind:'loss',place:'mess',lines:[
  '刚才又想叫马蒂亚斯了。|I nearly called out to Matthias again.',
  '有句话想留给他。写到这里才想起来。|I had something to tell him. I only remembered as I wrote this.',
  '今天想在这里多坐一会儿。|I’d like to sit here a little longer today.']}
}
const dayKey=d=>Date.parse(d+'T00:00:00Z')/86400000
export function remember(s,id){
 const t=threads[id]
 if(t)(s.aftereffects??={})[id]??={left:t.span}
}
export function recall(s,id,date,place=''){
 const t=threads[id],row=s.aftereffects?.[id]
 if(!t?.place||!row||row.left>0||!s.historyDone?.[id]||date<=t.start||s.storyEffects===false||s.ignorePeriod===t.start||s.onWatch)return
 const anniversary=date.slice(5)===t.start.slice(5),year=date.slice(0,4)
 if(!anniversary&&place!==t.place)return
 if(row.seen?.[year]||dayKey(date)-dayKey(t.start)<Math.ceil(t.span/1440)+2)return
 ;(row.seen??={})[year]=true
 row.left=anniversary?240:75
 row.echoDate=date
}
export function burden(s,date){
 if(s.storyEffects===false||!s.aftereffects)return
 let best
 for(const [id,t] of Object.entries(threads)){
  const row=s.aftereffects[id],left=row?.left
  if(!(left>0)||date<(row.echoDate||t.start)||s.ignorePeriod===t.start)continue
  const part=left/t.span
  const degree=row.echoDate||part<=.2||t.span<1440?1:part>.58&&t.kind!=='alert'?3:2
  const index=row.echoDate?t.lines.length-1:Math.min(t.lines.length-1,Math.max(0,Math.floor((1-part)*t.lines.length)))
  if(!best||degree>=best.degree)best={start:t.start,id,degree,kind:t.kind,line:t.lines[index]}
 }
 return best
}
export function recover(s,minutes,date){
 if(!(minutes>0&&Number.isFinite(minutes)))return
 for(const [id,row] of Object.entries(s.aftereffects||{})){
  if(threads[id]&&date>=(row.echoDate||threads[id].start))row.left=Math.max(0,row.left-minutes)
 }
}
// Only credit newly skipped time. Rewinding the calendar never restores a spent episode.
export function skipRest(s,from,to,oldTime=0,newTime=0){
 if(to<=from)return
 for(const [id,row] of Object.entries(s.aftereffects||{})){
  if(!threads[id]||!row.left)continue
  const begin=Math.max(dayKey(row.echoDate||threads[id].start)*1440,dayKey(from)*1440+oldTime,row.through??-Infinity)
  const end=dayKey(to)*1440+newTime
  if(end<=begin)continue
  row.left=Math.max(0,row.left-(end-begin))
  row.through=end
 }
}
export function request(s,id){
 s.wanted={id,left:90}
}
export function grant(s,id){
 const asked=s.wanted?.id===id&&s.wanted.left>0
 const today=s.dayWishes?.day===s.day&&s.dayWishes?.ids?.includes(id)&&!s.fineDays?.[s.day]
 if(!asked&&!today)return
 if(asked)delete s.wanted
 if(today)(s.fineDays??={})[s.day]=id
 s.mood=Math.min(100,s.mood+3)
 if(s.mood>=35&&!s.cryMinutes&&!s.dawnRest)s.smallSmile=2
}
export function lived(s,n,date){
 recover(s,n,date)
 if(s.smallSmile)s.smallSmile=Math.max(0,s.smallSmile-Math.min(n,1))
 if(s.wanted&&(s.wanted.left-=n)<=0)delete s.wanted
 if(s.hand==='orca'&&s.orca==='hold'&&!s.cryMinutes&&date>='1915-01-21'){
  s.hugTime=(s.hugTime||0)+n
  const gain=Math.floor(s.hugTime/10)
  s.hugTime%=10
  if(gain)s.mood=Math.min(100,s.mood+gain)
 }
}
export const daytime=s=>s.time>=360&&s.time<1200
export function askRest(s,reply){
 if(!daytime(s))return true
 const tries=s.bedRequests??={}
 const n=tries[s.day]=Math.min(3,(tries[s.day]||0)+1)
 const agree=n===3&&s.mood>=85
 const lines=[
 'Jetzt schon? Es ist noch hell.｜现在就睡吗？天还亮着呢。｜Already? It’s still light.',
 'Ich bin doch noch gar nicht müde.｜我还一点都不困嘛。｜But I’m not tired yet.',
 agree?'Ach, nur ein Weilchen, ja?｜那就只睡一小会儿，好吗？｜Oh, just a little while, all right?':'Bitte, lass mich noch ein bisschen aufbleiben.｜让我再待一小会儿嘛，好不好？｜Please, let me stay up a little longer.'
 ]
 const [de,zh,en]=lines[n-1].split('｜')
 reply(de,zh,en,agree)
 if(agree)delete tries[s.day]
 return agree
}
