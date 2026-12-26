import {portrait} from './face.js'
import {hairBow,cockade} from './finery.js'

const ink='#151827',navy='#24293c',shade='#191e31',lit='#393f53',edge='#593f42',
 dark='#83614c',ash='#b59873',wheat='#dec48f',blond='#f3dca2',silk='#fff1c5',gold='#ecad53'
// Turn-around drawings. Each row describes the visible cheek, chin, near eye,
// far eye, cap insignia, shoulder seam, collar opening and dip at that exposure.
// The gaze leads the tunic. No rotating pieces or transformed portrait bitmaps.
const turns=[
 [76,61,0,0,0,42,0,0],
 [74,62,0,0,0,42,0,1],
 [69,64,0,0,0,41,0,2],
 [63,65,0,0,0,40,0,2],
 [57,65,0,0,0,38,0,2],
 [52,65,65,0,72,36,0,2],
 [48,64,62,0,71,34,1,1],
 [44,63,59,0,69,32,2,1],
 [41,62,56,0,66,30,3,0],
 [36,58,51,65,62,28,5,0],
 [32,51,45,62,56,26,7,0],
 [33,56,48,64,59,24,9,0],
 [31,54,46,63,57,23,11,0],
 [30,53,45,62,56,22,12,0],
 [30,53,45,62,56,22,12,1]
]
export function called(a){
 const {g,b,f,p,o,l,t}=a
 const j=t<.5?0:14,[u,chin,near,far,badge,seam,open,dip]=turns[j]
 if(j>=11){
  const f=portrait('Happy',[5,0,0,0,1,1,0,1,0],'still','hero',{...a.outfit,cap:'white',coat:'rock',ribbon:'stripe'})
  g.drawImage(f,16,4,96,103)
  for(let i=0;i<5;i++)g.drawImage(f,0,93,88,1,16-Math.floor(i/3),107+i,96+2*Math.floor(i/3),1)
  return
 }
 const end=80-Math.round(open*.45),neck=62-Math.round(open*.8)-Math.max(0,j-8)*3
 g.save();g.translate(20,7)
 const roll=Math.round(open/3),peakY=71-roll
 f(ink,3+roll,108,7+roll,83,12+roll,74,18+roll,peakY,32,62,34,54,53,52,57,63,end-8,72,end-3,78,end+3,107)
 f(navy,5+roll,108,8+roll,84,14+roll,74,20+roll,peakY,33,63,55,62,end-9,73,end-4,79,end+1,107)
 f(lit,8+roll,90,11+roll,80,17+roll,73,28,68,18+roll,77)
 f(shade,15+roll,108,21+roll,81,20+roll,96,25+roll,91,24+roll,105)
 p(ink,15+roll,74,20+roll,78,23+roll,86,23+roll,98)
 p(lit,17+roll,75,22+roll,81,23+roll,89)
 if(!open){
  p(ink,seam,69,seam-2,105)
  p(lit,seam+1,70,seam-1,104)
  p(ink,64,69,69,74,72,81,73,91)
 }
 f(ink,29,65,31,53,55,53,59,64,52,68,36,68)
 f(lit,31,64,34,57,54,56,56,62,42,66)
 if(open){
  const front=72-Math.round(open*.45)-Math.max(0,j-8)*4
  f(ink,51,57,61,60,front+2,69,front+6,88,front-9,82)
  f(lit,53,59,60,62,front,69,front+3,81,front-9,81)
  f('#b4785a',36,53,58,53,front-9,65,neck,71,36,61)
  f('#ffdfb3',39,54,56,55,front-10,64,neck,68)
  f('#fff8e6',38,61,neck,69,front-6,63,front-2,72,front,86,neck-8,71)
  f(ink,neck-6,67,neck+3,69,front-4,66,front-3,72,front-7,74,neck+2,72,neck,74)
  b(lit,neck+2,69,3,3)
  f(ink,32,60,39,59,front,86,front-4,101,47,81,29,74,34,73,29,71)
  f(lit,34,62,39,62,front-2,86,51,79,33,74,39,74,32,70)
  f(navy,36,64,front-5,86,38,75,42,74,34,70)
  p(ink,32,74,front-3,91,front-1,105)
  o('#aa673f',front-9,94,2);b(gold,front-10,92,3,2)
 }
 for(const d of open?[1]:[1,-1]){
  const x=d>0?14+roll:71,y=d>0?71-roll:70
  for(let i=0;i<4;i++)l([ink,'#d3c2a4','#96878a',ink][i],x,y+i,x+d*15,y-7+i)
  b(gold,x+d*14,y-5,2,2);b('#a85845',x+d*4,y,1,4)
 }
 g.translate(-Math.round(open/3),dip-1)
 // Hair at the nape, with the part travelling round the crown.
 const w=37-Math.round(j*.65),s=j>2&&j<9?2:0
 f(edge,16,20,66,16,72,30,71,39,74,48,69,45,70,54,64,51,61,59,55,60,48,62,44,60,37,64,32,61,24,63,27,59,18,60,21,57,15,54,14,48,10,50,14,42,11,37,14,34,11,28)
 f(ash,17,21,65,17,70,30,69,39,71,46,66,41,67,51,62,49,56,58,44,60,36,62,30,59,27,61,29,56,20,59,24,55,17,52,15,45,13,47,16,40,13,37,16,30)
 f(wheat,16,24,60,18,69,27,68,36,64,31,65,44,68,48,62,46,59,40,60,51,55,57,46,58,40,55,43,58,29,54,33,59,24,54,21,50,18,52,19,43,16,45,19,31,14,35)
 f(blond,17,25,63,20,67,33,62,29,61,39,54,49,54,37,47,49,43,53,w+2,48,w-2,42,29,50,25,45,23,35,18,42,21,28)
 f(silk,23,25,52,23,62,25,56,28,57,32,49,30,42,37,44,32,36,34,37,30,24,35)
 p(dark,18,32,14,37,15,42,10-s,45,8-s,44);p(ash,19,32,16,39,13,43)
 p(ash,52,24,50,30,52,35,56,38);p(silk,33,26,30,34,30,40)
 p(dark,25,34,21,43,23,51,29,56,34,57)
 p(blond,25,42,26,49,32,54,38,55);p(ash,27,51,34,55,41,55)
 p(dark,w+2,32,w,39,w+3,46,w+10,51,w+16,52);p(silk,w+2,40,w+6,46,w+13,49)
 p(ash,63,27,61,35,59,40,55,43);p(dark,64,45,61,52,55,56,51,55)
 p(edge,17,48,21,54,20,58,16,60,13,58);p(blond,20,51,23,56,22,58)
 p(dark,30,56,36,59,44,58,48,55);p(edge,34,62,32,65,29,66)
 if(j>=3){
  const nose=far?64-Math.floor((j-9)/2):72
  const side=far?69:70
  f(edge,u,25,68,25,side,40,side+1,44,far?side:74,46,side,48,side-1,54,chin+2,62,chin-3,62,u,52)
  f('#e2a077',u,27,67,26,side-1,40,side,45,far?side-1:72,46,side-1,48,side-2,53,chin+1,61,chin-3,61,u,51)
  f('#ffedcc',u+2,29,65,28,side-2,42,side-1,48,side-3,53,chin+1,60,chin-3,60,u+1,50)
  if(far){b('#d7926c',nose,47,1,2);b('#ffe4bb',nose-1,46,2)}
  if(j>=5){
   for(const [x,r] of [[near,5],[far,j===9?1:3]]){
    if(!x)continue
    const iris=x+(j<9?2:0)
    p('#b08759',x-r,36,x,34,x+r,35)
    if(j===5||j===6){p(dark,x-r,42,x,43,x+r,41);continue}
    const lid=j===7?41:j<12?39:37
    b('#fffbe8',x-r+1,lid+1,2*r,44-lid)
    const wide=r>3?3:r>1?2:1
    for(let y=lid+1;y<=44;y++){
     const half=wide-(wide>1&&(y===lid+1||y===44)?1:0)
     b('#824e37',iris-half,y,half*2)
     if(half>1)b(y<lid+3?'#cb893e':'#edb448',iris-half+1,y,half*2-2)
     if(y>lid+1&&y<44)b('#fff9d1',iris-1,y,1+(wide===3&&y>lid+2))
    }
    p('#c79463',x-r,lid,x,lid-2,x+r,lid)
    p(edge,x-r-1,lid+2,x-r+1,lid,x+1,lid-1,x+r,lid+1)
    b(edge,x-r,lid+1,2);b('#d39b76',x-r+1,45,2)
    if(j>=10){b('#fffefa',iris-wide,lid+2);b('#f8cfaa',x-3,46,4);b('#e3b086',x-4,47)}
   }
   p('#a25e4e',chin+1,53,chin+3,52,chin+5,52)
  }
  // Far fringe, the near temple and loose lock on the cheek.
  f(dark,u-3,21,68,20,70,30,76,35,69,35,65,32,68,35,58,33,u+4,28,u,38)
  f(wheat,u-2,21,66,21,70,30,74,33,68,33,64,29,65,32,56,31,u+2,26,u,36)
  if(j>=7){
   const k=u+7
   f(ash,k,24,k+8,27,k+15,32,k+19,35,k+12,34,k+7,32,k+11,35,k+5,33,k+1,30,k-4,29)
   f(blond,k-1,24,k+6,27,k+11,31,k+16,34,k+9,32,k+5,29,k+7,33,k+3,31)
   p(dark,k+1,28,k+5,32,k+10,34,k+13,34)
   p(silk,k+2,26,k+6,28,k+9,31)
   p(ash,60,30,65,34,70,36,76,35,79,33)
   p(dark,67,37,70,41,74,42,77,41)
   p(ash,69,42,72,44,75,44)
   p(dark,69,49,71,52,69,56,66,57)
   p(wheat,69,51,68,54,67,55)
  }
  f(edge,u-3,24,u+3,27,u+1,40,u+6,44,u+2,44,u+4,48,u+10,48,u+6,51,u+1,51,u+6,54,u,55,u-6,51,u-9,45)
  f(wheat,u-4,23,u+2,26,u-1,39,u+3,43,u,42,u+3,49,u+7,49,u+1,50,u-3,47,u,52,u+3,54,u-4,51,u-9,44)
  p(blond,u-3,31,u-6,42,u-4,46,u+1,49);p(ash,u-5,37,u-4,41,u-2,43)
  p(dark,u-9,42,u-7,50,u-2,55,u+3,56)
  p(edge,u+2,51,u+5,55,u+3,59,u,60)
  p(dark,u-1,32,u-2,38,u-1,41,u+3,44)
  p('#ffedbf',u-4,31,u-6,36,u-7,41)
  if(j>=9){
   p(edge,u-5,52,u-3,56,u-5,59,u-9,60,u-11,59)
   p(ash,u-12,38,u-13,46,u-11,51,u-8,53)
   p('#d5906d',chin-6,58,chin-3,60,chin+1,60)
   b('#ffe0ba',chin+2,54,3)
  }
 }
 // Bare crown, aligned with the profile at the same pixel scale.
 f(edge,11,31,12,22,16,15,21,10,30,6,38,5,34,3,44,4,48,6,55,6,65,11,71,19,74,31,66,29,22,29)
 f(ash,13,32,14,22,19,14,26,10,39,6,49,7,57,9,66,14,71,23,72,32,59,28,21,32)
 f(wheat,14,31,16,21,23,13,32,9,43,7,56,10,64,14,69,22,70,35,60,26,21,35)
 f(blond,16,32,18,21,24,14,35,10,49,9,60,13,66,20,68,30,62,26,60,34,54,25,48,33,36,27,22,35)
 f(silk,19,26,23,17,31,13,42,10,53,12,61,16,63,20,54,16,56,20,48,17,40,22,42,18,31,22,33,18,25,23,26,20)
 p(ash,44,12,43,19,40,26,38,33);p(silk,44,18,42,25,40,29)
 p(ash,28,22,27,28,23,35,18,39);p(ash,56,20,58,26,62,31,67,33)
 p(dark,13,27,10,33,7,35,4,34);p(silk,14,28,11,34,8,36)
 if(j<10)hairBow(a,42-Math.round(j*1.65),59,'stripe')
 g.restore()
}
// A brief search for the caller followed by the shiver at the door.
const steps=[
 [0,0,-1,0,5,0],[0,0,2,-1,5,0],[0,0,2,-1,5,0],[0,0,0,1,4,0],
 [0,0,-2,0,5,1],[0,0,-2,0,5,1],[0,0,0,0,0,2],[0,0,1,0,5,2],
 [-1,-1,1,0,5,3],[1,0,1,0,5,3],[0,-1,1,0,5,4],[-1,0,1,0,5,4],
 [0,0,1,0,5,5],[1,-1,1,0,5,5],[0,0,1,1,4,6],[0,0,1,1,4,7]
]
export function stair(a){
 const {g,b,p,f,o}=a,[x,y,gaze,v,eye,sweat]=steps[Math.round(a.t*15)]
 a.bookShift=[x,y]
 const figure=portrait('Sad',[eye,gaze,v,1,-2,0,0,1,-1],'still','hero',{...a.outfit,coat:'rock',cap:'none'})
 g.drawImage(figure,46+x,3+y,104,111)
 if(sweat){
  const sy=50+sweat+y
  p('#d4beae',117+x,50+y,118+x,sy,117+x,sy+2,116+x,sy)
  b('#c0d9df',117+x,sy,1,2);b('#fffefa',117+x,sy)
  if(sweat>3){o('#99afb9',84+x,55+sweat+y,1,2);b('#fffdea',84+x,55+sweat+y)}
 }
}
