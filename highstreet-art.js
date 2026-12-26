import {outfitFor} from './wardrobe.js'
import {paper} from './art.js'
import {portrait} from './face.js'
import {food} from './parlour.js'
import {npcCap,navalRole} from './companions.js'
import {expression} from './service.js'
import {eatFace} from './action.js'
const ink='#1f2433',oak='#7d4933',dark='#432c2b',wine='#79283a',red='#ac4443',gold='#c09850',lite='#ffde90',cream='#f8e0ad',leaf='#315049',sky='#93c5c7',paperCol='#fff0d4'
export function printArt(i){
 const {c,b,l,p,f,o,g}=paper(64,80)
 b(cream,0,0,64,80);b(oak,2,2,60,76);b(paperCol,3,3,58,74)
 g.save();g.beginPath();g.rect(5,5,54,56);g.clip()
 b([sky,'#e8bd80','#ad543c','#6a93a6','#e7cd98','#556586'][i],5,5,54,57)
 o(i===5?'#fffad7':lite,43,19,10)
 for(let y=0;y<7;y++)b('#fff1cd',5+y*11%45,9+y*3,4+y,1)
 b('#32546a',3,39,60,28)
 for(let j=0;j<60;j++)b(j%5?sky:lite,j*17%60,40+j*7%20,j%4+1,1)
 if(i===0||i===5){
  f(ink,10,39,52,39,47,45,18,45);b(oak,29,10,1,29)
  f(paperCol,8,37,28,12,27,36);f(cream,31,16,46,36,31,36);f(red,29,10,17,13,29,14)
  f('#548ba1',29,46,14,48,28,59);f('#548ba1',32,46,45,46,32,59)
 }else if(i===1){
  for(const x of [20,41]){b(ink,x,16,6,29);b(oak,x+2,19,2,19);f(ink,x-2,17,x+3,11,x+7,17)}
  for(let j=0;j<12;j++){l(ink,j*5,36,j*5+3,32);l(ink,j*5+3,32,j*5+5,36)}
  b(ink,1,31,63,2);b(ink,1,36,63,3);p(ink,3,30,20,20,41,20,60,30)
 }else if(i===2){
  f(ink,0,55,15,43,25,46,36,52,68,51,68,63,0,63)
  f(cream,16,49,21,15,28,15,34,50);b(red,20,29,11,7);b(ink,17,15,15,3);b(lite,21,10,7,5);f(ink,17,10,24,5,31,10);b(ink,23,43,5,7)
 }else if(i===3){
  for(let x=3;x<64;x+=10){let y=23+x%15;b(x%3?red:oak,x,y,10,16);f(dark,x,y,x+5,y-9,x+10,y);for(let a of [2,6])b(cream,x+a,y+3,2,4)}
  b(dark,16,13,4,27);f(leaf,14,13,18,4,22,13);b(ink,0,39,64,3)
 }else{
  b(leaf,0,22,64,50);o(cream,33,44,25,8);o(oak,33,44,21,5)
  o(cream,43,34,9,8);o(leaf,43,34,6,5);o(paperCol,29,37,14,10);b(cream,15,29,29,9);o(paperCol,29,29,14,5);o(dark,29,29,12,4)
  p(paperCol,29,25,31,20,28,16,30,11)
 }
 g.restore();g.font='bold 7px Georgia';g.fillStyle=ink;g.textAlign='center'
 g.fillText(['NORDSEE','DIE BRÜCKE','AM MEER','BREMEN','KAFFEE','MONDNACHT'][i],32,70,50)
 b(gold,18,73,28,1);return c
}
export function roomArt(s,guest,night,dishes=[],motion={}){
 const {c,b,f,p,l,g,o}=paper(326,112)
 b('#9a593f',0,0,326,112)
 for(let x=0;x<326;x+=6)b('#8a4738',x,0,2,112)
 for(let x of [12,214]){
  b(dark,x,0,100,79);b(gold,x+3,0,94,74);b(night?'#344260':sky,x+5,0,90,70)
  b(night?'#3b5366':'#73a1a2',x+5,34,90,36);o(night?cream:lite,x+66,16,7)
  for(let i=0;i<8;i++){let u=x+6+i*10,h=24+i*7%10;b('#6a5652',u,h,11,16);b(dark,u,h,12,2);b(night?lite:'#b19674',u+3,h+4,3,4);b(cream,u,44+i*7%9,4,1)}
  for(let i of [29,50,71])b(dark,x+i,0,2,66)
  b(oak,x+4,23,92,2);b(dark,x+4,61,92,4)
  for(let d of [-1,1]){
   let X=x+(d===1?0:99)
   f(wine,X,0,X+d*29,0,X+d*8,44,X+d*16,70,X,70)
   f(red,X+d*4,0,X+d*19,0,X+d*4,34,X+d*8,62,X+d*2,66)
   b(gold,d===1?X:X-10,41,11,3)
  }
 }
 b(dark,0,70,326,32);b(gold,0,70,326,2)
 for(let j=0;j<5;j++){b(oak,120+j*18,0,4,69);b(gold,120+j*18,0,1,69)}
 b(dark,139,0,48,59);b(gold,141,1,44,56);g.drawImage(printArt(1),143,3,40,52)
 for(let x of [11,113,213,315]){
  b(dark,x-2,0,4,29);o(lite,x,29,6,8);o(paperCol,x,28,4,6);b(gold,x-5,36,11,3)
 }
 for(let x of [84,241]){
  o(dark,x,75,41,32);o(gold,x,75,39,30);o(wine,x,75,37,28);b(wine,x-37,70,75,30)
 }
 const e=expression(s)
 const diner=portrait(e?.name||'Calm',e?.v,motion.item&&motion.level>.82?'blink':motion.pose||'still','hero',{...outfitFor(s),cap:'none'})
 if(motion.item&&motion.level>0)eatFace(diner,motion.item,motion.level)
 g.drawImage(diner,45,5,82,88)
 if(guest){
  g.save();g.translate(197,1);g.drawImage(portrait('Happy',undefined,'still',guest,navalRole(guest)?{cap:npcCap(s.day),officerRank:outfitFor(s).officerRank}:undefined),0,0,85,91);g.restore()
 }else{for(let j=0;j<4;j++){b('#f4e2bf',218,70+j*4,48,4);b(dark,225,71+j*4,34,1)}}
 f('#cda979',0,91,24,82,302,82,326,91,326,112,0,112)
 f(paperCol,0,96,24,84,302,84,326,96,326,105,0,105);b(gold,0,108,326,2)
 for(let x of [86,239]){
  o('#b9a594',x,96,28,7);o('#fffdf5',x,94,28,7);o(gold,x,94,20,5);o(cream,x,94,18,4)
  for(let d of [-1,1]){b('#657581',x+d*32,88,2,14);b('#f7fafb',x+d*32,88,1,12)}
 }
 const picks=[86,122,197,239]
 for(let [i,d] of dishes.slice(0,4).entries())if(d)g.drawImage(food(d),picks[i]-16,77,32,21)
 o('#7b5341',162,96,13,3);o(gold,162,94,10,3)
 for(let i of [-1,0,1]){
  let x=162+i*10,y=i?66:57
  b(gold,x-1,y+15,3,92-y-15);b(lite,x-1,y,3,16);b(cream,x-1,y,1,16)
  o('#f6ad40',x,y-4,2,5);o('#fff8d8',x,y-4,1,3)
 }
 if(night)b('#4d223122',0,0,326,112)
 return c
}
export function trainFrame(c,t,night){
 const {b,o,p,l,f}=c
 b(night?'#303858':'#9cbfc5',0,0,300,112);o(night?'#fffeda':'#ffe2a0',218,30,12)
 for(let i=0;i<16;i++){
  const x=i*24-16,y=34+(i*11)%17
  b(i%2?'#745045':'#886556',x,y,24,30);f(dark,x-2,y,x+12,y-9,x+26,y)
  b(dark,x+4,y-13,3,10);for(let j=0;j<3;j++)b(night?lite:ink,x+4+j*6,y+4,3,5)
 }
 b('#847363',0,65,300,47);b(ink,0,80,300,3)
 const X=112+Math.floor(t*t*500)
 for(let i=0;i<4;i++){
  let x=X-i*77
  b(ink,x-69,65,77,6)
  for(let k of [0,14,43,56]){o(ink,x-63+k,73,8);o(red,x-63+k,73,6);o(dark,x-63+k,73,2)}
  if(!i){
   b(leaf,x-64,32,22,33);b(dark,x-68,29,30,4);b(lite,x-59,36,12,13)
   b(ink,x-42,44,43,21);b('#455464',x-42,48,39,3)
   b(ink,x-13,34,9,16);b(dark,x-15,32,13,3);b(red,x-65,65,72,4);b(cream,x-1,57,6,4)
   for(let k=0;k<6;k++)o(night?'#86879b':'#ede4d4',x-9-k*8,26-k*4+Math.round(1.5*Math.sin(k+t*30)),3+k,3+k)
   b(gold,x-62,72+Math.round(3*Math.sin(t*52)),56,2)
  }else{
   b(i===2?wine:leaf,x-68,36,70,29);b(ink,x-70,31,74,6);b(gold,x-67,56,68,2)
   for(let n=0;n<6;n++)b(lite,x-64+n*11,40,8,13)
  }
 }
 b(dark,0,85,300,4);b('#b49b7b',0,89,300,30)
 for(let i=0;i<13;i++){l('#947858',i*25,90,i*28-13,112);b('#e6c592',i*25,90,16,1)}
 for(let x of [17,275]){b(ink,x,3,5,98);b(gold,x,85,5,3);b(ink,x-4,98,13,4);p(ink,x+2,24,x-18,2);p(ink,x+2,24,x+22,2)}
 b(ink,0,0,300,5);b(dark,34,3,77,16);b(cream,36,5,73,12)
 const g=c.g;g.fillStyle=ink;g.font='bold 9px Georgia';g.textAlign='center';g.fillText('HAFENBAHN',72,14,69)
}

// Small, hard-edged pixels matching the café and restaurant.
export function keepsakeArt(id){
 const {c,b,p,o,f}=paper(38,32)
 const brass='#ac884e',light='#e9c987',ink='#29363b',wood='#9c7253',cream='#eee2c9'
 if(id===0){o(ink,19,17,12);o(brass,19,17,10);o(cream,19,17,8);f('#a64a43',19,9,16,18,20,17);f(ink,19,25,22,16,18,17);o(brass,19,4,3);o(ink,19,4,1)}
 else if(id===1){o(ink,19,16,12);o('#526e7d',19,16,10);o(brass,19,8,3);o(ink,19,8,1);b(light,18,10,2,14);b(light,13,14,12,2);p(light,9,17,12,22,19,25,26,22,29,17)}
 else if(id===2){f(ink,8,28,28,28,25,24,11,24);f(cream,13,24,16,8,22,8,25,24);b('#9f534a',14,16,10,5);b('#51686f',15,6,8,5);f('#9f534a',13,6,19,2,25,6);b(cream,18,12,3,4)}
 else if(id===3){f(wood,6,10,32,6,34,23,8,26);f(cream,4,5,30,5,30,23,4,23);b('#819d9d',6,7,22,10);b('#647c81',6,13,22,6);f('#f8e2ba',10,14,17,8,17,14);b(wood,6,20,11,1)}
 else if(id===4){o('#655649',19,25,14,4);o(cream,19,24,13,3);o(cream,27,13,7,6);o(ink,27,13,4,3);f(cream,9,9,26,9,24,23,13,23);o('#d7c7a7',17,9,9,3);o('#957353',17,9,7,2);b('#809599',13,18,11,2)}
 else if(id===5){f(cream,11,3,25,3,25,29,18,25,11,29);p('#5f8063',17,22,18,14,21,10);o('#a75861',20,11,4);o(light,20,11,1);p('#5f8063',18,17,14,13)}
 else if(id===6){b('#809698',4,7,29,19);o('#a6b9b5',7,16,5,9);o('#a6b9b5',29,16,5,9);b(wood,31,12,5,9);b('#657877',8,10,22,12);f(ink,8,20,28,20,25,23,11,23);f(cream,12,19,17,10,17,19);f(cream,19,19,19,11,25,19);b(cream,8,9,17,1)}
 else if(id===7){f(wood,10,13,27,13,25,28,12,28);b(brass,10,13,17,3);b(ink,12,6,3,14);b(light,19,4,2,15);b('#ab5d43',24,6,2,14);f(cream,11,6,13,2,15,6);f(cream,18,4,20,1,21,4)}
 else if(id===8){f(wood,8,6,29,6,29,27,8,27);b(cream,10,5,17,19);for(let j=0;j<4;j++)b('#88765e',12,10+j*3,12,1);p(ink,17,18,17,12,21,12);o(ink,15,18,2,1)}
 else if(id===9){b(ink,6,4,26,24);b('#9b6b44',7,5,24,22);o(ink,19,16,9);o(brass,19,16,3);o(cream,19,16,1);b(cream,9,7,10,1)}
 else{b(brass,11,10,17,12);b(light,10,9,19,3);b(wood,12,17,15,3);b(ink,15,12,2,4);b(ink,21,12,2,4)}
 c.className='shopItemArt';return c
}
export function shopScene(which){
 const {c,g,b,f,p}=paper(326,112)
 const wall='#b6a38b',shadow='#43352e',wood='#795c47',edge='#ab8b69',glass='#839d9e',cream='#e0d3b6'
 b(wall,0,0,326,112);b('#a18c73',0,0,326,5);b('#8d745e',0,73,326,9);b('#826c57',0,82,326,30)
 for(let x=0;x<326;x+=30)p('#69594c',x,83,x-30+Math.floor(x/8),112)
 for(let x of [12,210]){
  b(shadow,x,8,103,66);b(wood,x+3,11,97,60)
  for(let y of [28,47,67]){b(shadow,x+3,y+2,97,3);b(edge,x+3,y,97,3)}
  for(let j=0;j<3;j++)for(let k=0;k<4;k++){
   if(which==='music'){
    let v=4+(j+k)%5;b(['#735751','#566c71','#a58a66'][k%3],x+9+22*k,15+j*19,12,v+7);b(cream,x+10+22*k,16+j*19,10,1)
   }else g.drawImage(keepsakeArt((k+j*3+(x===210?4:0))%8),x+5+24*k,11+j*19,22,18)
  }
 }
 b(shadow,128,6,71,60);b(glass,132,10,63,49);b('#adb7a9',132,33,63,15);b('#728b91',132,48,63,11)
 b(shadow,162,10,3,49);b(cream,132,27,63,2);b(wood,125,62,77,4)
 if(which==='music'){
  b(shadow,111,51,110,52);b(wood,114,53,104,33);b('#9d7957',116,54,100,3)
  b(shadow,117,81,100,12);b(cream,121,82,92,7)
  for(let j=0;j<14;j++){b(shadow,121+j*7,82,1,7);if(j%7!==2&&j%7!==6)b(shadow,126+j*7,82,3,4)}
  b(wood,116,93,9,14);b(wood,207,93,9,14);b(shadow,145,62,43,14)
  b(cream,147,64,18,12);b(cream,168,64,18,12);for(let j=0;j<3;j++){b('#81755f',150,67+j*3,12,1);b('#81755f',171,67+j*3,12,1)}
 }else{
  f(shadow,103,79,112,70,211,70,222,80,222,107,103,107);f(edge,105,78,113,71,210,71,220,78);b(wood,106,82,113,22);b(shadow,111,85,103,16);b('#82948c',113,87,99,12)
  for(let j=0;j<4;j++)g.drawImage(keepsakeArt(j+4),115+j*24,83,23,19)
 }
 c.className='shopScene';return c
}
