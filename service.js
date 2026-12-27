import {burden} from './feelings.js'
import {afterDawn,waking,low,lowFace,grumpy,sleepyTears} from './spirits.js'
// Role dates are from the author's KLvF 1911–1944. For play, a month starts
// on day 1. Voyages are selected training windows, not a complete ship log.
export const worldDate=s=>new Date(Date.UTC(1914,5,s.day)).toISOString().slice(0,10)
// Only publicly recognisable dates receive a printed day. Story flags stay private.
export function printedDay(d){
 return ['01-01','01-21','12-24','12-25','12-31'].includes(d.slice(5))||
  passages.some(([start,end])=>start===d||end===d)||d==='1919-06-21'
}
export const passages=[
 ['1914-07-13','1914-07-28','North Sea','Summer cruise'],
 ['1915-01-23','1915-01-25','North Sea','Unavailable watch · no combat scenes'],
 ['1916-08-18','1916-08-21','North Sea','Fleet duties'],
 ['1917-10-12','1917-10-21','Baltic Sea','Fleet duties'],
 ['1915-09-13','1915-09-18','Baltic Sea','Sea trials'],
 ['1915-10-25','1915-10-26','Baltic Sea','Machinery trials'],
 ['1916-02-01','1916-02-20','Baltic Sea','Acceptance trials'],
 ['1916-05-16','1916-05-22','Baltic Sea','Squadron exercises'],
 ['1916-05-31','1916-06-01','North Sea','Unavailable watch · no combat scenes'],
 ['1916-10-21','1916-11-03','Baltic Sea','Autumn exercises'],
 ['1916-11-05','1916-11-07','North Sea','Fleet duties'],
 ['1917-02-22','1917-03-05','Baltic Sea','Winter exercises'],
 ['1917-03-14','1917-03-23','Baltic Sea','Squadron training'],
 ['1917-05-17','1917-06-10','Baltic Sea','Spring exercises'],
 ['1917-12-22','1918-01-09','Baltic Sea','Winter exercises'],
 ['1918-02-23','1918-03-12','Baltic Sea','Squadron training'],
 ['1918-12-06',null,'Scapa Flow','Internment']
]
// Short, non-graphic, retrospective entries. Exact dates for undated
// personal memories and the duration of the visual effects are game choices.
export const chapters=[
 ['1914-02-01','A new ship','Auf der Seydlitz','He has a berth aboard Seydlitz. His shipboard training continues.'],
 ['1914-08-01','First watch','Wachoffizier','A new commission, a watch of his own and a place in the wardroom. Max Hagedorn is First Officer.'],
 ['1915-01-24','In the record','Ein Eintrag','The service record credits his work under Hagedorn. He is later awarded the Iron Cross, Second Class.'],
 ['1915-06-01','The course','Funkentelegraphie','He has left Seydlitz for two months of wireless training. There is a particular pleasure in reaching someone he cannot see.'],
 ['1915-07-01','A difficult summer','Ein schwerer Sommer','An older officer violated his boundaries. For a while, unexpected touch frightens him. He needs time and a little space.'],
 ['1915-08-01','The new posting','Auf der Lützow','He is Second Wireless Officer. His duties include keeping an inventory and preparing lessons. His immediate superior is the First Wireless Officer.'],
 ['1915-09-01','One round of Skat','Eine Runde Skat','He manages to finish his first game, loses, then listens over dessert. Back on board, the First Wireless Officer gives him two exercises for tomorrow’s class.'],
 ['1916-06-01','A ship missing','Nach dem Skagerrak','He wakes to the news that Lützow is gone. His wounds will heal slowly. For a time, memories of the loss interrupt ordinary days.'],
 ['1916-08-01','Back on duty','Wieder im Dienst','He joins König as First Wireless Officer. The new cabin is unfamiliar. He unpacks his records.'],
 ['1916-09-01','An extra jug','In der Offiziermesse','An old superior from Lützow is in the wardroom. He still remembers just how much milk Konstantin takes in his coffee.'],
 ['1917-04-01','A new rank','Oberleutnant zur See','His promotion is entered in the register. The wireless watch continues.'],
 ['1917-05-01','Company','Besuch in der Kammer','After a difficult day the other officer comes to sit with him. More visits follow, sometimes for no reason at all.'],
 ['1917-06-01','A letter from Bremen','Aus Bremen','His Bremen Hanseatic Cross is recorded this month. A ribbon and a folded letter lie on his desk.'],
 ['1917-12-31','Home again','Wiedersehen','After years of letters, he and his father have finally spent time together again.'],
 ['1918-02-01','Two appointments','Flaggleutnant','Alongside his wireless duties, he is now flag lieutenant on the staff of III Squadron.'],
 ['1918-11-05','An empty chair','Der leere Stuhl','His close friend has died at Kiel. He still attends to his duties. Sometimes he stops in a doorway and stands there for a long time.'],
 ['1918-12-06','The anchorage','Scapa Flow','The ship is interned. He remains aboard as a watch officer. The days are long and the hills are almost always veiled.']
]
export const effects=[
 ['1915-07-01','1915-10-01','A difficult summer','Quiet and guarded'],
 ['1916-06-01','1916-11-01','After Jutland','Grieving · recovering'],
 ['1918-11-05','1921-01-01','An empty chair','Withdrawn · grieving']
]
let lastDay,lastStatus
export function service(s){
 if(lastDay===s.day&&lastStatus)return lastStatus
 const d=worldDate(s),age=+d.slice(0,4)-1900-(d.slice(5)<'01-21'?1:0)
 const hull=d<'1914-02-01'?'Stettin':d<'1915-06-01'?'Seydlitz':d<'1915-08-01'?'':d<'1916-06-01'?'Lützow':d<'1916-08-01'?'':'König'
 const rank=d<'1914-08-01'?'Fähnrich zur See':d<'1917-04-01'?'Leutnant zur See':'Oberleutnant zur See'
 const role=d<'1914-08-01'?'Shipboard training':d<'1915-06-01'?'Watch officer':d<'1915-08-01'?'Wireless course':d<'1916-06-01'?'Second Wireless Officer':d<'1916-08-01'?'Convalescence':d<'1918-12-06'?'First Wireless Officer'+(d>='1918-02-01'&&d<'1918-09-01'?' · Flag lieutenant, III Squadron':''):'Watch officer'
 const voyage=passages.find(([a,b])=>d>=a&&(!b||d<b))
 const effect=effects.find(([a,b])=>d>=a&&d<b)
 const latest=chapters.filter(([a])=>a<=d).at(-1)
 const port=d>='1915-08-01'&&d<'1915-08-23'?'Danzig':d>='1915-08-23'&&d<'1916-03-01'||d>='1918-11-01'&&d<'1918-12-06'?'Kiel':'Wilhelmshaven'
 lastDay=s.day
 return lastStatus={d,hull,ship:hull?'SMS '+hull:role,rank,age,role,port,voyage,effect,latest,
  captain:hull==='Seydlitz',hagedorn:hull==='Seydlitz'&&d>='1914-08-01',
  officer:hull==='Lützow'||hull==='König'&&d>='1916-09-01'&&d<'1918-11-05',
  medals:[d>='1915-02-01'?'Iron Cross II':'',d>='1916-08-01'?'Iron Cross I':'',d>='1917-06-01'?'Hohenzollern House Order · Bremen Hanseatic Cross':''].filter(Boolean)}
}
// Possible visits, selected for the game. None of these dates is an assertion
// that an officer's private leave book survives or records a personal visit.
export const windows={
 captain:[['1915-06-10','1915-06-24'],['1915-07-12','1915-07-24'],['1916-03-12','1916-03-19'],['1916-05-03','1916-05-14'],['1916-08-06','1916-09-25'],['1917-04-06','1917-04-23'],['1917-07-21','1917-08-06']],
 hagedorn:[['1915-06-10','1915-06-24'],['1915-07-12','1915-07-24'],['1916-03-12','1916-03-19'],['1916-11-10','1916-11-17'],['1917-09-08','1917-09-17'],['1918-04-02','1918-04-08']],
 officer:[['1916-08-14','1916-08-24']]
}
export const eligible=(s,id)=>{
 const q=service(s)
 return !q[id]&&!q.voyage&&q.port==='Wilhelmshaven'&&s.visits?.includes(id)&&!!windows[id]?.some(([a,b])=>q.d>=a&&q.d<=b)
}
// Select a quiet visiting day inside existing leave windows, without modifying invitations.
export function visitOffset(id,a,b){
 const span=1+(Date.parse(b)-Date.parse(a))/86400000
 return Math.floor(span*(id==='captain'?.74:.27))
}
export function passingGuest(s){
 const q=service(s)
 if(q.voyage||q.port!=='Wilhelmshaven')return
 for(const id of ['hagedorn','captain','officer']){
  const r=s.life?.relations?.[id]
  if(!(r?.trust>0)||(r.firstDay??-Infinity)>s.day||!eligible(s,id))continue
  const [a,b]=windows[id].find(([a,b])=>q.d>=a&&q.d<=b)
  const offset=(Date.parse(q.d)-Date.parse(a))/86400000
  if(offset===visitOffset(id,a,b))return id
 }
}
export function shoreGuest(s,id){
 const q=service(s)
 if(!id||q[id]||q.voyage||q.port!=='Wilhelmshaven'||id==='officer'&&q.d>='1918-11-05')return false
 return s.shoreVisitors?.[id]===s.day||passingGuest(s)===id
}
export const available=(s,id)=>!['captain','officer','hagedorn'].includes(id)||service(s)[id]||shoreGuest(s,id)
export const pressure=s=>burden(s,service(s).d)
export const subdued=s=>{
 if(s.onWatch)return false
 if(pressure(s)?.degree>=2)return true
 const e=service(s).effect
 const id=e&&({'1915-07-01':'summer','1916-06-01':'jutland','1918-11-05':'mutiny'})[e[0]]
 return !!e&&!s.historyQueue?.includes(id)&&!s.aftereffects?.[id]&&s.storyEffects!==false&&s.ignorePeriod!==e[0]
}
const neutral={name:'Calm',v:[3,0,1,1,-1,0,0,0],g:'auto'},grief={name:'Sad',v:[3,0,1,2,-2,0,0,0],g:'auto'}
export function expression(s){
 if(afterDawn(s))return waking(s)
 if(sleepyTears(s)&&s.mood>0&&!s.griefMinutes){const v=[...lowFace.v];v[6]=s.mood<15?3:s.mood<25?2:1;return {...lowFace,v}}
 if(s.cryMinutes>0||s.griefMinutes>0||s.mood<30&&!(s.atZero&&s.mood===0)){
  const v=[...lowFace.v];v[6]=s.cryMinutes>0?Math.ceil(s.cryMinutes/45):s.griefMinutes>0?3:1
  return {...lowFace,v}
 }
 if(waking(s))return waking(s)
 const strain=pressure(s)
 if(!s.onWatch&&strain&&strain.degree>=2){
  if(strain.kind==='alert')return {name:'Calm',v:[4,-1,0,2,-1,0,0,0],g:'still'}
  if(strain.kind==='spent')return {name:'Tired',v:[2,0,1,1,-1,0,0,0],g:'still'}
  return strain.degree===3?grief:neutral
 }
 if(s.smallSmile&&!low(s)&&!subdued(s))return {name:'Happy',v:[4,0,0,0,1,1,0,1],pose:'still'}
 return low(s)||grumpy(s)&&!s.expression?.manual?lowFace:subdued(s)?service(s).effect[0]==='1915-07-01'?neutral:grief:s.expression}
export const moodLabel=s=>afterDawn(s)?'Tired':low(s)?'Low spirits':subdued(s)?(pressure(s)?({loss:'Sad',spent:'Tired',alert:'Quiet and guarded'})[pressure(s).kind]:service(s).effect[3]):s.energy<18?'Tired':s.mood>=80?'At ease':'Calm'
export const posting=s=>service(s).ship
export function serviceNotes({stories,state,show,btn,add,close,save,go,get,time,back,change,cinema,play}){
 const s=state(),q=service(s)
 show('Service & memories','book','<div class="serviceTitle"><small>'+q.d+'</small><h3>'+q.rank+' · '+q.age+'</h3><p>'+q.ship+(q.hull?' · '+q.role:'')+'</p><small>'+moodLabel(s)+'</small></div>',true)
 if(q.medals.length)add('<p class="note">'+q.medals.join(' · ')+'</p>')
 if(q.effect)btn(subdued(s)?'Ignore this period’s effects':'Restore story effects',()=>{s.ignorePeriod=subdued(s)?q.effect[0]:null;if(!s.ignorePeriod)s.storyEffects=true;save();back()})
 btn('Change world date',time,'T')
 stories?.()
 for(const [date,title,de,body] of [...chapters].reverse())if(date<=q.d){
  const row=add('<section class="dossierSection"><small>'+date+' · '+de+'</small><h3>'+title+'</h3><p>'+body+'</p></section>')
  const cg={'1916-06-01':'desk','1916-09-01':'milk','1918-11-05':'nightRail','1918-12-06':'fogRail'}[date]
  if(['1915-09-01','1916-09-01','1917-05-01'].includes(date))btn('Read the scene',()=>play(date,back),'DE / EN',false,row)
  if(cg)btn('View illustration',()=>cinema(cg,back),'CG',false,row)
 }
 add('<small>Based on KLvF 1911–1944. Dates for undated memories, recovery periods and award display are narrative choices. No combat is played.</small>')
 btn('Close',close)
}
