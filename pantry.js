import {galleyNotes} from './galley-notes.js'
import {boutique} from './bookstore-art.js'
import {L,tr} from './journal.js'
import {localize} from './zh.js'
import {food} from './parlour.js'
import {provisions} from './menu.js'
import {counter,utensil} from './cook.js'
import {service} from './service.js'
import {paper} from './art.js'
import {pearlUnlocked} from './achievements.js'

const shelves=[
 ['谷物与主食|Staples','Flour面粉 Rye黑麦 Bread面包 Rice米 Oats燕麦 Buckwheat荞麦 Barley大麦 Potatoes土豆 Yeast酵母'],
 ['蛋奶与烘焙|Dairy & baking','Egg鸡蛋 Milk牛奶 Butter黄油 Cream奶油 Cheese奶酪 Quark凝乳 Sugar糖 Honey蜂蜜 Cocoa可可 Chocolate巧克力 Almonds杏仁 Walnuts核桃 Hazelnuts榛子 Vanilla香草 Rosewater玫瑰水'],
 ['水果|Fruit','Apple苹果 Pear梨 Lemon柠檬 Orange橙子 Plums李子 Cherries樱桃 Strawberries草莓 Gooseberries醋栗 Currants黑醋栗 Lingonberries越橘 Grapes葡萄'],
 ['菜蔬|Greens','Peas豌豆 Cabbage红甘蓝 Cucumber黄瓜 Onion洋葱 Carrot胡萝卜 Asparagus芦笋 Spinach菠菜 Cauliflower菜花 Celery根芹 Mushrooms蘑菇'],
 ['鱼肉|Fish & meat','Beef牛肉 Chicken鸡肉 Duck鸭肉 Venison鹿肉 Veal小牛肉 Ham火腿 Herring鲱鱼 Trout鳟鱼 Sole鳎鱼 Zander梭鲈 Shrimp北海虾 Lobster龙虾'],
 ['调味与茶饮|Spices & tea','Salt盐 Pepper胡椒 Cinnamon肉桂 Oil食用油 Vinegar醋 Parsley欧芹 Dill莳萝 Chives细香葱 Tea红茶 Coffee咖啡豆 Linden椴花']
]
const stock={}
shelves.forEach(([title,row],i)=>row.split(' ').forEach((word,j)=>{
 const [,key,zh]=word.match(/^([A-Za-z]+)(.+)$/)
 stock[key]={zh,i,j,title,price:[3,5,4,3,12,2][i]+j%3}
}))
export const ingredientKeys=Object.keys(stock)
const raw=k=>'Kitchen · '+k
const label=k=>L(stock[k].zh,k)
const methods=['炖煮|Stew','煎制|Pan-fry','烘焙|Bake','拌制|Toss','冲调|Brew','熬果酱|Preserve']
const image=['broth','omelette','bun','cucumber','tea','jam']
const needs={
 roll:'Bread Butter Honey',egg:'Egg Chives',ham:'Ham Rye',porridge:'Oats Apple Milk',troutToast:'Trout Bread',jam:'Gooseberries Sugar',pears:'Pear Quark',omelette:'Egg Butter Chives',bun:'Flour Yeast Currants',pretzel:'Flour Butter Salt',lemonKipper:'Herring Lemon',pancakes:'Buckwheat Egg Milk',
 broth:'Beef Onion Carrot',pea:'Peas Bread',beef:'Beef Cabbage Pepper',sole:'Sole Lemon Butter',pike:'Zander Dill',potato:'Potatoes Parsley',ragout:'Chicken Mushrooms Cream',pickled:'Herring Vinegar Apple',asparagus:'Asparagus Butter',mushroom:'Mushrooms Flour Butter',shrimp:'Shrimp Rye',cucumber:'Cucumber Vinegar',
 consomme:'Beef Flour Egg',celeriac:'Celery Milk',duck:'Duck Apple',venison:'Venison Lingonberries',soleMash:'Sole Potatoes Milk',lobster:'Lobster Butter Parsley',almonds:'Trout Almonds',cutlet:'Veal Egg Bread',gratin:'Cauliflower Cheese',spinach:'Spinach Egg',creamed:'Potatoes Cream',cheese:'Cheese Rye',
 vanillaSlice:'Vanilla Flour Butter Cream',berryTorte:'Currants Flour Cream',souffle:'Egg Chocolate Butter',pearTart:'Pear Almonds Flour',grutze:'Strawberries Currants Cream',petits:'Almonds Sugar Egg',custard:'Sugar Egg Milk',truffle:'Cream Chocolate Flour',frisian:'Tea Cream',milk:'Coffee Milk',black:'Coffee',strong:'Coffee',cocoa:'Milk Cocoa Sugar',spritzer:'Apple Lemon',quark:'Honey Pear Quark',plum:'Plums Flour Egg',baked:'Apple Almonds',spice:'Milk Cinnamon',barley:'Lemon Barley',linden:'Linden',crown:'Flour Almonds Honey',mocha:'Coffee Cream Flour',parfait:'Cream Hazelnuts Egg',dumpling:'Apple Flour Sugar',meringue:'Rosewater Egg Sugar',walnut:'Walnuts Sugar Butter',gateau:'Chocolate Cherries Flour Cream',
 bar:'Cocoa Milk Sugar',pearl:'Cream Chocolate Sugar Flour',cake:'Egg Flour Cream',pastry:'Flour Butter Cream Sugar',apple:'Apple Cinnamon Flour',choc:'Chocolate Flour Egg',tea:'Tea Cream',fish:'Herring Bread',plate:'Sole Butter Potatoes',herring:'Herring Salt',bread:'Rye Butter'
}
export const requirements=n=>needs[provisions[n]?.[0]]?.split(' ')
export const ingredientName=n=>n.startsWith('Kitchen · ')?stock[n.slice(10)]&&label(n.slice(10)):null
const departments=['蔬菜与水果|Fruit & vegetables','肉类与鲜鱼|Meat & fish','谷物与烘焙|Grain & baking','乳制品与鸡蛋|Dairy & eggs','香料与调味|Seasonings','茶、咖啡与饮品|Tea, coffee & drinks']
function dept({i,j}){
 return i===0?j===7?0:2:i===1?j<6?3:j===8?5:2:i<4?0:i===4?1:j>=8?5:4
}
export function grocery(k){
 const {i,j}=stock[k],{c,b,o,f,p,l,g}=paper(36,30)
 const ink='#452a29',cream='#fff2cd',leaf='#597839'
 function oval(x,y,w,h,color){o(ink,x,y,w,h);o(color,x,y,w-1,h-1);b(cream,x-2,y-h+2,3)}
 function sprig(x,y){l(ink,x,y,x+2,y-5);f(leaf,x,y-2,x+4,y-6,x+8,y-5,x+5,y-2)}
 if(i===2){
  const col=['#cf4033','#a7b548','#ffdb46','#f48a23','#744475','#b1243a','#e23538','#adc658','#563969','#b73542','#905483'][j]
  if(j<5){
   oval(17,17, j===2?13:j===4?7:10,j===2?7:10,col)
   if(j===1)o(col,17,11,6,7)
   if(j===3)for(let x=13;x<25;x+=4)b('#bb5427',x,20+x%3)
   sprig(17,9)
  }else{
   for(let [x,y] of (j===5?[[10,20],[23,17]]:j===6?[[14,17],[24,14]]:[[17,23],[11,16],[22,16],[16,10],[25,9]])){
    l(leaf,x,y,19,4);oval(x,y,j<7?6:5,j===6?8:5,col)
    if(j===6){b(leaf,x-4,y-6,9,3);for(let v=-3;v<5;v+=3)b(cream,x+v%3,y+v)}
   }sprig(18,7)
  }
 }else if(i===3||k==='Potatoes'){
  if(j===0){oval(18,16,15,6,leaf);for(let x=8;x<=28;x+=5)o('#afd954',x,16,2)}
  else if(j===1||j===3||j===7&&i===3||j===8){
   oval(17,17,11,10,['','#864569','','#e9b665','','','','#d4d6a6','#bb9360'][j])
   for(let x=9;x<26;x+=5)p(cream,x,12,x+2,17,17,25)
   if(j===7)for(let x=10;x<=25;x+=5)o(cream,x,13,5)
   sprig(16,10)
  }else if(j===9||k==='Potatoes'){
   for(let x of [11,24]){if(j===9)b(cream,x-3,16,6,10);oval(x,x===11?17:12,8,j===9?6:7,j===9?'#ac6841':'#d29d54');b(ink,x+3,15)}
  }else if(j===4){f('#e87726',5,27,19,6,28,13);l('#ffc658',10,21,19,10);sprig(23,10);sprig(19,8)}
  else if(j===2){for(let x of [5,14]){l(leaf,x,19,x+9,5,8);l('#abc962',x+2,19,x+11,5,2)}}
  else for(let x of [9,16,23]){l(leaf,x,5,x+2,25,4);oval(x,11,j===5?3:6,9,j===5?'#90ae53':'#467348')}
 }else if(i===4){
  if(j<6){
   const color=['#ae3d36','#ecbe89','#ae683d','#8a3532','#ee9983','#d88178'][j]
   if(j===1||j===2){l(cream,19,15,29,6,4);o(cream,29,6,4);oval(14,18,10,j===1?9:7,color)}
   else{oval(17,16,14,10,color);oval(j===3?21:12,16,j===5?6:4,4,cream);p(cream,23,11,25,15,23,21)}
  }else if(j<10){
   f('#506071',4,9,14,16,4,24);oval(21,16,12,[5,7,10,6][j-6],['#7397aa','#a49787','#a98a55','#568681'][j-6])
   for(let x=14;x<=23;x+=3)l(ink,x,14,x+1,17);o(ink,28,15,1)
   if(j===8)b(ink,26,13,2)
  }else{
   for(let n=0;n<7;n++)oval(19-Math.round(8*Math.sin(n*.59)),15-Math.round(9*Math.cos(n*.59)),5,4,j===10?'#ed9d81':'#cd4632')
   if(j===11)for(let x of [9,27])oval(x,6,5,6,'#e24529')
  }
 }else if(k==='Egg')for(let x of [11,23])oval(x,x===11?17:13,7,10,x===11?'#d7a373':cream)
 else if(k==='Bread'){oval(18,16,15,9,'#bf7035');for(let x of [10,16,22])l(cream,x,12,x+3,16,2)}
 else if(['Butter','Cheese','Chocolate','Yeast'].includes(k)){
  b(ink,5,8,26,16);b(k==='Chocolate'?'#773c2b':k==='Yeast'?'#cdad84':'#ffcd55',6,9,24,14)
  if(k==='Cheese')for(let x of [9,18,25])o('#c08033',x,12+x%8,2)
  else if(k==='Chocolate'){for(let x=11;x<30;x+=6)b(ink,x,9,1,14);b(ink,6,16,24)}
  else b(cream,6,9,24,k==='Butter'?5:10)
 }else if(['Parsley','Dill','Chives','Linden'].includes(k)){
  for(let x=6;x<31;x+=4){l(leaf,17,25,x,6+x%3,2);if(j!==7)o(j===10?'#f8da82':j===6?'#91ae52':'#4f8a53',x,9,j===6?2:4)}b('#e5b260',12,19,12,3)
 }else if(['Almonds','Walnuts','Hazelnuts','Coffee'].includes(k)){
  for(let x of [9,17,26]){const y=x===17?10:20;oval(x,y,j===10?4:6,j===12?5:7,i===5?'#643626':j===11?'#a56637':'#cf9453');p(ink,x,y-4,x-1,y,x+1,y+4)}
 }else{
  const bottle=['Milk','Oil','Vinegar','Rosewater','Cream'].includes(k),w=bottle?7:i===0?12:10
  const color=bottle?({Milk:'#fff9e7',Oil:'#b2a144',Vinegar:'#8c4d3a',Rosewater:'#eaaba8',Cream:'#f3dda6'})[k]:['#c69253','#7a4a39','#56837c','#c76842','#98855e','#768755'][(i+j)%6]
  b(ink,18-w,9,w*2,18);b(color,19-w,10,w*2-2,16);b(ink,18-w+2,4,w*2-4,7);b(color,21-w,6,w*2-6,6);b('#c08946',18-w+1,3,w*2-2,3)
  b(cream,19-w,13,w*2-2,10);g.fillStyle=ink;g.font='bold 8px serif';g.textAlign='center';g.fillText(k.slice(0,2),18,21,w*2-3)
 }
 c.className='inventoryArt';return c
}
export function market(s,ship=false){
  const day=s.day
  const date=service(s).d,month=Number(date.slice(5,7)),wartime=date>='1914-08-01'&&date<'1918-11-12'
  const strain=wartime?(date>='1917'?3:date>='1916'?2:1):0
  const sold=s.market?.[day]||{}
  const windows={Cherries:[6,7],Strawberries:[5,7],Currants:[6,8],Gooseberries:[6,8],Asparagus:[4,6],Peas:[6,8],Grapes:[9,10],Plums:[8,10],Mushrooms:[8,11],Apple:[8,11],Pear:[8,10],Cucumber:[6,9],Rye:[7,9],Oats:[8,10],Orange:[11,2]}
  const seasonal=k=>{
   if(!windows[k])return dept(stock[k])===0&&(month<4||month===12)?1:0
   const [a,b]=windows[k]
   return (a>b?month>=a||month<=b:month>=a&&month<=b)?-1:2
  }
  const price=k=>Math.max(1,stock[k].price+strain+seasonal(k)+(day+stock[k].j)%3-1+(/^(Coffee|Cocoa|Tea|Chocolate|Orange)$/.test(k)?strain:0))
  const limit=k=>ship?8:Math.max(0,Math.max(/^(Rye|Flour|Potatoes)$/.test(k)?1:0,6+((day*7+stock[k].j*3+stock[k].i)%6+6)%6-strain*2-seasonal(k)*2)-(sold[k]||0))
  return {price,seasonal,limit}
}
export function todayProduce(s){
 const {price,limit,seasonal}=market(s)
 const fresh=Object.keys(stock).filter(k=>seasonal(k)<0&&limit(k))
 const rows=fresh.length?fresh:Object.keys(stock).filter(k=>limit(k)&&dept(stock[k])===0)
 const key=rows[Math.abs(s.day)%rows.length]
 return key&&{name:label(key),price:price(key),left:limit(key),fresh:!!fresh.length,key}
}
export function pantry({travelToGrocer,state,show,add,btn,close,give,adjust,qty,money,save,log,toast,serve,table}){
 const art=(row,c)=>{c.className='inventoryArt';row.prepend(c)}
 let shopping
 function missing(n){
  const keys=requirements(n)
  return [...new Set(keys)].map(k=>[k,keys.filter(v=>v===k).length-qty(raw(k))]).filter(([,n])=>n>0)
 }
 function ask(n){
  show(L('采购食材','Shopping list'),'bag')
  add('<h3></h3>').textContent=localize(n)
  for(const [k,num] of missing(n)){
   const line=add('<div class="marketLine"></div>')
   line.textContent=label(k)+' × '+num;art(line,grocery(k))
  }
  const prompt=add('<p class="note noTranslate" role="status"></p>')
  prompt.textContent=L('要直接前往港湾杂货行吗？','Travel directly to the harbour grocer?')
  btn(L('前往商店','Go to shop'),()=>{
   if(!travelToGrocer()){
    prompt.textContent=service(state()).voyage?L('目前正在海上航行，无法上岸采购。可以在军官厨房向厨师申请食材。','Under way. You cannot go ashore. Ask the cook for supplies in the officers’ galley.'):L('目前无法上岸采购，请稍后再试。','Shore leave is unavailable at present.')
    prompt.scrollIntoView({block:'nearest'})
    return
   }
   shopping=n;supply()
  }).classList.add('hot')
  btn(L('留在厨房','Stay in the kitchen'),stove)
 }
 function supply(ship=false){
  const s=state(),order={},day=s.day
  const sold=((s.market??={})[day]??={})
  const {seasonal,limit,price}=market(s,ship)
  let settled=false
  if(ship&&!s.ship)return
  show(ship?L('军官厨房','Officers’ galley'):L('港湾杂货行 · Am Hafen','Kolonialwaren am Hafen'),'bag')
  let shop
  if(!ship){
   shop=boutique('grocer',s,s.time<360||s.time>=1200)
   add('<div class="noTranslate"></div>').append(shop)
  }
  const wanted=!ship&&shopping?missing(shopping):[]
  const outputs={}
  let list
  if(wanted.length){
   add('<h3></h3>').textContent=L('采购单 · ','Shopping list · ')+localize(shopping)
   list=add('<div class="note noTranslate"></div>')
   btn(L('选入尚缺食材','Select missing groceries'),()=>{
    for(const [k,n] of wanted){
     order[k]=Math.max(order[k]||0,Math.min(limit(k),n))
     outputs[k].textContent=order[k]
    }
    refresh()
   })
  }
  const note=add('<p class="note noTranslate"></p>'),cost=()=>Object.keys(order).reduce((a,k)=>a+price(k)*order[k],0)
  const count=()=>Object.values(order).reduce((a,b)=>a+b,0)
  const left=()=>8-(s.issued?.[s.day]||0)
  const take=btn(ship?L('请厨师拨一些食材','Ask the cook'):L('结账装入随身包','Pay & pack'),()=>{
   if(settled||day!==s.day||Object.keys(order).some(k=>order[k]>limit(k))||!count()||ship&&(!s.ship||count()>left())||!ship&&cost()>s.cash)return
   settled=true
   if(!ship)for(const k in order)if(order[k])sold[k]=(sold[k]||0)+order[k]
   if(ship)(s.issued??={})[s.day]=8-left()+count()
   for(const k in order)if(order[k])give(raw(k),order[k])
   if(!s.privateDays?.[day]){
    const entry=(s.impressions??={})[day]??={}
    entry[ship?'issued':'bought']=Object.keys(order).filter(k=>order[k]).slice(0,3).map(label).join(L('、',', '))
   }
   if(shopping&&!missing(shopping).length)shopping=null
   adjust(0,0,ship?0:-cost(),ship?3:0)
   close();toast(ship?L('厨师点了点头。拿去吧，给我也留一份。','The cook nods. Save a portion for me.'):L('食材已装好。','Groceries packed.'))
  })
  const refresh=()=>{
   if(list)list.textContent=wanted.map(([k,n])=>label(k)+' × '+n+(limit(k)<n?L('（库存 ',' (stock ')+limit(k)+')':'')+((order[k]||0)>=n?' ✓':'')).join(' · ')
   note.textContent=ship?L('今天可领 ','Available today ')+left()+' · '+L('已选 ','Selected ')+count()+(count()>left()?L('　得给晚饭留一点。',' Leave some for supper.'):''):money(s.cash)+' M  /  '+L('合计 ','Due ')+money(cost())+' M'
   take.disabled=!count()||(ship?count()>left():cost()>s.cash)
  }
  const aisles=[]
  for(const [index,title] of departments.entries()){
   const section=add('<details class="sourceGroup noTranslate"><summary>'+tr(title)+'</summary></details>')
   aisles.push(section)
   section.ontoggle=()=>{if(section.open)for(const el of aisles)if(el!==section)el.open=false}
   for(const [k,row] of Object.entries(stock))if(dept(row)===index){
    const d=document.createElement('div');d.className='marketLine';section.append(d)
    art(d,grocery(k));const name=document.createElement('span');name.textContent=label(k)+(ship?'':' · '+money(price(k))+' M × '+limit(k));if(!ship)name.textContent+=!limit(k)?L(' · 售罄',' · Sold out'):seasonal(k)<0?L(' · 当季',' · In season'):''
    d.append(name)
    d.style.cursor='pointer'
    const out=document.createElement('output');out.textContent='0';outputs[k]=out
    for(const sign of [-1,1]){
     const ctrl=document.createElement('button');ctrl.textContent=sign===1?'+':'−';ctrl.setAttribute('aria-label',ctrl.textContent+label(k))
     if(sign===1)d.onclick=e=>{if(!e.target.closest('button'))ctrl.click()}
     ctrl.onclick=()=>{
      const before=order[k]||0
      order[k]=Math.max(0,Math.min(limit(k),before+sign))
      out.textContent=order[k];refresh()
      if(sign===1&&order[k]===before){
       out.textContent=limit(k)?'MAX':'—'
       note.textContent+=' · '+label(k)+L(' 已无更多库存',' · No more in stock')
      }
     }
     d.append(ctrl);if(sign<0)d.append(out)
    }
   }
  }
  if(shop){
   shop.style.cursor='pointer'
   shop.onclick=e=>{
    const rect=shop.getBoundingClientRect(),scale=Math.min(rect.width/344,rect.height/154)
    const x=(e.clientX-rect.left-rect.width/2)/scale+172,y=(e.clientY-rect.top-rect.height/2)/scale+77
    if(x<0||x>=344||y<0||y>=154)return
    const el=aisles[(x<113?0:x<223?1:2)+(y<76?0:3)]
    el.open=true;el.scrollIntoView({block:'nearest'})
   }
  }
  refresh();btn('Back',close)
 }
 function cards(where){
  const s=state(),shelf=s.cookbook??=[]
  show(L('厨房手抄食谱','Recipe cards'),'book')
  const names=Object.keys(provisions).filter(n=>{
   const [id,kind]=provisions[n]
   if(!needs[id]||id==='pearl'&&!pearlUnlocked(s))return false
   return where==='hotel'?!['bar','pearl','cake','pastry','apple','choc','fish','plate','herring','bread'].includes(id):where==='bakery'?kind==='cake':where==='fish'?['fish','plate','herring','bread'].includes(id):where==='mess'?['bread','fish','herring','black','milk','tea'].includes(id):['milk','black','tea','cocoa','cake','pastry','pearl','apple','choc','bar'].includes(id)
  })
  for(const n of names){
   const row=btn(localize(n)+'<small>'+requirements(n).map(label).join(' · ')+'</small>',()=>{
    if(s.cash<8||shelf.includes(n))return
    shelf.push(n);adjust(0,0,-8,0,L('食谱','Recipe'));cards(where)
   },shelf.includes(n)?L('已收藏','Filed'):'0.08 M',shelf.includes(n)||s.cash<8)
   art(row,food(provisions[n][0]))
  }
  btn('Back',close)
 }
 function kitchen(){
  const s=state()
  if(!s.ship||s.inPotsdam)return
  show(service(s).ship+L(' · 军官厨房',' · Officers’ galley'),'bag')
  add('<div></div>').append(counter(s,true).c)
  btn(L('工作台 · 烹饪','Worktop · Cook'),stove)
  btn(L('储藏柜 · 向厨师申请食材','Stores · Ask the cook'),()=>supply(true))
  btn(L('配餐台','Serving counter'),()=>table('galley'))
  add(galleyNotes(L(true,false)))
  btn('Back',close)
 }
 function stove(){
  const s=state(),mix=[]
  const ship=!s.inPotsdam
  let busy=false
  show(ship?service(s).ship+L(' · 军官厨房 · 烹饪',' · Officers’ galley · Cook'):L('波茨坦 · 厨房','Potsdam · Kitchen'),'bag')
  const scene=add('<div></div>')
  const preview=()=>scene.replaceChildren(counter(s,ship,mix.map(grocery)).c)
  preview()
  const stockKeys=Object.keys(stock).filter(k=>qty(raw(k)))
  const cook=(keys,n,method)=>{
   if(busy||!scene.isConnected||!keys.length||keys.some(k=>qty(raw(k))<keys.filter(x=>x===k).length))return
   busy=true
   const id=provisions[n]?.[0]
   method??=provisions[n]?.[1]==='cup'?4:/jam/.test(id)?5:/sole|pancakes|omelette|cutlet|fish|egg/.test(id)?1:/bread|roll|pickled|cucumber|ham|cheese/.test(id)?3:provisions[n]?.[1]==='cake'||/gratin|bun|pretzel|baked|duck/.test(id)?2:0
   const film=counter(s,ship,keys.map(grocery),method,food(id||image[method]))
   for(const k of keys)give(raw(k),-1)
   if(!n){
    n='Home · '+method+' · '+keys.join(' ')
    ;(s.homeMeals??={})[n]={method,keys:[...keys]}
   }
   give(n)
   const name=dishName(n)
   if(!s.privateDays?.[s.day])((s.impressions??={})[s.day]??={}).cooked=name
   log(L('我做了','I made ')+name+L('。','.'));adjust(3,-2,0,20)
   show(tr(methods[method]),'bag')
   add('<div></div>').append(film.c)
   const caption=add('<p class="note"></p>')
   let frame=0
   function next(){
    if(!film.c.isConnected||state()!==s)return
    film.draw(frame)
    caption.textContent=frame<12?L('准备食材','Preparation'):frame<44?tr(methods[method]):L('装盘','Plating')
    if(frame++<50)setTimeout(next,85)
    else serve(n,ship?'galley':'home5',true)
   }
   next()
  }
  add('<p class="note">'+L('点选任意食材，再选做法。每样用一份，做好装进随身包。','Pick ingredients and a method. Each takes one portion. Dishes go into your satchel.')+'</p>')
  const grid=add('<div class="grid pantryMix"></div>')
  if(!stockKeys.length)add('<p>'+L('到腓特烈威廉广场的港湾杂货行采购，或去军官厨房请厨师拨些食材。','Visit the grocer on Friedrich-Wilhelm-Platz or ask the cook in the officers’ galley.')+'</p>')
  const selected=add('<p class="note noTranslate" role="status"></p>')
  for(const k of stockKeys){
   const row=btn(label(k),()=>{const i=mix.indexOf(k);if(i<0)mix.push(k);else mix.splice(i,1);row.setAttribute('aria-pressed',i<0);selected.textContent=mix.map(label).join(' · ');preview();for(const b of actions)b.disabled=!mix.length},'× '+qty(raw(k)),false,grid)
   art(row,grocery(k))
  }
  const methodsBox=add('<div class="grid"></div>')
  const actions=methods.map((m,i)=>btn(tr(m),()=>cook(mix,null,i),'20 min',true,methodsBox))
  actions.forEach((a,i)=>art(a,utensil(i)))
  add('<h3>'+L('我的食谱','My recipes')+'</h3>')
  for(const n of [...new Set(['Brown bread & butter','Apple porridge',...(s.cookbook||[])])]){
   const ks=requirements(n);if(!ks)continue
   const lack=missing(n)
   const row=btn(localize(n),()=>missing(n).length?ask(n):cook(ks,n),ks.map(k=>label(k)+(qty(raw(k))?' ✓':'')).join(' · ')+(lack.length?L(' · 去采购',' · Shop'):''))
   art(row,food(provisions[n][0]))
  }
  btn('Back',close)
 }
 function dishName(n){
  const m=state().homeMeals?.[n]
  return m?tr(methods[m.method])+' · '+m.keys.map(label).join('、'):ingredientName(n)||localize(n)
 }
 function pic(n){return ingredientName(n)?grocery(n.slice(10)):state().homeMeals?.[n]?food(image[state().homeMeals[n].method]):null}
 function inspect(item,back){
  const k=item.slice(10)
  show(label(k),'bag')
  const row=add('<div class="marketLine"></div>')
  row.textContent=tr(departments[dept(stock[k])])+' × '+qty(item);art(row,grocery(k))
  const recipes=[...new Set(['Brown bread & butter','Apple porridge',...(state().cookbook||[])])].filter(n=>requirements(n)?.includes(k))
  add('<p></p>').textContent=recipes.length?L('可用食谱 · ','Recipes · ')+recipes.map(localize).join(' · '):L('可以在厨房自由搭配食材。','Combine with other ingredients in the kitchen.')
  btn('Back',back)
 }
 return {inspect,pic,dishName,supply,cards,stove,kitchen}
}
