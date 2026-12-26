import {speak} from './speech.js'
// A red, smooth-haired dachshund. Local pixel coordinates use the floor as the anchor.
const i='#301e28',ear='#682e25',base='#a54b27',rust='#c3642b',tan='#ec9347',fur='#ffcb78',white='#fff1c9'
export function dog(pen,pose='watch',step=0,blink=false){
 const {b,l,f,o,p,g}=pen
 let up=pose=='paw',sit=up||pose=='sit',down=pose=='rest',sniff=pose=='treat',run=pose=='run'
 let wag=[-6,-3,0,4,7,3,-2,-4][step%8],stride=run?Math.round(3*Math.sin(step*Math.PI/4)):0
 g.save()
 if(down)g.translate(0,4)
 const rump=sit?37:47,z=sit?29:24
 let tail=down?0:wag
 p(i,rump,z,rump+8,z-2,rump+13,z-6+tail,rump+15,z-8+tail)
 l(i,rump+2,z,rump+8,z-2,3);l(i,rump+8,z-2,rump+13,z-6+tail,2)
 p(rust,rump,z,rump+8,z-1,rump+13,z-6+tail)
 for(let a of [0,1]){
  let x=(a?rump-5:16)-stride*(a?1:-1)
  b(i,x,26,6,10);b(ear,x+1,27,4,8);b(i,x-2,34,6,3)
 }
 f(i,13,15,24,12,29,18,rump,18,rump+6,z-3,rump+7,z+4,rump+4,z+7,34,30,19,33,14,30)
 f(base,14,16,23,13,28,19,rump,19,rump+5,z-2,rump+5,z+4,rump+3,z+6,33,29,20,31,15,29)
 f(rust,18,18,26,18,32,20,rump,20,rump+4,z-2,rump-2,z+1,34,25,22,29,17,25)
 p(tan,25,19,29,21,rump-3,21);p(tan,15,21,16,27,19,29,22,29)
 for(let a of [1,0]){
  let x=(a?rump+1:22)+(a?stride:-stride),y=down?33:37
  if(!a&&up){
   f(i,24,26,18,29,9,24,6,26,7,30,18,35,24,32)
   p(tan,21,29,17,31,9,26);l(rust,19,32,8,27,2);b(fur,8,26,3,3)
  }else{
   f(i,x-4,27,x+3,26,x+3,y,x-6,y,x-6,y-3,x-3,y-4)
   f(rust,x-3,26,x+2,26,x+1,y-2,x-4,y-2,x-2,y-4)
   b(tan,x-4,y-3,6,2);b(fur,x-4,y-2,2)
  }
 }
 f(i,13,15,25,13,28,18,15,23);f('#298b84',14,16,25,14,27,17,15,22)
 o(i,16,23,3);o('#ffbe4b',16,23,2);b(white,15,22,2)
 g.save();g.translate(0,(sniff?8:down?5:up?-1:0)+(step==3?1:0))
 if(sniff){
  // Draw the lowered muzzle pixel by pixel. The paws remain on the step.
  const chew=[0,1,2,1,0,2,1,0][step%8]
  o(i,17,13,10,9);o(rust,17,13,9,8)
  f(i,10,11,3,17,3,21,8,25+chew,17,21,22,16)
  f(tan,11,12,4,18,5,21,9,23+chew,17,20,21,16)
  b(i,3,17,5,4);b('#835455',4,17,3);p(ear,7,22+chew,10,22+chew,13,20)
  o(tan,10,11,2,1)
  if(blink||chew===2)p(i,10,15,12,15,14,13)
  else{o(i,12,14,2);b(white,11,13,2)}
  f(i,16,7,23,5,30,9,32,17,30,22,24,23,19,19)
  f(ear,17,8,23,6,29,10,31,17,29,21,24,22,20,18)
  p(base,21,8,26,9,29,15,29,18);b(tan,14,6,4)
  g.restore();g.restore()
  return pen.c
 }
 o(i,17,11,10,9);o(rust,17,11,9,8)
 f(i,11,10,3,11,1,13,3,18,10,20,18,18,22,14)
 f(tan,12,10,3,12,4,17,10,18,17,17,20,13)
 b(i,2,12,5,4);b('#735457',3,12,3);p(ear,6,17,9,17,12,16)
 if(!sniff&&!down&&['paw','happy','run'].includes(pose)){b(i,8,17,6,3);b('#f2857a',9,18,4,4);b('#ffa491',9,19)}
 o(tan,12,7,2,1)
 if(blink||down)p(i,10,11,12,12,15,10)
 else{o(i,12,11,2,2);b(white,11,10,2);b('#c6773d',13,12)}
 let swing=run?5:pose=='happy'?Math.round(wag*.4):0
 f(i,19,5,25,5,30,11,29+swing,19,25+swing,22,20+swing,21,17,14)
 f(ear,20,6,24,6,28,11,27+swing,19,24+swing,21,21+swing,19,18,14)
 p(base,21,7,24,8,26,13,25+swing,18);b(tan,17,4,4)
 g.restore();g.restore()
 return pen.c
}
export function visitDog(api){
 const {state,show,btn,add,adjust,save,record,sound,has,qty,give,close,paper}=api
 let timer=0,last=0,mode='',memory=state(),cache={}
 function open(){
  memory=state();memory.pup??={love:has('fed')?2:0}
  mode=memory.pup.love?'happy':'watch';last=performance.now()
  show('The café dachshund','heart','<canvas id="pup" width="268" height="102"></canvas><p id="pupTalk"></p>')
  let bar=add('<div class="grid"></div>'),note=document.getElementById('pupTalk'),can=document.getElementById('pup'),ctx=can.getContext('2d')
  ctx.imageSmoothingEnabled=false
  speak(note,memory.pup.love?'He knows your step. His tail starts up before you say a word.':'A long, low shape slips out from under a café chair. His nose reaches you first.')
  function play(p,txt){
   mode=p;last=performance.now();speak(note,txt)
   if(p=='treat'){give('Dog biscuit',-1);treat.disabled=!qty('Dog biscuit');ask.hidden=!treat.disabled}
   if(p=='paw'||p=='run'){sound(286,.09,.04,'triangle',.08);sound(354,.07,.04,'triangle',.2)}
   if(p!='rest'){api.relationship?.('dog',p==='treat'?'treat':'greeting',p==='treat'?6:3,p==='treat'?'Offered a biscuit.':'Greeted the dachshund.');api.progress('pup');memory.pup.love++;record('fed','Made friends with the dachshund at Café Möwe.');adjust(p=='treat'?6:3,0,0,2)}
   save();draw()
  }
  btn('Scratch his ears',()=>play('happy','He closes his eyes and leans his whole weight into your palm.'),'',false,bar)
  btn('Offer your hand',()=>play('paw','He considers the glove, then places one small paw on it.'),'',false,bar)
  btn('Fetch the ball',()=>play('run','He tears after the ball and brings it straight back to your boots.'),'',false,bar)
  btn('“Sit.”',()=>play('sit','He sits very straight. His tail continues to sweep the step.'),'',false,bar)
  const treat=btn('Give a biscuit',()=>play('treat','A quick sniff. Two crunches. He checks your other hand.'),'',!qty('Dog biscuit'),bar)
  btn('Let him nap',()=>play('rest','He puts his chin on his paws. The tip of one ear moves.'),'',false,bar)
  const ask=btn('Ask the waitress for a dog biscuit',()=>{give('Dog biscuit');save();open()},'Free');ask.hidden=!!qty('Dog biscuit')
  btn('Step back',()=>{memory.pup.last=mode;close()})
  const pen=paper(268,102),{b,o,f,l}=pen
  b('#92533d',0,0,268,102)
  for(let j=0;j<4;j++)for(let x=-24+j%2*16;x<268;x+=32){
   b('#d48a56',x,12*j,31,11);b('#e7a05c',x,12*j,31,1)
  }
  for(let x of [30,150]){b('#421f29',x,0,86,47);b('#66362f',x+4,0,78,43);b('#bb6940',x+9,0,68,37);b('#844135',x+12,0,62,34)}
  b('#eab779',0,44,268,58)
  for(let j=0;j<6;j++)for(let x=-44+j%2*22;x<268;x+=44){
   b(j%2?'#bc8061':'#cb9168',x,48+j*10,43,9);b('#ebaf78',x,48+j*10,43)
  }
  b('#954031',80,49,106,14);b('#f6c372',84,55,98)
  b('#3f684f',4,24,20,24);b('#bf5735',0,39,30,24);b('#e28548',0,37,33,6)
  for(let x of [2,12,22]){o('#d34430',x,23+x%7,6);o('#ffbf4d',x,23+x%7,2)}
  const fx=paper(268,102)
  function draw(){
   let t=performance.now()-last,run=mode=='run'&&t<2450,act=mode=='run'&&!run?'happy':mode=='treat'&&t>1900?'sit':mode
   let s=Math.floor(t/(run?66:act=='happy'?87:158))%8,dist=run?Math.sin(t/2450*Math.PI):0
   let x=run?83+dist*106:76,y=run?13-Math.abs(Math.round(4*Math.sin(t/85))):10
   ctx.drawImage(pen.c,0,0)
   ctx.fillStyle='#39202d6b';ctx.beginPath();ctx.ellipse(x+61,84,56,7,0,0,6.29);ctx.fill()
   let blink=act=='happy'||t%3300<130,key=[act,s,blink].join()
   let d=cache[key]??=dog(paper(64,42),act,s,blink)
   ctx.save();ctx.translate(Math.round(x),y)
   if(run&&t<1225){ctx.translate(114,0);ctx.scale(-1,1)}
   ctx.drawImage(d,0,0,128,84);ctx.restore()
   const a=fx;fx.g.clearRect(0,0,268,102)
   if(run||mode=='run'){a.o(i,x+(run&&t<1225?102:5),76,7);a.o('#c83832',x+(run&&t<1225?102:5),75,6);a.b(white,x+(run&&t<1225?100:3),71,4,2)}
   if(mode=='paw'||mode=='happy'){
    let pet=mode=='happy'
    a.g.save();a.g.translate(pet?108+Math.round(4*Math.sin(t/147)):90,pet?18:70)
    a.f(i,-110,-31,-28,-21,-8,-10,-11,3,-110,6)
    a.f('#293954',-110,-29,-30,-20,-11,-9,-14,1,-110,4)
    a.l('#ffc960',-30,-18,-35,1,3);a.l(white,-19,-12,-24,1,4)
    a.f(i,-18,-11,-7,-13,6,-8,16,-5,17,0,3,5,-14,4,-21,1)
    a.f(white,-16,-10,-7,-11,5,-7,14,-4,15,-1,3,3,-14,2,-19,0)
    a.l('#bfb7ae',4,-3,12,-2);a.g.restore()
   }
   if(mode==='treat'&&t<1820){
    const width=t<620?19:t<1190?10:3
    a.b(ear,92-width,75,width,6);a.b('#efba66',92-width,75,width,4)
    for(let n=0;n<6&&t>=620;n++)a.b(n%2?ear:'#d48a44',70+n*5,80+n%3*2,2,2)
   }
   if(['happy','paw'].includes(act)){
    let j=17-Math.floor(t/160)%8;a.o(i,150,j,4);a.o(i,157,j,4);a.f(i,146,j,161,j,154,j+10);a.o('#fb6554',150,j,3);a.o('#fb6554',157,j,3);a.f('#fb6554',147,j,160,j,154,j+8)
   }
   if(act=='rest'){a.g.fillStyle='#fff5cc';a.g.font='bold 14px monospace';a.g.fillText('z Z',62,38-s)}
   ctx.drawImage(fx.c,0,0)
  }
  draw();timer=setInterval(draw,75)
 }
 return {open,dispose:()=>{clearInterval(timer)}}
}
