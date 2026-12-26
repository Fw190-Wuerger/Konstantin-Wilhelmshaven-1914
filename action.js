// Character actions share the original head and coat, including the walk cycle.
const ink='#12131e',coat='#272a37',mid='#43495c',gold='#ffbf59',white='#fff7de',skin='#ffdeb4',shadow='#a5583f'
function littleSlice(b){
 b(ink,-8,-4,14,8);b('#bf7839',-7,-3,12,6)
 for(let y=-2;y<=2;y+=2)b('#ffe5ac',-7,y,12)
 b(white,-7,-5,12,3);b(white,2,-3,2,4);b(white,-5,-3,1,3)
 for(let x of [-5,-1,2]){b(ink,x,-6,3,3);b('#a7939b',x,-6)}
 b(white,-9,3,16,2)
}
export function activity(pen,side,back,sit,item,level,worldSeat=false,outfit){
 const {g,p,l,b,f,o}=pen
 const hugging=item==="orca"&&!back
 if(worldSeat||sit){
  // Keep the standing collar, buttons, waist and hem. Only bend at the hip.
  g.clearRect(0,74,68,18)
  if(sit){
   const bright=outfit?.trousers==='white'
   for(let i of [1,-1]){
    const x=34+i*(side?2:6),k=x-(side?14:0)
    f(ink,x-6,71,x+5,71,x+5,80,k+5,80,k+5,89,k-6,89,k-6,74)
    ;(pen.legFill||f)(bright?'#ddd7c6':coat,x-5,73,x+3,73,x+3,78,k+3,78,k+3,85,k-4,85,k-4,75)
    l(bright?'#fffae3':mid,k-3,76,k-3,84,2)
    b(ink,k-6-(side?4:0),85,11+(side?4:0),5);b('#5a6173',k-4-(side?3:0),86,6,2)
   }
   if(outfit?.coat!=='jackett'&&outfit?.coat!=='shirt'){
    f(ink,23,70,45,70,46,77,side?14:23,77)
    f(coat,23,71,44,71,44,76,side?17:24,76)
   }
  }
  if(!hugging&&side){
   const ex=36
   l(ink,29,50,ex-5,63,10);l(coat,31,52,ex-4,64,7)
   l(mid,31,54,33,66,1);if(!['shirt','jackett'].includes(outfit?.coat)){b('#f8d795',32,50,3,2);b('#abb2bd',31,52,8,2)}
   if(!item&&!worldSeat){
    f(ink,39,67,40,72,34,74,18,74,17,68,28,67)
    f(coat,38,68,38,72,19,73,19,69,29,68)
    p(mid,36,68,29,68,23,69);b(gold,26,68,1,5);b(white,22,69,2,4)
    f('#9e6046',21,68,23,73,14,74,12,72,15,69)
    f(skin,21,69,22,72,14,73,13,72,16,70)
   }
  }else if(!hugging)for(const i of [-1,1]){
   const x=34+i*15,el=x+i*2
   f(ink,x-5,50,x+5,50,el+5,67,el+3,72,el-4,72,el-5,67)
   l(coat,x-3,52,el-3,65,7);l(mid,x-2,55,el-2,65,1)
   if(!['shirt','jackett'].includes(outfit?.coat)){b('#a2b1c3',x-4,51,8,3);b('#e1e2d5',x-4,51,8);b(gold,x-i*3,52,2,2)}
   if(back){b(gold,el-3,67,6);continue}
   if(worldSeat&&!item||i===1&&item)continue
   const hand=34+i*7
   l(ink,el-4,63,hand-4,67,8);l(coat,el-3,64,hand-3,67,6)
   l(mid,el,65,hand+i*2,68)
   l(gold,hand+i*4,67,hand+i*6,72);l(white,hand+i*1,68,hand+i*3,72,2)
   b('#995d45',hand-4,69,8,5);b(skin,hand-3,69,6,4);b('#fff0d4',hand-2,69,4,1)
  }
 }
 if(worldSeat)g.clearRect(0,74,68,18)
 if(!item||back)return
 if(hugging){
  // Both original sleeves are suppressed by officerSprite, even during a stride.
  for(const d of [-1,1]){
   const shoulder=side?(d<0?29:35):34+15*d,elbow=side?shoulder+1:shoulder+2*d
   const wrist=side?(d<0?13:25):34+10*d
   l(ink,shoulder-5,50,elbow-5,64,10);l(coat,shoulder-4,51,elbow-4,64,8)
   l(mid,shoulder-2,53,elbow-2,62,2)
   l(ink,elbow-4,64,wrist-4,63,9);l(coat,elbow-3,64,wrist-3,63,7)
   b(gold,wrist+(side?4:d>0?3:-5),65,2,6)
  }
 }
 if(!hugging&&!sit&&!worldSeat){const x=side?34:49;l(ink,x-5,50,x-5,63,10);l(coat,x-4,51,x-4,63,8);l(mid,x-3,53,x-3,62,2);if(!['shirt','jackett'].includes(outfit?.coat))b('#abb2bd',x-4,51,8,2)}
 let x=(side?17:43)+(side?-2:-10)*level,y=63-(side?18:15)*level
 x=Math.round(x);y=Math.round(y)
 if(hugging){x=side?17:33;y=61}
 const ax=side?36:49,ay=sit||worldSeat?70:67
 if(!hugging){
 l(ink,ax-4,ay-4,x-4,y,9);l(coat,ax-3,ay-3,x-3,y+1,7);l(mid,ax,ay-3,x,y+1,2)
 b(gold,x+(side?4:2),y+3,3,6);b(white,x-4,y+1,9,6)
 }
 g.save();g.translate(x,y)
 if(item==='orca'){
  f(ink,-2,-4,0,-12,6,-3,10,-1,17,-5,15,0,18,4,10,2,0,5)
  o('#11192c',-2,-1,11,7);o(white,-3,2,8,3);o(white,-4,-4,3,1);b('#8094a1',-10,-4,2);b(ink,-9,-1);f(ink,0,1,5,1,6,7,3,6)
 }else if(item==='watch'){
  l(gold,0,2,6,8);o(ink,0,-3,6);o(gold,0,-3,5);o(white,0,-3,4);b(ink,0,-6,1,4);b(ink,1,-3,2);b(gold,-1,-10,3,2)
 }else if(item=='book'){
  f(ink,-13,-8,-1,-5,11,-8,11,4,0,7,-13,4)
  f('#b86032',-12,-6,0,-4,10,-7,10,3,0,6,-12,3)
  p(white,-11,-7,0,-5,10,-8);b('#703533',0,-4,1,10);b('#ffda7d',3,-3,5,4)
 }else if(item=='camera'){
  b(ink,-10,-7,20,13);b('#8c5532',-9,-6,18,9);b(gold,-8,-8,5,2);o(gold,1,-2,5);o(ink,1,-2,4);o(mid,1,-2,2);b(white,0,-3)
 }else if(item=='cup'){
  o(ink,6,0,4,3);o(white,6,0,3,2);o(coat,6,0,1)
  f(ink,-8,-5,6,-5,5,3,1,6,-5,5);f(white,-7,-4,5,-4,4,3,1,5,-4,4)
  b('#30838a',-5,1,9);o(white,-1,-4,7,2);o('#995534',-1,-4,5,1)
 }else if(item==='pearl'){
  littleSlice(b)
 }else if(item=='cake'||item=='fish'){
  b(ink,-7,-4,12,7);b('#d48942',-6,-3,10,5);b(white,-6,0,10)
  if(item=='cake'){b(white,-6,-4,10,2);o('#ca4842',0,-5,2)}else b('#61746d',-6,-3,10,2)
  b(white,-9,3,17,2)
 }else{
  b(ink,-5,-9,10,15);b('#844434',-4,-8,8,13);b('#ae6851',-3,-7,6,2)
  b(white,-5,-3,10,3);b('#be3e34',-5,0,10,6);b(gold,-3,1,6,2)
 }
 for(const offset of hugging?(side?[5]:[-12,8]):[3]){
  b(ink,offset,2,6,6);b(skin,offset,2,5,5);b(shadow,offset+1,6,3)
 }
 g.restore()
}
export function eatFace(target,item,level){
 let g=target.getContext('2d')
 const x=Math.round(60-level*12),y=Math.round(84-level*26)
 const b=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 g.save();g.translate(x,y)
 for(let j=29;j>0;j--){let a=Math.floor(j*.6);b(ink,a-3,j+5,15,4);b(coat,a-1,j+5,11,3)}
 b(gold,7,18,10,2);b(white,0,8,12,4)
 if(item=='cup'){
  b(ink,-9,-5,18,13);b(white,-8,-4,16,11);b('#307988',-8,1,16,2);b('#995534',-7,-5,14);b(white,8,-2,4,3)
 }else if(item==='pearl'){
  littleSlice(b)
 }else if(item=='choc'){
  b(ink,-6,-8,12,18);b('#854235',-5,-7,10,10);b('#bc7554',-4,-6,7,2)
  b(white,-6,0,12,3);b('#b74d3a',-6,3,12,8);b(gold,-4,4,8,3)
 }else{
  b(ink,-7,-4,15,10);b('#d58742',-6,-3,13,8);b(white,-6,1,13,2);b(item=='fish'?'#5c685b':white,-6,-4,13,3)
  if(item=='cake')b('#d13d31',-1,-7,4,4)
 }
 b(shadow,2,4,11,7);b(skin,3,3,9,7);b('#bd7454',4,6,6)
 g.restore()
}
