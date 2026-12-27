import {printedDay} from './service.js'
import {L} from './journal.js'
import {service,posting,expression} from './service.js'
import {outfitFor,rankAt} from './wardrobe.js'
import {dress} from './dress.js'
export function dim(t){
 return Math.max(0,Math.min(1,Math.max((t-1080)/222,(376-t)/165)))
}
export function calendar(s,short=false){
 const d=new Date(Date.UTC(1914,5,s.day))
 const a=d.toLocaleString(L('zh-CN','en-GB'),{timeZone:'UTC',day:printedDay(d.toISOString().slice(0,10))?'numeric':undefined,month:short?'short':'long',year:'numeric'})
 return short?a.toUpperCase():a
}
export function plate(api){
 const {state,show,add,btn,change,stats,uniform,qty}=api
 const s=state(),q=expression(s)||{name:s.energy<18?'Tired':'Calm'}
 show('Full-length portrait','anchor','<div class="plate"><div class="folio"><canvas id="standing" aria-label="Konstantin in his current uniform"></canvas></div><div class="card"><h3>Konstantin L. von Falkensee</h3><small>'+rankAt(s)+' · '+service(s).role+'</small><p>'+(!s.outfit||s.outfit.coat==='rock'?'Naval frock coat':s.outfit.coat==='shirt'?'White shirt':'Short naval jacket')+'</p><small>Use the cabin wardrobe to change his clothes.</small><div class="props"></div></div></div>',true)
 document.getElementById('modal').classList.add('longcoat')
 const h=document.getElementById('standing'),bar=document.querySelector('.props')
 const outfit=outfitFor(s)
 let last='',item=api.selected??(['cup','camera','book'].includes(s.hand)?s.hand:'')
 function render(phase='still'){
  if(last==phase+item)return
  last=phase+item
  const img=dress(q,phase,item,outfit)
  h.width=img.width;h.height=img.height
  h.getContext('2d').drawImage(img,0,0)
 }
 for(let [id,label] of [['','Hands free'],['book','Book'],['camera','Camera'],['cup','Cup']]){
  let a=btn(label,()=>{item=id;render();for(let el of bar.children)el.setAttribute('aria-pressed',el==a)},'',false,bar)
  a.setAttribute('aria-pressed',item==id)
 }
 render()
 btn('Carry this on your walk',()=>change(item),'',false,bar).classList.add('hot')
 btn('Save portrait',()=>{
  const a=document.createElement('a'),out=document.createElement('canvas')
  out.width=h.width*4;out.height=h.height*4
  let g=out.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(dress(q,'still',item,outfit),0,0,out.width,out.height)
  const url=out.toDataURL('image/png')
  show('Save portrait','camera','<div class="printFrame"><img alt="Full-length portrait of Konstantin in his current uniform"></div><small>Transparent PNG · 808 × 1456. You can also right-click or press and hold the image to save it.</small>')
  const frame=document.querySelector('.printFrame')
  frame.querySelector('img').src=url
  a.href=url;a.download='Konstantin-Falkensee.png';a.className='choice hot printLink'
  a.textContent='Download PNG';frame.parentNode.append(a)
  btn('Back to portrait',()=>api.full(item))
 },'PNG',false,bar)
 btn('Inspect uniform',uniform,'',false,bar)
 btn('Character stats',stats,'',false,bar)
 let start=performance.now()
 return setInterval(()=>{let t=(performance.now()-start)%4700;render(t>3300&&t<3500?'blink':q.name=='Shy'&&t>800&&t<1500?'dip':'still')},117)
}
export function timeDialog({show,btn,add,S,clock,daylight,finish,close,aboard}){
 show('Time of day','sun','<div class="watchSetting">'+(S.inPotsdam?'Potsdam':aboard?posting(S):service(S).port)+' · '+calendar(S)+' · '+clock()+'</div><div class="goldRule" aria-hidden="true">◆</div>')
 const row=add('<div class="setClock"><select aria-label="Hour"></select><b>:</b><select aria-label="Minute"></select></div>')
 const [h,m]=row.querySelectorAll('select')
 for(let a of [h,m])for(let n=0;n<(a==h?24:60);n++)a.add(new Option(String(n).padStart(2,'0'),n))
 h.value=Math.floor(S.time/60);m.value=Math.floor(S.time%60)
 const set=value=>{S.time=value;close()}
 btn('Set time',()=>set(+h.value*60+Number(m.value)),'',false,row).classList.add('hot')
 const group=add('<div class="grid sunTimes"></div>')
 const signs=['M13 2A10 10 0 1 0 22 16Q9 18 13 2Z','M2 19H22M5 16a7 7 0 0 1 14 0M12 2v4M3 6l3 3M21 6l-3 3','M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3','M2 16H22M6 16a6 6 0 0 1 12 0M12 3v4M4 7l2 2M20 7l-2 2M5 20h14']
 for(let [name,value] of [['Midnight',0],['Dawn',300],['Noon',720],['Sunset',1270]])btn(name,()=>set(value),String(Math.floor(value/60)).padStart(2,'0')+':'+String(value%60).padStart(2,'0'),false,group).insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="'+(value?'none':'currentColor')+'"><path d="'+signs.shift()+'"/></svg>')
 btn('Return to daylight',daylight,'14:00')
 btn('Wait one hour',()=>finish('An hour passes.',1,9,0,60),'+1 h')

}
export const seats={terrace:[4.86,-.15],bench:[-8.75,-2.58],rest:[-1.4,7.3],marketSeat:[-27,-2.58],eastSeat:[15.92,-2.58],railSeat:[26,-2.58],squareSeat:[16.4,8.2],seatAft:[8.4,-60.31],seatFore:[-14.6,-57.96]}
export const names={orca:'Plush orca',pearl:'Pearl Cake',book:'Sketchbook',camera:'Pocket camera',cup:'Porcelain cup',choc:'Milk chocolate',cake:'Cream cake',fish:'Fish sandwich'}
export const foods={pearl:[20,14,15],choc:[6,15,4],cake:[15,12,15],fish:[8,28,14],cup:[5,22,12]}
export function levelAt(t){
 return Math.round(Math.min(1,Math.max(0,Math.min((t-120)/530,(1840-t)/510)))*4)/4
}
