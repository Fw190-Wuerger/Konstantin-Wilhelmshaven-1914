import {L} from './journal.js'
import {language,localize} from './zh.js'
import {posting} from './service.js'
import {pearlOrder,pearlUnlocked} from './achievements.js'
import {food} from './parlour.js'
export const provisions={
 'Milk chocolate':['bar','choc',15,[6,15,4]],
 'Pearl Cake':['pearl','pearl',45,[20,14,15]],
 'Cream cake':['cake','cake',40,[15,12,15]],
 'Mille-feuille':['pastry','cake',35,[12,10,12]],
 'Apple tart':['apple','cake',30,[10,10,12]],
 'Chocolate cake':['choc','cake',35,[11,13,10]],
 'Coffee with extra milk':['milk','cup',25,[5,22,12]],
 'Black coffee':['black','cup',20,[3,18,7]],
 'Tea with cream':['tea','cup',20,[8,14,10]],
 'Hot chocolate':['cocoa','cup',30,[9,16,10]],
 'Water':['water','cup',0,[1,4,2]],
 'Fish sandwich':['fish','fish',20,[8,28,14]],
 'Fish with buttered potatoes':['plate','fish',55,[7,40,25]],
 'Smoked herring':['herring','fish',28,[6,23,12]],
 'Brown bread & butter':['bread','fish',12,[4,12,6]]
}
const cards={
 cafe:['Café Möwe','At the counter','Coffee with extra milk','Black coffee','Hot chocolate','Tea with cream','Cream cake','Pearl Cake','Apple tart','Mille-feuille','Milk chocolate'],
 fish:['Fischmarkt','The morning catch','Fish sandwich','Fish with buttered potatoes','Smoked herring','Brown bread & butter'],
 mess:['Offiziermesse','SMS Seydlitz','Black coffee','Coffee with extra milk','Fish sandwich','Brown bread & butter','Tea with cream','Smoked herring']
}
export function illustratedRow(parent,id,label,price,change){
 const row=document.createElement('div')
 row.className='dish'
 row.innerHTML='<button class="dishName"><span></span><small></small></button><div><button>−</button><output>0</output><button>+</button></div>'
 row.querySelector('span').textContent=label
 row.querySelector('small').textContent=price
 const [name,minus,plus]=row.querySelectorAll('button')
 name.prepend(food(id))
 minus.setAttribute('aria-label','Remove one '+label);plus.setAttribute('aria-label','Add one '+label)
 name.onclick=()=>change(1,true)
 minus.onclick=()=>change(-1);plus.onclick=()=>change(1)
 parent.append(row)
 return (qty,cap=false)=>{
  row.classList.toggle('ordered',qty>0)
  row.querySelector('output').textContent=qty;minus.disabled=!qty;plus.disabled=cap
 }
}
export function counterMenu(id,{show,add,btn,close,state,money,give,adjust,eat,toast,save,terrace=false}){
 const [title,sub,...listed]=cards[id],ship=id==='mess',counts={},rows=[]
 const items=listed.filter(item=>item!=='Pearl Cake'||pearlUnlocked(state()))
 const tally=()=>items.reduce((n,item)=>n+(counts[item]||0),0)
 const price=item=>ship?0:provisions[item][2]
 const due=()=>items.reduce((n,item)=>n+(counts[item]||0)*price(item),0)
 show(terrace?'Café Möwe · Terrace':title,'coin','',true)
 const menu=add('<div class="menuSheet '+id+'"><h3>'+(terrace?'Outdoor table':ship?posting(state()):sub)+'</h3><div class="dishList"></div><div class="orderTotal"></div></div>')
 for(const item of items){
  if(id==='fish'&&(item===items[0]||item==='Brown bread & butter')){
   menu.querySelector('.dishList').insertAdjacentHTML('beforeend','<div class="counterBand">'+(item===items[0]?L('今日渔获','Today’s catch'):L('配餐','On the side'))+'</div>')
  }
  counts[item]=0
  const view=illustratedRow(menu.querySelector('.dishList'),provisions[item][0],item,ship?'Included':money(price(item))+' M',d=>{
   if(d>0&&tally()>=12)return
   counts[item]=Math.max(0,counts[item]+d)
   refresh()
  })
  rows.push(()=>view(counts[item],tally()>=12))
 }
 function buy(first){
  if(!tally()||due()>state().cash)return
  const total=due(),selected=items.find(i=>counts[i])
  pearlOrder(state(),counts['Pearl Cake'])
  if(first)counts[selected]--
  for(const item of items)if(counts[item])give(item,counts[item])
  adjust(0,0,-total,1);save()
  if(first){
   const [,kind,,stats]=provisions[selected]
   eat(kind,stats,provisions[selected][0])
  }else{close();toast('Packed for later · '+tally()+' in your satchel')}
 }
 const bar=add('<div class="grid"></div>')
 const now=btn('Have one now',()=>buy(true),'Pack the rest',false,bar)
 const pack=btn('Pack everything',()=>buy(false),'Satchel',false,bar)
 if(id==='fish'){
  bar.classList.add('marketActions')
  now.append(food('fish'));pack.append(food('bread'))
 }
 now.classList.add('hot')
 btn('Cancel',close)
 function refresh(){
  for(const fn of rows)fn()
  const text=tally()+' selected  ·  '+(ship?'Wardroom service':money(due())+' M  /  '+money(state().cash)+' M available')
  menu.querySelector('.orderTotal').textContent=text
  now.disabled=pack.disabled=!tally()||due()>state().cash
  const first=items.find(i=>counts[i])
  now.firstChild.nodeValue=!first?'Have one now':language()==='zh-CN'?(provisions[first][1]==='cup'?'先喝':'先吃')+localize(first):'Have '+first.toLowerCase()
  now.querySelector('span').textContent=tally()>1?'Pack the rest':''
 }
 refresh()
}
