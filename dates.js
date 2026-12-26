// The calendar is a view of a single walk. Only interactions accrue friendship.
const prefix='shoreCalendar2:'
export function credit(r,day){
 const days=r.daily??={}
 for(const [kind,d] of Object.entries(r.last||{})) (days[d]??={value:0})[kind]=true
 if(r.earned){const e=days[r.earned.day]??={value:0};e.value=Math.max(e.value,r.earned.value||0)}
 return days[day]??={value:0}
}
export function midnight(){}
export function archiveDay(s){
 if(s.plan)(s.plans??={})[s.plan.day]=s.plan
 for(const [id,j] of Object.entries(s.life?.errands||{}))if(j.stage===2)(s.delivered??={})[id+':'+j.day]=true
}
export function migrate(s){
 if(s.calendarVersion)return
 const merge=a=>{
  archiveDay(a)
  for(const k of ['done','visits','foundPages'])if(Array.isArray(a[k]))s[k]=[...new Set([...(s[k]||[]),...a[k]])]
  for(const k of ['earned','discoveries','experienced','historyDone','recollections','readChapters','gestureFilms','birthdays','plans','delivered'])if(a[k])s[k]={...a[k],...s[k]}
  if(a.life){
   if(a.life.payDay!=null)(s.life??={}).paid={...a.life.paid,...s.life.paid,[a.life.payDay]:true}
   const l=s.life??={}
   l.stories={...a.life.stories,...l.stories}
   for(const [id,b] of Object.entries(a.life.relations||{})){
    const r=(l.relations??={})[id]??=b
    r.last??={};r.memories??=[]
    r.firstDay=Math.min(r.firstDay??s.day,b.firstDay??a.day)
    if((b.longestDay??a.day)>(r.longestDay??-1)){r.longestDay=b.longestDay??a.day;r.friendDays=b.friendDays||0}
    for(const k of ['trust','familiar','visits'])r[k]=Math.max(r[k]||0,b[k]||0)
    r.topics={...b.topics,...r.topics}
    credit(b,a.day)
    for(const [d,c] of Object.entries(b.daily)){
     const t=credit(r,d),value=Math.max(t.value,c.value)
     Object.assign(t,c,{value})
    }
    if(b!==r)for(const m of b.memories||[])if(!r.memories.some(x=>x.day===m.day&&x.label===m.label))r.memories.push(m)
   }
  }
  if(a!==s){
   for(const k of ['diary','fragments'])for(const n of a[k]||[])if(!(s[k]??=[]).some(x=>JSON.stringify(x)===JSON.stringify(n)))s[k].push(n)
   if(a.drafts)s.drafts={...a.drafts,...s.drafts}
  }
  if(a!==s)for(const n of a.notes||[])if(!s.notes.some(x=>x[2]===n[2]&&x[1]===n[1]&&x[0]===n[0]))s.notes.push(n)
 }
 merge(s)
 for(const k of Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort((a,b)=>+b.split(':')[1]-a.split(':')[1])){
  try{const a=JSON.parse(localStorage.getItem(k));if(Number.isFinite(a?.day))merge(a)}catch{}
 }
 s.calendarVersion=1
}
export function resetDates(){
 try{for(const k of Object.keys(localStorage))if(k.startsWith(prefix))localStorage.removeItem(k)}catch{}
}
export function datedGifts(s,date,items){
 for(const [i,k] of [...items,'Plush orca'].entries()){
  if(date<(1915+i%items.length)+'-01-21'){
   if(s.bag[k]){(s.laterGifts??={})[k]=s.bag[k];delete s.bag[k]}
   if(k==='Plush orca'&&s.orca){s.savedOrca=s.orca;delete s.orca;if(s.hand==='orca')s.hand=''}
  }else if(s.laterGifts?.[k]){
   s.bag[k]=s.laterGifts[k];delete s.laterGifts[k]
   if(k==='Plush orca'){s.orca=s.savedOrca||'bag';if(s.orca==='hold'&&!s.hand)s.hand='orca';else if(s.orca==='hold')s.orca='bag';delete s.savedOrca}
  }
 }
}
