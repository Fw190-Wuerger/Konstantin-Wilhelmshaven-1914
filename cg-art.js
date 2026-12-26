import {scene21} from './cg21.js'
import {paper} from './art.js'
import {portrait} from './face.js'

export const width=192,height=112
const ink='#162334',night='#253c55',gold='#d8a361',ivory='#f2deb2'

function harbour(pen,daylight=false){
 const {b,f,p,l,o}=pen
 for(let y=0;y<73;y++)b(daylight?(y<18?'#8bb6c9':y<38?'#a5c6cf':y<56?'#c1d1ce':'#dacdb4'):(y<18?'#263851':y<38?'#365475':y<56?'#4e6885':'#68798a'),0,y,width)
 if(daylight){o('#f5e9b9',150,20,7);b('#dce7de',94,24,26,3);b('#dce7de',104,21,18,3)}else{o('#dfc599',150,20,7);o('#385372',153,18,6)}
 for(let i=0;i<13;i++){
  let x=i*15,y=58+(i*11%9)
  b(night,x,y,16,21);f(ink,x-2,y,x+6,y-6,x+16,y)
  b(gold,x+4,y+4,2,2)
 }
 b(daylight?'#547d91':'#2b4e67',0,73,width,20)
 for(let i=0;i<39;i++){
  let x=i*73%192,y=74+(i*13%19)
  b(i%4===0?'#a58875':'#436985',x,y,2+(i*5%16))
 }
 f(ink,105,72,115,67,162,67,175,63,170,73,114,75)
 b('#26364a',117,64,43,4);b(ink,135,58,8,8);b(ink,139,41,1,20);p(ink,139,44,128,62)
 for(let i=0;i<7;i++)b(gold,120+i*6,70,2)
 f('#37414b',0,92,53,85,94,88,124,100,192,104,192,112,0,112)
 p('#746150',0,87,192,103);p('#927550',0,86,192,102)
 for(let x of [21,58,161,182]){b(ink,x,87+(x>>4),2,19);b('#927550',x-1,87+(x>>4),4,2)}
 b(ink,25,36,3,57);b('#9a7049',26,43,1,46)
 f(ink,21,33,24,30,30,30,34,34,30,38,25,42,23,40)
 b(gold,24,34,7,5);b(ivory,25,34,5,3);b(ink,26,31,2,1)
}

function cafe({b,f,p,l}){
 b('#847451',0,0,width,77)
 for(let x=0;x<192;x+=12)b('#95815b',x,0,1,69)
 for(let x of [11,107]){
  b(ink,x,8,73,65);b('#ae8657',x+3,10,67,59);b('#789da4',x+6,12,61,51)
  b('#abc4bf',x+6,12,61,22)
  for(let n=0;n<10;n++){
   let y=38+(n*7%9)
   b('#647777',x+6+n*6,y,6,8);b('#bb9b6c',x+8+n*6,y+2,2,2)
  }
  b('#afc8b6',x+6,48,61,15);p('#759c9a',x+9,61,x+30,61,x+41,57,x+65,57)
  b('#a8855e',x+35,12,4,54);b('#6c503e',x+38,13,2,51);b('#b99968',x+6,37,61,3)
  for(let side of [-1,1]){
   const edge=side===-1?x+5:x+68
   f('#e9d4ab',edge,9,edge-side*12,9,edge-side*4,31,edge-side*2,48,edge-side*6,66,edge,67)
   l('#ab8061',edge-side*4,12,edge-side*2,37)
  }
 }
 b('#344b40',0,74,width,30);b('#9c7950',0,74,width,3)
 b('#22322d',0,100,width,12)
}

function room({b,f,p,o}){
 b('#3c505c',0,0,width,height)
 for(let x=7;x<192;x+=30){
  b('#536874',x,0,1,82);b('#293f4e',x+1,0,1,82)
  for(let y=6;y<82;y+=12)b('#9c927e',x+2,y,1)
 }
 o('#242634',151,35,24);o('#a2794f',150,34,22);o('#ddac63',150,34,20)
 o('#304a60',150,34,17);o('#5a7890',150,32,15,14)
 b('#7997a1',139,34,23,1);p('#2d4c67',137,40,160,40,162,39)
 for(let y=19;y<=49;y+=7){b('#edc986',132,y,2);b('#886340',165,y,2)}
 b(ink,10,34,58,4);b('#925f41',11,33,57,2)
 for(let i=0;i<5;i++){
  let h=7+i*7%6
  b(['#8c624c','#b9a17c','#566378'][i%3],15+i*5,33-h,4,h)
 }
 f('#654336',9,26,31,20,36,29,12,31)
 b('#574137',0,82,width,30);b('#956c41',0,82,width,2)
 b('#7c5140',0,101,width,1)
}

function cup({b,o,p},x,y,milk=false){
 const ceramic=milk?'#f3e1bf':'#fcdfaa'
 o('#573d32',x,y+5,9,2);o('#dac29a',x,y+3,8,2)
 b(ceramic,x-5,y-2,10,5);o('#ba8966',x,y-2,5,2)
 o(milk?'#f1e1c6':'#8d543b',x,y-2,4,1)
 p(ceramic,x+5,y-1,x+8,y,x+6,y+2,x+5,y+2)
 b(ivory,x-4,y-1,2,3)
}
// A short performance, then a held key frame until the reader turns the page.
const ease=t=>{t=Math.min(1,Math.max(t,0));return t*t*(3-2*t)}
const mix=(a,b,t)=>Math.round(a+(b-a)*ease(t))
const poseAt=(list,t)=>list[Math.min(list.length-1,Math.floor(t*list.length))]
const wool='#282b38',cuff='#fff6db',skin='#ffdfb1',shadow='#c6755d'
function sleeve({f,p,l},x,y,X,Y,r=6){
 const d=Math.hypot(X-x,Y-y)||1,nx=-(Y-y)/d,ny=(X-x)/d
 const band=(start,end,w,col)=>{
  const u=x+start*(X-x),v=y+start*(Y-y),a=x+end*(X-x),b=y+end*(Y-y)
  f(col,u+nx*w,v+ny*w,a+nx*w,b+ny*w,a-nx*w,b-ny*w,u-nx*w,v-ny*w)
 }
 band(0,1,r+1,ink);band(.04,.96,r,wool);band(.68,.72,r,gold);band(.9,1,r-1,cuff)
 l('#43495c',x+nx*(r-1),y+ny*(r-1),x+(X-x)*.65+nx*(r-1),y+(Y-y)*.65+ny*(r-1))
}
function fingers({o,p,b},x,y,d){
 o('#713d38',x,y,6,5);o('#e9a37d',x,y,5,4);o(skin,x+d,y-1,4,3)
 for(let j=0;j<3;j++){
  const a=x+d*(5-j)
  b(shadow,Math.min(x,a),y-2+2*j,Math.abs(a-x)+1)
  b(skin,Math.min(x,a),y-3+2*j,Math.abs(a-x)+1)
 }
}
function table({b,f,p},wood){
 f('#3d2727',0,97,25,84,165,84,192,96,192,112,0,112)
 f(wood,0,98,25,85,165,85,192,97,192,104,0,104)
 p(gold,0,104,192,104);b('#70402e',0,107,192,2)
}
function quay(pen,beat,t,outfit){
 const {b,g,f,p,o}=pen
 harbour(pen)
 // Only Konstantin is depicted; the paper rests on the quayside railing.
 const lift=beat===2?ease(t*2):0
 const x=21
 const y=7
 const pose=beat===0?poseAt(['still','blink','still','tear','tear'],t):
  beat===1?poseAt(['tear','fold','cloth','wipe','press','press','wipe'],t):
  poseAt(['wipe','wipe','cloth','cloth','cloth','cloth','cloth'],t)
 const values=beat===2?[mix(2,6,t*2),2,-1,-1,t>.65?1:-1,4,2]:
  [beat?2:mix(5,2,t),-2,1,2,-2,beat?4:mix(2,4,t),beat?3:mix(0,3,t)]
 g.drawImage(portrait('Pretend sad',values,pose,'hero',outfit),x,y,111,119)
 if(beat===2&&t>.25&&t<.7){p(ivory,117,42,124,39);p(gold,117,46,125,47)}
 // Folded newspaper left on the rail; no second person or hands.
 const dy=Math.round(lift*2)
 g.save();g.translate(0,dy)
 f('#665443',137,88,167,80,185,87,157,98)
 f('#e6d6b6',138,87,166,81,183,87,156,96)
 for(let j=0;j<5;j++)p('#92816b',143+j*3,88+j,167+j*2,84+j)
 p('#f4d39e',140,87,157,96,182,87);g.restore()

}
function coffee(pen,beat,t,outfit){
 const {g,f,b,p,o}=pen
 cafe(pen)
 const hand=beat===0?ease(t*1.7):beat===1?1-ease(t*2):0
 const up=beat===2?ease(t*1.6):0
 const surprise=beat===1&&t<.6
 const pose=beat===0?(t>.38&&t<.49?'blink':'still'):beat===1?
  poseAt(['still','speak','still','speak','speak','grin','still'],t):t>.7?'grin':t>.32&&t<.7?'nod1':'still'
 const k=outfit?.subdued?portrait('Sad',[3,0,1,2,-2,1,0,0],pose==='grin'?'still':pose,'hero',outfit):portrait('Shy',[surprise?6:beat===2?3:4,beat===2?-1:2,beat===2?1:0,surprise?-2:1,beat===2?3:beat,beat===0?mix(0,2,t):beat===1?mix(2,4,t):4,0],pose,'hero',outfit)
 g.drawImage(k,52,4)
 table(pen,'#976754')
 const jug=beat===0?mix(160,139,t*1.7):139
 f('#6d453a',jug-7,94,jug-5,85,jug-8,81,jug+4,81,jug+7,94)
 f('#f1dfb4',jug-6,93,jug-4,85,jug-7,82,jug+3,82,jug+6,93)
 p('#fffbda',jug-5,83,jug+2,83);p('#f4deb8',jug+4,85,jug+9,86,jug+8,90,jug+6,91)
 b('#6894a1',jug-5,90,10)
 const y=mix(90,69,up),x=96
 o('#623b36',x,96,16,3);o('#f5dbb2',x,95,15,2);o('#b88865',x,94,10,1)
 for(let d of [-1,1]){
  const ex=x+mix(38,35,up)*d,ey=mix(100,94,up)
  f(ink,x+21*d,76,x+30*d,78,x+35*d,81,ex+8*d,ey,ex-7*d,ey,x+20*d,85)
  f(wool,x+21*d,77,x+29*d,79,x+34*d,82,ex+7*d,ey,ex-6*d,ey,x+21*d,85)
  p('#43495c',x+29*d,81,x+33*d,84,ex+4*d,ey-1)
  o(ink,ex,ey,8,7);o(wool,ex,ey,7,6)
  sleeve(pen,ex,ey,x+14*d,y+2)
  o(shadow,x+d*12,y+1,6,5)
 }
 o('#924e34',x,y+4,10,3);f('#d7b797',x-12,y-5,x+12,y-5,x+8,y+6,x-8,y+6)
 f('#fff3d2',x-10,y-5,x+10,y-5,x+6,y+5,x-7,y+5)
 o('#fff9d9',x,y-5,12,3);o('#ae7251',x,y-5,10,2);o('#d8a976',x-1,y-5,7,1)
 p('#608694',x-8,y,x-4,y+1,x+4,y+1,x+8,y)
 for(let d of [-1,1])fingers(pen,x+12*d,y,-d)
 if(up<.7)for(let i of [0,6]){
  let sy=y-9-Math.round(t*6)
  p('#f7e6c3',x-5+i,sy,x-3+i,sy-3,x-5+i,sy-5)
 }
}
function letter(pen,beat,t,outfit){
 const {g,b,f,p,o}=pen
 room(pen)
 const hold=beat===0?ease(t*1.35):beat===1?1-ease(t*2.2):0
 const slide=beat===0?0:beat===1?ease(t*2.3):1-ease((t-.55)*2.3)
 const pose=beat===2?poseAt(['still','lift','knuckle','rub','rub2','rub','knuckle','lift','still','still'],t):beat===0&&t>.55&&t<.68?'blink':'still'
 const kon=portrait(beat?'Sad':'Tired',[beat?3:2,-1,1,beat?3:1,-2,beat?3:1,beat===0?mix(0,2,t):beat===1?3:t<.5?2:1],pose,'hero',{...outfit,cap:'none'})
 g.drawImage(kon,32,0,99,106)
 table(pen,'#87553d')
 const x=mix(58,51,slide),y=mix(97,74,hold)
 f(ink,63,72,48,74,43,77,36,82,23,97,24,104,33,107,55,89,62,87)
 f(wool,62,73,48,75,44,78,38,82,24,98,25,103,33,105,55,88,62,86)
 p('#43495c',45,80,39,83,28,97);p(ink,44,85,38,94,34,97)
 o(ink,30,100,8,7);o(wool,30,100,7,6)
 sleeve(pen,30,100,x-4,y-2,6)
 f('#704039',x-3,y-13,x+47,y-10,x+54,y+5,x+1,y+6)
 f('#fff0c2',x-2,y-12,x+46,y-9,x+52,y+4,x+2,y+5)
 p('#b89878',x+2,y-5,x+47,y-4);p('#826a63',x+3,y-9,x+12,y-8,x+15,y-9,x+24,y-8)
 fingers(pen,x-2,y-3,1)
 if(beat===1&&t>.32&&t<.83){
  const ty=mix(59,95,(t-.32)/.51)
  b('#82b9cf',65,ty,3,4);b('#fffded',66,ty,1,2)
 }else if(beat===1&&t>=.83||beat===2){
  o('#87674f',66,99,5,1);b('#b6c9ca',64,98,3)
 }
 // Brass lamp and a pen across the blotter in the foreground.
 o('#473234',153,97,18,4);o('#c68d50',153,95,14,3);b('#e3ac5e',151,68,5,27)
 o('#ad7447',153,83,6,5);b(ivory,151,71,1,12)
 f('#835941',130,69,140,50,164,50,174,69)
 f('#efb461',132,68,141,51,163,51,172,68)
 f('#ffe597',136,67,144,52,153,52,151,67);b('#fff4bf',132,68,40,2)
 p(ink,112,101,139,91,140,92,116,101);p(gold,111,101,115,99)
}
// Original pixel head studies, matching the existing bust palette. Three different
// views are actually drawn, not obtained by rotating the frontal portrait.
export function eventArt(id,beat,outfit,t=1){
 outfit={...outfit,ribbon:'stripe'}
 const pen=paper(width,height)
 const draw={handkerchief:quay,milk:coffee,desk:letter}[id]
 if(draw)draw(pen,beat,t,outfit)
 else return scene21(id,beat,outfit||{},t)
 return pen.c
}
