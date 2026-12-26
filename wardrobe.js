import {wireRank} from './wire-rank.js'
import {service,subdued,expression} from './service.js'
import {npcCap} from './companions.js'
import {paper} from './art.js'
import {hairBow} from './finery.js'
import {language} from './zh.js'
const L=(cn,en)=>language()==='zh-CN'?cn:en
const styles=[
 ['stripe','黑白条纹','Black & ivory',0],
 ['red','正红缎面','Scarlet satin',55],
 ['navy','藏蓝圆点','Navy dots',65],
 ['pine','丝绸象牙白','Ivory silk',50],
 ['claret','酒红金纹','Claret & gold',75]
]
export const originalOutfit=Object.freeze({coat:'rock',cap:'white',trousers:'blue',gear:'sabre',ribbon:'stripe',ek2:false,ek1:false})
const groups=[
 ['coat','上装','Coat',[['rock','公服','Frock coat'],['jackett','短夹克','Short naval jacket'],['shirt','脱下外套','Shirt sleeves']]],
 ['cap','军帽','Headwear',[['auto','随季节更换','Seasonal cover'],['white','白顶帽','White cover'],['blue','蓝顶帽','Blue cap'],['none','脱帽','Bareheaded']]],
 ['trousers','长裤','Trousers',[['blue','深蓝毛呢','Dark blue wool'],['white','夏季白裤','White summer trousers']]],
 ['gear','佩具','Equipment',[['none','无腰带','Without belt'],['belt','银白腰带','Silver-white belt'],['sabre','佩刀','Sabre'],['dagger','海军短剑','Naval dagger']]]
]
const choices=Object.fromEntries([...groups,['ribbon','','',styles]].map(([key,,,values])=>[key,values.map(([value])=>value)]))
export function outfitOf(saved){
 const fit={...originalOutfit,cap:'auto'}
 for(const key in choices)if(choices[key].includes(saved?.[key]))fit[key]=saved[key]
 for(const key of ['ek1','ek2'])fit[key]=saved?.[key]===true
 return fit
}
export function outfitFor(s,selection=s.outfit){
 const fit=outfitOf(selection),q=service(s)
 if(fit.cap==='auto')fit.cap=npcCap(s.day)
 if(fit.coat==='shirt'||fit.coat==='jackett'&&fit.gear==='belt')fit.gear='none'
 fit.ek2=fit.ek2&&fit.coat!=='shirt'&&q.medals.includes('Iron Cross II')
 fit.ek1=fit.ek1&&fit.coat!=='shirt'&&q.medals.includes('Iron Cross I')
 return {...fit,manualEyes:!!s.expression?.manual,rank:q.rank,officerRank:wireRank(q.d)}
}
export const rankAt=state=>service(state).rank
function ribbonSample(id){
 const pen=paper(21,13)
 hairBow(pen,10,5,id)
 pen.c.style.cssText='width:42px;height:26px;image-rendering:pixelated;vertical-align:middle;margin-right:.45em'
 return pen.c
}
export function mirror({show,add,btn,state,render,back}){
 const s=state(),fit=outfitFor(s),exp=expression(s)?.name
 const label=([,cn,en])=>L(cn,en)
 const details=[
  fit.coat==='shirt'?L('白衬衫，硬领，黑领结','White shirt, stiff collar and black bow tie'):label(groups[0][3].find(([id])=>id===fit.coat)),
  ...groups.slice(1).map(([key,,,options])=>label(options.find(([id])=>id===fit[key]))),
  L('发尾的蝴蝶结','Hair bow')+' · '+label(styles.find(([id])=>id===fit.ribbon))
 ]
 if(fit.ek2)details.push(L('左列第二颗扣眼上的二级铁十字绶带','Iron Cross II ribbon in the second buttonhole'))
 if(fit.ek1)details.push(L('左胸的一级铁十字','Iron Cross I on the left breast'))
 const feeling=subdued(s)?L('听见有人叫他，目光才从窗边移开。他像是有好一会儿没听见身边的动静。','Someone calls his name. Only then does he look away from the window.'):
  s.energy<24||exp==='Tired'?L('他合了一下眼。旁边的人已经悄悄替他把椅子拉出来了。','His eyes close for a moment. Someone quietly pulls out a chair for him.'):
  exp==='Shy'?L('刚刚和他对上视线，他就低头去理领结。那领结原本就很正。','The instant your eyes meet, he reaches down to straighten an already straight tie.'):
  exp==='Pretend sad'?L('看着有些委屈。倒是很会挑时候，趁人转身就偷偷抬眼看。','He seems rather put out. Every time you turn away, he sneaks a glance.'):
  s.mood<35||exp==='Sad'?L('他正拿指尖捻着袖口。有人说话他还是听着，只是比往常更少抬头。','He rolls the edge of his cuff between his fingers. He still listens, but hardly looks up.'):
  exp==='Happy'||s.mood>89?L('今天倒好认。他已经从走廊另一头望过来，嘴角还带着一点笑。','Today he spots you all the way down the passage. There is a trace of a smile.'):
  exp==='Focused'?L('他把手里的事放下了，正等你把下一句讲完。目光一刻都没移开。','He puts his work aside and waits for you to finish, his eyes never leaving your face.'):
  s.companion?L('身边的人一慢下来，他也就慢下来了。两个人倒不怎么说话。','When his companion slows down, so does he. They hardly say a word.'):
  L('他慢了半拍才抬眼，看上去还困着。你刚提到值更，他就把时间报了出来。','He looks up a moment late, as if half asleep. Mention the watch and he gives you the time at once.')
 show(L('照镜子','Looking glass'),'anchor','<div class="wardrobe noTranslate"><div class="folio" id="glassPortrait" style="background:#2a4555;border:4px double #bf9662"></div><div><h3>'+L('镜子里','In the glass')+'</h3><p>'+L('浅金色的卷发刚到后颈，左眼旁有一绺又翘了起来。睫毛颜色很淡，眼睛是金色的。','Pale curls just brush the nape. One beside the left eye has sprung up again. Fair lashes, golden eyes.')+'</p><h3>'+L('今天穿着','Today’s clothes')+'</h3><p style="line-height:1.55">'+details.join('<br>')+'</p><h3>'+L('旁人眼里','As others see him')+'</h3><p>'+feeling+'</p></div></div>',true)
 const pane=document.getElementById('glassPortrait')
 const plate=render(fit);plate.style.transform='scaleX(-1)';pane.append(plate)
 btn(L('回去','Back'),back)
}
export function wardrobe(api){
 const {show,add,btn,state,save,back,render,portrait,adjust}=api
 const selected=outfitOf(state().outfit)
 const owns=id=>id==='stripe'||state().ribbonBox?.includes(id)
 const canWear=()=>owns(selected.ribbon)
 function setClothes(){
  if(!canWear())return false
  state().outfit={...selected}
  save();return true
 }
 function draw(){
  show('Kleiderkammer','anchor','<div class="wardrobe"><div class="folio"><canvas id="uniformPreview"></canvas></div><div class="wardrobeFields"><h3>Uniform wardrobe</h3><div class="presets"></div><div class="glassRail"></div><div class="garments"></div></div></div>',true)
  document.getElementById('modal').classList.add('shipType','wardrobeDialog')
  const preview=document.getElementById('uniformPreview')
  preview.setAttribute('aria-label',L('试穿效果','Outfit preview'))
  const fields=preview.closest('.wardrobe').querySelector('.garments')
  const presets=preview.closest('.wardrobe').querySelector('.presets')
  const controls=[]
  function group(title){
   const field=document.createElement('fieldset'),legend=document.createElement('legend')
   legend.textContent=title;field.append(legend);fields.append(field);return field
  }
  function option(key,value,name,parent,hint=''){
   const button=btn(name,()=>{selected[key]=value;refresh()},hint,false,parent)
   controls.push([button,key,value]);return button
  }
  const glass=btn(L('换好照镜子','Wear & look in mirror'),()=>{if(setClothes())mirror({...api,back:draw})},'',false,preview.closest('.wardrobe').querySelector('.glassRail'))
  for(const [label,preset] of [
   ['Shipboard',{coat:'jackett',cap:'blue',trousers:'blue',gear:'none'}],
   ['Frock coat',{coat:'rock',cap:'auto',trousers:'blue',gear:'sabre'}]
  ])btn(label,()=>{Object.assign(selected,preset);refresh()},'',false,presets)
  for(const [key,cn,en,values] of groups){
   const parent=group(L(cn,en))
   for(const [value,c,e] of values)option(key,value,L(c,e),parent)
  }
  const crosses=group(L('勋章 · 再点一次摘下','Decorations · tap again to remove'))
  const medals=service(state()).medals
  for(const [key,medal,cn,en] of [['ek2','Iron Cross II','二级铁十字绶带','Iron Cross II ribbon'],['ek1','Iron Cross I','一级铁十字','Iron Cross I']]){
   const earned=medals.includes(medal)
   if(key==='ek1'&&!earned)continue
   const button=btn(L(cn,en)+(earned?'':L(' · 尚未获授',' · Not yet awarded')),()=>{selected[key]=!selected[key];refresh()},'',!earned,crosses)
   if(earned)controls.push([button,key,true])
  }
  const bows=group(L('发尾蝴蝶结','Hair bows'))
  for(const [id,cn,en,cost] of styles){
   const opt=option('ribbon',id,L(cn,en),bows,owns(id)?'':(cost/100).toFixed(2)+' M')
   opt.prepend(ribbonSample(id))
  }
  const price=document.createElement('p');price.style.margin='.35rem';bows.append(price)
  const buy=btn(L('买下这只','Buy this bow'),()=>{
   const id=selected.ribbon,cost=styles.find(a=>a[0]===id)[3]
   if(owns(id)||state().cash<cost)return
   ;(state().ribbonBox??=[]).push(id)
   if(adjust)adjust(0,0,-cost,0,L('蝴蝶结','Hair bow'))
   else state().cash-=cost
   save();refresh()
  },'',false,bows)
  add('<p class="note">'+L('4 月 30 日至 9 月 30 日自动换白顶。脱下外套时，佩具和勋章会随外套一起收好。','The white cap cover is used from 30 April through 30 September. Equipment and decorations stay with the coat when you take it off.')+'</p>')
  const wear=btn('Wear this uniform',()=>{if(setClothes())back()},'Apply')
  wear.classList.add('hot')
  const view=btn('View standing portrait',()=>{if(setClothes())portrait()},'Apply & view')
  btn('Back',back)
  function refresh(){
   const fit=outfitFor(state(),selected),image=render(fit)
   preview.width=image.width;preview.height=image.height;preview.getContext('2d').drawImage(image,0,0)
   for(const [button,key,value] of controls){
    const off=fit.coat==='jackett'&&key==='gear'&&value==='belt'||fit.coat==='shirt'&&['ek1','ek2','gear'].includes(key)
    button.disabled=off
    button.setAttribute('aria-pressed',String(!off&&(key==='gear'?fit.gear:selected[key])===value))
    if(key==='ribbon'&&owns(value))button.querySelector('span')?.remove()
   }
   const cost=styles.find(a=>a[0]===fit.ribbon)[3]
   buy.style.display=canWear()?'none':''
   buy.disabled=cost>state().cash
   for(const button of [wear,glass,view])button.disabled=!canWear()
   price.textContent=L('随身','On hand')+' '+(state().cash/100).toFixed(2)+' M'+(canWear()?'':buy.disabled?L(' · 钱不够，只能试戴。',' · Preview only. Not enough money.'):L(' · 试戴中',' · Trying on'))
  }
  refresh()
 }
 draw()
}
