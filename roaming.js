// Independent, obstacle-aware walks. The port and upper deck are distinct
// connected components; a transfer always walks to the launch / gangway first.
export function gridNavigator({cols,rows,walkable,gx,gz}){
 const n=cols*rows,cell=(x,z)=>Math.round((x-gx(0))/.4)+cols*Math.round((z-gz(0))/.4)
 function nearest(x,z,r=5){
  const i=cell(x,z),col=i%cols,row=Math.floor(i/cols)
  let best=-1,d=Infinity
  for(let y=-r;y<=r;y++)for(let a=-r;a<=r;a++){
   const c=col+a,k=row+y,j=k*cols+c
   if(c<0||c>=cols||k<0||k>=rows||!walkable[j])continue
   const h=Math.hypot(x-gx(j),z-gz(j))
   if(h<d){best=j;d=h}
  }
  return best<0?null:[gx(best),gz(best)]
 }
 function path(x,z,tx,tz,reach=.65){
  const startPos=nearest(x,z)
  if(!startPos)return null
  const start=cell(...startPos),prev=new Int32Array(n),queue=new Int32Array(n)
  prev.fill(-1);prev[start]=start
  let head=0,tail=1,end=start,best=Infinity
  queue[0]=start
  while(head<tail){
   const i=queue[head++],col=i%cols,row=Math.floor(i/cols),d=Math.hypot(tx-gx(i),tz-gz(i))
   if(d<best){best=d;end=i}
   if(d<=reach)break
   for(let y=-1;y<=1;y++)for(let a=-1;a<=1;a++){
    if(!y&&!a)continue
    const c=col+a,r=row+y,j=r*cols+c
    if(c<0||c>=cols||r<0||r>=rows||!walkable[j]||prev[j]!==-1)continue
    if(a&&y&&(!walkable[i+a]||!walkable[i+y*cols]))continue
    prev[j]=i;queue[tail++]=j
   }
  }
  if(best>2.05)return null
  const route=[]
  for(let i=end;i!==start;i=prev[i])route.push([gx(i),gz(i)])
  route.reverse()
  if(Math.hypot(x-startPos[0],z-startPos[1])>.12)route.unshift(startPos)
  return route
 }
 return {nearest,path}
}
const PIER={x:17.4,z:-6.8},GANGWAY={x:5.9,z:-56.8}
const shoreStops=['bench','cafe','rest','post','news','music','books','squareSeat','stamp','crane','eastSeat','look','boat','glass','bridge','marketSeat','fish','tram','railSeat']
const deckStops=['telegraph','signalBridge','seatFore','chain','bow','chart','berth','mess','bell','seatAft','boats','weather','aftScope','stern','ladder']
export function dutyZone(id,time,day=0){
 const h=(time%1440)/60+(day?((day+id.length)%3-1)*0.5:0)
 if(id==='hagedorn')return !(h>=17&&h<18)
 if(id==='officer')return !(h>=11&&h<18)
 if(id==='captain')return !((h>=10&&h<12.5)||(h>=16&&h<18))
 return false
}
const heading=(dx,dz,yaw,previous)=>{
 const a=dx*Math.cos(yaw)-dz*Math.sin(yaw),b=dx*Math.sin(yaw)+dz*Math.cos(yaw)
 const side=previous==='left'||previous==='right'
 return Math.abs(a)>Math.abs(b)*(side?.88:1.12)?a<0?'left':'right':b<0?'back':'front'
}
export function rovingOfficers({day=()=>0,people,anchors,nav,time,forced=()=>false,ship=()=>'',ashore=()=>false,stopFor=()=>null}){
 const states=people.map((p,i)=>({p,i,queue:[],cursor:i?5:1,phase:i*2,wait:2+i,transfer:null,flipped:false,dir:'front'}))
 const tracked=p=>states.some(r=>r.p===p)
 const original=new Map(people.map(p=>[p.id,{x:p.x,z:p.z,deck:p.deck}]))
 const sync=(r,x,z)=>{
  r.p.x=r.p.a.x=x;r.p.z=r.p.a.z=z
  r.p.deck=z<-40
  if(r.p.id==='officer')r.p.room=r.p.deck?ship().toUpperCase():undefined
 }
 function place(r,point){
  const n=nav.nearest(point.x,point.z)
  if(n)sync(r,...n)
 }
 function reset(minutes=time()){
  for(let r of states){
   const deck=!ashore(r.p.id)&&(forced(r.p.id)||dutyZone(r.p.id,minutes,day())),base=original.get(r.p.id)
   const same=deck===base.deck
   place(r,same?base:deck?GANGWAY:PIER)
   r.stop=null;r.queue=[];r.cursor=r.i?5:1;r.wait=2+r.i;r.transfer=null;r.phase=0;r.dir='front';r.p.a.dir='front'
  }
 }
 function next(r){
  const list=r.p.deck?deckStops:shoreStops
  for(let tries=0;tries<list.length;tries++){
   const key=list[(r.cursor+++(r.p.id==='captain'?3:0))%list.length],point=anchors.get(key)
   if(!point||Math.hypot(r.p.x-point.x,r.p.z-point.z)<2.4)continue
   const q=nav.path(r.p.x,r.p.z,point.x,point.z)
   if(q?.length){r.queue=q;return true}
  }
  return false
 }
 function tick(dt,t,minutes,yaw,player,locked,indoors=false,companion=null){
  for(let r of states){
   const p=r.p,desired=!ashore(p.id)&&(forced(p.id)||dutyZone(p.id,minutes,day()))
   if(p.hidden||p.id===companion)continue
   const close=player&&p.deck===!!player.ship&&!indoors&&Math.hypot(p.x-player.x,p.z-player.z)<1.75
   const near=close||p===locked
   if(near){
    if(close)r.dir=heading(player.x-p.x,player.z-p.z,yaw,r.dir)
    p.a.dir=r.dir;p.a.face(r.dir,0,(t+r.i*713)%4700<125)
    continue
   }
   // A time jump requests a new destination, not a discontinuous teleport.
   if(desired!==p.deck&&r.transfer!==desired){
    const gate=p.deck?GANGWAY:PIER
    r.stop=null;r.queue=nav.path(p.x,p.z,gate.x,gate.z)||[];r.transfer=desired;r.wait=0
   }else if(desired===p.deck&&r.transfer!==null){r.transfer=null;r.queue=[];r.wait=.5}
   // Follow the same grid as ordinary walks. An approach or an invitation
   // may interrupt a break. Never hold the NPC across a watch change.
   const stop=r.transfer===null?stopFor(p.id,minutes):null
   if(stop!==r.stop&&r.transfer===null){
    if(r.stop){r.queue=[];r.wait=0}
    r.stop=stop
    if(stop){r.wait=0;r.queue=[]}
   }
   if(!r.queue.length){
    r.wait-=dt
    if(r.wait<=0){
     if(r.transfer!==null){
      const gate=p.deck?GANGWAY:PIER
      if(Math.hypot(p.x-gate.x,p.z-gate.z)<2){
       place(r,r.transfer?GANGWAY:PIER);r.transfer=null;r.wait=2.2
      }else{
       const q=nav.path(p.x,p.z,gate.x,gate.z)
       if(q?.length)r.queue=q;else{r.transfer=null;r.wait=4}
      }
     }else if(stop&&anchors.has(stop)){
      const a=anchors.get(stop)
      if(Math.hypot(p.x-a.x,p.z-a.z)>1.85){
       r.queue=nav.path(p.x,p.z,a.x,a.z,1.25)||[]
       if(!r.queue.length)r.wait=5
      }else r.wait=3
     }else if(!next(r))r.wait=2.5
    }
   }
   const ox=p.x,oz=p.z
   let travel=dt*(p.id==='captain'?1.58:1.72)
   while(r.queue.length&&travel>0){
    const [x,z]=r.queue[0],d=Math.hypot(x-p.x,z-p.z)
    if(d<=travel){sync(r,x,z);travel-=d;r.queue.shift();if(!r.queue.length)r.wait=r.transfer!==null?1.4:3+r.i*1.1}
    else{const k=travel/d;sync(r,p.x+(x-p.x)*k,p.z+(z-p.z)*k);travel=0}
   }
   const dx=p.x-ox,dz=p.z-oz,d=Math.hypot(dx,dz)
   if(d>.001){
    r.dir=heading(dx,dz,yaw,r.dir);r.phase=(r.phase+8*d/1.25)%8
   }
   p.a.dir=r.dir;p.a.face(r.dir,d>.001?1+Math.floor(r.phase):0,(t+r.i*713)%4700<125)
  }
 }
 reset()
 function release(id){const r=states.find(r=>r.p.id===id);if(r){r.queue=[];r.transfer=null;r.wait=.5}}
 function approach(id,x,z){
  const r=states.find(r=>r.p.id===id)
  if(!r||r.transfer!==null)return false
  const q=nav.path(r.p.x,r.p.z,x,z,1.03)
  if(!q?.length)return false
  r.queue=q;r.wait=4;return true
 }
 return {tick,reset,tracked,release,approach}
}
