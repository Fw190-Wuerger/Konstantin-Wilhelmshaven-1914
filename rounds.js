// Fictional breaks. Base duty, passage and shore-leave rules take precedence.
import {service,shoreGuest} from './service.js'
import {uprising,shuttered} from './harbour81.js'
import {dutyZone} from './roaming.js'
const officers=['captain','hagedorn','officer']
const shore=['cafe','books','squareSeat','glass','news','eastSeat','rest','music','bridge']
const deck=['mess','weather','seatAft','chart','signalBridge','bow','stern','telegraph']
const pad=n=>String(n).padStart(2,'0')
export const hour=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))
export function appointment(s,id){
 const q=service(s),guest=shoreGuest(s,id),i=officers.indexOf(id)
 if(i<0||(!guest&&!q[id])||s.companion?.id===id)return
 const n=Math.abs(s.day*5+i*17+q.hull.length),onShip=!guest&&(!!q.voyage||id==='officer'&&!s.visits?.includes(id)||n%3===1)
 const times=[]
 for(let t=510;t<=1130;t+=15){
  if(guest||q.voyage||id==='officer'&&!s.visits?.includes(id)||
    [t-15,t,t+15,t+30,t+44].every(m=>dutyZone(id,m,s.day)===onShip))times.push(t)
 }
 if(!times.length)return
 const start=times[n%times.length]
 const stops=onShip?deck:shore.filter(k=>!uprising(q.d)||!shuttered.includes(k))
 return {id,guest,onShip,start,end:start+45,stop:stops[n%stops.length]}
}
export function roster(s){
 return officers.map(id=>appointment(s,id)).filter(Boolean)
 .sort((a,b)=>Number(b.guest)-Number(a.guest)||a.start-b.start)
}
