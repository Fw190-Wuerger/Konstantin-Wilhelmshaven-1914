import {dawn} from './dawn.js'
import {request} from './feelings.js'
const tired=[
 ['Ich wollte doch schlafen.','我想睡了。','I wanted to sleep.'],
 ['Nur fünf Minuten.','就五分钟。','Just five minutes.'],
 ['Ich kann kaum noch stehen.','我快站不住了。','I can hardly stand.'],
 ['Bin ich zu langsam?','是我太慢了吗？','Am I too slow?'],
 ['Was habe ich falsch gemacht?','我做错什么了吗？','What did I do wrong?'],
 ['Es tut mir leid.','对不起。','I’m sorry.'],
 ['Ich weiß es wirklich nicht.','我真的不知道。','I really don’t know.'],
 ['Bitte, lass mich schlafen.','让我睡吧，求你了。','Please let me sleep.'],
 ['Bitte. Nur die Augen zumachen.','求你。就让我闭一下眼睛。','Please. Just let me close my eyes.'],
 ['Ich kann nicht mehr.','我撑不住了。','I can’t go on.']
]
import {L} from './journal.js'
import {nightIndex,stayOut,low} from './spirits.js'
const asides=[
 ['还要去哪儿呢？','Where are we going now?'],
 ['我以为这就能回去了。','I thought we were heading back.'],
 ['眼皮好沉。','My eyelids feel heavy.'],
 ['刚才说到哪儿了……','What was I saying…'],
 ['靠一会儿就好。','I’ll just lean here a moment.'],
 ['刚才好像打了个盹。','I think I nodded off.'],
 ['手指有些发凉。','My fingers feel cold.'],
 ['再慢一点，好吗？','A little slower, please?'],
 ['不想让人看见。','I hope no one sees.'],
 ['我得缓一缓。','I need a moment.'],
 ['连帽子都拿不稳了。','I can barely hold my cap.'],
 ['闭上眼睛会好一点吧。','Maybe closing my eyes will help.'],
 ['好安静……','It’s so quiet…'],
 ['已经这么晚了。','It’s so late.'],
 ['明天再来，好不好？','Could we come back tomorrow?']
]
export function bedtime(api){
 const {state,btn,show,close,toast,save,bed,faces,add,hud}=api
 function visit(id){
  const s=state(),level=stayOut(s,id)
  if(!level)return
  save()
  if(level===2){hud();faces.animate()}
  if(s.cryScene)return
  const line='（'+L(...asides[(s.bedtime.steps-1)%asides.length])+'）'
  queueMicrotask(()=>{
   if(document.getElementById('modal')?.open){
    const p=add('<div class="asideThought noTranslate"></div>');p.textContent=line
    document.querySelector('#inside header')?.after(p)
   }else toast(line)
  })
 }
 function tick(){
  const s=state(),night=nightIndex(s)
  if(night==null||s.onWatch)return
  if(s.bedtime?.night!==night){const nights=s.restHistory??={};if(s.bedtime)nights[s.bedtime.night]=s.bedtime;s.bedtime=nights[night]??{night,asked:false,count:0,penalties:0};delete nights[night]}
  const b=s.bedtime
  if(b.asked&&!b.pending)return
  const cross=b.penalties
  b.asked=true;b.pending=false;save()
  const [de,zh,en]=cross?tired[(cross-1)%tired.length]:low(s)?['Schlafen.','睡觉。','Sleep.']:['Ins Bett. Bitte…','想睡觉了。拜托……','Bed. Please…']
  faces.line({id:'hero',name:'Konstantin',room:L('心里想','A thought')},'',true)
  request(s,'rest')
  faces.perform('Tired')
  const p=document.querySelector('#inside .words p')
  p.innerHTML='<span lang="de">('+de+')</span><small class="noTranslate" style="display:block">（'+L(zh,en)+'）</small>'
  if(cross)add('<p class="note">'+L('本次心情降低了 '+(b.rate??40)+'%　现在是 ','Mood down '+(b.rate??40)+'% this time　Now ')+Math.floor(s.mood)+'</p>')
  btn(L('去睡觉','Go to bed'),bed).classList.add('hot')
  btn(L('再待一会儿','Stay out a little longer'),close)
 }
 function breakdown(){
  const s=state()
  if(!s.cryScene)return
  s.cryScene=false
  s.everCried=true
  s.dawnNight=s.bedtime?.night??nightIndex(s)
  save()
  show(L('天亮以前','Before dawn'),'heart');dawn(add('<div></div>'));add('<div class="words"><p></p></div>')
  const words=document.querySelector('#inside .words p')
  words.innerHTML='<span lang="de">„Es tut mir leid. Darf ich jetzt schlafen?“</span><small class="noTranslate" style="display:block">'+L('对不起。我现在可以睡了吗？','I’m sorry. May I sleep now?')+'</small>'
  btn(L('去睡觉','Go to bed'),bed).classList.add('hot')
  btn('Close',close)
 }
 return {visit,tick,breakdown}
}
