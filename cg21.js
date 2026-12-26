// Nine original plates. The three narrative beats are separate compositions,
// with motion confined to the environment, the gaze and small detail.
import {paper} from './art.js'
import {portrait} from './face.js'
const ink='#1a2035', blue='#282b38',lapel='#383c4b', shine='#73829a', bone='#fff3d6', gilt='#e6ad5e',edge='#975a4a', warm='#db906f', hand='#ffdeb4', straw='#f0ce8e'
function bands({b},...lines){
 for(let i=0;i<lines.length;i+=2)b(lines[i+1],0,lines[i],192,(lines[i+2]??112)-lines[i])
}
function sparkle({b},x,y,col=bone){b(col,x-2,y,5);b(col,x,y-2,1,5)}
function gull({p},x,y,w,c){p(c,x-w,y-1,x-3,y-1,x,y+1,x+3,y-2,x+w,y-3)}
function bust({g,outfit,t,beat},x,y,w,values,pose='still',bare=false){
 const v=values.slice();if(outfit.subdued){v[0]=Math.min(v[0],3);v[3]=2;v[4]=-2;v[5]=Math.min(v[5],1);v[7]=1}
 if(pose==='still'&&Math.abs(t-(beat===1?.39:.67))<.05)pose='blink'
 const cap=bare?'none':outfit.cap
 const c=portrait(v[5]>2?'Shy':outfit.subdued?'Sad':'Calm',v,pose,'hero',{...outfit,cap})
 g.drawImage(c,x,y,w,Math.round(w*94/88))
}
function skyline({b,f,p,o},base,col,roof,light,snow=false){
 for(let j=0;j<14;j++){
  const x=j*15-4,y=base-6-j*19%14
  b(col,x,y,15,base-y);f(roof,x-2,y,x+5,y-7,x+10,y-7,x+16,y)
  b(roof,x+11,y-8,2,6)
  if(snow){p('#fef3df',x-2,y,x+5,y-7,x+10,y-7,x+16,y);b('#e7eced',x+10,y-9,4)}
  for(let i=0;i<3;i++)for(let k=y+2;k<base-2;k+=5){
   b(roof,x+2+i*4,k,3,4)
   if((i*5+k+j)%3)b(light,x+2+i*4,k,2,3)
  }
 }
}
function harbourLights(a,night=false){
 const {b,p,f,o,t}=a
 const steel=night?'#192740':'#647b88',glass=night?'#ffc480':'#f1ddba'
 skyline(a,68,night?'#293653':'#758c97',steel,glass)
 for(let x of [23,65,139,172]){
  p(steel,x-6,64,x-4,37,x+4,37,x+6,65,x-5,55,x+5,45,x-4,37)
  p(steel,x+6,64,x-4,46,x+4,37,x+23,48,x+3,41,x-14,48,x-9,40,x+1,38)
  b(steel,x+20,47,1,12);b(steel,x+19,58,3)
  b(glass,x,37,2,1)
 }
 b(steel,0,67,192,3)
 for(let i=0;i<78;i++){
  const y=70+i*17%41,x=(i*47+Math.round(t*5*(i%2?1:-1))+192)%192
  b(i%3?night?'#394969':'#95adb2':night?'#516985':'#bad0cd',x,y,2+i%11)
 }
 for(let x of [13,47,55,86,109,143,176])for(let j=0;j<10;j++){
  b(j%3===0?glass:night?'#c3896d':'#dad8be',x+(j*13%5)-2+Math.round(Math.sin(j*6+x+t*5)*2),69+j*2,1+(j*7+x)%5)
 }
}
function rail({b,p},y){
 b('#182336',0,y,192,9);b('#8d5b41',0,y+1,192,5);b('#d5a26a',0,y+1,192);b('#a06d53',0,y+3,192)
 for(let x of [13,54,132,181]){b('#152639',x,y+7,6,33);b('#61728a',x+1,y+7,1,33);b(ink,x-1,y+8,8,3);b(shine,x,y+8,6)}
}
// The forearms, elbows, back seam and shoulders share one contour.
export function backOfficer(a,x,y,scale=1){
 const {outfit}=a
 const q=paper(108,105),{b,p,o,f,l}=q
 f(ink,0,87,2,82,10,78,19,64,31,58,42,54,66,54,78,59,89,65,98,78,106,82,107,87,100,90,85,88,84,105,22,105,21,88,7,90)
 f(blue,2,87,4,83,11,79,20,65,33,59,43,55,66,56,77,60,88,66,97,79,105,83,105,86,100,88,83,86,82,105,24,105,22,86,9,88)
 f(lapel,8,88,19,66,33,60,45,58,53,61,78,60,88,66,101,89,92,84,83,73,81,85,79,74,65,66,36,66,28,73,26,85,20,79)
 f(ink,3,87,16,84,23,80,25,87,21,86,9,89);f(ink,84,80,94,84,105,86,99,89,85,87)
 p(shine,9,85,20,66,30,62);p(shine,76,61,87,66,97,83)
 p(ink,54,63,54,105);p(lapel,55,68,55,104);p(ink,25,68,23,76,24,84);p(ink,83,68,85,75,83,84)
 for(let d of [-1,1]){
  l(ink,54+32*d,65,54+17*d,58,4);l('#b4aa9c',54+32*d,66,54+17*d,59,2)
  p('#f1deac',54+32*d,65,54+17*d,58);b(gilt,54+20*d,60,2,2)
 }
 f(ink,37,50,71,50,72,61,65,64,45,64,36,60)
 f('#d3c3b2',39,51,68,51,70,59,65,61,44,61,37,58)
 // A silk knot beneath loose curls, with short turned ends.
 f('#171a29',40,49,51,54,68,49,65,64,53,59,42,63)
 p('#e7e1cc',42,58,54,56,65,59);b(ink,50,54,7,6)
 f('#573e3b',24,31,29,19,37,13,48,10,58,9,69,12,78,18,82,29,82,37,88,41,82,41,86,48,79,46,80,54,75,52,71,58,67,55,60,59,54,56,48,59,44,56,37,59,38,55,30,56,32,51,25,53,26,49,20,48,25,42,21,40,25,36)
 f('#ab815b',26,30,30,19,40,13,56,10,70,14,79,22,81,31,80,37,84,40,79,39,83,46,77,44,78,52,74,49,71,56,66,53,60,57,53,54,49,57,44,54,39,57,40,53,32,54,34,49,27,51,29,47,22,47,28,40,23,40,27,36)
 f('#dbb47a',28,30,31,21,42,14,55,12,68,15,77,23,79,31,77,39,73,36,77,46,72,43,73,49,68,46,70,53,62,50,61,54,53,49,48,53,45,48,39,53,40,49,34,52,36,45,29,49,31,44,25,46,30,40,26,38)
 f('#f4dca2',31,24,40,16,53,13,68,16,76,23,77,31,73,29,74,38,68,31,69,41,64,38,66,47,59,43,58,49,52,42,49,46,45,41,39,48,39,40,35,43,36,34,31,39,33,31,28,34)
 p('#ffefc3',30,26,37,19,48,15,60,15,69,18,74,23);p('#ffefc3',41,28,39,35,41,41)
 p('#a37856',41,37,46,43,47,48);p('#b68c61',59,37,60,43,63,47)
 if(outfit.cap!=='none'){
  const dark=outfit.cap==='blue'
  f(ink,20,14,25,9,40,5,53,3,68,4,83,9,87,14,85,20,80,24,79,29,28,29,27,23,22,20)
  f(dark?'#394767':'#d9cebb',22,14,26,10,39,6,54,4,68,5,82,10,85,14,84,19,77,23,28,23,23,19)
  f(dark?'#4e5d77':'#fff6dc',23,14,27,11,41,7,56,5,70,7,80,10,84,14,80,17,57,14,37,17,25,19)
  f('#111627',27,20,39,17,57,16,70,17,80,20,79,29,29,29)
  p('#464556',30,23,52,21,77,23);p('#646477',32,26,50,25,75,26)
 }
 a.g.drawImage(q.c,x,y,Math.round(108*scale),Math.round(105*scale))
}
function shower(a){
 const {b,f,p,o,t,beat,outfit}=a
 bands(a,0,'#617882',32,'#95a7a4',52,'#bac4b8',67,'#506e80')
 harbourLights(a)
 // Apron of wet pavement, puddles and reflected awning.
 f('#655a5b',0,77,192,88,192,112,0,112)
 for(let j=0;j<5;j++)p('#473f4b',0,81+j*9,192,92+j*9)
 for(let j=0;j<58;j++){let x=(j*13)%192,y=86+(j*19)%26;b(j%4?'#8399a1':'#b1bdbe',x,y,2+j%10)}
 for(let i=0;i<90;i++){let x=(i*73)%194,y=(i*47+Math.round(t*71))%104;p(i%3?'#b8cfce':'#dfdfcc',x,y,x-2,y+5)}
 for(let i=0;i<5;i++){let x=12+i*39,y=92+i*11%18,r=(i+Math.round(t*7))%6;p('#bbcccc',x-r,y,x,y+1,x+r,y)}
 b('#302938',4,0,7,112);b('#765343',5,0,2,112)
 b('#2d3343',175,0,8,112);b('#935e48',176,0,2,112)
 p('#493b42',10,44,36,16,12,16,12,36,27,18)
 for(let j=0;j<13;j++){
  const x=j*16-8,y=12+Math.floor(j*.5),col=j%2?'#7f4249':'#d8b89b'
  o('#4e3741',x+8,y+1,8,6);o(col,x+8,y,8,6);b(col,x,0,16,y)
  b(j%2?'#9c5555':'#ffdab1',x,y-2,16,2)
  if(j%4===1){let h=Math.round((t*30+j*7)%19);b('#dce5df',x+7,y+7+h,2,3)}
 }
 // Warm window at the left edge.
 b('#412d36',0,16,31,96);b('#a56840',3,19,25,69);b('#f6bd72',5,21,21,58)
 b('#ffe8a8',6,23,7,56);b('#583736',15,20,2,61);b('#583736',3,44,25,3)
 p('#cd9655',3,110,3,91,26,91,26,110)
 bust(a,35,14,94,[beat===1?3:4,beat===2?2:-1,beat===1?-1:0,1,0,1,0],beat===1?(t<.45?'cuff':'still'):'still')
 if(beat<2&&outfit.cap!=='none'){let y=43+(beat?Math.round(t*51):0);b('#b8d6e6',109,y,2,4);b('#effff3',110,y+3)}
 b('#2745671b',0,0,192,112)
 for(let j=0;j<4;j++){let x=137+j*12,y=22+Math.round((t*53+j*31)%78);p('#dbeafa',x,y,x-3,y+9)}
}
function fog(a){
 const {b,p,f,o,beat,t}=a
 bands(a,0,'#9babaf',12,'#b6c6c6',25,'#c7d2ce',52,'#d6d9ca',63,'#7e9a9e',79,'#65838e')
 harbourLights(a)
 // The white harbour light disappears into the second bank.
 f('#566c77',142,64,147,31,158,31,163,64);f('#f0dfc4',144,64,149,32,155,32,158,64)
 b('#a15a4c',146,43,13,8);b('#283848',143,30,18,3);b('#495764',146,22,12,9);b('#ffdc96',148,23,8,6)
 f('#3d5966',142,22,149,17,156,17,162,22);b('#435b67',152,13,1,5)
 b(beat===1?'#d1dcd9eb':'#d1dcd992',0,0,192,83)
 for(let j=0;j<9;j++){let x=(j*63+Math.round(t*16))%240-20;o('#dae1d952',x,41+j*3,31,4)}
 b('#ebede539',0,4,192,108)
 rail(a,91)
 if(beat<2)backOfficer(a,27,9,1)
 else bust(a,28,0,109,[4,2,0,1,0,1,0])
 // Ship's rigging frames the negative space, leaving the horizon open.
 p('#4f6570',1,108,39,0);p('#485764',0,104,36,0)
 p('#5a6974',171,0,192,98);b('#20394b',7,0,3,112)
 if(beat!==1)sparkle(a,151,26,'#fff6db')
}
function bridge({p,f,b},x,y,w,c,r){
 let u=n=>x+Math.round(w*n/100),h=Math.round(w*.19)
 for(let n of [16,84]){
  f(c,u(n-4),y+7,u(n-2),y-h,u(n+2),y-h,u(n+4),y+7)
  b(r,u(n-2),y-h+3,2,h-1);b(c,u(n)-4,y-h-1,8,2)
 }
 p(c,u(0),y-2,u(100),y-2);p(c,u(0),y,u(100),y)
 p(c,u(16),y-h,u(32),y-h*.47,u(48),y-h*.37,u(49),y-1,u(16),y-h*.3,u(0),y)
 p(c,u(84),y-h,u(68),y-h*.47,u(52),y-h*.37,u(51),y-1,u(84),y-h*.3,u(100),y)
 for(let n=21;n<84;n+=6)p(c,u(n),y-1,u(n),y-h*(n<32||n>68?.43:.31))
}
function sketch(a){
 const {b,f,p,o,l,t,beat}=a
 bands(a,0,'#64a7bb',9,'#96c5ca',18,'#dbd9bf',32,'#457e91',45,'#375e71',60,'#70533e')
 for(let x of [10,59,147]){o('#f5ebca',x,10,18,3);o('#f5ebca',x+11,8,8,4)}
 skyline(a,36,'#8c735e','#605866','#f3c981')
 for(let j=0;j<45;j++)b(j%3?'#7eaeb3':'#e1d6a8',(j*53+Math.floor(t*6))%192,38+j*11%22,3+j%12)
 bridge(a,37,31,120,'#344355','#879393')
 gull(a,25+Math.round(t*5),12,6,ink)
 // Varnished bench slats and dark knees under the book.
 for(let j=0;j<5;j++){b('#352a31',0,60+j*13,192,3);b('#c07c4d',0,63+j*13,192,2);b('#966042',0,65+j*13,192,6)}
 for(let x of [51,140]){o(ink,x,83,27,19);o(blue,x,84,25,18);b(blue,x-25,84,51,30)}
 f('#40262c',14,57,83,46,151,49,181,100,105,111,25,110)
 f('#ae7955',17,57,83,47,150,51,178,99,104,109,27,108)
 f('#d5b788',20,57,79,47,92,51,104,106,28,106)
 f('#ffeec8',19,55,79,46,91,50,103,104,28,103)
 f('#ffe9bb',92,50,103,46,149,49,175,98,106,105)
 f('#fff5d2',95,51,103,47,148,50,171,95,106,102)
 p('#bb9566',92,51,104,104);p('#e6c79d',87,52,94,72,100,101)
 for(let j=0;j<8;j++){let y=53+j*6,x=92+j*1.5;p('#82604b',x-2,y,x,y-1,x+3,y)}
 for(let j=0;j<7;j++)b('#c8ac85',36+j*2,81+j*2,13+j*3)
 for(let j=0;j<7;j++)p('#bc9d76',34+j*7,77,34+j*7,69+(j%3)*2,38+j*7,68+(j%3)*2,41+j*7,72,41+j*7,77)
 if(beat>0){bridge(a,106,78,50,'#8d7265','#bba886');for(let j=0;j<6;j++)p('#b69d79',111+j*3,82+j*2,130+j*4,81+j*2)}
 p('#b9946d',33,61,51,58,54,60,76,56)
 // Left thumb holds the page open. The pencil and right hand form a
 // single drawn pose, cropped at the wrist by the bottom of the frame.
 f(ink,0,105,13,88,26,94,21,113,0,113)
 f(edge,9,96,13,86,19,80,25,82,29,77,36,77,37,81,33,88,28,95,25,105,17,103)
 f(hand,10,95,15,86,19,81,25,83,30,78,35,78,36,81,30,89,27,95,24,103,17,102)
 p(warm,23,94,26,86,32,82);b(bone,31,79,4,2);p(warm,16,86,19,87,23,87)
 f(bone,7,96,12,95,25,103,23,108,15,105)
 const x=beat===2?165:beat===1?136:154,y=beat===2?91:beat===1?71:77
 l('#36282a',x+1,y,x+38,y-18,4);l('#ce7837',x+3,y,x+38,y-18,2);l('#f7c775',x+2,y,x+37,y-17)
 f('#e3b982',x,y+1,x+5,y-2,x+6,y+2);b(ink,x,y+1,2)
 f(edge,x+13,y-6,x+19,y-8,x+29,y-3,x+33,y+7,x+52,y+27,x+46,114,x+25,114,x+23,y+22,x+17,y+17,x+9,y+10,x+6,y+4,x+8,y-2)
 f(hand,x+13,y-5,x+19,y-7,x+28,y-2,x+31,y+7,x+50,y+27,x+45,113,x+26,113,x+24,y+21,x+18,y+16,x+10,y+9,x+7,y+4,x+9,y-1)
 p(warm,x+7,y+5,x+14,y+1,x+19,y+2,x+23,y+6);p(warm,x+12,y+9,x+17,y+6,x+24,y+10);p(warm,x+17,y+12,x+21,y+10,x+25,y+14)
 p(bone,x+10,y-2,x+17,y-5,x+24,y-1)
 f(ink,x+20,y+27,x+35,y+14,193,y+18,194,115,x+23,115)
 f(blue,x+23,y+28,x+36,y+16,193,y+19,194,115,x+26,115)
 f(bone,x+20,y+25,x+33,y+13,x+37,y+16,x+23,y+29)
 p(gilt,x+25,y+32,x+40,y+19)
}
function china({o,b,p,f,t},x,y,hot=true){
 o('#623c34',x+10,y+2,5,6);o('#e1bc8d',x+10,y+2,4,5);o('#735645',x+10,y+2,2,3)
 f('#643c34',x-12,y-2,x+11,y-2,x+10,y+5,x+6,y+10,x-6,y+10,x-11,y+4)
 f('#e3bd93',x-11,y-1,x+10,y-1,x+9,y+5,x+5,y+9,x-5,y+9,x-10,y+4)
 f('#ffebc7',x-10,y-2,x+8,y-2,x+6,y+5,x+3,y+8,x-5,y+8,x-9,y+3)
 o('#ead3a8',x,y-1,11,4);o('#fff7de',x,y-2,11,3);o('#895442',x,y-2,9,2)
 p('#c4936e',x-5,y-1,x,y-3,x+5,y-2);p('#507289',x-9,y+3,x-5,y+5,x+5,y+5,x+9,y+3)
 if(hot)for(let j=0;j<2;j++){let dx=x-5+j*6,dy=y-6-Math.round((t*6+j*3)%5);p('#fff4d9a1',dx,dy,dx+2,dy-3,dx,dy-6,dx+1,dy-9)}
}
function wood({b},y){
 b('#3e2a32',0,y,192,112-y);b('#995c43',0,y+2,192,112-y);b('#d49156',0,y+2,192,1)
 for(let i=0;i<61;i++)b(i%3?'#a86848':'#75423b',i*47%192,y+4+i*17%(110-y),4+i*13%22)
}
function windowSeat(a){
 const {b,f,p,o,g,t,beat}=a
 bands(a,0,'#4d3434')
 // Café lace, curved muntins and late afternoon sunlight.
 b('#a57050',0,0,138,76);b('#e5ad65',1,0,133,71)
 bandsWindow()
 function bandsWindow(){
  b('#96babe',2,0,129,67);b('#edc982',2,36,129,32);b('#ffc888',2,47,129,21)
  o('#ffe6aa',38,32,15,15);o('#fff4c4',38,32,11)
  for(let i=0;i<12;i++){let x=5+i*10,y=41+i*19%14;b('#92746a',x,y,12,65-y);f('#754e50',x-1,y,x+6,y-7,x+13,y);b('#ffdb86',x+3,y+4,3,5)}
  b('#b58562',2,57,129,11);for(let j=0;j<18;j++)b('#fbce81',7+j*37%118,58+j*7%10,5)
  for(let x of [0,18,56,98,129]){b('#643e32',x,0,5,71);b('#d59456',x+3,0,1,69)}
  b('#78402f',0,23,133,5);b('#e6ae69',0,26,133,1)
  for(let x=3;x<132;x+=8){o('#e5c8a4',x,3,5,7);o('#fff1d2',x,3,4,6);b('#b5977b',x,6,2)}
  b('#4f3433',0,67,136,4);b('#d1965a',0,68,134);b('#a16645',0,71,137,5)
 }
 for(let j=0;j<8;j++){let x=137+j*8;b('#5a3436',x,0,5,75);for(let y=5;y<70;y+=13){p('#8d6049',x,y,x+3,y+4,x,y+8,x-3,y+4,x,y);b('#b07a52',x,y+4)}}
 o('#47252d',118,72,46,40);o('#a06345',118,71,45,38);o('#662331',118,72,42,36)
 for(let x=88;x<154;x+=13)for(let y=45;y<84;y+=13)b('#b56e53',x,y,2,2)
 // Book-lined seat. Only eyes and expression change between poses.
 bust(a,74,2,91,[beat===1?1:4,beat===2?-2:0,1,1,beat===1?1:0,2,0],'still',true)
 wood(a,87)
 f('#fbe2bb',0,92,134,88,188,101,191,115,0,113)
 for(let j=0;j<62;j++){let x=j*3;b('#dbb183',x,106+j%2,2,1)}
 o('#b18464',98,102,23,5);o('#fff9db',99,100,21,5);o('#b6a181',99,100,16,3);o('#ead7b1',99,100,15,2)
 if(beat!==1)china(a,98,90)
 else{
  // Warm porcelain held level, without rotating the head or its features.
  f(ink,80,86,85,81,99,77,106,72,117,78,111,91,99,97,85,96)
  f(blue,82,86,87,82,100,78,106,74,115,79,110,90,98,95,86,94)
  p(lapel,84,88,92,85,102,80);p(gilt,94,82,103,93)
  f(bone,100,80,105,76,114,82,109,87)
  china(a,119,65)
  f(edge,102,75,101,69,104,65,109,64,112,66,116,68,115,71,112,72,111,77,107,80)
  f(hand,103,75,102,70,105,66,109,65,111,67,115,69,114,70,111,71,110,76,107,79)
  p(warm,103,71,107,68,110,69);p(warm,104,74,108,71,111,72)
 }
 b('#654731',133,99,21,2);o('#b2a378',135,99,5,2);p('#fff5d1',131,98,135,98,136,99)
 // Small bouquet in the window, a bright foreground counterpoint.
 for(let j=0;j<7;j++){
  let x=14+j*5,y=53+(j*31)%15
  p('#446046',29,91,x,y);f('#648353',27,82,x-3,y+8,x+2,y+11)
  o('#a3443d',x,y,5,4);o(j%2?'#cc6051':'#f09372',x-1,y-1,4,3);p('#ffb684',x-2,y,x,y-2,x+1,y-1)
 }
 o('#956b4d',29,98,13,2);f('#34444e',20,71,36,71,32,78,40,91,35,98,20,98,17,91,23,78)
 f('#437276',22,72,34,72,30,78,37,91,34,96,21,96,19,91,25,79)
 p('#e9d6a2',20,72,35,72);p('#91b3a2',25,82,21,91,23,94)
 for(let i=0;i<18;i++){let x=19+i*17%72,y=12+(i*31+Math.floor(t*6))%66;b('#fff4be',x,y)}
 f('#ffcf6a22',0,16,15,14,107,82,72,86)
}
function evening(a){
 const {b,f,o,p,t,beat}=a
 bands(a,0,'#192642',14,'#243556',31,'#394967',44,'#745c6a',50,'#a26d6c',68,'#1f304f',82,'#172943')
 for(let j=0;j<54;j++)b(j%3?'#8194aa':'#ead6ae',(j*11+4)%192,j*19%43)
 o('#dcb68b',70,19,10);o('#ffecb9',70,19,9);o('#263756',65,16,8)
 p('#b98575',26,38,53,38,60,37,78,37);b('#594d67',30,39,36)
 harbourLights(a,true)
 for(let j=0;j<12;j++){let x=65+j*17%11+Math.round(Math.sin(j*6+t*4)*3);b(j%3?'#d5916b':'#ffcd86',x,71+j*2,1+j*7%8)}
 // The ship in the far channel is a silhouette at anchor.
 f('#14223e',16,72,61,72,53,78,22,78)
 b('#132139',26,68,24,5);b('#15203a',35,64,5,5);p(ink,24,69,27,52,28,69,41,62,46,56,47,69)
 for(let j=0;j<5;j++)b('#ffcd77',29+j*4,71,2)
 rail(a,95)
 backOfficer(a,82,28,.84)
 // Golden rim of lamplight catches the cloth and curls.
 b('#192b5645',0,0,192,112)
 b('#121f34',8,2,5,110);b('#866655',10,5,2,98)
 p(ink,11,3,31,3,36,8,36,13,34,16,23,15)
 p('#694c40',11,8,24,4,31,4,34,7);p(ink,11,26,26,8,33,8)
 for(let [c,r] of [['#db724412',28],['#ec9b4c18',20],['#ffcf7135',14]])o(c,32,25,r)
 b('#251f32',31,6,2,10);f('#211f33',19,18,28,11,36,11,45,18)
 b('#bb7135',21,17,20,3);f('#ee9f44',23,20,41,20,38,35,26,35);f('#ffe5a8',26,20,39,20,36,34,28,34)
 b('#fffbd4',30,22,4,9);p('#483447',34,20,33,34)
 p(ink,22,18,25,35,39,35,42,18);b('#4f3b3a',25,36,15,3);b(ink,29,39,7,3)
 for(let j=0;j<6;j++)b('#f6cf76',16+j*7,18+Math.floor((j*19+t*6)%25))
 if(beat===2)sparkle(a,58,74,'#ffdda2')
}
function gust(a){
 const {b,p,o,f,g,t,beat}=a
 bands(a,0,'#428aa7',21,'#6eb6c6',43,'#96d2d4',54,'#d3e6d9',75,'#7ba7b8',83,'#37647d',99,'#214e6b')
 for(let j=0;j<7;j++){
  let x=j*43%220-Math.round(t*(7+j)),y=11+j*19%44
  o('#d7e5d8',x,y,22,3);o('#fff0c9',x+6,y-3,13,4);b('#d7e5d8',x+6,y,31,2)
 }
 // Signal halliards and flags stream diagonally out of frame.
 p('#284556',-5,52,119,0);p('#57747e',-5,54,119,2)
 for(let j=0;j<6;j++){
  const x=j*24-3,y=49-j*10,dy=Math.round(Math.sin(t*6+j)*2)
  const c=['#ce4c3e','#d89a41','#1f5269'][j%3]
  f(c,x,y,x+8,y-3,x+28,y+5+dy,x+19,y+8+dy)
  f('#fff1cc',x+2,y+1,x+9,y-2,x+16,y+1+dy,x+10,y+4+dy)
 }
 for(let j=0;j<5;j++){
  let x=(j*49+Math.floor(t*7))%188,y=8+(j*11)%39
  gull(a,x,y,6,'#29506a');gull(a,x,y-1,6,'#ffefcb')
 }
 skyline(a,79,'#708788','#4a6671','#e2c484')
 for(let j=0;j<47;j++)b(j%4?'#81b6be':bone,(j*47+Math.floor(22*t))%195,j*13%32+80,j%8+1)
 p('#243443',4,111,35,47,37,47,11,111);b('#273850',18,91,7,23)
 b('#29475c',180,0,4,112);b('#d2b282',182,0,1,112)
 const bare=a.outfit.cap==='none'
 bust(a,60,0,111,[beat===0?6:3,beat===0?2:-1,0,beat?0:-1,0,2,0],beat===1?(bare?'temple':'peak'):beat===0?'startle':t<.3?'blink':'still')
 if(beat===1&&!bare){
  // The raised sleeve passes the portrait crop. Finish the elbow in the
  // illustration itself before it returns to the shoulder.
  f(ink,166,72,171,77,175,85,174,91,170,95,159,95,154,91,160,83)
  f(blue,167,75,171,80,173,86,172,91,168,93,159,93,155,89,162,82)
  p(lapel,167,76,171,84,170,90,167,91)
  p(ink,156,92,164,89,166,86)
 }
 // Blown ribbons are anchored under the left curl.
 const k=Math.round(Math.sin(t*7)*2)
 f('#181e33',101,71,77,75,58,69+k,38,75+k,46,70+k,40,69+k,58,65+k,77,71,93,68)
 p('#f1e4d1',42,71+k,56,67+k,78,73,94,70)
 for(let i=0;i<8;i++){
  const x=(i*43+77-Math.round(48*t)+192)%192,y=61+i*17%48
  if(x>68&&x<155)continue
  f(i%3?'#c96e31':'#e3b05e',x,y,x+5,y-3,x+8,y-2,x+3,y+1)
  p('#8e5234',x-2,y+2,x+4,y-1)
 }
}
function frost(a){
 const {b,p,f,o,t,beat}=a
 bands(a,0,'#536f8c',23,'#7993a7',42,'#a6bdc6',53,'#d9dbca',75,'#cfdee0',91,'#8ea7bb')
 skyline(a,77,'#687787','#445266','#ffcf7c',true)
 // Snow-covered rail, a church spire and bare branches.
 b('#4e6274',151,32,13,38);f('#394864',148,36,158,9,168,36);p('#ffe7c7',148,36,158,9,157,18)
 b('#313e58',157,4,1,12);b('#313e58',154,7,7);o('#ffd187',157,42,4);p('#554040',157,39,157,42,159,43)
 b('#7b797e',0,85,192,3);b('#c6cdda',0,81,192,4);b('#e5ebe7',0,81,192,2)
 for(let i=0;i<75;i++)b('#dae3dd',(i*31+Math.floor(t*7))%192,(i*17+Math.floor(t*11))%88)
 f('#384558',179,115,185,65,177,31,164,13,182,28,186,41,187,19,181,5,192,20,192,115)
 p('#333c4b',189,68,172,40,158,28,153,15,149,10);p('#405169',181,43,157,30,143,28,135,17)
 p('#fff4d9',180,38,165,32,157,28,145,27,140,22);p('#475871',186,31,172,17,170,1)
 p('#47516a',175,28,165,22,161,8);p('#f8efdf',175,27,166,21,162,9)
 // Crop close enough to see the gold eyes and damp blond lashes.
 bust(a,13,1,114,[beat===2?5:2,beat===2?2:0,beat===2?-1:1,1,0,3,0])
 // Both wrists remain tucked into a thick, ribbed pair of cuffs with
 // fingers meeting in front of the lips. The silhouette is drawn as one pose.
 if(beat!==2){
  f(ink,20,112,28,101,46,91,59,83,72,91,68,113)
  f(blue,23,112,31,102,48,92,59,85,70,92,66,113)
  p(shine,26,111,34,103,50,95);p(gilt,42,95,53,111);p('#ba8b4c',41,96,51,111)
  f(bone,48,92,58,83,70,93,60,101)
  f(ink,102,112,82,95,90,83,102,89,129,109,134,114)
  f(blue,104,112,84,95,91,85,102,91,127,109,131,114)
  p(shine,101,93,121,108);p(gilt,109,96,100,106)
  f(bone,82,94,89,82,99,89,94,99)
  f(edge,54,86,56,78,60,72,67,68,73,68,78,72,85,71,91,77,94,85,86,94,79,95,72,92,65,97)
  f(warm,55,86,57,79,61,73,67,69,72,69,77,73,85,72,90,78,93,85,85,93,79,94,73,91,65,95)
  f(hand,56,85,58,79,64,73,69,70,73,71,74,74,68,78,73,80,77,85,73,89,65,93)
  f(hand,71,76,77,73,84,73,90,79,91,85,85,92,78,91,75,88,79,85)
  p('#cb815c',59,81,65,76,70,74);p('#ca795a',62,84,68,79,73,78)
  p('#c77a58',78,77,83,80,86,84);p('#c47957',75,80,81,84,84,87)
  p(bone,61,76,68,71,72,71);p(bone,78,74,84,74,88,78)
  if(beat===1){for(let j=0;j<4;j++)o('#f4eee882',92+j*4+Math.round(t*5),69-j*3-Math.round(t*4),4+j,3+j)}
 }
 for(let i=0;i<41;i++){
  let x=(i*61+Math.floor(t*13))%192,y=(i*43+Math.floor(t*21))%113
  if(x>42&&x<95&&y>35&&y<72)continue
  if(i%11===0)sparkle(a,x,y,'#ecfbf4')
  else b('#e7f0f1',x,y,1+i%2,1+i%2)
 }
}
const plates={rainShelter:shower,fogRail:fog,sketchPause:sketch,quietWindow:windowSeat,nightRail:evening,windCap:gust,winterCup:frost}
export function scene21(id,beat=0,outfit={},t=1){
 const a=paper(192,112)
 Object.assign(a,{outfit:outfit||{},beat,t})
 plates[id](a)
 if(a.outfit.subdued)a.b('#18254542',0,0,192,112)
 return a.c
}
