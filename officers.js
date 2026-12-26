import {promotedOn} from './wire-rank.js'
import {hairBow,linenPen,cockade} from './finery.js'
import {hagSmall} from './hagedorn.js'
import {activity} from './action.js'
import {egidySpriteHead} from './egidy.js'
import {rise,shyPosture,shyCuffPose,mouthMode,nodDepth,nodHead,gazeTurn,smileStep} from './konstantin.js'
// Uniform sprites, at 68 × 92. The feet stay on row 89 throughout the walk.
const ink='#12131e',navy='#272a37',shadow='#191b26',blue='#43495c',
 ivory='#fffdf0',linen='#e5e2d5',silver='#acb7d0',gold='#ffbe4d',lit='#ffea95',
 skin='#ffe1b7',cheek='#f0a77e',warm='#b97051',brown='#674033',
 amber='#e09f4e',flax='#f9d881',cream='#ffefaf',honey='#b4773c'
const gait=[
 // Foot travel, knee travel, clearance, heel rise, opposite arm swing
 [-8,-4,0,0,5], [-4,-3,0,0,4], [0,0,0,0,0], [4,1,0,1,-3],
 [8,3,0,2,-5], [8,0,1,3,-4], [4,-4,3,1,0], [-4,-5,2,0,3]
]
const brassForSabre="#b7863f"
const rest=[0,0,0,0,0]
function uniform({b,l,p,f},hero,side,back,step,raised,outfit,both=false,hunch=0,captain=false,hold=0,saluting=false){
 const move=step>0,run=step>8,phase=(step-1)%8
 const pose=i=>move?gait[(phase+(i<0?4:0))%8]:rest
 const armWidth=hero?0:2
 const matthias=!hero&&!captain&&!outfit?.firstMate, promoted=matthias&&(outfit?.officerRank==='Kapitänleutnant'||outfit?.date>=promotedOn)
 const shirt=hero&&outfit?.coat==='shirt'
 const summer=outfit?.trousers==="white",short=outfit?.coat==="jackett"
 const fillLeg=summer?["#b9b6af","#e6e1ce"]:[shadow,navy]
 const glintLeg=summer?["#cfcbba","#fff5dc"]:[navy,blue]
 const cut=short?4:0,waist=hero?2:1
 // Draw the far leg first. Toes roll off the ground before the knee swings forward.
 for(let i of (side?[-1,1]:[1,-1])){
  let [a,k,h,r]=pose(i)
  let rear=side?i<0:back?a<0:a>0
  let hip=34+(side?i*2:i*6),foot=hip+(side?a+(run?Math.round(a*.34):0):0)
  let knee=hip+(side?k:0),end=89-h*(run?2:1)-(side?0:Math.round((8+(back?-a:a))*.16)*(move?1:0))
  let fill=fillLeg[rear?0:1],hem=end-4
  f(ink,hip-6,66,hip+5,66,knee+5,77,foot+5,hem+2,foot-6,hem+2,knee-6,78)
  f(fill,hip-4,69,hip+4,69,knee+3,78,foot+3,hem+1,foot-4,hem+1,knee-4,78)
  l(glintLeg[rear?0:1],knee-3,77,foot-3,hem,2)
  if(side){
   f('#08090c',foot-5,hem-1,foot+4,hem-r,foot+4,end-r+1,foot-5,end+1,foot-10,end+1,foot-10,end-2,foot-7,end-3)
   b('#536079',foot-8,end-3,5);b('#181a20',foot-7,end-2,6)
  }else{
   let toe=foot+(back?0:i)
   b('#08090c',toe-6,end-4,12,5);b('#08090c',toe-5,end-5,10)
   b(back?'#171820':'#72737b',toe-4,end-4,back?8:5,1)
  }
 }
 const arm=(i,far=false)=>{
  let swing=pose(i)[4],ax=side?(far?29:34):34+i*(15+armWidth)
  let dx=side?swing*(run?2:1):0,dy=side?-Math.round(Math.abs(swing)/4):Math.round(swing*(back?-.32:.32))
  let extended=hold&&!far&&(side||i===hold);let x=ax+(extended?hold*(side?20:8):dx),y=69+(extended?0:dy)-(extended?(captain?0:hero?4:1):0),top=50-hunch
  f(ink,ax-5,top,ax+5,top+1,x+5,y+4,x+3,y+6,x-4,y+6,x-5,y+4)
  if(shirt){
   f(far?'#a9b2c0':'#e5e4d9',ax-3,top+2,ax+3,top+2,x+3,y,x-3,y)
   l(far?'#c2c8ca':ivory,ax-3,top+3,x-3,y-6,2)
   l('#b0b5ba',x-2,y-5,x+2,y-4);b(ivory,x-3,y-3,7,4)
   b(far?warm:skin,x-3,y+1,7,4);return
  }
  f(far?shadow:navy,ax-3,top+2,ax+3,top+2,x+3,y,x-3,y)
  l(far?navy:blue,ax-3,top+3,x-3,y-6,2)
  b(captain?(far?'#dadbeb':'#fffcf2'):far?warm:skin,x-3,y+1,7,4);b(far?cheek:ivory,x-3,y,7,1)
  if(far)return
  if(captain){
   for(let j=0;j<4;j++)b(gold,x-3,y-3-j*2,7,1)
   if(side){b(gold,x-1,y-12,3);b(lit,x,y-13,1,3)}
   else{b(gold,x+i*3,y-12,1,3);b(lit,x+i*4,y-12,1,2)}
  }else{
  // At this scale the sleeve crown sits directly above the highest stripe.
  b(gold,x-3,y-3,7,hero&&outfit?.rank!=='Oberleutnant zur See'?1:2)
  if(matthias){
   if(promoted)b(gold,x-3,y-6,7,2)
   const y0=y-(promoted?11:8)
   if(side){b(gold,x-2,y0,5,3);b(lit,x,y0-1,1,4);b(navy,x-1,y0+1);b(navy,x+1,y0+1)}
   else{b(gold,x+i*3,y0,1,3);b(lit,x+i*4,y0-1,1,3);b(gold,x+i*4,y0+2)}
  }
  else if(side){
   b(gold,x-2,y-6,5);b(gold,x-2,y-8,5);b(lit,x,y-9,1,4);b(gold,x-2,y-7);b(gold,x+2,y-7)
  }else{
   b(gold,x+i*3,y-8,1,3);b(lit,x+i*4,y-9,1,3);b(gold,x+i*4,y-6)
  }
  }
  if(!short){b(ink,ax-5,top,11,5);b(silver,ax-4,top+1,9,3);b(linen,ax-4,top+1,9);b('#fff1d9',ax+2*i,top+3,1,3);b('#984450',ax+3*i,top+3,1,3);b(gold,ax-i*3,top+1,2,2);if(matthias){for(const d of promoted?[-1,2]:[1]){b(gold,ax+i*d,top+1,1,2);b(lit,ax+i*d,top+1)}}else if(hero&&outfit?.rank==='Oberleutnant zur See'){b(lit,ax+i*2,top+2);b(gold,ax+i*2,top+1)}}
 }
 if(side&&!both)arm(-1,true)
 let w=(side?11:14)+armWidth
 if(shirt){
  f(ink,34-w,50-hunch,34,46,34+w,50-hunch,34+w-2,65,34+w-1,71,35-w,71,36-w,65)
  f('#e4e2da',36-w,51-hunch,34,48,32+w,51-hunch,31+w,65,37-w,65)
  f(ivory,37-w,52,34,49,29+w,52,27+w,63,38-w,61)
  p('#c2c5cd',38-w,57,40-w,61,45-w,63);p('#bfc2cb',29+w,58,27+w,63,31+w,61)
  if(!side&&!back){
   p('#aeb5c1',28,50,30,56,34,53,38,56,40,50)
   b(ink,30,51,9,3);b(blue,33,52,3,2);b('#c5c6c9',34,55,1,9)
   b('#979ea7',34,58,2);b('#979ea7',34,62,2)
  }else if(side)b(ink,34-w,51,4,3)
  b(fillLeg[0],37-w,65,2*w-5,8);b(fillLeg[1],37-w,66,2*w-10,7)
  b(glintLeg[0],37-w,68,2*w-6);b(ink,side?35:34,69,1,5)
 }else{
 f(ink,34-w,50-hunch,34,46,34+w,50-hunch,34+w-waist,62,34+w-waist,66,34+w,74-cut,34,76-cut,34-w,74-cut,34-w+waist,66,34-w+waist,62)
 f(navy,36-w,51-hunch,34,48,32+w,51-hunch,32+w-(hero?1:0),63,33+w,72-cut,34,74-cut,35-w,72-cut,36-w+(hero?1:0),63)
 f(shadow,30+w,55,32+w,53,32+w,66,33+w,73-cut,26+w,73-cut)
 p(blue,36-w,70-cut,33,72-cut);p(shadow,35,74-cut,33+w,72-cut)
 if(side){
  p(blue,24,52,28,57,26,60,30,62)
  for(let y=54;y<=69-cut;y+=4)b(gold,25,y,2,2)
  l(ink,42,65,43,74-cut)
 }else if(back){
  b(ink,33,57,2,18-cut);b(blue,32,57,1,16-cut)
  for(let x of [26,40])for(let y of short?[]:[63,67,71])b(gold,x,y,2,2)
 }else{
  f(ivory,28,49,40,49,35,56,33,56);b(ink,31,51,6,2);b(ink,33,52,2,4)
  if(short){
   for(const x of [26,39]){b(gold,x,51,3);b(blue,x,50,4)}
  }else if(!hero){
   p(blue,26,51,28,53,26,53,31,56)
   p(blue,41,51,39,53,42,53,25,56)
   p(ink,25,56,25,73)
   for(let x of [27,39])for(let y=56;y<=68;y+=3){b('#99562d',x,y,2,2);b(gold,x,y,2);b(lit,x,y)}
  }
 }
 if(hero){
  const y=short?74:79,flap=side?11:14
  f(ink,34-flap+2,65,34+flap-2,65,34+flap,y-1,37,y+1,33,y,34-flap,y-1)
  f(navy,34-flap+3,64,34+flap-3,64,33+flap,y-2,35,y-1,35-flap,y-2)
  f(shadow,39,65,32+flap,65,33+flap,y-2,40,y-1)
  p('#3a3e50',37-flap,66,37-flap,y-3,30,y-2)
  if(side||back)p(shadow,34,65,34,y-2,36,y-1)
  if(!side&&!back){
   p(blue,26,51,28,53,26,53,31,56)
   p(blue,41,51,39,53,42,53,28,56)
   p(ink,28,56,28,y-1)
   if(short)for(const x of [24,40]){
    b(ink,x,68,5,4);b(blue,x,68,5);b(navy,x+1,69,3,2)
   }
   for(const x of [30,37])for(const yy of [56,59,62,65,68]){
    b('#99562d',x,yy,2,2);b(gold,x,yy,2);b(lit,x,yy)
   }
  }
  if(!short&&back)for(let x of [26,40])for(let a of [67,71])b(gold,x,a,2,2)
 }
 if(hero&&!back&&!side){
  if(outfit?.ek2){l(ink,28,61,31,59,2);l(ivory,29,61,32,59)}
  if(outfit?.ek1){b(linen,41,61,3,4);b(linen,40,62,5,2);b(ink,42,61,1,4);b(ink,40,63,5)}
 }
 if(!short&&outfit?.gear&&outfit.gear!=='none'){
  f('#b9bbc0',36-w,65,34,66,32+w,65,33+w,68,34,70,35-w,68)
  p('#fff2d1',36-w,65,34,66,32+w,65)
  if(!back){b('#986439',side?25:33,66,4,4);b(gold,side?25:33,66,3,3)}
  if(outfit.gear==='sabre'){
   const hip=side?43:46
   l(ink,hip,66,hip+5,88,3);l('#4d5367',hip+1,71,hip+5,85);b(brassForSabre,hip,68,3,2);b(gold,hip-1,64,4,3);b(lit,hip,64,2,1);b(brassForSabre,hip+5,87,3,2)
  }
 }
 if(short&&['sabre','dagger'].includes(outfit?.gear)){
  const d=back?-1:1,x=34+(side?7:10)*d,y=outfit.gear==='dagger'?82:89
  l(ink,x,74,x+d*4,y,3);l(y===82?gold:blue,x,74,x+d*4,y);b(gold,x-1,74,3,2);b(gold,x+d*4-1,y-1,3,2)
 }
 }
 if(!side&&!both&&!saluting)arm(-1)
 if(!raised)arm(1)
 if(!shirt&&!short&&outfit?.gear==='dagger'){
  const x=side?40:back?19:48,d=back?-1:1
  l(ink,x-1,67,x+d*4-1,80,4);l(brassForSabre,x,68,x+d*4,80,2)
  l(lit,x,68,x+d*4,79);b(ink,x-1,62,4,7);b(ivory,x,62,2,6)
  b(gold,x-1,61,4,2);b(lit,x,60,2);b(gold,x-3,67,8,2)
  b(gold,x+d-1,71,4);b(gold,x+2*d-1,75,4)
 }
}
function cap({b,l,o,f,p},side,back,blueCover=false){
 const x=side?16:33
 f(ink,6,8,10,4,19,2,48,2,58,5,62,10,60,17,57,19,57,26,11,26,11,19,6,16)
 f(blueCover?shadow:silver,8,9,13,5,21,4,48,4,57,7,60,11,57,17,12,17,8,15)
 f(blueCover?navy:ivory,8,9,13,6,21,4,47,4,55,7,57,11,47,15,14,17,8,14)
 f(blueCover?blue:linen,15,14,32,11,25,14,43,12,38,15,13,17)
 b(navy,13,18,42,5);b('#39425c',15,18,22,2)
 if(back)return
 if(side){
  f(ink,3,26,12,23,40,23,29,27,17,30,2,30)
  p('#544956',5,27,14,25,30,25);b('#8b7b74',35,23,4,2)
 }else{
  f(ink,14,24,54,24,50,28,40,30,25,30,18,28)
  b('#524751',19,25,28,2);b('#887771',14,24,4,2);b('#887771',49,24,4,2)
 }
 cockade({b,l,p,o,f},x,18,true)
}
function konstantin(pen,side,back,blink,exp,bare,pose,mouth=0,values,ribbon,manualEyes){
 const {b,l,p,o,f}=pen,gaze=gazeTurn(pose)
 // The outline continues past the ear down to the ribbon, on both profiles.
 const crown=bare?[9,26,8,23,11,18,16,13,24,10,29,10,27,7,33,8,36,9,41,9,46,10,52,13,57,18,59,23,58,26]:[11,22,55,22]
 const sweep=bare?[11,27,10,23,13,18,18,14,25,11,32,11,30,8,35,10,40,10,46,11,52,15,56,19,58,24,56,27]:[13,23,54,23]
 const wave=bare?[12,26,11,23,15,17,20,14,26,12,34,12,32,10,36,11,42,11,48,13,53,17,56,22,56,27]:null
 f(brown,...crown,59,28,56,30,59,38,58,40,63,45,57,45,60,51,51,48,53,52,40,49,17,51,20,47,8,49,12,44,6,45,10,39,9,33,6,30,11,27)
 f(honey,...sweep,57,28,54,30,57,38,55,40,60,44,54,43,57,48,47,46,49,50,34,47,15,49,19,44,11,46,14,41,9,43,13,37)
 if(!back){
  let x=side?9:16
  f(brown,x,28,x+36,27,x+34,43,x+24,50,x+10,50,x,44)
  f(cheek,x+1,28,x+34,28,x+32,43,x+22,49,x+10,49,x+1,43)
  f(skin,x+2,31,x+31,31,x+30,43,x+21,48,x+11,48,x+2,43)
  if(side){b(warm,8,40,3,3);b(skin,9,40,5,2)}
  // Legacy defaults retain the familiar Q face; explicit fine-tuning uses the
  // same values as the bust. A closed eye is a drawn lid, not an absent eye.
  const tuned=Array.isArray(values)
  const normal=exp==='Calm'&&(!tuned||[4,0,-1,0,0,1,0,0].every((v,i)=>v===values[i])&&!values[8]&&!manualEyes)
  const eye=normal?5:tuned?Math.max(0,Math.min(6,values[0])):exp==='Tired'?3:exp==='Calm'?4:5
  const look=tuned?values[1]:0,vertical=tuned?values[2]:exp==='Calm'?-1:0
  const brow=tuned?values[3]:exp==='Focused'?-2:0
  const blush=tuned?values[5]:exp==='Shy'||exp==='Pretend sad'?3:1
  const tears=tuned?values[6]:exp==='Sad'||exp==='Pretend sad'?3:0
  const flushed=['','#edb694','#eba382','#e88c75','#df7769']
  for(const j of side?[15]:[21+gaze,39+gaze]){
   if(brow<0)l('#b78b59',j+1,side||j<30?33:34,j+5,side||j<30?34:33)
   else b('#c9a16c',j+1,33-(brow>=2?1:0),5)
   if(blink||eye===0){
    p('#754736',j,40,j+3,41,j+7,40)
   }else{
    const h=[0,1,2,3,4,6,7][eye]
    const y=43-h,shift=Math.max(-2,Math.min(2,gaze+look))
    b('#603323',j-1,y-1,9,1)
    const size=values?.[8]||0
    if(!size){
     b('#633631',j+1+shift,y,6,h)
     if(h>1)b('#ffb431',j+1+shift,y+1,5,h-1)
     if(h>2){const len=Math.min(h-1,2);b(ivory,j+2+shift,y+Math.max(0,Math.min(h-len,1+vertical)),2,len)}
    }else{
     const a=size+2,w=[3,4,6,7,8][a],pupil=[1,1,2,2,3][a],diameter=[3,4,6,7,8][a]
     const left=j+4+shift-Math.ceil(w/2),top=y+Math.max(0,Math.floor((h-diameter)/2)+vertical)
     const bottom=Math.min(43,top+diameter)
     for(let py=top;py<bottom;py++){
      const trim=w>=4&&diameter<=h&&(py===top||py===bottom-1)?1:0
      const x0=Math.max(j-1,left+trim),x1=Math.min(j+8,left+w-trim)
      b('#633631',x0,py,x1-x0)
      if(py>top||size<0)b('#ffb431',x0+Number(w>4),py,Math.max(1,x1-x0-(w>4?2:1)))
     }
     if(h>2){
      const len=Math.min(bottom-top-1,[1,2,2,3,4][a])
      const px=left+Math.floor((w-pupil)/2)
      b(ivory,px,Math.max(top,Math.min(bottom-len,top+1+vertical)),pupil,len)
     }
    }
   }
   if(blush>0){
    const width=[0,5,6,8,9][blush],height=blush>=3?blush-1:1
    b(flushed[blush],j+3-Math.floor(width/2),43,width,height)
    if(blush===4){b('#d78470',j,44);b('#d78470',j+3,44);b('#d78470',j+6,44)}
   }
   if(tears>0&&(j<30||tears===4)){
    b('#9eddec',j+1,42,2,1)
    if(tears>=2)b('#9eddec',j+1,43,2,tears===2?2:tears===3?4:6)
    b(ivory,j+1,42)
   }
  }
  let m=side?14:34+gaze,y=46
  const shape=mouthMode(exp,pose,mouth),smile=tuned?smileStep(values[4]):exp==='Happy'?2:exp==='Sad'||exp==='Pretend sad'?-2:0
  if(shape===3){b('#985a50',m,y-1);b('#985a50',m-1,y,3);b('#985a50',m,y+1)}
  else if(shape===2){b('#a15a46',m-1,y,3,2);if(smile)b('#a15a46',m+1,y-Math.sign(smile))}
  else if(shape===4){b('#a15a46',m-2,y-1,5,3);b('#d89c7c',m-1,y+1,3);if(smile)b('#a15a46',m+2,y-Math.sign(smile))}
  else if(shape===5)b('#89705d',m,y,2)
  else{
   b('#89705d',m-1,y,3)
   if(smile===1)b('#89705d',m+2,y-1)
   else if(smile)b('#89705d',m-2,y-Math.sign(smile)),b('#89705d',m+2,y-Math.sign(smile))
   if(Math.abs(smile)===3){b('#89705d',m-3,y-Math.sign(smile)*2);b('#89705d',m+3,y-Math.sign(smile)*2)}
  }

 }
 if(side){
  f(brown,...(bare?crown:[12,24,54,24]),57,32,54,36,58,43,48,42,53,48,39,46,33,50,25,46,29,45,23,40,26,33,17,31,12,34)
  f(amber,...(bare?sweep:[13,24,54,24]),56,31,53,35,57,41,51,40,55,45,45,43,48,47,38,45,35,48,27,46,31,44,25,39,27,33,18,30,13,32)
  f(flax,...(wave||[13,25,55,24]),57,28,51,30,54,34,51,38,54,40,46,39,48,43,41,41,40,44,32,44,27,39,30,34,26,31,22,30,16,32)
  f(cream,25,26,37,26,32,28,35,29,29,30)
  f(cream,32,32,35,31,33,36,37,40,40,40,36,42,30,38)
  f(cream,43,28,53,26,49,30,44,32,46,30,41,31)
  f(amber,45,32,44,37,48,41,44,40,41,36)
  f(flax,23,29,28,30,25,35,23,34,17,32)
  hairBow(pen,51,49,ribbon)
 }else if(back){
  f(amber,...(bare?sweep:[12,24,55,24]),58,29,54,30,57,38,54,40,57,45,48,42,50,47,39,45,32,49,23,45,17,48,20,43,10,46,14,41,8,43,12,38,10,33,7,30)
  f(flax,...(wave||[11,25,55,25]),57,29,51,30,55,38,50,37,53,41,45,39,43,44,38,41,31,45,23,41,20,44,19,39,12,42,15,38,12,31,8,30)
  for(let j of [14,26,40,49]){let y=j==26?32:29;f(cream,j-3,y,j+3,y-2,j+1,y+1,j+4,y+2,j-1,y+3)}
  for(let j of [18,31,44])f(amber,j,34,j+1,39,j+6,42,j,41,j-2,38)
  hairBow(pen,34,48,ribbon)
 }else{
  for(let i of [-1,1]){
   function lock(c,...a){f(c,...a.map((v,j)=>j%2?v:34+i*v))}
   lock(brown,15,25,21,24,27,30,23,31,26,39,23,40,26,44,19,43,21,48,13,45,17,44,12,40,14,35)
   lock(amber,15,25,21,24,25,29,21,31,24,38,21,40,24,43,17,41,19,46,15,45,19,44,13,40,15,35)
   lock(flax,15,25,21,25,24,29,20,31,23,37,19,36,21,41,15,39,16,33,13,31)
   lock(cream,15,28,21,27,18,30,19,34,16,32)
   lock(cream,17,35,18,39,21,41,16,40,15,38)
  }
  f(honey,...(bare?sweep:[17,25,47,25]),49,32,41,31,44,35,37,34,28,31,24,33,18,32)
  f(flax,...(wave||[16,25,47,25]),49,30,38,30,42,34,34,32,28,30,23,32,16,31)
  b(cream,29,30,5)
 }
 if(bare){
  f(cream,14,23,17,18,23,15,30,14,24,17,25,18,20,19,21,20)
  f(cream,33,17,40,13,46,15,52,20,45,18,46,20,39,17)
  if(back){p(amber,25,22,23,26,24,30);p(amber,42,23,45,26,45,31)}
  else if(side){p(amber,23,20,22,25,18,28);p(amber,42,23,47,26,51,27)}
  else {p(amber,33,18,29,22,33,26,38,28);p(amber,40,23,46,26,50,26);p(cream,28,22,24,25,22,29)}
 }
}
function wireless({b,p,f},side,back,blink){
 // Keep the same parted fringe, long tapered locks, and pale steel eyes at map scale.
 const ink='#29212e',low='#443235',base='#604a41',mid='#806454',hi='#987c66',
       outline='#6a403c',tone='#e8ae8c',fair='#ffe2c0',eye='#2f3143',iris='#738897',glint='#acc7cf'
 f(ink,12,21,55,22,56,29,60,34,56,33,59,39,62,42,57,41,61,48,55,45,56,50,51,47,47,50,46,47,40,51,35,49,29,51,26,48,20,51,20,48,14,51,15,46,9,50,11,43,7,45,11,39,6,40,11,34,6,34,11,29)
 f(low,13,23,53,23,55,30,58,33,54,31,57,38,59,40,54,38,58,46,53,43,54,47,50,45,47,48,46,45,39,49,35,47,29,49,27,46,21,49,22,45,16,49,17,44,12,47,14,40,10,42,15,36,10,38,16,31,10,33,13,29)
 f(base,15,24,53,24,54,29,56,32,53,31,58,39,53,37,55,42,51,39,51,44,47,42,45,45,38,44,39,47,33,44,29,46,25,43,22,46,21,42,16,45,18,39,13,43,16,37,12,36,16,32)
 if(back){
  f(mid,12,26,55,26,56,31,53,29,54,33,50,30,51,33,44,30,45,33,39,32,36,35,29,33,29,35,25,33,20,36,20,32,14,35,17,31,12,32)
  p(hi,15,29,23,27,21,29,29,27);p(hi,39,28,44,30,43,28,52,30)
  p(low,20,36,22,40,21,43);p(low,28,37,31,42,35,45);p(low,42,35,41,39,44,42)
  p(mid,37,37,35,40,36,43);p(mid,47,35,49,39,52,41)
  return
 }
 const x=side?9:15
 f(outline,x,28,x+34,27,x+37,40,x+30,47,x+24,51,x+14,51,x+3,44)
 f(tone,x+1,29,x+33,28,x+35,40,x+29,46,x+24,50,x+14,50,x+4,43)
 f(fair,x+3,30,x+28,30,x+34,40,x+27,46,x+23,49,x+15,49,x+5,43)
 if(side){
  f(outline,10,29,29,26,22,33,18,33,12,37,13,34,9,36)
  f(base,11,27,28,26,22,32,17,32,11,35,14,30)
  p(mid,14,32,19,30,17,32,23,30)
  f(ink,27,24,54,24,55,29,50,30,55,37,49,36,54,44,47,41,49,48,43,46,42,50,38,45,37,49,31,45,29,41,31,42,27,36,30,36,25,30)
  f(base,28,25,54,25,51,29,47,29,52,35,46,33,51,41,45,38,47,45,41,42,41,46,37,42,36,46,32,42,34,43,29,37,32,38,27,31)
  f(mid,32,27,50,25,54,28,48,28,49,30,43,29,45,32,36,29,39,32,34,30)
  p(hi,36,27,43,29,41,27,49,28)
  p(mid,32,32,35,36,39,38);p(low,38,33,40,37,43,41)
  p(outline,12,38,9,40,9,41,14,43);b(fair,11,40,5,2)
 }else{
  f(ink,13,21,56,21,55,28,59,33,53,31,58,38,54,37,56,44,51,40,50,44,47,38,48,36,43,33,41,30,35,34,36,31,29,35,29,33,22,36,18,41,17,39,14,46,14,38,17,32,12,35,10,34)
  f(base,14,24,55,24,54,28,57,32,50,30,55,36,52,34,54,41,50,37,50,41,48,38,49,36,43,32,41,28,37,32,39,29,31,33,33,30,24,34,25,32,17,37,16,39,17,34,21,30,14,33,11,34)
  p(mid,15,29,21,27,18,30,25,28);p(mid,44,29,48,31,47,29,52,32)
  p(hi,16,27,20,26,19,28,24,26);p(hi,48,27,52,29)
  b('#ba8364',32,41,1,2);b('#bd8361',32,43,2)
 }
 for(const j of side?[18]:[25,42]){
  p(base,j-4,35,j,34,j+3,34)
  if(blink){p(eye,j-4,40,j,41,j+4,40);continue}
  b(ivory,j-4,38,9,4);b(eye,j-3,37,6,5);b(iris,j-2,38,4,4)
  b(eye,j-5,37,10,1);b(eye,j-4,36,7);b(eye,j-2,42,4)
  b(glint,j-2,40,4,2);b(ivory,j-2,38)
 }
 const mx=side?13:31
 b(outline,mx,46,6);b(outline,mx+6,45,2)
}
function extraGesture({b,l,f,p},side,back,pose,short){
 let [tx,ty]=rise[pose],brim=['peak','tip','high'].includes(pose)
 const cloth=['fold','cloth','wipe','press'].includes(pose)
 let x=side?Math.round(21+(tx-55)*.54):Math.round(42+(tx-55)*.69),y=Math.round(ty*.78)+3
 if(brim&&side)x-=15
 if(brim&&ty<35)y+=5
 if(back){x=52;y=Math.max(37,y+9)}
 let ax=side?34:49,ex=side?29:55,ey=y<46?49:62,wx=x+(side?3:2),wy=y+6
 if(back){ex=58;ey=54}
 for(let [col,k] of [[ink,5],[navy,4]]){
  l(col,ax-k,54-k,ex-k,ey-k,k*2);l(col,ex-k,ey-k,wx-k,wy-k,k*2)
 }
 l(blue,ex+2,ey,wx+2,wy,2)
 if(!short){b(silver,ax-4,51,9,2);b(gold,ax-4,51,2,2)}
 if(back)return
 l(gold,wx-3,wy+4,wx+4,wy+1);l(ivory,wx-4,wy,wx+2,wy-2,2)
 if(cloth){
  b('#73849c',x-7,y-6,11,13);b(ivory,x-6,y-5,9,11)
  l('#b9c7d3',x-5,y-3,x+1,y-4);l(ivory,x-6,y+6,x-2,y+9,2)
 }
 b(warm,x-4,y-3,9,8);b(skin,x-3,y-3,7,7);b('#fff0d4',x-4,y-3,5,2)
 b(cheek,x-3,y+2,4);b(cheek,x-2,y,3)
}
function smallGesture({b,l,f,p},side,back,pose,short){
 let up=pose=='tuck'?2:pose=='tie'?1:0
 let x=(side?24:37)+(up?0:5),y=up?57-up:62
 if(back){x=50;y=up?64:67}
 let ax=side?34:49,elbow=ax+(side?2:4)
 f(ink,ax-6,50,ax+4,50,elbow+4,63,elbow+1,69,elbow-6,69,x-2,y+6,x+3,y)
 f(navy,ax-4,52,ax+3,52,elbow+2,63,elbow,67,elbow-5,67,x-1,y+6,x+2,y+1)
 if(!short){b(silver,ax-4,51,9,2);b(gold,ax-4,51,2,2)}
 if(back)return
 l(blue,x+5,y+1,elbow-2,63,2);l(gold,x+6,y+1,x+2,y+7)
 l(ivory,x+3,y,x-1,y+5)
 b(warm,x-4,y-2,7,6);b(skin,x-5,y-2,6,5);b('#fff1d2',x-5,y-2,5,2)
 p(warm,x-4,y+1,x-2,y,x,y+1)
}
function cuffFidgetSprite({f,b,p,l},side,back,pose,short){
 const n=pose==='shyCuff2'?1:pose==='shyGather'||pose==='shyRelease'?-2:0
 const y=n<0?67:64,x=(side?23:34)+n
 const arm=(ax,elbow,ey,wx,wy,far=false)=>{
  f(ink,ax-5,50,ax+5,50,elbow+5,ey,wx+5,wy+1,wx-2,wy+6,elbow-5,ey+4)
  f(far?shadow:navy,ax-3,52,ax+3,52,elbow+3,ey,wx+3,wy+2,wx-2,wy+4,elbow-3,ey+2)
  p(far?navy:blue,ax-3,55,elbow-2,ey+1,wx-1,wy+4)
  if(!short){b(silver,ax-4,51,9,2);b(gold,ax-4,51,2,2)}
  if(!back){l(gold,wx-3,wy+3,wx+4,wy);l(ivory,wx-3,wy+1,wx+3,wy-1,2)}
 }
 if(back){arm(19,15,64,22,68,true);arm(49,53,64,46,68);return}
 arm(side?29:19,side?27:18,66,x+4,y,true)
 arm(side?35:49,side?39:51,65,x-2,y+1)
 b(warm,x-4,y-2,10,6);b(skin,x-4,y-2,9,4);b('#fff0d4',x-3,y-2,5,1)
 b(warm,x+3,y-3,6,6);b(skin,x+2,y-4,5,6);b('#fff0d4',x+2,y-4,3,2)
 b(cheek,x+2,y,3)
}
export function officerSprite(paper,hero,dir,step,blink,exp,pose='still',outfit,mouth=0,values){
 const pen=paper(68,92),side=dir=='side',back=dir=='back'
 if(hero&&back&&rise[pose])pose="still"
 const hold=pose==='holdLeft'?-1:pose==='holdRight'?1:0
 const [what,item,level]=pose.split(':'),sit=what=='sit',worldSeat=what==='seat3d'
 if(sit||worldSeat||item)pose='still'
 const both=hero&&!step&&shyCuffPose(pose)
 const raised=hero&&!step&&(both||rise[pose]||['reach','tie','tuck'].includes(pose))
 const hunch=hero&&!step?shyPosture[pose]?.[1]||0:0
 uniform(pen,hero,side,back,step,sit||worldSeat||raised||!!item&&!back,hero?outfit:{officerRank:outfit?.officerRank,date:outfit?.date,firstMate:outfit?.firstMate},both||sit||worldSeat||item==="orca"&&!back,hunch,false,hold,pose==='salute')
 // Draw the nod with the nape anchored. Standing and walking keep their registration.
 const head=hero&&!step&&nodDepth(pose)?paper(68,56):pen
 if(hero)konstantin(head,side,back,blink||pose=='dip'||pose=='doze'||pose=='grin'||['rub','rub2','nod2','laugh','yawn','blink','bashful','giggle'].includes(pose),exp,outfit?.cap==='none',pose,mouth,values,outfit?.ribbon,outfit?.manualEyes)
 else if(outfit?.firstMate)hagSmall(head,side,back,blink)
 else wireless(head,side,back,blink)
 if(!hero||outfit?.cap!=='none')cap(head,side,back,outfit?.cap==='blue')
 if(head!==pen)nodHead(pen.g,head.c,pose,56)
 if(pose==='salute')salutingArm(pen,hero?19:17,hero?outfit?.coat==='shirt'?0:outfit?.rank==='Oberleutnant zur See'?2:1:outfit?.firstMate?3:outfit?.officerRank==='Kapitänleutnant'?3:2,hero&&outfit?.cap==='none'?32:28)
 const sleeves=hero&&outfit?.coat==='shirt'&&(raised||worldSeat||sit||item)?{...linenPen(pen),legFill:pen.f}:pen
 if(raised)(both?cuffFidgetSprite:rise[pose]?extraGesture:smallGesture)(sleeves,side,back,pose,!!outfit?.coat&&outfit.coat!=='rock')
 if(worldSeat)activity(sleeves,side,back,false,item,Number(level||0),true,outfit)
 else if(sit||item)activity(sleeves,side,back,sit,item,Number(level||0),false,outfit)
 return pen.c
}

// Full-sized sprite grid, including the same boot line as the other officers.
export function captainSprite(paper,blink,dir='front',step=0,outfit,pose='still'){
 const pen=paper(68,92),side=dir==='side',back=dir==='back'
 const world=pose.startsWith('seat3d'),seat=world||pose.startsWith('sit:')
 uniform(pen,false,side,back,step,seat,null,seat,0,true,pose==='holdLeft'?-1:pose==='holdRight'?1:0,pose==='salute')
 if(seat)activity(pen,side,back,!world,'',0,world,outfit)
 egidySpriteHead(pen,side,back,blink,outfit?.cap==='white',step)
 if(pose==='salute')salutingArm(pen,17,4,27,true)
 return pen.c
}

function salutingArm({f,l,p,b},x,r,y,glove=false){
 const cloth=r?navy:'#e5e4d9',hi=r?blue:ivory
 f(ink,x+3,51,x,61,3,55,0,51,1,46,9,y+5,17,y+9,11,48)
 f(cloth,x+2,52,x,59,4,54,1,51,2,46,10,y+7,15,y+9,9,49)
 p(hi,3,48,4,51,x-2,56);p(hi,10,y+8,6,46,9,48)
 for(let j=0;j<r;j++)l(gold,9-j,y+9+j*2,14-j,y+11+j*2)
 l(ivory,10,y+6,15,y+8,2)
 f(ink,8,y+6,14,y-1,23,y-2,22,y+1,17,y+4,15,y+8)
 f(glove?ivory:skin,10,y+5,15,y,22,y-1,16,y+3,14,y+7)
 l(glove?'#bbb8bc':cheek,15,y+2,20,y)
}
