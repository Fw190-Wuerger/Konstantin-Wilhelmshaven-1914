import {planIcon} from './paper.js'
import {localize} from './zh.js'
import {L} from './journal.js'
const drawings={
 smile:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M8 9v1m8-1v1M7 14q5 7 10 0',
 trophy:'M6 3h12v5q0 7-6 7T6 8zM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 15v5m-5 1h10',
 cards:'M9 5h12v16H9z M6 18 2 5l12-3M15 9l3 4-3 4-3-4z',
 bunk:'M2 4v17m20-1V9H10v5M2 14h20M2 17h20M3 11q3-6 6 0',
 night:'M16 3a9 9 0 1 0 5 14Q8 20 16 3M6 4h5l-5 5h5',
 record:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6 12q0-5 6-6',
 wardrobe:'M4 3h16v17H4zM12 3v17M9 11v3m6-3v3M6 20v2m12-2v2',
 lamp:'M7 3h10l4 10H3zM12 13v7M7 21h10m1-8v4',
 exit:'M13 6V3H3v18h10v-3M9 12h13m-5-5 5 5-5 5',
 keys:'M2 5h20v14H2zM7 5v14m5-14v14m5-14v14M6 5v8h2V5m8 0v8h2V5',
 clock:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 6v6l4 2',
 whale:'M2 15q3-7 8-7l3-4 1 5q5 6 8 1-1 9-13 8zM6 13h1m1 3 6-2',
 table:'M2 8h20v4H2zM5 12v9m14-9v9M4 5h16',
 notes:'M9 17V5l11-2v12 M9 9l11-2 M9 17a3 2 0 1 1-6 0a3 2 0 1 1 6 0 M20 15a3 2 0 1 1-6 0a3 2 0 1 1 6 0',
 plate:'M7 12a5 7 0 1 0 10 0a5 7 0 1 0-10 0M2 4v6h3V4 M3.5 10v10 M21 20V4l-2 9h2',
 view:'M3 3h18v18H3zM12 3v18 M3 12h18 M3 17l4-2 5 3 5-4 4 3',

 book:'M3 4h12q4 0 4 3v14H6q-3 0-3-3z M7 4v14M3 18h16M10 8h6m-6 3h4',
 chair:'M6 13 5 3h13l-1 10M6 6h12M9 7v6m5-6v6M4 13h16v3H4zM6 16l-1 6m13-6 1 6',
 letter:'M2 5h20v14H2z M2 6l10 8 10-8M2 19l7-7m6 0 7 7',
 paper:'M6 3h9l4 4v12H6z M15 3v5h4M9 11h7m-7 3h5M3 6v16h13',
 stamp:'M4 2h3q1 3 2 0h2q1 3 2 0h2q1 3 2 0h3v4q-3 1 0 2v3q-3 1 0 2v3q-3 1 0 2v4H4v-4q3-1 0-2v-3q3-1 0-2V8q3-1 0-2z M8 7h8v10H8zM9 15l3-4 3 4',
 cup:'M3 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM16 9q9 0 2 6h-2M2 21h18M7 5Q5 4 7 2m4 3q-2-1 0-3',
 day:'M3 5h18v16H3z M3 10h18M7 3v4m10-4v4M8 15l3 3 5-6',
 people:'M5 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 20q0-6 7-6t7 6M16 5q6 4 0 7m1 2q5 1 5 6',
 camera:'M2 7h5l2-3h6l2 3h5v13H2z M8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0M18 10h1',
 pen:'M4 15 16 3q2-2 5 2L9 18l-7 3z M4 15l5 3M14 5l5 3M11 21h11'
}
export const ink=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55"><path d="'+drawings[id]+'"/></svg>'
export function pageClass(title){
 return ({Journal:'leaf',Logbook:'leaf',Satchel:'kit','Day plan':'orders','Writing desk':'writing',Achievements:'honours','Deck plan':'chartPage','Harbour map':'chartPage','Letters & wishes':'mailPage','信件与心愿':'mailPage'})[title]||''
}
const actions=[
 [/^Expressions$/,'smile'],[/^Achievements$/,'trophy'],[/^Piano$/,'keys'],[/^Table games|Playing cards/,'cards'],[/^Gramophone/,'record'],[/^Uniform wardrobe/,'wardrobe'],[/Lamp/i,'lamp'],[/^Leave|^Back to the cabin/,'exit'],[/^Wait until|clock/,'clock'],[/^Plush orca/,'whale'],[/^Take a nap|Sleep until/,'night'],[/^Bunk|Lie down|on the bunk/,'bunk'],[/^Writing desk|^Dining table|^Sideboard/,'table'],[/^Talk about the music|^Listen to the music|^Programme/,'notes'],[/^Talk about the meal|^Eat$|^用餐|^Eat pearl|^Order|^Your order|^Serve the order/,'plate'],[/^Talk to |^Speak to|^Invite someone|^Change guest|^Stay for a conversation|^Table talk|^和军官聊天/,'people'],[/^Look out|^Harbour moments|^Porthole|^Watch the water|^Framed print|^The Rhine|^莱茵河畔/,'view'],[/^Sit |^Stand up|Reading chair/,'chair'],[/^Sketchbook|sketchbook/,'pen'],[/^Drink |^Take a sip|^Next round|^Finish drinks|^Coffee urn/,'cup'],[/stamp|邮票/i,'stamp'],[/letter|信件|来信/i,'letter'],[/paper/i,'paper'],[/photograph album/,'camera'],[/Diary|日记|Bookshelf|^Read a few|Historical references/,'book']
]
export function decorate(el,label,mode){
 if(mode!=='Hotel zur Jade'&&mode!=='Writing desk'&&!el.parentElement?.matches('#coffee .tray,#quarters .tray,#wardroom .tray,.cabinActions')&&!/^(拆开父亲的来信|Open Father’s letter|信件与心愿|Letters & wishes)$/.test(label))return
 const id=actions.find(([pattern])=>pattern.test(label))?.[1]
 if(id)el.insertAdjacentHTML('afterbegin',ink(id))
}
export function tabIcon(i){return ink(['day','people','book','camera'][i])}
let expanded=false,signature=''
export function updateSlips(s,planner){
 const button=document.getElementById('taskSlip'),box=document.getElementById('orders')
 button.hidden=box.hidden=!s.dailyHUD
 if(!s.dailyHUD)return
 const count=planner.count(),key=[s.day,s.plan?.choice,count,L('中','en'),expanded].join('/')
 if(signature===key)return
 signature=key
 button.innerHTML=planIcon+' '+L('今日日程','Day plan')+'　'+count+'/4 '+(expanded?'‹':'›')
 button.setAttribute('aria-expanded',expanded)
 button.onclick=()=>{expanded=!expanded;updateSlips(s,planner)}
 box.classList.toggle('unfold',expanded);box.inert=!expanded
 planner.items().forEach(({when,title,done},i)=>{
   let b=box.children[i]
   if(!b){b=document.createElement('button');box.append(b);b.onclick=()=>{expanded=false;updateSlips(s,planner);planner.open()}}
   b.style.transitionDelay=(expanded?i:3-i)*60+'ms'
   b.innerHTML='<time>'+when+'</time> '+localize(title)+(done?'<em>'+done+'</em>':'')+'<b>'+(done?'✓':'')+'</b>'
   b.classList.toggle('checked',!!done)
 })
}
