import {worldDate} from './service.js'
import {familiarMarker} from './familiar.js'
import {icon} from './art.js'
import {food} from './parlour.js'

// Orders and bites are separate events. A guest can be treated, and a
// takeaway can sit untouched in the satchel for months.
const cakes=s=>s.pearls??={bought:0,eaten:0}
export function pearlOrder(s,n){if(n>0)cakes(s).bought+=n}
export function pearlBite(s,shared=false){
 const p=cakes(s)
 p.eaten++
 if(shared)p.shared=true
 if(s.seat?.id==='terrace'&&s.time>=1080)p.dusk=true
}
export const pearlUnlocked=s=>s.pearlUnlocked===true
export function discoverPearl(s){if(pearlUnlocked(s))return false;s.pearlUnlocked=true;return true}
export const regular=s=>s.pearls?.eaten>=3
const titles=['All','Easy','Hard','Hidden']
const badges=[
 ['beforeDawn',3,'heart','Before dawn','He asked to sleep.',1,s=>!!s.everCried],
 ['recipe',1,'talk','From the kitchen','Ask the proprietor about her latest pastries.',1,pearlUnlocked],
 ['order',1,'coin','A slice, please','Buy a Pearl Cake at Café Möwe.',1,s=>cakes(s).bought],
 ['taste',1,'pearl','The last pearl','Have Konstantin eat a slice.',1,s=>cakes(s).eaten],
 ['stroll',1,'map','Along the quay','Walk 100 metres.',100,s=>Math.floor(s.dist)],
 ['hound',1,'heart','A familiar step','Make friends with the dachshund.',1,s=>s.done.includes('fed')],
 ['photo',1,'camera','First print','Save a photograph.',1,(s,a)=>a.photos()],
 ['usual',1,'pearl','The usual','Eat three slices to unlock a café set.',3,s=>cakes(s).eaten],
 ['dozen',2,'coin','A dozen to go','Buy twelve slices of Pearl Cake in total.',12,s=>cakes(s).bought],
 ['ten',2,'pearl','Room for dessert','Eat ten slices of Pearl Cake.',10,s=>cakes(s).eaten],
 ['ships',2,'anchor','Three gangways','Board Seydlitz, Lützow and König.',3,s=>['Seydlitz','Lützow','König'].filter(h=>s.done.includes('ship'+h)).length],
 ['plans',2,'book','In good order','Claim three completed day plans.',3,s=>s.planStamps],
 ['friends',2,'heart','In confidence','Reach 40 trust with one friend.',40,s=>Math.max(0,...Object.values(s.life?.relations||{}).map(r=>r.trust||0))],
 ['gallery',2,'camera','A private collection','Unlock six gallery scenes.',6,(s,a)=>a.cg()],
 ['wax',3,'talk','My lips are sealed','Keep Hagedorn’s secret.',1,s=>s.done.includes('wax')],
 ['pairs',3,'book','A perfect match','Find all six pairs at the café.',1,s=>s.done.includes('cards')],
 ['forks',3,'heart','Two forks','Share a Pearl Cake and finish your portion.',1,s=>cakes(s).shared],
 ['dusk',3,'moon','Evening on the terrace','Eat Pearl Cake on the terrace after 18:00.',1,s=>cakes(s).dusk],
 ['twentyfive',3,'pearl','Mother of pearl','Eat twenty-five slices of Pearl Cake.',25,s=>cakes(s).eaten],
 [familiarMarker,3,'talk','A familiar inflection','A small exchange between familiar faces.',1,s=>s.done.includes(familiarMarker)]
]
const value=([,,,,,goal,read],s,api)=>Math.min(goal,Math.floor(read(s,api)||0))
const picture=key=>key==='pearl'?food(key):icon(key)
export function evaluate(s,api){
 const previous=!!s.earned,earned=s.earned??={},fresh=[]
 for(const badge of badges){
  const [id,,,,,goal]=badge
  if(!earned[id]&&value(badge,s,api)>=goal){
   earned[id]=worldDate(s)
   if(previous)fresh.push(badge)
  }
 }
 return fresh
}
export function achievementBook(api){
 const {state,show,btn,add,save,close}=api
 let timer
 function check(){
  const fresh=evaluate(state(),api)
  if(!fresh.length)return
  const notice=document.getElementById('awardNotice')||document.createElement('div')
  notice.id='awardNotice';notice.setAttribute('role','status')
  const [,,key,title]=fresh[0]
  notice.replaceChildren(picture(key),document.createTextNode('Achievement  ·  '+title+(fresh.length>1?'   +'+(fresh.length-1):'')))
  document.body.append(notice)
  clearTimeout(timer);timer=setTimeout(()=>notice.remove(),3300)
 }
 const count=()=>badges.filter(([id])=>state().earned?.[id]).length
 function open(){
  save()
  const s=state(),p=cakes(s),earned=s.earned
  show('Achievements','star','',true)
  add('<div class="awardSummary"><strong>'+count()+' / '+badges.length+' earned</strong></div>')
  if(pearlUnlocked(s)||p.bought||p.eaten){
   const strip=add('<div class="cakeTally"><small>Pearl Cake · '+p.bought+' bought · '+p.eaten+' eaten</small></div>')
   strip.prepend(food('pearl'))
  }
  if(pearlUnlocked(s)&&regular(s))add('<small class="usualNote">“The usual” is available inside Café Möwe.</small>')
  const tabs=add('<div class="badgeTabs" role="group" aria-label="Filter achievements"></div>')
  const list=add('<div class="badgeList"></div>')
  const buttons=titles.map((title,i)=>btn(title,()=>render(i),'',false,tabs))
  function render(group){
   buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===group)))
   list.replaceChildren()
   for(const badge of badges){
    const [id,tier,key,title,goalText,goal]=badge
    if(group&&tier!==group)continue
    const stamp=earned[id],secret=!stamp&&tier===3,n=stamp?goal:value(badge,s,api)
    const item=document.createElement('article')
    item.className='badgeItem'+(stamp?' earned':'')+(secret?' mystery':'')
    item.innerHTML='<div class="medallion"></div><div><small>'+titles[tier]+(stamp?' · '+stamp:'')+'</small><b>'+(secret?'???':title)+'</b><span>'+(secret?'A secret to discover.':goalText)+'</span></div>'
    item.firstChild.append(secret?'?':picture(key))
    if(!secret&&!stamp&&goal>1)item.insertAdjacentHTML('beforeend','<div class="awardStat"><progress value="'+n+'" max="'+goal+'"></progress> '+n+' / '+goal+'</div>')
    list.append(item)
   }
  }
  render(0)
  btn('Close',close)
 }
 return {open,count,total:badges.length,check}
}
