// Abteil · moving landscape, panelled carriage and the dining trolley.
import {actor,paper} from './art.js'
import {L} from './journal.js'
import {localize} from './zh.js'
import {seasonAt,weatherAt,seasons} from './life.js'
import {expression} from './service.js'
import {outfitFor} from './wardrobe.js'
import {provisions} from './menu.js'
import {food} from './parlour.js'
import {pearlBite} from './achievements.js'

const ink='#271d29',dark='#45232b',mahogany='#783733',oak='#924c34',honey='#bc7042',brass='#ce924b',light='#ffdb86',cream='#fff1c2',red='#923239',green='#2d5555'
const w=420,h=194
function route(s){
 const month=s.life?.season && s.life.season!=='auto'?s.life.season:seasonAt(s.day)
 const sky=s.life?.weather && s.life.weather!=='auto'?s.life.weather:weatherAt(s.day,s.time,month)
 const {dawn,dusk}=seasons[month]
 const twilight=Math.min(s.time-dawn,dusk-s.time)
 const night=twilight<-30,amber=!night&&twilight<84
 const winter=month==='winter'||sky==='snow',autumn=month==='autumn'
 const backdrop=paper(480,h),{b,o,f,l,p}=backdrop
 const colors=night?['#1d294d','#304263','#596583']:amber?['#685477','#d78268','#fdb665']:['rain','mist','overcast','snow'].includes(sky)?['#7290a8','#b4c3c6','#e4dfcb']:['#408fab','#76c9d4','#c4e1d9']
 b(colors[0],0,0,480,h);b(colors[1],0,55,480,49);b(colors[2],0,85,480,23)
 if(night)for(let i=0;i<60;i++)b('#ffdfaa',i*191%480,30+(i*29)%59)
 const x=amber?273:182,y=amber?82:63
 o('#ffdc8845',x,y,24);o('#ffdf9177',x,y,17);o(cream,x,y,12)
 if(night)o(colors[0],x-5,y-5,12)
 for(let i=0;i<17;i++){
  let x=149*i%468,y=40+i*19%46
  for(let j=0;j<6;j++)o(night?'#566385':amber?'#fec790':'#fff6d7',x+j*6,y,8,1+(i*j+2)%5)
  b(night?'#475879':amber?'#e3885f':'#cce2dd',x-7,y+2,46,3)
 }
 for(let i=0;i<37;i++)o(night?'#3b4765':'#82a6a4',i*13,109,29,8+i*17%11)
 b(winter?'#dee5dc':autumn?'#c79551':'#acc467',0,109,480,64)
 for(let i=0;i<55;i++)b(winter?'#b1cbce':'#d5c676',i*73%475,112+i*11%19,17+i%5)
 // Repeating sheets have distinct scroll speeds. Their edges meet behind the window jambs.
 function layer(width,draw){
  const d=paper(width,h);draw(d)
  return (g,u)=>{let x=-((Math.floor(u)%width)+width)%width;g.drawImage(d.c,x,0);g.drawImage(d.c,x+width,0)}
 }
 const far=layer(736,({b,o,f,l,p})=>{
  for(let i=0;i<136;i++){
   let x=i*47%736,y=105+i%11
   o('#406165',x,y,9,5+(i*7)%8)
   o(winter?'#bacaca':autumn?'#cc894c':'#78975b',x-2,y-4,6,3+i%6)
  }
  b('#769460',0,114,736,2)
  for(let i=0;i<11;i++){
   let x=i<7?65+i*32:231+i*33,y=103-(i*11%6),width=21+i*13%9
   if(i===2){
    b('#916052',x+1,y-16,13,24);b('#e2b884',x+3,y-16,6,24)
    f('#3b4050',x-2,y-16,x+7,y-39,x+17,y-16);b('#765762',x+7,y-43,1,6);b('#765762',x+5,y-41,5,1)
    o(cream,x+7,y-10,3);l(ink,x+7,y-12,x+7,y-10);b(ink,x+7,y-10,2)
   }
   b('#8c5346',x+width-6,y-8,3,10);b('#edd0a0',x,y,width,12);b('#b67750',x+width-8,y,8,12)
   f(winter?'#fff2d8':'#af4f39',x-2,y,x+4,y-6,x+width-4,y-6,x+width+1,y)
   b('#663737',x-1,y,width+1,2)
   for(let j=2;j<width-2;j+=6)b(amber||night?'#ffdf90':'#46485a',x+j,y+4,3,5)
  }
  for(let i=0;i<22;i++){let x=30+i*107%685;b('#665347',x,101,2,16);o(winter?'#a7c3c1':autumn?'#b26742':'#587959',x,103,4,12+i%9)}
 })
 const near=layer(660,({b,o,l,p})=>{
  for(let x=0;x<660;x+=20){b('#695142',x,122,3,19);b('#d9b467',x,122,2,8)}
  for(let y of [125,129])b('#72594a',0,y,660,2)
  for(let x of [12,365,418,465,561]){
   b('#514342',x,83,6,58)
   for(let j=0;j<19;j++){
    let a=x+Math.round(17*Math.sin(j*23+x)),y=87+Math.round(16*Math.cos(j*15+x))
    l('#413b3a',a,y,x+2,122,2)
    o(winter?'#859a9f':'#305347',a,y,10,10)
    o(winter?'#f0ebdb':autumn?'#db8635':'#789642',a-2,y-5,8,7)
   }
  }
  for(let x of [110,505]){b('#564235',x,38,4,115);for(let y of [43,51]){b('#514047',x-8,y,20,2);for(let j of [-6,8])b('#cad8d5',x+j,y-4,3,4)}}
 })
 return (g,t)=>{
  g.drawImage(backdrop.c,0,0);far(g,t*.024);near(g,t*.108)
  g.fillStyle=night?'#0a173aaa':amber?'#d7492026':sky==='mist'?'#eae5ce44':'#ffffcf09';g.fillRect(0,0,w,h)
  if(['rain','snow'].includes(sky))for(let i=0;i<70;i++){
   g.fillStyle='#f3f8ff99';g.fillRect(Math.floor((i*173+Math.abs(t)*.04)%420),Math.floor((i*73+Math.abs(t)*(sky==='rain'?.1:.025))%140),sky==='rain'?1:2,sky==='rain'?6:2)
  }
 }
}
function carriage(){
 const d=paper(w,h),{g,b,f,p,l,o}=d
 b(dark,0,0,w,h)
 function trim(x,y,width,height){
  for(const [j,col] of [ink,honey,oak,mahogany,mahogany,dark,ink].entries())b(col,x+j,y+j,width-j*2,height-j*2)
 }
 for(let x=0;x<w;x+=20){b(mahogany,x,0,19,h);b(oak,x,0,1,h)}
 trim(57,13,306,133);trim(68,24,284,112);g.clearRect(75,31,270,98)
 for(let x of [96,220,263])f('#fff5cd26',x,31,x+17,31,x-19,128,x-36,128)
 b(ink,73,53,274,6);b('#a15438',73,54,274,3);b(honey,73,54,274)
 for(let x of [119,292]){b(ink,x,51,10,8);b(brass,x+1,52,8,6);b(light,x+2,52,5);b(dark,x+4,54,2,3)}
 b(ink,65,132,290,9);b(oak,65,132,290,5);b(brass,65,132,290)
 // Velvet drapes, tiebacks, and a pair of brass sconces.
 for(let k=0;k<2;k++){
  g.save();if(k){g.translate(w,0);g.scale(-1,1)}
  for(let i=0;i<10;i++){
   let x=54+i*5,j=i*2
   f([ink,'#152f3c',green,'#4e7970'][i%4],x,20,x+6,20,x-j+6,85,x+2,142,x-7,142,x-j-1,85)
  }
  b(ink,52,82,34,8);b(brass,52,83,34,5);b(light,53,83,32);b(brass,80,87,2,10);o(light,81,97,2,3)
  trim(6,19,42,96)
  o('#fbb13f14',28,56,35,35);o('#ffe46a20',28,55,24);o(brass,27,72,5,9);b(light,25,58,3,18)
  f(dark,13,61,20,38,34,38,41,61);f(cream,15,59,21,40,32,40,39,59)
  b(light,15,57,25,3);b(brass,14,60,26,2);o(brass,27,37,2)
  // Velvet padded benches with textile piping.
  b(ink,0,88,53,98);o(ink,48,103,13,15);b(ink,0,103,62,77)
  b(red,0,92,49,83);o(red,48,103,10,11);b(red,0,103,58,71)
  for(let i=0;i<9;i++){let x=4+6*i;b('#6a2436',x,101,2,66);b('#ba4840',x+2,99,1,68)}
  p('#ef865a',0,94,47,94,55,101,55,168);b(dark,0,162,132,32)
  b(ink,0,158,128,17);o(ink,127,166,8,8);b(red,0,160,128,11);o(red,127,165,6,5);b('#dc714c',0,160,129,2)
  for(let x of [19,90]){trim(x,175,38,25);b(brass,x+14,179,11,2)}
  g.restore()
 }
 for(let [y,col] of [oak,brass,ink,mahogany,honey,dark,ink].entries())b(col,0,y*3,w,3)
 b(brass,45,19,330,2);b(light,45,19,330)
 for(let x=50;x<373;x+=6)if(x<108||x>307)b(brass,x,16,2,8)
 // Leather valise and stitched handle.
 o('#451929',329,157,29,4);b(ink,319,120,21,12);b('#7d4534',322,123,15,10);b(red,322,124,15,7)
 trim(297,129,63,29);b(oak,299,132,58,23);b('#50282a',299,136,58,2)
 for(let x of [304,343]){b(dark,x,130,6,26);b(brass,x-1,136,8,6);b(light,x,136,6);b(ink,x+1,138,4,2)}
 b(cream,321,139,10,13);b(oak,323,142,6);b(honey,323,145,6)
 return d.c
}
function linen(){
 const {c,g,b,f,p,o,l}=paper(w,h)
 b(ink,184,162,57,32);b(mahogany,189,164,47,30);b(honey,198,167,5,27);b(dark,222,167,11,27)
 f(ink,159,127,264,127,285,155,285,173,138,173,138,155)
 f(cream,160,129,263,129,282,155,140,155)
 b('#e6c799',140,156,143,14)
 for(let x=144;x<279;x+=8){p('#f5dca5',x,156,x-2,169,x+1,169);b('#ffeab9',x,170,5,2)}
 for(let y of [151,153,165,167])b('#ad604d',143,y,137)
 o('#cd9762',235,138,13,3)
 for(let i of [-1,1]){
  l(green,235,130,235+i*6,110);l('#458063',235,126,235+i*8,118,2)
  o(red,235+i*6,110,4);o('#f27157',235+i*6,108,3);b(light,234+i*6,109,2,2)
 }
 o(green,235,131,7,8);b(green,231,119,8,10);o('#488575',233,131,4,6);b('#96c49a',233,126,2,5);b(brass,230,119,10,2)
 g.drawImage(food("tea"),175,120,24,18)
 b('#ab7444',194,134,21,14);b('#fbdb98',195,135,19,12);b(red,197,138,14);b('#997344',197,141,7);b('#997344',197,144,11);b(green,208,141,4,4)
 return c
}
const trolley=['Apple tart','Hot chocolate','Mille-feuille','Brown bread & butter','Tea with cream','Milk chocolate']
const sights=[
 ['树一棵一棵往后跑。','One tree after another slips away.'],
 ['那边的钟，比我的表慢了两分。','That clock is two minutes slow.'],
 ['要是开窗，帽子怕是保不住了。','If I open this, there goes my cap.'],
 ['Qué bonito. 这一段我记得。','Qué bonito. I remember this stretch.']]
export function train(api,returning=false){
 const {state,show,btn,add,adjust,clock,arrive}=api,s=state()
 const wh=L('威廉港','Wilhelmshaven'),pt=L('波茨坦','Potsdam'),to=returning?wh:pt
 show((returning?pt:wh)+'  →  '+to,'map','',true)
 const windowFrame=carriage(),table=linen(),k=outfitFor(s),sprites={}
 let landscape=route(s),look=0,stamp=0,eating=null,scene=0,departed=false
 const unit=add('<div class="noTranslate railUnit"><div style="display:flex;justify-content:space-between;gap:6px;align-items:center;color:#d0b588;font:15px Georgia,serif"><span>Reiseproviant</span><span></span></div><div class="panorama" style="margin-top:8px;position:relative"></div><div role="status" style="padding:7px 0 4px;color:#edd3a3;font:15px/1.45 Georgia,serif"></div><div class="grid"></div><div class="trainCart"></div></div>')
 const [strip,mount,note,bar,list]=unit.children
 const {c,g}=paper(w,h)
 c.style.cssText='display:block;width:100%;height:auto;image-rendering:pixelated'
 mount.append(c)
 function thought(t){note.classList.add('asideThought');note.removeAttribute('style');note.textContent=t}
 function update(){strip.lastElementChild.textContent=clock()+'　·　'+(s.cash/100).toFixed(2)+' M'}
 const begin=performance.now()
 function frame(t){
  if(!c.isConnected||departed||!unit.closest('dialog[open]'))return
  requestAnimationFrame(frame)
  if(t-stamp<40)return
  stamp=t
  const u=t-begin
  landscape(g,(returning?-1:1)*(u+950))
  g.drawImage(windowFrame,0,0)
  const q=expression(s)||{}
  const age=t-(eating?.start??-5000)
  const bite=age<2070,level=bite?[0,.25,.75,1,1,1,1,.8,.5,.25,0,0][Math.floor(age/180)]:0
  const blink=u%4070<132||level===1
  const pose='sit:'+(bite?eating.kind:'')+':'+level,key=pose+blink+(q.name||'')
  const hero=sprites[key]??=actor('hero','side',0,blink,q.name||'Calm',pose,k,0,q.values)
  g.save();g.translate(135,81);g.scale(-1,1);g.drawImage(hero,0,0);g.restore()
  g.drawImage(table,0,0)
  if(eating&&age<650)g.drawImage(eating.img,148,124,30,22)
 }
 function hot(label,x,y,width,height,fn){
  const el=document.createElement('button')
  el.type='button';el.setAttribute('aria-label',label);el.title=label
  el.style.cssText='position:absolute;padding:0;cursor:pointer;background:transparent;border:0;border-radius:5px;left:'+x/w*100+'%;top:'+y/h*100+'%;width:'+width/w*100+'%;height:'+height/h*100+'%'
  el.onfocus=el.onpointerenter=()=>el.style.boxShadow='inset 0 0 0 2px #ffda8a'
  el.onblur=el.onpointerleave=()=>el.style.boxShadow='none'
  el.onclick=fn;mount.append(el)
 }
 function choose(tab){
  scene=scene===tab?0:tab
  for(let i=0;i<2;i++)bar.children[i].setAttribute('aria-expanded',String(scene===i+1))
  render()
 }
 function render(){
  list.replaceChildren();update()
  if(!scene)return
  let items=scene===1?trolley:Object.keys(s.bag).filter(item=>s.bag[item]>0&&Object.hasOwn(provisions,item))
  if(!items.length){list.textContent=L('包里没带吃的。','Nothing to eat in the satchel.');return}
  for(const item of items){
   const [id,kind,price,[m,e,t]]=provisions[item],buy=scene===1
   const row=document.createElement('div');list.append(row)
   row.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap;border-bottom:1px solid #ab957344;padding:5px 0'
   const pic=food(id);pic.style.cssText='width:41px;image-rendering:pixelated'
   row.append(pic)
   const title=document.createElement('span');title.style.cssText='flex:1 1 6em;font-size:15px'
   title.textContent=localize(item)+(buy?' · '+(price/100).toFixed(2)+' M':' × '+s.bag[item]);row.append(title)
   function act(pack){
    if(!row.isConnected||departed||buy&&s.cash<price||!buy&&!(s.bag[item]>0))return
    if(!buy&&--s.bag[item]===0)delete s.bag[item]
    if(pack){
     s.bag[item]=(s.bag[item]||0)+1
     thought(L('收好。留着路上吃。','There. Something for later.'))
    }else{
     if(kind==='pearl')pearlBite(s)
     if(s.hand===kind&&!s.bag[item])s.hand=''
     eating={start:performance.now(),img:pic,kind}
     thought(kind==='pearl'?L('……这块我可不分。','…This slice is mine.'):kind==='cup'?L('慢点喝，别洒在袖子上。','Steady. Mind the cuff.'):L('还好带了餐巾。','Good thing I brought a napkin.'))
    }
    adjust(pack?0:m,pack?0:e,buy?-price:0,pack?1:t,buy?'Reiseproviant':'')
    landscape=route(s);render()
   }
   for(const pack of buy?[false,true]:[false]){
    const label=pack?L('打包','Pack'):kind==='cup'?L('喝','Drink'):L('吃','Eat')
    btn(label,()=>act(pack),'',buy&&s.cash<price,row).style.cssText='width:auto;margin:0;padding:8px 10px;min-height:36px;font-size:14px'
   }
  }
 }
 const cart=L('车上点心','Refreshments'),bag=L('随身包','Satchel')
 btn(cart,()=>choose(1),'',false,bar);btn(bag,()=>choose(2),'',false,bar)
 hot(cart,138,130,146,40,()=>choose(1));hot(bag,296,120,65,40,()=>choose(2))
 hot(L('望向窗外','Watch the countryside'),106,31,205,84,()=>thought(L(...sights[look++%sights.length])))
 const leave=btn(L('在'+to+'下车','Step off at '+to),()=>{if(departed)return;departed=true;arrive()},'→')
 leave.classList.add('noTranslate')
 thought(returning?L('到港以前，再看一会儿。','One last look before the harbour.'):L('靠窗。正好。','A window seat. Good.'))
 update();requestAnimationFrame(frame)
}
