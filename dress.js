import {ironCrosses,dagger} from './finery.js'
import {paper} from './art.js'
import {paintKonstantinHead} from './face.js'
// Full-length plate. Keep the portrait's native pixel size and the same facial controls.
export function dress(q={name:'Calm'},pose='still',item='',outfit={}){
 const pen=paper(202,364),{c,g,f,b,l,p,o}=pen
 const ink='#10111b',hem='#171924',dark='#1f202c',coat='#282b38',mid='#383c4b',rim='#51566a',blue='#8391a6',ivory='#fff9e4',grey='#aab1c3',white='#fffef1',shade='#d8d8d5',brass='#a45d2d',gold='#e9ab51',sun='#ffe89d',red='#a54a3c'
 function stud(x,y,r=3){
  o(ink,x,y+1,r);o(brass,x,y,r);o(gold,x,y-1,r-1)
  b(sun,x-1,y-r+1,2);b(brass,x,y-1);b(sun,x,y+1,2)
 }
 function crown(x,y){
  b(gold,x-4,y-4,9,4);b(sun,x-4,y-1,9);b(gold,x-1,y-7,3,6);b(sun,x,y-9,1,5);b(sun,x-1,y-8,3)
  for(let d of [-1,1]){p(gold,x+d,y-6,x+d*4,y-5,x+d*4,y-3);b(brass,x+d*2,y-4,1,3);b(sun,x+d*4,y-5)}
 }
 function glove(x,y){
  f(ink,x-7,y-3,x+7,y-3,x+9,y+11,x+4,y+15,x+3,y+22,x-3,y+24,x-8,y+18,x-9,y+10)
  const grey=shirt?"#d99272":"#aab1c3",ivory=shirt?"#ffdbaf":"#fff9e4",white=shirt?"#fff3cf":"#fffef1"
  f(grey,x-6,y-1,x+6,y-2,x+7,y+11,x+3,y+13,x+2,y+21,x-2,y+22,x-6,y+17,x-7,y+9)
  f(ivory,x-5,y-1,x+5,y-1,x+6,y+10,x+4,y+12,x+2,y+9,x+1,y+18,x-1,y+21,x-5,y+15)
  p(white,x-4,y+1,x-4,y+9,x-1,y+16);p(grey,x+4,y+6,x+1,y+10,x+2,y+14)
  for(let d of [0,3])l(grey,x-4+d,y+13,x-2+d,y+19)
 }
 const rows=[104,124,144,164,184]
 const whiteTrousers=outfit.trousers==='white', short=outfit.coat==='jackett'
 const shirt=outfit.coat==='shirt',gear=shirt?'none':outfit.gear??'sabre', promoted=outfit.rank==='Oberleutnant zur See'
 const cloth=[dark,mid,rim,coat,hem].map((color,i)=>whiteTrousers?['#d3cdb6','#e9e1c8','#fcf3d8','#ded8c0','#bcb9ad'][i]:color)
 // Black dress shoes and a pair of pressed trousers.
 f('#08090c',57,328,84,329,84,347,79,353,51,357,39,354,38,349,43,344,54,338)
 f('#181a20',57,335,79,334,76,343,66,343,50,352,40,351,44,347)
 p('#73707a',43,348,50,345,53,345);p('#4c536a',41,353,49,354,77,349)
 f('#08090c',99,332,125,330,129,342,135,349,134,355,131,358,106,358,101,354)
 f('#181a20',102,336,120,334,124,343,132,350,125,348,109,350,104,354)
 p('#686777',110,346,119,344,127,346);b('#575969',106,354,23)
 f(ink,55,160,115,161,118,238,120,265,121,304,126,333,120,339,99,340,95,336,91,280,88,231,85,280,86,317,84,337,77,342,55,339,52,335,55,309,56,278,58,246)
 f(cloth[0],59,163,91,166,90,188,85,242,83,291,84,317,83,335,74,339,54,335,57,305,58,270)
 f(cloth[1],59,214,81,210,71,259,75,268,70,264,65,316,80,324,68,324,58,333,62,305,61,284,58,273)
 f(cloth[2],62,220,70,215,64,265,74,273,61,267)
 p((whiteTrousers?'#efe8d2':'#414653'),68,239,67,269,65,301,65,322);p(cloth[4],58,279,61,274,73,278);p(ink,73,333,80,330,84,329)
 f(cloth[3],87,169,113,163,119,283,121,307,125,331,118,336,101,337,97,331,94,283)
 f(cloth[0],91,220,101,214,103,265,97,271,105,268,106,319,114,330,99,328)
 f(cloth[1],101,212,108,207,115,263,109,257,118,280,118,308,111,295,111,324,108,320)
 p(cloth[2],104,222,109,265,114,310);p(cloth[4],98,275,107,268,118,267);p(ink,121,322,108,327,100,332)
 // One continuous front from lapel to skirt. The vent is turned inward at
 // the wearer's knee. Shading on the trousers follows the actual curved hem.
 if(shirt){
  // Gathered shirt meets the high trouser waistband. A white placket
  // continues directly from the original collar into the front.
  f(ink,49,79,63,70,85,61,105,67,123,78,125,103,115,130,119,138,115,157,56,157,53,143,57,132,50,107)
  f(shade,51,80,69,69,87,64,121,78,122,103,112,130,117,138,113,155,58,154,55,143,59,132)
  f(ivory,54,80,73,67,87,69,105,69,117,78,113,109,109,128,114,135,101,143,87,145,67,142,61,135,66,137,59,129)
  f('#c4c4c4',58,110,70,120,62,116,65,132,74,140,59,133)
  f('#c4c4c4',115,104,111,133,96,139,105,131,102,132)
  p(white,69,83,75,104,75,125);p(grey,83,77,84,121,83,146)
  p(shade,90,77,90,140);b(white,85,81,4,61)
  for(let y=86;y<144;y+=14){o('#a5adb5',87,y,2);o(ivory,87,y-1,1)}
  // Creased trousers and the fly.
  f(ink,54,143,84,146,117,143,117,171,55,171)
  f(ink,54,154,116,154,118,204,114,207,58,208,55,205)
  f(cloth[0],56,145,85,148,115,145,116,206,88,210,85,222,58,225)
  f(cloth[3],86,150,115,148,116,206,113,226,91,225,87,212)
  f(cloth[1],56,158,84,159,83,203,70,213,61,216,59,204)
  f(cloth[0],61,180,82,165,83,210,75,213,68,204,62,206)
  f(cloth[1],59,198,67,184,62,207,75,204,69,221,58,226)
  f(cloth[1],102,170,113,196,114,221,104,201)
  p(cloth[2],62,193,62,215,68,223);p(cloth[4],88,195,92,205,89,222)
  p(ink,55,167,56,203,56,220);p(ink,116,166,116,200,117,221)
  f(cloth[1],102,195,108,215,115,242,109,237,105,213)
  p(cloth[0],89,200,88,220,89,231);p(cloth[4],87,200,87,218,88,229)
  f(cloth[0],56,159,85,162,116,159,116,173,110,167,90,165,88,199,84,198,83,166,57,163)
  p(cloth[4],56,157,86,160,115,157);p(cloth[4],84,161,84,187,88,194)
  p(cloth[0],74,167,70,184,58,198);p(cloth[1],109,168,111,195,118,206)
  p(cloth[2],58,147,85,150,114,147)
  for(const x of [63,104])b(cloth[1],x,147,3,14)
  o(cloth[4],86,155,3);o(cloth[2],86,154,2)
 }else{
 const end=short?220:261,lo=short?46:43,hi=short?125:129
 for(let i of [-1,1]){
  const left=i<0?57:90,right=i<0?86:117,y=end+(i<0?-3:0)
  f(whiteTrousers?'#948d80':'#151721',left,y-8,right,y-9,right,y+5,left+1,y+10)
  f(whiteTrousers?'#bfb6a1':'#242735',left+2,y+6,right-1,y+3,right-5,y+9,left+2,y+14)
 }
 f(ink,48,79,62,70,85,61,105,67,124,78,127,88,117,113,115,135,116,150,119,177,hi,end-9,hi-3,end-4,100,end+1,90,end-1,86,end-4,80,end-2,lo+3,end-6,lo,end-10,53,166,55,141,53,120,51,116)
 f(coat,50,80,67,69,91,64,117,74,125,87,115,113,113,135,114,151,117,177,hi-2,end-10,hi-4,end-6,100,end-1,92,end-3,86,end-7,79,end-4,lo+4,end-8,lo+2,end-11,55,167,57,142,55,121,53,113)
 f(dark,49,84,60,88,65,127,61,145,60,160,lo+10,end-9,lo+3,end-10,57,149)
 f(mid,66,105,82,122,79,136,72,141,65,139,74,135)
 f(dark,109,92,122,81,111,140,114,169,104,141,102,131)
 f(mid,108,111,120,99,108,126,97,134,104,116)
 f('#313545',63,143,74,137,76,160,71,177,74,end-15,60,end-9,64,184)
 f('#393e4e',63,152,67,145,65,177,55,end-18,59,195)
 f('#1a1c28',91,142,102,135,106,157,hi-8,end-7,96,end-4,96,181)
 f('#303343',104,148,112,152,hi-6,end-18,hi-17,end-41,109,171)
 if(short){
  // The outer front overlaps the left-hand button column all the way to the hem.
  f(ink,47,202,125,202,125,213,120,217,92,220,69,220,48,216,46,212)
  f(coat,49,201,123,201,123,213,118,215,90,218,69,218,50,214,48,212)
  p(mid,52,213,68,215,85,215,105,214,118,213)
  p(ink,68,122,68,218);p(mid,69,122,69,216)
 }else{
 // Offset overlap continues down the unbroken skirt.
 f(ink,46,245,125,245,129,252,126,257,100,262,68,262,46,256,43,251)
 f(coat,47,244,124,244,127,251,125,255,100,260,68,260,47,254,45,250)
 p(mid,50,252,67,256,99,257,123,254)
 if(gear==='none'){
  p(mid,61,132,67,139,80,142);p(dark,90,142,105,139,112,135)
  p('#3b3f4f',63,143,73,146,80,146)
 }
 p(ink,68,124,68,143,66,200,65,260)
 p(mid,69,124,69,143,67,200,66,259)
 }
 }
 // Far and near sleeves with the small crown on the outer seam.
 for(let d of [-1,1]){
  g.save();g.translate(86,0);g.scale(d,1)
  f(ink,32,75,39,78,44,85,47,98,53,123,52,140,48,176,30,174,31,153,34,127,31,109,29,92)
  if(shirt){
   f('#c7c8c9',34,78,39,81,43,88,51,124,50,138,46,173,32,171,33,153,36,126,32,103,31,90)
   f(ivory,34,78,39,81,43,88,51,124,45,122,50,132,44,129,45,134,47,135,41,162,35,161,37,139,40,129,36,116)
   p('#aab2c0',48,127,42,123,37,124);p('#b1b9c6',38,135,43,139,47,141)
   p(white,37,84,43,100,46,115)
   f(grey,33,163,47,165,45,180,31,178);f(white,34,165,46,166,45,179,33,177)
   b('#acb3bd',43,173,2,2);g.restore();continue
  }
  f(coat,34,78,39,81,43,88,51,124,50,138,46,173,32,171,33,153,36,126,32,103,31,90)
  f(mid,38,81,43,91,50,124,45,119,47,128,41,122,45,136,39,152,36,154,37,136,39,126,36,118)
  f(dark,33,102,38,115,46,124,36,122,36,130,43,136,36,134,33,155,34,130)
  p(rim,40,90,44,104,46,116);p(rim,44,123,49,129,47,144);p(hem,34,142,37,136,43,135)
  f(grey,32,170,47,173,45,180,31,178);f(white,37,172,46,173,45,179,37,177)
  if(promoted){f(gold,32,160,48,162,48,165,32,163);p(sun,39,161,47,162)}
  else{f(gold,32,161,48,163,48,165,32,163);p(sun,39,162,47,163)}
  crown(44,158);p(ink,32,169,46,171);g.restore()
 }
 if(!shirt){
 // One pair of boards fitted to the long coat.
 if(!short)for(let d of [-1,1]){
  // Black base, a black-white-red keeper tucked under the outer edge.
  for(let j=0;j<7;j++)l([ink,white,grey,'#998b76',grey,ink,hem][j],86+d*38,77+j,86+d*21,68+j)
  stud(86+d*22,70,2)
  for(let j=0;j<6;j++){
   const x=86+d*(31+j),y=79+Math.round(j/2)
   b([ink,ivory,red,red,ivory,ink][j],x,y,1,4);b(ink,x,y+4)
  }
  if(promoted){const x=86+d*30,y=74;b(brass,x-1,y-1,3,3);b(sun,x-2,y,5);b(gold,x,y-2,1,5)}
 }
 // The visible first pair is free. The right lapel rolls down to the second hole.
 const roll=rows[1]
 f(ink,71,65,60,77,65,80,56,80,63,88,79,98,86,89)
 f(mid,71,67,62,77,69,81,59,81,66,88,79,96,84,89)
 p(rim,63,77,69,81,60,81,78,95)
 f(ink,100,64,113,76,108,80,117,78,114,84,89,roll-21,68,roll+1,82,95,87,85)
 f(mid,100,67,111,76,104,81,115,80,111,85,88,roll-22,71,roll-4,83,96,88,86)
 p(rim,109,77,104,81,114,80,88,roll-22,71,roll-4)
 p(dark,97,86,103,84);p(rim,71,68,75,78,84,89);p(ink,100,66,95,78,87,87,82,96,70,120);p(mid,83,96,80,102,76,111)
 for(const x of [67,106]){b(brass,x-2,79,5,2);b(gold,x-1,80,4);b(sun,x-1,80,2)}
 }
 // Neck, starched collar and bow. The head is registered directly above the collar.
 f(ink,72,62,81,54,96,54,102,64,99,72,87,88,72,70)
 f('#d57860',77,56,96,55,97,65,88,71,77,64)
 f('#ffdab0',80,58,94,58,95,64,89,69)
 f(grey,74,61,87,69,97,61,99,69,88,87,86,87,74,69)
 f(ivory,75,63,87,70,97,63,98,69,88,86,86,86,75,69)
 p(shade,87,74,87,81,88,83)
 f(ink,75,67,86,69,98,66,97,74,94,73,92,76,87,74,80,76,79,73,75,72)
 b(mid,79,70,5,3);b(rim,85,70,4,3);b(mid,90,69,5,3)
 g.save();g.translate(42,0)
 paintKonstantinHead(pen,q.name,q.v,pose,outfit.cap,outfit.ribbon)
 g.restore()
 if(!shirt){
 if(short){
  for(const x of [50,104]){
   boxFlap(x,rows[4]-4)
  }
  function boxFlap(x,y){b(ink,x,y,17,9);b(coat,x+1,y+1,15,6);b(mid,x+1,y+1,15)}
  f(white,103,119,109,114,112,115,115,113,116,116)
  p(ink,102,119,116,116,116,121,102,124,102,119)
  p(mid,103,120,115,117)
 }
 ironCrosses(pen,outfit,rows[1])
 for(const [i,y] of rows.entries()){
  if(i)b(ink,71,y,10)
  stud(73,y);stud(98,y)
 }
 }
 // Silver-white woven Feldbinde, two grey threads and a red thread.
 if(!short&&gear!=='none'){
 f(ink,56,138,72,140,91,141,115,138,115,151,98,154,75,154,55,151)
 for(let x=57;x<=114;x++){
  const y=139+Math.round(2*(1-Math.abs(x-85)/30))
  const depth=(x<61||x>110)?10:11
  b(x%3?shade:grey,x,y,1,depth);b(white,x,y,1,2);b(ivory,x,y+2,1,6)
  if(x%3!==1){b(blue,x,y+3);b('#bf7866',x,y+6);b(blue,x,y+8)}
 }
 for(let x of [61,66,101,106]){b(blue,x,141,3,10);b(white,x+1,141,1,9)}
 o(hem,85,148,9,8);o(brass,85,147,9,8);o(sun,85,147,8,7);o(brass,85,147,7,6);o(gold,85,147,6,5)
 p(brass,80,148,82,150,85,151,89,149,90,147);b(sun,85,144,1,7);b(sun,81,146,9);b(brass,83,143,4);b(sun,84,142,3)
 }
 if(short&&['sabre','dagger'].includes(gear)){
  for(const [x,X,Y] of gear==='dagger'?[[108,143,223],[117,147,241]]:[[108,146,171],[118,152,205]]){
   p(ink,x,218,x+7,226,X,Y);p(gold,x,217,x+7,225,X,Y-1)
  }
 }
 if(gear==='dagger'){g.save();if(short)g.translate(10,45);dagger(pen,short);g.restore()}
  glove(47,176)
 // Two slings, black scabbard, gilt mounts, ivory grip, lion pommel and knot.
 if(gear==='sabre'){
 if(!short){
 p(ink,105,151,114,188,135,177);p(gold,106,152,115,186,134,176)
 p(ink,111,152,126,211,144,206);p(gold,112,153,127,209,144,205)
 }
 // A sheared scabbard, rasterized in whole rows so the gilt bands stay sharp.
 {
 const blade=paper(42,216),{b,p,l,f,o}=blade
 blade.g.translate(15,35)
 f(ink,-5,-4,5,-3,5,93,4,140,2,175,-2,177,-5,174,-3,123)
 f('#34313c',-3,2,2,2,3,90,1,145,0,167,-2,150)
 p('#616171',0,12,1,95,0,133)
 for(let [y,h] of [[1,15],[35,9],[151,23]]){
  b(brass,-4,y,9,h);b(gold,-3,y+1,7,h-2);b(sun,-2,y+1,2,h-2)
  for(let j of [y+2,y+h-3])b(brass,-3,j,7)
  if(y<50){o(brass,-6,y+4,3);o(sun,-6,y+4,2);o(ink,-6,y+4,1)}
 }
 o(brass,-1,174,4,2);b(sun,-3,173,4)
 b(ink,-5,-28,10,29);b(gold,-4,-27,8,27);b(ivory,-2,-24,6,20)
 for(let i=-22;i<-4;i+=4)l('#b89f73',-2,i,3,i-1)
 p(ink,-1,-27,9,-26,13,-20,13,-6,10,-1,6,1,-11,1)
 p(gold,-1,-26,8,-25,11,-20,11,-7,7,-3,-10,-2)
 p(sun,7,-24,10,-20,10,-8,8,-6)
 o(brass,-1,-28,6,5);o(gold,0,-29,5,4);b(sun,-3,-32,5,2);b(gold,3,-29,5,4);b('#557664',2,-30,2,2)
 o(brass,1,-2,8,6);o(gold,1,-3,7,5);p(sun,-3,-3,1,0,5,-3);b(sun,1,-7,1,8);b(sun,-1,-5,5)
 p(blue,10,-19,16,1,16,30);p(ivory,11,-19,17,1,17,30);p(gold,12,-19,18,1,18,30)
 o(gold,17,31,3);f(grey,14,33,20,33,22,44,17,46,12,44);b(white,15,34,3,10);b(gold,13,43,8)
 for(let y=0;y<216;y++)g.drawImage(blade.c,0,y,42,1,(short?137:117)+Math.round((y-35)*(short?.16:.25)),131+y,42,1)
 }
 if(short)glove(124,176);else{
 // The left glove steadies the scabbard in front of the lower mount.
 f(ink,115,174,131,175,142,182,139,195,133,195,124,190,116,189)
 f(grey,116,175,130,176,140,183,138,193,133,193,125,188,117,188)
 f(ivory,118,175,129,177,139,182,136,191,131,189,126,185,119,187)
 for(let y of [182,185,188])l(grey,132,y,139,y+2)
 p(white,120,177,125,177,131,180)
 }}else glove(124,176)
 if(item){
  g.save();g.translate(10,1)
  if(item=='book'){
   f(ink,15,183,44,176,51,209,21,217);f('#92432f',17,184,43,178,49,208,22,215)
   p(gold,22,185,41,180,47,207,24,213,22,185);b(ivory,30,192,9,5);b(gold,33,199,3,5)
  }else if(item=='camera'){
   p(ink,20,195,33,179,49,194);b(ink,17,191,35,22);b('#824737',20,193,30,17);o(gold,34,202,8);o(ink,34,202,6);o(rim,33,201,3);b(white,32,199,2,2)
  }else if(item=='cup'){
   o(gold,22,192,15,10);o(ivory,22,191,14,10);o('#ad6744',22,188,13,5);o(shade,36,192,5);o(ivory,36,192,3)
  }else{b(ink,15,182,20,29);b('#834332',16,183,18,26);b('#ffd482',16,191,18,13);b(red,19,194,12,7)}
  o(shade,36,185,6,4);o(ivory,37,184,5,4)
  g.restore()
 }
 return c
}
