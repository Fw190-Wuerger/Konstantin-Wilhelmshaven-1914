import {printedDay} from './service.js'
import {bulletinNote} from './intervals.js'
import {service} from './service.js'
import {uprising,shuttered} from './harbour81.js'
import {todayProduce} from './pantry.js'
import {windowBook,seasonalShelf} from './shops.js'
import {roster,hour} from './rounds.js'
import {listen} from './wishes.js'
import {ink} from './stationery.js'
import {localize} from './zh.js'
import {tr,L} from './journal.js'

const seasons={
 spring:[['arcade','view','花店|Florist','散步时可以顺路挑一束花。|Pick out flowers on the way through town.'],['bridge','pen','威廉皇帝桥|Kaiser Wilhelm Bridge','带上速写本，画一画桥的轮廓。|Take the sketchbook and trace the outline of the bridge.']],
 summer:[['glass','camera','西栈桥|West pier','从西边拍一张水面上的桥影。|Photograph the bridge reflected in the water.'],['terrace','cup','露台|Terrace','花园旁的露台可以坐下来喝杯茶。|Take tea on the café terrace.']],
 autumn:[['crane','pen','船厂|Shipyard','从吊钩开始，试着把吊车画下来。|Sketch the crane, starting with the hook.'],['bakery','cup','点心店|Pastry shop','街角的点心铺可以挑些小点心带走。|Choose a pastry to take away.']],
 winter:[['music','keys','琴行|Music shop','进屋暖暖手，弹一会儿琴。|Warm your hands and try the piano.'],['paperShop','letter','文具店|Stationer','可以挑一张明信片，给家里捎个信。|Pick out a postcard for home.']]
}
const sea=[
 ['weather','paper','气象台|Weather station','把这一刻的天气记进日志。|Enter the conditions in the log.'],
 ['aftScope','view','舰尾望远镜|Aft binoculars','看看远处的水面。|Look out across the water.'],
 ['gallery','pen','后甲板|After gallery','带上纸笔，看看舰尾的水纹。|Study the water astern with a pencil and paper.'],
 ['mess','plate','军官餐厅|Wardroom','看看餐厅今天的菜单。|Look over the wardroom menu.'],
 ['chain','pen','锚链|Anchor chains','白漆标记旁的一节链环适合写生。|Sketch the link beside the white paint mark.'],
 ['stern','camera','舰尾|Stern','从栏杆边留一张照片。|Take a photograph by the rail.'],
 ['bell','clock','舰钟|Ship’s bell','经过时可以对一对表。|Check your watch as you pass.'],
 ['bow','view','舰艏|Forward lookout','到栏杆边站站，看看风向。|Feel the wind at the forward rail.']
]
const wet=[
 ['music','record','音乐商店|Music shop','去店里避一避，看看架上的唱片。|Take shelter and browse the records.'],
 ['cafe','cup','海鸥咖啡馆|Café Möwe','窗边适合捧着热可可看街景。|Watch the street over a cup of cocoa.'],
 ['books','book','书店|Bookshop','到窗边坐坐，翻几页书。|Spend a few pages by the window.']
]
const choice=(items,n)=>items[Math.abs(n)%items.length]
const officers={captain:'莫里茨·冯·埃吉迪|Moritz von Egidy',hagedorn:'马克斯·哈格多恩|Max Hagedorn',officer:'马蒂亚斯|Matthias'}
export const heading=s=>service(s).voyage?L('舰上简报','Ship’s bulletin'):s.inPotsdam?L('今日小记','Today’s notes'):L('港口晨报','Harbour bulletin')
export function leads(s,w){
 const q=service(s),n=s.day,rows=[]
 if(s.inPotsdam)return rows
 const push=([id,mark,title,detail])=>{
  if(!rows.some(r=>r.id===id)&&!(uprising(q.d)&&shuttered.includes(id)))rows.push({id,mark,title:tr(title),detail:tr(detail)})
 }
 if(!q.voyage){
  if(s.done?.includes('sent')&&s.bag?.Postcard&&!s.outbox?.['card'+n]&&!uprising(q.d)&&n%4===0)push(['post','stamp','邮局|Post office','包里还有明信片。邮局也出售邮票。|There’s a postcard in my bag. Stamps are sold here.'])
  const item=todayProduce(s)
  const [author,title]=windowBook(s)
  const features=[
   ['books','book','书店 · 今日选书|Bookshop · Today’s pick',author+' · '+title],
   ['cafe','cup','海鸥咖啡馆|Café Möwe',choice(['柜台推荐千层酥，配一杯加奶咖啡。|Try the mille-feuille with milky coffee.','今天不妨试试苹果挞配红茶。|Try apple tart with tea.','柜台推荐奶油蛋糕和黑咖啡。|A slice of cream cake with black coffee.'],Math.floor(n/3))],
   item&&['grocer','plate','港湾杂货行|Am Hafen', (item.fresh?L('当季 · ','In season · '):'')+item.name+'　'+(item.price/100).toFixed(2)+' M　× '+item.left]
  ].filter(Boolean)
  if(seasonalShelf(s).length>1)push(['souvenir','cards','纪念品店|Souvenir shop','柜台上摆出了节日限定的纪念品。|A special keepsake is on the counter.'])
  const rotation=n+Math.floor(n/7)
  if(!rows.length)push(choice(features,rotation))
  if(!uprising(q.d)){
   const seasonal=seasons[w.season]||seasons.spring
   const indoor=['rain','snow','wind','mist'].includes(w.key)
   const nearby=(indoor?wet:seasonal).filter(([id])=>!rows.some(r=>r.id===id||id==='terrace'&&r.id==='cafe'))
   if(nearby.length)push(choice(nearby,n))
   if(rows.length<2||!q.hull)push(choice(features,rotation+1))
   if(!q.hull&&rows.length<3)push(choice(features,rotation+2))
  }else push(['bench','chair','码头长椅|Quay bench','这一带有些店铺已经落下卷帘。|Several shops have their shutters down.'])
 }
 if(q.hull)for(let i=0;i<(q.voyage?3:1);i++)push(choice(sea,n+3*i))
 return rows
}
export function bulletin(s,w,api){
 const {show,add,btn,walk,mail,save,get}=api
 show(heading(s),'book')
 const q=service(s),date=new Date(q.d+'T12:00Z')
 const place=s.inPotsdam?'Potsdam':q.voyage?q.ship:q.port
 const day=date.toLocaleDateString(L('zh-CN','en-GB'),{year:'numeric',month:'long',day:printedDay(q.d)?'numeric':undefined,timeZone:'UTC'})
 const root=add('<section class="dispatch noTranslate"></section>')
 function el(tag,parent,txt){
  const e=document.createElement(tag);parent.append(e)
  if(txt)e.textContent=txt
  return e
 }
 const mast=el('div',root);mast.className='mast'
 el('small',mast,place.toUpperCase()+'  ·  TAGESMELDUNGEN')
 el('strong',mast,day)
 el('div',mast,[hour(s.time),localize(w.name),localize(w.wind),w.temp+' °C'].join('　·　'))
 function row(icon,title,detail,action){
  const r=el('button',root)
  r.type='button';r.onclick=action
  r.innerHTML=ink(icon)
  const text=el('span',r);el('b',text,title);el('span',text,detail)
  el('i',r,'›')
 }
 const ideas=listen(s,w.key,w.season)
 const thoughts=el('aside',root)
 el('b',thoughts,L('康斯塔丁 · 今日意愿','Konstantin · A little time to myself'))
 if(ideas.length){
  el('div',thoughts,ideas[0])
  if(ideas.length>1)el('span',thoughts,ideas.slice(1).join(' '))
 }else el('div',thoughts,s.onWatch?L('还在值更。','On watch.'):L('嗯，今天这样就很好。','I liked that.'))
 const note=bulletinNote(s,w?.key??w)
 if(note&&!s.inPotsdam)el('p',root,q.ship+' · '+note)
 const travel=id=>{if(!s.inPotsdam&&get(id)&&!get(id).hidden)walk(id)}
 for(const r of leads(s,w))row(r.mark,r.title,r.detail,()=>travel(r.id))
 for(const a of s.inPotsdam?[]:roster(s)){
  if(a.end<=s.time||get(a.id)?.hidden||!get(a.stop))continue
  const doorway=['music','books','cafe','chart','mess'].includes(a.stop)
  const name=localize(get(a.stop).name)+(doorway&&a.stop!=='mess'?L('门外',' · outside'):'')
  const label=hour(a.start)+'–'+hour(a.end)+'  ·  '+name
  row('people',(a.guest?L('来访 · ','Visiting · '):'')+tr(officers[a.id]),label,()=>travel(a.stop))
 }
 if(Object.values(s.outbox||{}).some(x=>x.day<=s.day)||Object.keys(s.birthdays||{}).some(y=>y+'-01-21'<=q.d&&s.birthdays[y].letter==='kept')||Object.keys(s.incidents||{}).some(k=>k.startsWith('post')&&s.incidents[k]<=s.day))
  row('letter',L('通信','Post'),L('翻看信件与回信。','Letters and replies.'),mail)
 if(!s.inPotsdam)el('footer',root,L('点按可前往。军官行程为预计停留时间，见面随缘。','Tap a place to walk there. Officers’ stops are approximate.'))
 save()
}
