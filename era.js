import {repairAt,uprising} from './harbour81.js'
// Temporary harbour fittings. No permanent walls or NPCs are registered.
export function era({T,scene,box,cy,rod,section,end,plane,paper,actor,wave=[]}){
 const red=0xc63431,ink=0x222c3b,ivory=0xffefca,wood=0x77472d,brass=0xd59443
 const {PI,sin,cos}=Math
 const adverts=[],festival=[],repair=[],revolt=[],band=[],sparks=[]
 function begin(list,x=0,z=0,angle=0){
  const group=section(x,z,angle);group.visible=false;list.push(group);return group
 }
 // Musician sprites have two beats, with sticks, slides and bells moving separately.
 function musician(i,beat){
  const {c,g,b,o,l,f}=paper(48,46),gold='#e6a342',glint='#ffec94',br='#7e4228',blue='#202a3d',hand='#ffc197'
  if(i===0||i===3){g.translate(48,0);g.scale(-1,1)}
  const sailor=actor(['deckhand','sailor','lookout','deckhand'][i],'front',0,false,'Happy','still',{cap:'white'})
  g.drawImage(sailor,7,0,34,46)
  b(blue,17,25,14,12);b('#384860',18,26,9,10)
  for(let x of [19,26])for(let y of [28,31,34])b(gold,x,y,2)
  for(let x of [14,29]){
   b(blue,x,26,5,11);b('#424f69',x+1,27,3,5);b('#c8412c',x,26,5,2);b(glint,x,26,5);b(gold,x,33,4)
  }
  if(i===1){
   l('#ead2a3',18,26,26,32,2)
   b(br,15,31,18,9);b('#9f3025',16,33,16,5)
   for(let x=16;x<=28;x+=4){l(glint,x,33,x+2,37);l(gold,x+2,37,x+4,33)}
   b(glint,15,32,18);b(gold,15,38,18);o('#fff5cd',23,31,8,1)
   l(br,14,30,22,25+beat*6);l(br,33,30,26,31-beat*6)
   b(hand,13,29,4,3);b(hand,31,29,4,3)
  }else{
   const high=i===2,tip=high?15+beat:23+beat,reach=high?36:39+beat
   l(br,22,24,32,25,2);b(glint,23,24,9)
   o(br,28,31,7,5);o(gold,28,31,6,4);o(blue,28,31,4,3)
   for(let n=0;n<3;n++){b(br,23+n*3,26,2,7);b(glint,23+n*3,26,1,6)}
   f(br,31,35,31,24,reach-2,tip-5,reach+1,tip+5)
   f(gold,32,33,32,24,reach,tip-4,reach,tip+4)
   l(glint,32,26,reach-1,tip-4)
   o(glint,reach,tip,high?6:4,high?4:5);o(br,reach,tip,high?5:3,high?3:4);o('#492c28',reach+1,tip,2,2)
   l(blue,14,32,19,28,4);b(hand,19,28,4,3);b(hand,31,29,3,3)
  }
  const map=new T.CanvasTexture(c);map.magFilter=map.minFilter=T.NearestFilter;map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false
  return map
 }
 const stage=begin(festival,-1.4,-2.3)
 box(wood,0,.06,0,5.12,.12,1.38)
 for(let i=-3;i<=3;i++)box(i%2?0xae7546:0xb87f53,0,.13,i*.19,5.04,.04,.185)
 for(let i=0;i<4;i++){
  const frames=[musician(i,0),musician(i,1)]
  const p=new T.Sprite(new T.SpriteMaterial({map:frames[0],alphaTest:.45,transparent:false}))
  p.center.set(.5,.024);p.scale.set(2.12,2.03,1);p.position.set((i-1.5)*1.24,.15,i===1?.18:0)
  stage.add(p);band.push({p,frames})
  box(0x714631,p.position.x,.156,p.position.z,.83,.009,.44)
 }
 end()
 function streamer(x,X,z){
  const n=Math.round((X-x)/.54),point=i=>[x+(X-x)*i/n,3.87-.62*sin(i*PI/n),z+.09*sin(i*.7)]
  for(let i=0;i<n;i++){
   const [a,b,c]=point(i+.5),col=[ink,ivory,red][i%3]
   rod(wood,...point(i),...point(i+1),.025)
   for(let j=0;j<5;j++)box(col,a,b-.05-j*.099,c+.026*j,.38-.069*j,.104,.037,.3*sin(i))
  }
 }
 begin(festival)
 for(const [x,X,z] of [[-11,3.6,-3.13],[-29,-18,6.98],[-18,-8,6.98],[-8,2,6.98],[14,22,-3.13],[22,31,-3.13]]){
  for(const a of [x,X]){cy(wood,a,3.51,z,.043,.85,6);cy(brass,a,4,z,.08,.14,8)}
  streamer(x,X,z)
 }
 end();begin(adverts)
 // Two-colour letterpress with a three-funnel silhouette.
 const {c,g,b,l,f,o}=paper(76,111),navy='#1e3547',scarlet='#ad3529',buff='#ffeabb'
 b(buff,0,0,76,111);b(navy,2,2,72,107);b(buff,4,4,68,103)
 g.textAlign='center';g.fillStyle=navy;g.font='bold 11px Georgia';g.fillText('Kaiserliche',38,16,62)
 g.fillStyle=scarlet;g.font='bold 16px Georgia';g.fillText('MARINE',38,31,62)
 b('#79b6c2',7,35,62,46);o(buff,24,55,13)
 for(let i=0;i<3;i++){b(navy,30+i*7,51,5,13);b(scarlet,30+i*7,53,5,2)}
 b(navy,21,44,2,20);b(navy,17,49,10);l(navy,11,62,21,45);l(navy,22,45,62,65)
 b(navy,17,60,35,6);f(navy,9,62,65,66,58,73,18,73);b(navy,7,73,62,8)
 for(let i=0;i<8;i++)b(buff,8+(i*13)%52,74+i%6,6)
 g.fillStyle=scarlet;g.font='bold 11px Georgia';g.fillText('Freiwillige',38,94,61);g.font='bold 8px Georgia';g.fillStyle=navy;g.fillText('WILHELMSHAVEN',38,104,63)
 for(const [a,z] of [[-5.32,2.42],[-14,1.28],[14.45,-.71],[-21.97,-3.03],[1.2,10.51]]){
  box(wood,a,.98,z,1.12,1.64,.075)
  const n=[-5.32,-14,14.45,-21.97,1.2].indexOf(a),ad=paper(76,111)
  ad.g.drawImage(c,0,0)
  if(n){
   const col=[navy,'#703442','#24504d','#36456a','#454334'][n]
   ad.b(col,4,4,68,28);ad.g.fillStyle=buff;ad.g.textAlign='center';ad.g.font='bold 13px Georgia'
   ad.g.fillText(['','ZUR SEE','FLOTTE','KIEL','MARINE'][n],38,22,64)
   ad.b(buff,6,84,64,14);ad.g.fillStyle=col;ad.g.font='bold 10px Georgia';ad.g.fillText(['','Matrosen','Nordsee','Regatta','Werft'][n],38,94,60)
   if(n%2){ad.b(col,7,35,62,46);ad.o('#dc964c',39,55,17);ad.f(buff,18,70,39,39,39,70);ad.f(buff,42,47,42,70,56,70);ad.b(navy,15,72,45,4)}
   else{ad.b(col,7,35,62,10);for(let j=0;j<5;j++)ad.b(buff,10+j*12,38,6,2)}
  }
  plane(ad.c,a,.98,z+.042,1.02,1.51);plane(ad.c,a,.98,z-.042,1.02,1.51,PI)
 }
 end()
 function flyers(list,count){
  begin(list)
  for(let i=1;i<=count;i++){
   const x=29*sin(i*12.168),z=i%4===0?7.82+sin(i*3):1+2.32*cos(i*33.678),a=i*4.762
   box(i%2?ivory:0xe1d5b7,x,.059,z,.28,.013,.39,a)
   for(let j=-2;j<=2;j++)box(j===-2?red:0x706e68,x+j*.056*sin(a),.068,z+j*.056*cos(a),j===2?.13:.211,.008,j===-2?.042:.016,a)
  }
  end(true)
 }
 flyers(festival,14);flyers(revolt,151)
 begin(revolt)
 for(let i=0;i<126;i++){
  const x=sin(i*17)*30,z=[-.5,6.8,12.2,26,31][i%5]+cos(i*9)*1.6
  box([wood,0x78736b,0x523f36,0xdbcda8,0x993735][i%5],x,.063,z,i%4?.31:1.13,.055,.13,i*.73)
  if(i%7===0)cy(0x425451,x,.12,z,.089,.31,7,1,1.42)
 }
 for(const [x,z] of [[-14.6,15.65],[-22,15.65],[5.73,18.81],[3.16,3.73],[23.56,2.65],[-6.75,15.94]]){
  for(let j=0;j<4;j++)box(j%2?0x694b39:0x937051,x+j*.43-.8,.14+j*.071,z+.42,.18,.11,1.57,j*.77,.2)
  box(0x59392b,x,.74,z-.57,2.1,.15,.09,0,-.33)
  box(0x84252a,x+.58,.39,z-.55,.54,.56,.06,0,-.22)
 }
 end()

 // Folded linen, slings, two-handled litters and a small medical chest.
 for(const [x,z,a] of [[-.68,-2.2,-.17],[-15.53,-2.74,.27],[10.45,-2.42,-.22]]){
  begin(repair,x,z,a)
  for(const k of [-1,1]){
   box(wood,0,.317,k*.41,2.82,.085,.084)
   for(const d of [-1,1]){box(ink,k*.82,.153,d*.39,.077,.34,.07);box(ink,k*1.08,.317,d*.41,.084,.101,.1)}
  }
  box(0xd8c59e,0,.308,0,2.16,.063,.78)
  box(0xe9e4d2,-.71,.42,0,.59,.17,.674)
  box(0x7d8579,.58,.4,0,.71,.119,.76)
  for(let i=0;i<3;i++)box(0x92998c,.33+.21*i,.465,0,.16,.031,.76)
  box(0xb19b79,-1.84,.29,0,.7,.58,.62)
  box(ivory,-1.84,.29,.317,.43,.42,.03)
  box(red,-1.84,.29,.34,.12,.33,.02);box(red,-1.84,.29,.34,.33,.12,.02)
  for(let i=0;i<3;i++){
   const X=-1.84+.119*(i-1),Y=i===1?.89:.69
   cy(ivory,X,Y,0,.122,.36,12,1,0,PI/2)
   cy(0x877561,X,Y,.188,.054,.012,8,1,0,PI/2)
  }
  end()
 }
 // Temporary hull fittings move with their parent vessel, including its heave.
 function onShip(list,hull,draw){
  const p=begin(list);draw(p);end();hull.add(p)
 }
 const moored=wave.length?wave:scene.children.filter(o=>o.isGroup)
 for(const [X,L,D] of [[-9.76,7.24,2.37],[23,11,2.65],[5.52,17.54,2.95]]){
  const hull=moored.find(o=>o.position.x===X)
  if(!hull)continue
  const heavy=X===5.52
  onShip(repair,hull,p=>{
   for(const d of [-1,1]){
    const x=d*(heavy?1.55:.42),z=d*(heavy?1.46:D/2+.018)
    for(let i=-7;i<=7;i++){
     const h=.36+.19*sin(i*8.3)+.33*(1-Math.abs(i)/7)
     box(i%3?0x3b4144:0x454848,x+.115*i,.58-h/2,z,.117,h,.092)
     if(i%2)box(0x22292d,x+.115*i,.64-h/2,z+d*.057,.12,h*.55,.03)
    }
    box(0x252930,x,.345,z+.081*d,.5,.24,.03)
    box(0x686155,x+.16,.3,z+.111*d,.44,.27,.038,0,.28)
    for(let j of [-1,1])box(ink,x+.17+j*.14,.302,z+.14*d,.044,.053,.034)
   }
   if(!heavy){
    cy(0x303437,.9,2.16,0,.414,1.09,12,.98)
    for(let i=0;i<7;i++)box(ink,.9+.095*(i-3),1.71+.1*sin(i*3),.38,.09,.54,.04)
   }
  })
 }
 // Riveted sheets along the quay. Bright particles follow a short ballistic arc.
 const sparkGeometry=new T.BoxGeometry(.047,.074,.047)
 const hot=[0xffeea3,0xff9322,0xfffcf3].map(color=>new T.MeshBasicMaterial({color}))
 for(const [x,z] of [[-12.15,-2.65],[1.75,-2.64],[17.02,-6.19]]){
  const g=begin(repair,x,z)
  for(const [id,x] of [['deckhand',-1.05],['engineer',1]]){
   if(x===1&&z===-2.65)continue
   const m=new T.CanvasTexture(actor(id,'side'));m.colorSpace=T.SRGBColorSpace;m.magFilter=m.minFilter=T.NearestFilter
   if(x<0){m.repeat.x=-1;m.offset.x=1}
   const sailor=new T.Sprite(new T.SpriteMaterial({map:m,alphaTest:.45}));sailor.scale.set(1.28,1.74,1);sailor.position.set(x,.91,-.08);g.add(sailor)
  }
  for(let i=0;i<2;i++){
   box(i?0x646a6a:0x59616b,.55*i-.275,.453,0,.544,.901,.24)
   for(let j=0;j<5;j++)box(ink,.1-i*.2,.118+j*.167,.136,.052,.054,.037)
  }
  box(ink,.48,.309,.572,.564,.609,.484)
  for(let i=0;i<4;i++)box(0x91989b,.48,.244+.074*i,.82,.37,.022,.027)
  rod(ink,.37,.66,.56,.025,.77,.144,.066)
  for(let i=0;i<17;i++){
   const m=new T.Mesh(sparkGeometry,hot[i%3]);g.add(m);sparks.push(m)
  }
  end()
 }
 let last
 return (date,t)=>{
  if(!date)return
  const active=date>='1914-01-01'&&date<'1914-08-01'?festival:repairAt(date)?repair:uprising(date)?revolt:null
  for(const p of adverts)p.visible=date.startsWith('1914')
  if(last!==active){
   if(last)for(const p of last)p.visible=false
   if(active)for(const p of active)p.visible=true
   last=active
  }
  if(active===festival)band.forEach(({p,frames},i)=>{
   const beat=t/255+i*.23
   p.material.map=frames[Math.floor(beat)%2];p.position.y=.15+.043*Math.abs(sin(beat*PI))
  })

  if(active===repair)sparks.forEach((m,i)=>{
   const u=(t*.0022+.613*i)%1
   m.visible=sin(t*.0025+Math.floor(i/17)*2)>-.37
   m.position.set(.02+u*.81*sin(i*9),.74+(1+.55*cos(i))*u-2.75*u*u,.16+u*.53)
   m.rotation.z=u*7+i;m.scale.setScalar(1.25-u)
  })
 }
}
