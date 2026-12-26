import {traceObjects} from './focus.js'
import {wireRank} from './wire-rank.js'
import {paper,actor} from './art.js'
import {roomLight} from './interior.js'
import {expression,service,available} from './service.js'
import {language,localize} from './zh.js'
import {food} from './parlour.js'
import {npcCap} from './companions.js'
const W=640,H=356,ink='#2b2029',wood='#754432',oak='#a16640',dark='#482c2a',gold='#c49a58',ivory='#f0dfbb',cream='#d8c2a0',green='#315b52',wine='#713b40'
const tr=(zh,en)=>language()==='zh-CN'?zh:en
const far=[213,281,348,414],nearby=[202,275,347,419]
const at=(place)=>place<4?far[place]:nearby[place-4]
const other=place=>place>=4?place-4:place%2===0?place+1:place-1
const stops=[
 {id:'sideboard',name:'Sideboard',x:85,y:269,box:[15,101,146,229],mark:[80,101]},
 {id:'coffee',name:'Coffee urn',x:115,y:263,box:[63,86,131,153],mark:[105,79]},
 {id:'table',name:'Dining table',x:304,y:273,box:[152,158,468,252],mark:[300,145]},
 {id:'papers',name:'Newspapers',x:190,y:266,box:[147,155,239,195],mark:[193,144]},
 {id:'cards',name:'Playing cards',x:414,y:270,box:[366,167,464,206],mark:[415,155]},
 {id:'books',name:'Bookshelf',x:551,y:266,box:[487,43,624,135],mark:[554,41]},
 {id:'seat',name:'Reading chair',x:555,y:267,box:[487,144,623,251],mark:[555,138]},
 {id:'port',name:'Portholes',x:260,y:272,box:[151,35,342,109],mark:[247,28]},
 {id:'clock',name:'Ship’s clock',x:388,y:266,box:[357,43,415,97],mark:[384,39]},
 {id:'landscape',name:'Rhine',x:59,y:275,box:[25,37,131,99],mark:[77,31]},
 {id:'lamps',name:'Wardroom lamps',x:345,y:271,box:[221,0,445,34],mark:[344,35]}
]
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
function makeWardroom(canvas,api){
 const {c,g,b,f,p,o,l}=paper(W,H),out=canvas.getContext('2d')
 canvas.width=W;canvas.height=H;out.imageSmoothingEnabled=false
 function panel(x,y,w,h,col=wood){
  b(ink,x,y,w,h);b(oak,x+1,y+1,w-2,h-2);b(dark,x+4,y+4,w-8,h-8);b(col,x+5,y+5,w-10,h-10);b('#c78a53',x+1,y+1,w-2,1)
 }
 function handle(x,y){b(ink,x-6,y-2,12,4);b(gold,x-5,y-1,10,2);b('#f3d6a0',x-4,y-1,8,1)}
 function floor(){
  b('#d4c6a8',0,0,W,195)
  b('#35494c',0,0,W,24);b('#657b7a',0,4,W,5);b('#1f3035',0,22,W,5);b('#c1b290',0,28,W,2)
  for(let x=0;x<W;x+=79){b('#253536',x,8,5,14);b('#8c998c',x+1,9,1,10)}
  for(let x of [12,145,354,475,627]){
   b('#92856f',x,30,5,109);b('#e8d9b6',x,30,2,106)
   for(let y=35;y<130;y+=23){b('#7b7766',x+1,y,2,2);b('#ead9b5',x+1,y,1)}
  }
  b(dark,0,127,W,66);b(oak,0,129,W,3)
  for(let x=-2;x<W;x+=69)panel(x,134,67,55,'#674035')
  b(ink,0,190,W,5);b('#ba8251',0,190,W,1)
  const z=x=>W/2+(x-W/2)*.77
  for(let x=-180,i=0;x<850;x+=32,i++){
   f(['#a16d43','#936044','#ad7850','#9b6b46'][i%4],z(x),195,z(x+32),195,x+32,H,x,H);p('#674432',z(x),195,x,H);p('#c39161',z(x)+1,195,x+1,H)
   let t=(i*39%138+12)/161,y=195+161*t,u=z(x)+(x-z(x))*t;p('#765039',u,y,u+24+t*8,y)
  }
  f('#2b222b70',0,193,W,193,W,211,0,216)
  f('#432c32',128,352,181,226,449,226,512,352);f('#794045',133,348,184,229,446,229,507,348)
  f('#a86a53',144,342,190,236,440,236,494,342);f('#753740',150,338,193,239,437,239,488,338)
  for(let y=273;y<333;y+=18)p('#a86a53',203,y,320,y-10,437,y,320,y+10,203,y)
 }
 function port(x){
  o('#584c37',x+2,73,32);o(ink,x,71,31);o(gold,x,71,29);o('#7d613c',x,72,25);o('#325c70',x,71,23)
  for(let i=0;i<8;i++){let q=i*Math.PI/4;b('#70573e',x+27*Math.cos(q)-1,71+27*Math.sin(q)-1,3,3);b('#edcc89',x+27*Math.cos(q)-1,71+27*Math.sin(q)-1)}
 }
 function sea(x,t,n){
  o(n>.5?'#243d56':'#aacbd1',x,71,23)
  for(let y=70;y<=94;y++){
   let r=Math.floor(Math.sqrt(529-(y-71)**2));b(n>.5?'#2e4d64':'#65929f',x-r,y,2*r+1,1)
  }
  for(let j=0;j<8;j++){let y=74+j*2,r=Math.floor(Math.sqrt(529-(y-71)**2));if(r>6)b(n>.5?'#4d6d83':'#b3cac3',x-r+(j*29+Math.floor(t/600))%(r*2-5),y,3+j%3)}
  if(!api.atSea()) {f(n>.5?'#2f4251':'#627e87',x-20,69,x-12,63,x-6,67,x+4,61,x+12,65,x+19,69);if(n>.5)b('#d0b67b',x+4,65,1)}
  p('#ecdebd',x-17,65,x-14,58,x-9,54)
 }
 function rhine(){
  // Steep vineyards, castle and the river, painted in a narrow gilt frame.
  b('#917960',27,41,106,63);panel(24,38,106,63,dark)
  b('#be934f',28,42,98,55);b('#e3c38b',29,43,96,53);b('#432e2b',31,45,92,49)
  b('#cc9775',32,46,90,47);b('#e4b685',32,55,90,18)
  o('#f5d79a',83,59,5)
  p('#edc995',72,50,95,50);p('#dfad85',52,56,88,56);p('#f0cc9d',60,54,75,54)
  f('#9e7970',32,61,39,58,58,66,75,64,88,69,96,65,112,58,121,61,121,75,32,75)
  f('#666273',32,63,57,69,68,66,89,73,98,68,121,63,121,77,32,77)
  f('#50625b',32,56,40,58,52,64,62,73,84,76,32,78)
  b('#819799',32,76,90,17)
  for(let i=0;i<8;i++)b(i%2?'#e0b786':'#c4ab87',81-i%3-i,76+i*2,5+i*2)
  f('#3e4e44',32,67,49,70,58,80,73,83,32,87)
  f('#353d39',32,76,41,79,53,81,59,86,72,89,82,92,32,93)
  f('#53614a',121,57,111,61,105,68,95,74,84,77,121,78)
  f('#303a32',121,61,114,63,111,68,101,74,91,80,121,82)
  for(let x of [38,42,50,112,116]){
   let y=x>105?59-(x-112)/2:57+Math.floor((x-38)/2)
   b('#433932',x,y,5,9);b('#bb8251',x+1,y+1,2,6);f('#3b3333',x-1,y,x+2,y-5,x+5,y)
  }
  f('#393530',62,85,79,85,75,88,66,88);b('#eddfbf',66,83,9,2);b('#44413b',68,79,2,4);p('#d0c8ad',68,78,65,77,61,77)
  b('#edcd97',60,88,6);b('#5c787c',69,89,11)
  for(let i=0;i<13;i++)b(i%2?'#ab723c':'#908347',32+(i*13)%18,73+(i*11)%16,2,1)
  b(dark,66,95,22,4);b(gold,67,95,20,3);b('#91603f',70,96,14,1)
 }
 function winter(){
  for(const a of [24,490]){
   for(let i=0;i<=102;i++){
    const x=a+i,y=24+Math.round(9*Math.sin(Math.PI*i/102))
    b('#203832',x,y,1,4);b(i%3?'#375b43':'#6a804d',x,y-i%2,1,2)
    if(i%17===0){o('#8c3531',x,y+4,2);b('#efbc71',x-1,y+3)}
   }
   for(const x of [a,a+102]){f(wine,x,25,x-5,21,x-6,28,x+6,28,x+5,21,x,25);b('#ce8050',x-1,24,3,3)}
  }
 }
 function wall(){
  rhine()
  port(191);port(292)
  // Clock and small framing of a maritime print in the panel bays.
  o('#4d3a2d',386,70,24);o(ink,384,68,23);o(gold,384,68,21);o(ivory,384,68,18)
  for(let i=0;i<12;i++){let a=i*Math.PI/6;b('#5b473a',384+15*Math.cos(a),68+15*Math.sin(a),1+(i%3===0),1)}
  panel(420,45,45,52,'#cbb18c');b('#8ba6ac',427,52,31,31);b('#5c8491',427,72,31,11);f('#ebdbb5',431,73,441,54,441,73);f('#d0c8a8',443,62,451,73,443,73);f('#3b4546',430,74,452,74,446,78,435,78)
  // Shelves and glass-fronted book cabinet.
  b('#352925',485,40,138,104);b(oak,488,42,132,100)
  for(let j=0;j<2;j++){
   b('#482e29',494,48+j*44,120,38)
   for(let x=496,i=0;x<606;i++){
    const w=7+i%5,h=23+(i*7+j*5)%12
    b(ink,x,84+j*44-h,w,h);b(['#476158','#8c4c43','#a7834f','#3b5661','#88674c'][i%5],x+1,85+j*44-h,w-2,h-2)
    b(gold,x+2,90+j*44-h,w-4,1);x+=w+1
   }
   b(dark,490,85+j*44,128,4);b('#c18c59',490,85+j*44,128,1)
  }
  b(ink,486,133,135,10);b(oak,487,133,132,5);handle(553,138)
 }
 function sideboard(){
  f('#30212a70',13,221,20,179,129,178,156,230,142,239,18,236)
  panel(18,145,119,80,'#654030');panel(23,151,109,20);handle(77,160)
  panel(23,176,52,42);panel(79,176,52,42);handle(65,192);handle(87,192)
  f(ink,13,143,27,127,129,127,146,143,146,151,13,151);f('#b57c48',15,141,28,129,128,129,143,141);b(oak,14,143,130,5)
  // White porcelain, stacked dishes and a metal urn with tap.
  for(let i=0;i<4;i++){o('#9a9280',44,139-i*3,18,3);o(ivory,44,138-i*3,17,2);o('#b2b2a0',44,138-i*3,11,1)}
  o('#554333',102,142,17,3);o(gold,102,138,14,3)
  f('#63513c',87,107,91,99,114,99,117,107,116,131,110,136,94,136,88,130)
  f('#e5d2a4',91,108,95,101,110,101,114,108,113,130,108,134,95,134,91,129)
  b('#a08e68',109,104,3,27);b('#ffefd1',94,106,2,24);o(gold,102,100,13,3);o('#a98752',102,97,5,2)
  p('#795f42',117,109,124,110,124,124,117,125);p('#d3ba87',118,110,122,111,122,123)
  b('#6c5338',82,120,12,3);b(gold,82,121,3,5)
 }
 function chair(x,y,wide=false){
  let w=wide?48:34
  o('#30212a72',x,y+24,w/2+6,4)
  for(let a of [-1,1]){b(ink,x+a*(w/2-5)-2,y+4,5,20);b(oak,x+a*(w/2-5)-1,y+5,2,18)}
  f(ink,x-w/2-2,y-28,x-w/2+2,y-33,x+w/2-2,y-33,x+w/2+2,y-28,x+w/2+2,y+4,x-w/2-2,y+4)
  b(oak,x-w/2+1,y-29,w-2,32);b(wine,x-w/2+4,y-26,w-8,24);b('#a05c51',x-w/2+4,y-26,w-8,2)
  f(dark,x-w/2-4,y+2,x-w/2+3,y-5,x+w/2-3,y-5,x+w/2+4,y+2,x+w/2+4,y+9,x-w/2-4,y+9)
  f(wine,x-w/2-2,y+2,x-w/2+4,y-3,x+w/2-4,y-3,x+w/2+2,y+2);b(oak,x-w/2-2,y+7,w+4,2)
 }
 function chairBack(x){
  // Stiles and crest rail of the chair nearest the viewer pass in front of the coat.
  f(ink,x-21,236,x-21,220,x-17,217,x+16,217,x+21,220,x+21,237)
  f(oak,x-19,236,x-19,221,x-16,219,x+16,219,x+19,221,x+19,235)
  b('#b37b4f',x-16,219,33,1);b(dark,x-16,221,33,11);b('#6e3d39',x-14,223,29,7);b('#814941',x-14,223,29,1)
  b(oak,x-18,233,36,3);b(dark,x-20,236,41,2)
 }
 function reading(){
  // A pair of fixed upholstered armchairs and a narrow reading table.
  for(const x of [520,588]){
   chair(x,211,true);b(ink,x-27,193,7,29);b(oak,x-26,194,5,25);b(ink,x+20,193,7,29);b(oak,x+21,194,5,25)
  }
  o('#32252b80',554,241,22,4);b(ink,550,207,8,33);b(oak,552,208,4,30)
  o(ink,554,205,24,9);o(oak,554,204,23,7);o('#c68b51',554,203,20,5)
  f('#d6c3a2',540,205,544,198,562,198,565,205);p('#8f735a',545,199,562,199);b('#77776d',547,202,13,1)
 }
 function cake(year,t){
  const [base,frost,fruit]=[
   ['#9a552c','#fff3d8','#ab403c'],['#724c39','#674031','#e9be80'],
   ['#af6145','#f0d6bc','#813138'],['#aa632f','#ebb55a','#f8db99'],['#8d633f','#c18c4d','#48332e']
  ][clamp(year-1915,0,4)]
  o('#aa9178',310,177,26,8);o(ivory,310,175,25,7);o('#d4bc90',310,175,21,5)
  if(year===1919){
   b(dark,295,164,31,12);b('#ac7542',296,164,29,10);o('#b88148',310,164,14,4)
   for(let i=0;i<12;i++)b(i%2?'#653e32':'#ecc892',298+i*7%23,162+(i*9)%11,2,2)
   b(ivory,310,153,2,11);o('#d67531',311,150,2,3);b('#ffdf8c',311,147+Math.round(Math.sin(t/200)),1,5)
   return
  }
  o(dark,310,174,18,5);b(dark,292,161,37,13)
  b(base,293,161,35,13);o(base,310,173,17,5)
  for(let h of [165,170])for(let i=-17;i<=17;i++)b(frost,310+i,h+Math.floor(Math.sqrt(17*17-i*i)/4),1,2)
  o(frost,310,161,18,5)
  for(let i=0;i<10;i++){
   const x=310+Math.round(14*Math.cos(i*Math.PI/5)),y=160+Math.round(4*Math.sin(i*Math.PI/5))
   o(fruit,x,y,2,1);b(cream,x,y-1)
  }
  for(const x of [303,310,317]){
   const y=x===310?149:152
   b(ivory,x-1,y,3,160-y);b('#a56c51',x+1,y,1,160-y)
   o('#c17937',x,y-3,2,3);b('#ffdd84',x,y-6+Math.floor(t/360+x)%2,1,5);b('#fff8c1',x,y-3)
  }
 }
 function table(party,t){
  // Long mahogany mess table; the clean linen was inspired by period photographs.
  f('#2c202b80',150,238,190,186,431,186,480,239,466,251,166,250)
  for(let x of [173,443]){b(ink,x,207,9,35);b(oak,x+1,208,7,32)}
  f(ink,142,194,178,158,436,158,474,194,474,219,142,219)
  f('#e8d6b5',145,193,180,160,434,160,471,193,471,207,145,207)
  f('#f3e4c5',148,190,182,162,432,162,467,190)
  f('#c8ae90',145,194,471,194,471,217,145,217);b('#e7d4b4',145,194,326,2)
  for(let x=158;x<465;x+=34){f('#b99a7c',x,197,x+7,197,x+11,216,x,216);b('#d4bc9e',x+3,198,2,16)}
  p('#e6d3b1',147,216,472,216);b(dark,143,217,331,2)
  // Places set for the meal, silver forks and cups.
  for(const [x,y] of [...far.map(x=>[x,168]),...nearby.map(x=>[x,188])]){
   o('#ab9e88',x,y,15,6);o('#fff0cf',x,y-1,14,5);o('#bdb6a5',x,y-1,9,3);o('#eee0c7',x,y-1,8,2)
   b('#ac9e83',x-18,y-4,2,8);b('#ddd1b6',x+17,y-4,2,8)
  }
  if(party)cake(party,t);else{
  o('#9e927d',306,173,7,3);b('#ece0bf',302,162,8,10);o('#faf0d7',306,162,4,1)
  p('#9b7251',310,164,314,164,314,169,310,170)
  }
  // Newspaper on the near left, a small card spread near the right.
  f('#a58b68',166,185,181,172,211,172,200,185);f('#e4d5bb',167,184,182,173,210,173,199,184)
  for(let j=0;j<4;j++)p('#a08e78',180-j*2,176+j*2,202-j*2,176+j*2)
  for(let j=0;j<3;j++){f('#55313a',414+j*8,176+j,421+j*8,174+j,429+j*8,185+j,421+j*8,187+j);f('#f0dfbb',415+j*8,176+j,421+j*8,175+j,427+j*8,184+j,421+j*8,186+j);b(j%2?'#a9423c':'#352c36',421+j*8,179+j,2,2)}
 }
 function ceilingLamp(x,on){
  b('#2c3435',x-1,18,3,13);b(gold,x-3,25,7,6)
  f(ink,x-9,31,x+9,31,x+16,40,x-16,40);f('#a67c43',x-8,32,x+8,32,x+13,39,x-13,39)
  b(on?'#ffedb8':'#827858',x-10,40,21,3)
 }
 floor();wall();sideboard();reading()
 for(const x of far)chair(x,153)
 const base=paper(W,H);base.g.drawImage(c,0,0)
 const lights=roomLight(W,H,[[255,42,1],[421,42,1],[317,173,.59]])
 let plated,platedKey
 return ({t,s,person,guest,seat,place=5,activity,dish,focus,target,on})=>{
  g.drawImage(base.c,0,0);sea(191,t,api.darkness());sea(292,t,api.darkness())
  for(const [n,len] of [[s.time/720,10],[s.time/60,14]])l('#403027',384,68,384+Math.sin(n*Math.PI*2)*len,68-Math.cos(n*Math.PI*2)*len)
  ceilingLamp(255,on);ceilingLamp(421,on)
  const d=service(s).d,party=s.celebrate&&d.endsWith('01-21')?Number(d.slice(0,4)):0
  if(/12-2[45]$/.test(d))winter()
  const dining=seat==='table',reverse=dining&&place>=4
  const exp=expression(s),m=activity||'',phase=activity?Math.round((.5+.5*Math.sin(t/240))*3)/3:0
  const figure=actor('hero',reverse?'back':seat?'front':person.dir,seat?0:person.frame,t%4500<150,exp?.name||'Calm',seat?'sit:'+m+':'+phase:person.frame?'still':api.idle(t,exp?.name||'Calm'),{...api.outfit(),cap:'none',gear:'none'},exp?.v?.[7]||0,exp?.v)
  const x=seat==='reading'?520:dining?at(place):Math.round(person.x),y=seat==='reading'?227:dining?reverse?247:178:Math.round(person.y)
  const draw=()=>{
   g.save();g.translate(x,y);if(!seat&&person.mirror)g.scale(-1,1);g.drawImage(figure,-34,-90,68,92);g.restore()
  }
  const showGuest=(id,i)=>{
   const sprite=actor(id,'front',0,t%4100<120,'Calm','sit::0',{cap:npcCap(s.day),officerRank:wireRank(service(s).d),gear:'none'})
   g.drawImage(sprite,at(i)-35,id==='captain'?80:83,70,95)
  }
  if(guest)showGuest(guest,other(place))
  if(party){
   const company=['captain','hagedorn','officer'].filter(id=>service(s)[id]&&id!==guest)
   const chairs=[0,2,1,3].filter(i=>!(dining&&place===i)&&!(guest&&other(place)===i))
   company.forEach((id,j)=>showGuest(id,chairs[j]))
  }
  if(dining&&!reverse)draw()
  table(party,t)
  if(s.tables?.mess&&!party){
   if(platedKey!==s.tables.mess){platedKey=s.tables.mess;plated=api.dishArt(platedKey)}
   g.drawImage(plated,288,150,34,25)
  }
  if(activity){
   // In the back row the place setting is visible beside the right elbow.
   const dx=reverse?26:-2,dy=reverse?171:151
   g.drawImage(food(dish||(activity==='cup'?'milk':'fish')),x+dx-13,dy,26,19)
  }
  for(const x of nearby){
   o('#30212a72',x,253,24,4)
   for(const a of [-1,1]){b(ink,x+a*15-2,233,5,20);b(oak,x+a*15-1,234,2,18)}
   b(dark,x-20,226,41,9)
  }
  if(reverse){
   draw()
   if(activity){
    const hand=208-Math.round(phase*12)
    l('#1b1e30',x+15,211,x+21,hand,6);l('#3c4b68',x+16,211,x+22,hand,3)
    b('#e5bb67',x+20,hand+3,6);b('#fae2c1',x+21,hand-3,5,4)
   }
  }
  for(const i of nearby)chairBack(i)
  if(!seat){o('#281b2950',x,y,26,6);if(target)p('#e5c78d',target.x-5,target.y,target.x,target.y-3,target.x+5,target.y,target.x,target.y+3,target.x-5,target.y)}
  if(!dining)draw()
  lights(g,api.darkness(),on,s.time,[191,292])
  if(on){b('#fff0c3',245,40,21,3);b('#fff0c3',411,40,21,3)}
  if(focus){const [x,y]=focus.mark;f(ink,x-6,y,x+6,y,x,y+7);f(ivory,x-4,y+1,x+4,y+1,x,y+5)}
  out.drawImage(c,0,0)
 }
}
export function wardroom(api){
 const {state,show,btn,add,close,adjust,record,clock,calendar,save}=api
 const room=document.createElement('section');room.id='wardroom';room.className='shipInterior';room.hidden=true
 room.innerHTML='<div class="topTea"><strong>Offiziermesse</strong><span></span><button class="watch" title="Set the time"></button><button class="exitCafe">Back on deck</button></div><div class="cafeScene"><canvas aria-label="Officers’ dining room. Sideboard on the left, dining table in the middle, books and chairs on the right."></canvas></div><div class="controls"><div class="tip" role="status"></div><div class="tray"></div></div>'
 document.body.append(room)
 const find=q=>room.querySelector(q),canvas=find('canvas'),paint=makeWardroom(canvas,api),person={x:318,y:317,dir:'front',frame:0,mirror:false}
 let dish='',place=5,seat='',activity='',guest=null,target=null,until=0,last=0,steps=0
 const buttons=new Map(),by=id=>stops.find(i=>i.id===id)
 function display(on){room.hidden=!on;for(const id of ['marks','hud','world','vignette'])document.getElementById(id).inert=on;document.body.classList.toggle('visiting',on)}
 function exit(){if(activity)api.calm();target=null;seat='';activity='';guest=null;display(false);close()}
 function stand(){if(activity)api.calm();seat='';activity='';person.frame=0}
 function near(){if(seat)return by(seat==='reading'?'seat':'table');return stops.reduce((best,p)=>Math.hypot(person.x-p.x,person.y-p.y)<Math.hypot(person.x-(best?.x??-1000),person.y-(best?.y??-1000))?p:best,null)}
 function walk(p){if(!p)return;stand();target={x:p.x,y:p.y,item:p}}
 const guests=()=>['captain','hagedorn','officer'].filter(id=>available(state(),id)&&service(state())[id]&&api.known(id))
 function sit(i=place){
  target=null;seat='table';place=i;person.x=at(i);person.y=276;person.frame=0;person.dir='back';person.mirror=false
 }
 function seats(){
  show(tr('选个位置','Choose a seat'),'anchor','',true)
  for(let j=0;j<2;j++){
   add('<small>'+[tr('靠舷窗 · 面朝你','Porthole side · Facing you'),tr('靠过道 · 背朝你','Aisle side · Facing away')][j]+'</small>')
   const row=add('<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:7px 0 12px"></div>')
   for(let i=4*j;i<4*j+4;i++){
    const me=seat==='table'&&i===place,them=guest&&i===other(place)
    const b=btn(String(i+1).padStart(2,'0'),()=>{sit(i);close()},me?tr('这里','You'):them?tr('同桌','Guest'):'',false,row)
    if(me)b.classList.add('hot')
   }
  }
  if(guest)add('<small>'+tr('换座时，同桌也会跟着挪个位置。','Your guest will move with you.')+'</small>')
  btn('Return to the table',()=>interact(by('table')))
 }
 function chooseGuest(){
  show('Invite a fellow officer','talk','<p>Invite an acquaintance currently serving aboard your ship to join you in the wardroom.</p>')
  for(const id of guests())btn(api.name(id),()=>{guest=id;sit();api.relation(id,'wardroom',4,'Shared a table in the wardroom.');adjust(3,0,0,5);close()})
  if(!guests().length)add('<p>No acquaintances from your present ship are available yet.</p>')
  btn('Return to the table',()=>interact(by('table')))
 }
 function consume(kind,stats,id){
  dish=id||''
  const [m,e,t]=stats|| (kind==='cup'?[5,22,12]:[8,28,14])
  sit();activity=kind==='cup'?'cup':'fish';until=performance.now()+3500
  adjust(m,e,0,t);if(guest)api.relation(guest,'wardroomMeal',3,'A meal together in the wardroom.');close()
 }
 function menu(){api.menu()}
 function readSeat(){target=null;seat='reading';person.x=520;person.y=273;activity=''}
 function waitInChair(){readSeat();adjust(2,5,0,10);close()}
 function interact(p=near()){
  if(!p)return;target=null;person.frame=0
  if(p.place!=null){sit(p.place);api.thought?.('table');frame(performance.now());return}
  show(p.id==='landscape'?tr('莱茵河畔','The Rhine'):p.name,'anchor','',true)
  api.thought?.(p.id)
  switch(p.id){
   case 'table':
    add('<p>White linen, china and silverware. The steward has laid the table for the next meal.</p>')
    api.story('mess',()=>interact(p))
    btn(seat==='table'?tr('换个位置','Change seats'):tr('选个位置坐下','Choose a seat'),seats,seat==='table'?String(place+1).padStart(2,'0'):'',false).classList.add('hot')
    btn('Wardroom menu',menu,'Order several');btn('Coffee with milk',()=>consume('cup'));btn('Fish sandwich',()=>consume('fish'))
    btn(guest?'Change guest':'Invite a fellow officer',chooseGuest)
    if(guest){btn('Talk to '+api.name(guest),()=>api.chat(guest));btn('Dismiss guest',()=>{guest=null;close()})}
    break
   case 'coffee':
    add('<p>The coffee urn is still warm. There is a small jug of milk beside the cups.</p>')
    btn('Coffee with milk',()=>consume('cup')).classList.add('hot');btn('Black coffee',()=>consume('cup',[3,18,7]));btn('Offer someone coffee',chooseGuest);break
   case 'sideboard':
    add('<p>Plates, folded napkins and silverware are secured behind the cabinet doors.</p>')
    btn('Wardroom menu',menu).classList.add('hot')
    btn('Take a sandwich for later',()=>{api.give('Fish sandwich');close();api.toast('Wrapped in paper · In your satchel')},'Free',api.qty('Fish sandwich')>0)
    btn('Help set the table',()=>{record('messSet','Helped set the wardroom table.');adjust(2,0,0,8);close()},'8 min')
    break
   case 'papers':
    add('<p>The paper is folded beside the plates. Konstantin reads the shipping notices first.</p>')
    btn('Read the newspaper',()=>{readSeat();record('messPaper','Read the newspaper in the wardroom.');adjust(3,3,0,12);close()},'12 min')
    btn('Write a note',()=>{record('messNote','Made a note in the wardroom.');adjust(2,0,0,5);close()},'5 min')
    break
   case 'cards': {
    add('<p>A deck of cards lies on the table. Play a short round without stakes.</p>')
    let picked=false
    for(const suit of ['♣','♠','♥','♦'])btn(suit,()=>{
     if(picked)return;picked=true;const rank=['7','8','9','10','J','Q','K','A'][Math.floor(Math.random()*8)]
     show('Playing cards','book','<div class="wardCard">'+rank+' '+suit+'</div><p>Konstantin turns over the card.</p>');sit();record('messCards','Played cards in the wardroom.');adjust(3,0,0,6);if(guest)api.relation(guest,'messCards',2,'Played cards together.');btn('Another round',()=>interact(p));btn('Back to the wardroom',close)
    })
    break}
   case 'books':
    add('<p>A few volumes of poetry, histories and naval handbooks sit behind the shelf rail.</p>')
    btn('Read a few pages',()=>{readSeat();record('messBook','Read a book in the wardroom.');adjust(4,4,0,15);close()},'15 min')
    btn('Open the sketchbook',api.book);break
   case 'seat':
    add('<p>The chair is fastened to the deck. It is a quiet place to wait between duties.</p>')
    btn('Sit in the armchair',()=>{readSeat();close()});btn('Rest for ten minutes',waitInChair,'10 min');btn('Open the sketchbook',api.book);break
   case 'landscape':
    add('<p>'+tr('画框下的小铜片上刻着「莱茵河」。山坡上的两座城堡先暗了下来，河面还有一线金光。','The brass plate reads “Der Rhein”. Two castles lie in shadow above a last streak of gold on the river.')+'</p>')
    btn(tr('看看画里那艘汽船','Look closer at the steamer'),()=>{record('messRhine',tr('在餐厅的风景画里找到了小汽船。','Spotted the steamer in the wardroom painting.'));adjust(3,1,0,4);close();api.toast(tr('……还拖着一缕烟。','…A wisp of smoke behind it.'))},'4 min')
    btn('Open the sketchbook',api.book);break
   case 'port':
    add('<p>Light from the sea moves across the brass rim and the varnished panels.</p>')
    btn('Watch the water',()=>{record('messWater','Watched the water from the wardroom.');adjust(3,4,0,10);close()},'10 min');break
   case 'clock':btn('Set the time',api.time,clock());btn('Check the time',()=>{record('messClock','Checked the wardroom clock.');adjust(1,0,0,1);close()});break
   case 'lamps':
    btn(state().messLamp===false?'Switch on the lamps':'Switch off the lamps',()=>{state().messLamp=state().messLamp===false;save();close()})
    break
  }
  btn('Back to the wardroom',close)
 }
 for(const p of stops)buttons.set(p,btn(p.id==='landscape'?tr('莱茵河畔','The Rhine'):p.name,()=>walk(p),'',false,find('.tray')))
 btn(tr('军官厨房','Officers’ galley'),api.galley,'',false,find('.tray')).insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#dfc691" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d=" M4 10h16v7l-2 2H6l-2-2zM2 10h20M5 8h14l-3-2H8zM11 6V4h2v2M4 12H1m19 0h3 "/></svg>')
 btn(tr('餐桌','Table'),api.table,'',false,find('.tray')).insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#dfc691" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d=" M2 10h20v3H2zM5 13v7m14-7v7M8 13v3h8v-3M6 8h12m-11 0a5 5 0 0 1 10 0M12 3V2 "/></svg>')
 const dine=btn(tr('用餐','Eat'),menu,'',false,find('.tray'))
 const converse=()=>guest?api.chat(guest):chooseGuest()
 const chat=btn(tr('和军官聊天','Table talk'),converse,'',false,find('.tray'))
 const rise=btn('Stand up',stand,'',false,find('.tray'))
 btn('Historical references',()=>show('Historical references','book','<p>The wardroom is a period-inspired composite, not a verified room plan of your individual ship.</p><p>SMS Lübeck · wardroom photograph, 1905 · Bredow, Damals</p><p><a href="https://www.historyofwar.org/Pictures/pictures_officers_mess_imperial_german_navy.html" target="_blank" rel="noopener">Imperial German Navy · officer’s mess, c.1914 (location uncertain)</a></p>'),'',false,find('.tray'))
 if(api.appearance){const b=document.createElement('button');b.className='appearanceButton';b.textContent='UI';b.title='Interface & language';b.onclick=api.appearance;find('.exitCafe').before(b)}
 find('.exitCafe').onclick=exit;find('.watch').onclick=api.time
 canvas.onclick=e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height,p=stops.slice().reverse().find(({box:[a,b,c,d]})=>x>=a&&x<=c&&y>=b&&y<=d)
  if(seat==='table'&&guest&&Math.abs(x-at(other(place)))<30&&y>80&&y<145)return converse()
  if(seat==='table'&&Math.abs(x-at(place))<35&&y>=145&&y<=205)return menu()
  const col=y>=121&&y<=157?far.findIndex(i=>Math.abs(x-i)<=20):y>=206&&y<=253?nearby.findIndex(i=>Math.abs(x-i)<=22):-1
  if(col!==-1){
   const pick=col+(y>=206?4:0)
   if(seat==='table'&&place===pick)return interact(by('table'))
   return walk({...by('table'),place:pick,x:at(pick),mark:[at(pick),pick<4?105:195]})
  }
  if(p)return walk(p);stand();target={x:clamp(x,34,606),y:clamp(y,263,342)}
 }
 const paintFocus=traceObjects(canvas,stops)
 function frame(t){
  if(activity&&t>=until){activity='';api.calm()}
  if(guest&&!guests().includes(guest))guest=null
  const focus=target?.item||near(),label=focus.id==='landscape'?tr('莱茵河畔','The Rhine'):localize(focus.name)
  const prompt=target?.item?tr('走向','Walking to ')+label:'E · '+label+' / '+(seat?tr('移动即可起身','Walk to stand up'):tr('点击物件或用 WASD 走动','Tap an object or walk with WASD'))
  // The centre marker should never cover a place setting or a candle.
  const mark=focus.id==='table'&&focus.place==null?{...focus,mark:[310,128]}:focus
  paint({t,s:state(),person,seat,place,activity,dish,guest,focus:mark,target,on:state().messLamp!==false})
  paintFocus(target?.item)
  if(find('.tip').textContent!==prompt)find('.tip').textContent=prompt
  const painting=buttons.get(by('landscape')),name=tr('莱茵河畔','The Rhine')
  if(painting.textContent!==name)painting.textContent=name
  find('.watch').textContent=clock();find('.topTea span').textContent=api.shipName()+' · '+calendar(state(),true)
  for(const [p,b] of buttons)b.classList.toggle('gold',p===focus)
  if(guest&&!service(state())[guest])guest=null
  dine.hidden=chat.hidden=seat!=='table'
  rise.hidden=!seat;last=t
 }
 function tick(t,dt,keys){
  let dx=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),dy=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)
  if(dx||dy){stand();target=null}else if(target){dx=target.x-person.x;dy=target.y-person.y}
  const d=Math.hypot(dx,dy);if(d){person.dir=Math.abs(dx)>Math.abs(dy)?'side':dy>0?'front':'back';person.mirror=person.dir==='side'&&dx>0
   const amount=Math.min(target?1:Infinity,dt*139/d);person.x=clamp(person.x+dx*amount,34,606);person.y=clamp(person.y+dy*amount,263,342);steps+=d*amount;person.frame=1+Math.floor(steps/7)%8
  }else person.frame=0
  if(target&&Math.hypot(person.x-target.x,person.y-target.y)<1){const p=target.item;target=null;person.frame=0;if(p){frame(t);return interact(p)}}
  if(t-last>(person.frame?36:90))frame(t)
 }
 return {get guest(){return guest},get active(){return !room.hidden},open(){close();display(true);stand();target=null;person.x=318;person.y=317;record('wardroom','Entered the wardroom.');save();frame(performance.now());if(service(state()).d.endsWith('01-21'))api.birthday?.()},
  celebrate(){if(room.hidden||!service(state()).d.endsWith('01-21'))return;state().celebrate=true;sit(1);frame(performance.now())},exit,consume,tick,key(k){if(['escape','v'].includes(k))return exit();if(['e',' '].includes(k))return interact();if(k==='t')api.time();if(k==='n')api.book();if(k==='x')api.expression();if(k==='b')api.bag()}}
}
