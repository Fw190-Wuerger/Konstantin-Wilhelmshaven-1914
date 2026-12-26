import {dog} from './hound.js'
import {cast,localDetails} from './locals.js'
import {captainSprite,officerSprite} from './officers.js'
// Pixel drawings for the promenade
export function paper(w,h=w) {
 const c=document.createElement('canvas'); c.width=w;c.height=h
 const g=c.getContext('2d');g.imageSmoothingEnabled=false
 const b=(color,x,y,w=1,h=1)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 const l=(col,x,y,X,Y,s=1)=>{let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++) b(col,x+(X-x)*i/n,y+(Y-y)*i/n,s,s)}
 const o=(col,x,y,rx,ry=rx)=>{for(let j=-ry;j<=ry;j++){let a=Math.round(rx*Math.sqrt(1-j*j/(ry*ry)));b(col,x-a,y+j,2*a+1,1)}}
 const p=(col,...points)=>{for(let i=2;i<points.length;i+=2)l(col,...points.slice(i-2,i+2))}
 // Integer scan lines keep a hard edge at every zoom.
 function f(col,...a){
  // Rasterise in local coordinates. A raised sleeve can extend above its translated origin.
  let y0=Infinity,y1=-Infinity
  for(let j=1;j<a.length;j+=2){y0=Math.min(y0,a[j]);y1=Math.max(y1,a[j])}
  for(let y=Math.ceil(y0);y<y1;y++){
   let xs=[]
   for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
    if((a[i+1]>y)!=(a[j+1]>y))xs.push(Math.round(a[i]+(y-a[i+1])*(a[j]-a[i])/(a[j+1]-a[i+1])))
   }
   xs.sort((i,j)=>i-j)
   for(let k=0;k<xs.length;k+=2)b(col,xs[k],y,xs[k+1]-xs[k]+1)
  }
 }
 return {c,g,b,l,o,p,f}
}
const ink='#12131e',dark='#282b41',shade='#495270',white='#fffdf0',silver='#b7bfd1',gold='#ffc458',shine='#ffec9c',skin='#ffe0b9',blush='#efaa82',red='#c74d37',brown='#784539'
// Small, flat pixel pictograms with just enough detail to read at HUD size.
export function icon(id){
 const {c,b,l,o,p,f}=paper(24)
 const paperTone='#ddd9ca',gray='#909e9f',dark='#29343a',red='#c08a7b',gold='#c9b384'
 const line=(...xy)=>p(paperTone,...xy)
 const rect=(x,y,w,h)=>{b(paperTone,x,y,w,h);b(dark,x+2,y+2,w-4,h-4)}
 switch(id){
 case 'bowTie':{
  for(let i=0;i<9;i++)for(const x of [2+i,21-i]){
   const y=5+Math.floor((i+1)/2), stripe=2-Math.floor(i/4)
   b('#c9bda4',x,y,1,24-2*y)
   b('#101115',x,y+1,1,22-2*y)
   b('#fffdf2',x,12-stripe,1,2*stripe)
  }
  b('#090b10',10,8,4,8);b('#faf8ee',10,11,4,2)
  b('#595758',11,9,2,1)
  break
 }
 case 'heart':
  f('#ee514b',12,21,3,12,3,6,6,3,10,3,12,6,14,3,18,3,21,6,21,12);b('#ffa390',6,5,4,2);b('#fcddba',6,6,2,2);b('#bd3638',10,17,5,2)
  break
 case 'bolt':
  f('#ffce49',13,2,5,14,11,14,8,22,20,9,13,9,16,2)
  break
 case 'sun':
  o('#ef9a40',12,13,7);o('#ffcf48',12,12,7);o('#fff084',11,10,4)
  for(const [x,y,xx,yy] of [[12,1,12,4],[12,20,12,23],[1,12,4,12],[20,12,23,12],[4,4,6,6],[18,18,20,20],[4,20,6,18],[18,6,20,4]])l('#ffd168',x,y,xx,yy,2)
  break
 case 'moon':
  for(let y=2;y<=22;y++)for(let x=2;x<=22;x++)if((x-11)**2+(y-12)**2<=81&&(x-15)**2+(y-8)**2>56)b(paperTone,x,y);break
 case 'coin':
  o('#a4632b',12,13,10);o('#ffdf79',12,12,10);o('#be782d',12,12,7);o('#f8b137',12,13,6)
  p('#92521c',8,16,8,7,12,12,16,7,16,16);break
 case 'map':
  f(paperTone,3,5,9,3,15,6,21,4,21,19,15,21,9,18,3,20)
  p(gray,9,4,9,18);p(gray,15,7,15,20)
  p(dark,5,14,9,11,14,14,19,9);b(red,17,8,3,3);break
 case 'book':
  b(paperTone,4,3,16,18);b(dark,6,5,2,14);b(gray,9,18,10,2)
  b(dark,10,7,7,2);b(dark,10,11,5,1);break
 case 'bag':
  rect(8,2,8,6);b(gray,3,7,18,14);b(paperTone,3,7,18,8)
  b(dark,3,14,18,1);b(dark,10,13,4,5);b(gold,11,14,2,2);break
 case 'camera':
  b(gray,3,7,18,13);b(paperTone,3,9,18,4);b(paperTone,8,4,8,4)
  o(dark,12,14,5);o(gray,12,14,3);o(dark,12,14,2);b(paperTone,5,10,3,2);break
 case 'piano':
  b(gray,2,4,20,16)
  for(let x=3;x<21;x+=3)b(paperTone,x,7,2,12)
  for(let x of [4,7,13,16,19])b(dark,x,7,2,7)
  break
 case 'gear':
  for(let i=0;i<8;i++){const a=i*Math.PI/4;l(paperTone,12+Math.cos(a)*5,12+Math.sin(a)*5,12+Math.cos(a)*9,12+Math.sin(a)*9,3)}
  o(paperTone,12,12,7);o(dark,12,12,4);break
 case 'anchor':
  o(paperTone,12,5,3);o(dark,12,5,1);b(paperTone,11,8,3,12);b(paperTone,7,10,10,2)
  line(3,14,5,18,9,21,12,22,15,21,19,18,21,14)
  line(3,15,3,13,6,14);line(18,14,21,13,21,15);break
 case 'quest':
  b(gold,10,3,4,12);b(gold,10,18,4,4);break
 case 'talk':
  f(paperTone,3,4,21,4,21,17,11,17,6,21,6,17,3,17)
  for(let x of [6,11,16])b(dark,x,10,2,2);break
 default:
  f(paperTone,12,2,15,9,22,9,17,14,19,21,12,17,5,21,7,14,2,9,9,9)
 }
 return c
}
const crewDress={
 // Hair, temple highlight, complexion, features, collar and working coat.
 rounds:['#4e4337','#958570','#ffd6ac','specs','officer','#272a38'],
 engineer:['#685d56','#bcae96','#ecb282','beard','officer','#232632'],
 boatswain:['#82462a','#b77746','#e9a474','handlebar','petty','#30323d'],
 signalman:['#b77a44','#e4ae6d','#ffd2a2','brows','petty','#2f3340'],
 deckhand:['#7e4527','#cc7745','#ffcd95','freckles','sailor','#e7e1d3'],
 lookout:['#35282a','#624435','#f2ba95','angular','sailor','#282d39']
}
function dutyFace({b,p,l,f},fit,side,back,blink){
 const [h,hi,skin,look]=fit,shadow='#af674b',edge='#633a32',wide=['beard','handlebar'].includes(look)
 const x=side?10:16,r=wide?10:9
 b(ink,6,11,22,10);b(h,7,12,20,8);b(hi,8,14,17)
 if(back){
  b(h,8,16,18,6);b(ink,10,22,14)
  for(let j=9;j<24;j+=3)b(hi,j,16,1,j%4+1)
  return
 }
 const left=side?6:x-r,right=side?18:x+r
 f(edge,left,12,right,12,right,21,x+5,26,x-4,26,left,21)
 f(shadow,left+1,12,right-1,12,right-1,21,x+4,25,x-3,25,left+1,21)
 f(skin,left+1,13,right-2,13,right-2,21,x+4,24,x-3,24,left+1,21)
 b(shadow,right-1,17,3,5);b(skin,right-1,18,2,3)
 b(h,right-3,13,5,4);b(h,right-2,17,1,3)
 if(side){
  f(h,17,13,27,13,27,23,23,22,20,20,20,17,18,16)
  b(hi,22,15,4);b(hi,24,16,2);b(h,18,22,6,1)
 }else{b(h,left,12,3,6);b(hi,left+1,13,1,3)}
 for(let j of side?[10]:[12,20]){
  const yo=look==='angular'?1:0
  b(h,j-2,16+yo,4,look==='brows'?2:1)
  b('#543733',j-1,18+yo,3)
  if(!blink)b(ink,j-1,18+yo,2,2)
  if(look==='specs'){p('#514234',j-3,17,j+2,17,j+2,20,j+1,21,j-2,21,j-3,20,j-3,17);b('#fff2ce',j,18)}
  if(look==='freckles'){b(shadow,j-2,21);b(shadow,j,20);b(shadow,j+2,21)}
 }
 if(look==='specs')b('#514234',side?13:14,18,side?5:3)
 p(shadow,x-1,19,x-2,21,x,21)
 if(side){b(edge,5,21,3);b(skin,5,20,3)}
 b(edge,x-2,23,5)
 if(look==='beard'){
  f(h,left,18,left+3,21,x+1,23,right-3,21,right-2,18,right-1,22,x+4,27,x-2,27,left,23)
  p(hi,left+2,22,x-2,25,x+1,25);b(shadow,x-1,23,4)
 }else if(look==='handlebar'){
  for(let d of [-1,1])p(h,x,21,x+d*4,22,x+d*5,23,x+d*6,22)
  b(h,x-4,22,9);b(hi,x-3,22,2)
 }else if(look==='freckles')b(edge,x+3,22)
}
export function actor(kind='hero',dir='front',step=0,blink=false,exp='Calm',pose='still',outfit,mouth=0,values){
 if(kind==='hagedorn')return officerSprite(paper,false,dir,step,blink,exp,pose,{...outfit,firstMate:true})
 if(kind==='captain')return captainSprite(paper,blink,dir,step,outfit,pose)
 if(kind=='hero'||kind=='officer')return officerSprite(paper,kind=='hero',dir,step,blink,exp,pose,outfit,mouth,values)
 const id=kind,crew=crewDress[id],style=cast[id],pen=paper(34,46),{c,g,b,l,o,p}=pen
 if(style)kind=style.type
 let navy=kind=='sailor'||crew?.[4]==='sailor',woman=kind=='lady',worker=kind=='worker',back=dir=='back',side=dir=='side',cap=!woman&&!worker,
 hair=woman?'#944027':worker?'#664037':'#965837',hl='#c67d4c',hs='#593139',hm='#763b28',coat=navy?'#fff6d6':woman?'#a34936':worker?'#4d756c':'#293854',cs=navy?'#a7b6c5':woman?'#702b34':worker?'#294052':'#191f34',cl=navy?white:woman?'#ef9254':worker?'#98aaa1':'#53617a'
 if(style){
  hair=style.hair;hm=hair;hl=style.hl;hs=ink
  coat=style.coat[0];cl=style.coat[1]
  if(!navy)cs=dark
 }
 if(crew){
  coat=crew[5];cl=coat==='#e7e1d3'?white:'#494e5c';cs=coat==='#e7e1d3'?'#bdb8b3':'#1c1f2c'
 }
 if(kind=='dog')return dog(paper(64,42),pose,step,blink)
 if(step>1)step=(step-1)%8<4?1:-1
 // Tunic, moving feet and cuffs
 for(let j of [-1,1]){
  let h=(step==j?2:0),x=17+j*(side?2+Math.abs(step)*2:3)-3
  b(ink,x,35-h,6,9);b('#2f364f',x+1,36-h,4,5);b(ink,x+(side?-2:j==-1?-1:0),42-h,7,3);b('#54556a',x,42-h,3)
 }
 b(ink,10,23,14,15);b(coat,11,24,12,13);b(cs,19,26,4,10)
 if(woman){b(ink,8,33,18,9);b(coat,9,33,16,8);b(cs,18,34,6,7);b('#eee0c0',12,26,9,13)}
 for(let j of [-1,1]){
  let reach=side?j===1&&pose.startsWith('hold'):pose===(j<0?'holdLeft':'holdRight');let x=(side?15+j*step*3:j==-1?7:22)+(reach?(pose==='holdLeft'?-1:1)*(side?8:2):0),y=26+j*step-(reach?1:0)
  if((side||pose==='salute')&&j==-1)continue
  b(ink,x,y,5,11);b(coat,x+1,y,3,8);b(cl,x+1,y+1,2,4);b(skin,x+1,y+8,3,2);b(cap?gold:white,x+1,y+6,3);b(cs,x+1,y+7,3)
  if(cap&&!navy)b(silver,x,y,5,1)
 }
 if(!side){
  if(!back){
   b(white,15,25,4,3);b(ink,16,26,2,4)
   for(let y of [28,30,32,34,36])for(let x of [13,19])b(navy?dark:gold,x,y,2,1)
   if(navy){l('#264579',11,26,16,31,2);l('#264579',21,26,16,31,2)}
  } else {b(cs,17,27,1,10);b(cl,14,36,6);if(navy)b('#264579',12,26,10,5)}
 }
 if(['porter','retiree','clerk'].includes(id)){
  dutyFace(pen,[hair,hl,id==='porter'?'#dba57e':'#f7c9a3',({porter:'handlebar',clerk:'specs',retiree:'beard'})[id]],side,back,blink)
  if(!side&&!back){
   b(coat,12,25,10,12);pen.f(white,14,25,20,25,17,30)
   p(cl,12,26,16,31,21,26);b(ink,16,26,2,3)
   for(let y=31;y<37;y+=2)b(cs,16,y,2)
   if(id==='retiree'){b('#9e5445',12,25,10,2);b('#773f34',18,26,3,8)}
  }
 }else if(!crew&&navy)dutyFace(pen,[hair,hl,'#e6ab83',id==='boat'?'handlebar':'angular'],side,back,blink)
 else if(crew)dutyFace(pen,crew,side,back,blink)
 else{
 // Hair silhouette
 o(ink,17,16,11,10);b(ink,6,12,23,10);b(ink,8,19,19,5)
 o(hs,17,16,10,9);o(hair,16,15,10,8)
 for(let i=0;i<5;i++){let x=7+i*4,y=20+(i%2);o(ink,x+1,y,3,3);o(hm,x+1,y,2,3);b(hair,x,y-2,3,3)}
 if(!back){
  let x=side?6:8;b('#733f37',x+2,16,14,9);b(blush,x,14,17,9);b(skin,x+1,16,15,7);b(skin,x+3,22,11,2);b('#ffcf9d',x+4,24,9)
  for(let j of side?[8]:[10,19]){
   b('#87512c',j,16,4);b("#3d252c",j-1,18,5,1);if(!blink){b('#523630',j+1,19,3,3);b(style?.eye||'#56818c',j+1,20,2,2);b(shine,j+1,21);b(white,j+1,19)}
   b('#f4a687',j,22,3)
  }
  b('#b7715e',side?9:16,23,2);b(blush,24,18,3,3)
  for(let [x,y,w,h] of [[6,12,3,9],[8,12,3,5],[10,12,3,3],[13,12,3,4],[16,12,3,3],[20,12,3,4],[23,12,3,8],[25,14,2,8]]){
   if(side&&x<9)continue;b(hs,x,y,w,h+1);b(hair,x,y,w,h);b(hl,x,y+1,1,h-1)
  }
  l(hair,16,13,14,17);l(hm,17,14,15,17);l(hl,9,14,8,18)
 }
 if(back||side){
  for(let i=0;i<(side?3:7);i++){let x=side?16+3*i:7+3*i
   b(hm,x,12,3,9+i%3);b(hair,x,12,3,7+i%3);b(hl,x,15+i%2,2,2);b(hair,x-1,18+i%3,2,3)}

 }
 }
 if(cap){
  let x=side?-3:0
  b(ink,5,6,24,7);b(ink,3,4,28,5);b(ink,5,2,24,4);b(ink,9,1,16,3)
  const winter=outfit?.cap==='blue';b(winter?'#29364b':silver,4,5,26,4);b(winter?'#3b465b':white,5,4,23,4);b(winter?'#3b465b':white,6,3,21,3);b(winter?'#48546a':white,10,2,14,3);b(winter?'#30394d':'#dfdfea',24,4,5,3);b(winter?'#46516a':'#f4eed8',7,7,13);b(dark,6,9,22,3)
  if(!back&&!navy){
   b(ink,7+x,12,17,2);b(ink,9+x,14,13);b('#444258',8+x,12,12);b(ink,7+x,11,17);b(gold,14+2*x,8,5,3);b(ink,15+2*x,8,3,3);b(red,16+2*x,9);b(shine,16+2*x,7)
  }else if(!back)b('#ddb55f',10,10,14)
 }else if(id==='retiree'){o(ink,16,11,15,3);b(style.hat,7,3,19,9);b(ink,7,9,19,2)}
 else if(id==='clerk'){o(ink,16,10,13,3);o('#49332d',16,8,9,6);b('#301f26',7,9,18,2)}
 else if(id==='visitor'||id==='traveller'){o(ink,16,10,15,4);o(style.hat,16,8,13,5);b(coat,5,9,24,2);o(white,23,7,3);o(gold,23,7,1)}
 else if(worker){o(ink,16,10,12,5);o('#534751',16,9,11,4);b('#756169',8,7,12);b(ink,6,12,17,2)}
 else {o('#92422b',17,10,11,5);b('#fff0d0',6,10,22,2);o('#eee4cb',18,7,8,4);b(white,13,4,8,2)}
 if(style&&!back&&!navy)localDetails(pen,id,style,side)
 if(!cap)return c
 const high=paper(68,92),q=high.b,dot=high.o
 high.g.drawImage(c,0,0,68,92)
 if(!back){
  let X=side?19:33
  dot(ink,X,11,4);dot(white,X,11,2);q('#c63832',X-1,10,3,3)
 }
 if(!crew){
  q('#f6ecd7',24,64,18,10);q('#233654',31,61,5,9)
 }else if(!side&&!back){
  if(navy){
   high.p('#282c39',23,51,33,62,45,51);high.p('#f4e2bf',24,51,33,59,44,51)
   q('#191b25',32,60,3,8)
  }else{
   for(const x of [26,38])for(const y of [57,61,65,69])q('#e1ae64',x,y,3,2)
   high.p('#555966',24,52,34,62,44,52)
  }
 }
 if(['rounds','engineer','boatswain','signalman'].includes(id)){
  const metal=id==='engineer'?'#c2b5a5':'#eca849'
  if(!back){q(metal,side?13:27,14,12,2);q(metal,side?16:30,5,6,3)}
  for(const x of side?[32]:pose==='salute'?[46]:[16,46]){
   q(metal,x,64,6,2)
   if(crew[4]==='officer')q(metal,x,61,6,1)
   if(id==='signalman'){q('#bc4e3c',x,55,3,6);q(white,x+3,55,3,6)}
  }
 }
 if(pose==='salute'){
  const y=navy?24:29,hand=crew?.[2]||'#e6ab83',metal=id==='engineer'?'#c2b5a5':gold
  high.f(ink,22,52,19,62,3,56,0,52,1,46,9,y+6,17,y+9,11,48)
  high.f(coat,21,53,18,60,4,55,1,51,2,47,10,y+7,15,y+9,9,49)
  high.p(cl,10,y+8,4,48,5,52,17,57);high.l(cs,9,y+10,14,y+12,2)
  if(!navy){high.l(metal,8,y+12,13,y+14,2);if(crew?.[4]==='officer')high.l(metal,7,y+15,12,y+17)}
  if(id==='signalman'){q(red,10,53,4,4);q(white,14,53,3,4)}
  high.f(ink,8,y+6,15,y-1,23,y-2,22,y+1,16,y+6,15,y+9)
  high.f(hand,10,y+5,16,y,22,y-1,16,y+4,14,y+7)
 }
 return high.c
}
