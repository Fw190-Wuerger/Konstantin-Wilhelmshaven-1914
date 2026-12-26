import {grant,askRest,daytime} from './feelings.js'
import {flowers,sprout} from './insignia.js'
import {afterDawn,wake,toSix,waking,nap} from './spirits.js'
import {paper,actor} from './art.js'
import {L,tr} from './journal.js'
import {outfitFor} from './wardrobe.js'
import {worldDate,expression,service} from './service.js'

const rooms=['前院|Gate','客厅|Salon','琴房|Music room','后花园|Garden','楼上卧室|Bedroom','厨房|Kitchen','游廊|Veranda','盥洗室|Bath']
const wood='#764132',oak='#b16c41',brass='#efbf69',ink='#352333',white='#fff6da',cream='#f6dfb7',sand='#c9a883',wine='#8a3543'
const W=384,H=208
function scenery(r,v,s,tie){
 const pen=paper(W,H),{b,l,p,f,o,g,c}=pen
 const month=+worldDate(s).slice(5,7),winter=month<3||month===12,fall=month===10||month===11,night=s.time>=1200||s.time<360,sunset=s.time>=1020
 const leaf=winter?['#374d4d','#506861','#87958a','#c6ccc1']:fall?['#673c36','#9f572d','#d07d2f','#eab847']:['#263e3b','#42623f','#738b3e','#b1bc54']
 let seed=1493
 const rand=n=>(seed=seed*16807%2147483647)%n
 function box(x,y,w,h,...cols){for(const co of cols){b(co,x++,y++,w,h);w-=2;h-=2}}
 function bush(x,y,a,h,flower=false){
  o(leaf[0],x,y,a,h)
  for(let i=0;i<15;i++){
   const xx=x+rand(a*2)-a,yy=y+rand(h)-h,rad=3+rand(5)
   o(leaf[1],xx,yy,rad,rad-1);o(leaf[2],xx-2,yy-2,rad-2,rad-2)
   b(leaf[3],xx-3,yy-rad,4,2)
   if(flower&&!winter&&i%2){b('#9b3947',xx,yy,4,4);b('#ff9380',xx,yy,3,2);b('#fff3d7',xx,yy)}
  }
 }
 function garden(){
  b(night?'#253456':sunset?'#ef9e71':'#91cce0',0,0,W,H)
  for(let i=0;i<5;i++)b(night?'#f2bfea08':'#fffbd12e',0,15+i*16,W,104)
  o(night?'#fff2ce':white,321,43,12)
  if(night)o('#293859',315,39,11)
  for(let i=0;i<16;i++){
   let x=rand(380),y=rand(68)
   if(night)b(white,x,y)
   else {o('#fff2d892',x,y,14,3);b('#fff2d892',x-24,y+2,50,2)}
  }
  b(winter?'#dfdcd0':'#94a952',0,105,W,110)
  for(let i=0;i<420;i++)b(i%2?'#fff2a93b':'#28513928',rand(W),rand(100)+110,rand(7)+1,1)
  for(let x=-12;x<415;x+=23)bush(x,98,20,21+rand(26))
  for(const x of [15,357]){
   f('#513635',x-11,130,x-3,54,x+8,56,x+5,110,x+15,130)
   b('#80543c',x,58,3,62)
   for(let j=0;j<4;j++){const xx=x-31+j*24,y=rand(43)+13;l(wood,x,83,xx,y,7);bush(xx,y,27,26)}
  }
 }
 function fence(x,end,y){
  for(const yy of [y+7,y+24]){b(sand,x,yy,end-x,4);b(white,x,yy,end-x,2)}
  for(;x<end;x+=9){b(sand,x,y+3,6,32);b(white,x,y+2,4,31);f(white,x-1,y+3,x+2,y,x+5,y+3)}
 }
 function windowpane(x,y,w,h,open=false){
  box(x-2,y-3,w+4,h+6,sand,white,wood,'#422c34',night?'#f5ae59':'#3e6069')
  b(night?'#ffe397':'#78a2aa',x+2,y+3,w-4,h/2-3)
  b('#fffcde53',x+2,y+4,3,h-8)
  b(cream,x+w/2-1,y,2,h);b(cream,x,y+h/3,w,2);b(cream,x,y+h*.67,w,1)
  b('#ae7e5b',x-4,y+h+2,w+8,4);b(white,x-4,y+h+2,w+8,2)
  if(open)for(let xx of [x-11,x+w+3]){b('#405448',xx,y,8,h);for(let i=0;i<h-2;i+=3)b('#768068',xx+1,y+i+1,6)}
 }
 function house(){
  garden()
  f('#e4c397',196,146,236,146,242,208,134,208)
  for(let i=0;i<90;i++)b('#b87e533f',167+rand(49),144+rand(65),rand(8),1)
  function brick(x,y,w,h){
   b('#844338',x,y,w,h)
   for(let j=0;j<h-3;j+=4)for(let i=0;i<w-7;i+=9)b(['#975043','#a35642','#90433a'][rand(3)],x+i+(j%8?0:2),y+j,7,3)
  }
  b('#642d26',272,20,9,32);b(cream,270,19,13,3)
  f('#39353c',78,55,130,25,252,25,312,55)
  for(let i=0;i<7;i++)b('#4d4c53',129-7*i,26+4*i,124+14*i,2)
  brick(90,54,205,86)
  for(let y of [52,91,135]){b(sand,85,y,215,6);b(cream,85,y,215,2)}
  for(let x of [207,259]){
   windowpane(x,62,19,23);b(white,x-3,58,25,3)
  }
  windowpane(260,104,17,23,true)
  box(192,99,52,44,sand,cream,wood,ink)
  o(cream,218,106,25,9);o(ink,218,108,21,9)
  for(let x of [203,218]){box(x,108,15,32,wood,oak,wood);box(x+3,112,9,15,ink,'#384044');b(brass,x+5,130,2,2)}
  for(let i=0;i<3;i++){b(sand,192-3*i,140+4*i,52+6*i,4);b(white,192-3*i,140+4*i,2+50+6*i,2)}
  f('#302e36',98,41,118,8,164,8,184,41)
  f('#42434d',123,9,157,9,169,41,112,41)
  for(let x of [134]){box(x,22,15,18,cream,wood,'#4b555c');b(sand,x+6,24,2,14);f(cream,x-2,22,x+7,16,x+17,22)}
  b(ink,116,7,50,3)
  for(let x of [116,165]){b(ink,x,2,1,6);o(brass,x,2,1)}
  brick(94,45,93,95)
  b('#2c19253e',166,46,21,95)
  for(let y of [41,87,137]){b('#996b4c',91,y,99,7);b(cream,91,y,99,3);b(sand,94,y+4,93,2)}
  for(let x of [112,152])for(let y of [56,103]){
   windowpane(x,y,17,25);p(white,x-4,y-2,x+8,y-7,x+20,y-2);b(cream,x+6,y-7,5,6)
  }
  for(let x of [94,181,289]){b(sand,x,49,6,88);b(cream,x,49,3,88)}
  for(let x of [46,83,109,134,250,275,307,333])bush(x,139,14,10,true)
  fence(-2,140,136);fence(239,388,136)
  for(let x of [136,237]){box(x,131,11,41,sand,white);b(white,x-2,130,15,4);o(white,x+5,128,4)}
  for(let x of [2,25,61,96,118,266,290,319,342,374])bush(x,178,13,9,true)
 }
 function backyard(){
  garden()
  // Open garden pavilion, behind the fence
  const chalk='#d2d6c5',stone='#a4afa4'
  b(stone,151,85,82,7);b(chalk,154,83,76,4)
  for(const x of [160,174,206,220]){
   box(x,46,6,39,stone,'#c1c9ba',chalk)
   for(const y of [46,79]){b(stone,x-2,y,10,5);b(chalk,x-2,y,9,3)}
  }
  f(stone,148,45,162,35,182,29,192,24,203,29,224,36,237,45)
  f(chalk,151,43,168,33,192,25,216,33,233,43)
  for(let x=155;x<=231;x+=12)l('#dbd4be',192,26,x,43)
  b(stone,148,44,89,5);b(chalk,148,43,89,3);o(chalk,192,23,3,4)
  for(let x=156;x<229;x+=5)b(chalk,x,71,2,12)
  b(chalk,154,69,76,3);b(stone,154,72,76)
  for(let x=147;x<238;x+=7)bush(x,86,6,4)
  fence(0,384,85)
  for(let x=0;x<395;x+=12)bush(x,121,10,7)
  for(let x of [29,132,252,355]){
   box(x-6,103,13,23,sand,cream);b(white,x-8,102,17,3);b(wood,x-1,86,3,16)
   for(let [dx,dy,a] of [[0,9,14],[-7,1,10],[7,0,10],[0,-7,12],[0,-15,7]])for(let j=0;j<3;j++)o(['#293e37','#486049','#758457'][j],x+dx-j,75+dy-j,a-j*2,a-j*2)
   for(let j=0;j<65;j++){let a=rand(18)-9;b(j%2?'#bfc38c77':'#172d324d',x+a-2,74+Math.round((rand(36)-18)*Math.sqrt(1-a*a/100)),2,2)}
  }
  for(let i of [-1,1]){
   let x=192+i*133
   f('#c2b597',x-56,134,x+56,134,x+80,157,x-80,157)
   f('#e1d4b9',x-54,135,x+54,135,x+78,155,x-78,155)
  }
  o('#cec3a8',192,148,89,32);f('#cec3a8',159,156,225,156,261,208,123,208)
  b('#cec3a8',0,166,384,25)
  for(let i=0;i<340;i++)b(i%2?'#fdf2d866':'#80604533',rand(W),166+rand(23),rand(5)+1)
  // Pale ash armchair and an upholstered seat to the right.
  o('#40223549',343,196,19,4)
  for(const x of [329,354]){box(x,150,4,47,'#735135','#ebc696');o('#ffddaf',x+2,150,2)}
  box(329,149,29,8,'#896141','#ffddaf','#c79861')
  box(332,154,23,22,'#a67c54','#ede4c6','#98aea0')
  for(let j=0;j<3;j++)b('#5d786b',337+6*j,163+(j%2)*4,2,2)
  box(327,174,33,9,'#875e3d','#f9daae','#c6caaa')
  for(let x of [327,356]){box(x,168,4,24,'#976844','#ead2a3');b('#fff0cc',x-1,167,6,3)}
  {
   const layer=paper(W,H),{b,f,p,o,l}=layer
   const box=(x,y,w,h,...cols)=>{for(const co of cols)b(co,x++,y++,w--,h--)}
  // Turned walnut and scalloped filet lace.
  o('#48333957',294,198,29,4);o('#462932',294,197,15,3)
  for(let d of [-1,1])f('#482d31',291,185,297,186,294+d*4,193,294+d*14,195,294+d*10,197,294,194)
  o(wood,294,191,4,4);b('#bb8054',292,188,1,5)
  o(ink,294,176,31,9)
  f('#e7dfd3',263,174,325,174,327,186,314,184,292,190,268,185,261,188)
  for(let i=-8;i<=8;i++){
   const x=294+i*4,y=187-Math.round(i*i*.06)
   b(i%3?'#f5efe3':'#cec6c0',x,y-7,3,7)
   o('#fffaf1',x,y,2,3);b('#b4a798',x,y,1,2);b(white,x-1,y-3);b('#b69f88',x+1,y-4)
  }
  for(const [color,w,h] of [['#d5c6b5',32,9],['#fffdf1',31,8],['#ccb58d',28,6],['#fcf3e1',27,5]])o(color,294,173,w,h)
  const dish=(x,y)=>{o('#bfa276',x,y,8,3);o('#fffff6',x,y-1,7,2);o('#b6c3c7',x,y-1,5,1)}
  if(v.placeSetting!==3){
   dish(310,173);o('#caa265',314,169,3,3);o(white,314,169,2,2)
   box(305,166,9,7,'#b2a499','#fffdf3');b('#46718a',306,169,7);o('#703d27',309,166,4,1)
   dish(279,175)
   if(!v.placeSetting){box(275,168,9,7,wood,cream);b(oak,275,171,9);b(white,275,168,9,2);o('#b33447',280,167,2)}
   else if(v.placeSetting===1){for(const y of [172,166]){dish(279,y);for(let j=-1;j<=1;j++)o(j?oak:wine,279+4*j,y-3,2)}b(brass,279,159,1,15);o(brass,279,159,2)}
   else {o('#3b6766',278,169,5,5);for(let x of [274,279,282]){l('#385641',278,166,x,158);o('#b4495d',x,159,3);b('#ffbfb1',x-1,158,2)}}
  }

   if(night||sunset){
    layer.g.globalCompositeOperation='source-atop';b(night?'#14214366':'#e29e7820',0,0,W,H)
   }
   c.tea=layer.c
  }
  for(let x of [40,100]){b(ink,x,122,4,39);b(ink,x-4,158,10,3)}
  for(let y of [119,126,133,143])box(31,y,82,6,'#5c4135','#c2905a')
  for(let i=0;i<3;i++){
   let x=264+i*40
   box(x-16,132,35,13,'#736456',cream,'#634333')
   for(let j=0;j<8;j++){
    let u=x-11+rand(25),y=120+rand(16)

    const month=+worldDate(s).slice(5,7),age=s.day-(v.planted?.[i]??(s.day-20))
    const winter=month<3||month===12
    const growth=Math.min(1,Math.max(0,(age+1)/9))*(winter ? .23 : month===3||month===11 ? .55 : 1)
    y=139-Math.round((139-y)*growth)
    l(winter?'#83664c':leaf[0],u,139,u,y,2)
    if(growth>.3){o(leaf[1],u+1,y+3,Math.ceil(5*growth),2);o(leaf[2],u-2,y+1,Math.ceil(3*growth),2)}
    const shade=month>=4&&month<=10&&age>=5&&j<Math.min(8,age-4,month===4||month===10?3:8)?v.roses?.[i]:null
    if(shade!=null){o(['#ae384c','#b46c7a','#d9bda3','#cc8560','#424883','#d1ccbd','#634179','#c95163'][shade],u,y,4,3);o(['#ec5962','#ffb2bd','#fffdf4','#ffcc93','#779cfd','#fffde1','#ae79d1','#fc929b'][shade],u-1,y-2,3,2);b('#ffedd5',u-2,y-2,2)}
   }
  }
  for(let i of [-1,1])for(let j=0;j<7;j++)bush(192+i*(80+j*13),208,9,9,true)
  o('#493f3544',188,150,47,13)
  for(let [y,a,h,col] of [[146,43,11,'#8c8479'],[142,45,11,cream],[141,40,9,'#548689'],[140,18,5,sand],[137,15,4,white]])o(col,192,y,a,h)
  box(185,112,15,25,'#938875','#dbceb7',cream)
  for(let j=0;j<8;j++)o(j===7?white:sand,192,120-j,11+j*2,4)
  o('#75a6a4',192,112,21,3);b(cream,189,97,7,15);o(white,192,97,5)
 }
 const walnut='#563e34',honey='#967356',deep='#30272a',bone='#eee5cd',sage='#797c61',moss='#494f42',linen='#c4b69c',old='#b39362'
 function glow(x,y,size,color='#ffdd87a6'){
  const grad=g.createRadialGradient(x,y,1,x,y,size)
  grad.addColorStop(0,color);grad.addColorStop(1,'#ffdfa000')
  b(grad,x-size,y-size,2*size,2*size)
 }
 function painting(x,y){
  box(x-2,y-2,66,43,deep,old,honey,walnut,old,'#b8bab1')
  b('#f3cdad',x+3,y+14,56,8);o('#fff5d9',x+20,y+13,4)
  f('#666f61',x+3,y+26,x+3,y+12,x+25,y+22,x+46,y+14,x+58,y+18,x+58,y+26)
  b('#728083',x+3,y+26,56,10);for(let j=0;j<4;j++)b('#ffe3b368',x+16+rand(6),y+26+j*2,6)
  for(let a of [6,11,50,54]){let t=rand(12)+8;b(deep,x+a,y+t,1,20);o(moss,x+a,y+t+5,3,6);o('#939363',x+a-1,y+t+3,2,4)}
  f(bone,x+41,y+18,x+41,y+28,x+35,y+28);b(walnut,x+34,y+29,12,2)
  f(moss,x+3,y+27,x+30,y+36,x+3,y+36);f(moss,x+59,y+22,x+46,y+36,x+59,y+36)
 }
 function interior(){
  b('#d5c9b4',0,0,W,H)
  for(let x=0;x<384;x+=64)box(x+3,15,58,80,'#bcae99',bone,'#d5c9b4')
  for(let j=0;j<5;j++)b([honey,linen,bone,'#b4a48d',bone][j],0,j*2,W,2)
  for(let j=0;j<9;j++)b('#4c393015',0,10,W,2+j*3)
  const gr=r===4||r===2
  b(gr?moss:walnut,0,100,W,45);for(let x=0;x<W;x+=32)box(x+2,104,28,33,deep,gr?'#a5a68c':honey,gr?sage:walnut)
  b(gr?moss:walnut,0,99,W,4);b(gr?sage:honey,0,99,W,2);b(deep,0,139,W,4)
  b('#89634d',0,143,W,65)
  for(let y=143;y<208;y+=8){b(walnut,0,y,W);for(let x=rand(50)-66;x<384;x+=66){b(walnut,x,y,1,8);b('#b78965',x+1,y+1,63)}}
  for(let i=0;i<200;i++)b('#40263432',rand(W),rand(63)+144,rand(15),1)
  for(let j=0;j<7;j++){let a=j*1.5;f([deep,linen,'#75484a',old,moss,linen,r===4?moss:'#8c5550'][j],53+a,151+a,331-a,151+a,367-a,202-a,17+a,202-a)}
  for(let y of [155,197])for(let x=(y===155?56:30);x<415-(y===155?86:62);x+=8){b(linen,x,y,3,2);b(old,x-2,y+1)}
  for(let x=61;x<341;x+=29){
   f(old,x-14,177,x,164,x+14,177,x,190);f('#664149',x-12,177,x,166,x+12,177,x,188)
   for(let j of [-1,1]){o(sage,x+j*6,177,3,2);o(linen,x,177+j*5,2)}
   o(old,x,177,3);b(bone,x,176,2,2)
  }
  b('#2b1c2a25',0,143,W,6)
 }
 function lamp(x,y){
  b(deep,x-1,y-26,3,26);o('#69513a',x,y-8,5,7);o(old,x-2,y-10,2,3);b(deep,x-6,y-2,13,2);b(old,x-5,y-3,11)
  f('#bb9261',x-11,y-18,x-6,y-33,x+6,y-33,x+11,y-18)
  f('#fff3c9',x-9,y-20,x-5,y-32,x+4,y-32,x+9,y-20)
  for(let a=-4;a<=4;a+=2)l('#e3bc76',x+a,y-32,x+2*a,y-20)
  glow(x,y-24,48)
 }
 function fixture(x,y){
  b(deep,x,0,2,y);o(walnut,x,y,5);o(old,x,y-2,3)
  for(let i of [-2,2,-1,1,0]){
   let u=x+10*i,v=y-6-Math.abs(i)*3
   p(walnut,x,y,u,y-2,u,v);p(old,x,y-1,u-1,y-3,u-1,v)
   b(walnut,u-3,v,7,3);o('#ebc98a',u,v-4,4,5);o(white,u,v-5,3,4);glow(u,v-4,25,'#ffe2996f')
  }
 }
 function casement(x,y,w,h){
  box(x-6,y-4,w+12,h+10,walnut,bone,linen,bone,walnut,moss,night?'#334050':'#d2ddd1')
  for(let i=0;i<150;i++)o(night?'#1a284179':rand(3)?'#9aab7755':'#ffffea99',x+4+rand(w-7),y+6+rand(h-10),rand(3)+1)
  for(let a=1;a<4;a++){b(moss,x+a*w/4-1,y,2,h);b(moss,x,y+a*h/4,w,2)}
  b(bone,x-7,y+h,w+14,3)
  for(let i of [-1,1]){
   g.save();g.translate(i===1?x-7:x+w+7,y-4);g.scale(i,1)
   f('#fffbebb3',0,0,27,0,9,h*.63,17,h+9,-2,h+9)
   for(let a=0;a<5;a++)p('#fffffba6',a*5,0,a*2,h*.63,a*3,h+8)
   f('#b5a28b',-7,0,13,0,3,h*.63,8,h+11,-7,h+11)
   for(let a=0;a<4;a++)p('#8a735e',a*5-6,0,a*2-6,h*.63,a*4-6,h+10)
   b(old,-7,h*.63,12,3);g.restore()
  }
  b(walnut,x-17,y-7,w+34,3)
  if(!night)glow(x+w/2,y+h/2,88,'#fffae288')
 }
 function vase(x,y){
  o('#536b65',x,y-7,6,7);o('#9db3a1',x-2,y-9,2,3);b(moss,x-4,y-14,9,3)
  for(let i=0;i<8;i++){let a=x+rand(21)-10,t=y-24+rand(10);l(moss,x,y-14,a,t);o(sage,a,t,4,2);o([bone,'#bf706d',linen][i%3],a,t-2,2);b(white,a,t-3)}
 }
 function cushion(x,y,w,h,co,light){
  o(deep,x+5,y+5,5);o(deep,x+w-5,y+5,5);b(deep,x+4,y,w-8,h);b(deep,x,y+5,w,h-5)
  b(light,x+2,y+4,w-4,h-5);b(light,x+4,y+2,w-8,h-5);b(co,x+3,y+6,w-6,h-8);b(co,x+6,y+4,w-12,h-7)
 }
 function salon(){
  interior()
  for(let j=0;j<10;j++){b(walnut,0,44+j*10,15+j*7,106-j*10);b(honey,0,44+j*10,15+j*7,3);b(linen,0,44+j*10,15+j*7)}
  for(let j=0;j<10;j++){b(walnut,9+j*7,15+j*10,3,33);o(deep,10+j*7,29+j*10,2,5)}
  l(deep,5,10,78,113,4);l(honey,5,10,78,113,2)
  box(79,42,63,102,deep,honey,walnut,deep)
  for(let j=0;j<3;j++){for(let x=84;x<135;){let w=rand(4)+3,h=rand(7)+9;b(['#914c47','#54706d','#9a693b','#625667'][rand(4)],x,62+j*21-h,w,h);b(old,x,59+j*21,w);x+=w+1}b(honey,81,62+j*21,59,3)}
  for(let x of [81,111]){box(x,107,30,35,deep,honey,walnut);o(old,x+15,114,2)}
  box(76,38,69,7,deep,honey,walnut);vase(125,38)
  painting(166,18);fixture(62,29)
  box(158,81,79,63,deep,honey,walnut,linen)
  box(169,90,57,53,walnut,old,deep,'#241c22')
  for(let x of [159,226])box(x,88,10,53,walnut,honey,walnut)
  box(151,74,93,11,deep,honey,walnut);b(linen,151,74,92,2);b(old,156,81,83)
  b(deep,149,141,96,7);b(linen,151,141,92,3)
  for(let x of [181,190,205]){l(walnut,x,137,x+8,130,5);l(honey,x,137,x+8,130,2)}
  o(deep,197,66,8);o(old,197,66,7);o(bone,197,66,5);p(deep,197,62,197,66,200,67);b(walnut,187,72,21,2)
  casement(278,26,80,90)
  if(!night)for(let x of [263,289,315,341])f('#ffedb841',x,143,x+23,143,x-64,208,x-103,208)
  o('#24182160',316,158,61,7)
  for(let x of [264,358])b(walnut,x,147,6,14)
  cushion(263,95,104,53,moss,sage)
  for(let x of [271,314])cushion(x,127,43,18,sage,'#afb08e')
  for(let x of [270,332]){
   cushion(x,107,24,21,'#864f4a','#b68b68')
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)b(old,x+6+5*i,113+j*5,2,2)
  }
  for(let x of [257,354])cushion(x,119,18,34,moss,sage)
  b(walnut,260,150,109,5);b(honey,260,150,109)
  lamp(251,116);box(237,116,23,29,deep,honey,walnut)
  b(walnut,106,146,9,28);o(deep,111,173,20,3);o(deep,111,148,36,8);o(honey,111,145,36,8);o(linen,111,145,28,6)
  o(bone,110,138,7,7);b(white,104,131,12,2);o(old,110,129,1);p(bone,115,138,121,133,122,139,116,142);l(bone,105,139,100,134,2)
  for(let x of [91,128]){o(bone,x,145,7,2);box(x-4,139,9,7,linen,bone);o(walnut,x,140,3,1)}
 }
 function music(){
  interior()
  g.save();g.beginPath();g.rect(93,21,209,118);g.clip();garden();fence(92,302,98);for(let x=94;x<312;x+=19)bush(x,129,14,8,true);g.restore()
  for(let x=91;x<=301;x+=42){b(wood,x,19,6,123);b(cream,x+1,20,3,122)}
  for(let y of [18,49,96,138]){b(wood,91,y,216,5);b(white,92,y,214,2)}
  for(let k of [-1,1]){
   g.save();g.translate(k===1?72:326,0);g.scale(k,1)
   const e=41+tie*86,m=25+tie*102
   f('#fff9e1bb',0,17,e,17,m,91,e,149,0,149)
   for(let j=0;j<6;j++)f('#fffdf48c',3+j*e/6,18,7+j*e/6,18,9+j*m/6,91,6+j*e/6,151,j*e/6,151,j*m/6,91)
   g.restore()
  }
  b(wood,62,15,274,4);b(brass,62,15,274)
  if(!night)f('#fff4a22f',95,144,298,144,241,208,9,208)
  if(!night)for(let x of [96,143,187,232,276])f(tie>.4?'#fff6d31e':'#ffdc804e',x,144,x+35,144,x+92,208,x+55,208)
  for(let x of [26,127,167]){b(ink,x,114,7,49);b('#745046',x+1,116,2,45);b(brass,x,160,7,3)}
  f('#241c28',13,75,128,38,169,40,166,46,112,46,18,82)
  l('#7c5443',16,76,131,39,2);l(ink,129,44,150,79,2)
  f('#1e1926',16,75,157,75,175,103,175,118,18,118)

  l(brass,131,44,152,78);b('#5a3837',17,76,144,2)
  box(37,90,130,29,ink,'#402939','#231b25');b(white,40,104,124,8)
  for(let i=0;i<31;i++){b(wood,40+i*4,104,1,8);if(![2,6].includes(i%7))b(ink,40+i*4,104,3,5)}
  b(brass,36,115,131);box(75,76,25,21,oak,cream);box(100,76,25,21,oak,white)
  for(let y=80;y<94;y+=3)for(let x of [78,103])b(sand,x,y,19)
  for(let x of [81,122])b(ink,x,145,5,23)
  box(74,138,59,12,ink,oak,wine);lamp(46,76)
 }
 function bedroom(){
  interior();painting(52,24);casement(184,29,61,79);fixture(144,32)
  for(let x of [20,146]){b(deep,x,72,4,69);o(walnut,x+2,72,4);o(old,x+1,70,2)}
  for(let y of [80,92]){b(deep,21,y,127,3);b(old,21,y,127)}
  for(let x=31;x<146;x+=12){b(deep,x,81,2,27);o(honey,x,91,2)}
  f(walnut,20,102,146,102,167,150,4,150);f(bone,23,104,144,104,163,149,8,149)
  for(let x of [30,85])cushion(x,95,52,18,bone,white)
  cushion(65,103,36,15,moss,sage)
  b(linen,16,134,140,24);b(bone,17,137,138,16)
  for(let x=22;x<148;x+=6)b('#bd997969',x,138,1,14)
  f(sage,16,124,152,124,160,143,9,143);b(moss,10,141,149,7)
  for(let x=10;x<157;x+=3){b('#ccc1a362',x,136,1,10);b(moss,x,147,2,3)}
  for(let x of [9,157]){b(deep,x,132,4,32);o(walnut,x+2,131,4);o(old,x+1,130,2)}
  b(deep,11,133,149,3);b(honey,11,133,149);b(deep,10,155,150,4)
  box(176,112,96,39,deep,honey,walnut);box(172,109,104,7,walnut,honey)
  for(let i=0;i<2;i++){box(181,118+i*15,86,13,deep,honey,walnut);for(let x of [193,248])b(old,x,123+i*15,8,2)}
  lamp(249,109);b(linen,190,104,36,6);b(white,190,104,36,2);l(deep,195,106,206,98,2)
  box(293,33,77,113,deep,honey,walnut);box(290,27,83,8,deep,honey,walnut)
  for(let x of [299,332]){box(x,40,32,100,deep,honey,walnut);box(x+4,45,24,62,honey,walnut);box(x+4,115,24,21,honey,walnut)}
  for(let x of [323,336])b(old,x,109,3,4)
  box(150,115,25,36,deep,honey,walnut);lamp(161,115)
 }
 function kitchen(){
  interior()
  for(let x=0;x<W;x+=12)for(let y=54;y<108;y+=12){box(x,y,12,12,linen,bone);o(sage,x,y,1)}
  casement(67,29,88,72)
  for(let x of [10,172,208,332]){
   box(x,26,39,64,deep,honey,walnut,deep,honey,walnut);o(walnut,x+19,40,14,10);o('#333333',x+19,41,12,10);b('#333333',x+7,41,25,38)
   for(let y of [53,73]){b(honey,x+6,y,27,3);for(let a of [x+10,x+21]){o(linen,a+3,y-4,4,3);b(bone,a,y-8,8,2)}}
   for(let a of [x+13,x+24])b(walnut,a,33,2,45)
   box(x-3,20,45,8,deep,honey,walnut);b(old,x+16,82,8,2)
  }
  for(let x=15;x<361;x+=36){box(x,111,36,42,deep,honey,walnut);box(x+4,124,28,25,honey,walnut);b(old,x+14,117,8,2)}
  box(12,104,367,9,walnut,white,linen)
  box(59,106,101,18,linen,white,bone);b(white,60,107,98,3);p(walnut,103,104,103,92,112,92,112,98);p(old,104,104,104,93,111,93,111,98)
  vase(74,104);vase(146,104)
  box(243,103,83,51,walnut,white,bone);box(252,119,64,29,honey,old,deep,walnut);b(old,259,123,49,2);b(deep,246,102,78,3)
  for(let x=255;x<322;x+=14)o(deep,x,112,2)
  for(let x of [251,288]){box(x,88,25,15,deep,honey,walnut);b(deep,x-3,87,30,3);b(old,x+10,84,6,3);b(linen,x+3,89,4,11)}
  f(linen,262,9,306,9,329,51,239,51);f(bone,265,9,303,9,320,51,247,51)
  box(238,48,91,10,walnut,old,linen);b(honey,240,49,88)
  for(let x of [253,312])glow(x,61,39)
  for(let x of [337,350,363]){o('#944549',x,99,6);b('#f4b989',x-4,96,3,3);b(moss,x,90,3,5)}
  o(bone,351,104,22,3);fixture(111,36)
 }
 function veranda(){
  garden()
  b(walnut,0,144,384,70);for(let y=144;y<208;y+=7){b('#907460',0,y,384,6);b('#af967d',0,y,384)}
  fence(0,384,110);b(bone,0,105,384,7)
  for(let x of [0,137,245,371]){
   box(x,8,13,142,linen,white,bone);b(bone,x-3,135,19,16)
   for(let y of [23,29,101,130])box(x-3,y,19,5,linen,bone)
  }
  b(linen,0,0,384,20);b(walnut,0,18,384,3)
  for(let x=0;x<380;x+=24)b(bone,x,0,2,18)
  for(let x of [28,126]){b(deep,x,19,2,122);for(let i=22;i<139;i+=5)box(x-1,i,4,4,deep,old)}
  o('#34232766',78,160,59,6)
  box(28,89,100,52,deep,honey,walnut)
  for(let x=32;x<125;x+=6)b(honey,x,91,3,44)
  cushion(31,97,92,36,linen,bone);cushion(26,123,105,15,bone,white)
  for(let x of [37,94]){cushion(x,105,24,20,'#945b53','#bc886d');o(old,x+12,114,4,3)}
  box(23,137,111,7,deep,honey,walnut)
  for(let x of [24,125])box(x,112,8,28,deep,honey,walnut)
  for(let x of [299]){
   box(x,95,59,62,walnut,honey,bone,linen);box(x-2,133,63,18,walnut,honey,moss)
   for(let i=3;i<57;i+=5)b(honey,x+i,101,2,30)
   for(let xx of [x,x+53])b(walnut,xx,150,6,17)
  }
  b(walnut,185,135,10,28);o(deep,190,163,18,3);o(walnut,190,135,43,8);o(bone,190,131,43,7)
  o(white,179,128,9,3);box(174,120,11,8,linen,white);o(walnut,179,121,4,1);vase(204,129)
  for(let x of [16,150,365]){box(x-8,149,16,17,walnut,honey);bush(x,143,11,14,true)}
  for(let x of [36,342]){p(walnut,x-12,54,x,19,x+12,54);o(honey,x,54,11,7);bush(x,49,11,8,true)}
  fixture(191,44)
 }
 function bath(){
  interior();windowpane(116,28,65,77)
  for(let x of [109,169])f('#fff4d5ac',x,20,x+19,20,x+9,80,x+22,118,x-1,118)
  for(let y=143;y<208;y+=9)for(let x=0;x<384;x+=12){box(x,y,12,9,sand,cream);o('#544747',x,y,2)}
  box(227,103,145,44,ink,wood,oak)
  for(let x=230;x<370;x+=35){box(x,107,33,36,ink,oak,wood);b(brass,x+14,114,6,3)}
  box(225,99,149,8,wood,white,cream);box(252,19,98,73,wood,brass,wood,'#7b8482')
  f('#fff7dc6b',261,24,299,24,269,85,260,85);lamp(239,99)
  o(white,303,101,21,4);o(sand,303,100,15,2);p(brass,301,98,301,89,309,89,309,95)
  for(let x of [47,160])b(wood,x,143,8,16)
  f(sand,17,108,204,108,181,151,39,151)
  f(cream,20,110,201,110,177,147,43,147)
  o(white,111,108,94,10);o('#899d99',111,108,86,7)
  p(brass,56,103,56,87,65,87,65,97);painting(25,34)
 }
 ;[house,salon,music,backyard,bedroom,kitchen,veranda,bath][r]()
 if(night||sunset)b(night?([0,3].includes(r)?'#14214366':'#19234527'):'#e29e7820',0,0,W,H)
 return c
}

export function villa(api){
 const {show,add,btn,save,clock,get,personName,guests,adjust}=api
 const s=api.state(),v=s.homeVilla??={room:0,curtain:false,fire:false,friends:[]},r=v.room
 if(v.guestRoom!=null&&s.day!==v.guestRoom&&(s.day!==v.guestRoom+1||s.time>=540)){v.friends=v.friends.filter(id=>id!=='officer');delete v.guestRoom}
 v.friends=v.friends.filter(id=>guests().includes(id))
 show('Potsdam · '+tr(rooms[r]),'book','',true)
 const root=add('<section class="noTranslate villaRoom"><style>#modal:has(.villaRoom){width:min(884px,97vw)}.villaRoom canvas{filter:saturate(.9);display:block;width:100%;image-rendering:pixelated;cursor:pointer}.villaRoom nav{display:flex;gap:4px;flex-wrap:wrap}.villaRoom nav button.choice{flex:auto;width:auto;font-size:clamp(13px,1.7vw,16px);padding:8px 10px;margin:3px 0;justify-content:center}.villaRoom aside{margin:7px 0;padding:7px 12px;border-left:3px solid #b88d5b;background:#192a32;color:#f6dcad;font:16px/1.45 Georgia,serif}</style><nav></nav><div></div><aside></aside><nav></nav><nav></nav><nav></nav></section>')
 const [map,choices,actions,list]=root.querySelectorAll('nav'),note=root.querySelector('aside')
 const {c,g,b,o,f}=paper(W,H);root.querySelector('div').append(c)
 let shown,prop
 let tie=+v.curtain,bg=scenery(r,v,s,tie),hero={id:'hero',x:186,y:192,to:186,end:192},visitors=v.friends.filter(id=>!(id==='officer'&&v.guestRoom!=null&&(s.time>=1260||s.time<420))).map((id,i)=>({id,x:90+205*i,y:r===6?186:r===3?175:172+i*12,to:110+165*i,end:180,next:0})),highlight,until,prev=0
 if(document.body){
  const copy=document.getElementById('villaBackdrop')||document.createElement('canvas')
  copy.id='villaBackdrop';copy.width=W;copy.height=H
  copy.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;object-fit:cover;z-index:500;filter:saturate(.7) blur(4px);transform:scale(1.04);pointer-events:none'
  copy.getContext('2d').drawImage(bg,0,0)
  document.body.append(copy)
 }
 const say=m=>{note.classList.add('asideThought');note.textContent=tr(m)}
 const go=i=>{v.room=i;save();villa(api)}
 const spots=[]
 function spot(label,x,y,w,h,act){
  const item={label,x,y,w,h,act}
  spots.push(item)
  btn(tr(label),()=>select(item), '',false,choices)
 }
 function select(a){hero.lying=hero.bath=hero.seat=false;highlight=a;until=performance.now()+1000;hero.to=Math.max(21,Math.min(363,a.x+a.w/2));hero.end=178;a.act()}
 function moment(msg){adjust(2,1,0,6);say(msg);bg=scenery(r,v,s,tie)}
 for(const [i,title] of rooms.entries()){let el=btn(tr(title),()=>go(i),'',false,map);if(i===r)el.setAttribute('aria-pressed','true')}
 say(['钥匙还在原来的地方。|The key is still in the same place.','还是坐靠窗的那边。|I’ll take the seat by the window.','先弹哪一首呢。|Which piece first?','沿小径走走吧。点花坛可以种玫瑰。|A walk along the path. Tap a bed to plant roses.','……我的房间。|…My room.','有点饿。|A little hungry.','就坐这儿吧。|This spot will do.','先洗个手。|Hands first.'][r])
 if(!r){
  spot('推门进去|Front door',190,93,56,57,()=>go(1));spot('绕到后院|Garden path',288,110,95,58,()=>go(3))
  spot('摸摸白栅栏|White fence',5,135,128,39,()=>moment('嗯。漆干了。|Good. The paint’s dry.'))
 }
 if(r===1){
  spot('上楼|Upstairs',0,40,73,111,()=>go(4))
  spot('书架|Bookcase',78,33,63,110,()=>moment('书签还在。上次只读到这儿？|My bookmark. Was that as far as I got?'))
  spot('风景画|Painting',165,23,64,40,()=>moment('小时候总以为那条船是在回家。|I used to think that boat was going home.'))
  spot('壁炉|Hearth',150,74,94,72,()=>{v.fire=!v.fire;moment(v.fire?'暖和多了。|That’s better.':'留一点余温就好。|The embers will do.')})
  spot('沙发上歇一歇|Rest',257,103,116,55,()=>{hero.seat=true;hero.to=323;hero.end=147;adjust(3,8,0,20);say('只坐一会儿……|Just a moment…');bg=scenery(r,v,s,tie)})
 }
 if(r===2){
  spot('弹琴|Play',17,53,158,108,api.piano)
  spot('拉动白纱帘|Draw curtains',177,16,147,130,()=>{v.curtain=!v.curtain;save();say(v.curtain?'这样不晃眼了。|That keeps the glare off.':'我想看着花园弹。|I’d like to see the garden while I play.')})
  spot('去花园|Step outside',327,60,54,85,()=>go(3))
 }
 if(r===3){
  api.reading?.(choices,()=>{hero.seat=true;hero.to=343;hero.end=197},()=>{})
  spot('读书与下午茶|Read over tea',262,158,64,39,()=>{hero.seat=true;hero.to=343;hero.end=197;adjust(5,4,0,25);say('……再看一页。|One more page.')})
  spot('坐在木椅上|Take the chair',327,149,33,48,()=>{hero.seat=true;hero.to=343;hero.end=197})
  btn(tr('布置茶桌|Set the table'),()=>{
   list.replaceChildren()
   const set=(placeSetting,display)=>{v.placeSetting=placeSetting;v.display=display;save();bg=scenery(r,v,s,tie);say('这样摆就好。|There. That looks right.') }
   ;['瓷碟与千层酥|China & mille-feuille','双层点心架|Tiered tea stand','玫瑰与红茶|Roses & tea','收起餐具|Clear the table'].forEach((n,i)=>btn(tr(n),()=>set(i), '',false,list))
   for(const n of Object.keys(s.bag).filter(n=>s.bag[n]>0&&!api.edible(n))){
    const row=btn('',()=>set(v.placeSetting,n),'',false,list);row.textContent=api.itemName(n)
    const pic=api.picture(n);pic.style.cssText='width:28px;height:auto;display:inline-block';row.prepend(pic)
   }
  },'',false,choices)
  spot('坐在长椅上|Sit on the bench',30,116,84,45,()=>{hero.to=71;hero.end=162;hero.seat=true;moment('刚才那两声……是同一只？|Those two notes… was that the same bird?')})
  spot('听泉水|Fountain',149,83,85,75,()=>moment('水溅到袖口了。|Water on my cuff.'))
  for(let i=0;i<3;i++)spot(['左花坛|Left bed','中花坛|Middle bed','右花坛|Right bed'][i],247+40*i,106,39,41,()=>{
   list.replaceChildren()
   for(const [j,name] of flowers.entries())if(s.seedlings?.[j])btn(tr(name)+' × '+s.seedlings[j],()=>{
    s.seedlings[j]--;(v.planted??={})[i]=s.day;v.roses??=[];v.roses[i]=4+j;list.replaceChildren();moment('根边的土，轻轻压实。|Gently firm the soil.')
   },'',false,list).prepend(sprout(j))
   say('这里种什么颜色呢？|Which colour here?')
   for(const [j,label] of ['绯红|Crimson','浅粉|Blush','象牙白|Ivory','杏色|Apricot'].entries())btn(tr(label),()=>{
    (v.planted??={})[i]=s.day;v.roses??=[];v.roses[i]=j;list.replaceChildren();moment('种好了。再浇一点水。|Planted. A little water now.')
   },'',false,list).prepend(sprout(4+j))
  })
 }
 if(r===4){
  api.reading?.(choices,()=>{hero.lying=true},()=>{})
  spot('躺下|Lie down',10,69,153,92,()=>{grant(s,'rest');hero.lying=true;say('枕头还有晒过的味道。|The pillow still smells of sunshine.')})
  if(daytime(s))btn(tr('上床睡觉|Go to bed'),()=>{
   if(askRest(s,(de,zh,en)=>say('„'+de+'“ '+zh+'|„'+de+'“ '+en))){
    grant(s,'rest');hero.lying=false;hero.seat=true;hero.x=hero.to=89;hero.y=hero.end=178;adjust(2,12,0,30);nap(s)
   }
   save()
  },'30 min',false,choices)
  else btn(tr('睡到清晨|Sleep until morning'),()=>{grant(s,'rest');let mins=toSix(s);adjust(0,100,0,mins);wake(s,mins);hero.lying=hero.seat=false;hero.x=hero.to=89;hero.y=hero.end=178;save();bg=scenery(r,v,s,tie);say(!afterDawn(s)&&mins>=360?'睡得很好。|I slept well.':'还困。|Still tired.')},'06:00',false,choices)
  if(!daytime(s))btn(tr('小睡|Nap'),()=>{hero.lying=false;hero.seat=true;hero.x=hero.to=89;hero.y=hero.end=178;adjust(2,12,0,30);nap(s);say('还困。|Still tired.')},'30 min',false,choices)
  btn(tr('信件与心愿|Letters & wishes'),api.mail,'',false,choices)
  spot('私人日记|Private diary',170,107,105,44,api.writeDiary)
  spot('推窗|Window',181,24,67,78,()=>moment('嗯。是花园里的味道。|The scent of the garden.'))
  spot('衣柜|Wardrobe',291,28,83,118,api.wardrobe||(()=>moment('那件外套，早穿不下了。|I outgrew that coat long ago.')))
 }
 if(r===5){
  btn(tr('动手烹饪|Cook'),api.stove,'',false,choices)
  spot('看看锅里|Lift the lid',245,85,82,66,()=>moment('土豆汤。唔，还烫。|Potato soup. Still hot.'))
  spot('洗个苹果|Rinse an apple',324,85,52,28,()=>moment('只挑一个。|Just one.'))
  spot('去游廊|Veranda',61,25,100,78,()=>go(6))
 }
 if(r===6){
  spot('坐在右边的木椅上|Sit in the armchair',297,95,63,72,()=>{hero.seat=true;hero.to=328;hero.end=163})
  spot('喝茶|Tea',143,102,93,63,()=>moment('茶凉了。也好。|The tea’s gone cold. Just as well.'))
  spot('坐一会儿|Take a seat',20,80,120,74,()=>{hero.seat=true;hero.to=79;hero.end=146;moment('Qué bien. 还有风。|Qué bien. A breeze.')})
  spot('去花园|Garden',240,44,122,48,()=>go(3))
 }
 if(r===7){
  spot('洗手|Wash hands',224,94,148,50,()=>moment('怎么指尖上还有墨水。|Still ink on my fingers.'))
  spot('裹上浴巾洗澡|Bathe in a towel',20,97,181,58,()=>{hero.bath=true;adjust(3,7,0,15);say('水温刚好。|Just warm enough.')})
  spot('整理头发|Tidy hair',247,20,100,73,()=>moment('……又翘起来了。|…Sticking up again.'))
 }
 function invite(){
  if(list.childElementCount){list.replaceChildren();return}
  const ids=guests()
  if(!ids.length)return say('这会儿，大家都忙。|Everyone’s busy just now.')
  for(const id of ids){let here=v.friends.includes(id)
   btn((here?L('告别 · ','Farewell · '):'')+personName(id),()=>{v.friends=here?v.friends.filter(j=>j!==id):[...v.friends,id];save();villa(api)},'',!here&&v.friends.length>=2,list)}
 }
 if([1,3,5,6].includes(r))btn(s.tables?.['home'+r]?api.itemName(s.tables['home'+r]):L('摆上餐桌','Set the table'),api.table,'',false,actions)
 btn(L('邀请朋友','Invite friends'),invite,'',false,actions)
 if(visitors.length&&[1,3,6].includes(r)){
  btn(tr('一道喝茶|Take tea together'),()=>{
   const id=visitors[0].id
   api.social(id,'tea');moment('杯子放这边吧。|I’ll put the cups here.')
  },'',false,actions)
  if(r===1&&s.energy<75)btn(tr('安静地歇一会儿|Rest together'),()=>{
   adjust(1,6,0,20);say('窗帘就这样吧。|Leave the curtains as they are.')
  },'20 min',false,actions)
  if(r===1&&s.time>=1110&&service(s).age>=18&&!service(s).voyage&&s.juneAnswer==='stay'&&v.friends.includes('officer')&&v.guestRoom!==s.day)
   btn(tr('收拾客房留宿|Prepare the guest room'),()=>{v.guestRoom=s.day;save();villa(api)},'',false,actions)
  if(v.guestRoom===s.day&&r===1)note.textContent=tr('客房已经铺好了。|The guest room is ready.')
 }
 for(let friend of visitors)btn(personName(friend.id),()=>api.talk(friend.id),'',false,actions)
 btn(L('乘车返港','Return by rail'),()=>{v.room=0;v.friends=[];save();api.train()},'',false,actions)
 const coords=e=>{let a=c.getBoundingClientRect();return [(e.clientX-a.left)*W/a.width,(e.clientY-a.top)*H/a.height]}
 const hit=([x,y])=>spots.find(a=>x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h)
 c.onclick=e=>{let [x,y]=coords(e),guest=visitors.find(a=>Math.abs(a.x-x)<14&&a.y>=y&&a.y-y<51)
  if(guest)return api.talk(guest.id)
  let item=hit([x,y]);if(item)return select(item)
  hero.lying=hero.bath=hero.seat=false;hero.to=Math.min(366,Math.max(18,x));hero.end=Math.min(205,Math.max(176,y))}
 c.onpointermove=e=>{if(e.pointerType==='mouse'){highlight=hit(coords(e));until=performance.now()+850}}
 const cache=new Map(),fit=outfitFor(s)
 function frame(now){
  if(!root.isConnected||!root.closest('dialog')?.open)return
  requestAnimationFrame(frame)
  if(now-prev<48)return
  const dt=Math.min(120,now-prev);prev=now
  if(r===2&&tie!==+v.curtain){tie=Math.min(1,Math.max(0,tie+(v.curtain ? .13 : -.13)));bg=scenery(r,v,s,tie)}
  g.drawImage(bg,0,0)
  if(r===3){
   for(let side of [-1,1])for(let j=0;j<22;j++){
    const u=(j+now/65)%22/22
    b('#eefbfcbb',Math.round(192+side*u*16),Math.round(95-57*u+73*u*u),1,2)
    b('#d8f5f7cc',Math.round(192+side*(22+u*8)),Math.round(114+u*u*27),1,2)
   }
  }
  if(r===1&&v.fire){
   o('#ff8e3626',197,119,54,49);o('#fc711b55',197,122,37,33)
   for(let i=0;i<6;i++){let x=177+i*8,h=Math.floor(Math.cos(i+now/121)*6+15);f('#f65e27',x-3,134,x-2,132-h,x+9,134);f('#ffe897',x,134,x+3,139-h,x+6,134)}
  }
  function tea(){
   g.drawImage(bg.tea,0,0)
   const display=s.tables?.home3||(s.bag[v.display]?v.display:null)
   if(display){
    if(shown!==display){shown=display;prop=api.picture(shown)}
    const scale=Math.min(19/prop.width,16/prop.height),w=Math.round(prop.width*scale),h=Math.round(prop.height*scale)
    g.drawImage(prop,294-Math.round(w/2),174-h,w,h)
   }
  }
  let tableDrawn=false
  for(const a of [hero,...visitors].sort((a,b)=>a.y-b.y)){
   if(r===3&&!tableDrawn&&a.y>=193){tea();tableDrawn=true}
   let self=a===hero
   if(self&&a.lying){
    const z=actor('hero','front',0,true,'Tired','still',{...fit,cap:'none',gear:'none'})
    g.save();g.translate(45,119);g.rotate(-Math.PI/2);g.drawImage(z,-18,-6,36,55);g.restore()
    f('#828461',75,105,133,111,144,139,70,137);b('#dcd6b0',73,106,4,31);continue
   }
   if(self&&a.bath){
    const z=actor('hero','front',0,now%3300<190,'Calm','still',{...fit,cap:'none',gear:'none'})
    g.drawImage(z,0,0,z.width,Math.floor(z.height*.54),84,65,42,31)
    f('#ddd8cb',94,94,116,94,120,118,91,118);b('#fffdf2',95,94,20,22);b('#e8e4da',108,97,2,19)
    o('#bdd6cf',109,115,77,6);for(let i=0;i<15;i++)o('#fcfcf1',53+i*8,112+Math.round(2*Math.sin(now/500+i)),4,2)
    continue
   }
   if(!self&&now>a.next){a.next=now+4000+Math.random()*4300;a.to=35+Math.random()*315;a.end=172+Math.random()*31}
   let tx=a.to,ty=a.end
   if(r===6){
    // Floor lane below the planters and tabletop. Enter a seat along its own axis.
    if(!self||!a.seat)ty=Math.max(181,ty)
    if(Math.abs(tx-a.x)>1){
     if(a.y<180){tx=a.x;ty=182}
     else ty=Math.max(182,ty)
    }
   }
   if(r===3){
    if(tx>=250&&tx<=338&&ty>176&&ty<201)ty=176
    if(Math.min(tx,a.x)<338&&Math.max(tx,a.x)>250&&Math.abs(tx-a.x)>1){
     const lane=ty>=201||tx>338?204:175
     if(a.x<=250||a.x>=338){if(Math.abs(a.y-lane)>1){tx=a.x;ty=lane}}
     else if(a.y<188&&lane===204||a.y>=188&&lane===175){
      tx=a.x<294?249:339;ty=a.y<188?175:204
     }
     if(Math.abs(tx-a.x)>1&&tx!==249&&tx!==339)ty=lane
    }
   }
   let dx=tx-a.x,dy=ty-a.y,dist=Math.hypot(dx,dy),walk=dist>1,delta=walk?Math.min(1,dt*(self ? .103 : .035)/dist):0
   a.x+=dx*delta;a.y+=dy*delta
   let step=walk?1+Math.floor(now/90)%8:0,dir=walk?Math.abs(dx)>Math.abs(dy)?'side':dy<0?'back':'front':'front',blink=now%3700<150,sitting=self&&a.seat&&!walk,key=a.id+step+dir+blink+!!sitting+(self?JSON.stringify(expression(s)):'')
   if(!cache.has(key))cache.set(key,actor(self?'hero':a.id,dir,step,blink,self?expression(s)?.name||'Calm':'Calm',sitting?'sit::0':self?waking(s)?.pose||'still':'still',self?{...fit,gear:'none'}:fit,0,self?expression(s)?.v:undefined))
   let sprite=cache.get(key),h=self?47:a.id==='captain'?60:53,w=Math.round(h*sprite.width/sprite.height),x=Math.round(a.x),y=Math.round(a.y)
   o('#29162757',x,y-1,13,2);g.save();g.translate(x,y);if(dir==='side'&&dx>0)g.scale(-1,1);g.drawImage(sprite,-Math.round(w/2),-h,w,h);g.restore()
  }
  if(r===3&&!tableDrawn)tea()
  if(highlight&&now<until){let {x,y,w,h}=highlight;g.strokeStyle='#fff5b9';g.beginPath()
   if(r===3&&x===149){
    const line=[[149,146],[151,138],[181,131],[181,123],[167,115],[167,109],[185,107],[185,91],[199,91],[199,107],[217,109],[217,115],[203,123],[203,131],[233,138],[235,146],[225,154],[192,158],[159,154]]
    for(const [u,v] of line)g.lineTo(u+.5,v+.5)
    g.closePath()
   }else if(r===3&&x===30){for(const [u,v] of [[30,118],[114,118],[114,150],[106,150],[106,162],[98,162],[98,150],[46,150],[46,162],[37,162],[37,150],[30,150]])g.lineTo(u+.5,v+.5);g.closePath()}
   else if(g.roundRect)g.roundRect(x+.5,y+.5,w,h,4)
   else g.rect(x+.5,y+.5,w,h)
   g.stroke();g.fillStyle='#fff6bf18';g.fill()}
 }
 requestAnimationFrame(frame)
}
