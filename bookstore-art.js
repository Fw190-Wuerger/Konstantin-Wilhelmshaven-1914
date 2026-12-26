// The shop windows look over the same stretch of water in each scene.
import {paper,actor} from './art.js'
import {outfitFor} from './wardrobe.js'
import {expression} from './service.js'

const ink='#251a23', plum='#452536', oak='#76402e', copper='#ad6640', gold='#dfa45e', sun='#ffda81', cream='#fff1c6', teal='#29504b', pine='#1c3639', fern='#4f7c63'
const spines=['#386263','#824941','#976438','#596446','#865065','#51506b','#b48b5e','#5d7466','#a0493f','#4d6872']
function boards(a){
 const {b,p,f}=a
 b('#9b593c',0,0,344,154)
 for(let i=0;i<344;i+=9){b('#8d4935',i,0,2,79);b('#a76240',i+2,0,1,79)}
 b(plum,0,78,344,36)
 for(let i=0;i<344;i+=23){b(oak,i,82,20,24);b('#57302d',i+3,84,14,20)}
 b(ink,0,75,344,5);b(copper,0,75,344,1);b('#743929',0,80,344)
 b(ink,0,107,344,8);b('#6b392d',0,107,344,2)
 for(let i=0;i<5;i++){let y=114+i*8;b(i%2?'#98563a':'#894a35',0,y,344,8);b('#693b31',0,y,344);b('#b56d49',0,y+1,344,1)}
 for(let x=-15;x<360;x+=48)p('#59302a',x,114,x+(x-172)*.14,154)
 b('#59302a',0,0,344,7);b(ink,0,7,344,2);b(copper,0,5,344)
 f('#522534',37,126,300,126,333,154,7,154)
 f('#9f4240',37,127,300,127,329,154,10,154)
 f('#c97949',41,129,296,129,320,151,16,151)
 f('#75343b',43,130,294,130,316,150,21,150)
 for(let x=48;x<=291;x+=24){p('#bc6d44',x-8,140,x,134,x+8,140,x,146,x-8,140);f('#d28a53',x-4,140,x,137,x+4,140,x,144)}
}
function bay(a,x,w,y,h,night){
 const {b,f,o,p,g}=a
 b(ink,x-6,y-6,w+12,h+12);b(oak,x-4,y-4,w+8,h+8)
 b(copper,x-3,y-3,w+6,h+6)
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip()
 const water=y+Math.round(.64*h),sky=night?'#354462':'#96c9cc'
 b(sky,x,y,w,h)
 b(night?'#525579':'#c9dbca',x,water-h*.26,w,h*.27)
 b(night?'#665b7c':'#ffdfae',x,water-h*.15,w,h*.16)
 o(night?cream:'#fff2c2',x+w*.75,y+h*.29,7)
 for(let i=0;i<10;i++)b(night?'#9a94a0':'#e3eed6',x+13*i%w,y+5+i*9%(h*.35),night?1:i%3*6+8,1)
 for(let i=0;i<Math.ceil(w/11);i++){
  let u=x+i*12,v=water-7-i*11%12
  b(night?'#414057':['#ac7561','#926861','#be8c75'][i%3],u,v,13,24)
  f(night?'#303245':'#64535a',u-1,v,u+5,v-6,u+13,v)
  if(i%3==0)b(night?'#3f374a':'#876460',u+2,v-9,2,8)
  for(let k=0;k<3;k++)b(night?i%2?sun:gold:'#f6dabe',u+2+3*k,v+3,1,3)
 }
 b(night?'#30425c':'#548596',x,water,w,h)
 b(night?'#4a6280':'#90b3ad',x,water,w)
 for(let i=0;i<50;i++)b(i%4?night?'#68718a':'#94c2bc':night?'#bd815c':cream,x+i*73%w,water+1+i*7%Math.floor(h*.32),2+i%5,1)
 const u=x+Math.floor(.33*w),v=water+Math.floor(h*.17)
 f('#243144',u-20,v-5,u+15,v-5,u+8,v,u-12,v);b('#bb6c49',u-13,v-2,22)
 b(ink,u-3,v-29,1,25);f(night?'#bfbbad':cream,u-16,v-7,u-4,v-25,u-4,v-7)
 f(night?'#918b88':'#e7c695',u-1,v-26,u+11,v-7,u-1,v-7)
 p('#f1b67a',u-4,v-29,u-12,v-27,u-4,v-26)
 g.restore()
 for(let j=1;j<=2;j++){b('#563934',x+j*w/3,y,3,h);b('#bb7952',x+j*w/3+2,y,1,h)}
 b('#563934',x,y+h*.34,w,3);b('#bb7952',x,y+h*.34+2,w)
 b(ink,x-10,y+h+3,w+20,5);b(copper,x-9,y+h+2,w+18,3);b(gold,x-8,y+h+2,w+16,1)
 for(const s of [-1,1]){
  const i=x+(s<0?w:0)
  f('#4f2833',i-s*6,y-6,i+s*18,y-6,i+s*9,y+17,i+s*3,y+h*.63,i+s*8,y+h+4,i-s*6,y+h+4)
  f('#80303a',i-s*4,y-6,i+s*14,y-6,i+s*3,y+h*.50,i,y+h*.63,i+s*4,y+h+2,i-s*4,y+h+2)
  f('#ab4643',i+s*4,y-6,i+s*8,y-6,i-s*2,y+h*.64,i,y+10)
  b(gold,i-6,y+h*.63,12,3);b(sun,i-5,y+h*.63,9)
 }
}
function shelves(a,x,y,w,rows,music=false){
 const {b,f,p,o}=a,h=rows*22+12
 b(ink,x,y,w,h);b(oak,x+2,y+2,w-4,h-3);b('#40262a',x+7,y+5,w-14,h-8)
 for(const q of [x+3,x+w-7]){b(copper,q,y+3,2,h-6);b('#8a4d35',q+2,y+3,2,h-8);b(gold,q,y+6,2,1)}
 b(ink,x-2,y-3,w+4,6);b(copper,x-1,y-2,w+2,2);b('#dc9252',x,y-2,w)
 for(let j=0;j<rows;j++){
  const v=y+24+22*j
  if(music&&j===0){
   for(let k=0;k<3;k++){
    let u=x+10+k*24
    b('#2b1b25',u-1,v-17,21,19);b(['#cd8c4a',teal,'#a6453f'][k],u,v-16,20,17);o(ink,u+10,v-8,7);o('#433745',u+10,v-8,5);o(ink,u+10,v-8,4);o(gold,u+10,v-8,2);b(cream,u+9,v-9,1,1)
   }
  }else{
   for(let u=x+9,k=0;u<x+w-12;k++){
    const n=(j*17+k*31+u*11)%41,W=Math.min(x+w-u-8,4+n%4),H=11+n%8,col=spines[(n+j)%spines.length]
    if(k===2+j%3*4&&u+19<x+w-9){
     for(let m=0;m<3;m++){b(spines[(n+m)%10],u+1,v-4*m-4,17,4);b('#e1ba85',u+3,v-4*m-3,14,2)}
     u+=20;continue
    }
    b(col,u,v-H,W,H);b('#f1b78755',u+1,v-H+1,1,H-2)
    if(n%4)b(n%3?'#e9c283':'#e6a365',u+1,v-H+2,W-2,n%2+1)
    b('#f5bd7b88',u,v-3,W,1);u+=W+1
   }
  }
  b(ink,x+7,v,w-14,5);b('#944f33',x+5,v,w-10,3);b('#c37a4c',x+5,v,w-10)
 }
 b(ink,x-1,y+h-4,w+2,6);b('#64332a',x,y+h-3,w,3)
}
function lamp(a,x,y){
 const {b,f,o}=a
 o('#ffbd5111',x,y-24,34,33);o('#ffbd5111',x,y-24,27,27)
 b(ink,x-2,y-27,5,26);b(gold,x-1,y-26,3,25);b(sun,x-1,y-26,1,25)
 o(ink,x,y,10,3);o(copper,x,y-1,9,2);o(gold,x,y-2,6,1);o(gold,x,y-12,4,3)
 o(sun,x,y-22,6,4);o(gold,x,y-39,2)
 f('#8a4a2b',x-10,y-38,x+10,y-38,x+16,y-21,x-16,y-21)
 f('#ffc85c',x-9,y-37,x+9,y-37,x+14,y-22,x-14,y-22)
 f('#ffe28c',x-7,y-36,x+3,y-36,x+7,y-22,x-10,y-22)
 b(cream,x-13,y-23,27,2)
}
function sofa(a,x,y,w){
 const {b,o,p,f}=a
 o('#29152577',x+w*.5,y+19,Math.floor(w*.54),5)
 for(let q of [x+7,x+w-17]){b(ink,q,y+5,8,15);b(oak,q+2,y+6,4,11)}
 f(ink,x,y+14,x,y-24,x+9,y-40,x+18,y-44,x+w-19,y-44,x+w-9,y-40,x+w,y-22,x+w,y+14)
 f(oak,x+1,y+12,x+1,y-24,x+10,y-39,x+18,y-43,x+w-19,y-43,x+w-11,y-39,x+w-2,y-21,x+w-2,y+12)
 f(pine,x+4,y+10,x+6,y-29,x+14,y-37,x+20,y-40,x+w-21,y-40,x+w-14,y-37,x+w-6,y-29,x+w-4,y+10)
 f(teal,x+7,y+4,x+9,y-29,x+16,y-35,x+22,y-38,x+w-23,y-38,x+w-17,y-35,x+w-9,y-29,x+w-7,y+4)
 p('#728868',x+9,y-29,x+16,y-35,x+22,y-38,x+w-23,y-38,x+w-17,y-35,x+w-9,y-29)
 for(let j=0;j<2;j++)for(let u=x+19+j*7;u<x+w-13;u+=14){o(pine,u,y-26+11*j,2);b('#c7a264',u,y-26+11*j);b('#577762',u+1,y-25+11*j,2)}
 b(pine,x+11,y-7,w-22,16);b('#3e6652',x+11,y-6,w-22,8);b('#6b8869',x+11,y-6,w-22,1);b(teal,x+11,y+2,w-22,5)
 for(let u of [x+6,x+w-7]){b(ink,u-7,y-15,15,28);b(pine,u-6,y-14,13,24);o(ink,u,y-15,8,7);o('#4f765f',u,y-15,7,6);o(teal,u,y-14,6,5);o('#627b5e',u,y-14,3);o(gold,u,y-14,1)}
 b('#8b4d32',x+1,y+11,w-2,2);b('#cb9254',x+4,y+11,w-8)
}
function counter(a,x,y,w){
 const {b,f}=a
 b(ink,x,y,w,32);b(oak,x+2,y+2,w-4,28)
 b(plum,x+4,y+4,w-8,12);b('#844532',x+5,y+5,w-10,10);b(gold,x+w*.5-4,y+9,8,2)
 for(let u of [x,x+w-6]){b(ink,u,y+17,6,20);b(copper,u+1,y+18,2,18)}
 b(ink,x-3,y-4,w+6,7);f(copper,x-2,y,x+3,y-8,x+w-4,y-8,x+w+1,y);b('#d79353',x-2,y,w+4)
}
function piano(a){
 const {b,o,p,f}=a
 o('#29152588',91,136,81,5);b(ink,18,43,148,90);b('#593132',21,46,142,84);b('#35202a',24,48,136,79)
 b(ink,14,39,156,6);b('#a4643e',15,40,154,2);b('#753b35',16,42,152,2)
 for(let x of [25,68,111]){b('#6e4335',x,51,39,35);b('#302331',x+1,52,37,33);b('#432b31',x+4,55,31,27)}
 for(let u of [27,150]){b(ink,u,96,8,40);b('#98543e',u+2,103,4,27);b('#bd7846',u+2,103,1,27);b(gold,u+1,130,6,3)}
 b('#784732',44,108,96,16);b('#4a2e2c',45,109,94,14);b('#36212a',48,111,88,10)
 b(ink,15,89,154,15);b('#784835',17,90,150,3);b('#f7dfae',23,90,138,10)
 for(let i=0;i<46;i++){b('#a48b6a',23+i*3,91,1,9);if(![2,6].includes(i%7))b(ink,25+i*3,90,2,6)}
 b('#986043',18,103,148,1);b('#eb9860',19,102,145,1)
 b(ink,61,66,61,22);b(oak,58,85,67,3);b(gold,59,85,65,1)
 for(let x of [68,92]){
  f(cream,x,62,x+9,60,x+22,63,x+22,83,x,82)
  for(let j=0;j<2;j++){for(let n=0;n<4;n++)b('#bca277',x+3,65+9*j+n,16);for(let i=0;i<4;i++)b('#5d4442',x+3+i*4,65+9*j+Math.abs(x+i*7)%4,2,1)}
 }
 for(let x of [84,97])b(gold,x,125,4,6)
 for(let x of [71,109]){b(ink,x,130,5,15);b(oak,x+1,130,2,13)}
 b(ink,66,123,53,12);b('#9f5141',67,124,51,7);b('#e79558',69,124,47,1)
}
function cello(a){
 const {g,b,o,p,f}=a
 g.save();g.translate(233,96)
 b(ink,-1,24,3,15);b('#a87753',0,24,1,14)
 for(let [t,c] of [[0,ink],[2,'#a2512b'],[4,'#cc6e31']]){
  o(c,0,17,17-t,15-t);o(c,0,-15,13-t,12-t);b(c,-9+t,-14,19-2*t,32)
 }
 o('#c4773c',0,19,10,9);f('#65332b',-3,22,3,22,1,32,-1,32)
 for(let d of [-1,1]){p('#57292c',d*6,-2,d*5,1,d*8,6,d*6,8);b('#332330',3*d,-51,3,2);b('#332330',4*d,-55,3,2)}
 b(ink,-2,-59,5,62);b('#ecad62',0,-57,1,80);b('#efd7a5',-6,4,13,2);o(ink,0,-59,3);o(oak,0,-60,2)
 g.restore()
}
function lantern(a,x,y){
 const {b,o,p}=a
 b(ink,x-1,0,3,y);b(oak,x,0,1,y)
 b(ink,x-5,y-2,11,6);b(gold,x-4,y,9,3)
 o('#ffc44b1f',x,y+9,22,22);o('#ffc44b1a',x,y+9,15,15)
 o('#efaa49',x,y+10,9,9);o('#ffdc78',x,y+10,8,8);o(cream,x,y+9,6,7);b(oak,x-5,y+18,11,3);b(gold,x-4,y+18,9,1)
}
export function boutique(which,s,night=false,phase=0){
 const a=paper(344,154),{c,g,b,o,p,f}=a
 const clothes={...outfitFor(s),cap:'none'},e=expression(s)||{name:'Calm'}
 boards(a)
 if(which==='grocer'){
  bay(a,105,111,9,82,night)
  for(let x of [5,229]){
   b(ink,x,5,109,100);b(oak,x+2,7,105,96)
   for(let y of [24,43,62,81]){
    b(plum,x+6,y-14,97,14)
    for(let j=0;j<9;j++){
     const u=x+9+j*10,h=7+(j*7+y)%7
     b(spines[(j+y)%10],u,y-h,8,h);b(gold,u,y-h,8);b(cream,u+1,y-5,6,3)
    }
    b(copper,x+4,y,100,3);b(gold,x+4,y,100)
   }
  }
  for(let x of [115,220])lantern(a,x,5)
  counter(a,7,95,330)
  for(let i=0;i<6;i++){
   const x=9+i%3*111,y=i<3?43:99
   b(ink,x,y,103,31);b(oak,x+1,y+1,101,29)
   if(i===1){
    for(let j=0;j<5;j++){o('#abbcc0',x+10+j*20,y+10,9,4);b(ink,x+16+j*20,y+9,2,2)}
   }else for(let j=0;j<8;j++){
    const u=x+7+j*12
    if(i===0){o(j%2?fern:'#dc5440',u,y+9,6,6);b(sun,u-2,y+6,2)}
    else{b([fern,oak,cream,'#e5dfbd','#bd6037',teal][i],u-4,y+3,9,13);b(gold,u-4,y+2,9,2);b(i===3?teal:sun,u-2,y+8,5,3)}
   }
   b(pine,x+1,y+16,101,14);b(gold,x+1,y+16,101)
   g.fillStyle=cream;g.font='bold 9px serif';g.textAlign='center';g.fillText(['Obst & Gemüse','Fleisch & Fisch','Mehl & Korn','Milch & Eier','Gewürze','Tee & Kaffee'][i],x+51,y+27)
  }
  b(pine,120,10,98,17);g.fillStyle=sun;g.fillText('AM HAFEN',169,22)
 }else if(which==='music'){
  bay(a,93,142,12,76,night);shelves(a,246,15,90,4,true)
  piano(a);lamp(a,43,37);cello(a)
  for(let i=0;i<4;i++){b(spines[4-i],124,35-i*4,31,4);b(cream,125,36-i*4,27,2)}
  lantern(a,206,11)
 }else if(which==='window'){
  bay(a,51,242,9,95,night);shelves(a,-61,8,93,5);shelves(a,313,8,93,5)
  if(!night)f('#ffbe5c19',53,114,279,114,243,154,14,154)
  counter(a,274,100,44);lamp(a,297,94)
  const hero=actor('hero','back',0,false,e.name,'still',clothes,0,e.v)
  g.drawImage(hero,138,53)
  for(let j=0;j<3;j++){b(spines[j],76+j*4,102-j*4,21,4);b('#edc98e',77+j*4,103-j*4,19,2)}
 }else{
  const reading=which==='reading'
  if(reading){
   bay(a,26,137,11,81,night);shelves(a,275,10,80,5)
   sofa(a,111,117,163);counter(a,44,101,54);lamp(a,64,95)
   const hero=actor('hero','front',0,phase===1,e.name,'sit:book:0.27',clothes,0,e.v?e.v.map((v,k)=>k===2?1:v):[4,0,1,0,0,1,0,0])
   g.drawImage(hero,158,42)
   for(let k=0;k<3;k++){b(spines[k*3],220+k*3,106-k*4,28,4);b('#f4cd92',221+k*3,107-k*4,24,2)}
   lantern(a,235,13)
  }else{
   bay(a,141,106,14,79,night);shelves(a,8,11,119,5)
   sofa(a,204,113,128);counter(a,145,96,46);lamp(a,165,90)
   lantern(a,300,14)
   for(let j=0;j<3;j++){b(spines[2+j],235+j*3,103-j*4,26,4);b('#edc98e',237+j*3,104-j*4,24,2)}
  }
 }
 c.className='shopScene';return c
}
export function editionArt(id){
 const a=paper(38,32),{c,o,p,f,b,l}=a
 if(id===11){
  for(let i=0;i<2;i++){l(fern,18,28,12+i*13,13,2);f(teal,19,28,i?30:6,18,18,24)}
  for(let [x,y] of [[12,13],[23,9]]){
   for(let [u,v] of [[0,3],[3,0],[0,-3],[-3,0]])o(iPink(x),x+u,y+v,3)
   o(gold,x,y,2)
  }
 }else if(id===12){
  f(gold,5,12,11,6,18,4,26,6,32,12,19,27)
  f(cream,7,12,12,7,19,6,26,8,30,12,19,25)
  for(let k=0;k<5;k++)l(copper,19,26,7+k*6,[12,8,6,8,12][k])
  o(gold,19,25,2)
 }else if(id===13){
  f('#c86b35',8,8,15,10,19,3,23,10,30,8,27,15,32,18,20,24,10,22,6,15,11,16)
  p(sun,15,29,19,20,19,9);p(gold,12,12,19,19,25,13)
 }else if(id===14){
  b('#87313d',9,6,20,11);b('#b85048',10,6,18,3);b('#9a3841',20,11,8,15);b('#be594b',11,9,9,18)
  for(let x of [11,20]){for(let y of [20,23])b(sun,x,y,8,1);for(let j=0;j<4;j++)b(gold,x+j*2,26,1,3)}
 }else if(id===15){
  for(let k=0;k<8;k++){
   const u=Math.PI*k/4
   f(k%2?gold:sun,19-3*Math.sin(u),16+3*Math.cos(u),19+14*Math.cos(u),16+14*Math.sin(u),19+3*Math.sin(u),16-3*Math.cos(u))
  }
  o(cream,19,16,3)
 }else if(id===16){
  o(copper,19,18,11);o(gold,19,17,10);o(ink,19,17,6)
  b(ink,8,3,23,9);for(let x of [9,25]){b(gold,x,6,5,11);b(sun,x-1,5,7,3);b(copper,x+2,9,1,2);b(copper,x+2,14,1,2)}
 }else{
  b('#91553d',8,12,22,16);b(gold,7,10,24,5);b('#b54343',17,10,4,18)
  for(let x of [15,23]){o('#ba4e48',x,8,5,4);o(sun,x,7,3,2)}
 }
 function iPink(x){return x===12?'#f9dfb4':'#e89081'}
 c.className='shopItemArt';return c
}
