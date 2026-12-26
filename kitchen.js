// The Jade dining room. Small stamped illustrations on the same white saucer
// as the café. Menu, plate and takeaway all use the same stable recipe key.
const cups=['tableWater','strong','milk','black','tea','cocoa','water','spritzer','spice','barley','linden','frisian']
const pastry=['vanillaSlice','cake','apple','pastry','choc','berryTorte','souffle','pearTart','grutze','petits','custard','truffle','quark','plum','baked','crown','mocha','parfait','dumpling','meringue','walnut','gateau']
export const mealKind=id=>cups.includes(id)?'cup':pastry.includes(id)?'cake':'savoury'

const ink='#372334',wine='#772b39',brown='#824133',caramel='#b3693f',amber='#df8e3c',gold='#ffc654',cream='#ffe9ae',white='#fffdef',clay='#c28869',porcelain='#efcfab',teal='#36656a',leaf='#49704a',pea='#90af54',lid='#d3d578',red='#d04837',coral='#fc8663',pink='#f1a284',berry='#592a4e',lilac='#aa5472',sky='#a6cecb',silver='#668596'
export function kitchen(id,{b,l,o,f,p}){
 const pepper=(col,...spots)=>{for(let i=0;i<spots.length;i+=2)b(col,spots[i],spots[i+1],2)}
 function drop(x,y,dark,lit,r=3){
  o(dark,x,y,r);o(lit,x,y-1,r-1);b(white,x-1,y-2,2)
 }
 function sprig(x,y){
  l(leaf,x-3,y+2,x+3,y-2)
  for(const a of [-2,1]){b(leaf,x+a,y-2,2,3);b(pea,x+a+1,y,3,2)}
 }
 function citrus(x,y){
  o(amber,x,y,4,3);o(white,x,y-1,4,3);o(gold,x,y-1,3,2)
  l(cream,x-2,y-3,x+2,y);l(white,x-2,y+1,x+2,y-3)
 }
 function bowl(fill,gleam){
  f(ink,2,8,30,8,28,15,22,21,10,21,4,15)
  f(clay,3,8,29,8,27,15,21,20,11,20,5,15)
  f(porcelain,4,8,27,8,24,15,19,20,11,20,5,15)
  f(white,5,9,20,9,18,17,12,19,7,16)
  p(teal,5,14,11,17,21,17,27,14)
  o(ink,16,9,14,6);o(white,16,9,13,5);o(fill,16,9,11,4)
  p(gleam,7,9,10,7,15,6);b(gleam,21,11,3)
 }
 function pot(){
  f(ink,4,10,28,10,26,19,20,21,12,21,6,19)
  f(clay,5,10,27,10,25,18,20,20,12,20,7,18)
  b(porcelain,8,11,15,8)
  for(let j=8;j<25;j+=3)b(j<18?white:cream,j,11,2,8)
  o(ink,16,10,13,5);o(white,16,10,12,4)
 }
 function omelet(x,y){
  o(caramel,x,y,6,4);o(white,x,y-1,6,4)
  o(amber,x,y-2,3,2);b(gold,x-2,y-3,4,2);b(white,x-1,y-3)
 }
 function toast(){
  f(ink,3,10,22,5,30,10,30,15,10,21,3,17)
  f(brown,4,11,22,6,29,10,29,14,10,20,4,16)
  f(caramel,4,11,22,6,29,10,29,12,10,18,4,15)
  f('#edba77',5,11,21,7,28,11,10,17,5,14)
 }
 function dome(x,y,r,base,light){
  o(brown,x,y,r,4);o(base,x,y-2,r,5);o(light,x-1,y-4,r-2,3);b(cream,x-3,y-5,4)
 }
 function ring(x,y){
  o(brown,x,y,9,4);o(caramel,x,y-2,9,4);o(gold,x,y-3,8,3)
  o(brown,x,y-2,4,2)
 }
 function meat(sauce,crust){
  f(ink,4,13,10,7,18,6,24,10,28,14,27,17,16,20,6,18)
  f(sauce,5,13,11,8,18,7,23,10,27,14,26,16,16,19,6,17)
  f(crust,6,13,11,8,18,7,23,11,24,14,16,16,7,16)
  p(cream,8,13,12,10,16,9)
 }
 function fillet(base,stripe){
  f(ink,2,15,8,9,19,7,25,9,31,13,30,16,18,19,8,18)
  f(stripe,3,15,9,10,19,8,25,10,30,13,29,15,18,18,8,17)
  f(base,4,14,10,10,19,8,24,10,28,13,18,16,8,16)
  for(let j=10;j<24;j+=4)l(stripe,j,10,j+3,14)
  b(cream,8,12,3)
 }
 function butter(x,y){
  b(amber,x-4,y,9,5);b(gold,x-4,y,8,4);b(cream,x-4,y,8,2)
 }
 function torte(base,filling,top){
  f(ink,3,7,22,2,29,6,29,16,23,20,4,17)
  f(brown,4,8,22,3,28,6,28,16,23,19,5,16)
  f(base,4,7,23,9,23,19,4,16)
  for(const y of [10,14]){l(filling,5,y,22,y+2,2);l(filling,23,y+2,27,y)}
  f(top,4,7,22,3,28,6,23,9,5,8)
 }
 switch(id){
 case 'roll':
  dome(12,15,10,amber,gold);p(brown,7,13,10,11,13,9)
  b(ink,18,6,12,13);b(caramel,19,7,10,11);b(amber,20,8,7,9);b(gold,21,9,3,7)
  b(brown,17,5,14,3);b(cream,18,5,12,2);b(white,19,11,9,4);b(amber,22,12,3,2)
  butter(11,12);break
 case 'egg':
  o(brown,16,19,7,2);o(white,16,18,6,2);b(porcelain,14,13,5,6)
  o(ink,16,9,8,8);o(porcelain,16,9,7,7);o(white,16,8,6,6)
  o(amber,16,5,5,3);o(gold,16,5,4,2);b(white,14,4,3)
  o(teal,16,13,8,4);o(sky,16,12,7,3);b(white,10,11,11)
  pepper(leaf,12,5,16,3,18,6);sprig(25,16);break
 case 'ham':
  toast()
  for(const x of [20,14,8]){
   const y=x===20?7:x===14?9:11
   o(wine,x,y,7,4);o(pink,x,y-1,6,3);b(red,x-3,y-1,7,3)
   p(cream,x-4,y-2,x-1,y-3,x+4,y-2)
  }
  sprig(21,12);break
 case 'porridge':
  bowl('#deaa66',cream)
  for(let i=0;i<3;i++){const x=11+4*i;o(red,x,10-i,4,2);o(cream,x-1,9-i,4,2)}
  pepper(caramel,10,9,18,6,14,11,21,10);break
 case 'troutToast':
  toast()
  for(const x of [7,12,17]){
   const y=14-Math.floor(x/3)
   f(brown,x-2,y,x+2,y-5,x+8,y-2,x+7,y+3,x+2,y+2)
   f(coral,x-2,y,x+2,y-5,x+7,y-2,x+6,y+2)
   l(cream,x+2,y-4,x+3,y)
  }
  sprig(22,8);break
 case 'jam':
  b(ink,7,4,19,15);b(ink,9,18,15,3);b(teal,8,5,17,13)
  b(leaf,9,7,15,12);b(pea,10,8,11,9);b(cream,8,11,17,5);o(leaf,17,13,3,2)
  b(wine,6,3,21,4);b(red,7,3,19,3);b(coral,8,3,8);b(white,10,7,2,4)
  drop(25,17,leaf,lid);drop(29,16,leaf,pea);break
 case 'pears':case 'quark':
  bowl(porcelain,white)
  o(white,13,8,6,4);o(white,18,7,6,4)
  for(let x=13;x<24;x+=5){
   o(id==='quark'?amber:leaf,x,9,4,3);o(cream,x-1,8,4,3);b(brown,x-1,8)
  }
  if(id==='quark')p(amber,9,6,14,8,17,6,22,9,25,8)
  else sprig(9,7)
  break
 case 'omelette':
  f(brown,3,14,10,8,20,5,27,8,30,13,26,17,11,20,4,18)
  f(amber,4,14,11,8,20,6,26,8,29,13,25,16,11,19,5,17)
  f(gold,4,14,11,8,20,6,26,8,28,12,10,17,5,16)
  p(cream,7,13,13,9,22,7);pepper(leaf,8,13,15,9,13,13,19,11,22,9,24,12,15,14);break
 case 'bun':
  dome(16,14,11,amber,'#f4b45d')
  for(const [x,y] of [[10,10],[12,14],[18,11],[21,8],[24,13],[9,16],[20,16],[15,9]])o(wine,x,y,1)
  break
 case 'pretzel':
  for(const [col,w,off] of [[brown,6,-2],[caramel,4,-1],[amber,2,-1]]){
   const xy=[9,16,24,4,28,6,29,11,25,16,19,18,12,18,7,16,4,11,5,6,9,4,24,16]
   for(let j=2;j<xy.length;j+=2)l(col,xy[j-2]+off,xy[j-1]+off,xy[j]+off,xy[j+1]+off,w)
  }
  pepper(white,7,4,16,9,22,5,26,12,8,16,19,17,4,9);butter(24,15);break
 case 'pancakes':
  for(const y of [16,13,10,7]){o(brown,16,y,12,4);o(amber,16,y-1,11,3);o(gold,16,y-2,10,2)}
  p(caramel,8,6,13,5,15,8,18,7,24,9,24,14);butter(15,2);break
 case 'broth':case 'pea':case 'celeriac':case 'consomme':
  bowl(id==='pea'?pea:id==='celeriac'?cream:id==='broth'?caramel:amber,id==='pea'?lid:white)
  if(id==='pea')for(const [x,y] of [[12,7],[15,10],[20,7]]){b(brown,x,y,4,3);b(gold,x,y-1,3,3)}
  if(id==='consomme')for(let x=10;x<24;x+=6)drop(x,x===16?10:8,caramel,cream)
  if(id==='broth')pepper(gold,9,9,19,6,20,10,16,11)
  if(id==='celeriac'){o(porcelain,16,9,6,2);o(white,17,9,4,1)}
  sprig(id==='pea'?22:13,8);break
 case 'beef':
  for(const [x,y] of [[10,9],[8,13],[14,8],[16,10],[13,13]]){
   o(berry,x,y,5,4);o(lilac,x,y-1,4,2);p(pink,x-3,y-2,x-1,y,x+2,y-2)
  }
  for(let i=0;i<3;i++){
   const x=13+i*4,y=14-i
   f(ink,x-3,y,x,y-4,x+4,y-5,x+7,y+2,x+4,y+5,x+1,y+4)
   f(brown,x-2,y,x,y-4,x+4,y-4,x+6,y+2,x+3,y+4)
   l(caramel,x,y-3,x+4,y+1,2)
  }
  sprig(23,9);break
 case 'sole':case 'pike':case 'soleMash':case 'almonds':
  if(id==='soleMash'){dome(12,12,8,cream,white);b(gold,11,5,5,2)}
  else if(id==='sole')citrus(9,7)
  else sprig(15,6)
  fillet(id==='sole'?gold:id==='pike'?sky:cream,id==='pike'?silver:caramel)
  if(id==='almonds')for(let x=8;x<23;x+=4)l(amber,x,11+x%3,x+3,9+x%3)
  if(id==='pike'||id==='soleMash')sprig(20,12)
  break
 case 'potato':case 'creamed':
  if(id==='creamed')o(white,16,15,13,5)
  for(const [x,y] of [[11,10],[20,9],[24,14],[9,15],[17,14]]){
   o(caramel,x,y,5,4);o(id==='creamed'?cream:gold,x,y-1,5,3);b(id==='creamed'?white:cream,x-3,y-3,5,2)
  }
  if(id==='creamed')p(white,6,15,10,13,15,15,19,12,23,12,26,15)
  else pepper(leaf,9,12,12,15,18,8,16,4,21,11,16,10,19,15,24,12)
  sprig(13,8);break
 case 'ragout':
  bowl(cream,white)
  for(const x of [9,14,19,22]){
   const y=x%2?9:6
   o(caramel,x,y,4,3);o('#efc584',x-1,y-1,3,2);b(cream,x-2,y-2,3,2)
  }
  pepper(leaf,8,7,12,10,19,7,22,10,15,8);pepper(coral,12,5,17,10);break
 case 'pickled':
  bowl(porcelain,white)
  for(const x of [10,16,22]){o(silver,x,8,4,3);o(sky,x,7,3,3);o(white,x,7,2);b(teal,x-1,6,2,2)}
  p(red,10,11,14,12,20,10);b(cream,13,10,6,2);break
 case 'asparagus':
  for(let j=0;j<4;j++){
   const x=5+j*3,y=13+j*2
   l(leaf,x-1,y,x+13,y-9,3);l(pea,x-1,y,x+13,y-9,2);l(lid,x,y,x+10,y-7)
   o(leaf,x+14,y-9,3,2);b(pea,x+13,y-10,4,2)
  }
  butter(16,8);break
 case 'mushroom':
  for(const y of [16,13,10])ring(16,y)
  for(const [x,y] of [[12,7],[19,5],[17,10],[23,9]]){
   b(cream,x-1,y,3,4);o(brown,x,y,4,2);o(caramel,x,y-1,3,2);b(cream,x-2,y-2,2)
  }
  sprig(10,9);break
 case 'shrimp':
  toast()
  for(const x of [8,13,18,23]){
   const y=14-Math.floor(x/3)
   o(wine,x,y,4);o(coral,x,y-1,4);o(cream,x-1,y,2);b(pink,x-2,y-4,3,2);b(red,x+1,y+2,3,2)
  }
  sprig(15,6);break
 case 'cucumber':
  bowl(leaf,pea)
  for(const [x,y] of [[10,7],[16,6],[21,5],[12,10],[18,9],[23,9]]){
   o(leaf,x,y,4,3);o(lid,x,y,3,2);b(white,x-1,y,2)
  }
  pepper(pea,13,9,16,5,19,9);break
 case 'duck':
  for(const x of [8,14]){o(red,x,9,5,4);o(cream,x+1,8,4,3)}
  o(brown,16,14,10,5)
  l(brown,18,14,27,5,4);l(cream,20,13,28,5,2);o(cream,27,4,2);o(white,30,6,2)
  o(brown,17,13,7,5);o(caramel,17,12,6,4);o(amber,15,11,4,2)
  p(cream,11,12,14,10,17,10);sprig(8,14);break
 case 'venison':
  meat(wine,brown)
  for(const x of [10,15,20])l(ink,x,13,x+2,11)
  for(const [x,y] of [[22,6],[27,7],[25,10],[21,9]])drop(x,y,wine,red,2)
  sprig(9,9);break
 case 'lobster':
  for(const y of [7,16]){
   l(wine,10,11,23,y,3);o(wine,25,y,6,4);o(red,25,y-1,5,3)
   l(cream,26,y,31,y-1);b(coral,22,y-3,4)
  }
  for(const y of [9,15])o(red,6,y,4,3)
  for(const x of [9,12,15,18,21]){
   o(wine,x,12,3,x<15?3:5);o(red,x,11,2,x<15?2:4);b(coral,x-1,x<15?9:8,2,2)
  }
  b(ink,21,8,2,2);b(ink,21,13,2,2);sprig(10,8);break
 case 'cutlet':
  meat(caramel,amber);pepper(gold,8,14,15,10,11,11,14,14,18,12,20,15,17,8)
  citrus(22,7);sprig(10,9);break
 case 'gratin':
  pot()
  for(const [x,y] of [[10,9],[15,8],[20,7],[24,10],[12,12],[18,11]]){
   o(amber,x,y,4,3);o(cream,x,y-1,4,2);b(white,x-1,y-2,3)
  }
  pepper(caramel,10,9,20,5,21,10,13,11,15,7);sprig(18,8);break
 case 'spinach':
  for(const x of [7,11,15,20,24]){
   o(leaf,x,14,5,5);o(pea,x,11,4,3);b(lid,x-2,10,3)
  }
  omelet(11,10);omelet(22,13);break
 case 'cheese':
  o(brown,16,15,15,6);o(caramel,16,14,14,5)
  for(const x of [4,7]){
   b(ink,x,7,10,10);o(brown,x+5,7,5,3);b(brown,x+1,8,8,8);b(caramel,x+1,6,3,7)
  }
  f(brown,9,12,22,6,29,10,29,17,9,19)
  f(gold,10,12,22,7,28,10,28,16,10,18);f(cream,10,12,22,7,28,10,10,13)
  for(const [x,y] of [[13,16],[18,14],[24,15],[21,10]])o(amber,x,y,1)
  break
 case 'souffle':
  pot();o(brown,16,8,11,6);o(caramel,15,7,9,5);p(brown,10,5,14,7,16,6,21,8)
  pepper(white,9,8,13,4,15,7,18,4,20,7,23,9);break
 case 'berryTorte':case 'mocha':case 'walnut':case 'gateau':case 'plum':case 'truffle':{
  const cocoa=id==='gateau'||id==='truffle'||id==='mocha'
  const berryTop=id==='berryTorte'||id==='plum'
  torte(cocoa?ink:caramel,id==='truffle'?brown:cream,berryTop?berry:!cocoa?amber:id==='mocha'?porcelain:brown)
  if(id==='mocha')for(const x of [14,19,23]){o(brown,x,5,2,3);l(amber,x+1,3,x-1,7)}
  else if(id==='walnut')for(const x of [13,18,23]){o(brown,x,5,3,2);p(gold,x-2,5,x,3,x+1,5,x+2,4)}
  else if(id==='truffle')for(let x=13;x<24;x+=4)l(caramel,x,4,x+3,7)
  else {
   if(id==='gateau')b(white,10,6,16,2)
   for(const [x,y] of [[15,6],[21,4],[24,6]])drop(x,y,berryTop?berry:wine,id==='plum'?lilac:berryTop?'#7b5480':red,id==='berryTorte'?2:3)
  }
  break
 }
 case 'pearTart':
  dome(16,15,13,caramel,gold)
  for(const x of [9,13,17,21]){o(amber,x,10,3,4);o(cream,x+1,9,2,4);b(white,x+1,6,2,3)}
  pepper(brown,9,13,14,10,20,12,24,9);break
 case 'grutze':
  bowl(wine,red)
  for(const [x,y] of [[10,8],[15,6],[20,5],[22,9],[16,10],[12,10]])drop(x,y,wine,red,3)
  o(cream,16,7,5,3);o(white,15,5,4,3);sprig(20,6);break
 case 'petits':
  for(const [x,y,c] of [[12,4,pink],[20,10,lid],[6,12,cream]]){
   b(brown,x,y,9,8);b(caramel,x+1,y,7,7);b(white,x,y+4,9)
   b(c,x,y,9,3);b(white,x,y,8);o(red,x+4,y-1,2)
  }
  break
 case 'custard':case 'dumpling':
  o(caramel,16,16,13,4)
  if(id==='custard'){
   f(amber,6,17,9,6,23,6,26,17);o(amber,16,16,10,3)
   f(cream,8,17,10,6,22,6,24,16,18,18);b(white,10,9,2,7)
   o(brown,16,6,8,3);o(caramel,16,5,7,2);b(gold,11,4,6);b(brown,21,6,2,6)
  }else{
   o(amber,16,12,9,7);o(cream,16,11,9,7);o(white,14,10,6,5)
   p(caramel,9,8,15,6,18,8,23,8,23,13);pepper(brown,13,8,17,9,19,6,12,12)
  }
  break
 case 'baked':
  o(wine,16,13,10,7);o(red,16,12,9,7);o(coral,13,11,5,6)
  o(brown,16,6,7,3);o(amber,16,6,5,2);l(brown,16,6,19,1)
  pepper(cream,13,6,18,4,21,6,17,7,11,11,20,13);break
 case 'crown':
  for(let y=16;y>=9;y-=3)ring(16,y)
  for(const x of [9,13,19,23])l(cream,x,7,x-2,11,2)
  o(red,16,5,3);b(white,14,4,2);break
 case 'parfait':case 'meringue':
  if(id==='parfait'){
   o(silver,16,19,7,2);o(white,16,18,5,1);b(sky,14,10,5,8);b(white,15,11,2,7)
   o(teal,16,10,10,5);o(sky,16,10,9,4);b(white,9,11,13)
  }
  for(const [x,y] of [[0,0],[-5,4],[5,4]]){
   const h=id==='parfait'?6:11
   o(id==='parfait'?caramel:pink,16+x,h+y,5,4);o(id==='parfait'?cream:white,16+x,h+y-1,5,4)
   if(id==='parfait')pepper(brown,16+x,h+y-2,13+x,h+y-1)
   else {p(pink,12+x,h+y,16+x,h+y-1,18+x,h+y-4);b(white,17+x,h+y-6,2,3)}
  }
  break
 case 'spritzer':case 'water':case 'barley':
  f(teal,6,3,26,3,24,18,21,21,11,21,8,18)
  f(sky,7,3,25,3,23,18,20,20,12,20,9,18)
  f(id==='spritzer'?amber:id==='barley'?gold:'#86bfcb',8,8,24,8,22,18,10,18)
  o(teal,16,4,10,3);o(white,16,4,9,2);o(sky,16,4,8,1)
  o(id==='spritzer'?gold:id==='barley'?cream:'#c8ebe1',16,8,8,2)
  b(white,10,6,2,9);b(white,20,11,1,6);b(cream,13,18,7)
  if(id==='barley')citrus(24,6)
  if(id==='spritzer')pepper(cream,14,11,17,15,15,13,19,9,22,12)
  break
 case 'bar':
  b(ink,4,6,26,14);b(brown,5,7,24,12)
  for(const x of [6,11])for(const y of [8,13]){b(ink,x,y,4,5);b(caramel,x,y,4,4);b(brown,x+1,y+1,3,3)}
  b(white,15,6,14,14);b(wine,18,6,12,14);b(red,18,7,11,10);b(gold,20,9,7,6);b(cream,21,10,5,2);break
 default:return false
 }
 return true
}
