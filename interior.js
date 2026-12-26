import {paper} from './art.js'
// Integer-pixel light maps multiply the material colours instead of putting grey fog over them.
// Draw at half resolution with nearest-neighbour sampling; cache each lighting condition.
export function roomLight(w,h,lamps){
 const map=paper(Math.ceil(w/2),Math.ceil(h/2))
 let prev=''
 const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n)}
 return (g,night,on,time,ports=[293])=>{
  const n=Math.round(clamp(night)*20)/20,angle=Math.round((time-720)/90),key=n+'/'+angle+'/'+on
  if(prev!==key){
   prev=key
   const W=map.c.width,H=map.c.height,img=map.g.createImageData(W,H)
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const x=i*2+1,y=j*2+1,d=Math.max(0,y-68)
    let day=0,lit=0,bounce=0
    for(let port of ports)day=Math.max(day,Math.exp(-(((x-port-angle*d*.05)/(56+d*.52))**2)-(d/235)**2)*smooth((y-13)/40))
    if(on)for(const [lx,ly,strength=1] of lamps){
     const dx=x-lx,dy=y-ly
     const broad=Math.exp(-((dx/176)**2+(dy/168)**2))
     const pool=dy>=-4?Math.exp(-((dx/(33+Math.max(0,dy)*.82))**2+(dy/146)**2)):0
     const near=Math.exp(-((dx/48)**2+(dy/57)**2))
     lit=Math.max(lit,strength*Math.max(pool*.92,near*.93,broad*.34))
     bounce=Math.max(bounce,broad*strength)
    }
    const edge=(Math.abs(x-w/2)/(w/2))**2*.11+(y/h)**2*.075
    const ambient=[.83-.56*n,.79-.50*n,.73-.37*n]
    const cold=day*(1-n)*.2+day*n*.055
    const k=(i+j*W)*4
    const gain=lit*(.29+.69*n),fill=bounce*(.065+.12*n)
    // Warm, golden electrical light, with blue-green shadows and reflected timber colour.
    for(let a=0;a<3;a++){
     const v=ambient[a]-edge+cold*[.78,1.03,1.35][a]+gain*[1,.72,.38][a]+fill*[1,.48,.22][a]
     img.data[k+a]=Math.round(clamp(v)*63)*4
    }
    img.data[k+3]=255
   }
   map.g.putImageData(img,0,0)
  }
  g.save();g.imageSmoothingEnabled=false;g.globalCompositeOperation='multiply';g.drawImage(map.c,0,0,w,h);g.restore()
 }
}
