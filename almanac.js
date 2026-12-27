import {fleetDates} from './fleet-records.js'
import {officerDates} from './laufbahn.js'
import {promotedOn} from './wire-rank.js'
import {weatherAt} from './life.js'
import {visitOffset,printedDay} from './service.js'
import {dayFromDate,worldLast,nextWorldDay} from './profile.js'
import {service,chapters,passages,windows,worldDate} from './service.js'
import {L} from './journal.js'
import {sequence} from './chronicle.js'
import {episodes} from './chapters.js'
import {jobs} from './harbour81.js'

const iso=date=>date.toISOString().slice(0,10)
export const nextMonth=s=>iso(new Date(Date.UTC(+service(s).d.slice(0,4),+service(s).d.slice(5,7),1)))
export const nextDate=s=>iso(new Date(Date.UTC(1914,5,s.day+1)))
// Keep calendar dates real. Only normal overnight transitions follow the monthly rhythm.
const fixed=new Set(['1915-08-23','1915-09-07','1916-09-08','1917-05-08','1917-06-30',
 '1917-07-21','1918-09-01','1918-11-03','1918-11-10','1919-06-20',worldLast])
for(const [,d] of sequence)fixed.add(d)
for(const [d] of [...chapters,...jobs])fixed.add(d)
for(const [a,b] of passages){
 fixed.add(a)
 if(b){
  fixed.add(b)
  if(dayFromDate(b)-dayFromDate(a)>2)fixed.add(iso(new Date((Date.parse(a)+Date.parse(b))/2)))
 }
}
for(let y=1914;y<=1919;y++){
 for(const md of ['01-01','01-21','12-24','12-25','12-31'])fixed.add(y+'-'+md)
 if(y>=1918)fixed.add(y+'-11-05')
}
// Schedule existing opportunities, never grant their outcome or roll extra events.
for(const d of [promotedOn,...fleetDates,...officerDates,...Object.keys(episodes)])fixed.add(d)
for(const [,end] of jobs)fixed.add(worldDate({day:dayFromDate(end)+1}))
fixed.add('1918-11-12')
for(const [id,ranges] of Object.entries(windows))for(const [a,b] of ranges){
 const day=dayFromDate(a)+visitOffset(id,a,b)
 const q=service({day})
 if(!q.voyage&&!q[id]&&q.port==='Wilhelmshaven')fixed.add(q.d)
}
function gardenDates(s){
 const dates=new Set()
 for(const planted of Object.values(s.homeVilla?.planted||{})){
  if(!Number.isInteger(planted))continue
  for(const age of [2,5,12]){
   const day=planted+age,d=worldDate({day}),m=+d.slice(5,7)
   if(m>=4&&m<=10&&d<=worldLast)dates.add(day)
  }
 }
 return dates
}
const quota={
 1914:[0,0,0,0,0,6,6,6,5,5,5,9],
 1915:[8,5,5,5,5,5,5,6,7,6,5,6],
 1916:[5,7,6,6,9,8,5,7,6,6,7,6],
 1917:[5,5,6,5,6,6,5,4,5,6,5,7],
 1918:[5,6,6,5,5,5,5,5,5,5,8,7],
 1919:[5,5,5,5,5,5]
}
// Give the same date to normal play, forecasts and month travel.
// An opportunity is never a completed interaction.
export function opportunity(s){
 const [year,m]=worldDate(s).split('-').map(Number)
 const start=dayFromDate(iso(new Date(Date.UTC(year,m-1,1))))
 const n=(year-1914)*12+m-6
 const candidates=[]
 for(let day=start+3;day<=start+24;day++){
  const q=service({day})
  if(q.d>=worldLast||printedDay(q.d)||sequence.some(r=>r[1]===q.d))continue
  candidates.push(day)
 }
 const kind=n%4===0?'mail':['moment','visit','notice'][(n+Math.floor(n/4))%3]
 const options=candidates.filter(day=>{
  const q=service({day})
  if(kind==='mail')return !q.voyage
  if(kind==='notice')return q.hull
  return true
 })
 const pool=options.length?options:candidates
 const winter=m===12||m<=2
 const snow=winter?pool.filter(day=>!service({day}).voyage&&[540,720,900].some(t=>weatherAt(day,t)==='snow')):[]
 const preferred=snow.length&&kind==='moment'?snow:pool
 const protectedDays=preferred.filter(day=>fixed.has(worldDate({day})))
 const pick=protectedDays.length?protectedDays:preferred
 const day=pick[(((s.calendarSeed??0)^Math.imul(n+1,2654435761))>>>0)%pick.length]
 return {day,kind}
}
export function monthDays(s,protectedOnly=false){
 const [year,m]=worldDate(s).split('-').map(Number)
 const start=dayFromDate(iso(new Date(Date.UTC(year,m-1,1))))
 const end=Math.min(start+new Date(Date.UTC(year,m,0)).getUTCDate()-1,dayFromDate(worldLast))
 const days=Array.from({length:end-start+1},(_,i)=>start+i)
 const keep=new Set(days.filter(day=>day===start||fixed.has(worldDate({day}))))
 const slot=opportunity(s)
 if(slot.day)keep.add(slot.day)
 let seed=(s.calendarSeed??0)^Math.imul(start,2654435761)
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 // Keep one actual seasonal opportunity without forcing the weather.
 const reserve=test=>{
  if([...keep].some(test))return
  const open=days.filter(test)
  if(open.length)keep.add(open[Math.floor(noise()*open.length)])
 }
 if(m===12||m<=2)reserve(day=>!service({day}).voyage&&[540,720,900].some(t=>weatherAt(day,t)==='snow'))
 if(year===1919||year===1918&&m===12)reserve(day=>{
  if(service({day}).voyage?.[2]!=='Scapa Flow'||![0,3].includes(new Date(Date.UTC(1914,5,day)).getUTCDay()))return false
  // Visit each week of the five-programme rotation at least once.
  return year!==1919||m>5||(m+Math.floor((day-1)/7))%5===m-1
 })
 // Preserve a chance to visit during short leave windows.
 for(const [a,b] of Object.values(windows).flat()){
  const lo=dayFromDate(a),hi=dayFromDate(b)
  if(lo<start||hi>end||[...keep].some(d=>d>=lo&&d<=hi&&!service({day:d}).voyage))continue
  const open=days.filter(day=>day>=lo&&day<=hi&&!service({day}).voyage)
  if(open.length)keep.add(open[Math.floor(noise()*open.length)])
 }
 if(protectedOnly)return [...new Set([...keep,...gardenDates(s)])].filter(d=>d>=start&&d<=end).sort((a,b)=>a-b)
 const reserved=new Set(keep)
 while(keep.size<Math.min(quota[year][m-1],days.length)){
  let best,score=-1
  for(const d of days){
   if(keep.has(d))continue
   const distance=Math.min(end+1-d,...[...keep].map(k=>Math.abs(k-d)))
   const value=distance*(.75+.5*noise())
   if(value>score){score=value;best=d}
  }
  keep.add(best)
 }
 // Move only flexible dates after planting. Never replace an earlier day or a protected one.
 const garden=gardenDates(s)
 for(const target of [...garden].sort((a,b)=>a-b)){
  if(target<start||target>end||keep.has(target))continue
  const spare=[...keep].filter(d=>d>=target&&!reserved.has(d)&&!garden.has(d)).sort((a,b)=>a-b)[0]
  if(spare!=null)keep.delete(spare)
  keep.add(target)
 }
 return [...keep].sort((a,b)=>a-b)
}
export function nextPlayable(s){
 return Math.min(dayFromDate(worldLast),monthDays(s).find(d=>d>s.day)??dayFromDate(nextMonth(s)))
}
export function rollDay(s,exact=false){
 const old=s.day
 const next=exact?old+1:nextPlayable(s)
 do{nextWorldDay(s)}while(s.day<next&&s.day<dayFromDate(worldLast))
 delete s.previousNight
 if(s.day>old+1)s.previousNight={day:s.day,from:old}
}

export function landing(s,goal,monthly=false){
 const today=service(s).d
 if(s.freeDates===true)return goal
 if(goal<=today||today>='1919-06-20')return null
 let stop=goal>'1919-06-20'?'1919-06-20':goal
 const first=monthDays(s,true).find(d=>d>s.day)
 const bound=first?worldDate({day:first}):nextMonth(s)
 return bound<stop?bound:stop
}
const rays=(n,r,y,length,bold=1)=>Array.from({length:n},(_,i)=>'<path stroke-width="'+(i%5===0?bold:1)+'" transform="rotate('+i*360/n+' '+r+' '+r+')" d="M'+r+' '+y+'v'+(i%5===0?length+1:length)+'"/>').join('')
const watch='<canvas class="pocketPixel" aria-hidden="true" width="41" height="47"></canvas>'
function drawWatch(canvas,t){
 const g=canvas.getContext('2d'),ink='#25232b',brass='#bd8b45',gold='#ffe19b',shade='#735033'
 const rect=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 const disk=(c,x,y,r)=>{
  for(let i=-r;i<=r;i++){
   const n=Math.round(Math.sqrt(r*r-i*i))
   rect(c,x-n,y+i,2*n+1)
  }
 }
 g.clearRect(0,0,41,47)
 rect(ink,17,0,7,7);rect(gold,18,1,5,5);rect(shade,19,2,3,3)
 rect(ink,16,4,9,4);rect(brass,17,5,7,3)
 for(let x=17;x<=23;x+=2)rect(gold,x,5,1,2)
 for(const [r,c] of [[20,ink],[19,shade],[18,brass],[16,ink],[15,'#e6cca0'],[14,'#fff3d3']])disk(c,20,26,r)
 for(let i=0;i<48;i++){
  const a=i*Math.PI/24
  if(i>25&&i<47)rect(gold,20+18*Math.cos(a),26+18*Math.sin(a),2)
  if(i%4)rect('#a59171',20+14*Math.cos(a),26+14*Math.sin(a))
  else if(i%12)rect(ink,19.5+12.5*Math.cos(a),25.5+12.5*Math.sin(a),2,2)
 }
 const glyph=(x,y,rows)=>rows.forEach((row,j)=>[...row].forEach((b,i)=>{if(b==='1')rect(ink,x+i,y+j)}))
 glyph(17,13,['1010101','0100101','1010101'])
 glyph(29,24,['10101','10101','10101','10101'])
 glyph(18,36,['10101','10101','01001'])
 glyph(7,25,['10101','10010','10101'])
 disk('#ae8655',20,20,3);disk('#ebd9ae',20,20,2);rect(shade,20,18,1,3)
 for(const [angle,len,w] of [[t*Math.PI/360,9,2],[t*Math.PI/30,13,1]]){
  for(let i=0;i<=len;i+=.4)rect(ink,20+i*Math.sin(angle)-(w-1)/2,26-i*Math.cos(angle)-(w-1)/2,w,w)
 }
 disk(shade,20,26,2);disk(gold,20,26,1)
}
const coin=`<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="giltRim" x2=".85" y2="1"><stop stop-color="#76502c"/><stop offset=".23" stop-color="#ffedaa"/><stop offset=".47" stop-color="#c89b56"/><stop offset=".72" stop-color="#926128"/><stop offset=".94" stop-color="#e3be77"/></linearGradient></defs><circle cx="16" cy="16" r="15" stroke="#7b4f23" fill="url(#giltRim)"/><g stroke="#ffeba0">${rays(40,16,2,1.8)}</g><circle cx="16" cy="16" r="11.5" fill="#b88239" stroke="#ffe9a2"/><path d="M9 21h4m6 0h4M10 21V11h1l5 8 5-8h1v10" fill="none" stroke="#fff0b2" stroke-width="2"/></svg>`
const cloud='<path fill="#eff3eb" d="M7 22a5 5 0 0 1 0-10 8 8 0 0 1 16 1 5 5 0 1 1 1 9Z"/>'
const skies={
 sun:'<circle cx="16" cy="16" r="8" fill="#eaae42"/><g stroke="#a88032" stroke-width="2">'+rays(12,16,2,3,2)+'</g>',
 moon:'<path fill="#fff5c3" d="M20 3A13 13 0 1 0 29 21Q9 24 20 3Z"/>',
 overcast:cloud,rain:cloud+'<path d="M9 25l-2 4m10-4-2 4m10-4-2 4" stroke-width="2"/>',
 snow:'<path d="M16 2v28M4 9l24 14M4 23L28 9M12 5l4 4 4-4m-8 22 4-4 4 4M4 14l6-2-1-6m14 20-1-6 6-2M4 18l6 2-1 6M28 14l-6-2 1-6" stroke-width="2"/>',
 mist:'<path d="M6 8h22M1 14h21M9 20h22M3 26h20" stroke-width="3"/>',
 wind:'<path d="M2 11h15a4 4 0 1 0-4-4M5 16h21a3 3 0 1 0-3-3M1 21h17a4 4 0 1 1-4 4" stroke-width="2"/>'
}
export function mountClock(root){
 root.innerHTML=`<button class="watchCard" data-ui="time">
 <span class="tearLeaf noTranslate"><span></span><strong></strong><em></em></span>
 <span class="watchCopy"><b id="hour"></b><small id="date" class="noTranslate"></small><small class="shipStamp"></small></span>${watch}</button>
 <div class="stubs"><button id="cashToggle" title="Open pocket ledger">${coin}<span id="money"></span> M</button>
 <button id="weatherToggle"><svg viewBox="0 0 32 32" fill="none" stroke="#445454" aria-hidden="true"></svg><span id="weatherText"></span></button></div>`
 const dial=root.querySelector('.pocketPixel')
 const find=q=>root.querySelector(q),[mo,day,yr]=find('.tearLeaf').children
 let cached=''
 return (s,w,dark)=>{
  const {d,ship,port,hull}=service(s),t=Math.floor(s.time),zh=L(true,false)
  const key=[d,t,w.key,s.inPotsdam,dark,zh].join('/')
  if(cached===key)return
  cached=key;drawWatch(dial,t)
  const date=new Date(d+'T00:00:00Z'),i=date.getUTCDay()
  mo.textContent='JAN FEB MÄR APR MAI JUN JUL AUG SEP OKT NOV DEZ'.split(' ')[date.getUTCMonth()]
  const exact=printedDay(d)
  if(exact)day.textContent=d.slice(-2)
  else day.innerHTML='<svg width="26" height="26" style="vertical-align:middle" viewBox="0 0 26 26" fill="none" stroke="#60462e" stroke-width="2" aria-hidden="true"><circle cx="13" cy="5" r="3"/><path d="M13 8v15M7 10h12M2 18l3-3 3 3m10 0 3-3 3 3M5 15q0 6 8 8 8-2 8-8"/></svg>'
  yr.textContent=d.slice(0,4)
  find('#date').textContent=!exact?date.toLocaleDateString(zh?'zh-CN':'en-GB',{year:'numeric',month:'long',timeZone:'UTC'}):zh?(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日 · 星期'+'日一二三四五六'[i]:date.getUTCDate()+' '+mo.textContent+' · '+'SUN MON TUE WED THU FRI SAT'.split(' ')[i]
  find('.shipStamp').textContent=s.inPotsdam?'Potsdam':hull?ship:port
  find('#weatherToggle svg').innerHTML=skies[w.key]||(dark?skies.moon:skies.sun)
  find('.watchCard').title=L('航海日历','Naval calendar')+' · T'
 }
}
