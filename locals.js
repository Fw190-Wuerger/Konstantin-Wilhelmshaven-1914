// The same colours and identifying details travel from the quay into conversation.
const ink='#282032',cream='#fff0cc',peach='#ffcca1',rust='#b56b55',gold='#ebb454',white='#fff9e6'
const persons={
 visitor:['lady','#496359','#859174','#5b4037','#a16c41','#684e47','#ded1ae',1,3],
 traveller:['lady','#64425a','#99697e','#413441','#856550','#545447','#704960',2,3],
 porter:['worker','#364d58','#65777c','#654438','#826556','#464856','#362c31',3,2],
 clerk:['worker','#5e4739','#93684c','#44352e','#916c56','#574036',null,1,2],
 retiree:['worker','#424341','#716858','#89817e','#dad6c9','#907561','#453e3b',3,2],
 // Clothing family, coat, lapel, hair, highlights, eyes, headwear, jaw, eye height
 cafe:['lady','#924032','#c9623b','#823325','#ca6a3a','#698651','#fff3d7',1,5],
 stamp:['lady','#5f416a','#906080','#382536','#714151','#814427','#b485a6',0,4],
 tram:['lady','#283850','#4d6373','#6e5040','#aa8461','#34636a','#24374f',2,3],
 sailor:['sailor','#e2e0da','#8aabbc','#9c4d2d','#e08648','#457991',cream,0,5],
 boat:['sailor','#e2e0da','#8aabbc','#342631','#745644','#537777',cream,3,2],
 fish:['worker','#385654','#638680','#68616a','#c4bbb2','#3a4c61','#334369',3,3],
 news:['worker','#5c473f','#a57146','#ac6b30','#ecb75f','#558259','#954339',0,5],
 crane:['worker','#315965','#528181','#3c2831','#6c4640','#805442','#615054',3,3],
 books:['worker','#53414c','#906353','#847982','#ded1bd','#483f55',null,1,3],
 music:['worker','#2c353e','#49556a','#51302c','#995439','#356088',null,1,4]
}
export const cast={}
for(const [name,[type,a,b,hair,hl,eye,hat,jaw,size]] of Object.entries(persons))
 cast[name]={type,coat:[a,b],hair,hl,eye,hat,jaw,size}
export function localHead({b,l,o,p,f},id,style,mode,pose){
 const {hair:h,hl,eye,hat,jaw:j,size}=style
 const grin=mode=='Happy',hard=mode=='Focused',specs=id=='books'||id=='news'
 const tanned=['fish','crane','boat'].includes(id),base=tanned?'#e59468':peach,lit=tanned?'#ffc18a':'#ffe5bc'
 // Hair behind the ear.
 o(ink,41,31,24,22);o(h,41,31,23,21)
 if(id=='cafe'){o(ink,18,26,10,11);o(h,18,26,9,10);p(hl,11,27,14,21,19,19)}
 if(id=='stamp'){o(h,28,42,13,15);o(h,59,43,9,12)}
 if(id=='tram'){
  for(let k=0;k<5;k++){o(ink,23-k%2*3,47+k*5,5);o(h,23-k%2*3,47+k*5,4);b(hl,22-k%2*3,45+k*5,4,2)}
  b(gold,20,70,6,2);f('#24374f',27,64,45,76,59,62,59,78,44,86);b(gold,45,79,3,4)
 }
 if(id=='news')f('#8c3529',25,63,47,73,60,65,54,77,40,81)
 if(id=='music'){f('#792e37',35,66,45,70,55,65,54,74,46,72,37,75);b(gold,44,69,3,3)}
 if(id=='fish'){f('#ae5738',27,59,42,67,57,61,54,73,39,77,27,71);l('#efac57',30,69,41,73)}
 f(ink,26,24,60,22,65,33,64,47,60,53+j,52+j,61,42-j,61,28-j,51,23,40)
 f(rust,27,25,60,23,64,33,63,46,59,53+j,51+j,60,42-j,60,29-j,51,24,40)
 f(base,29,25,59,25,63,34,62,46,58,52+j,51+j,59,43-j,59,30-j,50,27,40)
 f(lit,36,30,58,30,62,37,61,47,56,54,49,58,42,56,35,47)
 o(rust,27,43,4,5);o(base,27,42,3,4);p(rust,26,42,28,41,29,44)
 let height=style.type==='sailor'?2:size-(grin?1:0)
 for(let [x,w,d] of [[39,5,-1],[57,4,1]]){
  let y=43-height,lope=hard?2:id=='books'||id=='music'?-2:0
  p(h,x-w*d,35+lope,x,33,x+w*d,34)
  if(j>=2)l(h,x-w,35,x+w,34,2)
  if(pose=='blink'||pose=='grin'&&grin)p(ink,x-w,41,x,grin?39:43,x+w,41)
  else{
   if(style.type==='sailor'){p(rust,x-4,43,x,44,x+3,42);b(ink,x-2,40,3,2);l(h,x-4,39,x+3,40);continue}
   b(white,x-w+1,y+1,2*w-1,height)
   b(ink,x-1,y+1,5,height);b(eye,x-1,y+2,4,height-1)
   if(height>=3)b(white,x,y+1)
   p(ink,x-w,y+1,x,y,x+w,y+1)
   if(j<2)b(h,x+d*w-1,y+1,3)
  }
  if(grin)o('#f79c7a',x,46,4,1)
  if(id=='sailor'||id=='news')for(let i=0;i<3;i++)b('#b1694d',x-3+i*2,45+i%2)
  if(specs){
   let y=id=='books'?43:41,r=id=='books'?6:7
   p(ink,x-r,y-3,x-3,y-r,x+3,y-r,x+r,y-3,x+r,y+3,x+3,y+r,x-3,y+r,x-r,y+3,x-r,y-3)
   l(white,x-4,y-3,x-2,y-5);b(ink,39+r,y-1,18-2*r);l(ink,27,40,39-r,y)
  }
 }
 p(rust,50,42,53+j,47,50,48);b(lit,50,45,2,2)
 if(grin)p('#954f44',42,51,46,54,51,54,55,51)
 else p('#954f44',44,53,51,53,54,hard?54:52)
 if(pose=='speak')b('#9d4a46',46,52,6,3)
 if(id=='fish'){
  f(h,29,42,39,53,47,56,55,55,63,47,61,57,53,65,43,65,32,56)
  f(hl,31,47,42,56,53,58,61,53,57,60,52,63,49,61,45,63,36,56)
  l(h,40,55,44,59);l(h,55,56,53,60)
 }
 if(['fish','music','boat'].includes(id)){
  let m=id=='music'?1:3
  for(let i of [-1,1]){
   f(h,49,49,49+i*5,49,49+i*10,51+m,49+i*12,50,49+i*10,54+m,49+i*5,52,49,51)
   l(hl,49+i*2,50,49+i*6,51)
  }
 }
 if(id=='crane'){b(h,27,30,5,14);b(hl,28,32,2,7);p('#a34c43',35,31,40,36);p(rust,31,49,36,52)}
 // Distinct silhouettes at dialogue scale.
 if(id=='books'||id=='music'){
  o(ink,40,21,24,13);o(h,40,21,23,12)
  f(h,18,22,21,36,26,38,35,23,49,20,56,26,64,32,64,21)
  if(id=='books'){
   o(hl,27,21,10,10);o(hl,44,15,13,6);o(hl,57,19,6,6)
   f(base,33,25,42,18,55,21,60,30,36,32)
   p('#e4a27e',40,27,50,26,55,27);b(hl,26,29,4,9);b(hl,33,33,12,3);b(hl,52,33,10,3);b(hl,42,32,4,2);b(hl,51,32,4,2)
  }else{
   f(h,22,29,24,12,48,6,66,12,62,20,67,18,61,27,45,24,39,29,40,24,29,34)
   p(hl,25,23,38,14,51,12,57,14);p(hl,31,23,44,17,56,17);b(h,26,27,5,12)
  }
 }else if(id=='cafe'||id=='stamp'){
  for(let i=0;i<4;i++){o(h,28-i%2*3,29+i*6,6,6);p(hl,25,28+i*6,27,30+i*6,31,30+i*6)}
  f(h,26,23,59,22,62,31,55,30,46,25,44,31,40,29,33,34,28,37)
  if(id=='cafe'){o(ink,41,17,20,11);o(hat,41,17,19,10);b('#decdaf',23,21,36,4);o('#ba4333',22,22,6);o(gold,23,22,3);p(hl,32,29,40,26,43,22)}
  else{
   o(ink,43,18,24,14);o(hat,43,17,23,12);b('#684267',20,17,46,7)
   f(ink,8,24,52,20,78,22,80,25,53,26,13,30)
   f(hat,9,24,54,21,77,23,49,24,12,29)
   for(let i=0;i<5;i++)o(cream,22+Math.round(5*Math.sin(i*1.26)),19+Math.round(5*Math.cos(i*1.26)),3)
   o(gold,22,19,3);o(gold,28,49,2)
  }
 }else if(id=='tram'){
  f(h,24,24,61,18,65,34,47,26,32,35,29,42)
  o(ink,43,15,27,11);o('#384962',43,15,26,10);b(hat,20,17,47,8);b(gold,21,22,45);o(gold,50,17,4);b(hat,48,16,5,2)
  f(ink,24,25,65,23,74,26,60,29,40,29)
 }else if(id=='fish'){
  o(ink,41,15,27,13);o(hat,41,15,26,12);b(ink,14,19,55,10);b('#4e6084',15,20,53,8)
  for(let j=17;j<67;j+=4)b(hat,j,21,1,6)
  b(cream,53,22,9,4)
 }else if(id=='news'||id=='crane'){
  for(let i=0;i<5;i++){o(h,26+i*5,27,5,5-i%3);b(hl,24+i*5,28,3,2)}
  o(ink,40,18,29,12);o(hat,40,18,28,11)
  f(ink,15,22,60,19,74,23,69,26,43,28,18,26)
  f(hat,18,22,60,20,71,23,66,24,45,25,21,25)
  p(id=='news'?'#db8254':'#908075',20,17,36,9,46,9,59,17);b(gold,21,22,3,2)
 }else{
  f(h,22,21,57,17,64,32,52,27,44,28,34,25,28,38,24,38)
  if(id=='sailor')for(let i=0;i<4;i++){o(h,32+i*5,26-i%2,5,6);b(hl,30+i*5,27-i%2,3,2)}
 }
}

// Small matching silhouettes at harbour scale.
export function localDetails({b,p,o,l},id,style,side){
 const {hat,hair:h,hl}=style
 if(id=='cafe'){
  o(ink,26,12,5,6);o(h,26,12,4,5);o(hl,26,10,2)
  o(ink,17,7,10,5);o(cream,17,7,9,4);b('#d3bd9f',9,9,16,2)
  o('#bf3a32',25,10,3);o(gold,25,10,1)
 }
 if(id=='stamp'){
  o(ink,17,7,11,6);o(hat,17,7,10,5);b('#674064',7,7,20,4)
  b(ink,2,10,30,4);b(hat,3,10,28,3);o(white,24,9,4);o(gold,24,9,2)
  b(h,23,15,5,7);b(gold,25,22,2,2);b('#634768',12,29,10,6)
 }
 if(id=='tram'){
  for(let y=18;y<35;y+=3){o(ink,25+y%2,y,3);o(h,25+y%2,y,2);b(hl,24,y,2)}
  o(ink,17,7,13,6);o('#43516a',17,7,12,5);b(hat,6,8,22,4);b(gold,6,10,22)
  b(ink,4,12,23,2);o(gold,16,7,2);b(ink,15,7,3)
  b(hat,11,25,12,13);l(gold,12,25,22,36,2)
 }
 if(id=='boat'||id=='fish'){
  let x=side?10:17
  for(let i of [-1,1]){l(h,x,22,x+i*4,23,2);b(h,x+i*4,24,2);b(hl,x+i*2,22)}
 }
 if(id=='fish'){
  o(ink,17,9,13,8);o(hat,17,9,12,7);b(ink,4,9,26,6);b('#55698f',5,10,24,4)
  for(let x=6;x<29;x+=3)b(hat,x,10,1,4)
  b(cream,8,11,5,2)
  p(h,7,19,8,23,13,27,21,27,25,23,26,18);b(hl,11,24,12,3);b(h,14,26,6,2);b(hl,14,26,2)
  b('#ac513a',11,28,12,2);b(gold,12,29,9)
 }
 if(id=='crane'||id=='news'){
  o(ink,17,8,13,6);o(hat,17,8,12,5);b(ink,3,11,24,4);b(hat,4,11,22,2);b(gold,24,11,2)
  p(id=='crane'?'#917a6b':'#db7f58',8,8,14,4,19,4,23,8)
  if(id=='news'){
   for(let x of [12,21])p(ink,x-3,18,x-2,17,x+2,17,x+3,18,x+3,21,x+2,22,x-2,22,x-3,21,x-3,18)
   b(ink,15,19,4);b('#a34634',11,25,12,2);b('#ae5632',16,26,3,5)
  }else{
   b(h,23,14,4,8);b(h,8,16,6,2);b(h,18,16,5,2);l('#c88158',20,15,19,17)
  }
 }
 if(id=='sailor')for(let x of side?[8]:[10,19]){b('#b5684d',x,22);b('#b5684d',x+3,22)}
}
