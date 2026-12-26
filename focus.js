// Hit areas stay generous on touch screens. Trace the smaller visible silhouette.
const shapes={
 desk:[217,145,230,114,437,114,458,145,458,152,454,152,454,220,357,220,357,170,233,170,233,220,222,220,222,152,217,152],
 player:[373,146,373,129,385,123,428,122,438,113,438,106,414,99,402,109,389,108,373,93,369,70,373,57,391,46,405,48,418,63,425,86,447,97,449,115,441,129,443,146],
 lamp:[330,107,338,85,358,85,366,107,352,107,352,126,361,130,361,134,336,134,336,130,344,126,344,107],
 coffee:[67,151,67,141,80,137,80,123,71,118,71,96,85,94,91,86,105,86,112,94,123,96,123,118,111,125,111,137,124,141,124,151],
 counter:[337,121,498,121,498,182,337,182],
 seat:[489,206,501,197,503,150,606,150,608,197,620,206,620,239,612,239,612,251,600,251,600,239,509,239,509,251,496,251,496,239,489,239]
}
export function traceObjects(canvas,items){
 let hover,press,expires=0
 const hit=e=>{
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width,y=(e.clientY-r.top)*canvas.height/r.height
  return items.findLast(({box:[a,b,c,d]})=>x>=a&&x<=c&&y>=b&&y<=d)
 }
 canvas.onpointermove=e=>{if(e.pointerType!=='touch'){hover=hit(e);canvas.style.cursor=hover?'pointer':'default'}}
 canvas.onpointerleave=()=>{hover=null}
 canvas.onpointerdown=e=>{press=hit(e);expires=performance.now()+700;paint()}
 function paint(target){
  const item=target||hover||(performance.now()<expires&&press)
  if(!item)return
  const g=canvas.getContext('2d'),[x,y,u,v]=item.box,id=item.id,path=shapes[id]
  g.save();g.beginPath()
  if(path){for(let i=0;i<path.length;i+=2)g.lineTo(path[i],path[i+1]);g.closePath()}
  else if(id==='window')g.arc(294,64,36,0,Math.PI*2)
  else if(id==='port')for(const a of [191,292]){g.moveTo(a+35,72);g.arc(a,72,35,0,Math.PI*2)}
  else if(id==='tea')g.ellipse(211,164,75,21,0,0,Math.PI*2)
  else if(id==='clock')g.arc(386,70,28,0,Math.PI*2)
  else if(g.roundRect)g.roundRect(x,y,u-x,v-y,5)
  else g.rect(x,y,u-x,v-y)
  g.lineWidth=3;g.strokeStyle='#3c2a225e';g.stroke()
  g.lineWidth=1.5;g.strokeStyle='#ffebb0';g.stroke();g.fillStyle='#fff5bd12';g.fill();g.restore()
 }
 return paint
}
