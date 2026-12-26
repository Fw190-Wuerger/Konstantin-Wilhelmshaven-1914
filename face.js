import {promotedOn} from './wire-rank.js'
import {linenPen,cockade} from './finery.js'
import {hagBust} from './hagedorn.js'
import {egidy} from './egidy.js'
import {blondHead,straightenTie,handAction,shyPosture,shyCuffPose,cuffFidget,nodDepth,nodHead} from './konstantin.js'
import {cast,localHead} from './locals.js'
import {paper} from './art.js'
export const moods={
 Calm:[4,0,-1,0,0,1,0,0],Shy:[4,-2,1,1,1,3,0,0],Tired:[1,0,1,1,-1,0,0,0],Happy:[5,1,0,0,3,1,0,0],Sad:[4,-1,1,3,-2,1,2,0],'Pretend sad':[2,0,1,3,-2,1,3,0],Focused:[6,1,0,-2,0,0,0,0]
}
export const fine=[['Eyes',0,6],['Look left / right',-2,2],['Look up / down',-1,1],['Brows',-3,3],['Smile',0,5,1],['Blush',0,4],['Tears',0,4],['Iris size',-2,2]]
const navy='#191b27',lap='#383c4b',edge='#4c5265',ivory='#fff7dc',shade='#c9cad0',gold='#e3a853',lit='#ffdf89',ink='#281e2e'
export function portrait(mode='Calm',settings,frame='still',role='hero',outfit){
 const hero=role=='hero',officer=role=='officer',style=cast[role]||cast.sailor,sail=!hero&&style.type=='sailor',lady=style.type=='lady'
 const pen=paper(88,94),{c,g,b,l,o,p,f}=pen
 if(role==='captain')return egidy(pen,frame==='blink',outfit?.cap==='white')
 if(officer||role==='hagedorn')return radioPortrait(pen,mode,frame,outfit,role==='hagedorn')
 const shirt=hero&&outfit?.coat==='shirt'
 const [coat,trim]=shirt?['#f4eedc','#d6d8d6']:hero?['#282b38',lap]:style.coat
 const skin='#ffdab0',shadow='#d57860',hunch=hero?(shyPosture[frame]?.[1]||0):0
 // Frock coat, angled shoulders, high shirt collar.
 f(ink,0,94,5,78,12,71-hunch,31,63,35,53,53,52,57,62,73,69-hunch,80,76,87,94)
 f(coat,1,94,6,79,14,72-hunch,33,64,55,63,74,71-hunch,80,79,86,94)
 f(trim,1,94,7,78,13,74,21,73,14,89,11,94)
 f(shirt?'#b0b6be':navy,11,94,20,80,16,93,30,91,29,94)
 f(trim,58,68,72,71,77,78,69,74,63,80,53,89,52,94,47,94)
 f(shirt?'#b0b6be':navy,71,81,76,89,81,91,76,92,76,94,72,94)
 f(shadow,35,49,55,50,54,63,46,72,34,65)
 f(skin,37,55,51,58,54,65,48,70)
 f(shade,32,58,36,59,46,68,54,59,56,62,58,72,48,87,32,69)
 f(ivory,34,62,45,69,54,62,55,72,48,84,36,71)
 if(shirt){
  p('#a3aebc',31,61,32,70,38,78,45,72,52,77,58,69,56,62)
  b('#dad8d2',43,73,2,21);b('#fffbee',45,73,2,21)
  for(const y of [81,91]){o('#a4acb6',46,y,2);o(ivory,46,y-1,1)}
  p('#bfc5c9',17,73,22,78,24,91);p('#bfc5c9',72,72,66,81,65,91)
 }else{
 if(hero){
  f(navy,31,61,46,83,56,61,65,73,61,74,69,74,60,81,38,97,36,97,38,89,40,86,23,75,28,75,24,73)
  f(trim,30,64,44,81,40,85,26,76,31,76,26,73)
  f(trim,56,64,63,72,57,75,66,75,59,80,38,95,46,82)
  p(edge,26,76,39,84);p(edge,65,75,57,81,38,95)
 }else{
 f(navy,31,61,43,80,47,86,55,70,56,61,66,74,61,76,67,78,47,94,41,94,22,78,29,76,23,73)
 f(trim,30,64,45,84,49,89,26,78,32,77,25,73)
 f(trim,57,65,62,73,57,75,64,78,43,94,48,86)
 p(edge,24,74,30,67);p(edge,25,78,40,87);p(edge,45,93,63,78)
 }
 }
 f(ink,33,66,46,69,56,65,56,69,51,70,51,75,45,73,39,76,38,71,33,70)
 b(lap,39,70,3,3);b(edge,44,70,3,2);b(lap,48,69,2,3)
 if(hero&&!shirt){
  if(outfit?.coat!=='jackett')for(const [x,y,a] of [[10,71-hunch,1],[74,69-hunch,-1]]){
   for(let j=0;j<4;j++)l(j==0?navy:j==1?'#d3c2a4':j==2?'#96878a':navy,x,y+j,x+16*a,y-7+j)
   for(let j=2;j<16;j+=4)b('#8e4b42',x+a*j,y+2-j*.44)
   for(let i=0;i<4;i++)b([navy,'#f6eacd','#913d35',navy][i],x+a*(4+i),y+1,1,4)
   b(gold,x+a*15,y-5,2,2)
   if(outfit?.rank==='Oberleutnant zur See'){const sx=x+a*8,sy=y-2;b(gold,sx-1,sy,3);b(lit,sx,sy-1,1,3)}
  }
  for(let x of [29,59])b(gold,x,75,3)
  for(let x of [34,57]){o(ink,x,91,2);o(gold,x,90,2);b(lit,x-1,89,2);b('#955536',x,91,2)}
 }
 if(lady){f(ivory,29,70,43,82,49,86,61,72,62,76,54,94,33,94);o('#e2984a',45,73,3)}
 if(sail){f('#304876',21,68,44,81,56,64,62,68,47,89,35,84);p(ivory,22,71,44,85,58,67)}
 if(hero){
  // Fit the shoulder/torso silhouette inside the same original head registration.
  const jacket=paper(88,94);jacket.g.drawImage(c,0,0);g.clearRect(0,0,88,94)
  g.drawImage(jacket.c,5,0,78,94)
  paintKonstantinHead(pen,mode,settings,frame,outfit?.cap,outfit?.ribbon)
 }
 else localHead(pen,role,style,mode,frame)
 if(sail){
  f(navy,11,15,15,11,32,7,63,3,72,5,73,8,65,21,65,25,39,28,20,28)
  f(outfit?.cap==='blue'?'#313c51':shade,12,15,17,11,45,6,66,4,72,6,69,12,64,19,21,24)
  f(outfit?.cap==='blue'?'#43516a':ivory,13,14,33,9,62,5,71,6,65,12,58,14,31,18,23,21)
  f(outfit?.cap==='blue'?'#354057':'#ebdfc7',18,15,33,13,50,10,33,15,22,17)
  f(outfit?.cap==='blue'?'#5b667b':'#fffdf3',29,11,47,7,66,5,58,8,42,10)
  f(navy,19,21,40,17,60,15,65,16,65,23,45,26,20,28)
  f(lap,20,22,44,18,61,16,64,17,64,21,23,26)
  for(let j=27;j<60;j+=3)b(gold,j,24-Math.floor((j-24)/6),2,1)
  let y=sail?12:19;o(ink,50,y,3);o(ivory,50,y,2);b('#bc4535',49,y-1,3,3)
 }
 if(hero){const sleeves=shirt?linenPen(pen):pen;straightenTie(sleeves,frame);if(shyCuffPose(frame))cuffFidget(sleeves,frame);else handAction(sleeves,frame);return c}
 const layer=paper(88,94)
 layer.g.translate(88,0);layer.g.scale(-1,1);layer.g.drawImage(c,0,0);return layer.c
}
// The bust and the standing figure have separate uniforms.
export function paintKonstantinHead(pen,mode,settings,frame,cover='white',ribbon){
 // The narrow nod changes the head's vertical projection only, at the fixed nape.
 if(nodDepth(frame)){
  const head=paper(88,67)
  drawHead(head,mode,settings,frame,cover,ribbon)
  nodHead(pen.g,head.c,frame,67)
 }else drawHead(pen,mode,settings,frame,cover,ribbon)
}
function drawHead(pen,mode,settings,frame,cover,ribbon){
 const {g,b,l,f,p,o}=pen
 g.save()
 blondHead(pen,mode,settings||moods[mode]||moods.Calm,frame,cover==='none',ribbon)
 if(cover==='none'){g.restore();return}
 serviceCap(pen,cover)
 g.restore()
}
export function serviceCap(pen,cover){
 const {b,f,p,l,o}=pen
 // Off-white cloth over a black band. A narrow strap catches a different light from the peak.
 const rim='#0d0e18',band='#1c1c25',glint='#656a77'
 f(rim,10,15,12,11,23,7,42,3,54,3,66,5,73,9,74,13,70,17,66,19,65,24,42,27,19,28,18,23,12,20)
 f(cover==='blue'?'#1f202c':'#bbb7b5',11,14,14,11,25,7,43,4,54,4,67,7,72,10,73,13,68,18,20,23,13,19)
 f(cover==='blue'?'#282b38':'#ede4d0',12,14,25,8,45,4,54,4,65,7,72,10,70,14,61,15,38,17,19,21,13,18)
 f(cover==='blue'?'#282b38':'#fffae9',13,14,25,9,44,5,54,5,65,8,71,10,66,13,58,11,60,13,35,16,24,18,15,18)
 p(cover==='blue'?'#383c4b':'#d8cdb9',16,17,25,13,42,9,34,12);p(cover==='blue'?'#51566a':'#fffef9',31,9,46,6,55,6,65,9)
 f(rim,18,20,31,16,49,13,61,14,67,16,66,23,48,25,19,28)
 f(band,19,21,30,17,50,14,61,15,65,16,65,21,38,23,20,26)
 p('#33343c',21,21,35,17,42,16);p('#363639',58,16,64,17)
 f(rim,28,25,42,22,65,21,74,24,73,26,66,29,53,31,40,30,32,28)
 f('#21222c',33,26,47,23,65,23,72,25,64,28,53,30,41,29)
 f('#393c47',42,28,49,25,65,24,60,27,51,29)
 p(glint,50,29,58,27,65,26);b('#95959a',55,27,4);b('#525560',38,28,4)
 cockade(pen,50,19)
 f('#090a10',19,25,34,23,52,22,66,21,66,24,46,25,20,28)
 p('#444753',20,25,36,23,51,23,63,22);b('#828795',40,23,7);b(glint,26,24,3);b('#23252e',53,23,9)
 for(let x of [29,61]){let y=x==29?24:22;b('#565968',x,y,2,3);b(rim,x+1,y,1,2)}
 b(gold,21,25,2,2);b(lit,21,25);b(gold,65,22,2,2)
}
export function drawFace(target,mode,values,frame,role,outfit){
 let image=portrait(mode,values,frame,role,outfit)
 target.width=image.width;target.height=image.height
 target.getContext('2d').drawImage(image,0,0)
}


// Matthias keeps the same portrait on both ships. Only his rank changes.
function radioPortrait(pen,mode,frame,outfit,hag){
 const {b,f,l,p,o,c}=pen,skin=hag?'#f3ba8d':'#f8d8bb',warm=hag?'#cd7855':'#c98970',
   jaw='#693b38',promoted=outfit?.officerRank==='Kapitänleutnant'||outfit?.date>=promotedOn
 const smile=mode=='Happy',listening=mode=='Focused',talk=frame=='speak'
 // Broader shoulders and a three-quarter turn towards Konstantin.
 f(ink,0,94,2,77,9,70,28,63,31,55,55,51,62,64,81,70,88,78,88,94)
 f('#282b37',1,94,4,77,12,70,30,63,57,63,79,71,87,79,87,94)
 f(lap,4,79,11,72,19,70,13,81,10,94,3,94)
 f(navy,9,94,12,85,19,77,16,91,25,94)
 f(lap,57,68,76,73,83,79,86,91,80,83,71,79,66,94,60,94)
 f(navy,67,94,72,80,74,92,85,94)
 f(jaw,29,48,58,46,57,64,33,73,29,62)
 f(warm,31,49,56,49,55,64,34,71,31,61)
 f(skin,47,55,55,51,54,63,36,70)
 f(shade,28,58,33,66,44,66,56,57,60,63,48,78,34,86,24,66)
 f(ivory,28,61,33,68,45,68,56,59,51,68,35,83,28,69)
 f(navy,24,62,35,82,56,59,65,73,59,75,65,78,36,94,29,94,13,77,19,75,14,72)
 f(lap,24,64,34,83,31,89,17,78,23,76,18,72)
 f(lap,57,63,61,71,55,74,60,77,33,94,28,94)
 p(edge,55,65,31,91);p(edge,60,77,37,90);p(edge,19,73,24,67)
 f(ink,27,65,34,68,43,65,41,72,36,71,31,73,26,70)
 b(lap,29,68,3,2);b(edge,33,68,3,3);b(lap,38,68,3,2)
 for(let [x,y,d] of [[6,71,1],[83,70,-1]]){
  for(let j=0;j<4;j++)l([navy,'#d3c2a4','#96878a',navy][j],x,y+j,x+d*18,y-7+j)
  for(let j=2;j<17;j+=4)b('#8e4b42',x+d*j,y+2-j*.39)
  b(gold,x+d*16,y-5,2,2)
  if(!hag)for(const i of promoted?[5,11]:[8]){
   const sx=x+d*i,sy=y+1-Math.round(.39*i)
   b('#b58050',sx-1,sy,3);b(lit,sx,sy-1,1,3);b('#fff1b8',sx,sy)
  }
 }
 for(let x of [25,47]){o(ink,x,91,2);o(gold,x,90,2);b(lit,x-1,89,2);b('#955536',x,91,2)}
 if(hag)hagBust(pen,smile,frame)
 else{
  // Soft side part and long, feathered ends. The nape sits behind the shirt collar.
  const outline='#2b2330',deep='#433237',brun='#5e4940',mid='#765d50',shine='#937567'
  const contour='#5a3536',warm='#c98970',tan='#e7b396',fair='#f8d8bb',light='#ffe6c9'
  const brow='#493439',eye='#303041',steel='#687f94',pale='#9fb6c3'
  f(outline,14,20,26,13,50,11,63,16,68,21,69,31,73,35,68,34,70,39,74,43,69,42,70,48,74,53,68,51,69,56,63,51,61,57,56,60,57,54,50,58,47,54,43,55,31,56,27,60,23,57,18,60,19,55,13,61,12,55,10,57,12,47,14,43,9,45,13,39,8,40,5,37,13,35,15,31,10,32,6,30,12,28)
  f(deep,15,24,57,20,65,25,67,35,70,41,66,40,70,51,65,47,66,51,62,48,59,55,57,56,58,51,48,56,44,50,21,54,19,53,14,58,14,49,12,51,16,39,10,42,15,36,10,38,8,37,15,33)
  f(brun,49,23,65,22,68,32,71,34,66,32,68,37,64,35,66,43,70,48,64,45,64,48,61,46,59,52,57,53,58,50,52,53)
  f(brun,12,30,21,24,23,51,19,48,17,53,15,54,17,46,13,49,16,36,12,39,9,38,15,36,18,29,12,31,9,30)
  p(mid,59,29,63,38,68,42);p(mid,61,42,62,47,59,51)
  f(outline,56,43,66,42,67,48,72,55,67,53,66,57,62,52,61,57,55,60,56,52,50,56)
  f(deep,58,43,65,44,66,49,69,53,65,51,65,54,62,49,60,56,57,58,58,50,55,53)
  f(brun,62,43,64,48,63,46,62,49,60,52,61,46,58,50)
  p(mid,62,44,61,49,59,53)
  // The face turns towards the shorter side of the fringe.
  f(contour,18,32,27,22,54,22,61,38,56,49,49,56,39,63,33,63,25,57,20,52,17,43)
  f(warm,19,31,51,23,59,38,55,49,46,57,38,62,34,62,26,57,21,51,18,42)
  f(fair,20,29,51,24,57,36,54,48,47,55,38,62,34,62,26,56,21,51,19,42)
  f(light,20,34,42,26,52,33,53,41,50,45,48,52,36,60,33,60,25,54,21,49)
  f(tan,20,30,48,22,56,30,56,40,50,34,44,29,39,26,33,34,33,30,25,36,19,40)
  f(fair,26,33,40,25,49,32,50,34,39,31,29,36,21,38)
  const lower=listening?1:smile?-1:0,shut=frame==='blink'||(frame==='grin'&&smile)
  // Level lids. Both pupils are registered on the same baseline.
  for(const [x,w] of [[25,5],[45,6]]){
   p(brun,x-w,35,x-2,33+lower,x+2,33+lower,x+w,34)
   p(mid,x-w+2,35,x-2,34+lower,x+2,34+lower)
   if(shut){p(eye,x-w,41,x-2,smile?39:42,x+2,smile?39:42,x+w,41);continue}
   const y=smile?39:38
   f('#fff7e8',x-w,y,x+w,y,x+w-2,43,x+1,44,x-3,44)
   f(eye,x-4,y,x+2,y,x+2,42,x,44,x-2,44,x-4,42)
   b(steel,x-3,y+1,5,3);b(pale,x-2,42,3);b('#f6f5ea',x-3,y+1)
   p(brow,x-w-1,y,x-3,y-1,x+2,y-1,x+w,y)
   b(eye,x-w+1,y,2*w-1);b(brow,x-2,43,3);b(tan,x-2,44,4)
  }
  p(tan,34,42,32,46,35,48);p(warm,33,43,31,46,33,47)
  if(talk){f('#8e4842',32,52,41,52,39,55,34,55);b('#fff6d9',33,52,7);b('#dc8c79',35,54,4)}
  else if(smile){p(contour,31,52,34,53,38,53,42,51);b('#cd8a72',35,54,4)}
  else if(listening||mode==='Sad')p(brow,32,53,35,52,40,52,41,53)
  else p(brow,32,52,39,52,41,51)
  // Bangs cross the forehead in two unequal fans. Leave the brows visible.
  f(outline,13,22,23,13,42,15,45,20,40,27,33,33,35,28,28,34,24,34,26,31,20,36,18,42,17,47,14,42,11,48,13,40,16,34,12,35,18,26)
  f(brun,15,22,30,15,44,19,40,26,36,30,38,25,32,30,27,33,29,28,19,35,17,42,15,38,13,42,19,30,15,33)
  f(mid,17,25,25,21,38,21,32,26,29,27,31,24,22,30,24,26,17,31)
  p(shine,21,26,27,23,25,25,31,23);p(mid,17,31,13,36,9,37)
  f(outline,42,18,57,15,66,20,66,26,70,31,66,30,69,37,63,34,65,38,71,44,64,42,68,47,62,44,61,48,57,44,54,47,55,42,53,38,48,33,44,25)
  f(brun,44,20,60,18,65,23,64,26,68,30,63,28,66,34,60,31,63,37,68,43,62,40,63,44,57,40,56,43,56,39,50,32,47,26,54,32,49,26)
  f(mid,49,23,62,23,66,29,62,27,64,31,57,26,60,33,56,31)
  p(shine,54,24,59,27,58,25,63,27)
  p(mid,54,34,58,38,62,39);p(deep,59,27,61,32,65,37)
  if(outfit?.cap==='none'){
   f(outline,12,27,12,20,19,13,29,7,36,7,40,6,46,9,50,8,59,11,64,15,67,20,66,26,58,24,48,19,45,17,42,23,33,26)
   f(brun,14,26,13,20,21,13,29,8,36,8,40,7,46,10,50,9,58,12,63,16,66,21,65,25,58,23,47,18,45,16,40,23,33,25)
   f(mid,14,21,22,13,34,10,29,13,36,12,29,17,27,15,22,19,21,17)
   f(mid,45,11,51,11,60,15,63,19,57,16,58,19,51,15)
   p(deep,47,11,45,14,44,20);p(shine,19,17,25,14,24,16,28,14)
   f(brun,14,20,33,17,42,15,39,22,28,25,17,26)
   p(mid,16,21,24,17,19,21,26,18);p(deep,34,25,40,21,43,16)
   return c
  }
 }
 if(!hag){
  pen.g.save()
  pen.g.translate(84,0)
  pen.g.scale(-1,1)
  serviceCap(pen,outfit?.cap)
  pen.g.restore()
  return c
 }
 // Same service cap and badge, worn more level and further down over the brow.
 f(ink,10,12,16,8,51,3,69,6,76,10,77,14,68,23,66,28,18,30,15,22)
 f(outfit?.cap==='blue'?'#303b50':shade,12,13,17,9,51,5,69,7,75,11,74,15,66,23,16,21)
 f(outfit?.cap==='blue'?'#43516a':ivory,12,12,20,9,45,6,66,7,73,10,60,14,37,15,16,20)
 f(outfit?.cap==='blue'?'#526078':'#fffdf1',17,12,39,8,60,7,41,10,24,14)
 f(outfit?.cap==='blue'?'#303b52':'#e9dfcc',49,12,71,10,63,13,66,15,49,15)
 f(navy,16,18,33,15,56,16,68,19,66,28,42,26,17,29)
 f(lap,18,19,34,17,55,18,66,20,65,25,38,23,19,26)
 f(ink,8,28,18,24,39,23,57,25,41,30,19,33,10,31)
 f('#52424a',10,28,21,25,51,25,39,29,20,31,12,30)
 p('#998379',13,30,21,31,36,28)
 p('#6c5250',16,24,35,23,64,26);b(gold,60,24,2,2)
 cockade(pen,32,19)
 return c
}
