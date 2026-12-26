import {paper} from './art.js'
import {portrait,serviceCap} from './face.js'
export function dawn(host){
 const pen=paper(192,112),{g,b,l,p,f,c}=pen
 const src=[...document.querySelectorAll('.cafeScene canvas, #villaBackdrop canvas,canvas#villaBackdrop')].find(el=>el.offsetWidth)||document.getElementById('world')
 const bg=paper(192,112)
 const scale=Math.max(192/src.width,112/src.height),w=src.width*scale,h=src.height*scale
 bg.g.drawImage(src,(192-w)/2,(112-h)/2,w,h)
 bg.g.fillStyle='rgba(12,20,39,.32)';bg.g.fillRect(0,0,192,112)
 host.append(c);c.style.cssText='display:block;width:100%;height:auto;image-rendering:pixelated'
 const start=performance.now()
 let last=-1
 function draw(){
 if(!c.isConnected)return
 const i=Math.min(107,Math.floor((performance.now()-start)*.018))
 if(i<107)requestAnimationFrame(draw)
 if(last===i)return
 last=i
 g.drawImage(bg.c,0,0)
 const shut=i>=15&&i<54,open=i<9?3:i<15?2:i<54?1:i<59?2:i<65?3:4
 const y=shut?1:0
 g.save();g.translate(52,y)
 g.drawImage(portrait('Sad',[open,0,Math.min(2,open-1),3,-2,1,0,0],shut?'blink':'still','hero',{cap:'none'}),0,0)
 f('#181a28',0,94,87,94,90,113,-3,113)
 for(let d of [-1,1]){
 let x=d<0?33:58,t=i-(d<0?14:20)
 if(t<0)continue
 let end=44+Math.min(12,Math.floor(t*.65))
 b('#9fcde3',x-1,44,4,2);b('#fffef4',x-1,44,2)
 l('#99c6da',x,45,x-d,end,2);b('#faffff',x-d,end,2)
 let a=(t-19)%30
 if(t>19&&a<13)b('#d0eff7',x-d,57+Math.floor(a*a*.18),2,3)
 }
 g.restore()
 g.save();g.translate(0,78);g.translate(52,0);serviceCap(pen,'white');g.restore()
 for(let side of [0,1]){
 g.save();if(side){g.translate(192,0);g.scale(-1,1)}
 f('#121322',48,112,53,103,65,98,78,110,78,113)
 f('#353849',51,112,54,105,65,101,72,112)
 f('#4a3030',61,112,61,104,67,98,74,98,80,101,79,104,77,104,78,108,75,112)
 f('#da9271',62,112,62,104,67,99,74,99,79,101,78,103,76,103,77,108,74,112)
 f('#ffe2bc',63,110,63,104,68,99,73,99,78,101,78,102,71,102,76,104,76,105,70,105,75,107,75,108,69,108,73,110,72,112,66,112)
 p('#fff4ce',66,102,69,100,73,100)
 g.restore()
 }
 }
 draw()
}
