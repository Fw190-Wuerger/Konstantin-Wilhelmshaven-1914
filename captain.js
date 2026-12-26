import {career} from './laufbahn.js'
import {localize} from './zh.js'
import {service} from './service.js'
import {speak} from './speech.js'

export function captainTalk({faces,btn,add,show,record,state,has,close,observe,calendar,relationship,company,invite}, point) {
 const captain={...point,room:point.deck?'SMS SEYDLITZ · UPPER DECK':'WILHELMSHAVEN'}
 if(faces.familiarAside(captain,()=>captainTalk({faces,btn,add,show,record,state,has,close,observe,calendar,relationship,company,invite},point)))return
 const familiar=has('egidy')
 faces.line(captain, familiar?'“Still a little time before your watch, Falkensee. What brings you here?”':point.deck?'“Good day, Falkensee. I’m making my rounds.”':'“Ah, Falkensee. Out for a walk?”')
 const dialog=document.getElementById('modal')
 if(point.deck)dialog.classList.add('shipType')
 const end=()=>btn('Take your leave',close)
 function reply(line,answer,key,note){
  faces.line(captain,line,true)
  btn('Continue',()=>{
   record('egidy','Spoke with Kapitän zur See Moritz von Egidy.');relationship?.('captain',key||'conversation',key?6:4,key?'Reported to the captain.':'Spoke with the captain.')
   if(key)record(key,note)
   faces.line(captain,answer,false,'Happy')
   if(point.deck)btn('Look at the chart',()=>observe())
   if(!service(state()).voyage)btn('Invite him for coffee',()=>invite?.(point),'Café Möwe');company?.(point);end()
  })
 }
 const greeting=familiar?'“Herr Kapitän.”':'“Good day, Herr Kapitän.”'
 btn(greeting,()=>reply(greeting,'“At ease. We have a moment. Have a look at the chart if you like.”')).classList.add('hot')
 if(service(state()).hagedorn)btn('Ask about the First Officer',()=>reply('“Herr Hagedorn?”','“The First Officer is below. Tell him I will spare you for another minute.”'))
 btn('Report the harbour entrance clear',()=>reply('“The entrance is clear, Herr Kapitän.”','“Good. Make a note of the time, please.”','bridgeReport','Reported a clear harbour entrance to the captain.'))
 if(point.deck)btn('Look at the chart',()=>observe())
 btn('Read the service record',()=>{
  show('Moritz von Egidy','book',career('captain',service(state()).d,document.documentElement.lang==='zh-CN'))
  document.getElementById('modal').classList.add('shipType')
  btn('Back to the captain',()=>captainTalk({faces,btn,add,show,record,state,has,close,observe,calendar,relationship,company,invite},point))
 })
 if(!service(state()).voyage)btn('Invite him for coffee',()=>invite?.(point),'Café Möwe').classList.add('hot');company?.(point);end()
}
export function chartRoom({show,btn,add,adjust,record,close,clock,captain}) {
 show('Chart room','anchor',`<div class="cabinHeader"><b>Jade approach</b><span>${clock()}</span></div>
 <canvas id="bridgeChart" class="cabinCanvas" width="480" height="180" aria-label="An illustrated chart of the Jade and its channel"></canvas><p></p>`,true)
 document.getElementById('modal').classList.add('shipType')
 const ctx=document.getElementById('bridgeChart').getContext('2d')
 ctx.fillStyle='#e4cf9e'
 ctx.fillRect(0,0,480,180)
 ctx.fillStyle='#749d9f'
 ctx.beginPath()
 for(const [x,y] of [[0,9],[156,5],[283,39],[398,34],[480,18],[480,150],[376,170],[267,160],[155,98],[82,105],[0,149]])ctx.lineTo(x,y)
 ctx.fill()
 ctx.strokeStyle='#416979'
 ctx.setLineDash([6,7]);ctx.beginPath();ctx.moveTo(20,83);ctx.bezierCurveTo(188,4,275,156,459,88);ctx.stroke();ctx.setLineDash([])
 ctx.strokeStyle='#ad9974'
 for(let x=40;x<480;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,180);ctx.stroke()}
 for(let y=30;y<180;y+=30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(480,y);ctx.stroke()}
 ctx.font='bold 15px Georgia, serif';ctx.fillStyle='#35474d';ctx.fillText(localize('Jade'),264,78);ctx.fillText(localize('Wilhelmshaven'),34,148)
 for(const [x,y] of [[112,52],[148,65],[191,79],[243,101],[291,113],[345,117],[413,102]]){
  ctx.fillStyle='#993c34';ctx.fillRect(x-1,y-7,3,7);ctx.fillStyle='#f6e9bf';ctx.fillRect(x-3,y,7,3)
 }
 const caption=document.querySelector('#bridgeChart + p')
 speak(caption,'He follows the pencilled channel with one finger.')
 btn('Copy the time into the log',()=>{
  adjust(1,0,0,2);record('chartTime','Copied the bridge clock into the log.')
  speak(caption,'He squares the little slip of paper with the edge of the chart.')
 },'2 min')
 if(captain)btn('Speak with the captain',captain)
 btn('Return to deck',close)
}
