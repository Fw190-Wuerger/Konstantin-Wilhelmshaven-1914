import {paper,icon} from './art.js'
import {food} from './parlour.js'
const ink='#211f2c',navy='#33485a',sky='#80b7c6',light='#c9e6e0',gold='#db9c4d',sun='#ffe39b',ivory='#fff0cd',red='#a44542',pink='#ed8581',wood='#945538',green='#487959',leaf='#94b85c'
function tile(){
 const a=paper(36,30)
 a.c.className='inventoryArt'
 return a
}
export const birthdayItems=['Engraved lens cap','Propelling pencil','Nocturne record','Birthday photograph album','Hand-knitted gloves']
export const flowers=['矢车菊|Cornflower','雏菊|Daisy','鸢尾|Iris','石竹|Pink']
export function sprout(i){
 const {c,b,l,o,p,f}=tile(),col=['#658fef','#fffbea','#ad8bdd','#ee7984','#ba334c','#ffafbd','#fff3d7','#ffac6a'][i]
 for(const [x,y] of [[11,12],[25,11],[17,6]]){
  l(green,18,23,x,y,2)
  f(leaf,x,y+7,x-6,y+3,x-4,y+7,x+1,y+9,x+5,y+5,x+5,y+3)
  for(let j=0;j<6;j++){
   let u=x+Math.round(3*Math.cos(j*Math.PI/3)),v=y+Math.round(3*Math.sin(j*Math.PI/3))
   o(ink,u,v+1,2);o(col,u,v,2,i===2?3:2)
  }
  o(i>3?red:gold,x,y,2);b(i>3?pink:sun,x-1,y-1,2)
 }
 f(ink,9,20,27,20,24,29,12,29);f(wood,10,21,26,21,23,28,13,28)
 b(gold,9,20,18,3);b(sun,10,20,12);b('#d98a56',13,23,4,4)
 return c
}
export function personal(n){
 const {c,b,l,o,p,f}=tile()
 switch(n){
 case 'Engraved lens cap':
  o(ink,18,16,13);o(gold,18,14,12);o(sun,17,13,11);o(navy,18,14,10);o(ink,18,14,8)
  p(gold,14,9,14,19);p(sun,20,9,15,14,21,19);b(gold,23,18,2,2)
  p(light,9,11,11,7,15,5);break
 case 'Propelling pencil':
  f(ink,2,28,7,18,27,1,34,6,13,24);f(gold,4,26,8,19,27,2,32,6,12,23)
  l(wood,11,21,29,5,2);l(sun,9,19,27,3);l(ivory,23,6,28,10,2)
  p(sun,29,9,30,11,21,18);p(ivory,4,26,9,19,12,22,5,26);b(ink,3,26,2,2);break
 case 'Nocturne record':
  b(wood,2,3,23,24);b(ivory,3,4,21,21);b(navy,5,6,15,17);o(sun,10,10,4);o(navy,12,9,3)
  o(ink,22,16,12);o(navy,22,16,10);o(ink,22,16,9);p(sky,17,8,14,11,17,14,19,11)
  o(red,22,16,5);o(gold,22,16,3);b(ink,22,16);l(sky,26,22,29,19);break
 case 'Birthday photograph album':
  b(ink,3,2,29,27);b(red,4,3,27,23);b(ivory,5,25,25,2);b(gold,8,3,2,22);b(sun,13,6,14,15)
  b(wood,14,7,12,13);o(ivory,20,12,3,4);o(ivory,20,18,5,2);b(navy,16,9,8,2)
  for(let y of [6,20])b(gold,3,y,4,2)
  f(pink,23,23,27,23,27,30,25,28,23,30);break
 case 'Hand-knitted gloves':
  for(let i of [0,1]){
   let x=2+i*17,y=4-i*2
   for(let j=0;j<4;j++){let h=[3,0,1,3][j];b(ink,x+j*3,y+h,4,11);b('#cfb497',x+j*3+1,y+h+1,2,10)}
   l(ink,x+(i?0:15),y+9,x+(i?4:10),y+15,4);l(ivory,x+(i?1:15),y+10,x+(i?4:10),y+15,2)
   b(ink,x,y+10,13,13);b('#cfb497',x+1,y+10,11,12);b(red,x+1,y+17,11,4)
   for(let j=0;j<3;j++)p(ivory,x+1+j*3,y+12,x+3+j*3,y+14,x+5+j*3,y+12)
   b(sun,x+2,y+18,9)
  }break
 case 'Illustrated harbour guide':
  b(ink,5,1,26,28);b(ivory,6,2,24,26);b(navy,6,2,23,24);b(gold,8,2,1,24)
  b(sun,12,5,14,2);b(sky,12,9,14,13);b(navy,12,18,14,3);f(ivory,14,17,19,11,19,17);f(sun,21,13,25,17,21,17);l(red,15,18,23,18);break
 case 'Sketchbook':
  b(ink,3,2,24,27);b(wood,4,3,22,25);b(ivory,6,4,18,22);b(gold,7,4,1,22)
  for(let y=5;y<25;y+=4)b(navy,3,y,5,2)
  p(navy,10,15,15,9,18,13,20,11,22,15);b(sky,10,17,10)
  l(ink,15,25,31,6,4);l(gold,16,26,32,7,2);l(red,30,7,32,9,2);break
 case 'Porcelain cup':return food('milk')
 default:return null
 }
 return c
}
export function destination(id,stock){
 switch(id){
 case 'cafe':case 'terrace':return food('milk')
 case 'hotel':case 'mess':return food('plate')
 case 'bakery':return food('cake')
 case 'fish':return food('herring')
 case 'grocer':return food('pears')
 case 'stamp':return stock('Postcard')
 case 'post':return stock('Postage stamp')
 case 'books':return stock('Illustrated harbour guide')
 case 'roon':return stock('Pocket camera')
 case 'souvenir':return stock('Ship in a bottle')
 case 'music':case 'concert':return stock('Sheet music')
 case 'arcade':{
  const {c,b,f,l,p}=tile()
  l(green,19,11,14,28,2);f(green,16,25,7,23,5,17,12,18);f(leaf,18,21,23,16,30,16,26,21)
  f('#692131',9,6,16,7,19,3,24,3,27,8,25,15,19,18,13,15)
  f('#b32a39',10,7,17,9,21,13,25,7,24,14,18,16,13,13)
  p('#f58272',12,7,19,10,22,8,20,6,17,6,19,4,24,5)
  return c
 }
 case 'paperShop':return stock('Propelling pencil')

 case 'chain':return icon('anchor')
 case 'chart':return icon('map')
 case 'repairParty':case 'engine':return icon('gear')
 case 'quarter':return stock('Brass compass charm')
 case 'weather':return icon('sun')
 }
 const {b,l,p,o,c,f}=tile()
 if(id==='rise'){
  b(wood,6,6,3,20);b(wood,7,16,16,3);b(wood,20,19,3,7);b(gold,7,16,15)
  b(gold,23,4,3,10);p(gold,19,8,24,3,29,8,29,9,24,5,19,9)
 }else if(['chair','atelierSeat'].includes(id)){
  for(const x of [6,21]){b(ink,x,3,3,24);b(wood,x+1,4,1,21)}
  b(wood,6,3,18,11);b(gold,7,3,16,2);b(green,9,6,12,7);b(leaf,10,7,9,1)
  b(ink,4,16,22,6);b(wood,5,17,20,4);b(sun,5,16,20,2)

 }else if(id==='boat'||id==='ladder'){
  b(sky,1,24,34,2);b(navy,5,27,16,1);b(wood,24,15,11,3);b(wood,26,18,3,7);b(wood,32,18,2,7)
  f(ink,1,17,22,17,18,23,6,23);b(red,6,21,12,2);b(gold,3,17,18,1)
  b(navy,6,12,12,5);b(red,8,7,3,6);b(ivory,6,12,12,2)
  for(let i=7;i<18;i+=4)b(light,i,15,2,1)
  const dir=id==='boat'?-1:1
  b(wood,15,6,16,3);b(sun,15,6,16,1)
  for(let i=0;i<5;i++)b(wood,22+dir*(7-i),7-i,2,1+2*i)
 }else if(/Seat$|^seat|^bench$|^rest$/.test(id)){
  for(let x of [6,27])b(ink,x,7,3,20)
  for(let y of [6,12,19]){b(wood,3,y,30,5);b(gold,3,y,30,2);b(sun,6,y,2);b(sun,28,y,2)}
 }else switch(id){
 case 'news':case 'adalbert':
  b(ink,3,4,30,24);b(ivory,4,3,26,23);b(navy,7,6,20,3);b(sky,7,11,10,7)
  for(let y=11;y<25;y+=3)b(wood,y<19?19:7,y,y<19?8:20)
  b(gold,30,7,2,18);break
 case 'station':case 'bahnhof':case 'tram':
  b(ink,5,7,26,18);b(id==='tram'?red:green,6,8,24,15);b(ink,3,5,30,3);b(gold,7,3,22,2)
  for(let x of [8,19]){b(light,x,9,9,7);b(sky,x,14,9,2);o(ink,x+4,25,3);o(sun,x+4,20,2)}
  if(id==='tram')p(ink,17,5,21,0,27,0);else b(ink,10,0,6,6);break
 case 'bridge':
  for(let x of [8,25]){b(ink,x,5,4,22);b(gold,x+1,4,2,20);b(red,x,3,6,3)}
  p(navy,1,15,8,7,15,13,21,13,27,7,34,15);b(ink,1,17,34,3);b(sky,2,24,32,2);break
 case 'boats':case 'stern':case 'bow':
  f(ink,1,16,34,16,28,24,7,24);b(red,6,21,24,2);b(ivory,8,10,20,6);b(navy,14,3,5,8);b(red,14,3,5,2)
  for(let x=10;x<28;x+=4)b(navy,x,12,2,2)
  b(sky,3,25,29,2);break
 case 'glass':case 'look':case 'aftScope':
  l(ink,6,18,25,5,7);l(gold,7,19,26,6,4);l(sun,9,18,26,6);l(navy,23,4,30,12,3)
  p(wood,11,28,18,16,25,28);b(ink,17,16,3,12);break
 case 'crane':
  b(navy,6,6,5,20);b(ink,3,25,13,3);b(wood,4,6,28,4);p(gold,7,6,12,1,30,6,8,6,8,21,20,10)
  p(ink,28,10,28,20,30,23,27,25,24,23);break
 case 'platz':
  o(navy,18,24,15,4);o(sky,18,23,14,3);b(ivory,15,12,6,12);o(wood,18,12,10,3);o(light,18,11,10,2)
  for(let d of [-1,1])p(sky,18,10,18+d*3,3,18+d*7,6,18+d*8,9);break
 case 'dog':
  o(wood,18,18,12,6);o(wood,17,9,8,7);o(ink,9,11,4,7);o(ink,25,11,4,7)
  for(let x of [12,20]){o(ink,x+1,9,1);b(wood,x,19,4,8)}
  o(gold,17,14,5,3);o(ink,17,13,2);break
 case 'berth':
  b(wood,3,7,4,19);b(wood,29,13,4,13);b(wood,4,18,28,5);b(ivory,7,14,22,4);b(red,15,12,14,6);break
 case 'pen':
  o(wood,18,16,13,9);o(pink,18,15,12,9);for(const x of [9,23]){f(red,x,11,x-3,3,x+5,7);o(ink,x+2,13,1)}o(red,18,18,6,4);b(ink,15,17,2,2);b(ink,20,17,2,2);break
 case 'fishing':
  l(wood,4,25,23,3,3);l(gold,8,19,23,3);o(ink,11,22,4);o(gold,11,22,2);p(ivory,23,3,28,7,28,23,26,25,23,24,23,21);b(red,26,12,5,4);break
 case 'wheelhouse':
  for(let j=0;j<4;j++){let x=Math.round(13*Math.cos(j*.7854)),y=Math.round(13*Math.sin(j*.7854));l(gold,18-x,15-y,18+x,15+y,2)}
  for(let j=0;j<60;j++)b(wood,17+Math.round(9*Math.cos(j*.105)),14+Math.round(9*Math.sin(j*.105)),3,3)
  o(sun,18,15,3);break
 case 'gallery':
  b(wood,2,4,32,22);b(gold,3,5,30,20);b(sky,5,7,26,16);b(navy,5,17,26,6);f(ivory,11,16,18,8,18,16);f(red,9,17,24,17,21,20,12,20);break
 case 'bell':
  b(wood,15,4,6,23);o(gold,18,14,9,10);b(gold,6,19,24,4);b(sun,12,9,3,10);break
 case 'signalBridge':case 'locker':
  for(let x of [5,19]){b(ink,x,3,2,24);b(x===5?red:navy,x+2,4,12,12);l(ivory,x+2,4,x+13,15,2)}break
 case 'telegraph':
  b(wood,3,19,30,7);b(gold,8,12,4,9);b(gold,22,13,5,7);b(ink,6,12,23,3);b(ink,21,8,10,4);p(navy,3,5,10,5,10,1,17,1,17,6,24,6);break
 default:return null
 }
 return c
}
// Place the printed tabs near their real coordinates. The chart and its hit test share a layout.
export function charts(g,points,X,Z,s,stock,link,go){
 const ch=g.canvas,H=ch.height,W=ch.width,placed=[],here={x:X(s.x),y:Z(s.z)}
 for(const [index,q] of points.entries()){
  const u=X(q.x),v=Z(q.z)
  let best=Infinity,target
  for(let y=16;y<=H-16;y+=4)for(let x=24;x<=W-24;x+=4){
   const cost=(x-u)**2+(y-v)**2
   if(cost>=best||Math.abs(here.x-x)<32&&Math.abs(here.y-y)<23)continue
   if(placed.some(r=>Math.abs(r.x-x)<48&&Math.abs(r.y-y)<32))continue
   target={q,x,y,u,v,index};best=cost
  }
  if(!target)continue
  placed.push(target)
 }
 g.save();g.lineWidth=1.5;g.strokeStyle='#402e29';g.imageSmoothingEnabled=false
 for(const {u,v,x,y} of placed){
  g.beginPath();g.moveTo(u,v);g.lineTo(x,y);g.stroke();g.fillStyle='#3f3027';g.fillRect(u-2,v-2,4,4)
 }
 g.font='bold 14px monospace';g.textAlign='center'
 for(const {x,y,q,index} of placed){
  const pic=destination(q.id,stock)||icon(q.tag)
  g.fillStyle='#e5d3ad';g.fillRect(x-23,y-14,46,28)
  g.fillStyle=s.visits.includes(q.id)?'#375c50':'#233643';g.fillRect(x-22,y-13,44,26)
  g.fillStyle=ivory;if(!(q.deck&&q.id==='ladder'))g.fillText(index+1,x+11,y+5)
  const scale=Math.min(23/pic.width,22/pic.height),w=Math.round(pic.width*scale),h=Math.round(pic.height*scale)
  g.drawImage(pic,x-(q.deck&&q.id==='ladder'?0:10)-Math.floor(w/2),y-Math.floor(h/2),w,h)
  pic.className='inventoryArt';link(q,index+1).prepend(pic)
 }
 g.beginPath();g.arc(here.x,here.y,7,0,Math.PI*2);g.fillStyle='#ae3836';g.fill();g.strokeStyle=ivory;g.stroke()
 g.restore()
 ch.onclick=e=>{
  const x=e.offsetX*W/ch.clientWidth,y=e.offsetY*H/ch.clientHeight
  const hit=placed.find(a=>Math.abs(x-a.x)<=24&&Math.abs(y-a.y)<=16)||
    placed.filter(a=>Math.hypot(a.u-x,a.v-y)<16).sort((a,b)=>Math.hypot(a.u-x,a.v-y)-Math.hypot(b.u-x,b.v-y))[0]
  if(hit)go(hit.q)
 }
 return placed
}

export function catchArt(i){
 const {c,b,l,o,f}=tile(),h=[5,6,7,10][i],skin=[green,navy,wood,'#935348'][i]
 f(skin,23,15,34,8,32,15,34,22)
 f(skin,10,13-h,17,5-h/3,22,14-h)
 o(ink,15,15,13,h+1);o(skin,15,15,12,h)
 if(i!==3)f(light,4,16,16,16,26,14,20,14+h,11,14+h)
 for(let x=10;x<24;x+=3){if(i===1)l(sky,x,11,x+2,14);else if(i>1)o(i===3?'#ea8a42':gold,x,12+x%5,1);else b(leaf,x,14,3)}
 o(ivory,7,14,2);o(ink,7,14,1);if(i===3)o(gold,8,19,2)
 return c
}
