import {grant} from './feelings.js'
// Calendar-based uniform covers and a single voluntarily accompanying character.
export function npcCap(day){
 const d=new Date(Date.UTC(1914,5,day)),m=d.getUTCMonth(),n=d.getUTCDate()
 return (m===3&&n===30||m>=4&&m<=8)?'white':'blue'
}
export const navalRole=id=>['captain','hagedorn','officer','sailor','boat','ladder'].includes(id)
export const companionMode=(r,id,mode)=>!!r&&r.trust>=(mode==='hand'?8:1)&&(mode!=='hand'||id!=='dog')
export function walkingCompanion({state,get,nav,open,create,tracked,save,onRelease}){
 let active=null,queue=[],repath=0,phase=0,dir='front',target=null,side=1
 const extras=new Map()
 const real=id=>get(id)
 function move(x,z){
  if(!active)return
  active.a.x=x;active.a.z=z
  if(active.roving){active.p.x=x;active.p.z=z;active.p.deck=z<-40
   if(active.p.id==='officer')active.p.room=active.p.deck?state().currentShip?.toUpperCase():undefined}
 }
 function dismiss(){
  if(active&&!active.roving){
   active.a.sp.visible=active.a.sh.visible=false
   if(active.p.a)active.p.a.sp.visible=active.p.a.sh.visible=true
  }
  if(active?.roving)onRelease?.(active.p.id)
  active=null;queue=[];target=null;delete state().companion;save()
 }
 function attach(id,mode='follow',restore=false){
  const p=real(id);if(!p)return false
  if(active?.p.id===id){state().companion={id,mode};queue=[];target=null;save();return true}
  dismiss()
  const roving=tracked(p),s=state()
  const a=roving?p.a:extras.get(id)||create(p)
  if(!a)return false
  if(!roving){extras.set(id,a);a.sp.visible=a.sh.visible=true;if(p.a)p.a.sp.visible=p.a.sh.visible=false}
  if(!restore)grant(s,'company')
  active={p,a,roving,mode};state().companion={id,mode}
  if(restore||p.deck!==!!s.ship){const n=nav.nearest(s.x+.85,s.z);if(n)move(...n)}
  else move(p.x,p.z)
  dir='front';phase=0;side=1;queue=[];target=null;repath=0;save();return true
 }
 // Boarding and launch rides may move the player between disconnected surfaces.
 function transfer(){
  if(!active)return
  const s=state(),n=nav.nearest(s.x+.9*Math.cos(s.yaw),s.z-.9*Math.sin(s.yaw))
  if(n)move(...n);else move(s.x,s.z)
  queue=[];target=null;repath=0
 }
 const face=(d,step,blink,pose='still')=>active?.a.face(d,step,blink,'Calm',pose)
 function tick(dt,t,dx,dz,heroDir,paused=false){
  if(!active)return {hand:0}
  const s=state(),a=active.a,hold=s.companion?.mode==='hand',dog=active.p.id==='dog'
  if(!dog&&s.seat?.guest===active.p.id){
   move(s.x+.5,s.z)
   const yaw=Math.sin(s.yaw)
   dir=Math.abs(yaw)>.73?(yaw>0?'left':'right'):Math.cos(s.yaw)<0?'back':'front'
   face(dir,0,t%4640<124,'seat3d::0')
   return {hand:0}
  }
  if(paused)return {hand:0}
  if((a.z<-40)!==!!s.ship)transfer()
  const moved=Math.hypot(dx,dz),len=Math.hypot(a.x-s.x,a.z-s.z)
  const ux=Math.cos(s.yaw),uz=-Math.sin(s.yaw)
  // Choose the free side and keep it stable through narrow passages.
  let x,z
  if(hold){
   let r=active.p.id==='captain'?1.08:active.p.id==='officer'?1.02:.91
   x=s.x+ux*r*side;z=s.z+uz*r*side
   if(!open(x,z)){
    const X=s.x-ux*r*side,Z=s.z-uz*r*side
    if(open(X,Z)){side=-side;x=X;z=Z}
   }
  }else if(moved>.001){x=s.x-dx/moved*1.35;z=s.z-dz/moved*1.35}
  else if(len>1.65){x=s.x+(a.x-s.x)/len*1.35;z=s.z+(a.z-s.z)/len*1.35}
  else{x=a.x;z=a.z}
  const desired=open(x,z)?[x,z]:nav.nearest(x,z,3)||nav.nearest(s.x,s.z)
  if(!desired)return {hand:0}
  const [tx,tz]=desired
  const direct=Math.hypot(tx-a.x,tz-a.z)
  const clear=direct<2.4&&Array.from({length:Math.max(1,Math.ceil(direct/.15))},(_,i)=>{
   const v=(i+1)/Math.max(1,Math.ceil(direct/.15));return open(a.x+(tx-a.x)*v,a.z+(tz-a.z)*v)
  }).every(Boolean)
  if(clear){queue=direct>.13?[[tx,tz]]:[];target=desired}
  else if(t>=repath&&(!target||Math.hypot(tx-target[0],tz-target[1])>.45||!queue.length)){
   queue=nav.path(a.x,a.z,tx,tz,.28)||[];target=desired;repath=t+320
  }
  let travel=dt*(dog?3.45:Math.min(5.3,Math.max(2.65,moved/Math.max(dt,.01)+.55,len>3?4.7:0)))
  let ox=a.x,oz=a.z
  while(queue.length&&travel>0){
   const [X,Z]=queue[0],d=Math.hypot(X-a.x,Z-a.z)
   if(d<=travel){move(X,Z);queue.shift();travel-=d}
   else{move(a.x+(X-a.x)*travel/d,a.z+(Z-a.z)*travel/d);travel=0}
  }
  const vx=a.x-ox,vz=a.z-oz,d=Math.hypot(vx,vz),sx=(a.x-s.x)*ux+(a.z-s.z)*uz,depth=(a.x-s.x)*Math.sin(s.yaw)+(a.z-s.z)*Math.cos(s.yaw)
  if(d>.006){const u=vx*ux+vz*uz,v=vx*Math.sin(s.yaw)+vz*Math.cos(s.yaw);dir=Math.abs(u)>Math.abs(v)?u<0?'left':'right':v<0?'back':'front';phase=(phase+d*7)%8}
  const joined=hold&&!s.seat&&Math.abs(sx)>.65&&Math.abs(sx)<1.35&&Math.abs(depth)<.35
  // At walking distance both hands angle towards one another. Fall back to ordinary
  // walking whenever an obstacle temporarily separates the pair.
  if(joined)dir=heroDir
  const hand=joined?Math.sign(sx):0
  face(dir,d>.006?1+Math.floor(phase):0,t%4600<115,dog?'happy':hand?'hold'+(hand>0?'Left':'Right'):'still')
  return {hand}
 }
 function restore(){const c=state().companion;if(c?.id)attach(c.id,c.mode,true)}
 return {attach,dismiss,transfer,tick,restore,get active(){return active},get id(){return active?.p.id}}
}
