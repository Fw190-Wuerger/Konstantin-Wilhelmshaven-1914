import {napeBow} from './finery.js'
// Small gestures are built from discrete poses so the pixels stay crisp.
export function shyBeat(ms){
 const t=ms%7300
 if(t<320)return 'avert'
 if(t<530)return 'dip'
 if(t<740)return 'reach'
 if(t<1100)return 'tie'
 if(t<1390)return 'tuck'
 if(t<1640)return 'tie'
 if(t<1880)return 'reach'
 if(t<2180)return 'settle'
 if(t<2550)return 'glance'
 return 'still'
}
const edge='#564044',dark='#82634f',ash='#b4966b',wheat='#ddc48e',
 blond='#f5dfa8',silk='#fff0c6',ivory='#fffae9',lip='#995f52',
 ink='#211f31',navy='#282b38'
export const nodDepth=pose=>pose==='nod2'?2:pose==='nod1'||pose==='dip'?1:0
export function nodHead(target,layer,pose,base){
 const depth=nodDepth(pose),w=layer.width
 if(!depth){target.drawImage(layer,0,0);return}
 // Vertical, nearest-neighbour foreshortening with the nape fixed.
 // No horizontal displacement, rotation or resampling of the torso.
 for(let y=depth;y<base;y++){
  const sy=Math.min(base-1,Math.round((y-depth)*(base-1)/(base-depth-1)))
  target.drawImage(layer,0,sy,w,1,0,y,w,1)
 }
 if(layer.height>base)target.drawImage(layer,0,base,w,layer.height-base,0,base,w,layer.height-base)
}
export const gazeTurn=pose=>['away','falter','shyAway','avert','muffle','bashful'].includes(pose)?-1:
 ['returnLook','shyGlance','peek','glance','think'].includes(pose)?1:0
export function blondHead({b,l,f,p,o},mode,values,pose,bare=false,ribbon){
 let [open,look,vert,brow,smile,blush,tears,mouth=0]=values
 const shy=mode=='Shy',tuck=pose=='tuck',closed=open===0
 if(pose==='shyAway'){look=-2;vert=0;open=Math.min(open,4)}
 if(['shyGather','shyCuff','shyCuff2','shyRelease','shyLapel','shyPinch'].includes(pose)){look=-1;vert=1;open=Math.max(1,open-1);brow=Math.min(2,brow+1)}
 if(pose==='shyGlance'){look=2;vert=0;open=Math.min(6,open+1);brow--}
 if(pose==='shyPause'){look=0;vert=0;open=Math.max(2,open-1)}
 if(pose=='peek'){look=2;vert=-1;open=Math.min(6,open+2);brow--}
 if(pose==='away'||pose==='falter'){look=-2;vert=1;open=Math.min(open,3);brow=1}
 if(pose==='returnLook'){look=2;vert=0;open=5}
 if(['cover','muffle','bashful','pinch'].includes(pose)){look=-2;vert=1;blush=Math.max(3,blush);open=pose==='muffle'?1:3}
 if(pose==='nod1'||pose==='nod2'){vert=1;open=Math.max(1,open-1)}
 if(pose==='glance'){look=1;vert=0}
 const gaze=gazeTurn(pose)
 if(pose==='startle'){open=6;brow=-2;if(!mouth)smile=0;vert=0}
 if(pose==='think'){look=2;vert=-1;open=4;brow=-1}
 if(pose==='giggle'){if(!mouth)smile=3;blush=Math.max(2,blush)}
 if(shy){
  if(pose=='avert')vert=0
  if(pose=='glance'){look=1;vert=0}
  if(pose=='tie'||tuck){open=Math.max(1,open-1);vert=1}
 }
 // Ribbon and loose, turned-out ends at the nape.
 napeBow({b,f,p,l},ribbon)
 f(edge,...(bare?[13,30,14,23,17,18,21,15,26,12,34,10,31,8,36,8,41,10,48,9,56,11,63,15,68,21,69,26]:[16,26,24,18,60,18,65,25]),69,32,74,34,68,35,70,40,75,43,71,44,68,43,70,49,68,54,64,57,65,52,61,58,57,60,56,55,47,58,30,60,31,57,26,60,20,60,23,56,17,58,21,53,16,48,14,41,16,33,11,34)
 f(ash,...(bare?[15,31,15,24,19,18,26,13,36,11,34,9,41,12,48,10,56,12,63,17,67,21,68,28]:[17,28,21,22,60,20,65,28]),71,33,66,32,67,38,72,43,65,40,69,48,66,54,66,49,61,53,59,58,57,53,45,56,31,57,26,59,29,54,22,59,24,54,19,56,22,52,16,46)
 f(dark,19,42,37,49,34,57,31,55,26,59,29,54,24,57,26,53,21,51)
 f(wheat,58,26,66,32,64,34,69,41,65,40,67,48,61,55,60,58,59,51,63,44)
 p(dark,64,44,66,48,63,52,62,55);p(edge,67,48,70,51,70,54,68,56)
 p(wheat,64,25,69,29,73,29,76,27);p(edge,66,28,70,30,74,30,76,28)
 // Short, rounded chin with a short level edge.
 f(edge,24,26,60,24,64,40,62,49,58,55,52,60,49,62,42,62,35,58,29,53,24,44)
 f('#dc9a74',25,26,60,25,63,40,61,49,56,55,49,61,42,61,35,57,31,53,25,44)
 f('#f8d9ae',28,28,57,27,63,38,61,48,56,54,48,61,43,61,37,58,32,52,27,43)
 f('#ffedcc',32,32,54,31,61,36,61,46,56,53,52,57,48,60,43,60,39,58,35,53,30,44)
 f('#f4c9a2',28,33,37,27,56,29,62,36,55,33,48,35,40,34,36,31)
 for(let [x,w] of [[35+gaze,5],[57+gaze,4]]){
  if(blush>0){
   o(['','#ffd5b2','#ffbfa0','#f6a28a','#f68c80'][blush],x,46,w+(blush>2),blush>2?2:1)
   for(let i=-2;i<=2;i+=2)l(['','#eca481','#e38774','#d96f65','#c05a5c'][blush],x+i,47,x+i+1,45)
  }
 }
 b('#d9906e',49+gaze,47,1,2);b('#b27258',50+gaze,48);b('#fff8df',48+gaze,46,2)
 // The pale vertical centre remains visible in the gold iris.
 for(let [x,d,w] of [[36+gaze,-1,5],[56+gaze,1,4]]){
  const left=x-w,right=x+w,inner=x-d*w,outer=x+d*w
  let h=[0,2,3,5,6,7,8][open],y=44-h,cx=x+look+(d<0?1:0)
  // Crop a half-lidded gaze around the iris, without a white strip above it.
  const sleepy=mode==='Tired'&&open>0&&open<=2
  if(sleepy){h=3;y=40}
  p('#c19463',outer,34+brow,x,32,inner-d,33-brow)
  if(closed||['blink','dip','doze','nod2','laugh','giggle','bashful'].includes(pose)||(['rub','rub2'].includes(pose)&&d>0||pose=='press'&&d<0)||pose=='grin'&&smile>=2){
   p(dark,outer+d,41,x,pose=='grin'||pose=='laugh'?39:43,inner,41);b(ash,outer-1,42,2);continue
  }
  b(ivory,left+1,y+1,w*2-1,h)
  let ix=Math.max(left+3,Math.min(right-2,cx))
  const size=values[8]||0
  if(sleepy){
   const r=size<0?2:3
   b('#795036',ix-r,y+1,2*r,2)
   b('#bb803b',ix-r+1,y+2,2*r-2,2)
   b('#edbd63',ix-1,y+3,2)
   b('#fff2c8',ix-1,y+2)
   b('#dfad84',left+1,y+4,right-left-1)
  }else if(size)drawIris(b,ix,y,h,vert,size,left,right)
  else for(let j=1;j<=h;j++){
   let iy=y+j,u=j-vert
   if(u<1||u>7)continue
   const cut=u===1||u===7?1:0
   b('#825334',ix-3+cut,iy,6-2*cut)
   b(u<3?'#db9d43':'#efb436',ix-2+cut,iy,4-2*cut)
   if(u>1)b(u==2?'#fff3bb':'#fffde6',ix-1,iy,u===2?1:2)
   if(u===2)b(ivory,ix-2,iy)
  }
  p(dark,outer+d,y+2,outer,y+2,x+d,y,inner-2*d,y,inner,y+1)
  p('#c8a16b',outer,y,x,y-1,inner-d,y)
  b(edge,outer-1,y+2,2);b('#dbac80',outer-d,45,2)
  if(tears){
   let tx=outer-d*2
   b('#85b9d3',tx-1,44,4,2);b('#fffefe',tx-1,44,2)
   if(tears>1&&d<0||tears==4){
    let end=44+(tears-1)*3+(pose=='tear'?2:0)
    l('#9fcde3',tx,45,tx-d,end,2);b(ivory,tx-d,end,2)
   }
  }
 }
 // Keep the mouth at a single facial landmark. Curvature and opening are independent.
 drawMouth({b,f,p,o},47+gaze,53,mode,pose,smile,mouth)
 // One continuous side part with a long curved lock and softer curls on each cheek.
 f(dark,...(bare?[17,26,23,19,37,15,55,15,64,20,67,27]:[19,25,54,19,64,25]),67,35,66,42,62,41,58,36,52,34,46,34,48,37,41,35,33,29,29,34,28,43,26,41)
 f(wheat,...(bare?[16,27,18,21,23,17,30,13,37,12,35,10,41,12,48,11,55,12,62,17,66,22,67,28]:[19,25,56,20,63,25]),65,32,65,41,61,39,58,35,51,33,44,33,46,36,40,33,33,28,30,32,28,41,24,38)
 f(blond,...(bare?[28,23,31,18,38,13,42,14,48,12,55,14,60,17,64,22,65,27,61,24]:[29,25,56,22,61,25]),64,33,63,37,59,32,54,31,58,34,46,31,41,30,45,34,39,32,33,27,28,34)
 f(silk,...(bare?[35,19,40,16,48,15,55,17,59,20,54,19,56,21,47,19,42,20,44,19,39,20,42,24,53,25,50,23]:[38,26,55,24]),62,29,55,28,58,30,47,29,51,31,43,30)
 p(ash,35,28,40,31,44,32);p(ash,52,30,57,31,61,34)
 f(edge,...(bare?[15,28,19,22,30,18,33,23]:[16,29,23,24,32,26]),29,33,27,39,31,44,26,43,28,46,34,47,31,50,26,49,29,52,33,52,29,54,24,53,20,50,17,49,14,45,14,40,17,36,13,36)
 f(wheat,...(bare?[16,29,19,22,26,16,33,16,33,22,29,27]:[17,29,29,26]),27,35,25,40,28,43,24,41,27,47,33,47,30,49,26,48,23,46,26,51,30,53,24,51,18,47,17,43,17,39,20,34,15,35)
 f(blond,...(bare?[17,28,20,21,25,17,33,14,29,18,34,17,28,22,31,22]:[18,29,28,26]),25,31,23,39,21,36,20,43,23,47,27,49,23,49,18,46,17,42,20,35,16,36)
 f(silk,...(bare?[18,28,21,22,26,19,29,19,24,23,26,23]:[18,31,26,27]),23,32,20,36,21,32)
 if(bare){
  p(ash,32,23,35,19,38,17)
  p(wheat,35,21,40,25,46,27);p(wheat,48,21,54,24,61,25)
  p(silk,31,24,29,28,27,29);p(ash,62,22,65,26,65,29)
  p(edge,17,19,13,22,12,25);p(wheat,18,20,14,23)
 }
 p(ash,25,34,24,39,26,42);p(silk,19,39,19,44,23,48);p(silk,26,46,29,48,32,47)
 p(dark,17,28,13,32,11,37,12,40,15,41,18,39);p(blond,14,32,12,37,13,39,16,39)
 p(edge,17,44,17,49,21,54,20,57,17,58,15,56)
 p(wheat,18,48,21,52,22,55,20,57)
 // Shadow under the curl follows the right cheek, clear of the eyelid.
 f(edge,60,34,64,37,66,42,65,48,60,53,56,53,59,50,56,50,55,48,58,48,61,45,62,40)
 f(ash,62,36,66,38,66,45,63,49,58,52,61,49,56,49,61,46,63,41)
 f(wheat,62,34,65,36,67,39,63,39)
 f(blond,64,41,64,46,60,50,58,51,61,48,56,48,60,47)
 p(silk,65,43,63,47,59,48);p(dark,61,36,63,40,62,44,60,46,58,47)
}
// One pixel chart per iris diameter. The gold and pale centre share
// the same anchor. Cropping to the lid preserves blinks and gaze.
const irisPixels={
 '-2':['.dd.','dggd','dgwd','.dd.'],
 '-1':['.ddd.','daggd','dgwgd','dgwgd','.dgd.'],
 '1':['..ddd..','.daaad.','dahwagd','dggwwgd','dggwwgd','dggwwgd','.dgwgd.','..ddd..'],
 '2':['..dddd..','.daaaad.','dahwwaad','dggwwwgd','dggwwwgd','dggwwwgd','dggwwwgd','.dgwwgd.','..dddd..']
}
const irisPalette={d:'#825334',a:'#db9d43',g:'#efb436',w:'#fffde6',h:'#fff3bb'}
function drawIris(b,x,y,h,vert,size,left,right){
 const rows=irisPixels[size]
 if(!rows)return
 const x0=x-Math.ceil(rows[0].length/2)
 const y0=y+1+Math.floor((Math.min(7,h)-rows.length)/2)+vert
 rows.forEach((row,j)=>{
  const py=y0+j
  if(py<=y||py>y+h)return
  for(let i=0;i<row.length;i++){
   const px=x0+i,color=irisPalette[row[i]]
   if(px>=left&&px<right&&color)b(color,px,py)
  }
 })
}
// Six authored smile profiles. Legacy -1 had the same pixels as neutral.
export const smileSteps=[-3,-2,0,1,2,3]
export const smileStep=value=>smileSteps.includes(value)?value:0
export const mouthNames=['Auto','Closed','Parted','Rounded','Open mouth','Pressed lips']
export function mouthMode(mode,pose,custom=0){
 if(custom>0)return custom
 if(pose==='startle'||pose==='yawn')return 3
 if(pose==='speak'||pose==='speakSmall')return 2
 if(pose==='speakRound')return 3
 if(pose==='laugh'||pose==='giggle')return 4
 if(pose==='shyCuff'||pose==='shyCuff2'||pose==='shyPinch'||pose==='bashful'||pose==='think')return 5
 if(pose==='tear'&&mode==='Pretend sad')return 2
 return 1
}
function drawMouth({b,p,o,f},x,y,mode,pose,smile,custom){
 const shape=mouthMode(mode,pose,custom),c='#985a50',deep='#79433d',highlight='#ffe8c8'
 const v=smileStep(smile),seam='#89705d'
 // Every mode draws just one mouth. The closed profiles retain V13's small,
 // muted seam; the one raised corner at +1 is the barely perceptible smile.
 if(shape===6){
  // Dogger Bank only. One flat colour prevents a seam at nearest-pixel zoom.
  b('#885048',x-1,y-1,2);b('#885048',x-2,y,4,2);b('#885048',x-1,y+2,2)
 }else if(shape===5){
  b(seam,x-1,y,3)
 }else if(shape===1){
  const profiles={
   '-3':[-3,2,-2,1,-1,0,1,0,2,1,3,2],
   '-2':[-2,1,-1,0,1,0,2,1],
   '0':[-2,0,2,0],
   '1':[-2,0,1,0,2,-1],
   '2':[-3,-1,-1,0,1,0,3,-1],
   '3':[-3,-2,-2,-1,-1,0,1,0,2,-1,3,-2]
  }
  p(seam,...profiles[v].map((a,i)=>a+(i%2?y:x)))
 }else if(shape===3){
  const wide=pose==='yawn'&&custom===0?3:2
  o(c,x,y+1,wide,2);b(deep,x-1,y,3,2)
 }else{
  // Parted and open have different apertures. Keep the original skin palette,
  // and vary the corners rather than layering a second expression on top.
  const w=(shape===4?4:3)+(Math.abs(v)===3?1:0),h=shape===4?3:1
  const rise=v===3?2:v===-3?-2:v===2?1:v===-2?-1:0,right=v===1?1:rise
  f(c,x-w,y-rise,x-2,y-1,x+2,y-1,x+w,y-right,x+w-1,y+h-right,x-2,y+h+1,x-w+1,y+h-rise)
  b(deep,x-2,y,5,h);b('#ce8a76',x-1,y+h,3)
  if(v>=2&&shape===4)b(highlight,x-2,y,5,1)
 }
}
export function straightenTie({b,l,p,f},pose){
 if(!['reach','tie','tuck'].includes(pose))return
 // The fingertips rise from the lapel, pinch the edge and let go.
 let x=pose=='reach'?55:pose=='tie'?48:46,y=pose=='reach'?81:pose=='tie'?72:70
 f(ink,68,95,x+2,y+10,x+12,y+6,84,95)
 f(navy,70,94,x+4,y+11,x+11,y+8,82,94)
 l('#545869',x+11,y+10,80,93,2)
 f(ivory,x+2,y+9,x+11,y+6,x+14,y+10,x+6,y+13)
 f('#884c41',x-2,y,x+3,y-3,x+8,y-2,x+12,y+6,x+5,y+11,x+1,y+10,x-3,y+4,x+2,y+2)
 f('#f2b488',x-1,y,x+3,y-2,x+7,y-1,x+11,y+6,x+5,y+10,x+2,y+9,x-2,y+4,x+3,y+2)
 f('#ffe4be',x-1,y,x+4,y-2,x+7,y,x+9,y+5,x+4,y+8,x+1,y+6,x+4,y+3,x+5,y+1)
 p('#cc8769',x+3,y+2,x+5,y+1,x+7,y+3);p('#cf8969',x+2,y+4,x+5,y+3,x+7,y+5)
 b('#ffe7cc',x-1,y+4,3,1)
}

export const movementNames={auto:'Auto',fidget:'Fidget & glance',lock:'Tuck a loose curl',muffle:'Hide behind a hand',start:'Start in surprise',ponder:'Think it over',lapel:'Pinch a lapel',giggle:'Suppress a laugh',glance:'Look back',tie:'Adjust tie',nod:'Nod',cap:'Touch cap',rub:'Rub an eye',hide:'Hide smile',dab:'Use handkerchief',collar:'Smooth collar',cuff:'Smooth cuff',yawn:'Stifle a yawn',still:'None'}
export const defaultMove={Calm:'still',Shy:'fidget',Happy:'hide',Tired:'rub',Focused:'cap',Sad:'glance','Pretend sad':'muffle'}
export const narrate={
 fidget:'He draws his shoulders in, fidgets with his cuff and steals a glance.',
 lock:'He brushes a loose curl away from his eye.',
 muffle:'He raises his hand to his lips and looks away.',
 start:'His eyes widen. His fingers stop halfway to his collar.',
 ponder:'He rests his chin on his knuckles.',
 lapel:'He runs a thumb along the edge of his lapel.',
 giggle:'He tries to swallow a laugh.',
 glance:'He turns away, then looks back.',
 tie:'He straightens his bow tie with two fingers.',nod:'He gives a small nod.',cap:'He touches the peak of his cap.',
 rub:'He rubs one eye with his knuckle.',hide:'He brings a hand to his lips to hide a smile.',
 dab:'He takes a folded handkerchief from his pocket and dabs at his cheek.',
 collar:'He smooths one point of his collar.',cuff:'He smooths his cuff with his thumb.',
 yawn:'He covers a yawn with the back of his hand.',still:'He holds the look in silence.'
}
// Short holds on the contact frames. Leave time for the next line in a conversation.
const tracks={
 fidget:['shyAway','shyAway','shyGather','shyGather','shyCuff','shyCuff','shyCuff2','shyCuff2','shyCuff','shyCuff2','shyCuff','shyRelease','shyRelease','shyPause','shyGlance','shyGlance','shyGlance','blink','shyAway','shyLapel','shyLapel','shyPinch','shyPinch','shyLapel','shyRelease','shyPause','shyPause','shyGlance','shyGlance','still','still'],
 lock:['still','falter','lift','knuckle','brush','temple','temple','brush','knuckle','lift','settle','returnLook'],
 muffle:['away','lift','cover','cover','muffle','bashful','bashful','cover','lift','settle','glance'],
 start:['still','startle','startle','lift','collar','collar','blink','lift','still','returnLook'],
 ponder:['glance','lift','chin','think','think','think','blink','think','chin','lift','still'],
 lapel:['still','reach','lapel','pinch','lapel','pinch','reach','settle'],
 giggle:['grin','lift','mouth','giggle','laugh','giggle','laugh','mouth','lift','grin'],
 glance:['away','away','blink','falter','returnLook','returnLook','glance','still'],
 nod:['still','nod1','nod2','nod2','nod1','still'],
 cap:['still','lift','high','peak','peak','tip','tip','peak','peak','high','lift'],
 rub:['still','nod1','lift','knuckle','rub','rub2','rub','rub2','rub2','rub','knuckle','lift','settle'],
 hide:['still','grin','lift','mouth','laugh','laugh','mouth','mouth','laugh','mouth','lift','grin'],
 collar:['still','lift','collar','collar2','collar','lift','settle'],
 cuff:['still','cuff','cuff2','cuff','settle'],
 yawn:['still','lift','mouth','yawn','yawn','mouth','settle'],
 dab:['still','fold','cloth','wipe','wipe','press','press','wipe','cloth','fold','peek']
}
export function gestureAt(e,elapsed){
 const manual=e.g&&e.g!='auto',kind=manual?e.g:defaultMove[e.name]
 if(!kind||kind=='still'||elapsed<0)return 'still'
 const speed={slow:.72,normal:1,quick:1.36}[e.speed]||1
 const sequence=tracks[kind]
 const intro=!manual&&e.name==='Pretend sad'?1100:0
 const duration=kind==='tie'?2600:(sequence?.length||0)*180+intro
 const rest=kind==='fidget'?630:e.name==='Calm'&&!manual?5800:1650
 const t=e.loop===false?elapsed*speed:(elapsed*speed)%(duration+rest)
 if(t>=duration)return 'still'
 if(kind==='tie')return shyBeat(t)
 if(t<intro)return t>340?'peek':'still'
 return sequence?.[Math.floor((t-intro)/180)]||'still'
}
// A shoulder can move by one pixel. The head and boots never follow it.
export const shyPosture={
 shyAway:[0,0,0],shyGather:[0,1,0],shyCuff:[0,1,0],shyCuff2:[0,1,0],
 shyRelease:[0,1,0],shyPause:[0,0,0],shyGlance:[0,0,0],shyLapel:[0,1,0],shyPinch:[0,1,0]
}
export const shyCuffPose=pose=>['shyGather','shyCuff','shyCuff2','shyRelease'].includes(pose)
export function cuffFidget({f,p,l,b},pose){
 // The far sleeve crosses the body. A thumb catches and releases the other cuff.
 const phase=pose==='shyCuff2'?2:pose==='shyGather'||pose==='shyRelease'?-3:0
 const x=42+phase,y=79+(phase<0?5:0),q=x+10
 f(ink,5,91,17,82,x-4,y-1,x+3,y+8,20,94,4,94)
 f(navy,8,91,19,83,x-4,y+1,x+1,y+7,21,94,8,94)
 l('#545869',20,84,x-5,y+2)
 f('#c6bdaf',x-7,y,x-2,y-2,x+4,y+7,x-1,y+10)
 p(ivory,x-6,y+2,x-1,y,x+3,y+6)
 f('#a45c4c',x-2,y-2,x+1,y-4,x+9,y-4,x+15,y,x+13,y+5,x+7,y+8,x+3,y+6)
 f('#f4bb91',x-1,y-1,x+2,y-3,x+8,y-3,x+14,y,x+12,y+4,x+7,y+7,x+3,y+5)
 p('#ffe2bd',x+1,y-1,x+8,y-2,x+12,y)
 f(ink,80,94,72,90,q+1,y+1,q-7,y+7,65,94)
 f(navy,77,94,71,91,q+1,y+3,q-5,y+7,66,94)
 p('#505565',q+2,y+5,68,93)
 l('#d2a05b',q+1,y+8,q+8,y+3)
 f(ivory,q-4,y+3,q+2,y+1,q+6,y+5,q,y+9)
 f('#aa6652',q-9,y+1,q-5,y-4,q-2,y-5,q+2,y-2,q+3,y+4,q-2,y+7,q-7,y+4)
 f('#ffd6ad',q-8,y+1,q-4,y-3,q-2,y-4,q+1,y-1,q+2,y+4,q-2,y+6,q-6,y+3)
 p('#c07f64',q-8,y+1,q-5,y+1,q-3,y-1);p('#fff0d1',q-4,y-2,q-2,y-3,q,y-1)
 b('#e99e7c',q-6,y+4,3)
}
export const rise={shyLapel:[58,76],shyPinch:[55,73],pinch:[57,76],lapel:[59,73],brush:[62,42],temple:[65,35],cover:[49,57],muffle:[47,54],bashful:[46,55],giggle:[46,54],chin:[48,61],think:[47,59],collar:[57,63],collar2:[53,61],cuff:[40,78],cuff2:[36,76],yawn:[48,56],lift:[56,70],high:[67,49],peak:[66,28],tip:[66,30],knuckle:[56,55],rub:[55,44],rub2:[57,43],mouth:[49,56],laugh:[47,53],fold:[53,71],cloth:[51,59],wipe:[44,52],press:[43,51]}
export function handAction({b,l,f,p},pose){
 if(!rise[pose])return
 const [x,y]=rise[pose],cap=['peak','tip','high'].includes(pose),cloth=['fold','cloth','wipe','press'].includes(pose)
 let dx=cap?1:4,wx=x+dx,wy=y+11
 let elbow=Math.min(90,wx+15),ey=Math.min(102,wy+28)
 // Forearm, cuff and fingers. The arm comes up from the near lapel.
 if(ey<86){f(ink,69,71,elbow+7,ey-4,elbow+9,ey+7,84,94,75,94);f(navy,71,73,elbow+6,ey-2,elbow+7,ey+7,82,94,76,94)}
 f(ink,wx-6,wy,wx+5,wy-4,elbow+8,ey-3,elbow,ey+8,wx+4,ey)
 f(navy,wx-4,wy+2,wx+4,wy-1,elbow+6,ey-3,elbow,ey+6,wx+5,ey-2)
 l('#474c5e',wx+3,wy+1,elbow+3,ey-4,2)
 l('#f0bb55',wx-2,wy+10,wx+10,wy+5)
 b('#eab258',wx+1,wy+4,4,2);b('#ffe69b',wx+2,wy+2,2,2)
 f(ivory,wx-6,wy-2,wx+3,wy-6,wx+5,wy-2,wx-4,wy+2)
 if(cloth){
  f('#566384',x-10,y-5,x-6,y-8,x+4,y-4,x+1,y+10,x-5,y+13,x-10,y+5)
  f(ivory,x-9,y-4,x-6,y-7,x+3,y-4,x,y+9,x-5,y+12,x-9,y+4)
  p('#9bb0c3',x-8,y-4,x-6,y-6,x+2,y-3);p('#c2cddd',x-8,y,x-4,y+12,x-1,y+6)
 }
 if(cap){
  f(edge,x-6,y-2,x-3,y-4,x+4,y-4,x+8,y,x+6,y+7,x,y+11,x-4,y+5,x-3,y)
  f('#ffdeac',x-5,y-2,x-2,y-3,x+4,y-3,x+7,y,x+5,y+7,x,y+10,x-3,y+4,x-1,y+1)
  p('#c78164',x-2,y+1,x+2,y-1,x+4,y+1);l('#bb765f',x+2,y+2,x+3,y+5)
 }else{
  f('#8c5146',x-6,y-1,x-3,y-4,x+3,y-4,x+7,y-1,x+9,y+5,x+3,y+10,x-2,y+8,x-6,y+4)
  f('#f2b285',x-5,y,x-2,y-3,x+3,y-3,x+6,y,x+8,y+5,x+3,y+9,x-2,y+7,x-5,y+4)
  f('#ffe1b7',x-5,y,x-1,y-3,x+3,y-3,x+6,y+1,x+4,y+6,x,y+6,x-4,y+4)
  if(['mouth','laugh','giggle','cover','muffle','bashful'].includes(pose)||cloth){
   for(let d=0;d<3;d++){l('#cf8768',x-6+d,y+2*d,x+1+d,y+2*d-1);l('#ffe3bd',x-6+d,y+2*d-1,x+d,y+2*d-2)}
  }else for(let i=0;i<3;i++)l('#dc9672',x-4+i*3,y+1,x-3+i*3,y+3)
 }
}
