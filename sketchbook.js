// The printed studies are rebuilt from the old story flags. Personal marks stay separate.
const W=380,H=206
const studies={
 drawBridge:['Kaiser Wilhelm Bridge','From the deck. The two towers, just before the span turns.'],
 drawCrane:['Shipyard crane','The hook hangs clear of the quay.'],
 drawCoffee:['By the window','Café Möwe. He moved the milk jug out of the way.'],
 drawOfficer:['The First Wireless Officer','He said he could sit still for five minutes. He lasted three.']
}
function study(g,key){
 const ink='#59473b',blue='#4e6871',faint='#a48968'
 let seed=712,rand=()=>((seed=seed*16807%2147483647)/2147483647-.5)
 function line(c,...pts){
  for(let j=0;j<2;j++){
   g.beginPath();g.strokeStyle=c;g.lineWidth=j?.64:1.25;g.globalAlpha=j?.36:.9
   for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i]+rand()*1.65,pts[i+1]+rand()*1.65)
   g.stroke()
  }
  g.globalAlpha=1
 }
 function oval(c,x,y,w,h){g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.lineWidth=1.2;g.strokeStyle=c;g.stroke()}
 function wash(c,...a){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.fillStyle=c;g.fill()}
 const L=(...a)=>line(ink,...a),B=(...a)=>line(blue,...a),F=(...a)=>line(faint,...a)
 if(key=='drawBridge'||key=='drawCrane'){
  B(18,148,363,147)
  for(let j=0;j<110;j++){let x=30+318*(rand()+.5),y=150+(rand()+.5)*39;line(j%3?faint:blue,x,y,x+7+rand()*14,y)}
  for(let x of [24,61,283,325]){F(x,145,x,137,x+6,133,x+15,137,x+15,146);F(x+8,134,x+8,126)}
  for(let x of [58,76,291])B(x,46,x+4,49,x+9,45)
 }
 if(key=='drawBridge'){
  for(let x of [109,247]){
   wash('#9a755338',x-12,164,x-9,53,x+6,53,x+11,164)
   L(x-12,165,x-9,51,x-12,48,x,34,x+13,48,x+9,52,x+12,165,x-12,165)
   L(x-10,52,x+9,52,x+2,49,x,36,x-2,49,x-10,52);L(x,34,x,25)
   for(let y=58;y<112;y+=10)F(x-8,y,x+8,y-2)
   for(let dx of [-7,2]){L(x+dx,74,x+dx,62,x+dx+4,61,x+dx+4,74,x+dx,74)}
   L(x-14,161,x+15,161,x+17,168,x-16,168,x-14,161)
   for(let dir of [-1,1]){
    B(x+dir*8,62,x+dir*27,77,x+dir*66,105);B(x+dir*9,67,x+dir*54,105)
    for(let k=18;k<63;k+=7)F(x+dir*k,59+k*.68,x+dir*k,107)
   }
  }
  wash('#4f728233',18,107,357,107,357,121,18,121)
  B(15,105,361,105,359,120,16,120);L(19,109,357,109)
  for(let x=20;x<352;x+=12)B(x,118,x+6,110,x+12,119)
  for(let x=27;x<356;x+=8)F(x,106,x,100)
  F(21,100,358,100)
 }else if(key=='drawCrane'){
  wash('#96664333',51,135,225,135,224,184,51,184)
  L(32,138,222,138,222,178,47,178);L(34,143,218,143)
  for(let x=49;x<218;x+=11)F(x,147,x-11,176)
  B(64,138,78,102,95,92,125,92,151,138,132,138,116,110,89,110,82,138,64,138)
  L(74,92,74,65,122,65,134,74,134,92,73,92);B(86,63,97,39,118,39,132,65)
  for(let x=78;x<120;x+=11)L(x,76,x,69,x+7,69,x+7,76,x,76)
  B(118,64,274,22,283,28,133,85,118,64);L(102,40,272,22,125,75)
  for(let j=0;j<13;j++){let x=123+j*11;F(x,64-j*3,x+11,62-j*3,x+6,80-j*4,x,64-j*3)}
  B(274,29,274,105,279,105,279,30);L(273,105,279,105,277,110,277,116,269,119,264,115,266,111)
  for(let x of [37,160,183]){L(x,137,x,116,x+21,116,x+21,137,x,137);F(x,117,x+19,135)}
 }else if(key=='drawCoffee'){
  for(let x of [50,166,307]){F(x,17,x,82);F(x+5,18,x+5,81)}
  F(17,78,361,78);F(20,83,359,83)
  for(let j=0;j<19;j++){let x=48+j*15;B(x,73+rand()*7,x+9,72+rand()*7)}
  B(187,56,202,67,264,67,279,55,187,56);B(212,56,214,44,240,44,247,56);B(221,44,221,30,230,30,230,44)
  for(let [x,y,s] of [[111,122,1],[260,104,.79]]){
   g.save();g.translate(x,y);g.scale(s,s)
   oval(blue,0,34,67,13);oval(faint,0,33,54,8)
   L(37,2,49,0,56,6,51,18,31,26);L(38,7,47,5,50,9,47,15,34,20)
   g.fillStyle='#f6e5c6';g.beginPath();g.moveTo(-40,0);g.lineTo(40,0);g.lineTo(26,28);g.lineTo(16,35);g.lineTo(-17,35);g.lineTo(-31,26);g.fill()
   L(-40,0,-34,19,-25,32,-13,35,14,35,25,32,34,18,40,0)
   oval(ink,0,0,40,9);oval(blue,0,1,36,6)
   g.fillStyle=s==1?'#af7946':'#73442e';g.fill()
   B(-36,11,-27,16,0,19,24,16,36,11)
   for(let x=-29;x<-12;x+=3)F(x,14,x+9,30)
   for(let x of [-10,8])F(x,-12,x+4,-21,x-2,-29,x+1,-39)
   g.restore()
  }
  oval(blue,254,168,54,12);L(218,165,219,143,266,138,289,143,287,165,218,165)
  for(let j=144;j<163;j+=5)F(220,j,286,j+1)
  oval('#a55239',255,137,6,5);L(255,132,261,125)
 }else if(key=='drawOfficer'){
  // Three-quarter study, looking down at the paper.
  wash('#48587228',83,188,113,141,160,122,223,123,258,137,303,188)
  L(85,188,108,148,155,125,158,110);L(218,108,227,125,266,143,300,188)
  L(143,65,141,89,150,111,165,125,185,124,214,108,220,95)
  for(let j=0;j<14;j++)F(202+j*2,65,209+j,91)
  L(210,89,220,82,226,87,223,99,216,102,213,99);F(216,91,221,87,218,95)
  L(145,80,153,78,162,82);L(175,80,188,76,200,79)
  B(146,87,156,88,161,86);B(175,87,184,88,196,84)
  L(166,86,161,98,168,100);L(161,111,177,111,184,108)
  L(141,61,124,40,138,33,183,21,227,23,252,32,229,57,222,69,181,65,124,73,116,68,141,61)
  B(135,49,176,42,232,48,226,65,183,61,139,64);L(115,68,193,59,220,62)
  for(let j=0;j<8;j++)F(144,51+j,226,49+j)
  oval(ink,170,50,6,6);oval(ink,170,50,12,11);L(162,40,160,31,169,35,178,29,177,40,162,40)
  B(154,119,179,143,221,113,207,145,174,187,138,143,154,119)
  L(158,131,188,137,201,130,200,144,182,142,165,146,158,131)
  for(let i=0;i<14;i++)F(221+i*3,135+i,196+i*3,175+i)
  B(105,184,129,161,183,173,199,163,245,169,247,191)
  for(let k=0;k<4;k++)F(128,168+4*k,174,179+4*k)
 }
}
export function sketchbook(api){
 const {show,btn,add,state,has,save,toast,close,record,adjust}=api
 let active='',undo=[],tool='Pencil'
 function studyPage(key){
  if(!has(key)){
   record(key,'Sketched '+studies[key][0]+'.')
   adjust(6,-2,0,12)
  }
  open(key)
 }
 function open(key){
  const S=state();S.ink??={};S.leaves??=1
  const pages=Object.keys(studies).filter(has).concat(Array.from({length:S.leaves},(_,i)=>'p'+i))
  if(!pages.includes(key))key=pages.includes(active)?active:pages[0]
  if(active!=key)undo=[]
  active=key
  let index=pages.indexOf(key),[title,note]=studies[key]||['Free sketch '+(Number(key.slice(1))+1),'Your own page. Draw with a mouse, a finger or a stylus.']
  show('Sketchbook','book','<section class="leaf"><div class="leafhead"><b></b><small></small></div><div class="paper"><canvas id="ground"></canvas><canvas id="marksInk" aria-label="Sketch page"></canvas></div><p></p></section>',true)
  document.querySelector('#modal').classList.add('drawing')
  const leaf=document.querySelector('.leaf'),pan=leaf.querySelector('#marksInk'),base=leaf.querySelector('#ground')
  leaf.querySelector('b').textContent=title;leaf.querySelector('small').textContent=(index+1)+' / '+pages.length;leaf.querySelector('p').textContent=note
  for(let a of [pan,base]){a.width=W;a.height=H}
  const g=pan.getContext('2d'),paper=base.getContext('2d')
  paper.fillStyle='#f7e8c9';paper.fillRect(0,0,W,H)
  for(let i=0;i<3200;i++){paper.fillStyle=i%2?'#c9976320':'#ffffff4a';paper.fillRect(i*113%W,i*i*3%211,1,1)}
  if(studies[key])study(paper,key)
  let down=null,im=new Image(),loading=!!S.ink[key]
  if(loading){im.onload=()=>{g.drawImage(im,0,0);loading=false};im.onerror=()=>{loading=false};im.src=S.ink[key]}
  function persist(){
   S.ink[key]=pan.toDataURL('image/png');save()
   label.textContent=api.savable()?'Saved locally':'Session only · Storage full'
   back.disabled=!undo.length
  }
  function coord(e){let r=pan.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
  function stroke(e){
   let pos=coord(e)
   g.globalCompositeOperation=tool=='Eraser'?'destination-out':'source-over'
   g.strokeStyle=tool=='Blue ink'?'#285673':'#49403a';g.lineJoin=g.lineCap='round'
   g.lineWidth=tool=='Eraser'?12:tool=='Blue ink'?1.8:1.3
   g.beginPath();g.moveTo(...down);g.lineTo(...pos);g.stroke();down=pos
  }
  pan.onpointerdown=e=>{
   if(loading||down||e.button!==0)return
   undo.push(g.getImageData(0,0,W,H));if(undo.length>20)undo.shift()
   pan.setPointerCapture(e.pointerId);down=coord(e);down[0]+=.05;stroke(e);label.textContent='Drawing…'
  }
  pan.onpointermove=e=>{if(down&&pan.hasPointerCapture(e.pointerId))stroke(e)}
  pan.onlostpointercapture=pan.onpointercancel=()=>{if(down){down=null;persist()}}
  const row=add('<div class="pencils"></div>')
  for(let t of ['Pencil','Blue ink','Eraser']){
   let button=btn(t,()=>{tool=t;for(let el of row.querySelectorAll('button[data-pen]'))el.setAttribute('aria-pressed',el.dataset.pen==tool)},'',false,row)
   button.dataset.pen=t;button.setAttribute('aria-pressed',tool==t)
  }
  const back=btn('Undo',()=>{if(undo.length&&!loading){g.putImageData(undo.pop(),0,0);persist()}},'',!undo.length,row)
  const label=add('<small class="save-note"></small>');label.textContent=api.savable()?'Pencil marks save in this browser.':'Session only · Storage unavailable'
  const nav=add('<div class="leafnav"></div>')
  btn('‹ Prev',()=>open(pages[index-1]),'',index===0,nav)
  btn('New page',()=>{S.leaves++;save();open('p'+(S.leaves-1))},'',S.leaves>=10,nav)
  btn('Next ›',()=>open(pages[index+1]),'',index===pages.length-1,nav)
  for(const [id,name] of api.subjects())btn((has(id)?'View ':'Sketch ')+name,()=>studyPage(id),has(id)?'Open':'12 min')
  const end=add('<div class="grid"></div>')
  btn('Save image',()=>{
   if(loading)return
   let a=document.createElement('a'),copy=document.createElement('canvas')
   copy.width=W*3;copy.height=H*3
   let out=copy.getContext('2d');out.scale(3,3);out.drawImage(base,0,0);out.drawImage(pan,0,0)
   a.href=copy.toDataURL();a.download='Wilhelmshaven-'+key+'.png';a.click()
  },'',false,end)
  btn('Close book',close,'',false,end)
 }
 return {open,studyPage,reset(){active='';undo=[]}}
}
