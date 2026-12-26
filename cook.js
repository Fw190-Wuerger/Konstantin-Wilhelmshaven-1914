import {paper,actor} from './art.js'
import {outfitFor} from './wardrobe.js'
const iron='#242732',rim='#64636a',gold='#daa458',cream='#fff1cd',wood='#744237',oak='#be784a',blue='#39566a'
export function utensil(i){
 const {c,b,o,l}=paper(32,26)
 if(i===2){b(iron,4,4,24,20);b(oak,6,9,20,13);o(gold,16,17,8,4);b(cream,9,5,14,2)}
 else if(i===4){o(oak,14,16,10,8);l(oak,22,15,29,8,4);b(gold,8,8,12,3);o(iron,14,6,3,2);b(gold,9,14,3,5)}
 else{
  b(iron,4,13,22,i===1?5:10);o(i===3?blue:i===5?'#a4404b':oak,15,13,11,3)
  if(i===1){l(iron,22,14,31,8,3);o(cream,13,12,7,3);o(gold,13,11,3,2)}
  else if(i===0){o(rim,15,10,12,3);b(gold,13,5,4,4)}
  else {l(gold,16,14,23,2,2);o(cream,10,12,3,2);o(i===3?'#87a256':'#df6170',15,11,3,2)}
 }
 return c
}
export function counter(s,ship,ingredients=[],method=-1,dish=null){
 const {c,g,b,o,l}=paper(320,146),fit={...outfitFor(s),gear:'none'}
 c.style.cssText='width:100%;image-rendering:pixelated;display:block;margin-bottom:8px'
 const faces=new Map()
 function draw(frame){
  const heat=frame>=12,done=frame>=44,beat=frame%6,dy=[0,1,3,5,3,1][beat]
  b(ship?'#7c908f':'#dfcaa0',0,0,320,146)
  for(let i=0;i<320;i+=ship?40:16){
   if(ship){b(blue,i,0,3,110);for(let j=6;j<100;j+=18)o(iron,i+1,j,1)}
   else{b('#ceb789',i,0,1,108);for(let y=0;y<110;y+=16)b('#c3af89',i,y,16,1)}
  }
  if(ship){
   for(const [r,col] of [[29,iron],[26,gold],[23,blue],[21,'#aacfd4']])o(col,54,47,r)
   for(let y=47;y<65;y++)b('#3d778b',54-Math.floor(Math.sqrt(441-(y-47)**2)),y,2*Math.floor(Math.sqrt(441-(y-47)**2)),1)
   b(cream,40,51,13);b(cream,54,56,14)
  }else{
   b(wood,10,7,86,72);b('#a4cbd0',14,11,78,63)
   for(let i=20;i<90;i+=10)o('#78854c',i,63,10,11)
   b(wood,51,8,4,69);b(wood,11,40,83,3)
  }
  b(wood,0,80,320,25);b(oak,0,80,320,3)
  for(let i=0;i<5;i++){
   let x=207+22*i
   b(wood,x,13,16,21);b([cream,oak,'#ad5441',blue,cream][i],x+1,14,14,19)
   b(gold,x,11,16,3);b(cream,x+3,21,10,6);b(wood,x+5,23,6)
   l(iron,x+7,40,x+7,56,2);o(iron,x+7,62,8,10);o(i%2?oak:rim,x+7,61,7,8);b(gold,x+3,56,2,7)
  }
  b(wood,200,34,120,5);b(gold,200,34,120,2)
  const pose=done?'still':frame<0?'still':beat<3?'reach':'tuck',exp=done&&s.mood>55?'Happy':'Calm',key=pose+exp
  if(!faces.has(key))faces.set(key,actor('hero','front',0,false,exp,pose,fit))
  g.drawImage(faces.get(key),104,12,86,116)
  b(wood,0,100,320,46);b('#d5a06b',0,100,320,27);b(cream,0,100,320,2);b(oak,0,128,320,3)
  for(let x=5;x<186;x+=60){b(oak,x,134,54,12);b(gold,x+19,137,16,3)}
  b(iron,190,94,130,52);b(rim,193,96,127,23);b(gold,190,120,130,2)
  for(let x of [195,257]){b(rim,x,125,57,21);b(iron,x+2,127,53,18);b(gold,x+10,129,36,2)}
  b(wood,96,107,89,18);b('#ebc38a',97,106,87,16)
  ingredients.slice(0,6).forEach((im,i)=>g.drawImage(im,4+i%3*27,87+Math.floor(i/3)*13,32,27))
  const pan=method===1,oven=method===2&&heat&&!done
  if(oven){
   b('#873c2c',197,131,49,13);o(gold,221,140,18,Math.min(7,2+Math.floor((frame-12)/5)))
   for(let x=211;x<237;x+=8)l(cream,x,137,x+2,135)
  }
  const x=heat&&!done?217:242,y=pan?101:92
  if(pan)l(iron,x+21,y+4,x+66,y-7,5)
  else b(iron,x-36,y+3,72,4)
  b(iron,x-28,y,56,110-y);b(method===5?oak:blue,x-26,y,52,109-y);b(gold,x-23,y+3,3,106-y)
  o(cream,x,y,29,7);o(iron,x,y,27,6)
  if(done){o(cream,143,116,37,7);g.drawImage(dish,113,79,60,44)}
  else if(frame>=0&&!heat){
   g.drawImage(ingredients[0],111,91,31,26)
   for(let i=0;i<frame;i++)b(i%2?oak:'#99a14d',141+i*3,113-i%3*2,3,3)
   b('#dde2da',129+frame*2,98+dy,23,9);b(iron,118+frame*2,96+dy,14,4)
  }else if(heat&&!oven){
   o(method===5?'#ad4352':method===4?'#7b412b':method===3?'#8aa258':frame<28?'#ebcb83':'#c57a3e',x,y,26,5)
   ingredients.slice(0,4).forEach((im,i)=>g.drawImage(im,x-22+i*11,y-8+(i+beat)%3,14,11))
   if(method!==3)for(let i=0;i<5;i++){
    let h=(frame*2+i*7)%32
    o('#ffedc777',x-15+i*7,y-h-4,2,4);o(cream,x-17+i*8,y+(i+beat)%3,1+(beat+i)%2)
   }
   if(pan){o(frame<27?'#f5d792':'#c56732',x,y-dy*2,11,4);l(cream,x-6,y-dy*2-2,x+3,y-dy*2-2)}
   else l(wood,171,76+dy,x+dy*4-13,y,3)
  }
 }
 draw(-1)
 return {c,draw}
}
