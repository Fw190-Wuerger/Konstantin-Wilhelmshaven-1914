export function band(active,quiet=()=>false){
 const audio=new Audio(),files=['marine','matrosen','kranz'],titles=['Unsere Marine','Matrosenlied','Heil dir im Siegerkranz']
 let index=0,wait=0,blocked=false,started=false,here=false,serial=0,card,announced=false
 audio.preload='none'
 function select(){announced=false;audio.src='./music/'+files[index]+'.mp3'}
 audio.onplaying=()=>{
  if(announced||!active())return
  announced=true
  if(!card){card=document.createElement('aside');card.setAttribute('role','status');card.className='bandTicket';document.body.append(card)}
  const zh=document.documentElement.lang==='zh-CN'
  card.innerHTML='<div aria-hidden="true">♫</div><section><small>'+(zh?'港口军乐':'HARBOUR BAND')+'　·　0'+(index+1)+' / 03</small><strong lang="de">'+titles[index]+'</strong><span>'+(zh?['我们的海军','水兵之歌','万岁，胜利者的桂冠']:['Our Navy','Sailors’ Song','Hail to Thee in the Victor’s Crown'])[index]+'</span></section>'
  card.getAnimations().forEach(a=>a.cancel());card.style.opacity=0
  card.animate([{opacity:0},{opacity:1,offset:.09},{opacity:1,offset:.72},{opacity:0}],4200)
 }
 function refresh(gesture=false){
  const s=active()
  if((!s||s.bandOff)&&here){here=false;clearTimeout(wait);wait=0;card?.getAnimations().forEach(a=>a.cancel())}
  if(!s||s.bandOff||document.hidden){if(started)audio.pause();started=false;serial++;return}
  if(!here){here=true;index=Math.floor(Math.random()*3);select();blocked=false}
  audio.volume=(s.bandLevel??.24)*(quiet() ? .32 : 1)
  if(started||wait||blocked&&!gesture)return
  blocked=false;started=true;const ticket=++serial
  audio.play().catch(()=>{if(ticket===serial){blocked=true;started=false}})
 }
 audio.onended=()=>{started=false;wait=setTimeout(()=>{wait=0;index=(index+1)%3;select();refresh()},4000)}
 for(const key of ['pointerup','keydown'])window.addEventListener(key,()=>refresh(true))
 document.addEventListener('visibilitychange',()=>refresh())
 setInterval(()=>refresh(),200)
 return ()=>refresh(true)
}
