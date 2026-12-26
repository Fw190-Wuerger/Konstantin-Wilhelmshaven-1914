import {kitchen} from './kitchen.js'
import {paper,actor} from './art.js'
const ink='#342034',walnut='#603337',wood='#914837',oak='#bc6840',brass='#e4a84d',glow='#ffde8f',light='#fff6d6',cream='#f3d6a2',sea='#37767b',red='#a9323b',dark='#6d2232',green='#356253'
export function food(id){
 const dish=paper(34,25),{c,b,l,o,f,p}=dish
 const base=({vanillaSlice:'pastry',lemonKipper:'herring',strong:'black',tableWater:'water'})[id]
 if(base){
  dish.g.drawImage(food(base),0,0)
  if(id==='vanillaSlice'){for(let j=0;j<3;j++){l(light,8+j*5,7,12+j*5,10);l(cream,8+j*5,8,12+j*5,11)}l(ink,18,20,28,16,2);l(walnut,22,21,29,16)}
  if(id==='lemonKipper'){o(ink,25,14,5);o('#ffda52',25,14,4);for(let x of [-3,3])l(light,25+x,12,25-x,16);b(light,25,10,1,9)}
  if(id==='strong'){for(let x of [6,11]){o(ink,x,19,3,2);l(oak,x-1,20,x+1,18)}p(cream,13,5,14,3,13,1)}
  if(id==='tableWater'){p(green,19,20,25,16,29,17,26,20,19,20,23,22);l(cream,20,20,26,18);b(light,15,9,2,6)}
  return c
 }
 const cake=['cake','apple','pastry','choc'].includes(id)
 o(ink,16,18,15,5);b(ink,9,22,15,2);o('#cba483',16,18,14,5);o(light,16,17,14,5);o('#d7b98f',16,17,11,3)
 if(kitchen(id,dish))return c
 if(id==='pearl'){
  // A slice of crêpe cake, the point at the left edge of the plate.
  const syrup='#b56929',ivory='#fffcef',edge='#613831'
  o(syrup,14,18,9,2);o('#e3993f',12,18,7,1)
  f(edge,4,5,24,3,30,6,30,16,24,20,5,14)
  f('#c18a53',5,6,24,10,24,19,6,14)
  f('#a36746',24,10,29,6,29,16,24,19)
  for(let i=0;i<5;i++){
   l('#f5d6a0',6,6+i*2,23,10+i*2)
   l('#e6b77c',24,10+i*2,28,8+i*2)
  }
  f('#f1dcb7',4,5,22,2,29,5,30,7,30,12,28,13,27,10,25,10,24,15,22,15,21,11,17,10,16,13,15,13,14,9,10,8,10,11,9,11,8,7)
  f(ivory,5,5,22,2,29,5,29,11,28,11,27,9,24,9,23,14,22,13,22,10,17,9,16,12,15,12,14,8,10,7,9,10,8,7)
  p(syrup,9,5,13,6,12,8,12,11);p('#db8c36',22,5,18,8,18,12,19,15)
  for(const [x,y] of [[18,3],[25,4],[14,5],[21,5],[17,7],[6,17],[10,16],[13,18],[9,19],[16,19]]){
   o('#21192a',x,y,2,1);b('#110f1c',x-1,y-1,3,3);b('#63506a',x,y-1);b('#ffecd3',x-1,y-1)
  }
  return c
 }
 if(['fish','plate','herring','bread'].includes(id)){
  if(id==='fish'||id==='bread'){
   o(walnut,16,15,13,5);o(brass,16,14,12,4);b(light,6,12,21,3)
   if(id==='fish'){b(green,4,11,24,3);b('#7b94a1',5,10,21,3);b(light,6,11,20)}
   o(walnut,16,8,13,5);o(id==='bread'?wood:oak,16,8,12,4)
   for(let j=10;j<25;j+=5)l(cream,j,6,j-3,9)
   if(id==='bread'){b(brass,13,5,8,5);b(glow,14,5,6,3)}
  }else{
   f(ink,2,8,8,12,14,9,24,9,30,13,26,17,13,18,9,15,2,18)
   o('#658190',19,13,10,4);o('#a7b6b4',19,14,9,3);b(ink,25,12,2,2)
   for(let i=11;i<22;i+=4)l(sea,i,10,i+2,14)
   if(id==='plate')for(const x of [8,14,20]){o(oak,x,7,4,3);o(glow,x,6,3,2)}
   else {o(green,11,7,4,2);o(brass,19,7,5,3);o(glow,19,7,4,2)}
  }
 }else if(cake){
  const h=id=='apple'?9:5
  b(walnut,5,h+1,22,13-(h-5));b(oak,6,h+1,20,12-(h-5))
  for(let y=h+3;y<17;y+=id=='pastry'?3:5)b(id=='choc'?wood:light,6,y,20,2)
  f(id=='choc'?walnut:id=='apple'?brass:light,5,h+1,21,h-3,27,h,26,h+3,6,h+3)
  if(id=='cake'){o(red,18,4,3);b('#f97545',17,3,2);l(green,19,3,23,0)}
  if(id=='pastry')for(let i=0;i<5;i++)l(oak,9+i*3,6,12+i*3,4)
  if(id=='apple')for(let i=0;i<4;i++)b('#ffce76',10+i*4,9,2,3)
 }else{
  o(ink,26,11,5,5);o(cream,26,11,4,4);o(walnut,26,11,3,3)
  f(ink,4,7,26,7,24,16,20,20,10,20,6,16)
  f(cream,5,7,25,7,23,15,19,19,11,19,7,15)
  f(light,6,7,21,7,19,16,12,18,8,15)
  p(sea,6,11,11,13,19,13,24,11);b(brass,13,14,4,2)
  o(cream,15,7,11,4);o(light,15,6,11,4)
  o(({milk:'#bb7444',black:'#552e28',tea:'#a05422',cocoa:'#743c26',spice:'#ffe5bd',linden:'#d7a638',frisian:'#8c391f'})[id],15,6,9,3)
  if(id=='milk'||id=='cocoa'){o('#edc68d',15,6,5,2);b(light,13,6,5)}
  if(id==='spice'){l(walnut,18,7,28,1,2);l(oak,18,7,27,1);b(oak,11,5,2);b(oak,14,7,2)}
  if(id==='linden'){o(green,17,6,4,1);o(light,12,5,2);b(glow,11,5,3,2)}
  if(id==='frisian'){o(cream,14,6,5,2);o(oak,16,6,4,1);b(light,12,5,5)}
  if(id=='tea'){l(cream,17,6,29,11);b(green,28,10,4,4)}
 }
 return c
}
export function parlour(canvas,outfit=()=>undefined){
 const w=500,h=280,bg=paper(w,h),{b,l,p,o,f}=bg,g=bg.g
 canvas.width=w;canvas.height=h
 const out=canvas.getContext('2d');out.imageSmoothingEnabled=false
 const pic={},cache={}
 function draw(x,y,W,H,col){b(ink,x,y,W,H);b(col,x+2,y+2,W-4,H-4);b('#ffffff42',x+2,y+2,W-4,1)}
 function pane(x,W){
  draw(x,9,W,120,wood);b('#8fcfd2',x+5,14,W-10,107)
  for(let j=0;j<50;j++)b(j<18?'#8fd0dc':j<34?'#a6deea':'#c5e5dd',x+5,14+j,W-10)
  for(let [X,y] of [[x+34,39],[x+W-26,26]]){o('#fffbdd',X,y,17,3);o('#fffbdd',X+4,y-4,8,4);b('#e6efde',X-8,y+2,21)}
  for(let j=6;j<W-10;j+=5)b('#71949e',x+j,73-j*7%11,6,12)
  b('#4a99ab',x+5,75,W-10,45)
  for(let j=0;j<145;j++)b(j%4?'#74b8be':'#e1e4bd',x+6+j*73%(W-19),76+j*13%43,2+j%7)
  for(let k of [38,W-27]){
   p('#627581',x+k,73,x+k+2,48,x+k+6,73);p('#526779',x+k-10,56,x+k+23,42,x+k+6,55);l('#526779',x+k+18,46,x+k+18,61)
  }
  let u=x+W*.46
  f('#334656',u-27,82,u+33,82,u+26,89,u-20,89);b('#b75840',u-21,87,49,2)
  b(cream,u-18,76,34,6);b(walnut,u-17,74,36,2);b(ink,u+4,63,6,11);b(red,u+4,67,6,5)
  for(let t=-15;t<14;t+=5)b('#415765',u+t,78,2,2)
  l('#625765',u-13,54,u-13,74);p('#5e7584',u-24,76,u-13,56,u+8,74)
  for(let i of [0,1])p('#396678',x+52+i*14,45-i*9,x+56+i*14,47-i*9,x+61+i*14,44-i*9)
  for(let t of [x+W/3,x+2*W/3]){b(walnut,t-1,14,4,107);b(brass,t,14,1,106)}
  b(walnut,x+4,49,W-8,4);b(brass,x+5,49,W-10)
  for(let i of [-1,1]){
   let xx=x+(i<0?3:W-4),a=-i
   f(dark,xx,10,xx+a*29,10,xx+a*20,38,xx+a*10,81,xx+a*21,123,xx,123)
   f('#c44740',xx+a*2,10,xx+a*23,10,xx+a*14,42,xx+a*6,81,xx+a*14,120,xx+a*3,120)
   p('#e47954',xx+a*15,13,xx+a*8,53,xx+a*4,80,xx+a*10,118)
   b(brass,xx+(i<0?-1:-12),78,13,5);b(glow,xx+(i<0?-1:-12),79,13)
  }
  b(ink,x-3,121,W+6,7);b(oak,x-2,121,W+4,4);b(brass,x,121,W,2)
 }
 function lamp(x,y){
  o('#f8d17025',x,y,22);o('#ffd68439',x,y,15)
  l(ink,x,0,x,y-8,2);b(brass,x-3,y-10,7,6)
  f(walnut,x-6,y-8,x+6,y-8,x+12,y+4,x-12,y+4)
  o(glow,x,y+4,7,4);f('#f8b654',x-5,y-7,x+5,y-7,x+10,y+3,x-10,y+3)
  f(light,x-3,y-7,x+2,y-7,x+4,y+3,x-7,y+3);b(cream,x-10,y+3,21,2)
 }
 function plant(x,y){
  o('#2c192c80',x,y+1,17,5)
  for(let k=-3;k<=3;k++){
   let X=x+k*7,Y=y-61+Math.abs(k)*9
   l(green,x,y-16,X,Y,2)
   f(k%2?'#407356':'#295143',x,y-19,X-6,Y+8,X,Y-7,X+6,Y+4)
   l(k%2?'#709659':'#89ad58',x,y-25,X,Y,1)
  }
  f(walnut,x-13,y-22,x+13,y-22,x+9,y,x-8,y);b(oak,x-9,y-18,16,15);b(brass,x-7,y-17,4,13);b(wood,x-14,y-22,28,5);b('#e7864b',x-12,y-21,24)
 }
 b('#44736a',0,0,w,158)
 for(let x=0;x<w;x+=12){b('#386359',x,0,2,129);for(let y=10;y<130;y+=16){b('#87a16c',x+5,y,3,3);b('#dfb36d',x+6,y+1)}}
 b(walnut,0,123,w,36);for(let x=0;x<w;x+=18)draw(x,126,18,28,wood)
 b(ink,0,151,w,9);b(oak,0,151,w,2)
 b(walnut,0,158,w,h)
 for(let y=158,j=0;y<h;y+=9,j++)for(let x=-59+(j*27)%60;x<w;x+=60){
  b(['#b56c45','#ba7149','#a96143','#c67b4a'][(j+Math.ceil(x/60))%4],x,y,59,8)
  b('#d88c53',x+1,y,57);b('#874a3e90',x+9,y+5,12+(x+j)%23);b('#773939',x+3,y+3)
 }
 f('#ffdf7a31',124,158,312,158,264,280,4,280)
 for(let x of [125,192,252])l('#593b381c',x,158,x-91,280,6)
 pane(100,222)
 draw(10,28,75,131,oak);draw(16,35,63,119,wood);draw(22,41,51,64,'#79a4a0')
 b('#abc9bb',25,43,45,32);b(cream,25,73,45,3);b(walnut,45,42,4,61)
 for(let x of [22,48])draw(x,111,24,35,wood)
 o(ink,69,104,4);o(brass,69,103,3)
 draw(23,60,49,16,green);g.fillStyle=light;g.font='bold 12px monospace';g.fillText('EXIT',33,72)
 draw(8,165,83,20,'#984440');b(brass,13,169,73);b(brass,13,179,73)
 // Mirrored shelves, cups, copper urn, cakes under glass.
 draw(341,13,147,110,oak);draw(346,19,137,97,'#492f33')
 for(let y of [50,78,105]){
  b(wood,348,y,133,6);b(brass,349,y,131)
  for(let x=354;x<477;x+=17){
   if((x+y)%3==0){draw(x,y-16,11,16,'#498376');b(cream,x+2,y-11,7,7);b(brass,x+2,y-18,7,3)}
   else{b('#d6ae7b',x,y-2,13,2);b(cream,x+1,y-9,10,7);b(light,x+2,y-9,4,6);b(oak,x+1,y-6,10);b(cream,x+11,y-8,2,4)}
  }
 }
 draw(372,10,87,31,'#29564d')
 g.fillStyle=glow;g.font='bold 13px monospace';g.fillText('CAFÉ MÖWE',380,31)
 b(ink,0,0,w,6);b(oak,0,4,w,3);b(brass,0,7,w)
 lamp(91,34);lamp(332,37);lamp(435,70)
 for(let x of [165,208,251]){o('#2e272450',x,174,42,8);draw(x-25,123,51,53,dark);b('#ae3a3c',x-21,127,43,26);for(let v of [-9,8])b(brass,x+v,139,2,2)}
 draw(136,151,145,19,dark);b('#d85448',138,154,141,5)
 plant(112,166)
 const counter=paper(w,h),c=counter
 c.b('#2c182d5e',341,169,159,12);c.b(ink,350,123,150,53);c.b(wood,353,127,147,45)
 for(let x=357;x<494;x+=34){c.b(oak,x,135,30,32);c.b(walnut,x+1,137,28,28);c.b(wood,x+3,138,25,24)}
 c.b(ink,344,119,156,10);c.b(oak,345,119,155,7);c.b(glow,345,121,154,2)
 c.b(walnut,402,93,91,27);c.b('#759b94',405,96,85,21)
 for(let x=0;x<3;x++)c.g.drawImage(food(['cake','pearl','apple'][x]),404+28*x,97,28,21)
 c.b('#fff7c739',406,96,84,21);c.b(brass,404,94,87,2);c.l(cream,423,97,413,111,2);c.l(cream,478,97,469,111,2)
 for(let x of [369,448]){c.o('#381f3377',x,190,18,5);c.b(walnut,x-3,171,6,20);c.b(brass,x,171,2,18);c.o(ink,x,172,17,7);c.o(red,x,170,15,6);c.o('#e15b4b',x,168,14,4)}
 const foreground=paper(w,h),cat=foreground
 cat.o('#29172866',424,275,73,13);cat.b(walnut,417,252,14,29);cat.o(ink,421,253,65,21);cat.o(wood,421,249,65,21);cat.o(cream,421,246,61,19);cat.o(light,421,244,58,16)
 cat.g.drawImage(food('cake'),391,224);cat.g.drawImage(food('black'),426,222)
 function vase(p,x,y){
  for(let i=-2;i<=2;i++){p.l(green,x,y,x+i*4,y-15+i%2*3);p.o(i%2?red:'#e87847',x+i*4,y-15+i%2*3,4);p.b(glow,x+i*4,y-15+i%2*3,2,2)}
  p.o(sea,x,y,7,9);p.b(green,x-5,y-8,11,3);p.b('#7cccaf',x-4,y-3,2,7)
 }
 vase(cat,451,233)
 const table=paper(w,h),a=table
 a.o('#311b3370',211,197,70,14);a.b(ink,201,176,19,26);a.b(wood,204,177,13,21);a.o(walnut,211,200,27,6);a.o(oak,211,198,22,4)
 a.o(ink,211,168,74,20);a.o(wood,211,164,74,20);a.o(brass,211,162,72,20);a.o(cream,211,160,71,20);a.o(light,211,158,66,17)
 for(let i=0;i<22;i++){let x=148+i*6;a.b('#c37c53',x,173-((x-211)**2)/295,3,1)}
 vase(a,211,144)
 a.b('#b3a084',203,159,17,9);a.b(cream,204,158,15,9);for(let i=0;i<3;i++)a.b('#8f6650',206,160+2*i,10-i*2)
 const sprite=(kind,x,y,dir='front',step=0,blink=false,mood='Calm',pose='still',size=65,mouth=0,values,cover)=>{
  let side=['right','left'].includes(dir),k=[kind,side?'side':dir,step,blink,mood,pose,mouth,values?.join(',')].join('.')
  const clothes=kind==='hero'?outfit():cover?{cap:cover,officerRank:outfit()?.officerRank}:undefined
  let img=cache[k+JSON.stringify(clothes??null)]??=actor(kind,side?'side':dir,step,blink,mood,pose,clothes,mouth,values)
  out.save();out.translate(Math.round(x),Math.round(y));if(dir=='right')out.scale(-1,1)
  const naturalWidth=Math.round(size*img.width/img.height);out.drawImage(img,-Math.round(naturalWidth/2),-size,naturalWidth,size);out.restore()
 }
 return (t,v,exp,pose,mouth=0,values)=>{
  out.drawImage(bg.c,0,0)
  out.fillStyle='#fff8bc';for(let j=0;j<17;j++){let x=133+(j*53+Math.floor(t*.009))%156,y=89+j*17%29;if(x<171||x>180&&x<244||x>252)out.fillRect(x,y,2+j%5,1)}
  if(v.dusk){out.fillStyle='rgba(41,30,83,'+v.dusk*.57+')';out.fillRect(109,14,207,107)}
  if(v.guest!=='cafe')sprite('cafe',373,135,'front',0,t%3900<130,'Calm','still',56)
  out.drawImage(counter.c,0,0)
  if(v.pair)sprite(v.guest||'officer',258,171,'left',0,t%4230<143,'Calm','sit::0',v.guest==='captain'?76:!v.guest||v.guest==='officer'?72:68,0,undefined,v.cap)
  if(v.seated)sprite('hero',164,175,'right',0,t%3900<130,exp,pose.startsWith('go:')?pose.replace('go:','sit:'):'sit::0',69,mouth,values)
  out.drawImage(table.c,0,0)
  if(v.served){
   for(let i=0;i<(v.pair?2:1);i++){
    let item=v.order[i],x=i?236:165,drunk=v.sips>1
    let key=item.drink
    if(!(i===0&&v.seated&&(pose.startsWith('go:cup')||pose.startsWith('sit:cup')))){
    out.drawImage(pic[key]??=food(key),x,142,24,18)
    if(drunk){out.fillStyle=cream;out.fillRect(x+5,145,12,3)}
    else if(key!='water')for(let j=0;j<2;j++){
     let dy=Math.floor(t/170+j*7)%15
     out.fillStyle='#fffaf2be';out.fillRect(x+9+j*5+Math.round(Math.sin(dy*.5)*2),140-dy,2,3)
    }
    }
    if(item.sweet&&v.sips<2)out.drawImage(pic[item.sweet]??=food(item.sweet),i?221:178,150,24,18)
   }
  }
  if(!v.seated){
   out.fillStyle='#2d1b3361';out.beginPath();out.ellipse(v.x,v.y-1,20,5,0,0,Math.PI*2);out.fill()
   sprite('hero',v.x,v.y,v.dir,v.frame,t%3900<130,exp,v.frame?'still':pose,65,mouth,values)
  }
  out.drawImage(foreground.c,0,0)
 }
}
