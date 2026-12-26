import {grant,askRest,daytime} from './feelings.js'
import {traceObjects} from './focus.js'
import {toSix,wake,nap,waking} from './spirits.js'
import {L} from './journal.js'
import {expression} from './service.js'
import {localize} from './zh.js'
import {actor,paper} from './art.js'
import {dim} from './routine.js'
import {speak} from './speech.js'
import {gramophone} from './gramophone.js'

const ink='#1c2432',oak='#854b36',dark='#4c2e2b',edge='#ac6b48'
const brass='#cf984e',glint='#f5d394',linen='#eadcba'

// The little steel room, in the same hand-pixelled palette as the quay.
function makeRoom(canvas,api){
 const {c,g,b,f,p,o,l}=paper(584,350),pixel=canvas.getContext('2d')
 canvas.width=c.width;canvas.height=c.height;pixel.imageSmoothingEnabled=false
 function room(){
  b('#394f62',0,0,584,172)
  b('#607984',0,0,584,37)
  b('#2a3c4a',0,37,584,6)
  for(let x=18;x<584;x+=72){
   b('#2a414f',x,43,4,130);b('#6d808b',x+4,43,2,130)
   for(let y=52;y<163;y+=26)b('#b4a991',x+1,y,2,2)
  }
  b(ink,0,152,584,6);b('#a08968',0,158,584,3)
  b('#8f6046',0,161,584,189)
  for(let y=173;y<350;y+=15){b('#604a3f',0,y,584,2);b('#b27d54',0,y+2,584,1)}
  for(let x=-155;x<630;x+=44)p('#79543c',240+(x-240)*.79,161,x,349)

  b('#2430413a',0,161,584,18)
  // A single, deep red field with small eight-point rosettes.
  f('#3c2830',29,334,77,223,507,223,555,334)
  f('#733039',33,331,79,225,505,225,551,331)
  for(const [inset,col] of [[3,'#c08456'],[6,'#432b36'],[8,'#512731'],[12,'#b7744e']]){
   const L=33+inset*1.45,K=79+inset*.56
   p(col,L,331-inset,K,225+inset,584-K,225+inset,584-L,331-inset,L,331-inset)
  }
  for(let j=0;j<2;j++)for(let k=-3;k<=3;k++){
   const x=292+k*(60+5*j),y=259+j*36
   f('#572835',x-17,y,x-10,y-4,x-10,y-8,x-5,y-8,x,y-13,x+5,y-8,x+10,y-8,x+10,y-4,x+17,y,x+10,y+4,x+10,y+8,x+5,y+8,x,y+13,x-5,y+8,x-10,y+8,x-10,y+4)
   for(let a of [-1,1]){
    f('#ae6043',x+a*12,y,x+a*7,y-3,x+a*4,y,x+a*7,y+3)
    f('#ae6043',x,y+a*9,x-3,y+a*5,x,y+a*3,x+3,y+a*5)
   }
   b('#c88d54',x-2,y-1,5,3)
   if(k!==3){let mid=x+30+j*2;b('#ad6447',mid-2,y,5);b('#ad6447',mid,y-2,1,5)}
  }
  for(let x=35;x<=550;x+=6)b('#c5996e',x,333,3,4)
  // Shelves above the bunk, with books, a pencil tin and a postcard.
  b(ink,48,79,133,7);b(edge,50,77,129,3);b(dark,55,84,5,11);b(dark,167,84,5,11)
  for(let j=0;j<5;j++){
   let x=61+j*9,h=16+(j%3)*3
   b(['#354b52','#693e40','#454d71'][j%3],x,77-h,8,h);b(brass,x+1,75-h+5,6,1)
  }
  f('#dac7a0',114,66,140,58,147,74,118,76);p('#715553',120,70,128,65,137,65,141,70)
  b('#345866',153,72,18,5);b('#789393',153,71,17,2)

  // A square locker, with its left return receding toward the centre.
  f('#241b2c60',465,192,562,193,582,221,479,224)
  f(ink,460,47,545,47,573,61,573,217,483,217,460,198)
  f(dark,463,52,484,63,484,212,463,196)
  f('#60392e',463,52,480,62,480,206,463,193)
  f('#a46544',464,50,544,50,565,61,483,61)
  b(oak,485,64,85,147);b(edge,485,64,85,2);b(dark,526,65,2,144)
  for(const x of [490,532])for(const y of [73,137]){
   b(dark,x,y,33,58);b('#633b2f',x+2,y+2,29,54);b(edge,x+1,y+1,31)
  }
  for(const x of [518,531]){b(dark,x-1,130,7,6);b(brass,x,130,5,4);b(glint,x+1,130,3)}
  b(ink,488,216,6,4);b(ink,560,216,6,4)
  // All four objects sit on one continuous slab supported by the drawer unit.
  f('#271c2a62',217,220,235,183,436,183,457,224,369,227)
  b(ink,223,148,9,72);b(oak,225,152,5,65)
  b(dark,233,151,123,18);b(oak,235,153,121,13)
  b(brass,287,158,14,3);b(glint,291,158,7)
  b(ink,357,148,97,67);b(oak,360,152,91,58)
  for(let y of [154,172,190]){
   b(dark,363,y,84,2);b(brass,398,y+7,15,3);b(glint,400,y+7,9)
  }
  for(let x of [359,445])b(ink,x,214,7,6)
  f(ink,217,145,230,114,437,114,458,145,458,152,217,152)
  f('#a86946',221,145,232,116,435,116,453,145)
  b('#cb8755',220,145,235,2);b(dark,220,147,235,3)
  g.save();g.translate(-6,5)
  f('#dac7a0',255,127,273,119,307,122,298,133,256,136)
  p('#5a817e',261,130,274,125,293,129);p('#54515c',268,126,289,123)
  b('#854c31',248,131,13,3);b(brass,249,130,12,1)
  o('#fff0c7',325,130,13,5);o('#a48673',325,129,8,4)
  b(linen,320,121,12,9);o('#785340',326,121,6,2)
  p(linen,332,123,337,124,335,128,332,128)

  g.restore()
  // Seat between the writing surface and the rug.
  o('#2c1e275a',297,240,34,5)
  for(let x of [276,313]){b(ink,x,211,6,29);b(oak,x+1,215,4,22)}
  b(dark,282,225,31,3)
  f(ink,270,210,276,199,317,199,324,210,324,216,270,216)
  f('#a56443',272,210,277,201,316,201,322,210);b('#72402e',272,210,51,5)
 }
 function scuttle(t,night) {
  const shimmer=Math.floor(t/500)%3
  // Brass scuttle. The harbour can be seen through it.
  o(ink,294,66,35);o('#644e3d',294,64,34);o(brass,294,62,31)
  o('#836442',294,62,27);o(night>.5?'#203858':'#8cc1cc',294,62,24)
  for(let j=-4;j<=23;j++) {
   let w=Math.floor(Math.sqrt(23*23-j*j))
   b(night>.5?'#34516c':'#508998',294-w,62+j,2*w,1)
  }
  for(let j=0;j<5;j++)b(night>.5?'#91a9ac':'#b0d5d2',277+j*6+shimmer,63+j*3,7,1)
  if(!api.atSea?.())p(night>.5?'#daa05d':'#51717a',275,57,285,55,303,56,313,58)
  for(let i=0;i<10;i++){const a=i*Math.PI/5;b(glint,293+29*Math.cos(a),61+29*Math.sin(a),2,2)}

 }
 function gramophoneArt(playing,t){
  g.save();g.translate(-8,-2)
  b(ink,382,131,68,17);b('#995032',384,133,64,12);b(brass,383,134,65,2)
  o('#eaac56',415,141,8,3);b('#503427',412,140,6,2)
  o('#161a28',412,130,29,5);o('#404150',411,129,23,4);o(ink,411,129,20,3)
  o('#dca354',411,129,8,2);b(linen,411,126,2,4)
  if(playing){
   const a=t/260;b('#d8ccb1',411+15*Math.cos(a),129+2*Math.sin(a),4,1)
   const y=73-Math.floor(t/230)%12
   for(let i of [0,10]){o(glint,361+i,y-i,2,1);b(glint,363+i,y-7-i,1,8);b(glint,364+i,y-7-i,3,2)}
  }
  for(const [col,w] of [[ink,8],[brass,5],[glint,2]]){
   l(col,443,126,452,113,w);l(col,452,113,452,101,w);l(col,452,101,435,94,w)
  }
  f('#714330',448,108,422,99,388,109,403,51,433,89,449,96)
  f('#d6923e',448,105,422,96,390,105,405,54,434,93,449,98)
  f('#f3c26b',439,98,408,88,409,72)
  f(ink,378,72,381,60,393,51,405,49,417,55,424,67,426,81,422,97,412,107,398,111,386,102,378,89)
  o(brass,402,80,23,29);o(glint,402,80,22,27);o('#a35a28',403,80,19,25)
  for(let i=0;i<11;i++){
   const a=i*2*Math.PI/11
   l('#e7a445',409,86,403+18*Math.cos(a),80+24*Math.sin(a),2)
  }
  o('#76452f',409,86,10,13);o('#392634',410,87,7,9)
  p('#f6d18a',448,122,432,120,421,128);b(ink,419,126,5,4)

  g.restore()
 }
 function picture(){
  const img=api.poster?.()
  if(!img?.width||!img?.height)return
  const r=Math.min(44/img.width,52/img.height),w=Math.max(1,Math.round(r*img.width)),h=Math.max(1,Math.round(r*img.height)),x=217-Math.floor(w/2),y=76-Math.floor(h/2)
  b(ink,x-5,y-5,w+10,h+10);b(edge,x-3,y-3,w+6,h+6);b(linen,x-1,y-1,w+2,h+2)
  g.drawImage(img,x,y,w,h)
 }
 function lampArt(lit){
  o(dark,348,130,11,3);o(brass,348,129,9,2)
  b(dark,345,97,6,32);b(brass,346,98,3,31)
  f(ink,331,105,338,85,357,85,364,105,364,108,331,108)
  f(lit?'#f9cf80':'#a98453',334,105,340,87,355,87,361,105)
  f(lit?'#ffe1a0':'#be9b6b',337,105,341,87,347,87,345,105)
  b(lit?'#ffedb2':'#765135',334,104,28,2)
 }
 function holiday(){
  for(let x=55;x<177;x+=6){
   const y=84+Math.round(5*Math.sin((x-55)*Math.PI/120))
   o('#1c3b37',x,y,5,3);b('#4f7760',x-1,y-2,4)
   if((x-55)%24===0){b('#9b3832',x-2,y,4,4);b('#df8c51',x-1,y,2)}
  }
  b('#74312d',106,86,16,7);b('#c14f38',112,87,4,5)
 }
 function toy(x,y){
  g.save();g.translate(x,y)
  const fur='#202539',belly='#eee4c7'
  f(fur,6,-1,15,-2,20,-6,19,-1,15,1,19,5,14,5,9,3,2,3)
  f(fur,-2,-4,3,-11,5,-9,6,-4)
  o(fur,-1,0,12,7);o(belly,-4,3,8,3);o('#fff7e0',-4,-2,3,2)
  b('#0e1628',-10,-1,2,2);b('#ddd4ae',-10,-1)
  f('#393e53',-2,2,3,3,6,8,2,8)
  g.restore()
 }
 function bunk(posture,outfit,orca){
  const resting=posture==='lying'||posture==='sleeping'
  f('#271c2a64',5,232,50,183,219,183,203,237,19,237)
  // Back rail and headboard run along the same vanishing lines as the mattress.
  f(ink,11,157,54,103,216,103,216,183,197,229,11,229)
  f(dark,14,159,55,106,213,106,213,180,196,226,14,226)
  p(edge,15,158,56,107,212,107)
  f('#b9a78b',18,177,55,119,211,119,194,177,194,196,18,196)
  f(linen,18,177,56,119,210,119,193,177)
  p('#f8ecd1',19,176,57,120,209,120)
  f('#bead92',27,169,54,129,67,124,101,124,101,136,82,167,68,172,39,173)
  f('#f5ebcf',28,165,55,126,66,123,100,124,99,134,78,164,65,169,37,169)
  p('#dbcca7',33,162,41,166,61,166,69,164)
  if(resting){
   const lying=actor('hero','front',0,posture==='sleeping','Tired','still',{...outfit,cap:'none',gear:'none'})
   g.save();g.translate(26,181);g.rotate(-Math.PI/2);g.drawImage(lying,0,0);g.restore()
  }
  const left=resting?79:86,top=resting?99:114
  f('#3e566f',left,177,top,120,209,120,193,177)
  f('#33485d',left,177,193,177,193,193,left,193)
  p('#9ba5a4',left+5,175,top+3,124,204,124,189,175,left+5,175)
  p('#5b7386',top+20,125,left+23,171);p('#5b7386',179,125,164,172)
  b('#718092',left+4,187,186-left)
  // The burgundy throw is folded across the foot.
  f('#72323a',163,177,183,120,210,120,193,177,193,194,163,194)
  p('#b36d58',187,121,167,177,167,192);b('#572733',164,177,30,3)
  b(ink,10,194,190,31);b(oak,13,197,184,22);b(edge,13,197,184,3)
  b(dark,14,214,182,8)
  for(let x of [10,191]){b(ink,x,191,9,42);b(oak,x+2,194,5,33);b(edge,x+2,194,5,2)}
  if(orca==='bed')toy(152,140)
  if(resting&&(orca==='hug'||orca==='hold')){
   toy(86,159)
   l('#15182a',75,163,90,159,7);l(outfit?.coat==='shirt'?'#ede5d0':'#272a37',75,164,90,160,5)
   b('#e2af56',84,161,2,6);b('#ffe0b9',90,159,6,5)
  }
 }
 room()
 const base=paper(584,350)
 base.g.drawImage(c,0,0)
 const warm=g.createRadialGradient(347,109,3,347,109,111)
 warm.addColorStop(0,'rgba(255,194,98,.28)');warm.addColorStop(.48,'rgba(255,171,63,.11)');warm.addColorStop(1,'rgba(255,160,65,0)')
 return ({s,t,posture,activity,lamp,outfit,person,playing,focus,target})=>{
  const night=api.darkness?.()??dim(s.time)
  g.drawImage(base.c,0,0)
  scuttle(t,night);picture();gramophoneArt(playing,t);lampArt(lamp);bunk(posture,outfit,s.orca)
  const d=new Date(Date.UTC(1914,5,s.day))
  if(d.getUTCMonth()===11&&[24,25].includes(d.getUTCDate()))holiday()
  if(posture!=='lying'&&posture!=='sleeping'){
   const item=activity==='coffee'?'cup':activity==='paper'?'book':''
   const phase=activity?Math.sin(Math.PI*Math.min(1,person.elapsed/2600)):0,seated=posture.startsWith('sitting')
   const held=item||(s.orca==='hold'?'orca':'')
   const wakingPose=posture==='sitting on bunk'&&waking(s)?.pose
   const pose=wakingPose&&wakingPose!=='still'?wakingPose:seated?'sit:'+held+':'+Math.round(phase*3)/3:held?'go:'+held+':'+Math.round(phase*3)/3:person.frame?'still':api.idle(t,expression(s)?.name||'Calm')
   const figure=actor('hero',seated?'front':person.dir,person.frame,t%4500<180,expression(s)?.name||'Calm',pose,{...outfit,gear:'none'},expression(s)?.v?.[7]||0,expression(s)?.v)
   const x=Math.round(person.x),y=Math.round(person.y)
   if(wakingPose&&wakingPose!=='still'){
    const legs=actor('hero','front',0,false,'Calm','sit::0',{...outfit,gear:'none'})
    const ctx=figure.getContext('2d')
    ctx.clearRect(0,74,68,18);ctx.drawImage(legs,0,74,68,18,0,74,68,18)
   }
   if(posture==='sitting')g.drawImage(figure,263,139,68,92)
   else if(posture==='sitting on bunk')g.drawImage(figure,53,117,68,92)
   else{
    o('#2b1d2650',x+(x-351)*.06,y+1,27,7);o('#2019246a',x,y-1,21,4)
    if(target)p('#f6d792',target.x-6,target.y,target.x,target.y-3,target.x+6,target.y,target.x,target.y+3,target.x-6,target.y)
    g.save();g.translate(x,y);if(person.mirror)g.scale(-1,1);g.drawImage(figure,-34,-90);g.restore()
   }


  }
  // A single cool night tint and a small amber pool. Never soften the sprite edges.
  if(night>.01||!lamp)b('rgba(10,19,47,'+(lamp?night*.27:.08+night*.48)+')',0,0,584,350)
  if(lamp){
   g.fillStyle=warm;g.fillRect(234,0,226,223)
   b('#ffefb4',334,104,28,2)
  }
  if(posture==='sleeping'){const y=117-Math.floor(t/400)%6;p('#f0d994',52,y,58,y,52,y+5,58,y+5);p('#a0b2b9',61,y-6,66,y-6,61,y-2,66,y-2)}
  if(focus){const x=focus.mark[0],y=focus.mark[1];f('#2d272a',x-6,y,x+6,y,x,y+7);f('#f0d5a0',x-4,y+1,x+4,y+1,x,y+5)}
  pixel.drawImage(c,0,0)
 }
}
const furniture=[
 {id:'bunk',name:'Bunk',x:90,y:247,mark:[116,95],box:[11,103,216,232]},
 {id:'desk',name:'Writing desk',x:297,y:253,mark:[283,105],box:[217,114,458,240]},
 {id:'player',name:'Gramophone',x:409,y:234,mark:[394,37],box:[370,47,449,147]},
 {id:'wardrobe',name:'Uniform wardrobe',x:521,y:232,mark:[516,36],box:[460,47,573,220]},
 {id:'window',name:'Porthole',x:245,y:237,mark:[294,19],box:[255,28,334,103]},
 {id:'shelf',name:'Books & stamps',x:140,y:247,mark:[89,42],box:[48,53,181,95]},
 {id:'lamp',name:'Lamp',x:352,y:236,mark:[348,76],box:[331,85,365,134]},
 {id:'poster',name:'Framed print',x:195,y:247,mark:[217,33],box:[188,43,245,106]}
]
const limit=(v,min,max)=>Math.min(max,Math.max(min,v))
const floorAt=x=>x<229?242:x>252&&x<340?248:225
export function cabin(api) {
 const {show,btn,add,state,adjust,record,save,outfit,wardrobe,book,close,clock,calendar,photos} = api
 const room=document.createElement('section')
 room.id='quarters';room.hidden=true
 room.innerHTML=`<div class="topTea"><strong>Konstantin’s cabin</strong><span></span><button class="watch" title="Set the time"></button><button class="exitCafe">Back on deck</button></div>
 <div class="cafeScene"><canvas width="584" height="350" aria-label="Walk around the cabin. Left to right, the bunk, shelf and framed print, writing desk and porthole, gramophone and wardrobe."></canvas></div>
 <div class="controls"><div class="tip" role="status"></div><div class="tray"></div></div>`
 if(api.appearance){
  const preferences=document.createElement('button');preferences.className='appearanceButton';preferences.textContent='UI';preferences.title='Interface & language';preferences.onclick=api.appearance
  room.querySelector('.exitCafe').before(preferences)
 }
 document.body.append(room)
 const find=sel=>room.querySelector(sel),canvas=find('canvas'),paint=makeRoom(canvas,api),music=gramophone(api)
 const person={x:300,y:306,dir:'front',mirror:false,frame:0,elapsed:0}
 let posture='standing',activity='',target=null,since=0,last=0,steps=0,notice='',until=0
 function info(text){notice=text;until=performance.now()+3300}
 function stand(){
  posture='standing';activity='';notice='';person.frame=0
 }
 function nearest(){
  if(posture!=='standing')return furniture[posture==='sitting'?1:0]
  let best=null,dist=58
  for(const item of furniture){
   const d=Math.hypot(person.x-item.x,person.y-item.y)
   if(d<dist){best=item;dist=d}
  }
  return best
 }
 function approach(item){
  if(posture==='sleeping')return
  if(posture!=='standing'&&nearest()===item)return interact(item)
  stand()
  target={x:item.x,y:item.y,item}
 }
 const shortcuts=new Map()
 for(const item of furniture){
  const button=btn(item.name,()=>approach(item),'',false,find('.tray'))
  shortcuts.set(item,button)
 }
 btn('Harbour moments',api.moment,'',false,find('.tray'))
 const rise=btn('Stand up',stand,'',false,find('.tray'))
 const paintFocus=traceObjects(canvas,furniture)
 function paintRoom(t){
  const focus=target?.item||nearest()
  if(posture==='sleeping'&&t-since>=2500)posture='sitting on bunk'
  person.elapsed=t-since
  if(activity&&person.elapsed>2600)activity=''
  paint({s:state(),t,posture,activity,lamp:state().cabinLamp!==false,outfit:outfit(),person,playing:music.playing,focus,target})
  if(posture!=='sleeping')paintFocus(target?.item)
  find('.watch').textContent=clock()
  find('.topTea span').textContent=music.playing?'♫  '+music.title:(api.shipName?.()||'Cabin')+'  ·  '+calendar(state(),true)
  for(const [item,b] of shortcuts)b.classList.toggle('gold',item===focus)
  rise.hidden=posture==='standing'||posture==='sleeping'
  const prompt=target?.item?'Walking to '+target.item.name:posture==='sleeping'?'Asleep…':notice&&t<until?notice:
   posture==='sitting'?(state().done?.includes('cg:desk')?'E · Desk':'E · Read the letter or use the desk'):posture!=='standing'?'E · Bunk   /   Walk to stand up':
   focus?'E · '+focus.name+'   /   Tap an object or walk with WASD':'Walk with WASD or tap the floor. Tap an object to use it.'
  if(find('.tip').textContent!==localize(prompt))find('.tip').textContent=prompt
  last=t
 }
 function move(post,gesture='',msg=''){
  if(post.startsWith('sitting'))grant(state(),'sit')
  close();posture=post;activity=gesture;since=performance.now();target=null
  info(msg);paintRoom(since)
 }
 function asleep(morning){
  grant(state(),'rest')
  const toMorning=toSix(state())
  adjust(morning?0:6,morning?100:32,0,morning?toMorning:30)
  if(morning){state().time=360;wake(state(),toMorning,2500);save()}else nap(state(),2500)
  move('sleeping','',morning?L('清晨。舷窗已经亮了。','Daylight at the porthole.'):'He opens his eyes slowly. '+clock())
 }
 function interact(item=nearest(),resume=false){
  if(posture==='sleeping')return
  target=null;person.frame=0
  if(!item){info('Move closer or choose an object below.');return}
  const {id,name}=item;if(!resume)api.thought?.(id)
  if(id==='player'){music.open();return}
  if(id==='poster'){api.decorate?.();return}
  if(id==='wardrobe'){wardrobe(close);return}
  if(id==='lamp'){
   state().cabinLamp=state().cabinLamp===false;if(!state().cabinLamp)grant(state(),'dim');save()
   info(state().cabinLamp?'The lamp is lit.':'He turns out the lamp.');return
  }
  show(name,'anchor','<p class="cabinStatus"></p>')
  const text=document.querySelector('.cabinStatus')
  const options=add('<div class="grid cabinActions"></div>')
  const option=(label,fn,hint='')=>btn(label,fn,hint,false,options)
  if(id==='bunk'){
   api.reading?.(options,null,()=>move('sitting on bunk','paper',''))
   if(state().orca)option('Plush orca',api.toy)
   text.textContent=posture==='lying'?'The blanket is warm.':'A faded burgundy blanket is folded back from the pillow.'
   if(posture!=='sitting on bunk')option(posture==='lying'?'Sit up':'Sit on the bunk',()=>move('sitting on bunk'))
   if(posture!=='lying')option('Lie down',()=>{grant(state(),'rest');move('lying')})
   if(!daytime(state()))option('Take a nap',()=>asleep(false),'30 min')
   if(daytime(state()))option(L('上床睡觉','Go to bed'),()=>{
    const ok=askRest(state(),(de,zh,en)=>{text.textContent='„'+de+'“ '+L(zh,en)})
    save()
    if(ok){const msg=text.textContent;asleep(false);info(msg)}
   },'30 min')
   else option('Sleep until morning',()=>asleep(true),'06:00')
  }else if(id==='desk'){
   text.textContent='The letter lies under his pencil, beside a cup of coffee.'
   api.mail?.();option('Diary',api.writeDiary)
   api.story?.('desk',()=>interact(item))
   if(posture!=='sitting')option('Sit at the desk',()=>move('sitting'))
   if(!state().done?.includes('cg:desk'))option('Read the unfinished letter',()=>{
    posture='sitting';activity='';paintRoom(performance.now())
    api.progress('letter');api.scene('desk',()=>interact(item))
   },'By Lamplight')
   option('Square the papers',()=>{
    record('cabinPaper','Squared the loose papers on the cabin desk.');adjust(2,0,0,2)
    move('sitting','paper','He taps the corners twice against the desk.')
   })
   option('Drink coffee with milk',()=>{adjust(3,12,0,6);move('sitting','coffee','The cup has gone lukewarm. He takes another sip.')})
   option('Open the sketchbook',()=>book(close))
   option('Look through the stamps',()=>interact(furniture.find(i=>i.id==='shelf')))
  }else if(id==='shelf'){
   speak(text,'He puts the loose Bremen stamp back under its paper corner.')
   option('Look at the photograph album',()=>photos())
   option('Open the sketchbook',()=>book(close))
   option('Read a few pages',()=>{
    adjust(3,4,0,15);person.x=91;person.y=251;move('sitting on bunk','paper','He keeps his place with a postcard from Bremen.')
   },'15 min')
  }else{
   speak(text,'Water moves in the brass circle of the porthole.')
   option('Watch the water',()=>{adjust(3,7,0,10);close();info('Ten minutes pass at the porthole.')},'10 min')
  }
  if(posture!=='standing')option('Stand up',()=>move('standing'))
  btn('Back to the cabin',close)
 }
 function display(on){
  room.hidden=!on
  for(const id of ['marks','hud','world','vignette'])document.getElementById(id).inert=on
  document.body.classList.toggle('visiting',on)
 }
 function exit(){music.leave();display(false);stand();target=null;close()}
 find('.watch').onclick=()=>{target=null;api.time()}
 find('.exitCafe').onclick=exit
 canvas.onclick=e=>{
  if(posture==='sleeping')return
  const rect=canvas.getBoundingClientRect()
  const x=(e.clientX-rect.left)*584/rect.width,y=(e.clientY-rect.top)*350/rect.height
  const item=furniture.slice().reverse().find(({box:[l,t,r,b]})=>x>=l&&x<=r&&y>=t&&y<=b)
  if(item)return approach(item)
  stand()
  target={x:limit(x,33,550),y:limit(y,floorAt(limit(x,33,550)),337)}
 }
 function key(k){
  if(['v','escape'].includes(k))return exit()
  if(k==='e'||k===' ')return interact()
  target=null;person.frame=0
  if(k==='h')api.planner.open()
  if(k==='t')api.time()
  if(k==='g')api.gallery()
  if(k==='u')api.moment()
  if(k==='n')book(close)
 }
 function tick(t,dt,keys){
  if(posture!=='sleeping'){
   let dx=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0)
   let dy=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)
   const travel=dt*(keys.shift?203:132)
   if(dx||dy){
    target=null;stand()
   }else if(target){
    dx=target.x-person.x;dy=target.y-person.y
    // Cross the front of the stool and bunk before stepping back up to a cabinet.
    if(Math.abs(dx)>2&&Math.min(person.x,target.x)<340&&Math.max(person.x,target.x)>252){
     dy=Math.max(person.y+dy,251)-person.y
    }
   }
   const dist=Math.hypot(dx,dy)
   if(dist>0){
    person.dir=Math.abs(dx)>Math.abs(dy)?'side':dy>0?'front':'back'
    person.mirror=person.dir==='side'&&dx>0
    const amount=target?Math.min(1,travel/dist):travel/dist
    person.x=limit(person.x+dx*amount,33,550)
    person.y=limit(person.y+dy*amount,floorAt(person.x),337)
    steps+=amount*dist;person.frame=1+Math.floor(steps/7)%8
   }else person.frame=0
   if(target&&Math.hypot(person.x-target.x,person.y-target.y)<1){
    const {item}=target;target=null;person.frame=0
    if(item){person.dir='back';person.mirror=false;paintRoom(t);interact(item);return}
   }
  }
  if(t-last>(person.frame?36:90))paintRoom(t)
 }
 return {desk:()=>interact(furniture.find(i=>i.id==='desk'),true),get active(){return !room.hidden},get resting(){return !room.hidden&&(posture==='sleeping'||posture==='lying'||target?.item?.id==='bunk')},key,tick,exit,plan(id){approach(furniture.find(i=>i.id===(id==='bunk'?'bunk':id==='letter'?'desk':'player')))},
  open(){
   close();display(true);stand();target=null
   Object.assign(person,{x:300,y:318,dir:'front',mirror:false})
   record('cabin','Went below to the cabin.');const post=api.arrival?.();if(post)info(post);save();paintRoom(performance.now())
  }}
}
