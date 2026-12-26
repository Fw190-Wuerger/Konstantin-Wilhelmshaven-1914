// Each variant uses a shared silk palette for the front, back and side views.
export const ribbons={
 stripe:['#191c2b','#3d4558','#f6efd8','band'],
 red:['#742337','#ba3540','#f27c65','satin'],
 navy:['#142235','#254674','#f4e9c5','dots'],
 pine:['#a18a74','#efe2c4','#fffdf3','satin'],
 claret:['#572339','#842c45','#e9bd79','stripe']
}
export function hairBow({b,f,p,l},x,y,id='stripe'){
 const [shade,base,sheen,pattern]=ribbons[id]||ribbons.stripe
 f('#141929',x-8,y-3,x,y-1,x+8,y-3,x+8,y+5,x,y+3,x-8,y+5)
 for(const d of [-1,1]){
  f(shade,x+7*d,y-2,x,y,x,y+3,x+7*d,y+4)
  f(base,x+7*d,y-2,x+d,y,x+d,y+1,x+7*d,y+3)
  if(pattern==='dots'){b(sheen,x+4*d,y);b(sheen,x+6*d,y+2);b(sheen,x+6*d,y-1)}
  if(pattern==='stripe'){l(sheen,x+4*d,y-1,x+6*d,y+3);l(base,x+6*d,y-1,x+7*d,y+1)}
  if(pattern==='satin')p(sheen,x+6*d,y-1,x+4*d,y,x+3*d,y)
 }
 if(pattern==='band')b(sheen,x-6,y,13,2)
 b(shade,x-2,y-1,5,5);b(base,x-1,y,3,3)
 if(pattern==='satin')b(sheen,x-1,y,2)
}
export function napeBow({b,f,p,l},id='stripe'){
 const [shade,base,sheen,pattern]=ribbons[id]||ribbons.stripe
 f('#171b2b',24,51,42,57,57,51,61,54,57,66,43,61,29,66,22,54)
 f(shade,24,52,42,58,57,52,60,54,56,65,43,60,29,65,23,54)
 p(base,26,58,31,63,40,60,52,62,59,57)
 if(pattern==='band'){p('#dedbd4',24,56,39,61,59,55);l('#c3babb',25,57,36,61,2);l('#c3babb',49,59,58,56,2)}
 else{
  for(const d of [-1,1]){
   const x=d<0?27:57
   f(base,x+2*d,56,x-9*d,60,x-3*d,63,x,63)
   if(pattern==='dots')for(const [dx,y] of [[0,59],[-1,62],[-4,60],[-6,62]])b(sheen,x+dx*d,y)
   if(pattern==='stripe'){l(sheen,x,56,x-4*d,63);l(sheen,x+d,58,x-2*d,64)}
   if(pattern==='satin')p(sheen,x,60,x-2*d,60,x-5*d,61)
  }
 }
}
// Allow sleeve animations to use the same points for ordinary shirt linen.
const linenColors={'#282b38':'#e7e5d9','#272a37':'#e7e5d9','#191b26':'#bec5cc','#545869':'#a9b5c4','#474c5e':'#abb3bf','#434859':'#abb3bf','#43495c':'#fffbed','#42475a':'#a3aebc','#ffbf59':'#c7c9c9','#ffbe4d':'#c7c9c9','#acb7d0':'#eeeee2','#e5e2d5':'#fffdee'}
export function linenPen(pen){
 const alt={...pen}
 for(const key of ['b','f','p','l','o'])alt[key]=(color,...coords)=>pen[key](linenColors[color]||color,...coords)
 return alt
}
// 1914 EK II buttonhole ribbon and EK I pin-back cross, wearer's left.
// AWM C134527, C94062. Dimensions simplified for the portrait's pixel grid.
export function ironCrosses({f,l,b,p},fit,row){
 if(fit.ek2){
  f('#101119',69,row+4,74,row-1,81,row-1,71,row+9,69,row+9)
  l('#dddcd6',69,row+4,74,row-1,2);l('#e3e1d7',70,row+9,80,row-1,2)
 }
 if(fit.ek1){
  const x=109,y=row+10
  const rows=['.SSSSSSSSS.','..S#####S..','S..S###S..S','SS.S###S.SS','S#S#####S#S','S#########S','S#S#####S#S','SS.S###S.SS','S..S###S..S','..S#####S..','.SSSSSSSSS.']
  for(let j=0;j<11;j++)for(let i=0;i<11;i++){
   const kind=rows[j][i]
   if(kind!=='.')b(kind==='S'?'#d2d6dc':'#151620',x+i-5,y+j-5)
  }
  b('#626167',x-1,y,3);b('#53535a',x,y-3);b('#474854',x-1,y+3,3)
 }
}
// Brass scabbard, two suspension rings, ivory grip and crown (RMG 78745).
export function dagger({b,p,l,f,o},short=false){
 const edge='#161b29',brass='#804c27',gold='#c69443',light='#ffe28e'
 if(!short){p(edge,101,152,117,188,134,183);p(gold,102,152,118,187,134,182)
 p(edge,109,151,131,205,139,203);p(gold,110,151,132,204,139,202)}
 for(let y=-26;y<=53;y++){
  const x=138+Math.round(y*.21),v=174+y
  if(y>=0){
   const w=y>50?1:y>44?2:3
   b(edge,x-w-1,v,w*2+3);b(brass,x-w,v,w*2+1);b(gold,x-w+1,v,w+1);b(light,x-w+1,v)
   if([3,6,21,24,44,48].includes(y))b(brass,x-w,v,w*2+1)
   if(y===4||y===22){o(brass,x-5,v,3);o(light,x-5,v,2);o(edge,x-5,v,1);b(light,x-3,v,7)}
  }else{
   b(edge,x-4,v,9);b('#e6d7ac',x-3,v,7);b('#fff8d8',x-2,v,3)
   if(!(y%4))l('#af8246',x-3,v,x+3,v-1)
  }
 }
 b(edge,127,171,23,5);b(gold,127,172,23,3);b(light,128,172,21)
 o(brass,138,173,5,4);o(gold,138,173,4,3)
 b(light,138,170,1,6);b(light,136,172,5);p(light,135,174,138,176,141,174)
 o(edge,133,148,5,5);o(brass,133,148,4,4);b(gold,128,149,11,3)
 for(const dx of [-3,0,3])l(light,133+dx,149,133+dx,146)
 b(gold,133,141,1,5);b(gold,132,142,3);b(light,129,151,8)
}

// The same embroidered badge is sewn on to each officer's own cap.
export function cockade({b,l,p,o,f},x,y,small=false){
 const ink='#12131e',ivory='#fff7dc',gold=small?'#ffbe4d':'#e3a853',lit=small?'#ffea95':'#ffdf89'
 if(small){
 b(ink,x-8,15,17,8)
 for(let i of [-1,1]){
  l(gold,x+i*2,22,x+i*7,19);l('#c58537',x+i*3,23,x+i*8,20)
  for(let j=0;j<3;j++){b(lit,x+(4+j*2)*i,19-j,1,3);b(gold,x+(5+j*2)*i,21-j,2)}
 }
 b(ink,x-5,10,11,5);b(ink,x-3,8,7,8);b(ink,x-1,6,3,5)
 b(gold,x,6,1,5);b(gold,x-1,7,3);b(gold,x-3,10,7);b(gold,x-4,11,9,2);b(lit,x-3,14,7)
 for(let i of [-2,0,2])b('#92602e',x+i,11,1,2)
 o(ink,x,18,4);o(ivory,x,18,2);b('#c63832',x-1,17,3,3)
  return
 }
 f('#141620',x-6,y-3,x-4,y-8,x,y-11,x+4,y-8,x+6,y-2,x+5,y+4,x-5,y+4)
 for(let i of [-1,1]){p(gold,x+i*2,y+3,x+i*6,y+1,x+i*7,y-2);for(let j=0;j<3;j++)b(lit,x+i*(4+j),y-j,1,2)}
 b(gold,x-4,y-7,9,3);b(gold,x-1,y-10,2,4);b(lit,x-2,y-9,4);b(lit,x-3,y-4,7)
 for(let j of [-2,0,2])b('#936033',x+j,y-6,1,2)
 o(ink,x,y,3);o(ivory,x,y,2);b('#bc4535',x-1,y-1,3,3)
}
