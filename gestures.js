import {paper} from './art.js'
import {portrait,paintKonstantinHead} from './face.js'

// A cel is drawn from the ground up. Positions below are pencilled elbow and wrist
// landmarks on the exposure sheet (inward, down from the shoulder); no sleeve sprites.
export const frameCount=12
const ink='#10121c',night='#191b26',blue='#272a37',lap='#373c4b',seam='#555a6a',cream='#fff5d9',white='#fffef0',gold='#dca352',sun='#ffda85',brass='#925435'
const poses={
 loose:[4,22,3,42],rest:[6,22,8,43],ready:[6,22,16,39],bend:[6,22,24,33],reach:[8,21,28,26],greet:[10,21,30,24],
 wait:[5,21,20,33],open:[10,20,29,16],low:[11,20,30,20],raise:[11,20,30,11],up:[14,17,29,5],
 high:[16,14,28,-1],tip:[14,12,25,-6],near:[12,16,22,-2],chin:[6,20,14,1],ear:[2,19,5,-1],lip:[-1,18,-3,-3],
 shoulder:[16,14,31,2],drop:[8,23,25,36],tuck:[3,22,8,39],brace:[1,21,16,31],still:[3,23,2,44],
 forward:[15,15,32,7],wave:[10,14,13,-5],apart:[4,18,2,-4],
 gather:[2,24,14,40],extend:[3,24,21,32],shake:[2,25,23,29],
 // Arms on the outside of the silhouette. They wrap in front as the inner
 // arms disappear behind each other's backs.
 cross:[8,19,28,21],sweep:[15,16,35,18],wrap:[20,12,40,16],fold:[21,11,42,12],cling:[20,10,40,7],
 drape:[20,6,40,11],hold:[21,2,42,7],tap:[21,1,42,4],
 moustache:[4,17,13,-3],pocket:[-5,22,-4,42],slack:[-5,23,-5,45],behind:[-4,20,4,36],
}
const tracks={
 hand:['loose','gather','extend','shake','shake','shake','shake','shake','shake','extend','gather','loose'],
 offer:['loose','rest','ready','wait','open','open','open','low','low','low','reach','reach'],
 stay:['still','rest','loose','ready','brace','tuck','tuck','tuck','tuck','brace','tuck','tuck'],
 cuff:['loose','ready','wait','drop','reach','greet','reach','low','open','wait','rest','loose'],
 tug:['loose','ready','bend','reach','low','reach','greet','reach','greet','bend','ready','loose'],
 shoulder:['loose','ready','bend','raise','up','shoulder','high','shoulder','raise','bend','rest','loose'],
 tie:['loose','ready','reach','raise','up','high','tip','high','tip','up','wait','loose'],
 whisper:['loose','rest','ready','brace','chin','ear','lip','lip','lip','chin','ready','loose'],
 hug:['loose','ready','bend','cross','sweep','wrap','fold','fold','wrap','sweep','bend','loose'],
 linger:['loose','bend','cross','sweep','wrap','fold','cling','cling','fold','cling','fold','fold'],
}
const touch=['loose','ready','reach','open','forward','drape','hold','tap','hold','drape','cross','loose']
const ease=[0,0,1,2,3,4,4,4,4,2,1,0], embrace=[0,1,3,5,7,8,8,8,8,6,2,0]
export function scenery(env,n){
 const pen=paper(240,194);backdrop(pen,n,env)
 return pen.c
}
function backdrop({b,o,f,p,l,g},n,env={}){
 const {time=780,key='clear',room='',sea=false,ship=false,dawn=330,dusk=1170}=env
 const night=time<dawn-35||time>=dusk+65,twilight=time>dusk-80||time<dawn+65
 const evening=night||twilight,warm=!!room,snow=key==='snow',rain=key==='rain',fog=key==='mist',wind=key==='wind',cloudy=key!=='clear'&&!wind
 const tint=night?'#0e1936':twilight?'#b64b22':'#657c96'
 const skyTop=night?'#162139':fog?'#adbdc3':rain?'#647e8d':twilight?'#846f88':snow?'#cbd7e1':key==='overcast'?'#93a6af':'#79adbf'
 const water=night?'#1c3249':fog?'#859ea6':rain?'#3d596a':evening?'#716c80':'#5b929c'
 if(warm){
  b(room==='cafe'?'#734639':night?'#24364a':'#344455',0,0,240,194)
  for(let i=-5;i<250;i+=41){
   b('#1e2d40',i,0,4,123);b('#51606d',i+4,0,1,119)
   for(let j=4;j<110;j+=18)b('#838683',i+1,j,2,2)
  }
  for(const x of [31,209]){
   for(const [radius,color] of [[25,'#162233'],[23,'#926443'],[21,'#ebbb71'],[19,'#5c3c37'],[18,skyTop]])o(color,x,48,radius)
   for(let a=0;a<8;a++)b(sun,x+Math.round(Math.cos(.7854*a)*21)-1,47+Math.round(Math.sin(.7854*a)*21),2,2)
   for(let y=0;y<17;y++)b(y<2?'#c9ccc0':water,x-Math.floor(Math.sqrt(324-y*y)),48+y,2*Math.floor(Math.sqrt(324-y*y))+1)
   for(let y=0;y<4;y++)b('#c3cabe',x-9+(y*5+n)%14,51+y*3,6)
   if(snow||rain)for(let q=0;q<14;q++){
    const dy=(q*7+n*(rain?4:1))%25-12,dx=q*13%21-10
    b(rain?'#b6d5de':'#fcfaff',x+dx,48+dy,1,rain?3:1)
   }
   if(night&&key==='clear')o('#ffe9bd',x+6,39,3)
   p('#b3cad2',x-14,44,x-8,36);p('#e4d5bf',x-10,43,x-8,40)
  }
  b('#452d32',0,91,240,51);b('#925b3f',0,90,240,3);b('#c58b56',0,89,240);b('#754334',0,96,240,39)
  for(let x=0;x<240;x+=10){b('#512f2c',x,97,1,37);b('#935837',x+1,97,1,37)}
  for(const x of [4,228]){b('#73554a',x,16,8,1);b('#b77f47',x,18,8,3);b(sun,x+1,21,6,6)}
 }else{
  const sky=night?[skyTop,'#192542','#233456','#364664','#525b74']:cloudy?[skyTop,skyTop,rain?'#8399ac':'#abbaC6',fog?'#b1c2c9':'#b6c5d0',snow?'#f2f3ec':'#ccd3ce']:evening?['#5f6889','#8c8295','#c1918e','#eaa77e','#ffd49a']:['#79a6b7','#8eb8c4','#a5c7ce','#b8d6d4','#e4e4cc']
  sky.forEach((s,i)=>b(s,0,i*15,240,15))
  const cloud=night?'#2d3b54':rain?'#627986':evening?'#e8b59a':'#d0dfd5'
  if(night&&!cloudy){
    o('#ffe7ba',45,24,8);o('#233456',48,22,7)
    for(let i=0;i<30;i++)b('#eddca6',(i*53)%239,6+i*7%37)
  }
  if(!night||cloudy)for(let [x,y] of [[8,32],[52,7],[165,32],[224,17]]){
   if(wind)x-=n*2
   b(cloud,x-19,y,63,2);b(cloud,x-6,y-4,28,5);b(cloud,x,y-8,16,5);b(cloud,x+12,y-5,10,2);b(cloud,x+32,y+3,18)
  }
  b(water,0,74,240,62)
  for(let i=0;i<60;i++)b(night?(i%5?'#465879':'#dda960'):i%3?'#b7c9bd':'#fff0b7',(i*53+Math.floor(n/2)*(1+i%3))%240,75+(i*17)%41,2+(i*7)%13)
  const ship=evening?'#4b5068':'#587887'
  f(ship,5,70,15,69,17,64,24,64,26,61,32,61,33,66,49,67,56,69,68,68,61,74,10,74)
  b(ship,32,56,5,12);b(ship,41,57,5,12);b(ship,23,49,2,18);b(ship,19,53,12,1);l(ship,9,68,23,50);l(ship,23,50,56,65)
  if(!sea)for(let i=0;i<3;i++){let x=171+25*i;b(ship,x,64,24,11);f(ship,x-1,64,x+7,59,x+23,59,x+25,64);b(ship,x+14,49-i*5,4,12+i*5)}
  if(night&&!sea)for(let i=0;i<12;i++)b('#ffcb72',174+i*6,67,3,4)
  if(fog)b('#dbdfdb99',0,32,240,56)
  if(!evening&&!rain&&!fog)for(let i=0;i<3;i++)p('#f4f0d8',12+i*9,18+i%2*6,16+i*9,20+i%2*6,20+i*9,18+i%2*6)
  for(const x of [12,60,115,180,230]){
   b('#25374b',x,84,5,54);b('#899593',x+1,91,2,43);b('#354659',x-2,132,9,6)
  }
  for(const y of [98,114]){b('#43576a',0,y,240,2);b('#d8d1b2',0,y,240)}
  b('#382933',0,82,240,7);b('#98624a',0,82,240,4);b('#d39d65',0,82,240)
  if(!ship){
   for(const x of [19,221]){
    b('#282a33',x-2,54,4,90);b('#151d2d',x-6,40,12,17);b(evening?'#ffd37c':'#d2c9ad',x-4,42,8,12)
    f('#273141',x-9,40,x,33,x+9,40);b('#bd904d',x-4,58,8,2)
   }
  }
  if(snow)b('#f2f8f9',0,80,240,3)
  b('#2b3748',0,135,240,9);b('#9aacaf',0,135,240,2)
 }
 b(warm?'#81503d':'#bd916b',0,141,240,53)
 for(let y=142;y<194;y+=8){
  b(warm?'#5b3936':'#936a52',0,y,240);b(warm?'#9b6448':'#cea47c',0,y+1,240)
  for(let x=(y*6)%59;x<240;x+=63){b(warm?'#5b3936':'#936a52',x,y,1,8);b('#5f493e',x+2,y+4)}
 }
 if(night||cloudy||twilight){
  g.save();g.globalAlpha=warm?(night?.15:.045):night?.38:rain?.22:.10;g.fillStyle=tint;g.fillRect(0,0,240,194);g.restore()
 }
 if((night||twilight)&&warm){
  for(const x of [8,232]){o('#fdaf5333',x,24,21);o('#f4be6244',x,24,13);b('#ffe794',x-3,20,7,8)}
  b('#f7a53a0f',0,55,240,139)
 }
 if(!warm&&(snow||rain||wind)){
  for(let i=0;i<(wind?13:112);i++){
   const x=(331+i*73-n*(wind?6:1))%240,y=(i*43+(rain?7:1)*n)%175+2
   if(snow)b('#f6f8ffdb',x,y,i%3===0?2:1,2)
   else if(wind)b('#fff4ce8b',x,y,11,1)
   else l('#b5d5ed9c',x,y,x-2,y+6)
  }
 }
 b('#231d2e',0,0,240,2);b('#231d2e',0,192,240,2)
}
// A sleeve consists of a continuous silhouette, its seam and the folds at the
// elbow, with the cuff and fingers designed for the attitude of each wrist.
function sleeve(a,actor,side,pose,hand='rest',aim=null){
 const {f,p,l,b,o}=a,{x,y,w,hero,shirt,capt,id}=actor
 const d=hero?1:-1, S=[x+side*(w-1),y+6], [ex,ey,wx,wy]=poses[pose], E=[S[0]+ex*d,S[1]+ey], W=aim||[S[0]+wx*d,S[1]+wy]
 const wool=shirt?'#e5e4de':blue,dim=shirt?'#adb8c3':night,light=shirt?'#fffcf4':lap
 const norm=(a,z)=>{const u=z[0]-a[0],v=z[1]-a[1],r=Math.hypot(u,v)||1;return [u/r,v/r]}
 const normal=([u,v])=>[-v,u],A=norm(S,E),B=norm(E,W),P=normal(A),Q=normal(B)
 const pt=(x,U,r,Y=[0,0],s=0)=>[Math.round(x[0]+U[0]*r+Y[0]*s),Math.round(x[1]+U[1]*r+Y[1]*s)]
 const at=(v,w)=>pt(W,Q,v,B,w)
 const edge=(color,t)=>{
  const r=5+t,k=4+t
  f(color,...pt(S,P,r,A,-1),...pt(S,P,-r,A,-1),...pt(E,P,-r,A,1),...pt(E,Q,-k),...at(-k,0),...at(k,0),...pt(E,Q,k),...pt(E,P,r,A,1))
  o(color,...S,r);o(color,...E,r)
 }
 edge(ink,1);edge(wool,0)
 f(dim,...pt(S,P,4),...pt(E,P,4),...pt(E,Q,4),...at(4,-1),...at(2,-1),...pt(E,Q,2),...pt(E,P,1))
 p(light,...pt(S,P,-3),...pt(E,P,-3,A,-4),...pt(E,P,-1,A,-2),...pt(E,Q,-3,B,3),...at(-3,-7))
 p(dim,...pt(E,P,3,A,-3),...pt(E,P,-1,A,-1),...pt(E,Q,3,B,1))
 const band=(color,h,t=1)=>f(color,...at(-4,h),...at(-4,h-t),...at(4,h-t),...at(4,h))
 if(!shirt&&!actor.short){
  const xx=x+side*w
  l(ink,xx,y,xx-7*side,y-4,2)
  l('#c2b596',xx,y,xx-7*side,y-4);b(gold,xx-6*side,y-4,2,2)
  b('#efe2c5',xx-2*side,y,2,2);b('#76322c',xx-2*side,y+1,2)
 }
 if(!shirt){
  for(let j=0;j<(capt?4:id==='hagedorn'?3:id==='officer'?actor.senior?2:1:1);j++){
   const h=-3-j*3;l(gold,...at(-4,h),...at(4,h));l(sun,...at(-3,h),...at(-1,h))
  }
  if(hero){l(brass,...at(-2,-8),...at(1,-8));l(sun,...at(-2,-9),...at(1,-9));b(sun,...at(0,-10))}
 }
 band(shirt?'#bbc5d3':cream,0,2);l(white,...at(-4,0),...at(4,0))
 const skin=capt||hero&&!shirt?'#fffced':'#ffd4a4',shadow=capt||hero&&!shirt?'#c7c7ca':'#ce835f'
 const [u,v]=W
 const line=(col,...q)=>p(col,...q.map((t,i)=>i%2?t+v:t*d+u))
 const shape=(col,...q)=>f(col,...q.map((t,i)=>i%2?t+v:t*d+u))
 if(hand==='down'||hand==='grab'){
  shape(shadow,-4,0,3,0,4,3,5,5,3,6,2,10,-2,9,-4,6)
  shape(skin,-3,0,2,0,3,3,4,5,2,4,1,8,-1,8,-3,6)
  line(shadow,2,3,2,5,1,6);line(shadow,-1,6,0,8)
 }else if(hand==='up'||hand==='whisper'){
  shape(shadow,-3,0,-4,-9,-2,-11,2,-10,4,-6,5,-4,4,-1,2,1)
  shape(skin,-2,0,-3,-9,-1,-10,1,-9,3,-5,4,-4,2,-1)
  line(shadow,0,-10,1,-6);line(shadow,3,-5,0,-4)
 }else if(hand==='brush'){
  shape(shadow,-1,3,0,-2,5,-5,9,-4,8,-2,5,-1,7,1,10,0,9,3,4,4)
  shape(skin,0,2,0,-2,5,-4,8,-4,5,-2,4,0,7,2,9,1,8,3,4,3)
 }else if(hand==='flat'){
  shape(shadow,-2,1,0,-3,5,-4,13,-1,12,1,8,1,5,3,1,3)
  shape(skin,-1,1,0,-3,5,-3,12,-1,10,0,6,0,5,2,1,2)
  line(shadow,5,-1,9,1)
 }else{
  shape(shadow,-2,-2,3,-4,9,-2,10,2,6,5,0,3,-2,1)
  shape(skin,-1,-2,3,-3,8,-2,9,1,5,4,0,2)
  line(shadow,5,1,8,2);line(shadow,5,3,7,3)
 }
}
function clothes(a,M,n,act,outfit,cap){
 const {b,f,o,p,l,g}=a,{x,y,w,foot,hero,capt,shirt,id,short,hug,focus,lean}=M
 const dark=shirt?'#adb8c3':night,mid=shirt?'#e5e4de':blue,hi=shirt?'#fffcf4':lap
 const hips=foot+Math.round(lean*.36),waist=hero?98:capt?89:93,hem=shirt?waist+6:short?waist+18:waist+39
 const bias=hero?2:-3, near=hero?-1:1
 const linen=hero&&outfit.trousers==='white'
 for(const d of [1,-1]){
  const u=foot+d*(hug?10:8),k=foot+d*(hug?9:7),c=hips+d*7
  const toeRise=hero&&focus&&heroKiss(id,act,outfit)
  if(toeRise){g.save();g.translate(u,184);g.rotate(.42);g.translate(-u,-186)}
  // Planted soles, straight wool trousers, a crease and a break at the ankle.
  f('#08090c',u-6,170,u+6,170,u+7,175,u+6+d*4,177,u+7+d*5,182,u+5+d*4,184,u-5+d*4,184,u-6+d*5,181,u-6,176)
  b('#44546b',u-4+d*3,179,8);b('#75838b',u-2+d*4,179,3)
  if(toeRise)g.restore()
  f(ink,c-9,waist,c+9,waist,k+7,140,u+7,168,u+8,177,u-8,177,u-7,164,k-7,140)
  f(linen?'#d7d6c9':'#272a37',c-8,waist,c+7,waist,k+6,142,u+5,162,u+7,176,u-7,176,u-5,162,k-6,143)
  f(linen?'#bbbdbf':'#1b1e2b',c-7,waist,c-3,waist,k-4,137,k+1,149,u-4,163,u,172,u-6,175,u-5,156)
  p(linen?white:'#42475a',c+2,waist+18,k+3,141,u+2,163,u+3,171,u-1,172)
  l(linen?'#b6b3ad':night,u,169,u+5,167)
 }
 const d=hero?1:-1
 // The back and front seams converge on the weight-bearing hip during a gesture.
 for(let trim of [1,0]){
  const ew=w+trim,hw=w+trim-1
  f(trim?ink:mid,x-ew,y+1,x-7,y-5-trim,x+6,y-6-trim,x+ew,y+1,x+ew-2,y+14,hips+hw-1,waist,hips+hw+3,hem,hips+1,hem+2+trim,hips-hw-3,hem+trim,hips-hw,waist,x-ew,y+13)
 }
 f(dark,x-w+1,y+4,x-w+6,y+7,hips-w+6,waist,hips-w+4,hem-2,hips-w-1,hem-1,hips-w+2,waist)
 f(hi,x+w-7,y+5,x+w-2,y+2,x+w-3,y+13,hips+w-4,waist-1,hips+w,hem-2,hips+w-4,hem-3,hips+w-7,waist-3)
 const gear=hero?outfit.gear:'none',belt=!short&&gear&&gear!=='none'
 const rows=belt?[waist-18,waist-10,waist-3,waist+10,waist+18]:[waist-18,waist-10,waist-2,waist+6,waist+14]
 const seamTop=rows[1]-3
 if(!shirt)p(ink,x+bias-9,seamTop,hips+bias-9,waist+12,hips+bias-9,hem)
 l(hi,hips-w+4,hem-3,hips-3,hem-2)
 if(!shirt){
  if(short){
   for(const side of [-1,1]){
    const xx=hips+(side<0?-13:9)
    b(ink,xx,waist+12,6,4);b(lap,xx+1,waist+13,4,2)
   }
   f(white,x+10,waist-11,x+13,waist-14,x+14,waist-12)
   l(ink,x+10,waist-10,x+14,waist-11)
  }
  if(hero&&outfit.ek1){
   const X=x+12,Y=waist-6
   b(cream,X-1,Y-2,3,5);b(cream,X-2,Y-1,5,3);b(ink,X,Y-2,1,5);b(ink,X-2,Y,5)
  }
  if(hero&&outfit.ek2){l(cream,x-7,rows[1]+3,x-4,rows[1]-1,3);l(ink,x-7,rows[1]+3,x-4,rows[1]-1)}
  for(const side of [-1,1])for(let j=0;j<5;j++){
   const xx=hips+side*(j?6:9)+bias+Math.round((x-hips)*(1-j/4)),yy=rows[j]
   o(ink,xx,yy,2);o(gold,xx,yy-1,1);b(sun,xx,yy-2)
  }
  if(belt){
   b('#c1c4cc',hips-w+1,waist,2*w,6);b(white,hips-w+1,waist+1,2*w,3)
   b(sun,hips-1,waist,7,6);b(brass,hips+1,waist+1,4,4);b(gold,hips+2,waist,2,5)
  }
  if(gear==='dagger'||gear==='sabre'){
   const end=gear==='dagger'?139:170,start=short?hem+1:waist-7,u=hips+(short?11:-15),v=u+(short?8:-8)
   l(ink,u,start,v,end,4);l(gear==='dagger'?gold:'#465670',u,start,v,end,2)
   b(gold,u-2,start+1,5,2);b(gold,v-2,end-3,5,3)
   if(!short){b(cream,hips-16,waist-10,2,7);b(sun,hips-17,waist-11,4,2)}
  }
 }else{
  p('#bfc6c8',x+bias,y+11,hips+bias,waist+5);for(let i=11;i<32;i+=7)b('#b0b1b1',x+bias,y+i,2,2)
 }
 const m=x+bias
 f('#a96754',x-5,y-11,x+6,y-11,x+5,y+3,x-5,y+3)
 f('#ffdcac',x-4,y-10,x+5,y-10,m+3,y,x-3,y)
 f('#c8c7bf',x-7,y-6,m,y,x+7,y-6,x+8,y+5,m,y+17,x-8,y+3)
 f(white,x-6,y-5,m,y+1,x+6,y-5,x+6,y+3,m,y+14,x-6,y+2)
 if(!shirt){
   f(night,x-6,y-4,x-11,y+1,x-8,y+3,x-12,y+4,m-2,y+14,m+1,y+12)
   f(night,x+6,y-4,x+11,y+1,x+8,y+3,x+13,y+4,m-9,seamTop,m,y+11)
   p(seam,x-11,y+4,m-4,y+12)
   p(seam,x+12,y+4,m+3,y+11,m-9,seamTop)
  for(const j of [-1,1])b(gold,x+j*9,y+3,2)
  if(!short)for(const j of [-1,1]){
    l(ink,x+j*7,y-4,x+j*(w+2),y+2,3)
    l('#bdaf94',x+j*8,y-3,x+j*(w+3),y+3)
    l('#e4d9bc',x+j*8,y-4,x+j*(w+3),y+2)
    b(gold,x+8*j,y-4,2,2)
  }
 }
 f(ink,m-6,y,m,y+2,m+6,y,m+6,y+5,m,y+4,m-6,y+6);b('#435063',m-1,y+2,2,3)
 if(capt){
  p('#4f596c',x+9,y-8,x+14,y-3,x+19,y+7,x+22,y+13,x+22,y+22)
  for(let i=0;i<6;i++)o('#969ba5',x+12+Math.round(i*1.9),y-4+i*3,2,3)
  b(gold,x+19,y+11,5,2);f('#828997',x+20,y+12,x+22,y+12,x+25,y+22,x+21,y+18,x+18,y+21)
 }
 g.save();if(M.turn){g.translate(x,y);g.rotate(M.turn);g.translate(-x,-y)}
 if(hero){
  const face=paper(88,68),hush=act==='whisper'
  const shut=hug&&n>=5&&focus||n===2||act==='stay'&&n===7
  const v=[shut?0:focus?4:5,2,hug||act==='cuff'?1:-1,focus?1:0,hug?2:focus?1:0,hug&&focus?3:focus?2:1,0,hush&&[5,7].includes(n)?2:0]
  v[8]=outfit.low?0:outfit.iris||0
  if(outfit.low)v.splice(0,8,shut?0:3,1,1,1,-2,0,0,0)
  paintKonstantinHead(face,outfit.low?'Sad':focus?'Shy':'Calm',v,'still',outfit.cap||'white',outfit.ribbon)
  g.drawImage(face.c,x-22+(hug&&focus?-1:1),y-34,44,34)
 }else{
  const shown=portrait(focus?'Happy':'Calm',null,n===3?'blink':'still',id,{cap,officerRank:outfit.officerRank})
  g.drawImage(shown,0,0,88,65,x-25,y-35,46,34)
 }
 g.restore()
}
const heroKiss=(id,act,outfit)=>id==='officer'&&act==='hug'&&outfit.variant===7
export function drawGesture(id,act,frame,outfit={},cap='blue'){
 const a=paper(240,194),{b,l,o}=a,n=Math.min(frameCount-1,Math.max(0,frame|0))
 if(act==='pinch'||act==='pat')return cheekFilm(a,id,n,outfit,act==='pat')
 if(!tracks[act])act='hand'
 const at=t=>t[n],capt=id==='captain',mate=id==='hagedorn',hug=['hug','linger'].includes(act)
 const hold=act==='linger',focus=n>=4&&(n<=8||hold||act==='offer'),lean=hold&&n>=8?8:hug?at(embrace):at(ease)
 const kiss=heroKiss(id,act,outfit)&&focus
 const gap=hug?21:act==='whisper'?23:act==='stay'?26:act==='tie'?28:act==='hand'?42:32
 const kFoot=120-gap,pFoot=120+gap
 const K={hero:true,id:'hero',short:outfit.coat==='jackett',shirt:outfit.coat==='shirt',foot:kFoot,w:14,lean,focus,hug}
 const P={hero:false,id,senior:outfit.officerRank==='Kapitänleutnant',foot:pFoot,w:capt?18:16,lean:-lean,focus,hug,capt}
 K.x=kFoot+lean;K.y=64+(hug&&focus?2:0)
 P.x=pFoot-lean;P.y=(capt?48:mate?57:53)+(act==='whisper'||act==='tie'?at(ease):hug&&focus?2:0)
 if(heroKiss(id,act,outfit)){
  const t=at([0,0,.08,.32,.68,.93,1,1,.76,.4,.12,0])
  K.turn=-.145*t;P.turn=-.18*t
  K.y=64-Math.round(t*2);P.y=53+Math.round(12*t)
  K.x=99+Math.round(10*t);P.x=141-Math.round(9*t)
  K.lean=K.x-99;P.lean=P.x-141
 }
 const PX=P.x-16
 backdrop(a,n,outfit.env)
 o('#573d39',pFoot,182,27,4);o('#573d39',kFoot,183,25,4)
 const lay=(who,side,po,hand='down',target)=>sleeve(a,who,side,po,hand,target)
 const still=(who,side)=>lay(who,side,who.hero?'pocket':'slack')
 const coat=who=>clothes(a,who,n,act,outfit,cap)
 const hero=()=>coat(K),partner=()=>coat(P)
 const framePose=at(tracks[act])
 if(hug){
  // The far arms slip behind the backs, the two visible arms cross at
  // different heights and re-open only after the hands release.
  if(!focus){lay(K,1,'rest');lay(P,-1,'loose')}
  partner();hero()
  lay(P,1,hold&&n>8?'hold':at(touch),focus?'flat':n<2||n===11?'down':'rest')
  lay(K,-1,framePose,focus?'flat':n<2||n===11?'down':'rest')
  return grade(a,outfit.env)
 }
 partner();hero()
 still(P,1)
 if(act!=='stay')still(K,-1)
 if(act==='hand'){
  // Elbows hang close to the rib cage. A short pulse comes from the wrists.
  const grip=n>=3&&n<=8,down=n===0||n===11
  const h=at([114,110,104,99,98,100,97,100,98,103,110,114])
  const d=at([26,16,9,5,5,5,5,5,5,10,16,26])
  const partnerH=grip?h-1:down?P.y+50:n===1||n===10?P.y+47:Math.min(P.y+41,h-2)
  lay(K,1,framePose,down?'down':'rest',[120-d,h])
  lay(P,-1,framePose,down?'down':'rest',[120+d,partnerH])
  if(grip){
   // Two interlocked thumbs, followed by the three visible fingers.
   const glove=capt?'#fffced':'#ffdab1',mid=capt?'#c4c4cb':'#d4906a'
   const his=K.shirt?'#ffe1bd':'#fffdee',shade=K.shirt?'#e0976c':'#c3c2c8'
   a.f(mid,115,h-1,119,h-3,123,h-3,125,h,122,h+4,119,h+4,115,h+2)
   a.f(glove,115,h-1,119,h-2,123,h-2,124,h,121,h+3,118,h+2)
   a.p(shade,114,h-1,117,h-4,120,h-4,123,h-2,121,h-1,118,h-2,116,h)
   a.p(his,115,h-1,117,h-3,120,h-3,122,h-2)
   for(let i=0;i<3;i++){b(shade,117+i*2,h+2+i%2,2,2);b(his,117+i*2,h+2+i%2,1,2)}
  }
 }else if(act==='offer'){
  const grip=n>=7,h=at([107,105,104,98,88,87,87,89,90,90,90,92])
  lay(K,1,framePose,grip?'rest':n>=3?'flat':n<=1?'down':'rest',grip?[116,h]:null)
  lay(P,-1,at(['still','still','rest','rest','ready','wait','reach','greet','greet','greet','greet','greet']),grip?'rest':n<2?'down':'rest',grip?[124,h-1]:null)
 }else if(act==='stay'){
  lay(K,-1,'tuck','rest',[K.x-4,103]);lay(K,1,framePose,n>=4?'rest':'down',n>=4?[K.x+4,104]:null)
  lay(P,-1,n>3?'behind':'rest')
 }else{
  const pull=act==='tug',dust=act==='cuff',secret=act==='whisper',tie=act==='tie'
  const y=P.y+(pull?34:dust?37:0)+(pull?at([0,0,0,0,0,2,5,1,4,0,0,0]):0)
  lay(P,-1,pull||dust?'rest':'loose','down',pull||dust?[PX-4,y+6]:null)
  let target=null
  if(focus){
   if(tie)target=[P.x-11,P.y+at([0,0,0,0,5,2,0,4,2,0,0,0])]
   else if(secret)target=[K.x+13,K.y-4]
   else if(dust||pull)target=[PX-12,y+(dust?at([0,0,0,0,-6,-3,2,-4,-7,0,0,0]):1)]
   else target=[PX-6,P.y+at([0,0,0,0,5,3,8,3,6,0,0,0])]
  }
  const hand=secret&&focus?'whisper':(dust||tie)&&focus?'brush':act==='shoulder'&&focus?'flat':n<=1||n>=10?'down':'rest'
  lay(K,1,framePose,hand,target)
  if(dust&&n===7){b(cream,PX-8,y-6,2);b(cream,PX-9,y-7)}
 }
 return grade(a,outfit.env)
}

export function grade({g,c},env){
 if(!env)return c
 const night=env.time<env.dawn-35||env.time>env.dusk+65
 const glaze=env.room?night?'#ffae5020':'#efbe7808':night?'#1826544a':env.key==='mist'?'#b9cdd136':env.key==='rain'?'#374b6e26':env.time>=env.dusk-80||env.time<=env.dawn+65?'#da7d541b':null
 if(glaze){g.fillStyle=glaze;g.fillRect(0,0,c.width,c.height)}
 return c
}

// Left edge of the thumb, fingertip, heel of the palm and two ends of the cuff.
// Each officer has his own exposure sheet. A closed hand is a different drawing,
// including the creases in the knuckles and the direction of the braid.
const cheeks={
 captain:[
  null,[105,42,104,34,117,42,119,31,127,46],[72,46,73,37,85,47,84,36,92,52],
  [59,51,63,45,73,53,72,41,80,56],[56,50,61,47,70,53,70,42,78,56],
  [56,50,61,48,69,53,69,42,77,56],[57,51,62,47,70,54,70,42,78,57],
  [57,51,62,48,70,54,70,43,78,57],[59,52,63,47,72,54,72,43,80,57],
  [68,47,69,40,81,50,80,39,87,53],[99,44,99,36,112,44,111,33,120,47],null],
 hagedorn:[
  null,[94,56,94,47,108,55,107,44,109,60],[67,54,67,42,81,52,81,42,84,58],
  [57,53,62,48,71,53,72,44,74,59],[55,51,61,49,69,51,70,43,72,58],
  [58,53,63,46,71,53,72,44,75,59],[56,51,61,48,70,51,71,42,73,58],
  [55,50,61,49,69,51,70,43,72,59],[58,52,62,47,71,53,72,44,75,59],
  [73,56,74,46,87,54,87,45,90,61],[101,62,102,53,115,60,116,51,119,66],null],
 officer:[
  null,[103,77,103,68,116,78,119,69,114,85],[83,68,84,56,96,68,101,60,96,76],
  [68,60,69,47,80,60,85,53,80,68],[60,54,63,46,72,56,77,49,73,65],
  [57,51,62,47,70,54,75,48,71,63],[57,51,62,48,70,54,75,47,71,63],
  [58,52,63,47,71,55,76,49,72,64],[59,53,63,46,72,56,77,50,73,65],
  [62,57,66,47,75,59,80,53,76,68],[84,71,85,60,98,71,102,64,98,79],null]
}
const peekCels=[
 // opening, horizontal gaze, vertical gaze, expression, mouth, tear
 [[4,2,-1,0,1],[5,2,-1,1,1],[5,2,0,1,1],[3,2,0,0,2],[0,0,0,-2,2],[0,0,0,-2,2,1],[2,2,-1,-2,1,2],[0,0,0,-2,2,3],[0,0,0,-2,2,3],[3,2,-1,-2,1,3],[4,2,-1,-2,1,2],[3,2,-1,1,1,1]],
 [[4,2,0,0,1],[4,2,-1,1,1],[6,2,-1,0,3],[5,2,0,0,3],[0,0,0,-2,2],[2,-2,1,0,1],[3,2,-1,0,5],[0,0,0,-2,3],[0,0,0,-2,3],[4,-2,0,-2,1],[3,-2,1,0,5],[4,2,-1,1,1]],
 [[4,2,-1,0,1],[3,1,0,2,1],[2,1,0,2,1],[0,0,0,3,1],[0,0,0,2,1],[0,0,0,2,2],[2,2,-1,1,1],[0,0,0,3,1],[0,0,0,3,2],[3,2,-1,1,1],[4,2,-1,2,1],[0,0,0,3,1]],
 [[4,2,-1,0,1],[4,2,-1,1,1],[5,2,0,0,2],[3,1,0,0,5],[0,0,0,-3,2],[1,2,0,-3,1,1],[4,2,-1,-2,1,1],[0,0,0,-2,2,2],[1,2,0,-2,1,2],[3,2,-1,-2,1,2],[0,0,0,-2,1,2],[4,2,-1,-2,1,1]]
]
export function cheekExpression(variant,n,iris=0){
 const [eyes,look,vert,smile,mouth,tears=0]=peekCels[variant%peekCels.length][n]
 return [eyes,look,vert,n<3?0:variant===2?1:3,smile,[1,1,2,3,4,4,4,4,4,3,3,2][n],tears,mouth,iris]
}
function cheekFilm(a,id,n,outfit,pat){
 const {g}=a,variant=outfit.variant||0,v=cheekExpression(variant,n,outfit.iris)
 const near=n>=3&&n<=8,capt=id==='captain',mate=id==='hagedorn',hold=!pat&&cheeks[id]?.[n]
 const plate=paper(120,97),{b,o,l,p,f}=plate
 backdrop(a,n,outfit.env)
 // The cap needs space beyond the crown. The neck yields under the palm.
 const bare=outfit.cap==='none',level=bare?7:13
 const tap=pat?(pats[id]||pats.officer)[n]:null
 if(pat)plate.g.translate(0,level)

 const shirt=outfit.coat==='shirt',dark=shirt?'#babfc5':'#181c29',base=shirt?'#eeeadd':'#232736',trim=shirt?'#fffbed':'#353a4a'
 const bow=near&&v[0]<2,L=73+(bow?1:0),R=72+(near?1:0)
 f(ink,4,97,8,L+8,13,L,25,65,34,62,35,54,53,54,55,62,72,R,78,R+6,84,97)
 f(base,6,97,9,L+9,14,L+1,26,66,38,63,54,63,71,R+1,77,R+7,82,97)
 f(trim,6,97,10,L+8,15,L+2,23,L+1,18,84,15,94)
 p(dark,15,96,20,83,17,91,24,89,21,95)
 f(dark,70,R+6,77,87,76,91,81,94,75,94,77,97,71,97,69,88)
 f(trim,66,R+2,73,R+4,76,R+10,69,R+6,64,83,58,88)
 f('#d68e72',35,57,52,56,53,66,46,70,34,65)
 f('#ffdcb1',42,61,51,57,52,65,46,69)
 f('#bfc2c2',31,59,45,69,55,60,59,69,47,87,31,71)
 f(white,34,63,45,70,55,63,55,71,47,84,35,70)
 if(!shirt){
   f(dark,31,62,47,85,55,61,66,74,61,76,68,76,57,84,39,96,37,97,38,89,39,85,22,76,28,76,23,74)
   f(trim,31,65,44,82,40,85,25,77,31,76,26,73)
   f(trim,56,65,63,73,57,75,64,76,57,82,39,94,46,83)
   p(seam,25,77,40,85);p(seam,64,76,57,82,39,96)
  if(outfit.coat!=='jackett')for(const [x,y,d] of [[12,L,1],[73,R,-1]]){
   for(let j=0;j<4;j++)l([ink,'#e5d8bc','#aa9d92',night][j],x,y+j,x+15*d,65+j)
   b(gold,x+14*d,66,2,2)
   if(outfit.rank==='Oberleutnant zur See')o(sun,x+7*d,Math.round((65+y)/2)+1,1)
  }
  for(const x of [29,59])b(gold,x,75,3)
  for(const x of [34,57]){o(ink,x,92,2);o(gold,x,91,2);b(sun,x-1,90,2);b(brass,x,92,2)}
 }else{
  p('#a3aebc',31,64,32,70,38,78,45,72,52,77,58,69,56,63)
  b('#dad8d2',43,73,2,24);b('#fffbee',45,73,2,24)
  for(const y of [81,92]){o('#a4acb6',46,y,2);o(white,46,y-1,1)}
 }
 f(ink,33,66,45,69,56,65,56,70,51,71,51,75,45,73,39,76,38,71,33,70)
 b(lap,39,70,3,3);b(seam,44,70,3,2);b(lap,48,69,2,3)
 if(pat)plate.g.translate(0,tap?.[4]||0)
 paintKonstantinHead(plate,variant===2?'Happy':'Pretend sad',v,'still',outfit.cap||'white',outfit.ribbon)
 if(near){
  if(!v[0]&&variant!==2){
   b('#ffedcc',31,41,11,3);b('#ffedcc',52,41,9,3)
   p('#795644',30,42,34,41,37,41,41,42);p('#795644',52,42,55,41,58,41,61,42)
  }
  if(v[6]&&!v[0]){
   b('#92c1dd',32,44,4,2);b(white,32,44,2);b('#92c1dd',57,44,3,2);b(white,58,44)
   if(v[6]>1){p('#8fc1dd',34,45,34,49,35,51,35,53);b('#eaffff',35,48,1,3);o('#a8cde2',35,53,1);b(white,35,53)}
  }
  if(v[6]===3){p('#74abcb',35,53,36,55,36,57);b('#f5ffff',36,55,1,2)}
 }
 if(tap){
  plate.g.setTransform(1,0,0,1,0,0)
  patHand(plate,id,tap,outfit,bare)
 }
 if(hold){
  const [x,y,t,h,u,k,A,B,C,D]=hold
  const edge=capt?'#615969':'#81453f',skin=capt?'#fffef2':'#ffe1b8',mid=capt?'#e1dfdf':'#edb48a',dim=capt?'#b2b3bd':'#c77d61',light=capt?'#ffffff':'#fff4d9'
  const contact=x<61&&t<=63
  if(contact){
   f('#cd7866',x-2,y+1,x+1,y-2,t+2,h+2,t+4,h+6,x+3,y+4)
   f('#ffb092',x-1,y+1,x+2,y-1,t+2,h+2,t+3,h+5,x+3,y+2)
   p('#db7666',x-3,y,x-2,y+1,x-2,y+2)
  }
  // Index finger arches over the cheek, then the thumb curls toward it.
  f(edge,t-1,h,t+1,h-2,t+6,h-2,u-1,k-7,A+2,B+1,C+3,D-2,u,k+6,x+7,y+5,x+3,y+4,x+2,y+1,u-6,k-1,t+1,h+2,t-1,h+1)
  f(mid,t,h,t+1,h-1,t+6,h-1,u-1,k-6,A+2,B+2,C+3,D-3,u,k+5,x+7,y+4,x+3,y+3,x+4,y+1,u-4,k-1,t+1,h+1)
  f(skin,t,h,t+5,h-1,u-1,k-6,A+1,B+2,C+2,D-5,u,k+2,u-5,k,t+3,h+1)
  p(light,t+1,h,t+5,h-1,u-1,k-6)
  p(dim,t+3,h+2,u-4,k-3,u-3,k-2)
  p(dim,u-5,k+2,u-2,k+3,u+1,k+2)
  if(!contact)p(edge,u-4,k,u-8,k-2,t+1,h+2)
  f(edge,x-1,y,x,y-2,x+2,y-2,x+6,y+1,u-2,k-2,u,k+3,u-2,k+5,x+6,y+5,x+2,y+3)
  f(skin,x,y,x+1,y-1,x+2,y-1,x+6,y+2,u-2,k-1,u-1,k+3,u-2,k+4,x+6,y+4,x+3,y+3)
  p(mid,x+1,y+1,x+4,y+3,x+7,y+4,u-2,k+4)
  b(light,x+1,y-1,2)
  if(!capt)p(mid,x+2,y-1,x+3,y+1,x+2,y+2)
  // Broad cuff opening with a short linen edge, then the rank braid.
  const upper=B+Math.round((capt?-.46:mate?-.18:.2)*(130-A)),lower=D+Math.round((capt?-.4:mate?-.1:.25)*(130-C))
  const stripe=(d,w,color)=>{
   const lineAt=(x,y,Y,n)=>[x+n,Math.round(y+(Y-y)*n/(130-x))]
   const U=n=>lineAt(A,B,upper,n),V=n=>lineAt(C,D,lower,n)
   f(color,...U(d),...U(d+w),...V(d+w),...V(d))
  }
  f(ink,A-2,B,C-2,D,130,lower,130,upper)
  stripe(-1,3,cream);stripe(2,2,ink)
  f(blue,A+3,B,C+3,D,130,lower-1,130,upper+1)
  f(lap,A+3,B+1,A+6,B+1,130,upper+2,130,upper+5)
  f(night,C+2,D-2,130,lower-5,130,lower-1,C+3,D)
  if(A<85)p(lap,A+26,B+Math.round((upper-B)*.45)+4,A+34,B+Math.round((upper-B)*.6)+3,A+30,B+Math.round((upper-B)*.54)+5)
  p(ink,A-1,B-1,130,upper-1);p(ink,C-1,D,130,lower)
  for(let z=0;z<(capt?4:mate?3:outfit.officerRank==='Kapitänleutnant'?2:1);z++){
   stripe(8+z*4,3,brass);stripe(8+z*4,2,gold);stripe(8+z*4,1,sun)
  }
 }
 g.drawImage(plate.c,0,0,240,194)
 return grade(a,outfit.env)
}

// First fingertip, wrist, pressure on the cap, thumb curl, angle of the arm.
// Egidy rests his gloved palm on the crown. Hagedorn taps twice. Matthias
// brushes forward with the pads of his fingers before letting go.
const pats={
 captain:[null,[95,31,121,22,0,3,-11],[66,16,96,8,0,1,-5],[39,12,73,8,0,1,-3],
  [32,20,68,14,1,1,-5],[30,21,66,15,2,0,-6],[31,21,67,15,2,0,-6],
  [32,20,68,14,1,0,-6],[37,15,72,10,0,1,-3],[55,12,88,7,0,3,-2],[90,22,118,16,0,4,-10],null],
 hagedorn:[null,[99,43,127,37,0,5,5],[72,26,103,17,0,4,6],[43,13,75,10,0,2,7],
  [34,21,68,17,2,1,6],[37,11,70,10,0,3,6],[35,20,70,16,1,1,7],
  [33,21,68,16,2,1,6],[41,11,74,9,0,3,7],[70,18,101,11,0,5,7],[96,29,125,22,0,5,6],null],
 officer:[null,[99,48,128,42,0,5,18],[75,25,106,20,0,3,18],[58,15,91,11,0,2,17],
  [42,14,75,12,0,1,14],[36,19,69,16,1,1,12],[33,21,67,16,2,1,13],
  [30,21,65,14,1,0,14],[28,18,63,12,0,0,14],[45,12,78,8,0,2,13],[84,28,112,19,0,4,15],null]
}
function patHand({p,f,b,l},id,[x,y,w,h,press,curl,angle],outfit,bare){
 const capt=id==='captain',mate=id==='hagedorn'
 const line=capt?'#474359':'#7d473b',shadow=capt?'#bcbacf':'#c27a57',mid=capt?'#e2e0dc':'#efb488',skin=capt?'#fffef2':'#ffdfb4',light=capt?'#ffffff':'#fff3d4'
 if(bare){y-=2;h-=2}
 // Finger joints on a shallow arc. Flattening the fingers also fans the thumb.
 const q=x+10,k=w-14,j=Math.min(y-2,h+1)-press,r=w-6
 f(line,x+3,y-6,q,y-9,k,h-6,r,h-6,w+2,h-8,w+3,h+5,w-5,h+4,k,h+5,q,y+1,x+4,y+4,x+2,y+3,x+3,y+1,x,y+1,x-1,y-2)
 f(shadow,x+3,y-5,q,y-8,k,h-5,r,h-5,w+2,h-6,w+2,h+4,r,h+3,k,h+4,q,y,x+5,y+3,x+3,y+3,x+5,y-1,x,y,x+1,y-3)
 f(mid,x+3,y-5,q,y-8,k,h-5,r,h-5,w+2,h-6,w+2,h+2,k,h+3,q,y-1,x+5,y+2,x+6,y-2,x+1,y)
 f(skin,x+2,y-3,q,y-8,k,h-5,r,h-5,w+1,h-6,w+1,h,k,h+1,q,y-3,x+1,y-1)
 p(light,x+3,y-4,q,y-7,q+5,y-6)
 p(shadow,x+2,y-1,q,y-4,k,j-1)
 p(shadow,x+4,y+1,q+1,y-2,k,j+1)
 // The thumb presses just over the seam, never over the eyes.
 const t=k-5+curl,u=h+6+curl
 f(line,t-1,u,t,u-3,k+2,h+1,r,h-1,w,h+2,r,h+4,t+2,u+2,t,u+2)
 f(mid,t,u,t+1,u-2,k+2,h+1,r,h-1,w,h+1,r,h+3,t+2,u+1,t,u+1)
 f(skin,t+1,u,t+2,u-2,k+2,h,r,h-2,w,h-2,w,h+1,r,h+2,t+3,u)
 p(light,t+1,u-1,t+3,u-2)
 if(!capt)p(mid,t+3,u-2,t+5,u-1)
 // Tapered cuff and dark cloth, cropped by the right frame edge.
 const end=136,top=h-9,base=h+6
 const at=(dx,dY=0)=>[w+dx,top+Math.round(angle*dx/(end-w))+dY]
 const bt=(dx,dY=0)=>[w+dx-3,base+Math.round((angle+4)*dx/(end-w))+dY]
 const band=(c,d,z)=>f(c,...at(d),...at(d+z),...bt(d+z),...bt(d))
 f(ink,...at(-1),...at(end-w),...bt(end-w),...bt(-1))
 band(white,0,3)
 f(blue,...at(4,1),...at(end-w,1),...bt(end-w,-1),...bt(4,-1))
 f(lap,...at(4,1),...at(end-w,1),...at(end-w,6),...at(4,3))
 f(night,...bt(4,-1),...bt(end-w,-1),...bt(end-w,-5),...bt(4,-3))
 for(let i=0;i<(capt?4:mate?3:outfit.officerRank==='Kapitänleutnant'?2:1);i++){
  band(brass,9+i*4,3);band(gold,9+i*4,2);l(sun,...at(9+i*4),...bt(9+i*4))
 }
}
