// Period motifs in compressed geography. The rail terminus has its prewar
// round-headed bays and wings. Place names follow the contemporary street index.
export function stadt({T,scene,box,cy,rod,section,end,plane,text,stone,bricktex,wall,tree,flowers,lamp,bench,fence,bush,cutaways,leaves,railing,seeded}){
 const iron=0x233642,rail=0x496472,tile=0x524150,copper=0x55867e,leather=0x73412d,gold=0xd9a755,sill=0xd4b18a,ivory=0xfae8c7,walnut=0x4a3031,pi=Math.PI
 const {sin,cos}=Math
 // A single dynamic batch brings light into upstairs windows at dusk.
 const panes=[],dummy=new T.Object3D(),lit=new T.MeshBasicMaterial({color:0x38576a}),paneShape=new T.BoxGeometry(1,1,1)
 function fitGlass(o){
  if(!panes.length)return
  const glassGroup=new T.InstancedMesh(paneShape,lit,panes.length)
  panes.forEach((m,i)=>glassGroup.setMatrixAt(i,m));panes.length=0;o.add(glassGroup)
 }
 function glass(x,y,z,w,h){dummy.position.set(x,y,z);dummy.scale.set(w,h,.045);dummy.updateMatrix();panes.push(dummy.matrix.clone())}
 function bay(x,y,z,w,h,arch=false,door=false){
  box(walnut,x,y,z,w+.23,h+.26,.14)
  box(door?leather:0x274255,x,y,z-.08,w,h,.08)
  box(sill,x,y-h*.5-.13,z,w+.47,.18,.45)
  if(arch){
   cy(sill,x,y+h/2,z,w*.5+.21,.15,16,1,0,pi/2)
   cy(0x243c4b,x,y+h/2,z-.1,w*.5,.1,16,1,0,pi/2)
   for(let j=1;j<=3;j++)rod(ivory,x,y+h/2,z-.18,x+cos(j*pi/4)*w*.49,y+h/2+sin(j*pi/4)*w*.49,z-.18,.06)
   box(sill,x,y+h/2+w*.5+.1,z-.07,.23,.33,.22)
  }else{box(sill,x,y+h*.5+.16,z,w+.49,.17,.43);box(ivory,x,y+h*.5+.24,z,w+.58,.07,.5)}
  for(let i of [-1,1]){
   box(ivory,x+w*.5*i,y,z-.135,.085,h,.09)
   const X=x+.242*w*i
   if(door){box(walnut,X,.64,z-.136,w*.37,.77,.075);box(gold,x+i*.12,1.12,z-.237,.075,.3,.08)}
   if(Math.abs(Math.round(x*7+y*4+i))%3!==0)glass(X,y+(door?.55:0),z-.14,w*.4,h*(door?.42:.9))
   else box(0x597987,X,y+(door?.55:0),z-.14,w*.4,h*(door?.42:.9),.045)
   box(0x79959a,X,y+h*.36,z-.168,w*.4,h*.18,.035)
  }
  box(ivory,x,y+h*.25,z-.2,w,.07,.09);box(ivory,x,y,z-.19,.066,h,.12)
  if(arch)box(ivory,x,y+h*.5,z-.19,w+.08,.09,.12)
 }
 function roof(x,z,w,h,color){
  for(let i=0;i<10;i++)box(color,x,h+.14+i*.23,z+3,w+.56,.24,6.65-i*.62)
  box(iron,x,h+2.44,z+3,w+.68,.2,.67)
  box(0x844539,x-w*.33,h+2.46,z+3.4,.68,2.1,.64)
  box(sill,x-w*.33,h+3.51,z+3.4,.86,.19,.78)
 }
 function front(x,z,w,n,plaster,name,style){
  const o=section(0,0),h=3.27*n+.31
  box(plaster,x,h/2,z+3,w,h,6)
  if(style===0||style===2)plane(bricktex,x,h/2,z-.007,w,h,pi,false,w/6,h/6)
  for(let Y of [.25,3.35,h-.23,h])box(Y===h?ivory:sill,x,Y,z+3,w+.22,.17,6.3)
  for(let i of [-1,1]){
   const u=x+i*(w*.5-.24)
   box(sill,u,h/2,z-.08,.36,h,.2)
   for(let j=1;j<h;j+=.57)box(ivory,u,j,z-.1,.48,.085,.28)
  }
  for(let i=-1;i<=1;i++){
   let u=x+w*.3*i
   bay(u,i?1.51:1.37,z-.09,i?w*.204:1.47,i?1.68:2.59,style===2,!i)
   for(let j=1;j<n;j++)bay(u,3.25*j+1.63,z-.07,1.19,1.65,style===0)
  }
  roof(x,z,w,h,style===1?0x45526a:style===3?0x995343:tile)
  if(style===1){
   // Brass and verdigris projecting bay with a little copper hood.
   const x0=x+w*.296
   box(sill,x0,h*.5+1.84,z-.38,2.54,h-3.45,.88)
   for(let j=1;j<n;j++)bay(x0,3.25*j+1.66,z-.87,1.82,1.84)
   cy(copper,x0,h+1.3,z-.04,1.96,2.95,8,.09);cy(gold,x0,h+2.89,z-.04,.12,.45)
  }else if(style===0){
   for(let i=0;i<6;i++){
    const wid=w*(.68-.098*i)
    box(plaster,x,h+i*.47+.22,z+.05,wid,.48,.53)
    box(ivory,x,h+i*.47+.48,z+.05,wid+.22,.095,.63)
   }
   cy(sill,x,h+1.35,z-.27,.64,.12,12,1,0,pi/2);cy(iron,x,h+1.35,z-.36,.45,.09,12,1,0,pi/2)
   box(ivory,x,h+1.35,z-.41,.92,.075,.07);box(ivory,x,h+1.35,z-.41,.075,.92,.07)
  }
  if(style===3){
   // Steep gable facing the pavement, timber ties and attic casement.
   for(let j=0;j<32;j++)box(plaster,x,h+j*.13,z,w*(1-j/32),.14,.48)
   for(let side of [-1,1]){
    rod(walnut,x+side*(w/2+.23),h-.22,z-.3,x,h+4.3,z-.3,.19)
    rod(walnut,x+side*w*.28,h+.1,z-.29,x+side*.72,h+2.3,z-.29,.13)
    flowers(x+side*w*.3,z-.56,1.57,.41,3.98)
   }
   for(let j of [0,1,2])box(walnut,x,h+j*1.32,z-.28,w*(1-j*.32),.14,.13)
   bay(x,h+1.31,z-.38,.9,1.15)
   for(let i=-2;i<=2;i++)box(walnut,x+i*w*.205,h*.5+1.74,z-.235,.095,h-3.42,.14)
   for(let j=1;j<n;j++)for(let i of [-1,1])rod(walnut,x+i*w*.41,3.24*j+.33,z-.24,x+i*w*.235,3.24*j+2.87,z-.24,.13)
  }
  const c=style===1?0x296058:style===3?0x9b4b38:0x2f445f
  box(c,x,3.37,z-.24,w*.88,.7,.2)
  if(name==='Am Hafen'){
   // Goods behind the existing ground-floor window frames.
   for(const side of [-1,1])for(const row of [0,1]){
    const y=.79+row*.4,u=x+side*w*.3
    box(walnut,u,y,z-.29,1.54,.055,.06)
    for(const j of [-3,-2,-1,1,2,3]){
     const X=u+j*.205
     if(side<0){
      box(row?0x9c4632:0x9cab52,X,y+.12,z-.29,.16,.16,.1)
      box(0x466239,X+.035,y+.22,z-.29,.065,.045,.06)
     }else{
      box(row?0x31594a:0xc59454,X,y+.16,z-.29,.15,.25,.08)
      box(ivory,X,y+.15,z-.34,.105,.085,.018)
      box(gold,X,y+.3,z-.29,.14,.035,.09)
     }
    }
   }
  }
  text(name==='Am Hafen'?'AM HAFEN · LEBENSMITTEL':name,x,3.37,z-.36,w*.85,.63,style===1?'#214844':style===3?'#77362d':'#27354b','#f5d699',pi)
  if(style===1||style===3)for(let i=-1;i<=1;i++){
   for(let q=-3;q<=3;q++)box(q%2?ivory:c,x+i*w*.30+q*w*.035,2.85,z-.71,w*.035,.1,1.1,0,0,-.24)
  }
  if(style!==1){
   const u=x-w*.41
   rod(iron,u,4.52,z,u,4.52,z-2,.08)
   rod(iron,u,3.86,z-.24,u,4.52,z-1.62,.07)
   for(let i=0;i<12;i++){
    let a=i*pi/6,d=a+pi/6
    rod(iron,u,4.27+.21*sin(a),z-.66+.21*cos(a),u,4.27+.21*sin(d),z-.66+.21*cos(d),.04)
   }
   for(let side of [-1,1])rod(iron,u,4.54,z-1.49+side*.24,u,3.91,z-1.49+side*.24,.044)
   for(let [rad,col,len] of [[.63,iron,.14],[.56,gold,.17],[.51,c,.2]])cy(col,u,3.5,z-1.49,rad,len,24,1,pi/2)
   for(let side of [-1,1])text(name.split('-')[0],u+side*.11,3.5,z-1.49,.92,.33,'#283139','#ffebbd',side*pi/2)
  }
  fitGlass(o);end();cutaways.push([o,x,z+3,w*.6,h+3,pi,w+.2]);wall(x,z+3,w,6)
 }
 // South station frontage with side wings, iron veranda, clock and lamps.
 function station(){
  const X=23,Z=35.09
  for(let side of [-1,1]){
   const a=section(0,0),x=X+side*6.82
   box(0xa95c3e,x,2.43,Z+3.43,6.04,4.85,6)
   plane(bricktex,x,2.43,Z+.42,6.04,4.85,pi,false,1,.85)
   for(let j=-1;j<2;j++)bay(x+j*1.89,1.85,Z+.35,1.24,2.31,true)
   for(let h of [.3,3.05,4.72])box(sill,x,h,Z+3.42,6.13,.18,6.29)
   roof(x,Z+.43,6.04,4.84,tile)
   fitGlass(a);end();wall(x,Z+3.43,6.04,6);cutaways.push([a,x,Z+3.43,4,8,pi,6.22])
  }
  const a=section(0,0)
  box(0xb65b40,X,4,Z+3,7.55,8,6)
  plane(bricktex,X,4,Z-.01,7.55,8,pi,false,1.3,1.35)
  for(let j=-1;j<=1;j++){bay(X+j*2.21,1.47,Z-.07,1.61,2.74,true,true);bay(X+j*2.21,5.87,Z-.07,1.27,1.82,true)}
  for(let h of [.28,4.05,7.84])box(sill,X,h,Z+3,7.74,.22,6.31)
  roof(X,Z,7.64,8,0x414557)
  for(let j=-1;j<=1;j+=2){
   box(sill,X+j*3.57,4,Z-.095,.38,8,.3)
   cy(iron,X+j*3.21,1.93,Z-1.55,.068,3.86)
   rod(iron,X+j*3.21,2.75,Z-1.55,X+j*2.26,3.83,Z-1.55,.09)
  }
  box(copper,X,3.91,Z-.94,8.1,.17,2.25)
  box(iron,X,3.94,Z-2,8.4,.26,.23)
  box(iron,X,3.55,Z-1.94,4.4,.68,.15)
  text('WILHELMSHAVEN',X,3.55,Z-2.03,4.25,.54,'#153739','#ffe5a4',pi)
  for(let i=0;i<9;i++)box(0xaa583e,X,8.14+i*.29,Z,7.42-i*.8,.31,.57)
  for(let i of [-1,1])rod(sill,X+i*4,8,Z-.33,X,10.79,Z-.33,.22)
  cy(iron,X,9.01,Z-.44,1,.18,24,1,0,pi/2);cy(ivory,X,9.01,Z-.54,.85,.093,24,1,0,pi/2)
  for(let j=0;j<12;j++){const b=pi*j/6;box(walnut,X+.708*sin(b),9.01+.708*cos(b),Z-.603,.075,.16,.03,0,-b)}
  fitGlass(a);end();wall(X,Z+3,7.55,6)
  for(let i of [-1,1])wall(X+i*3.21,Z-1.55,.2,.2)
  cutaways.push([a,X,Z+3,5,11,pi,7.75])
  const hands=[]
  for(let l of [.47,.69]){
   const hand=new T.Mesh(new T.BoxGeometry(.077,l,.055).translate(0,l/2,0),new T.MeshBasicMaterial({color:iron}))
   hand.position.set(X,9.01,Z-.64);a.add(hand);hands.push(hand)
  }
  return hands
 }
 // The streets connect to the market through the old lane at x=0.
 box(0x776359,0,-.75,39,70,1.4,16)
 plane(stone,0,0,39,70,16,0,true,8,1.83)
 for(let i=-33;i<33;i++)for(let z of [23.43,26.36,31.44,34.27])box(i%2?sill:0xe4cca1,i+.5,.016,z,.987,.028,.18)
 for(let i of [-1,1])for(let z=19;z<34;z++)box(0xe7d9c0,i*2.28,.022,z+.5,.19,.034,.99)
 for(let i of [-1,1])box(rail,0,.024,28.85+.65*i,68,.035,.073)
 for(let [x,z,w,n,c,name,style] of [
  [-30.8,35.2,6.83,3,0xad563a,'Weinstube',0],[-23,35.12,8.37,3,0xe6cca7,'Photo-Atelier',1],
  [-14.96,35.33,7.58,2,0xc9a378,'Papierhandlung',3],[-6.77,35.26,8.55,4,0xe6c893,'BAVARIA',1],
  [1.71,35.43,8.05,2,0x904434,'Am Hafen',0],[9.55,35.25,7.33,3,0xe4cda4,'Hutmacher',3]
 ])front(x,z,w,n,c,name,style)
 // A shallow bend in the cobbled pedestrian strip alongside the rails.
 for(let i=0;i<96;i++){
  const x=-32+i*.46,z=32.31+.59*sin(x*.43),a=-Math.atan(.254*cos(x*.43))
  for(let side of [-1,1])box(0xb8a794,x,.033,z+side*1.05,.47,.05,.15,a)
  for(let j=-3;j<=3;j++)box([0x978a7c,0xb1a194,0xaca295,0x9b9389][(i+17+j*3)%4],x+(j%2?.22:0),.018,z+j*.274,.433,.03,.25,a)
 }
 for(let x of [-27.5,-19.2]){
  cy(iron,x,.37,33.3,.074,.72);cy(walnut,x,.78,33.3,.53,.095,16)
  cy(ivory,x,.91,33.3,.096,.18)
  for(let s of [-1,1]){
   cy(walnut,x+s*.82,.47,33.3,.28,.08)
   box(walnut,x+s*1.06,.76,33.3,.08,.55,.48)
   for(let t of [-1,1])box(iron,x+s*.82,.24,33.3+t*.18,.07,.48,.07)
  }
  wall(x,33.3,2.22,1)
 }
 const hands=station()
 for(const [x,z,w] of [[-6.7,22.8,8],[-14.85,22.8,8],[-23,22.8,8],[-31.15,22.8,8]]){
  // Attach rear details to the same cutaway, so no disembodied windows remain.
  const house=cutaways.find(([g,X,Z,,,ang,W])=>Math.abs(X-x)<.001&&W===w)?.[0]
  if(!house)continue
  const rear=section(0,0)
  for(let j=-1;j<=1;j++){
   box(sill,x+j*w*.3,1.68,z+.1,1.36,1.85,.18)
   box(0x36505e,x+j*w*.3,1.68,z+.22,1.14,1.62,.1)
   box(ivory,x+j*w*.3,1.68,z+.3,.06,1.62,.08);box(ivory,x+j*w*.3,2,z+.3,1.14,.08,.08)
  }
  box(rail,x,2.94,z+.17,w+.07,.076,.46)
  end();house.updateWorldMatrix(true,false);house.attach(rear)
 }
 for(let i of [-1,1]){
  const x=i*5.03
  for(let z of [25,32.9]){
   box(0x657d39,x,.097,z,4.45,.18,2.25);fence(x,z,4.48,2.28);wall(x,z,4.52,2.31)
   tree(x+.84*i,z,.82);flowers(x-.87*i,z,1.16,.72,.51)
  }
 }
 for(let X of [-30,-18,18,28])tree(X,24.1,.9)
 bench(-20.7,23.61);bench(22,23.61)
 for(let X of [-32,-16,-2,2,17,29])lamp(X,31.75)
 for(let X of [-24,-2,2,24])lamp(X,26.18)
 // Newspaper kiosk and florist on opposite sides of the square.
 for(let X of [-11,13]){
  const z=X<0?23.53:24.19
  const o=section(0,0),paint=X<0?0x284865:0x246652
  box(paint,X,.54,z,2.97,1.07,1.15);box(leather,X,1.088,z,3.07,.081,1.3)
  for(let j of [-1,1])box(walnut,X+j*1.43,1.39,z,.09,2.73,.11)
  for(let j=-5;j<=5;j++)box(j%2?ivory:paint,X+j*.31,2.68,z,.31,.12,1.83,0,0,.07)
  text(X<0?'Zeitungen':'Blumen',X,2.44,z+.77,2.58,.52,'#27473b','#ffe7ac')
  if(X<0)for(let j=-1;j<=1;j++){
   box(ivory,X+j*.88,1.26,z+.18,.7,.26,.73)
   for(let p=-2;p<=2;p++)box(p===2?iron:rail,X+j*.88,1.402,z+.18-p*.1,.53,.018,p===2?.068:.024)
  }
  else for(let j=-1;j<=1;j++)flowers(X+j*.86,z,.72,.64,1.45)
  end();wall(X,z,3,1.21);cutaways.push([o,X,z,1.65,2.88])
 }
 for(let [name,x,z] of [['Roonstraße',-18,32.25],['Königstraße',17,25.9],['Adalbertstraße',-15,25.5],['Friedrich-Wilhelm-Platz',0,32.45]]){
  const w=name.length*.119+.34
  cy(iron,x,1.24,z,.045,2.48);cy(gold,x,2.54,z,.082,.13)
  for(let d of [-1,1])text(name,x,2.2,z+.077*d,w,.43,'#263b51','#fcecc9',d===1?0:pi)
  wall(x,z,.17,.17)
 }
 for(let x of [-33.4,32.46])railing(x,21.14,x,37.4)
 railing(-33.4,37.46,32.46,37.46)
 // Far bank. Old timber-framed sheds, tenement windows and a goods yard.
 for(let i=-5;i<=5;i++){
  const x=i*9,c=[0x9c453c,0xdeb88b,0x92563f,0xc7bd96][(i+5)%4]
  box(c,x,2.47,-38,8.8,5,6)
  for(let y of [.36,2.51,4.78])box(sill,x,y,-34.95,8.86,.13,.17)
  for(let j=-2;j<=2;j++)for(let h of [1.42,3.68]){
   const X=x+j*1.69
   box(walnut,X,h,-34.89,1.05,1.57,.17);if((j+5+i)%3)glass(X,h,-34.78,.89,1.38);else box(0x435767,X,h,-34.78,.89,1.38,.075)
   box(ivory,X,h,-34.73,.052,1.38,.055);box(ivory,X,h+.14,-34.73,.89,.052,.055)
  }
  roof(x,-41,8.45,4.98,i%2?tile:0x804639)
  if(i%3===0){
   cy(0x934b35,x,7,-41,.69,10+seeded()*4,10,.68)
   for(let y=9;y<11.5;y+=.54)cy(sill,x,y,-41,.568,.13)
  }
 }
 end()
 fitGlass(scene);const amber=new T.Color(0xffce83)
 return (dusk,clock)=>{
  lit.color.set(0x38576a).lerp(amber,dusk*dusk)
  if(Number.isFinite(clock)){
   hands[0].rotation.z=clock*pi/360;hands[1].rotation.z=clock*pi/30
  }
 }
}
