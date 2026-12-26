// A compressed, playable upper deck in a separate stretch of water.
export const halfLength=32
export const halfBeam=x=>6.8-Math.max(0,Math.abs(x)-22)*.49
export const deckStops=[
 ['ladder','Gangway',3,5.96,'sailor'],['mess','Wardroom door',.2,2.1,null],
 ['telegraph','Wireless station',-4.8,2.98,null],['bow','Forward lookout',-30,0,null],
 ['bell','Ship’s bell',7.15,-2.38,null],['berth','Cabin hatch',2,-2.46,null],
 ['captain','Moritz von Egidy',-4.9,-2.72,'captain'],['chart','Chart room',-.46,-2.57,null],
 ['signalBridge','Signal station',-7.12,2.79,null],['boats','Ship’s boats',10.49,-3.27,null],
 ['stern','Stern rail',29.7,.3,null],['seatAft','Deck bench',8.4,2.08,null],
 ['chain','Anchor chains',-25.1,-1.7,null],['seatFore','Forecastle bench',-14.6,4.45,null],
 ['hagedorn','Max Hagedorn',-3.6,4.8,'hagedorn'],['wheelhouse','Navigation bridge',-5.8,-3.2,null],
 ['locker','Signal lockers',-6.45,4.6,null],['gallery','After gallery',24.8,2.35,null],
 ['engine','Engine-room skylight',14.55,1.85,null],['quarter','Quartermaster',-20.6,3.5,null],
 ['weather','Weather station',14.65,-3.65,null],['aftScope','Aft binoculars',17.75,2.95,null]
]
// Compressed recognition silhouettes. Negative X is forward.
export const mounts={
 Stettin:[],
 Seydlitz:[[-12.1,0,-1,0],[-.64,-4.08,-1,0,1.43],[3.68,4.04,1,0,1.43],[18,0,1,1],[22.25,0,1,0]],
 Lützow:[[-17.28,0,-1,0],[-12.98,0,-1,1],[18,0,1,1],[22.25,0,1,0]],
 König:[[-17.28,0,-1,0],[-12.98,0,-1,1],[5.01,0,1,0,1.63],[18,0,1,1],[22.25,0,1,0]]
}
export function makeDeck({box,cy,rod,plane,text,planks,wall,bench,flag,lamp,section,end}){
 const black=0x27374a,grey=0x768697,steel=0xa4b1b4,pale=0xd4d7c9,cream=0xffedc0,brass=0xdb9838,oak=0xb47748,red=0xb8382c,deck=0xbe8655
 const Z=-62
 const obstacle=(x,z,w,h)=>wall(x,Z+z,w,h)
 section(0,Z)
 for(let n=-halfLength;n<halfLength;n++){
  let x=n+.5,depth=halfBeam(x)
  box(black,x,-.84,0,1.02,.6,2*depth)
  box(grey,x,-.44,0,1.03,.81,2*depth-.13)
  box(steel,x,-.09,0,1.01,.16,2*depth+.18)
  box(deck,x,-.056,0,1.005,.103,2*depth-.09)
  for(let d of [-1,1]){
   let z=d*depth,dz=(Math.abs(x)>22?-.49*Math.sign(x)*d:0)
   cy(black,x,-.45,z,.135,.05,8,1,0,Math.PI/2)
   box(black,x,.47,z,.06,.94,.06)
   for(let y of [.36,.84])if(!(d==1&&x>2&&x<4)){
    rod(y>.4?oak:steel,x-.51,y,z-.51*dz,x+.51,y,z+.51*dz,y>.4?.085:.044)
   }
  }
 }
 plane(planks,0,.002,0,43.99,13.4,0,true,7,2.45)
 for(let d of [-1,1]){
  for(let n=0;n<10;n++){
   let x=d*(22.5+n)
   plane(planks,x,.004,0,1,2*halfBeam(x)-.16,0,true,.22,halfBeam(x)*.36)
  }
  for(let z=-2;z<=2;z++){box(black,d*31.77,.46,z,.07,.91,.07)}
  for(let y of [.36,.84])box(y>.4?oak:steel,d*31.77,y,0,.09,.065,3.95)
  for(let x of [-19,-12.2,-6,7,12.2,19]){
   let z=d*(halfBeam(x)-.62)
   box(grey,x,.06,z,1.12,.12,.57);obstacle(x,z,1.12,.57)
   for(let dx of [-.28,.28]){cy(black,x+dx,.29,z,.155,.54);cy(steel,x+dx,.56,z,.19,.08)}
  }
  for(let x of [-4,9]){
   let z=d*6.65
   for(let n=0;n<16;n++){let a=n*Math.PI/8
    box(n%4>=2?cream:red,x+.43*Math.cos(a),.86+.43*Math.sin(a),z,.2,.172,.16,0,a)
   }
  }
 }
 // Individual machinery and armour groups are selected by service date.
 const ships={},bounds={}
 function mount(x,z,d,raised,r=1.82,rings=false){
  const h=raised?.98:0
  cy(grey,x,.34+h/2,z,r,.68+h,18);cy(black,x,h+.68,z,r+.045,.08,18)
  cy(steel,x,h+.79,z,r+.065,.16,18)
  cy(grey,x,h+1.42,z,r+.09,1.17,8,.87);cy(rings?0x526271:pale,x,h+2.04,z,r*.94,.14,8)
  if(rings){
   if(raised)for(let j=0;j<36;j++){
    const a=j*Math.PI/18
    box(0xfffbee,x+1.20*Math.cos(a),h+2.12,z+1.20*Math.sin(a),.196,.035,.23,-a)
   }
   else for(let j of [-1,1])box(black,x+j*.46,h+2.12,z,.043,.032,2.96)
  }
  for(const j of [-1,1]){
   cy(black,x+d*(r+1.25),h+1.48,z+j*.49,.135,3.12,12,1,Math.PI/2)
   cy(steel,x+d*(r+.35),h+1.48,z+j*.49,.212,1.59,12,.95,Math.PI/2)
   cy(black,x+d*(r-.17),h+1.48,z+j*.49,.32,.38,12,1,Math.PI/2)
   cy(steel,x-d*.31,h+2.17,z+j*.77,.30,.16)
   box(black,x-d*.31,h+2.25,z+j*.77,.34,.035,.14)
   box(black,x+d*.93,h+1.85,z+j*.96,.45,.074,.23)
  }
  for(let j=0;j<5;j++)box(black,x-d*(r-.02),h+.82+j*.2,z,.07,.055,.46)
 }
 end()
 for(const [name,layout] of Object.entries(mounts)){
  const group=ships[name]=section(0,Z)
  bounds[name]=[]
  for(const [x,z,d,up,r=1.82] of layout){
   mount(x,z,d,up,r,name==='Lützow')
   bounds[name].push([x-r-.12,Z+z-r-.1,x+r+.12,Z+z+r+.1])
  }
  // A second, widely spaced uptake on König leaves the middle position clear.
  const aft=name==='König'?10.63:5.14
  const xs=name==='Stettin'?[.4,3.28,5.95]:[.44,aft]
  for(const x of xs){
   const radius=name==='Stettin'?.64:x===aft?1.03:.98
   const low=x>3?1.26:2.51,top=name==='Stettin'?5.85:name==='Lützow'?7.04:6.56
   if(x>3){box(grey,x,.62,0,2.5,1.24,2.36);box(steel,x,1.24,0,2.6,.16,2.5)
    bounds[name].push([x-1.32,Z-1.25,x+1.32,Z+1.25])}
   cy(grey,x,(low+top)/2,0,radius,top-low,16,.96)
   for(let y=low+.28;y<top-.2;y+=1.09)cy(black,x,y,0,radius+.025,.066,16)
   cy(black,x,top-.4,0,radius,.85,16);cy(steel,x,top,0,radius+.035,.082,16)
   cy(black,x,top+.048,0,radius-.087,.036,16)
   if(name==='Lützow')for(let j=-2;j<=2;j++){
    const u=j*.31
    rod(steel,x+u,top+.084,-.725,x+u,top+.084,.725,.042)
   }
   for(let j=0;j<4;j++)rod(steel,x-.84*radius,top+.05,(j-1.5)*.3,x+.84*radius,top+.05,(j-1.5)*.3,.035)
  }
  if(name==='Lützow'){
   for(const d of [-1,1]){
    // The boat bed spans the high roof, keeping a clear passage below.
    let z=d*.54
    for(let j=-5;j<=5;j++){
     let w=.87-j*j*.024
     box(grey,2.78+j*.29,2.74,z,.301,.27,w)
     box(cream,2.78+j*.29,2.89,z,.299,.064,w+.02)
     box(j%2?oak:0x603324,2.78+j*.29,2.94,z,.284,.05,w*.78)
    }
    for(let j of [-1,1])box(steel,2.78+j*1.01,2.55,z,.155,.26,.83)
    for(let j=0;j<=3;j++){
     const x=2.7+j*1.72,far=d*6.73
     box(grey,x,-.45,far,.91,.76,.39)
     cy(black,x,-.26,far,.35,.47)
     rod(black,x,-.24,far,x+.41,-.23,far+d*1.26,.128)
    }
    for(let X of [-10.56,11.24]){
     for(const v of [-1,1])box(pale,X+v*.315,-.53,d*6.86,.059,1.29,.08)
     for(let j=0;j<6;j++)box(steel,X,-j*.212,d*6.86,.64,.052,.075)
    }
    rod(black,-3.85,9.2,0,-3.85,7.8,d*2.66,.03)
    rod(black,12.71,7.6,0,12.71,6.21,d*2.21,.032)
    rod(black,-3.85,9.08,d*1.41,12.71,6.21,d*1.41,.031)
    for(const x of [.44,5.14]){
     cy(steel,x,3.86,d*1.14,.37,.51,12,1,0,Math.PI/2)
     cy(black,x,3.86,d*1.4,.293,.042,12,1,0,Math.PI/2)
     cy(cream,x,3.86,d*1.43,.236,.042,12,1,0,Math.PI/2)
     box(steel,x,3.14,d*1.08,.186,1.22,.21)
    }
   }
   cy(black,-31.12,1.18,0,.051,2.44)
   flag(-31.12,2.31,0,1.06)
  }
  text(name.toUpperCase(),29.2,.55,-1.8,2.7,.41,'#25374d','#ffdda1')
  end();group.visible=false
 }
 section(0,Z)
 obstacle(-1.25,0,8.6,3.68)
 box(grey,-1.25,1.18,0,8.6,2.4,3.59)
 for(let d of [-1,1]){
  box(black,-1.25,.26,d*1.814,8.58,.21,.05)
  box(steel,-1.25,2.28,d*1.85,8.85,.17,.18)
  for(let x=-5;x<3;x++)if(x!=0&&x!=2){
   cy(black,x,1.52,d*1.826,.28,.08,12,1,0,Math.PI/2)
   cy(brass,x,1.52,d*1.866,.232,.05,12,1,0,Math.PI/2)
   cy(0x335569,x,1.52,d*1.906,.18,.05,12,1,0,Math.PI/2)
  }
  let u=d>0?.025:2
  box(black,u,.94,d*1.83,1,.94*2,.14);box(oak,u,.92,d*1.919,.83,1.8,.05)
  box(brass,u+.29,.83,d*1.96,.11,.1,.09)
  text(d>0?'MESSE':'KAJÜTE',u,1.44,d*1.958,.77,.24,'#372728','#fff0b6',d>0?0:Math.PI)
  for(let x of [-2.66,-1.99])box(steel,x,1.35,d*1.97,.067,2.7,.067)
  for(let j=1;j<=8;j++)box(black,-2.325,.3*j,d*1.97,.67,.062,.086)
 }
 box(pale,-1.25,2.44,0,8.94,.18,4.08)
 box(steel,-4.03,3.07,0,2.38,1.33,3.2);box(black,-4.03,3.58,0,2.69,.72,3.65)
 for(let d of [-1,1])for(let x=-5.2;x<-2.6;x+=.52){box(0x42728a,x,3.64,d*1.84,.414,.51,.07);box(0x8db5bb,x,3.85,d*1.88,.4,.059,.04)}
 box(pale,-4.03,4.03,0,3.2,.21,4.04)
 cy(black,-3.85,6.87,0,.125,5.9,9,.47)
 for(let j=0;j<2;j++)box(black,-3.85,7.8+j*1.33,0,.1,.1,5.42-j)
 for(let d of [-1,1])rod(black,-3.85,8.5,0,-1.62,2.55,d*1.65,.04)
 // Glazed pilothouse, chart hood, bridge wings, stanchions and ladders.
 box(steel,-4.38,3.02,0,3.18,.18,5.4)
 for(let sign of [-1,1]){
  box(grey,-4.34,3.28,sign*2.63,3.2,.45,.1)
  for(const x of [-5.8,-5.25,-4.7,-4.15,-3.6,-3.05]){
   box(black,x,3.64,sign*2.63,.05,.56,.05)
   box(0x497283,-5.26,3.62,(x+4.5)*sign,.08,.44,.43)
  }
  box(oak,-4.42,3.92,sign*2.63,3.17,.065,.07)
  cy(black,-5.43,3.42,sign*2.15,.092,.74)
  cy(brass,-5.43,3.86,sign*2.15,.19,.21)
  for(let i=0;i<12;i++)box(i%2?steel:grey,-2.54-i*.2,.22+i*.246,sign*2.26,.25,.084,.56)
  for(const offset of [-.29,.29]){
   rod(steel,-2.36,.05,sign*2.26+offset,-4.86,3,sign*2.26+offset,.075)
   rod(black,-2.36,.8,sign*2.26+offset,-4.86,3.75,sign*2.26+offset,.045)
  }
  obstacle(-3.62,sign*2.26,2.46,.59)
  for(let i=0;i<5;i++)box(steel,-4.6,4.13+i*.19,sign*.69,.56,.045,.14)
  rod(black,-3.85,8.8,sign*2.2,-5.72,3.95,sign*2.44,.026)
 }
 cy(steel,-3.85,5.09,0,1.02,.2,14);cy(grey,-3.85,5.34,0,1.01,.34,14)
 for(let d of [-1,1]){cy(steel,-4.42,5.7,d*.48,.31,.49);cy(0x344f61,-4.69,5.73,d*.48,.206,.24,12,1,Math.PI/2)}
 // Bridge scuttles, signal lockers and the ship's boats in their davits.
 box(black,-4.78,1.23,-1.845,.94,2.06,.12)
 box(oak,-4.78,1.22,-1.93,.77,1.95,.07)
 text('BRÜCKE',-4.78,1.74,-1.974,.77,.22,'#233d4a','#f5ddb0',Math.PI)
 box(brass,-4.48,1.05,-1.998,.07,.06,.04)
 box(black,-.46,1.03,-1.89,.91,1.87,.13)
 box(oak,-.46,1.03,-1.971,.76,1.77,.065)
 text('KARTEN',-.46,1.56,-2.017,.77,.22,'#233d4a','#f5ddb0',Math.PI)
 for(let i=0;i<3;i++){
  box(steel,-6.83+i*.38,.28,3.96,.335,.555,.45)
  box(oak,-6.83+i*.38,.58,3.96,.377,.08,.52)
  box(brass,-6.83+i*.38,.35,3.708,.12,.065,.038)
 }
 obstacle(-6.44,3.95,1.18,.52)
 for(let i of [-1,1]){
  let z=i*4.04,x=10.6
  obstacle(x,z,3.6,1.18)
  for(let j=-4;j<=4;j++){
   let w=1.07-Math.abs(j)*.135
   box(black,x+j*.4,1.48,z,.415,.31,w)
   box(cream,x+j*.4,1.62,z,.415,.15,w-.043)
   box(oak,x+j*.4,1.74,z,.414,.092,w-.075)
  }
  for(let n of [-1,1]){
   rod(grey,x+n*1.37,.03,z-i*.53,x+n*1.37,2.34,z-i*.53,.13)
   rod(grey,x+n*1.37,2.34,z-i*.53,x+n*1.37,2.61,z+i*.21,.11)
   rod(brass,x+n*1.37,2.59,z+i*.21,x+n*1.15,1.8,z,.032)
  }
 }
 // Two capped ventilators flanking the forward walk.
 for(let d of [-1,1]){
  obstacle(-12.18,d*1.73,.4,.44);cy(steel,-12.18,.54,d*1.73,.18,1.06)
  cy(cream,-12.02,1.04,d*1.73,.255,.32,12,1,Math.PI/2)
  cy(black,-11.845,1.04,d*1.73,.199,.015,12,1,Math.PI/2)
 }
 // Bell, winch, rope drums and a sheltered seat at the stern.
 for(let x of [6.68,7.62])box(black,x,1,-2.6,.108,2,.108)
 box(oak,7.15,2,-2.6,1.3,.14,.18);cy(brass,7.15,1.56,-2.6,.35,.68,12,.42);cy(brass,7.15,1.22,-2.6,.395,.1);cy(cream,7.15,.96,-2.6,.041,.48)
 obstacle(7.15,-2.6,1.18,.44)
 cy(black,11,.3,0,.78,.61);cy(steel,11,.94,0,.58,.88)
 for(let j=0;j<6;j++)cy(j%2?oak:0xc79557,11,.69+.08*j,0,.63,.079)
 cy(grey,11,1.4,0,.88,.13);cy(brass,11,1.49,0,.42,.063)
 obstacle(11,0,1.7,1.7)
 // Low windlass, two runs of chain and fairleads.
 for(const d of [-1,1]){
  const z=1.52*d
  cy(black,-25.3,.19,z,.73,.39)
  cy(steel,-25.3,.55,z,.51,.51)
  cy(grey,-25.3,.88,z,.77,.18)
  cy(brass,-25.3,1,z,.32,.08)
  obstacle(-25.3,z,1.48,1.48)
  obstacle(-28,z,.84,.84);cy(black,-28,.12,z,.42,.25,10)
  for(let i=0;i<12;i++){
   const x=-25.6-i*.25
   box(black,x,.155,z,.31,i%2?.21:.09,i%2?.09:.23)
   box(grey,x-.04,.19,z,.1,.085,.085)
  }
 }
 // Aft skylight with slanted covers and a second mast.
 box(grey,14.67,.34,0,2.6,.66,2.4)
 for(const d of [-1,1]){
  box(black,14.67,.88,d*.6,2.68,.12,1.36,d*.33)
  for(let j=0;j<4;j++)box(0x6894a2,13.76+j*.61,.95,d*.6,.52,.08,1.1,d*.33)
 }
 obstacle(14.67,0,2.7,2.62)
 obstacle(12.71,0,.26,.26);cy(black,12.71,3.83,0,.114,7.67,10,.43)
 box(black,12.71,6.21,0,.12,.12,4.5)
 for(let d of [-1,1])rod(black,12.71,6,0,13.6,.12,d*1.57,.033)
 rod(black,12.71,7.62,0,-3.85,9.52,0,.032)
 // Shielded thermometer on a stand.
 for(let d of [-1,1])box(steel,14.65+d*.4,.61,-4.19,.1,1.22,.1)
 box(black,14.65,1.43,-4.19,1.08,.86,.56)
 for(let i=0;i<6;i++)box(pale,14.65,1.1+.12*i,-4.19,1.17,.08,.67)
 box(cream,14.65,1.9,-4.19,1.32,.11,.8)
 obstacle(14.65,-4.19,1.17,.7)
 // A pair of brass glasses on a short stand.
 cy(black,17.75,.12,3.56,.49,.21);cy(grey,17.75,.83,3.56,.096,1.58)
 box(black,17.75,1.55,3.56,.58,.16,.16)
 for(let d of [-1,1]){
  const x=17.75+d*.175
  cy(brass,x,1.67,3.58,.148,.58,10,.84,0,Math.PI/2)
  cy(black,x,1.67,3.89,.157,.096,10,1,0,Math.PI/2)
  cy(0x7aa8bb,x,1.67,3.95,.115,.04,10,1,0,Math.PI/2)
 }
 obstacle(17.75,3.56,.88,.74)
 obstacle(31,0,.3,.3);cy(black,31,1.9,0,.075,3.83);flag(31,3.62,0,1.85)
 for(const x of [-22.45,25.5,26.58]){
  for(const side of [-1,1]){
   cy(black,x,.29,side*2.6,.31,.6);cy(steel,x,.63,side*2.6,.43,.1)
   obstacle(x,side*2.6,.77,.77)
  }
 }
 end()
 const refit=section(0,Z)
 cy(grey,-3.85,5.24,0,.42,5.48,12,.67);cy(black,-3.85,7.82,0,.79,.16)
 end()
 const gang=section(0,Z)
 for(let j=0;j<7;j++)box(oak,3,-.125*j,6.72+j*.32,1.78,.15,.325)
 for(let d of [-1,1])rod(cream,3+d*.83,.91,6.7,3+d*.83,.1,8.73,.065)
 for(let d of [-1,1]){
  for(let j=0;j<7;j++)box(cream,3+d*.83,.44-.125*j,6.72+j*.32,.052,.88,.052)
  rod(black,3+d*.8,.03,6.6,3+d*.8,-.84,8.8,.12)
 }
 box(oak,3,-.61,9.02,2.18,.25,1.22)
 for(let i=-3;i<=3;i++)box(deck,3+i*.3,-.457,9.02,.29,.063,1.19)
 text('LANDGANG',3,.56,6.58,1.62,.39,'#1e3842','#fbe596')
 end()
 bench(-14.6,Z+4.04)
 lamp(-18.5,Z-4.15);lamp(19.5,Z+3.63)
 bench(8.4,Z+1.69)
 lamp(5.31,Z+4.81);lamp(-6.5,Z-4.8)
 return {ships,bounds,refit,gang}
}
