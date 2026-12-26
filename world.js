
import {repairAt} from './harbour81.js'
import {era} from './era.js'
import {stadt} from './stadt.js'
import {navalRole} from './companions.js'
import {makeShip,inspectShip} from './shipyard.js'
import {makeDeck} from './deck.js'
import {moorings,townFest} from './quarterdeck.js'
import * as T from './three.js'
import {paper,actor} from './art.js'
import {laundryArt,laundrySpot} from './laundry.js'
const V=T.Vector3,pi=Math.PI,s=Math.sin,k=Math.cos
let seed=111
function r(){seed=(seed*16807)%2147483647;return seed/2147483647}
const pick=a=>a[Math.floor(r()*a.length)]
const iron=0x283849,metal=0x526170,black=0x1f2836,brass=0xd69843,light=0xffdd8a,oak=0xa46036,wood=0x6b3928,pine=0xd99752,cream=0xffe8bd,limestone=0xd7bc98,brick=0xaa4a35,green=0x295541
export function build(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-10,10,6,-6,.5,165)
 renderer.setClearColor(0xaddfed);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.BasicShadowMap
 scene.fog=new T.Fog(0xa3d9ec,48,78)
 const sun=new T.DirectionalLight(0xffebc2,2.32),ambi=new T.HemisphereLight(0xe6f1ff,0xffb4a0,1.82)
 scene.add(ambi,sun,sun.target);sun.position.set(-19,28,-9);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:.1,far:124});sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.018;sun.shadow.bias=-.00032
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 const cube=new T.BoxGeometry(1,1,1),mat=new T.MeshLambertMaterial(),m=new T.Object3D(),geom={},batches=new Map(),cutaways=[],walls=[],birds=[],lights=[],wave=[],actors=[],signs=[]
 const marketFronts=[],wreaths=[],seasonalTrees=[],seasonalPlants=[],winterGroups=[]
 let group=scene
 function shape(geo,col,x,y,z,w,h,d,rot=0,rz=0,rx=0){
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(rx,rot,rz);m.updateMatrix()
  if(!batches.has(geo))batches.set(geo,[])
  batches.get(geo).push([m.matrix.clone(),col])
 }
 function box(col,x,y,z,w,h,d,rot,rz,rx){shape(cube,col,x,y,z,w,h,d,rot,rz,rx)}
 function cy(col,x,y,z,rad,h,n=10,ratio=1,rz=0,rx=0){
  let id=n+'-'+ratio
  shape(geom[id]??=new T.CylinderGeometry(ratio,1,1,n),col,x,y,z,rad,h,rad,0,rz,rx)
 }
 function rod(col,x,y,z,X,Y,Z,w=.04){
  let a=new V(X-x,Y-y,Z-z),b=new T.Quaternion().setFromUnitVectors(new V(0,1,0),a.clone().normalize()),e=new T.Euler().setFromQuaternion(b)
  box(col,(x+X)/2,(y+Y)/2,(z+Z)/2,w,a.length()+.015,w,e.y,e.z,e.x)
 }
 function flush(dynamic=false){
  for(let [geo,arr] of batches){
   let ob=new T.InstancedMesh(geo,mat,arr.length)
   arr.forEach(([mx,col],i)=>{ob.setMatrixAt(i,mx);ob.setColorAt(i,new T.Color(col))})
   ob.receiveShadow=true;ob.castShadow=!dynamic;group.add(ob)
  }batches.clear()
 }
 function section(x,z,yaw=0){flush();group=new T.Group();group.position.set(x,0,z);group.rotation.y=yaw;scene.add(group);return group}
 function end(d=false){flush(d);group=scene}
 function wall(x,z,w,d){walls.push([x-w/2,z-d/2,x+w/2,z+d/2])}
 function tex(canvas){let t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;return t}
 function plane(image,x,y,z,w,h,yaw=0,flat=false,repeat=1,rep2=1){
  let map=tex(image);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(repeat,rep2)
  let mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map,alphaTest:.4}))
  mesh.rotation.set(flat?-pi/2:0,yaw,0);mesh.position.set(x,y,z);mesh.receiveShadow=true;group.add(mesh);return mesh
 }
 function text(str,x,y,z,w,h,bg='#472d27',fg='#ffe8ac',rot=0){
  let {c,g,b}=paper(Math.round(w*46),Math.round(h*46));b(bg,0,0,c.width,c.height);b(fg,1,1,c.width-2,1);b(fg,1,c.height-2,c.width-2,1)
  g.fillStyle=fg;g.font='bold '+Math.round(c.height*.78)+'px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(str,c.width/2,c.height*.53,c.width-9)
  return plane(c,x,y,z,w,h,rot)
 }
 function tile(type){
  const {c,b,g}=paper(256)
  let [a,h,base,pal]=type=='stone'?[16,8,'#a38877',['#c9b195','#cebaa2','#d3bda2','#d9c4a7','#cbb49d','#c8ac93','#ddc6ac']]:type=='brick'?[16,8,'#653134',['#a24333','#b14d37','#c55d3d','#a64835','#b4553a','#923932']]:[32,8,'#794734',['#ad6438','#b87348','#bc7845','#c68150']]
  b(base,0,0,256,256)
  for(let j=0;j<256/h;j++)for(let i=-1;i<=256/a;i++){
   let x=i*a+j%2*a/2,y=j*h,w=a-1,H=h-1
   b(pick(pal),x,y,w,H)
   b('#ffffff2e',x+1,y,w-2);b('#ffffff20',x,y+1,1,H-2);b('#431c2418',x+1,y+H-1,w-1)
   if(type=='stone'){b(base,x,y);b(base,x+w-1,y+H-1)}
   for(let f=0;f<6;f++) b(r()<.5?'#fff6cf20':'#52253512',x+1+r()*(w-4),y+1+r()*(H-3),1+r()*(type=='plank'?5:1))
  }
  return c
 }
 const stone=tile('stone'),bricktex=tile('brick'),planks=tile('plank')
 // quay and street
 box(0x725445,0,-.75,13.5,70,1.4,35)
 plane(stone,0,0,13.5,70,35,0,true,8,4)
 for(let i=-35;i<35;i++){
  box(pick([0xe6d2af,0xc9b396,0xe0c099]),i+.5,.03,-3.74,.985,.15,.52)
  box(0x937363,i+.5,-.42,-4,.97,.67,.19)
  for(let z of [3.4,6.3])box(0xe3cba9,i+.5,.026,z,.983,.055,.29)
  if(i%3==0){box(wood,i,-.5,-4.12,.3,1.5,.28);box(iron,i,.09,-4.12,.32,.15,.3)}
 }
 for(let z of [4.2,5.5]){
  box(0x78675c,0,.012,z,69,.03,.21);box(metal,0,.04,z,69,.055,.09);box(0xc3cada,0,.071,z,69,.012,.07)
 }
 for(let i=0;i<320;i++){let x=r()*68-34,z=r()*22-3;box(pick([0x9c7d62,0xffdb95,0xb3a38b,0x978c66]),x,.021,z,r()*.12+.03,.012,.035,r()*3)}
 for(let [x,len] of [[-16,12],[18,14]]){
  plane(planks,x,.04,-4-len/2,4.8,len,0,true,1,len/5)
  box(wood,x,-.25,-4-len/2,4.8,.55,len)
  for(let j=1;j<=len;j+=2)for(let d of [-2.25,2.25]){cy(wood,x+d,-.17,-4-j,.17,1.5);cy(pine,x+d,.6,-4-j,.16,.035);cy(iron,x+d,.41,-4-j,.18,.15)}
 }
 const water=new T.Mesh(new T.PlaneGeometry(380,380),new T.ShaderMaterial({uniforms:{basin:{value:0},time:{value:0},dusk:{value:0},rays:{value:0},west:{value:-1},eye:{value:0}},vertexShader:`varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
 varying vec3 wp;uniform float basin;uniform float time;uniform float dusk;uniform float rays;uniform float west;uniform float eye;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
 void main(){
 vec2 p=floor(wp.xz*28.)/28.;float t=time*.52;
 float d=noise(p*vec2(1.1,5.)+vec2(t,.25*t))*.6+noise(p*vec2(2.,12.)-vec2(.8*t,.3*t))*.4;
 float q=noise(p*vec2(.38,1.2)-vec2(.14*t,.2*t));
 float sh=1.-smoothstep(-1.5,1.,abs(p.x+1.)*.11+abs(p.y+10.)-3.3+d*1.25);
 sh=max(sh,smoothstep(-5.8,-3.9,p.y+d*.51));
 vec3 base=mix(vec3(.09,.40,.57),vec3(.24,.79,.81),floor((q*.53+d*.47)*7.)/7.);
 base=mix(base,vec3(.065,.25,.41),sh*.69);
 if(d>.63)base+=vec3(.11,.135,.125);
 if(d>.72)base+=vec3(.21,.2,.17);
 if(d>.81)base=vec3(1.,1.,.9);
 if(p.y>-4.56-.22*d && d>.35)base+=.24;
 if(basin>0.5){
   vec3 tone=basin<1.5?vec3(.11,.30,.43):basin<2.5?vec3(.13,.39,.41):vec3(.22,.34,.41);
   base=mix(base,tone,.52)+step(.71,d)*.14;
 }
 // Broken streaks of light follow the ripple rows rather than the screen.
 base=mix(base,base*vec3(.45,.46,.68)+vec3(.04,.02,.1),dusk);
 float streak=abs(p.x+west*(p.y-eye)*.72+3.1*(q-.5)+1.7*(d-.5));
 float band=(1.-smoothstep(0.,9.,streak))*.54+(1.-smoothstep(.5,3.4,streak))*.46;
 base=mix(base,vec3(.58,.30,.33),rays*(.3+.36*band));
 base=mix(base,vec3(1.,.72,.40)+.19*step(.68,d),rays*band*(.26+.46*step(.50,d)+.28*step(.61,d)));
 gl_FragColor=vec4(base,1.);}`}))
 water.rotation.x=-pi/2;water.position.set(0,-.72,0);scene.add(water)
 function bollard(x,z){
  cy(black,x,.1,z,.31,.17);cy(metal,x,.32,z,.18,.39);cy(black,x,.54,z,.24,.12);cy(0x5b6062,x,.605,z,.21,.04)
 }
 for(let x=-33;x<=33;x+=3)if(Math.abs(x+16)>2.5&&Math.abs(x-18)>2.5)bollard(x,-3.57)
 for(let x=-33;x<=30;x+=3)if(Math.abs(x+14.5)>4&&Math.abs(x-16.5)>4&&Math.abs(x+3)>1){
  for(let j=0;j<9;j++)rod(iron,x+j/3,.46-.29*s(j*pi/9),-3.52,x+(j+1)/3,.46-.29*s((j+1)*pi/9),-3.52,.044)
 }
 function crate(x,z,a=1,y=0){
  let h=a*.88;box(oak,x,y+h/2,z,a,h,a)
  for(let d of [-1,1]){
   for(let i of [-.41,.41]){
    box(pine,x+i*a,y+h/2,z+d*a*.5,.11,h,.08);box(pine,x+d*a*.5,y+h/2,z+i*a,.08,h,.11)
    box(pine,x,y+h*.5+i*h,z+d*a*.5,a,.09,.08);box(pine,x+d*a*.5,y+h*.5+i*h,z,.08,.09,a)
    box(pine,x+i*a,y+h,z,.11,.07,a)
   }
   rod(pine,x-a*.39,y+.07,z+d*a*.5,x+a*.39,y+h-.06,z+d*a*.5,.088)
   rod(pine,x+d*a*.5,y+.06,z-a*.4,x+d*a*.5,y+h-.06,z+a*.4,.085)
   for(let i=-1;i<2;i++)box(wood,x,y+h+.005,z+i*a*.24,a,.02,.02)
  }
  if(y==0)wall(x,z,a,a)
 }
 function barrel(x,z,a=1){
  cy(oak,x,.49*a,z,.4*a,.96*a,12);cy(pine,x,.98*a,z,.38*a,.04,12)
  for(let h of [.1,.29,.76,.95])cy(iron,x,h*a,z,.414*a,.077,12)
  wall(x,z,.68*a,.68*a)
 }
 function bench(x,z){
  for(let i=0;i<4;i++)box(i%2?pine:oak,x,.335,z-.28+i*.18,2.35,.105,.155)
  for(let i=0;i<3;i++)box(i==2?pine:oak,x,.54+i*.18,z-.33,2.35,.145,.105)
  for(let dx of [-.92,.92]){
   for(let j of [-.28,.21])box(iron,x+dx,.151,z+j,.11,.302,.115)
   box(iron,x+dx,.64,z-.39,.09,.7,.11);box(iron,x+dx,.57,z,.09,.09,.67);box(iron,x+dx,.44,z+.24,.09,.29,.09)
  }wall(x,z,2.32,.7)
 }
 function lamp(x,z){
  const parent=group,post=layer(parent)
  cy(iron,x,.19,z,.23,.38,8,.82);cy(black,x,.48,z,.15,.27,8,.8);cy(iron,x,1.66,z,.078,2.4,8,.75)
  for(let h of [.44,.63,2.48,2.69])cy(brass,x,h,z,.11,.07,8)
  box(black,x,2.87,z,.47,.1,.47);box(light,x,3.21,z,.36,.62,.36)
  let bulb=new T.Mesh(new T.BoxGeometry(.369,.59,.369),new T.MeshBasicMaterial({color:0xffefab}));bulb.position.set(x,3.21,z);post.add(bulb);lights.push(bulb)
  const wreath=layer(post);wreaths.push(wreath);wreath.visible=false
  for(let a=0;a<14;a++){const t=a*pi/7;box(a%2?0x21422d:0x366142,x+.36*k(t),2.08+.36*s(t),z+.11,.21,.21,.19,t)}
  for(let side of [-1,1])box(0xa4312a,x+side*.12,1.78,z+.24,.23,.16,.1,0,side*.4)
  box(brass,x,1.77,z+.29,.12,.13,.08);unlayer(post)
  for(let i of [-1,1])for(let j of [-1,1])box(iron,x+i*.2,3.19,z+j*.2,.05,.65,.05)
  box(black,x,3.56,z,.63,.11,.63);cy(iron,x,3.74,z,.45,.32,4,.15);cy(brass,x,3.97,z,.065,.19,6);wall(x,z,.32,.32);unlayer(parent);cutaways.push([post,x,z,.33,4.11])
 }
 function bush(x,y,z,w,h,d,palette,amt){
  for(let i=0;i<amt;i++){
   let a=r()*6.28,m=Math.sqrt(r()),X=k(a)*m,Z=s(a)*m,H=Math.sqrt(1-m*m)*(r()*.94+.12),f=.08+r()*.3
   box(palette[Math.min(palette.length-1,Math.floor(Math.max(0,H*.79-.12*X+r()*.32-.1)*palette.length))],x+X*w*.47,y+h*H*.8,z+Z*d*.47,f*w*.82,h*(.26+r()*.19),f*d*.82,r()*.3)
  }
 }
 const leaves=[0x20483a,0x356134,0x508533,0x80a735,0xb1c649]
 function layer(parent=group){flush();const child=new T.Group();parent.add(child);group=child;return child}
 function unlayer(parent){flush();group=parent}
 function flowers(x,z,w,d,y=.34){
  box(0x91492c,x,y-.17,z,w,.34,d);box(0xbf613c,x,y-.08,z,w+.06,.11,d+.05)
  const parent=group,plant=layer(parent)
  bush(x,y+.06,z,w,.34,d,leaves,38)
  for(let j=0;j<22;j++)box(pick([0xff5061,0xffc84b,0xfff6bb,0xe23d40]),x+(r()-.5)*w,y+.26+r()*.18,z+(r()-.5)*d,.105,.14,.11)
  unlayer(parent);seasonalPlants.push(plant)
  const snow=layer(parent);box(0xe3e9e7,x,y+.02,z,w+.04,.08,d+.05);unlayer(parent);winterGroups.push(snow)
 }
 function tree(x,z,a=1){
  let t=section(x,z);t.scale.setScalar(a)
  box(wood,0,1.4,0,.39,2.8,.38);box(oak,-.19,1.3,.05,.06,2.6,.17)
  const branches=[]
  for(let i=0;i<8;i++){let A=i*2.4,X=k(A)*.97,Z=s(A)*.92,H=2.77+r()*.93;rod(wood,0,1.57,0,X,H,Z,.17);branches.push([X,H,Z]);rod(wood,X*.7,H-.4,Z*.7,X*1.35,H+.3,Z*1.2,.07)}
  const canopy=layer(t)
  for(let [X,H,Z] of branches)bush(X,H,Z,2.32,1.5,2.1,leaves,68)
  bush(-.13,4.09,0,2.78,1.57,2.57,leaves,124)
  unlayer(t)
  const color=new T.Color(),meshes=canopy.children.filter(m=>m.isInstancedMesh).map(m=>({m,index:Array.from({length:m.count},(_,i)=>{m.getColorAt(i,color);let j=leaves.indexOf(color.getHex());return j<0?2:j})}))
  seasonalTrees.push({canopy,meshes})
  // Spring blossom clusters and winter snow sit on the branches, not on new hair-like overlays.
  const blossom=layer(t)
  for(let i=0;i<30;i++){const [X,H,Z]=branches[i%8];box(i%3===0?0xffe6bf:0xf2ceb7,X+(r()-.5)*1.3,H+.35+r()*.6,Z+(r()-.5)*1.3,.17,.13,.14)}
  unlayer(t);seasonalTrees.at(-1).blossom=blossom
  const snow=layer(t)
  for(const [X,H,Z] of branches)box(0xe6edec,X*.65,H-.11,Z*.65,.31,.075,.16,.2)
  unlayer(t);winterGroups.push(snow)
  end();wall(x,z,.62,.62);cutaways.push([t,x,z,1.8*a,5.3*a])
 }
 // shop fronts: local positive z faces out
 const streetDamage=[]
 function shop(x,z,w,name,col,angle=0,stories=2){
  let house=section(x,z,angle),h=stories*3.35+.2,d=6
  if(angle&&x>=-32)marketFronts.push(house)
  box(brick,0,h/2,-3,w,h,6)
  plane(bricktex,0,h/2,.01,w,h,0,false,w/6,h/6)
  for(let a of [-1,1])plane(bricktex,a*(w/2+.01),h/2,-3,6,h,a*pi/2,false,1,h/6)
  for(let y of [.18,3.56,h-.19,h]){box(limestone,0,y,-3,w+.17,.19,6.22);box(0x9f6345,0,y-.13,-3,w+.18,.07,6.2)}
  for(let i of [-1,1])for(let y=.48;y<h-.26;y+=.39)box(limestone,i*(w/2-.15),y,.04,(Math.round(y*3)%2?.48:.29),.34,.2)
  function win(X,Y,W,H,door=false){
   box(0x63302b,X,Y,.09,W+.24,H+.25,.16);box(cream,X,Y,.17,W+.12,H+.15,.1);box(door?wood:0x234158,X,Y,.24,W,H,.08)
   let pane=door?H*.57:H*.9
   for(let i of [-1,1]){
    box(0x437282,X+i*W*.23,Y+H*.47-pane*.5,.292,W*.415,pane,.04)
    box(0x213648,X+i*W*.23,Y+H*.45-pane*.285,.317,W*.415,pane*.53,.025)
    box(0xffca76,X+i*W*.23,Y+H*.4-pane*.74,.318,W*.38,pane*.17,.022)
   }
   box(cream,X,Y+H*.22,.35,W,.056,.055);box(limestone,X,Y-H*.5-.08,.19,W+.36,.15,.49)
   if(door)box(brass,X+W*.34,1.15,.33,.07,.21,.09)
  }
  for(let j=1;j<stories;j++)for(let i=-1;i<=1;i++){win(i*w*.302,j*3.33+1.68,1.18,1.94);if(j==1)flowers(i*w*.302,.45,1.25,.34,3.95)}
  for(let i of [-1,1])win(i*w*.306,1.49,w*.24,1.97)
  win(0,1.31,1.3,2.56,true)
  box(wood,0,3.75,.24,w*.77,.79,.27);text(name,0,3.74,.39,w*.74,.7,'#492824','#ffe2a0')
  const closed=['Café Möwe','Buchhandlung','Bäckerei','Musikalien','Andenken','Konditorei','Bücher'].includes(name)
  const fabric=layer(house)
  for(let i=0;i<17;i++){
   let C=i%2?cream:col,X=(i-8)*w*.053
   box(C,X,3.01,.89,w*.053+.002,.12,1.57,0,0,.364);box(C,X,2.57,1.605,w*.053,.34,.085);box(C,X,2.39,1.605,w*.046,.11,.08)
  }
  unlayer(house)
  if(closed){
   const damage=layer(house)
   for(let j of [-1,0,1]){
    for(let i=0;i<8;i++)box(i%2?0x473e38:0x584d43,j*w*.306,.57+i*.236,.412,j?w*.25:1.35,.226,.072)
    box(0x87705c,j*w*.306,1.41,.51,j?2.22:1.78,.19,.09,0,j?.43*j:-.52)
   }
   box(0xb3a48a,.1,1.43,.58,.61,.79,.05,0,.11)
   for(let i=0;i<4;i++)box(0x403b36,.1,1.65-i*.11,.62,.4,.034,.02,0,.11)
   for(let i=0;i<17;i++){
    if((i+Math.round(w))%7<2)continue
    const torn=i%4===0
    box(i%2?0xaca18b:col,(i-8)*w*.053,torn?2.66:3,torn?.63:.88,w*.053,.12,1.55,0,0,torn?1.1:.39)
   }
   unlayer(house);damage.visible=false;streetDamage.push([fabric,damage])
  }
  for(let i of [-1,1]){box(black,i*w*.425,2.93,.88,.04,.04,1.7,0,0,.4);flowers(i*w*.3,.51,1.76,.5)}
  for(let i=0;i<11;i++)box(i%2?0x434556:0x514f5d,0,h+.18+i*.24,-3,w+.49,.26,6.75-i*.59)
  box(brick,-w*.25,h+2.15,-3,.71,2,.77);box(limestone,-w*.25,h+3.15,-3,.85,.18,.89)
  const roofSnow=layer(house);box(0xe5e9e6,0,h+2.65,-3,w+.36,.1,.65);unlayer(house);winterGroups.push(roofSnow)
  end()
  let mx=x-s(angle)*3,mz=z-k(angle)*3
  cutaways.push([house,mx,mz,Math.max(w,6)*.59,h+3,angle,w]);wall(mx,mz,angle===-pi/2?6:w,angle===-pi/2?w:6)
 }
 shop(6.65,2.6,8.5,'Café Möwe',0xc84836,-pi/2)
 shop(6.65,11,8.2,'Kaiserliche Post',0x245d56,-pi/2,3)
 shop(6.65,19,7.7,'Buchhandlung',0xbd8437,-pi/2)
 for(let j of [0,1,2])shop(15.45+j*8.24,19.3,8.1,['Hotel zur Jade','Seemannshaus','Bäckerei','Apotheke'][j+1],[green,0x434660,0x9b3f35,green][j+1],0)
 for(let i=0;i<5;i++)shop(-6.7-8.15*i,16.8,8,['Musikalien','Andenken','Hotel zur Jade','Konditorei','Bücher'][i],pick([green,0x22497a,0xa1432e]),pi,i%2?3:2)
 for(let x of [-30,-23,-11,-5.65,3.6,14,22,31])lamp(x,-3.13)
 for(let x of [-29,-18,-8,2,17,29])lamp(x,6.98)
 for(let x of [-27,-8.75,15.92,26])bench(x,-2.58)
 bench(-1.4,7.3);bench(16.4,8.2)
 for(let [x,z,a] of [[5.34,-1.79,.83],[-9.26,2.63,1.02],[-3.7,7.73,1],[4.33,8.79,1.1],[-7.6,9.6,1.02],[-20,7.75,1],[-26,2.2,1],[-30,9,1],[15.3,4.5,1],[22,5,1],[21,12,1],[25,11,1],[30,2,1],[-1.35,17.3,1.3],[-13,16,1.2]]) tree(x,z,a)
 for(let [x,z] of [[-5.45,-2.59],[-5.3,2.79],[4.85,6.01],[-14,1.7],[-22,-2.6],[14.4,-.28],[20,1],[28,-2.6],[-31,2],[2.2,16],[-16.95,-11],[19,-9]]){
  crate(x,z);crate(x+.97,z,.83);crate(x+.12,z,.71,.9);barrel(x-.84,z+.18,.91)
 }
 // Stalls on the service lane behind the hotel.
 for(let [x,z,a] of [[-26.17,14.7,1],[-27.16,14.62,.92],[-25.17,14.73,.8],[-27.21,13.71,.7],[-24.46,14.43,.64],[-20,14.95,.82],[-19,15,.94],[-12.2,14,.88],[-11.34,14,.79],[-30,14.48,.69]]){
  crate(x,z,a);if(a<1&&a>.8)crate(x,z,.7,a*.88)
  else if(a<.8){for(let j=0;j<4;j++)cy(j%2?brick:brass,x-.22+j*.14,a*.88+.068,z,.091,.14,6)}
 }
 for(let x of [-27.86,-24.07]){cy(wood,x,1.28,15.27,.055,2.56);wall(x,15.27,.14,.14)}
 for(let i=0;i<10;i++)box(i%2?green:cream,-27.72+i*.395,2.46,15.15,.4,.08,1.69,0,0,-.17)
 for(let x of [-28.4,-17.8,-10.5])barrel(x,14.7)
 const hiddenLaundry=plane(laundryArt(),laundrySpot.x, .893,laundrySpot.z,.31,.232,0,true)
 hiddenLaundry.rotation.z=.16
 const secretRay=new T.Raycaster()
 function hitLaundry(x,y){
  if(!hiddenLaundry.visible)return false
  const rect=canvas.getBoundingClientRect()
  secretRay.setFromCamera(new T.Vector2((x-rect.x)/rect.width*2-1,1-(y-rect.y)/rect.height*2),camera)
  return secretRay.intersectObject(hiddenLaundry,false).length>0
 }
 function showLaundry(visible){hiddenLaundry.visible=visible}
 for(let x of [-8,-3.75,14.5,25]){flowers(x,6.95,1.54,.62);wall(x,6.95,1.54,.62)}

 // Small iron-fenced planting beds and a clearly separated harbour edge.
 function fence(x,z,w,d){
  for(let dir of [-1,1]){
   for(let y of [.31,.79])box(iron,x,y,z+dir*d/2,w,.063,.075)
   for(let i=0;i<=Math.ceil(w/.34);i++){let X=x-w/2+i*w/Math.ceil(w/.34);box(iron,X,.49,z+dir*d/2,.045,.97,.047);cy(iron,X,1.02,z+dir*d/2,.049,.12,4,.1)}
   for(let y of [.31,.79])box(iron,x+dir*w/2,y,z,.075,.063,d)
   for(let i=0;i<=Math.ceil(d/.34);i++){let Z=z-d/2+i*d/Math.ceil(d/.34);box(iron,x+dir*w/2,.49,Z,.047,.97,.045)}
  }
  for(let a of [-1,1])for(let q of [-1,1]){box(iron,x+a*w/2,.51,z+q*d/2,.12,1.02,.12);cy(brass,x+a*w/2,1.04,z+q*d/2,.087,.085,8)}
 }
 for(let [x,z,w,d] of [[-11.4,10.3,3.8,2.25],[12.7,11.5,3.8,2.5],[27.6,10.1,3.8,2.22]]){
  box(0x9d9172,x,.055,z,w+.2,.13,d+.2);box(0x5c774c,x,.14,z,w-.2,.08,d-.2)
  fence(x,z,w,d);wall(x,z,w+.18,d+.18)
  flowers(x-w*.25,z,1.15,.85,.45);flowers(x+w*.25,z,1.15,.85,.45)
 }
 for(let [x,len] of [[-16,12],[18,14]])for(let side of [-1,1]){
  const X=x+side*2.18
  // Avoid the launch's boarding opening along the east edge.
  for(let z=-5.1;z>-4-len+.8;z-=1.8){if(x===18&&side===1&&z>-9&&z<-5)continue
   box(iron,X,.44,z,.12,.9,.12);box(brass,X,.92,z,.15,.08,.15)
   for(let zz=0;zz<7;zz++)rod(iron,X,.54-.12*s(zz*pi/7),z-zz*.257,X,.54-.12*s((zz+1)*pi/7),z-(zz+1)*.257,.035)
  }
 }
 const snowGround=layer(scene)
 for(let i=0;i<126;i++){
  const x=r()*65-32.5,z=i%2===0?7.0+r()*12.4:-2.8+r()*6.0
  if(z>3.5&&z<6.6)continue
  box(pick([0xcbd7d9,0xe4eae7,0xf0f1e8]),x,.037,z,.35+r()*1.25,.035,.18+r()*.67,r()*.2)
 }
 unlayer(scene);winterGroups.push(snowGround)
 // terrace
 box(0xc2ac91,4.86,.012,2.59,2.0,.024,5.5);for(let z=.08;z<5.42;z+=.4)box(0xa18e79,4.86,.028,z,1.97,.012,.035);
 const terraceExtras=[]
 for(let z of [1.1,4.1]){
  if(z>2)terraceExtras.push(section(0,0))
  // Leave room for his knees. Offset the saucer to the right of his place.
  const x=4.86,tz=z<2?z+.11:z,cx=x-.246,cz=tz-.023
  cy(iron,x,.43,tz,.082,.768);cy(wood,x,.825,tz,.54,.11,12);cy(cream,x,.89,tz,.52,.038,12)
  cy(0xf5f3df,cx,.924,cz,.166,.03);cy(whiteTint(),cx,1.013,cz,.095,.15);cy(wood,cx,1.09,cz,.082,.01)
  for(let d of [-.84,.84]){
   if(z<2&&d>0)terraceExtras.push(section(0,0))
   cy(oak,x,.332,z+d,.312,.11);for(let a of [-.19,.19]){box(iron,x+a,.167,z+d,.06,.327,.07);box(wood,x+a,.62,z+d*1.355,.068,.78,.07)}
   box(oak,x,.87,z+d*1.355,.55,.19,.087);if(z<2&&d>0)end()
  }
  wall(x,z,1.05,2.33);if(z>2)end()
 }
 function whiteTint(){return 0xfff7df}
 function menu(x,z,str){box(wood,x,.66,z,1,.99,.16);box(0x273a38,x,.66,z+.1,.89,.86,.07)
  text(str,x,.84,z+.14,.78,.33,'#243832','#ffecbd')
  for(let i=0;i<3;i++)box(cream,x-.1+r()*.12,.39+.086*i,z+.141,.4+r()*.23,.027,.016)
  for(let j of [-.44,.44])for(let a of [-1,1])box(oak,x+j,.57,z-.16+a*.17,.07,1.19,.08,0,0,-a*.3);wall(x,z,.96,.42)}
 terraceExtras.push(section(0,0));menu(4.02,1.9,'Kaffee');end();menu(-22.9,1.69,'Fisch')
 // fishmonger, red letterbox, kiosk and lookout
 for(let X of [-24.7,1.2,23.7]){
  let Z=X==1.2?11.25:1.68
  for(let i=-4;i<=4;i++)box(i%2?cream:X<0?0x397790:0x347358,X+i*.36,2.36,Z,.36,.14,2.06,0,0,.14)
  for(let d of [-1.49,1.49])box(wood,X+d,1.21,Z,.11,2.48,.13)
  box(oak,X,.55,Z,3.22,1,1.36);box(pine,X,1.11,Z,3.31,.12,1.46)
  for(let i=0;i<11;i++){box(X<0?metal:pick([cream,0xe45a2b,0x91b639]),X-1.38+i*.269,1.23,Z+r()*.2,.18,.12,.53);box(cream,X-1.38+i*.269,1.3,Z+.18,.09,.023,.18)}
  wall(X,Z,3.3,1.4)
 }
 box(iron,5.55,.74,9.5,.15,1.52,.15);box(0x194077,5.55,1.4,9.5,.65,.85,.76);box(0x173258,5.55,1.86,9.5,.78,.14,.88)
 box(black,5.21,1.59,9.5,.051,.09,.49);text('POST',5.21,1.33,9.5,.61,.23,'#1a3058','#ffd973',-pi/2)
 wall(5.55,9.5,.67,.77)
 for(let X of [-16,18]){
  let Z=X<0?-15.3:-17.4
  wall(X,Z,.4,.47);cy(iron,X,.72,Z,.096,1.42);cy(brass,X,1.49,Z,.16,1,10,1,0,pi/2);cy(iron,X,1.49,Z-.45,.24,.25,10,1,0,pi/2)
 }
 wall(-19.44,7.34,.24,.24);cy(iron,-19.44,1.5,7.34,.065,3);box(wood,-19.44,2.6,7.34,2.5,.62,.16);text("Straßenbahn",-19.44,2.6,7.43,2.45,.55,"#173e3c","#ffe6a3");text("Straßenbahn",-19.44,2.6,7.25,2.45,.55,"#173e3c","#ffe6a3",pi);
 // twin steel turn bridge
 for(let X of [-32,-28]){
  box(0x486074,X,.04,-18,.28,.34,28)
  for(let i=0;i<=28;i++){box(0x37505c,X,.58,-4-i,.092,1.14,.086);box(0x577383,X,1.15,-4-i,.135,.1,1)}
  for(let z of [-10,-26]){
   for(let d of [-.6,.6])box(0x456171,X,3.5,z+d,.26,7,.22)
   for(let j=0;j<7;j++)rod(0x6e8282,X,j,z-.6,X,j+1,z+.6,.13)
   box(0x3d5963,X,7,z,.4,.26,1.7)
   for(let D of [-1,1]){
    rod(0x48626e,X,6.9,z,X,1,z+D*7,.21)
    for(let i=1;i<7;i++)box(0x385464,X,4-.42*i,z+D*i,.081,6-.84*i,.091)
   }
   box(0x71908c,-30,6.1,z,4.2,.63,.3)
  }
 }
 plane(planks,-30,.09,-18,4,28,0,true,1,5);box(wood,-30,-.16,-18,4,.48,28)
 for(let i of [-.65,.65])box(iron,-30+i,.15,-18,.088,.08,28)
 // Brass caps, riveted tie plates and transverse tram suspension lines.
 for(let Z of [-10,-26]){
  for(let X of [-32,-28]){
   for(let Y of [.4,1.15,2.3,3.62,4.9,6.1,6.96]){
    box(0x385266,X,Y,Z,.35,.2,1.53)
    for(let j of [-1,1])for(let h of [-1,1])box(0x9db1b3,X+j*.18,Y,Z+h*.61,.07,.07,.07)
   }
   cy(0x384d57,X,7.26,Z,.36,.29,8,.75);cy(brass,X,7.47,Z,.16,.23,8,.18)
   for(let D of [-1,1])for(let l=1;l<=6;l++){
    const Y=6.9-l*.84
    rod(0x567a83,X,Y,Z+D*l,X,Y-.95,Z+D*(l-1),.065)
    rod(0x88a1a3,X,6.58-(l-1)*.84,Z+D*(l-1),X,Y-.47,Z+D*l,.06)
   }
  }
  for(let i=0;i<7;i++){
   const X=-31.96+i*.56
   rod(0x385366,X,5.84,Z+.185,X+.58,6.34,Z+.185,.083)
  }
  for(let j of [-1,1])rod(0x466577,-30+j*1.96,4.57,Z,-30+j*.93,5.95,Z,.15)
  box(0x374956,-30,5.18,Z,.041,.67,.045)
  box(0x496171,-30,4.94,Z,.48,.077,.06)
 }
 for(let j of [-1,1])rod(0x685039,-30+j*.18,4.94,-4,-30+j*.18,4.94,-29,.027)
 for(let X of [-32,-28])for(let z=-4;z>-29;z-=2){
  rod(0x567985,X,.22,z,X,1.02,z-1,.052);rod(0x567985,X,1.02,z-1,X,.22,z-2,.052)
 }
 // waterfront cranes and opposite bank
 box(0x6e6e62,0,-.54,-38,110,1.2,16)
 function crane(x,z){
  for(let i of [-1,1])for(let j of [-1,1])rod(iron,x+i*1.4,0,z+j,x+i*.7,3.6,z+j*.66,.2)
  box(metal,x,3.7,z,3,.5,2.6);box(0xc98a37,x+.49,4.67,z,2.39,1.6,1.97);box(iron,x+.42,5.55,z,2.8,.21,2.4)
  for(let i=0;i<2;i++)box(0x345167,x-.31+i*.74,4.92,z+1,.58,.63,.05)
  for(let d of [0,.67])rod(0x9e6231,x-1,4+d,z,x-6,9+d,z,.17)
  for(let i=0;i<10;i++)rod(0xc68840,x-1-.5*i,4+i*.5,z,x-1-.5*i,4.74+i*.5,z,.1)
  rod(iron,x+1.46,5.36,z,x-6,9.7,z,.046);rod(black,x-6,9,z,x-6,4,z,.042);cy(black,x-6,3.83,z,.19,.36)
  if(z>-30)wall(x,z,3.2,2.4)
 }
 crane(28.86,-1.52);crane(-11,-31.8);crane(2,-34);crane(22,-32)
 // The far bank is drawn with the old town.
 // steam launches and harbour guard ship
 function vessel(X,Z,L,D,yaw,large){
  let ship=section(X,Z,yaw),A=large?1:.55
  for(let i=0;i<48;i++){
   let u=(i+.5)/48,x=(u-.5)*L,depth=D*Math.min(1,Math.pow(u*4,.72),Math.pow((1-u)*6,.28))
   box(large?0x546478:0x293344,x,.29*A-.11,0,L/48+.007,2.05*A,depth)
   box(black,x,-.49,0,L/48+.023,.33,depth+.033)
   box(large?0xadb5b5:cream,x,1.26*A-.09,0,L/48+.02,.24,depth+.05)
   box(pick([0xb8875b,0xbc9064,0xc59965]),x,1.38*A-.09,0,L/48+.013,.064,depth-.02)
   for(let j of [-1,1]){
    if(i%2&&depth>1.4){cy(black,x,.79*A-.1,j*depth*.504,.11*A,.06,8,1,0,pi/2);box(0x94abaf,x,.85*A-.1,j*(depth*.504+.04),.086,.03,.025)}
    if(i%2==0)box(metal,x,1.54*A-.04,j*depth*.485,.04,.52*A,.042)
    if(u>.25&&u<.83)box(iron,x,1.82*A-.1,j*depth*.485,L/48+.04,.038,.036)
   }
  }
  let base=1.38*A
  box(0x8997a4,0,base+.54*A,0,L*.46,1.06*A,D*.67)
  box(cream,0,base+1.13*A,0,L*.48,.11,D*.7)
  for(let j of [-1,1]){
   for(let i=-4;i<=4;i++)box(0x253749,i*L*.049,base+.7*A,j*D*.338,L*.031,.37*A,.04)
   for(let i of [-1,1]){let z=j*D*.412;box(wood,i*1.95*A,base+.38*A,z,2.64*A,.44*A,.59*A);box(cream,i*1.95*A,base+.55*A,z,2.92*A,.24*A,.69*A)}
  }
  for(let x of large?[-1.17,1.6]:[.9]){
   cy(0x83939b,x,base+2*A,0,.74*A,3.95*A,12,.9)
   cy(black,x,base+3.86*A,0,.7*A,.73*A,12);cy(0x364356,x,base+4.24*A,0,.75*A,.13,12)
   for(let i of [1.65,2.5,3.46])cy(metal,x,base+i*A,0,.747*A,.083,12)
  }
  if(large){
   box(0x8d9fa8,-3.46,3.57,0,1.96,2.14,2);box(0x304352,-3.46,4.34,0,2.32,.51,2.5);box(0xc6c8ba,-3.46,4.67,0,2.53,.14,2.8)
   for(let j of [-1,1])for(let i=-2;i<3;i++)box(0x92a6aa,-3.46+i*.56,4.37,j*1.28,.08,.52,.06)
  }
  for(let j of [-1,1]){
   let x=j*L*.184,H=A*(j==1?8.3:9.3)
   cy(metal,x,(H+base)/2,0,.106*A,H-base,8,.56)
   for(let y of [.72,.9])box(iron,x,H*y,0,.075,.08,3.69*A)
   rod(black,x,H*.93,0,j*L*.46,base+.31,0,.038)
   rod(black,x,H*.78,0,j*L*.25,base+.32,D*.46,.038)
  }
  for(let y of [.81,.93])rod(black,-L*.184,A*9.3*y,0,L*.184,A*8.3*y,0,.038)
  let fx=L*.437
  cy(iron,fx,base+1.46,0,.044,3.05);flag(fx,base+2.84,0,1.45)
  end();wave.push(ship);return ship
 }
 const ensigns=[]
 function flag(x,y,z,a){
  flush()
  for(let i=0;i<9;i++)for(let j=0;j<3;j++)box([black,0xfff5da,0xd53936][j],x-(i+.5)*a/9,y-j*a*.18-.1*s(i*.56),z+.1*k(i*.76),a/9+.02,a*.182,.099)
  flush()
  const cloth=group.children.at(-1)
  ensigns.push([cloth,cloth.instanceColor.array.slice()])
 }
 const roadstead=section(5.52,-10.92);end()
 roadstead.scale.set(.94,1.1,1.12);wave.push(roadstead)
 const westBerth=vessel(-9.76,-10.3,7.24,2.37,0,false),eastBerth=vessel(23,-12,11,2.65,pi*.5,false)
 cy(wood,-6.56,2.29,-2.96,.066,4.58);flag(-6.56,4.33,-2.96,1.48)
 const model={}
 function inspect(api){if(activeHull)inspectShip(activeHull,model[activeHull],api)}
 const cables=section(0,0)
 // mooring lines
 for(let j of [-1,1])rod(wood,j*4.4+5.55,.24,-10.42,j*7.5+4.5,.45,-3.6,.068)
 end()
 // gulls
 // ropes, quay ladders and lifebuoys
 for(let X of [-18.84,-6,.06,12,21.5,31]){
  for(let i=0;i<5;i++){
   let rope=new T.Mesh(new T.TorusGeometry(.28+i*.022,.03,5,18),new T.MeshLambertMaterial({color:i%2?0xc38749:0xe1af6c}))
   rope.rotation.x=pi/2;rope.position.set(X+.12,.14+i*.049,-3.48);scene.add(rope)
  }
 }
 for(let X of [-20.5,-4.3,2.99,15,24.4]){
  box(wood,X,.69,-3.33,.15,1.38,.14);box(iron,X,1.4,-3.33,.36,.097,.19)
  for(let i=0;i<16;i++){
   let a=i*pi/8
   box(i%4<2?0xe34227:0xffedd4,X+.389*k(a),.94+.389*s(a),-3.178,.16,.19,.16,0,a)
  }
 }
 // contact shadows
 const soft=paper(64),sg=soft.g.createRadialGradient(32,32,0,32,32,32)
 sg.addColorStop(0,'rgba(39,20,41,.66)');sg.addColorStop(.52,'rgba(50,21,36,.38)');sg.addColorStop(1,'rgba(37,17,37,0)')
 soft.b(sg,0,0,64,64)
 const shadeMaterial=new T.MeshBasicMaterial({map:tex(soft.c),transparent:true,depthWrite:false})
 const shadeGeo=new T.PlaneGeometry(1,1)
 function shade(x,z,w,d){
  let p=new T.Mesh(shadeGeo,shadeMaterial);p.scale.set(w,d,1);p.rotation.x=-pi/2;p.position.set(x,.023,z);scene.add(p)
 }
 for(let [x,z,X,Z] of walls)if(X-x<5&&Z-z<6)shade((x+X)/2+.16,(z+Z)/2+.03,X-x+1.26,Z-z+.88)
 for(let [_,x,z,r] of cutaways)if(r<=3&&r>.5)shade(x+.75,z+.5,4.1,3.3)
 for(let X of [-10.7,-2,7.1,22]){
  for(let i=0;i<5;i++){let a=r()*6;box(pick([0xa4502f,0x905231,0xe6a438,0x845234]),X+i*.3,.04,3+.19*s(a),.09,.049,.074,a)}
 }
 for(let i=0;i<16;i++){
  let x=-13+i*2.6
  if(x<5&&x>-4)continue
  for(let j=0;j<8;j++)box(pick([0x416137,0x85a137,0x75682c]),x+r()*.24,.09,3.23+r()*.2,.046,r()*.24,.04,0,r()-.5)
 }
 for(let i=0;i<12;i++){
  let gull=section(0,0);box(0xfffbe6,0,0,0,.43,.198,.19);box(0xf5faff,-.16,.09,0,.23,.17,.18);box(brass,-.32,.081,0,.144,.066,.07)
  for(let j of [-1,1]){rod(0xfffefa,.02,0,0,.05,.19,j*.42,.123);rod(0x364357,.05,.19,j*.42,.11,.14,j*.65,.078)}
  end(true);birds.push(gull)
 }
 flush()
 // Bounded piers, iron railings and a passenger train on the far bank.
 function railing(x,z,X,Z){
  let n=Math.ceil(Math.hypot(X-x,Z-z)/1.44)
  for(let i=0;i<=n;i++){
   let u=x+(X-x)*i/n,v=z+(Z-z)*i/n
   cy(iron,u,.57,v,.054,1.1);cy(brass,u,1.15,v,.076,.09)
  }
  for(let y of [.42,.73,1.05])rod(y===1.05?oak:metal,x,y,z,X,y,Z,.066)
 }
 for(let [x,z,w] of [[-16,-15.7,2.12],[18,-17.7,2.12],[-30,-28.92,1.81]]){
  railing(x-w,z,x+w,z)
  for(let j of [-1,1])railing(x+j*w,z,x+j*w,z+3.2)
 }
 for(let x of [-33.4,32.46])railing(x,-3.33,x,21.14)
 const eraTick=era({T,scene,box,cy,rod,section,end,plane,paper,actor,wave})
 let lastEra
 const city=stadt({T,scene,box,cy,rod,section,end,plane,text,stone,bricktex,wall,tree,flowers,lamp,bench,fence,bush,cutaways,leaves,railing,seeded:r})
 const track=-30.17
 box(0x846955,0,.07,track,136,.3,2.22)
 for(let i=-70;i<70;i++)box(wood,i,.26,track,.21,.08,2.06)
 for(let j of [-1,1])box(iron,0,.31,track+.58*j,145,.08,.11)
 // Ballasted goods line and a brick parapet above the water.
 for(let i=-50;i<50;i++){
  box(i%2?0x734336:0x854b38,i+.5,-.47,-29.97,.988,.93,.16)
  box(i%2?0xdbc49d:0xccb493,i+.5,.046,-29.99,.98,.12,.25)
 }
 const train=section(-10,track)
 for(let i=0;i<4;i++){
  let X=-i*6.65
  box(black,X,.94,0,6.61,.3,1.79)
  for(let j of [-1,1])for(let v of [-2.19,-1.07,1.07,2.19]){
   cy(black,X+v,.66,.76*j,.4,.24,10,1,0,pi/2);cy(0x943832,X+v,.66,.92*j,.335,.09,10,1,0,pi/2);cy(metal,X+v,.66,.99*j,.12,.09,8,1,0,pi/2)
  }
  if(!i){
   // Smokebox door, cab framing, water tank, brake lines, marker lights.
   cy(iron,2.87,1.67,0,.64,.16,16,1,pi/2)
   cy(black,2.98,1.67,0,.53,.08,16,1,pi/2)
   cy(brass,3.07,1.67,0,.137,.08,10,1,pi/2)
   cy(iron,-.47,2.47,0,.17,.34);cy(brass,-.47,2.63,0,.22,.1)
   box(iron,-2.01,3.13,0,2.37,.12,1.41)
   box(0x933831,0,.858,0,6.36,.15,1.88)
   for(let v of [-1,1]){
    box(0x1f312d,-.31,1.55,v*.74,1.51,.69,.32)
    box(brass,-.31,1.83,v*.908,1.46,.045,.05)
    box(iron,-1.78,2.24,v*.993,.071,.84,.055)
    box(brass,-2.24,1.53,v*.94,.54,.245,.052)
    box(wood,-2.24,1.53,v*.984,.45,.15,.049)
    rod(brass,.28,1.87,v*.79,2.67,1.87,v*.79,.04)
    for(let j of [.31,1.25,2.56])box(iron,j,1.87,.72*v,.068,.09,.19)
    cy(iron,3.21,.91,.72*v,.145,.389,8,1,pi/2)
    cy(black,3.43,.91,.72*v,.217,.075,10,1,pi/2)
    box(metal,-2.42,.72,1.031*v,.58,.08,.22)
   }
   cy(black,.81,1.67,0,.73,4.04,12,1,pi/2)
   for(let x of [-.93,.5,1.88,2.75])cy(metal,x,1.67,0,.757,.09,12,1,pi/2)
   box(green,-2.02,1.94,0,2.09,1.92,1.83);box(black,-2.01,3,0,2.4,.18,2.03)
   cy(iron,2.14,2.71,0,.27,1.12,9,1.4);cy(black,2.14,3.3,0,.45,.17)
   cy(brass,.54,2.44,0,.31,.56);box(brick,3.13,.95,0,.18,.27,1.94)
   for(let v of [-1,1]){box(light,-1.77,2.28,v*.94,.84,.75,.07);cy(light,3.05,1.51,v*.48,.147,.17,8,1,pi/2)}
  }else{
   box(i===2?0x713f31:0x324839,X,1.91,0,6.08,1.78,1.83);box(metal,X,2.88,0,6.37,.21,2.04)
   for(let j=-2;j<=2;j++)cy(iron,X+j*1.07,3.06,0,.1,.24,8)
   box(0x445360,X,3.006,0,6.33,.13,1.53)
   for(let v of [-1,1]){
    for(let j=-3;j<=3;j++)box(j%2?0xeac486:0x689398,X+j*.81,2.21,.936*v,.58,.64,.075)
    for(let j=-3;j<=3;j++){
     const x=X+j*.81
     box(0xa1875c,x,2.46,.98*v,.59,.05,.044)
     box(0x263b36,x,2.16,.981*v,.032,.56,.04)
     box(black,x,1.82,.97*v,.66,.06,.045)
     if(Math.abs(j)<3)box(i===2?0x5f382f:0x22352e,x,1.38,.95*v,.69,.32,.031)
     else{
      box(brass,x+.19,1.56,.99*v,.156,.05,.05)
      box(black,x,1.43,v*.97,.49,.45,.03)
      box(iron,x,.93,v*.996,.69,.06,.24)
     }
    }
    box(oak,X,1.67,.94*v,6,.08,.06);box(cream,X,2.62,.94*v,6,.055,.06)
   }
  }
 }
 end(true);flush()
 // Moving connecting rods. The pistons track wheel rotation at train speed.
 const pistons=section(0,0)
 for(let j of [-1,1]){
  box(0xb9b4a1,0,.66,1.066*j,4.52,.077,.075)
  for(let x of [-2.19,-1.07,1.07,2.19])cy(metal,x,.66,1.069*j,.105,.1,8,1,0,pi/2)
 }
 end(true);train.add(pistons)
 const steam=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color:0xdfd8c8,transparent:true,depthWrite:false,opacity:.53}),13)
 steam.frustumCulled=false;train.add(steam)
 function chuff(t){
  train.position.x=((t*4+24)%146)-60
  pistons.position.set(.18*s(t*10),.18*k(t*10),0)
  for(let i=0;i<steam.count;i++){
   const h=(t*3.55+i)%13,w=.15+.065*h
   m.position.set(2.14-h*.84,3.54+h*.41+.11*s(h*1.42),.24*s(h*.74))
   m.scale.set(w*1.5,w,w*1.21);m.rotation.set(h*.48,h*.72,h*.18);m.updateMatrix();steam.setMatrixAt(i,m.matrix)
  }
  steam.instanceMatrix.needsUpdate=true
 }
 const fest=townFest({T,box,cy,rod,section,end,layer,unlayer,wall,cutaways,marketFronts})
 const harbour=new T.Group()
 for(let obj of [...scene.children])if(obj!==water&&!obj.isLight&&obj!==sun.target&&!birds.includes(obj))harbour.add(obj)
 scene.add(harbour)
 const hills=section(0,-62)
 for(let i=0;i<48;i++){const a=i*.131;cy(i%3?0x616c5d:0x818269,51*k(a),-.83,51*s(a),8.83,3+Math.cos(5*a)*1.8+5*r(),7,.45)}
 end()
 const decks=makeDeck({box,cy,rod,plane,text,planks,wall,bench,flag,lamp,section,end});flush()
 const stations=moorings({box,cy,rod,section,end,layer,unlayer})
 const baseWalls=walls.length
 let sea=null,activeHull=null
 function setService(q){
  // Anonymous harbour traffic, not a reconstruction of named ships' voyages.
  const day=Date.parse(q.d)/86400000,restricted=q.d>='1914-08-01',disturbed=q.d>='1918-11-03'&&q.d<'1918-12-01'
  const yard=repairAt(q.d),late=q.d>='1918-12-01'
  westBerth.visible=!disturbed&&(!!yard||(day%11+11)%11<(late?3:restricted?7:10))
  eastBerth.visible=!disturbed&&(day%17+17)%17<(late?4:yard?6:restricted?9:14)
  fest.date(q.d);fest.season(activeSeason==='winter')
  for(const w of wreaths)w.visible=/12-2[45]$/.test(q.d)
  const name=activeHull=q.hull
  if(name&&!model[name]){
   model[name]=makeShip(name,{section,end,box,cy,rod,shape,planks,tex,flush,ensigns})
   roadstead.add(model[name])
  }
  for(let id in decks.ships){decks.ships[id].visible=id===name;if(model[id])model[id].visible=id===name}
  walls.length=baseWalls;walls.push(...(decks.bounds[name]||[]))
  decks.refit.visible=name==='König'&&q.d>='1917-07-21'
  sea=q.voyage?.[2]
  stations.activate(sea==='Scapa Flow',walls)
  water.material.uniforms.basin.value=sea==='Scapa Flow'?3:sea==='Baltic Sea'?2:sea?1:0
  harbour.visible=decks.gang.visible=!sea;hills.visible=sea==='Scapa Flow'
  roadstead.visible=cables.visible=!!name
  renderer.shadowMap.needsUpdate=true
 }

 const lightTex=paper(64),lg=lightTex.g.createRadialGradient(32,32,0,32,32,32)
 lg.addColorStop(0,'#ffdc82');lg.addColorStop(.26,'#ffba5266');lg.addColorStop(1,'#fa903000');lightTex.b(lg,0,0,64,64)
 const halos=new T.SpriteMaterial({map:tex(lightTex.c),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 for(let lamp of lights){
  const glow=new T.Sprite(halos);glow.position.copy(lamp.position);glow.scale.setScalar(3.2);lamp.parent.add(glow)
  const pool=new T.Mesh(new T.PlaneGeometry(6.2,6.2),new T.MeshBasicMaterial({map:halos.map,transparent:true,depthWrite:false,opacity:.38,blending:T.AdditiveBlending}))
  pool.rotation.x=-pi/2;pool.position.set(lamp.position.x,.037,lamp.position.z);lamp.parent.add(pool);lamp.pool=pool
 }
 const day=new T.Color(0xaddfed),midnight=new T.Color(0x223254),skyColor=new T.Color()
 const cache={}
 let navalCover='white',wireRank=''
 function add(kind,x,z,dir='front'){
  const sp=new T.Sprite(new T.SpriteMaterial({alphaTest:.48,transparent:false})),sz=kind=='hero'?1.91:kind=='captain'?2.28:kind=='officer'?2.16:kind=='dog'?.89:['worker','music','books'].includes(kind)?2.15:kind=='lady'?2.09:2.03
  sp.scale.set(kind=='dog'?sz*64/42:sz*34/46,sz,1);sp.center.set(.5,kind=='dog'?.112:.023);sp.position.set(x,.045,z);scene.add(sp)
  const sh=new T.Mesh(new T.CircleGeometry(kind=='dog'?.32:.48,12),new T.MeshBasicMaterial({color:0x291a30,transparent:true,opacity:.39,depthWrite:false}))
  sh.rotation.x=-pi/2;scene.add(sh)
  let appearance='',variants={},lastArgs=[]
  let a={kind,sp,sh,sz,x,z,dir,face(d=dir,step=0,blink=false,exp='Calm',pose='still',outfit,mouth=0,values){
   lastArgs=[d,step,blink,exp,pose,outfit,mouth,values];a.uniform=outfit;a.holding=!!pose.split(':')[1]
   if((navalRole(kind)||['rounds','engineer','boatswain','signalman','deckhand','lookout'].includes(kind))&&!outfit)outfit={cap:navalCover,officerRank:wireRank}
   if(d=='back'){exp='Calm';blink=false;mouth=0;values=undefined}
   const dressed=(outfit?Object.values(outfit).join('|'):'')+(values?':'+values.join(','):'')
   if(appearance!==dressed){
    Object.values(variants).forEach(texture=>texture.dispose())
    variants={};appearance=dressed
   }
   const store=dressed?variants:cache
   let key=kind+d+step+blink+exp+pose+dressed+':'+mouth
   if(sp.name!=key){
    sp.name=key;sp.material.map=store[key]??=tex(actor(kind,d=='right'||d=='left'?'side':d,step,blink,exp,d==='right'&&pose.startsWith('hold')?(pose==='holdRight'?'holdLeft':'holdRight'):pose,outfit,mouth,values))
    sp.material.map.repeat.x=d=='right'?-1:1;sp.material.map.offset.x=d=='right'?1:0
    if(!sp.material.version)sp.material.needsUpdate=true
   }
  }}
  a.refreshCap=()=>a.face(...lastArgs)
  a.face();actors.push(a);return a
 }
 const hero=add('hero',0,0)
 // The original sprite from cap to hip stays upright, one texel per pixel
 // on both axes. Knees, shins and heels occupy real space below the coat.
 function seatRig(){
 const seatedGeometry=new T.BufferGeometry(),seatedVertices=new Float32Array(12)
 const hipLine=74,unit=hero.sz/92
 seatedGeometry.setAttribute('position',new T.BufferAttribute(seatedVertices,3))
 seatedGeometry.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,0,1-hipLine/92,1,1-hipLine/92],2))
 seatedGeometry.setIndex([0,2,1,1,2,3])
 const seatedMesh=new T.Mesh(seatedGeometry,new T.MeshBasicMaterial({map:hero.sp.material.map,alphaTest:.48,side:T.DoubleSide}))
 seatedMesh.frustumCulled=false;seatedMesh.visible=false;scene.add(seatedMesh)
 const knees=section(0,0),seatedInk=0x15182a
 // Local pixel coordinates. The heel sits just below the knee, and only
 // the toe extends beyond it. The seat surface is at 17 pixels.
 for(let d of [-1,1]){
  const x=d*6.4
  box(seatedInk,x,20,6.4,11.8,6,23)
  box(seatedInk,x,11.8,14.5,10.8,17,9.6)
  box(seatedInk,x,2.5,16.6,11,4.9,14.6)
  box(0x30384c,x,3.9,19.6,9,1.9,7.5)
  box(0x5a6173,x-1,4.94,20.6,5,.4,3.6)
  box(0x29334b,x,4.95,12.4,9,.55,4.9)
 }
 end(true)
 const uniformLeg=[]
 for(const [shade,front,edge] of [[0x191b26,0x272a37,0x43495c],[0xb5b3a9,0xe5deca,0xfff9e3]]){
  const layer=section(0,0)
  for(let d of [-1,1]){
   const x=d*6.4
   box(shade,x,20.4,7,10.2,5.1,20.5)
   box(front,x,22,10.3,10.1,2.1,15.6)
   box(shade,x,13.6,14.7,10.95,16.9,7.52)
   box(front,x,13.7,18.6,9,16.75,1.7)
   box(edge,x-2.4,14,19.54,1.15,12,.48)
   box(shade,x,7.2,19.51,9,.86,.27)
   box(front,x,21.5,18.1,9.9,2,1.93)
  }
  end(true);uniformLeg.push(layer)
 }
 const coatLap=section(0,0)
 box(0x191b26,0,21.25,3.2,25,4.6,15)
 box(0x272a37,0,22.1,4.1,23.5,3.2,13.3)
 box(0x172238,0,23.8,6.6,1,.32,8.8)
 box(0x43495c,-7,23.76,6.4,1,.3,7.4)
 end(true)
 const swordSeat=section(0,0)
 rod(0x162338,13,28,2,14,3,18,2.4)
 rod(0x959ca2,13.75,28,2.8,14.75,3,18.8,.63)
 box(0xddad52,13.54,28,2,4.7,1.76,2.2);box(0xd2a55c,14,3,18,2.72,1.76,2.8)
 end(true)
 const restedHands=[]
 for(let d of [-1,1]){
  const palm=section(0,0)
  box(0x272a37,11*d,24.2,4,6.5,3.55,9.2)
  box(0x43495c,11*d,25.98,4.8,4.6,.48,6)
  box(0xe3a444,11*d,24.45,7.18,6.65,3.65,1.03)
  box(0xffefcf,10*d,24.35,9.07,5,3,1.87)
  box(0xa5684e,8*d,23.5,11,6,2.12,5.5)
  box(0xffdfb4,8*d,24.3,11.7,5.7,2.4,5.28)
  box(0xffebc7,6*d,25,10.45,2.13,1.8,2.35)
  end(true);restedHands.push(palm)
 }
 const lowerParts=[knees,...uniformLeg,coatLap,swordSeat,...restedHands]
 const lowerMat=new T.MeshBasicMaterial()
 for(const part of lowerParts){
  part.scale.setScalar(unit);part.visible=false
  part.children.forEach(obj=>{obj.material=lowerMat;obj.receiveShadow=false})
 }
 let gloves=false
 return function placeSeated(hero,x,z,yaw,pitch){
  seatedMesh.visible=!!hero
  if(!hero){for(const part of lowerParts)part.visible=false;return}
  if(gloves!==(hero.kind==='captain')){
   gloves=!gloves
   for(const part of restedHands)for(const inst of part.children){
    const colors=gloves?[0x9a9eac,0xf2f3f5,0xffffff]:[0xa5684e,0xffdfb4,0xffebc7]
    colors.forEach((color,i)=>inst.setColorAt(i+4,new T.Color(color)))
    inst.instanceColor.needsUpdate=true
   }
  }
  const chair=hero.seated==='terrace',base=.3875-unit*17
  const hipY=.393,width=hero.sz*34/92,rise=hero.sz*hipLine/92/k(pitch)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   const edge=(j?1:-1)*width,idx=(i*2+j)*3
   seatedVertices[idx]=x+edge*k(yaw);seatedVertices[idx+1]=hipY+(i?0:rise);seatedVertices[idx+2]=z-edge*s(yaw)
  }
  const outfit=hero.uniform||{}
  for(let part of lowerParts){
   part.visible=part===restedHands[0]&&!hero.holding||part===restedHands[1]&&!hero.holding||part===knees||part===uniformLeg[+(outfit.trousers==='white')]||part===coatLap&&outfit.coat!=='jackett'&&outfit.coat!=='shirt'||part===swordSeat&&outfit.gear==='sabre'
   part.position.set(x,base,z+(chair?.018:0))
  }
  seatedGeometry.attributes.position.needsUpdate=true
  if(seatedMesh.material.map!==hero.sp.material.map){seatedMesh.material.map=hero.sp.material.map;seatedMesh.material.needsUpdate=true}
  lowerMat.color.copy(hero.sp.material.color);seatedMesh.material.color.copy(hero.sp.material.color)
 }
 }
 const seatA=seatRig(),seatB=seatRig()
 // Change only the occluding group, never the material shared by the whole town.
 const faded=new WeakMap()
 function translucent(source){
  if(!faded.has(source)){
   const clone=source.clone()
   // Keep the original cutout mask on signs and leaves as they fade.
   const strength=.29
   clone.transparent=true;clone.opacity=source.opacity*strength;clone.depthWrite=false
   if(source.alphaTest)clone.alphaTest=source.alphaTest*strength
   faded.set(source,clone)
  }
  return faded.get(source)
 }
 function fadeObject(group,cut){
  if(!!group.userData.cut===!!cut)return
  group.userData.cut=!!cut
  group.traverse(m=>{
   if(!m.material)return
   if(cut){
    m.userData.opaque=m.material
    m.material=Array.isArray(m.material)?m.material.map(translucent):translucent(m.material)
   }else if(m.userData.opaque){m.material=m.userData.opaque;delete m.userData.opaque}
  })
 }
 const behind=new T.Sprite(new T.SpriteMaterial({map:hero.sp.material.map,alphaTest:.015,
  depthFunc:T.GreaterDepth,depthWrite:false,transparent:true,opacity:.34,color:0xffffff}))
 behind.renderOrder=2;scene.add(behind)
 function project(x,y,z){let a=new V(x,y,z).project(camera);return [(a.x+1)*innerWidth/2,(1-a.y)*innerHeight/2]}
 const canopyPalettes={spring:[0x3d5e39,0x668b43,0x88a95b,0xb2c879,0xcadc95],summer:leaves,autumn:[0x79583d,0x9d6636,0xc38a36,0xdca950,0xe4c36d]}
 let activeSeason='',sunStamp=''
 const afterglow=new T.Color(0xffa369)
 function applySeason(season='summer'){
  if(season===activeSeason)return;activeSeason=season
  fest.season(season==='winter')
  const colors=canopyPalettes[season]||leaves,swap=new T.Color()
  for(let t of seasonalTrees){
   t.canopy.visible=season!=='winter';t.blossom.visible=season==='spring'
   if(t.canopy.visible)for(const {m,index} of t.meshes){for(let i=0;i<index.length;i++)m.setColorAt(i,swap.set(colors[index[i]]));m.instanceColor.needsUpdate=true}
  }
  for(let g of seasonalPlants)g.visible=season!=='winter'
  for(let g of winterGroups)g.visible=season==='winter'
  renderer.shadowMap.needsUpdate=true
 }
 function frame(x,z,yaw,pitch,zoom,t,dusk,weather,anchorage){
  if(sea==='Scapa Flow'){
   if(arguments.length>=9)stations.anchorage(anchorage)
   stations.tick(t)
  }
  eraTick(weather?.date,t*1000);if(lastEra!==weather?.date){lastEra=weather?.date
   for(const [fabric,damage] of streetDamage){damage.visible=lastEra>='1918-11-03'&&lastEra<'1918-12-01';fabric.visible=!damage.visible}
   for(const [cloth,colors] of ensigns){
    if(lastEra>='1918-11-03'&&lastEra<'1918-12-01'){for(let i=0;i<cloth.count;i++)cloth.setColorAt(i,new T.Color(i%2?0xc32223:0xba1920))}
    else cloth.instanceColor.array.set(colors)
    cloth.instanceColor.needsUpdate=true
   }
   renderer.shadowMap.needsUpdate=true}
  applySeason(weather?.season||'summer')
  if(hero.seated)pitch=Math.min(.49,Math.max(.22,pitch))
  if(hero.seated==='terrace')pitch=Math.min(pitch,.39-.165*Math.max(0,k(yaw)))
  const w=innerWidth,h=innerHeight,frustum=Math.min(17,Math.max(11,13.5*Math.sqrt(1.56*h/w)))/zoom
  const scale=Math.max(1.6,Math.max(w/805,h/490)),rw=Math.round(w/scale),rh=Math.round(h/scale)
  if(canvas.width!=rw||canvas.height!=rh)renderer.setSize(rw,rh,false)
  camera.top=frustum/2;camera.bottom=-camera.top;camera.right=camera.top*w/h;camera.left=-camera.right
  camera.position.set(x+s(yaw)*k(pitch)*40,.94+s(pitch)*40,z+k(yaw)*k(pitch)*40)
  camera.lookAt(x,.94,z);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  for(let [g,X,Z,rad,H,ang,W] of cutaways){
   let u=(X-x)*k(yaw)-(Z-z)*s(yaw),dist=(X-x)*s(yaw)+(Z-z)*k(yaw)
   let cut=H>0&&dist>0&&Math.abs(u)<rad+.42&&dist*Math.tan(pitch)<H+rad
   if(W)cut=[0,.2,-.2].some(o=>{for(let i=.01;i<(H+1)/Math.tan(pitch);i+=.41){
    let a=Math.abs(x+s(yaw)*i+o-X),b=Math.abs(z+k(yaw)*i+o-Z)
    if(a<(ang===0||ang===pi?W/2:3.5)&&b<(ang===0||ang===pi?3.5:W/2))return true
   }return false})
   fadeObject(g,cut)
  }
  const focus=hero.seated==='terrace'
  for(const o of terraceExtras)fadeObject(o,focus)
  for(const vessel of wave){
   let u=(vessel.position.x-x)*k(yaw)-(vessel.position.z-z)*s(yaw)
   let front=(vessel.position.x-x)*s(yaw)+(vessel.position.z-z)*k(yaw)
   vessel.layers.mask=1
   const conceal=z>-4&&front>0&&Math.abs(u)<(vessel===roadstead?10:4)&&front*Math.tan(pitch)<(vessel===roadstead?9:4)
   if(vessel===roadstead)vessel.visible=!!activeHull
   fadeObject(vessel,conceal)
  }
  if(!sea)chuff(t)
  const grey=weather?.shade||0,evening=Math.sin(dusk*Math.PI),soft=(weather?.fog||0)
  const minute=weather?.minute??1080,west=minute<720?1:-1
  const hour=Math.min(1,Math.max(-1,(minute-750)/390))
  const arc=Math.round(hour*10)/10,elev=Math.round(dusk*12)/12
  const glow=Math.max(0,evening)**1.2*Math.max(0,1-grey*3-soft)
  const focusX=Math.round(x/20)*20,focusZ=Math.round(z/20)*20
  const stamp=[arc,elev,focusX,focusZ].join(',')
  if(sunStamp!==stamp){
   sunStamp=stamp
   sun.target.position.set(focusX,0,focusZ)
   sun.position.set(focusX-46*arc,49-19*arc*arc-21*elev,focusZ-24)
   renderer.shadowMap.needsUpdate=true
  }
  hero.x=x;hero.z=z
  for(let a of actors){
   if(a!==hero){
    const projected=(a.x-x)*k(yaw)-(a.z-z)*s(yaw),depth=(a.x-x)*s(yaw)+(a.z-z)*k(yaw)
    const blocked=hero.seated&&(a===hero.seatMate||focus&&Math.hypot(a.x-x,a.z-z)<3.35||Math.abs(projected)<1.05&&depth>-.1&&depth*Math.tan(pitch)<2.32)
    a.sp.layers.mask=a.sh.layers.mask=(blocked||sea&&a.z>-40)?0:1
   }
   let h=a.z<-40?.044:a.z<-4?.13:a.z>4&&a.z<5.7?.09:.044
   a.sp.position.set(a.x,h+(a.bob||0),a.z);a.sh.position.set(a.x+.045,h+.018,a.z+.04)
   const light=1-grey*.82-dusk*.39
   a.sp.material.color.setRGB(light+.04*evening-dusk*.14,light-.09*evening-.04-dusk*.12,light-.085-.14*evening+.12*dusk+.06*soft)
   a.sh.material.opacity=.36-grey*.57-.09*dusk;a.sh.scale.set(1.02+evening*.41,.66,1)


  }
  hero.sp.visible=!hero.seated
  const guest=hero.seated&&hero.seatMate
  seatA(hero.seated?hero:null,x-(guest ? .50 : 0),z,yaw,pitch)
  seatB(guest,x+.5,z,yaw,pitch)
  if(hero.seated){hero.sh.position.z=z+.345;hero.sh.scale.set(guest?1.85:.89,.49,1)}
  behind.visible=!hero.seated&&!hero.hideSilhouette;behind.material.map=hero.sp.material.map;behind.position.copy(hero.sp.position);behind.scale.copy(hero.sp.scale);behind.center.copy(hero.sp.center)
  for(let i=0;i<birds.length;i++){
   let g=birds[i],A=t*.23+i*4.81
   g.position.set(-28+i*5.2+5*k(A),2+s(t*1.3+i)*.28+i%3,(sea?-62:-6)+4*s(A));g.rotation.y=pi*.5-A;g.rotation.x=.19*s(3*t+i)
  }
  wave.forEach((g,i)=>g.position.y=(g===roadstead?-.69:0)+Math.sin(t*1.3+i)*.044)
  scene.fog.color.copy(day).lerp(midnight,dusk);if(weather){skyColor.set(weather.sky);scene.fog.color.lerp(skyColor,(1-dusk*.68)*(weather.key==='clear'?.12:.56));scene.fog.near=48-36*weather.fog;scene.fog.far=78-48*weather.fog}else{scene.fog.near=48;scene.fog.far=78}scene.fog.color.lerp(afterglow,glow*.84);renderer.setClearColor(scene.fog.color)
  halos.opacity=dusk*.82
  for(let lamp of lights)lamp.pool.material.opacity=dusk*.31
  sun.intensity=(2.32-dusk*2.14)*(1-(weather?.shade||0)*1.6);sun.color.setRGB(1+glow*.66,.85-dusk*.49,.67-dusk*.42-glow*.24)
  ambi.intensity=(1.82-dusk*1.17)*(1-(weather?.shade||0)*.55);ambi.color.setRGB(.79-dusk*.53+glow*.16,.89-dusk*.51-glow*.038,1-glow*.081)
  const u=water.material.uniforms
  u.rays.value=glow;u.west.value=west;u.eye.value=z<-40?-62:0
  city(dusk,weather?.minute)
  water.material.uniforms.time.value=t;water.material.uniforms.dusk.value=dusk
  renderer.render(scene,camera)
 }
 function setNpcCap(cover,rank){if(cover===navalCover&&wireRank===rank)return;wireRank=rank;navalCover=cover;for(const a of actors)if(a!==hero)a.refreshCap()}
 return {add,hero,project,frame,walls,anchorage:stations.anchorage,hitLaundry,showLaundry,setNpcCap,setService,inspect}
}

