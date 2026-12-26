import {shipRecord} from './fleet-records.js'
import * as T from './three.js'
// Original, low-poly models in decametres. Stations and fittings are simplified.
// Bow to the left (-X), the stern to the right (+X).
export const ships={
 'Stettin':{len:11.53,beam:1.32,type:'Light cruiser',guns:'10 × 10.5 cm',stacks:[-1.02,.31,1.64],bridge:-1.95,aft:2.57,t:[],note:'Three narrow funnels and single shielded guns.'},
 'Seydlitz':{len:20.06,beam:2.85,type:'Battlecruiser',guns:'10 × 28 cm',stacks:[-1.86,2.2],bridge:-3.46,aft:3.46,t:[[-5.8,0,-1,0],[-.93,-.79,-1,0],[.95,.79,1,0],[5.02,0,1,1],[6.74,0,1,0]],note:'One forward turret, two staggered wing turrets and a raised pair aft.'},
 'Lützow':{len:21.04,beam:2.9,type:'Battlecruiser',guns:'8 × 30.5 cm',stacks:[-1.63,1.47],bridge:-2.87,aft:2.89,t:[[-6.13,0,-1,0],[-4.49,0,-1,1],[4.48,0,1,1],[6.18,0,1,0]],note:'Two superfiring pairs, inboard boats and two slender pole masts.'},
 'König':{len:17.54,beam:2.95,type:'Dreadnought',guns:'10 × 30.5 cm',stacks:[-1.65,1.9],bridge:-2.56,aft:2.59,t:[[-5.55,0,-1,0],[-4.02,0,-1,1],[-.497,0,1,0],[4.03,0,1,1],[5.55,0,1,0]],note:'Five centreline turrets. The middle one is between the funnels.'}
}
const dark=0x293747,black=0x172434,grey=0x778b99,side=0x8195a2,steel=0x95aab2,light=0xb9c6c3,rail=0x617581,cream=0xffedcb,white=0xfffbf1,wood=0xb47543,gold=0xd59439,red=0xad3d30
const pi=Math.PI,s=Math.sin,c=Math.cos
export function makeShip(name,{section,end,box,cy,rod,shape,planks,tex,flush,ensigns}){
 const q=ships[name],L=q.len/2,B=q.beam/2,g=section(0,0)
 const small=name==='Stettin',lut=name==='Lützow',sey=name==='Seydlitz',kon=name==='König'
 const h=small?.48:.73,dx=small?.59:1
 function disc(color,x,y,z,w,H,d,n=16,r=1){
  shape(disc.geo??=new T.CylinderGeometry(1,1,1,24),color,x,y,z,w,H,d)
 }
 const width=x=>B*(x<0?1-Math.pow(Math.abs(x)/L,2.48):Math.sqrt(Math.max(0,1-Math.pow(x/L,3.18))))*(.968+.032*c(x/L*pi))
 const top=x=>h+.155*Math.pow(Math.max(0,-x/L),4)+(sey&&x<L*-.26?.15:0)
 // A continuous bow, tumblehome, waterline and red lower hull. Texture
 // coordinates follow the centreline so that plank seams stay parallel.
 function band(y0,y1,a,b,color,deck=false){
  const P=[],U=[],I=[]
  for(let i=0;i<=96;i++){
   const x=-L*c(pi*i/96),w=width(x),j=P.length/3
   if(deck){
    for(let d of [-1,1]){P.push(x,top(x),d*w);U.push((x+L)*.153,d*w*.18)}
    if(i)I.push(j-2,j-1,j,j,j-1,j+1)
   }else{
    for(let d of [-1,1])for(let [Y,A] of [[y0,a],[y1,b]]){
     P.push(x*(Y<-.2?.975:1),Y==='deck'?top(x):Y,d*w*A)
    }
    if(i)for(let k of [j,j+2])I.push(k-4,k-3,k,k-3,k+1,k)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals()
  let map=null
  if(deck){geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));map=tex(planks);map.wrapS=map.wrapT=T.RepeatWrapping}
  const ob=new T.Mesh(geo,new T.MeshLambertMaterial({color,side:T.DoubleSide,map,flatShading:true}))
  ob.castShadow=ob.receiveShadow=true;g.add(ob)
 }
 band(-.89*dx,-.74*dx,.002,.71,0x89352c);band(-.74*dx,-.31*dx,.71,.95,red);band(-.31*dx,-.065,.95,1,0xc34533)
 band(-.065,.056,1,1,dark);band(.056,'deck',1,1,side);band(0,0,0,0,0xfff0cc,true)
 const H=(x,y=0)=>top(x)+y
 const thin=(a,...p)=>rod(a,...p,.017)
 for(let d of [-1,1]){
  let last
  for(let i=0;i<=56;i++){
   const x=L*(i/28-1),z=width(x)*d,y=H(x)
   box(rail,x,y+.069,z,.02,.15,.02)
   if(last)for(const a of [.012,.072,.137])thin(a>.11?light:rail,...[last[0],last[1]+a,last[2]],x,y+a,z)
   last=[x,y,z]
   if(i>1&&i<55){
    cy(dark,x,y-.137,z,.031,.045,8,1,0,pi/2)
    if(i%2&&Math.abs(x)>L*.55)cy(dark,x,y-.308,z,.026,.048,8,1,0,pi/2)
   }
  }
  for(let i of [-.865,-.76,-.39,.31,.78,.88]){
   const x=i*L,z=d*width(x)*.74
   box(rail,x,H(x,.025),z,.27,.05,.112)
   for(const j of [-1,1])cy(dark,x+.083*j,H(x,.071),z,.036,.095)
  }
  for(let i=0;i<2;i++){
   const x=-L*(.73+.061*i)
   cy(rail,x,H(x,.065),d*(.16+.085*i),.095,.125)
   cy(dark,x,H(x,.133),d*(.16+.085*i),.11,.022)
   rod(dark,x,H(x,.086),d*(.16+.085*i),-.917*L,H(-.917*L,.034),d*width(-.917*L)*.84,.037)
  }
  const ax=-L*.914
  cy(black,ax,H(ax,-.17),width(ax)*d,.079,.065,9,1,0,pi/2)
  rod(rail,ax,H(ax,-.147),width(ax)*d,ax+.15,H(ax,-.34),d*width(ax+.15),.043)
  // Propeller shafts and rudder. Under the water in the harbour view.
  for(let j=0;j<(small?1:2);j++){
   let X=L*(.803+j*.064),Z=d*B*(.48-j*.22)
   rod(rail,X,-.606*dx,Z,X-1.94,-.66*dx,Z*.86,.071)
   for(let a of [0,2.094,4.188])box(gold,X,-.606*dx+.084*c(a),Z+.084*s(a),.055,.191,.081,.22,0,a)
  }
 }
 box(red,L*.93,-.54*dx,0,.55,.62*dx,.07)
 for(let i=0;i<q.t.length;i++){
  const [x,z,D,raised]=q.t[i],y=H(x),a=sey?.84:1,u=y+.235+.42*raised,gun=kon&&i===2?.883:a
  cy(rail,x,(y+u)/2,z,.526*a,u-y);cy(dark,x,u,z,.565*a,.071,24)
  box(grey,x-D*.09,u+.202,z,1.11*a,.409,1.064*a)
  cy(steel,x+D*.224,u+.201,z,.566*a,.387,8,.89)
  box(rail,x-D*.074,u+.424,z,1.073*a,.062,1.017*a)
  for(const j of [-1,1]){
   cy(steel,x+D*1.197*gun,u+.233,z+j*.195*a,.054,1.529*gun,10,.96,pi/2)
   cy(rail,x+D*.813*a,u+.231,z+j*.195*a,.082,.697*a,10,.84,pi/2)
   cy(black,x+D*1.97*gun,u+.233,z+j*.195*a,.048,.02,9,1,pi/2)
   box(light,x-D*.33,u+.46,z+j*.41,.13,.046,.088)
  }
  if(raised&&(lut||kon)){
   for(let k=0;k<36;k++){
    const t=2*pi*k/36
    box(white,x-.035*D+.393*c(t),u+.463,z+.393*s(t),.085,.014,.078,-t)
   }
  }else for(let e of [-.18,.2])box(dark,x+e,u+.459,z,.014,.013,.958)
 }
 if(lut){
  for(const d of [-1,1]){
   const x=d*4.02
   box(grey,x,h+.217,0,2.67,.421,1.427)
   box(light,x,h+.434,0,2.71,.052,1.465)
   for(let sign of [-1,1]){
    for(let i=0;i<7;i++){
     box(steel,x+d*(1.36+i*.081),h+.395-i*.054,.44*sign,.094,.037,.31)
    }
    for(let j=0;j<10;j++)box(rail,x-1.25+j*.272,h+.54,sign*.732,.022,.2,.023)
    for(let y of [.50,.555,.611])box(light,x,h+y,sign*.729,2.54,.015,.017)
    for(let j=0;j<5;j++)box(grey,x+.208+j*.022,h+.045+j*.073,.745*sign,.281,.04,.085)
   }
  }
 }
 if(!small){
  // Casemates, their shields and recessed broadside positions.
  const count=lut||kon?7:6
  for(let d of [-1,1])for(let i=0;i<count;i++){
   const x=(i-(count-1)/2)*(kon?1.09:1.29),z=d*(width(x)-.101),y=H(x)
   box(rail,x,y-.19,z,.53,.36,.247)
   cy(dark,x,y-.171,z+.06*d,.185,.274,10)
   cy(grey,x,y-.18,z+.085*d,.171,.226,10)
   rod(dark,x,y-.158,z+.09*d,x+Math.sign(x)*.27,y-.14,z+.617*d,.06)
  }
 }else for(const x of [-4.04,-2.76,-1.46,1.2,4.06])for(const d of [-1,1]){
  const z=d*.61*width(x);cy(rail,x,h+.1,z,.144,.19,8)
  box(steel,x,h+.23,z,.214,.214,.28)
  rod(dark,x,h+.24,z,x+.45*Math.sign(x),h+.24,z+d*.28,.041)
 }
 function railRun(x,y,z,len){
  for(let i=0;i<=6;i++)box(rail,x+len*(i/6-.5),y+.083,z,.02,.183,.022)
  for(let j of [.051,.104,.166])box(j>.15?light:grey,x,y+j,z,len,.016,.022)
 }
 function ladder(x,y,z,k,dy,run=0){
  for(let j of [-1,1])rod(steel,x+j*.087,y,z,x+j*.087+run,y+dy,z,.028)
  for(let i=0;i<k;i++)box(light,x+run*i/k,y+i*dy/k,z,.18,.025,.026)
 }
 for(let d of [-1,1]){
  for(let X of [-3.62,3.34]){
   const x=X*dx,z=d*(width(x)+.034)
   ladder(x,h-.61*dx,z,8,.61*dx,.46*dx)
   box(rail,x,h-.62*dx,z,.32,.044,.21)
  }
 }
 // Navigation bridge, armoured control positions, wings, mast heads, searchlights.
 for(let forward of [true,false]){
  const x=forward?q.bridge:q.aft,y=H(x),D=forward?-1:1,scale=dx
  const bh=(forward?1.13:.87)*scale
  box(grey,x,y+bh/2,0,1.17*scale,bh,1.42*scale)
  box(steel,x,y+bh,0,1.25*scale,.09,1.89*scale)
  cy(rail,x+D*.56*scale,y+.42*scale,0,.40*scale,.84*scale,16)
  cy(steel,x+D*.56*scale,y+.87*scale,0,.43*scale,.106,16)
  box(dark,x,y+bh+.166,0,.82*scale,.277,1.23*scale)
  for(let j=-3;j<=3;j++)box(0x558699,x+D*.413*scale,y+bh+.172,j*.167*scale,.019,.191,.128*scale)
  box(light,x,y+bh+.345,0,1*scale,.086,1.48*scale)
  for(let sign of [-1,1]){
   for(let j=-2;j<=2;j++)box(0x618b9a,x+j*.154*scale,y+bh+.16,sign*.617*scale,.114*scale,.18,.023)
   railRun(x,y+bh+.042,sign*.93*scale,1.24*scale)
   ladder(x-.39*scale,y,.738*sign*scale,10,bh)
   for(let j=0;j<5;j++)cy(dark,x-.46*scale+j*.208*scale,y+bh*.53,.711*sign*scale,.046*scale,.042,10,1,0,pi/2)
   cy(rail,x-.38*scale,y+bh+.22,sign*.773*scale,.058,.31)
   cy(dark,x-.38*scale,y+bh+.413,sign*.773*scale,.141,.20,12,1,pi/2)
   cy(cream,x-.49*scale,y+bh+.413,sign*.773*scale,.11,.027,12,1,pi/2)
  }
  const X=x-D*.17*scale,Y=y+(forward?4.48:3.93)*scale,mid=y+bh+.41
  cy(dark,X,(Y+mid)/2,0,.06,Y-mid,9,.4)
  cy(rail,X,mid+.18,0,.23,.2)
  box(dark,X,mid+.337,0,.087,.109,.75)
  for(let j of [-1,1]){
   cy(light,X,mid+.34,j*.391,.095,.13,10,1,0,pi/2)
   thin(black,X,Y-.18,0,x+.185*D,y+bh,j*.858*scale)
   thin(black,X,Y-.33,0,x+.81*D*scale,y,j*.965*scale)
   thin(black,X,Y-.41,0,X,Y-.89,j*1.29*scale)
   thin(black,X,Y-.89,1.29*j*scale,x-.41*D,y+bh,j*.857*scale)
  }
  box(dark,X,Y-.89,0,.055,.042,2.58*scale)
  box(rail,X,Y-.62,0,.045,.045,1.84*scale)
 }
 for(let a of [-.45,0,.45])thin(dark,q.bridge+.17*dx,H(q.bridge,4.48*dx-.18-Math.abs(a)),a,q.aft-.17*dx,H(q.aft,3.93*dx-.18-Math.abs(a)),a)
 for(let x of q.stacks){
  const radius=(small?.27:.502),y=H(x),height=(small?2.05:2.55),w=radius*.763
  box(grey,x,y+.265,0,1.246*dx,.534,1.56*dx)
  disc(steel,x,y+height/2,0,radius,height,w)
  for(let j of [.6,1.1,1.6,2.1])if(j<height)disc(rail,x,y+j,0,radius+.018,.032,w+.018)
  disc(dark,x,y+height-.085,0,radius+.017,.19,w+.017)
  disc(black,x,y+height+.011,0,radius,.025,w)
  for(let j=-3;j<=3;j++)box(rail,x+j*radius*.26,y+height+.038,0,.019,.033,1.97*w*Math.sqrt(1-(j*.26)**2))
  for(let j of [-1,1]){
   box(rail,x,y+height+.049,w*j*.35,1.86*radius,.019,.019)
   rod(light,x+.31*dx,y+.4,w*j*.93,x+.31*dx,y+height*.93,w*j*.93,.054)
   cy(dark,x-.1,y+1,w*j*1.22,.13*dx,.23,10,1,0,pi/2)
   cy(cream,x-.1,y+1,w*j*1.42,.101*dx,.025,10,1,0,pi/2)
  }
 }
 if(!small){
  const boat=(x,z,Y,l,w)=>{
   for(let i=-5;i<=5;i++){
    let d=w*(1-.71*(i/5)**2)
    box(rail,x+l*i/11,Y,z,l/11+.005,.149,d)
    box(cream,x+l*i/11,Y+.075,z,l/11+.007,.059,d+.02)
    box(i%2?wood:0x6a4936,x+l*i/11,Y+.111,z,l/11,.021,d*.801)
   }
  }
  for(const d of [-1,1]){
   const z=d*(sey?.28:kon?.86:.66),y=h+(sey?.89:.62)
   box(steel,.04,y-.15,z,2.57,.097,.675)
   for(let i of [-1,1])box(grey,i*.78,h+.21,z,.14,.51,.18)
   boat(-.15,z,y,1.656,.348)
   if(lut){boat(.27,d*.235,y,1.36,.327);boat(.5,d*1.02,y-.33,1.13,.285)}
   if(!sey)railRun(.024,y-.13,d*1.04,2.59)
   const a=d*1.077
   cy(rail,.933,h+.63,a,.079,1.26)
   rod(steel,.933,h+1.16,a,-.13,h+1.023,a,.078)
   thin(black,.933,h+1.43,a,-.13,h+1.023,a)
   thin(dark,-.13,h+1.023,a,-.13,h+.486,a)
  }
 }
 for(let j of [.707,.787,.867]){
  const x=L*j
  box(rail,x,H(x,.042),0,.553,.094,.293);box(light,x,H(x,.108),0,.57,.029,.311)
 }
 function ensign(x,y,height,dir,navy){
  cy(dark,x,y+height/2,0,.022,height,9)
  flush?.()
  for(let i=0;i<12;i++)for(let j=0;j<6;j++){
   let col=navy?(j===2||i===4?black:white):[black,white,red][j>>1]
   if(navy&&j<2&&i<4)col=j?red:dark
   box(col,x+dir*(i+.5)*.053,y+height-(j+.5)*.057+.043*s(i*.47),.077*s(.61*i),.056,.06,.049)
  }
  if(flush&&ensigns){flush();const cloth=g.children.at(-1);ensigns.push([cloth,cloth.instanceColor.array.slice()])}
 }
 ensign(L*.967,h,1.06,-1,true);ensign(-L*.977,top(-L*.977),.78,1,false)
 if(lut)ensign(q.aft-.17,h+3.27,.64,-1,true)
 end()
 return g
}
let viewer
function modelStage(){
 const canvas=document.createElement('canvas')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'})
 renderer.setSize(1120,580,false)
 const studio=new T.Scene(),lens=new T.OrthographicCamera(-12,12,6,-6,.01,140)
 const key=new T.DirectionalLight(0xffedd5,2.1),fill=new T.DirectionalLight(0xc4e0ff,.84)
 key.position.set(3,11,-8);fill.position.set(-4,5,7);studio.add(key,fill,new T.HemisphereLight(0xd8eeff,0xb5b4cc,1.68))
 const objects={}
 return (name,group)=>{
  for(const obj of Object.values(objects))obj.visible=false
  const model=objects[name]??=group.clone()
  model.visible=true;studio.add(model)
  const render=(yaw,pitch,zoom,x,y)=>{
   const span=ships[name].len*.539/zoom,ht=span*580/1120
   Object.assign(lens,{left:-span,right:span,top:ht,bottom:-ht})
   lens.position.set(x+50*s(yaw)*c(pitch),y+50*s(pitch),50*c(yaw)*c(pitch))
   lens.lookAt(x,y,0);lens.updateProjectionMatrix();renderer.render(studio,lens)
  }
  return {canvas,render,project:point=>point.clone().project(lens)}
 }
}
export function inspectShip(name,group,{show,btn,add,back,board,onDeck,date}){
 const q=ships[name]
 show('SMS '+name,'anchor','<small><span>Ship study</span> / <span>'+q.type+'</span> · <span>'+q.guns+'</span></small>',true)
 document.getElementById('modal').classList.add('yardView')
 const mount=add('<div class="yardStage"></div>'),{canvas,render,project}=(viewer??=modelStage())(name,group)
 mount.append(canvas)
 canvas.setAttribute('aria-label','3D model of SMS '+name+' · drag to rotate')
 const desc=add('<div class="shipDesc"><b></b><span></span></div>')
 const actions=add('<div class="yardButtons"></div>'),range=add('<label class="yardScale">Magnification <input type="range" min="0.82" max="5.0" step=".01"></label>').querySelector('input')
 let yaw,pitch,zoom,x,y,drag,chosen
 const zh=document.documentElement.lang==='zh-CN'
 const scale=name==='Stettin'?.74:1
 const marks=[
  [q.bridge,2.16*scale,'舰桥','Bridge'],
  [q.stacks.at(-1),3.17*scale,'后烟囱','Aft funnel'],
  ...(q.t.length?[[q.t[0][0],1.16,'前主炮','Fore guns'],[q.t.at(-1)[0],1.13,'后主炮','Aft guns']]:[]),
  [-q.len*.47,.82*scale,'舰艏','Bow'],[q.len*.47,.78*scale,'舰艉','Stern']
 ].map(([xx,yy,cn,en])=>{
  const label=document.createElement('span')
  label.className='yardPin noTranslate'
  label.textContent=zh?cn:en
  mount.append(label)
  return {label,point:new T.Vector3(xx,yy,0)}
 })
 let visible=true
 function draw(){
  render(yaw,pitch,zoom,x,y)
  const w=canvas.clientWidth,h=canvas.clientHeight,placed=[]
  for(const {point,label} of marks){
   const a=project(point),u=w*(1+a.x)/2,v=h*(1-a.y)/2
   label.hidden=true
   if(!visible||u<3||v<3||u>w-3||v>h-3)continue
   label.hidden=false
   const width=label.offsetWidth,height=label.offsetHeight,left=Math.max(2,Math.min(w-width-2,u-width/2))
   const offset=[-height-19,19,-height-45,45].find(d=>v+d>=1&&v+d+height<h&&placed.every(([l,r,t,b])=>left+width+3<l||left>r+3||v+d+height+3<t||v+d>b+3))
   if(offset===undefined){label.hidden=true;continue}
   placed.push([left,left+width,v+offset,v+offset+height])
   label.style.cssText='left:'+left+'px;top:'+(v+offset)+'px;--pin-x:'+(u-left)+'px;--pin-y:'+(-offset)+'px;--stem:'+(offset>0?offset:-offset-height)+'px'
   label.classList.toggle('lower',offset>0)
  }
 }
 const toggle=btn(zh?'部位标注':'Part labels',()=>{visible=!visible;toggle.setAttribute('aria-pressed',visible);draw()})
 toggle.setAttribute('aria-pressed','true')
 if(typeof ResizeObserver!=='undefined'){
  const observer=new ResizeObserver(()=>{if(mount.isConnected&&canvas.parentNode===mount)draw();else observer.disconnect()})
  observer.observe(canvas)
 }
 const choose=(button,a,b,m,X,Y,label,note)=>{
  chosen?.classList.remove('chosen');chosen=button;chosen.classList.add('chosen')
  yaw=a;pitch=b;zoom=m;range.value=m;x=X;y=Y
  desc.firstElementChild.textContent=label
  desc.lastElementChild.textContent=note
  draw()
 }
 const fittings=[
  ['Full hull',2.47,.52,1.03,0,q.len*.062,'Overall view',q.note],
  ['Profile',0,.072,.995,0,q.len*.085,'Broadside','The red lower hull, screws and rudder are visible below the waterline.'],
  ['From above',Math.PI,1.561,.986,0,.75,'Deck plan','The bow points to the right. Follow the boat stowage and the open runs of planking.'],
  ['Bridge',-.73,.31,2.39,q.bridge,q.len*.106,'Navigation bridge','Look for the bridge wings, searchlights, rangefinder and yardarms.'],
  ['Boats',2.48,.795,2.56,0,q.len*.078,'Amidships',name==='Stettin'?'Three narrow uptakes are visible between the masts.':'Look down between the funnels to see the boat cradles and davits.'],
  ['Stern',2.56,.392,2.27,q.len*.295,q.len*.058,'Quarterdeck',name==='Lützow'?'The raised after turret carries a white recognition ring. The ensign flies at the stern.':'Inspect the after gun positions, deck fittings and the ensign.']
 ]
 for(let [label,...rest] of fittings){
  if(name==='Stettin'&&label==='Boats')label='Funnels'
  const b=btn(label,()=>choose(b,...rest),'',false,actions)
  if(!chosen)choose(b,...rest)
 }
 range.oninput=()=>{zoom=+range.value;draw()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
 canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.009;pitch=Math.max(-.45,Math.min(1.565,drag[3]+(e.clientY-drag[1])*.008));draw()}
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 canvas.onwheel=e=>{e.preventDefault();range.value=zoom*Math.exp(-e.deltaY*.0012);range.oninput()}
 add('<small>Drag to turn · Scroll to zoom · Fittings and dimensions are simplified for play.</small>')
 const record=shipRecord(name,date,zh)
 if(record)add(record)
 const row=add('<div class="grid"></div>')
 btn(onDeck?'Deck plan':'Harbour map',back,'M',false,row)
 if(!onDeck)btn('Board ship',board,'V',false,row)
}
