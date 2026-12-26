import {flowers,sprout} from './insignia.js'
import {paper,actor} from './art.js'
import {L,tr} from './journal.js'
import {outfitFor} from './wardrobe.js'
export function nursery({show,add,btn,s,adjust,save,close}){
 show('Königstraße · Gärtnerei','rose','',true)
 const {c,g,b,f,o,l}=paper(360,172),seeds=s.seedlings??={}
 c.className='memoryPlate';add('<div></div>').append(c)
 b('#aacbce',0,0,360,172);b('#78865a',0,57,360,115)
 for(let i=0;i<37;i++){let x=i*10;o('#435947',x,44,19,18+i%5*3);o('#697950',x-4,40,14,15+i%5*3);b('#f8e9c6',x,43,5,35)}
 for(let y of [49,68])b('#e9d6b0',0,y,360,4)
 b('#d1b594',0,96,360,52)
 for(let i=0;i<320;i++)b(i%2?'#ebd3a9':'#b49981',i*137%360,97+i*13%51,3,1)
 const names=flowers
 for(let j=0;j<4;j++){
  let x=11+j*87
  b('#563837',x,82,75,21);b('#a96b48',x+2,85,71,14);b('#dd9963',x,83,75,2)
  for(let i=0;i<24;i++){
   let u=x+5+(i*23%65),v=59+i*11%24
   l('#3d5937',u,87,u,v,2);o('#557346',u+3,v+6,5,3);o('#88a355',u-2,v+8,4,2)
   o(['#5373d3','#fffbde','#8660ac','#d76a77'][j],u,v,4,3);o('#f1c369',u,v,1)
  }
 }
 for(let i=0;i<72;i++){let x=i*5;o('#34573d',x,168,10,12+i%5);o('#78924c',x,164,7,7);o('#ffe7a8',x,157+i%6,2)}
 const bg=g.getImageData(0,0,360,172)
 let x=170,to=170,pick=-1
 const note=add('<p class="asideThought"></p>'),list=add('<div class="grid"></div>')
 note.textContent=L('点小径散步，走到花箱前挑选花苗。','Tap the path to walk or a planter to browse.')
 function walk(pos,n){to=Math.max(15,Math.min(344,pos));pick=n;list.replaceChildren()}
 function browse(j){list.replaceChildren();note.textContent=tr(names[j])+'　·　'+L('带回波茨坦种在花坛里。','For the garden in Potsdam.')
 btn(L('买一株','Buy a plant'),()=>{if(s.cash<15)return;seeds[j]=(seeds[j]||0)+1;adjust(1,0,-15,2);save();browse(j)},'0.15 M · × '+(seeds[j]||0),s.cash<15,list).prepend(sprout(j))}
 c.onclick=e=>{const r=c.getBoundingClientRect(),u=(e.clientX-r.left)*360/r.width,j=Math.max(0,Math.min(3,Math.floor((u-5)/87)));if((e.clientY-r.top)*172/r.height<104)walk(48+j*87,j);else walk(u,-1)}
 const nav=add('<div class="grid"></div>')
 names.forEach((n,i)=>btn(tr(n),()=>walk(48+i*87,i),'',false,nav).prepend(sprout(i)))
 btn('Leave',close)
 let prev=0
 function frame(t){if(!c.isConnected)return;requestAnimationFrame(frame);if(t-prev<45)return;prev=t
  const d=to-x;x+=Math.sign(d)*Math.min(Math.abs(d),5)
  if(x===to&&pick>=0){browse(pick);pick=-1}
  g.putImageData(bg,0,0);o('#51343255',x,140,15,3);g.save();g.translate(x,140);if(d>0)g.scale(-1,1)
  g.drawImage(actor('hero',d?'side':'front',d?1+Math.floor(t/95)%8:0,t%3400<100,'Calm','still',outfitFor(s)),-21,-58,42,58);g.restore()
 }
 requestAnimationFrame(frame)
}
