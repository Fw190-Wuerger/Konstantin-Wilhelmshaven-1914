import {followUp} from './answers.js'
import {drawGesture,frameCount,scenery,grade,cheekExpression} from './gestures.js'
import {low} from './spirits.js'
import {moods} from './face.js'
import {L,tr,discover} from './journal.js'
import {speechText} from './fragments.js'
import {actor,paper} from './art.js'
import {npcCap} from './companions.js'
import {outfitFor} from './wardrobe.js'
import {privateExchange} from './reflection.js'
import {worldDate,available,subdued,pressure} from './service.js'
const officers={
 captain:[
 ['Schon mit der Runde fertig?|巡视完了？|Finished your rounds?','Jawohl. Alles ruhig.|是。一切正常。|Yes, sir. All quiet.','Die Back fehlt noch.|还差前甲板。|The forecastle is still to go.','Bis auf Ihre Runde.|还差您这一圈。|Except for my round of you.'],
 ['Was sehen Sie da draußen?|在看什么？|What can you see out there?','Den Schlepper.|那艘拖船。|The tug.','Das Licht auf dem Wasser.|水面上的光。|The light on the water.','Ihren zweiten Hut.|您的第二顶帽子。|Your second cap.'],
 ['Was täten Sie mit einem freien Nachmittag?|放你半天假，打算做什么？|What would you do with a free afternoon?','Spazieren gehen.|散步。|Take a walk.','Ich würde gern wieder Klavier spielen.|我倒想再弹会儿琴。|I’d like to play the piano again.','Noch einen beantragen.|再申请半天。|Ask for another one.']],
 hagedorn:[
 ['Sitzt er gerade?|贴正了吗？|Is it straight?','Links etwas höher.|左边高了点。|A little high on the left.','Einen Augenblick, bitte.|请稍等。|One moment, please.','Welcher von beiden?|您指哪一撇？|Which half?'],
 ['Was fehlt bei der Aufstellung?|队伍里还少谁？|Who’s missing from the line?','Der Melder.|传令兵。|The messenger.','Ich zähle nach.|我再数一遍。|I’ll count again.','Ihr Schnurrbart.|您的胡子。|Your moustache.'],
 ['Wer hat meine Schachtel versteckt?|谁藏了我的小盒子？|Who hid my little box?','Sehen Sie mal unter der Zeitung nach.|您看看报纸底下呢。|Have a look under the paper.','Ich suche mit.|我帮您找。|I’ll help look.','Die Schachtel selbst.|盒子自己。|The box did.']],
 officer:[
 ['Woran erkennen Sie meinen Funkspruch?|怎么听出是我发的？|How do you know it’s me at the key?','An der Pause.|停顿。|The pause.','Am letzten Zeichen.|最后一个符号。|The last character.','Sie sind zu langsam.|您太慢了。|You’re too slow.'],
 ['Sie sind noch hier?|还在这里？|Still here?','Darf ich noch ein wenig bleiben?|我能再待一会儿吗？|May I stay a little longer?','Ich warte auf Sie.|我在等您。|I’m waiting for you.','Sie stehen im Weg.|您挡着路了。|You’re in the way.'],
 ['Was soll ich Ihnen mitbringen?|想让我给你带什么？|What shall I bring you?','Milch, bitte.|牛奶，拜托了。|Milk, please.','Nur sich selbst.|您来就好。|Just yourself.','Die ganze Kanne.|连壶带来。|The entire jug.']]
}
const local={
 sailor:['Wieder eine Übung?|再练一次？|Another drill?','Langsam, bitte.|请慢一点。|Slowly, please.','Diesmal Sie.|这次您来。|Your turn.'],
 cafe:['Das Randstück?|要边上那块？|The corner slice?','Mit Karamell.|带焦糖的。|With caramel.','Beide, bitte.|两块都要。|Both, please.'],
 books:['Was lesen Sie heute?|今天想读什么？|What are you reading today?','Gedichte.|诗。|Poems.','Etwas auf Spanisch.|西班牙语的书。|Something in Spanish.'],
 music:['Soll ich das Fenster schließen?|要我把窗关上吗？|Shall I close the window?','Gern.|有劳。|Please.','Man darf ruhig zuhören.|外面也可以听。|Let them listen.'],
 fish:['Wie soll ich ihn braten?|鱼要怎么煎？|How shall I fry it?','In Butter.|用黄油。|In butter.','Die Ränder knusprig.|边上要脆。|Crisp at the edges.'],
 news:['Zuerst die Schlagzeilen?|先看头条？|Headlines first?','Das Wetter.|天气。|The weather.','Die Konzertanzeigen.|音乐会预告。|The concerts.'],
 stamp:['Ein Gruß nach Hause?|给家里寄一张？|A card for home?','Ja. Diese hier.|嗯。就这张。|Yes, this one.','Die Marke behalte ich.|邮票我留着。|I’ll keep the stamp.'],
 boat:['Wohin diesmal?|这次去哪儿？|Where to?','Zum Anleger.|去码头。|To the pier.','Einmal zurück.|再回去一趟。|One trip back.'],
 tram:['Wo steigen Sie aus?|哪站下车？|Which stop?','Am Markt.|市场。|The market.','Wo es ruhig ist.|安静的地方。|Somewhere quiet.'],
 crane:['Bin ich mit auf dem Bild?|把我拍进去了吗？|Am I in the picture?','Nur der Ärmel.|只有袖子。|Only your sleeve.','Ja. Ein Abzug für Sie?|嗯。给您洗一张？|Yes. A print for you?']}
// The short answers keep the subject of the question even on a bad day.
const terse={
 captain:[
  ['Fertig.|完了。|Done.','Noch nicht.|还没。|Not yet.'],
  ['Das Wasser.|水面。|The water.','Nichts Besonderes.|没什么。|Nothing much.'],
  ['Schlafen.|睡觉。|Sleep.','Allein sein.|一个人待着。|Be alone.']],
 hagedorn:[
  ['Schief.|歪的。|Crooked.','Geht so.|还行。|It’ll do.'],
  ['Einer fehlt.|差一个。|One short.','Ich zähle noch.|还在数。|Still counting.'],
  ['Keine Ahnung.|不知道。|No idea.','Fragen Sie ihn.|问他。|Ask him.']],
 officer:[
  ['Die Pausen.|停顿。|The pauses.','Ich höre es eben.|听得出来。|I can tell.'],
  ['Noch fünf Minuten.|再五分钟。|Five more minutes.','Ich gehe gleich.|就走。|I’m leaving.'],
  ['Nichts.|不用。|Nothing.','Wasser.|水。|Water.']],
 sailor:['Später.|晚点。|Later.','Nicht heute.|今天算了。|Not today.'],
 cafe:['Ein Stück.|一块。|One slice.','Nein, danke.|不了。|No, thanks.'],
 books:['Nichts.|不读了。|Nothing.','Die Zeitung.|报纸。|The paper.'],
 music:['Ja.|嗯。|Yes.','Lassen Sie es.|就这样。|Leave it.'],
 fish:['Ohne Butter.|别放黄油。|No butter.','Wie immer.|照旧。|As usual.'],
 news:['Nur das Datum.|只看日期。|Just the date.','Heute nicht.|今天不看。|Not today.'],
 stamp:['Noch nicht.|还不寄。|Not yet.','Nur die Marke.|只要邮票。|Just the stamp.'],
 boat:['Zurück.|回去。|Back.','An Bord.|回舰上。|Aboard.'],
 tram:['Am Hafen.|港口。|The harbour.','Hier.|这里。|Here.'],
 crane:['Nein.|没有。|No.','Am Rand.|在边上。|At the edge.']
}
function quietAnswers(id,index){
 if(officers[id])return terse[id][index]
 if(!index)return terse[id]
 return index===1?['Kaum.|没什么空。|Hardly.','Erst später.|得晚些。|Only later.']:['Ruhe.|清静。|Quiet.','Weiß nicht.|不知道。|I don’t know.']
}
const acts=[
 ['握手|Shake hands','Guten Tag.|日安。|Good day.','hand'],
 ['并肩站一会儿|Stand together','Einen Moment.|等一会儿。|A moment.','stay'],
 ['替他拂去线头|Brush off a thread','Hier.|这里。|Here.','cuff'],
 ['轻拉衣袖|Tug his sleeve','Bitte?|嗯？|Yes?','tug'],
 ['凑近说悄悄话|Whisper','Unter uns.|只告诉您。|Between us.','whisper'],
 ['抱一下|Hug','Darf ich?|可以吗？|May I?','hug'],
 ['把手递给他|Offer a hand','Kommen Sie.|来吧。|Come.','offer'],
 ['替他理衣领|Straighten his collar','Halten Sie still.|别动。|Hold still.','tie'],
 ['轻轻碰一下肩|Nudge his shoulder','Was denn?|怎么了？|What is it?','shoulder'],
 ['再抱一会儿|Linger in a hug','Noch ein wenig.|再一会儿。|A little longer.','linger']]
const response={
 captain:['Gut beobachtet.|看得很仔细。|Well observed.','Dann bleiben Sie einen Augenblick.|那就留一会儿。|Then stay a moment.','Sie Schelm, Falkensee.|法尔肯西，你可真会捣蛋。|You rascal, Falkensee.','莫里茨用白手套轻轻捏了一下他的脸，随即把手背回身后。|Moritz gives his cheek a brief squeeze with a white glove, then folds his hands behind his back.','莫里茨隔着帽顶拍了一下，又替他扶正帽檐。|Moritz pats the crown once and straightens the peak.'],
 hagedorn:['Auf Sie ist Verlass.|还是你靠得住。|I can count on you.','Nun, zeigen Sie mal.|来，给我看看。|Well, show me.','Ich wusste es doch!|我就知道！|I knew it!','哈格多恩轻捏他的脸，自己先笑了。那两撇胡子一高一低。|Hagedorn tweaks his cheek and laughs first. One end of his moustache slips.','哈格多恩像打拍子似的轻拍两下，另一只手还按着胡子。|Hagedorn taps twice in time, holding his moustache with the other hand.'],
 officer:['Ich höre.|我听着。|I’m listening.','Das merke ich mir.|我记下了。|I’ll remember.','Ach, wirklich?|哦，真的？|Oh, really?','他先伸手让康斯塔丁看见。康斯塔丁自己凑过去，脸颊被轻轻捏了一下。|He holds up his hand first. Konstantin leans in for the gentlest pinch.','他轻拍一下康斯塔丁的头顶，等那双眼睛又抬起来，才收回手。|He pats his head softly and waits for him to look up.']}
// The large and small drawings share an exposure number, even on replay.
function pair(node,id,s,act,pretend,clothes){
 const a=paper(146,70),{c:canvas,g:c,b,l,f,o,p}=a
 canvas.className='pairArt';node.append(canvas)
 const close=['hug','linger'].includes(act),shake=act==='hand',pinch=act==='pinch'
 const {env,variant,officerRank,iris}=clothes
 const cap=npcCap(s.day),height=id==='captain'?63:id==='officer'?60:58
 const mood=low(s)?'Sad':pretend?'Pretend sad':subdued(s)?'Calm':'Shy'
 const saved=clothes.low?0:iris
 const cloth=clothes.coat==='shirt',white=id==='captain'?'#fffef2':'#ffdfbb'
 const partner=actor(id,'front',0,false,'Calm','still',{cap,officerRank})
 const k=actor('hero',close?'back':'front',0,false,mood,act==='whisper'?'tuck':'still',clothes,0,[...moods[mood],saved])
 const reach=['hand','tug','shoulder','tie','cuff','offer'].includes(act)
 // Blank out the resting hand before drawing a new sleeve from the shoulder.
 function clearArm(sprite,hero){
  sprite.getContext('2d').clearRect(hero?45:0,55,hero?15:22,21)
 }
 if(shake||pretend)clearArm(partner,false)
 if(reach)clearArm(k,true)
 function sleeve(x,y,ex,ey,X,Y,hand,shirt=false){
  const dark=shirt?'#909bae':'#191b26',wool=shirt?'#eee9d9':'#272a37'
  for(const [r,color] of [[3,dark],[2,wool]]){
   const mark=(u,v)=>o(color,Math.round(u),Math.round(v),r)
   const segment=(u,v,i,j)=>{
    const m=Math.max(1,Math.abs(i-u),Math.abs(j-v))
    for(let h=0;h<=m;h++)mark(u+(i-u)*h/m,v+(j-v)*h/m)
   }
   segment(x,y,ex,ey);segment(ex,ey,X,Y)
  }
  p(shirt?'#fffef2':'#43495c',x-1,y,ex-1,ey,Math.round((ex+X)/2),Math.round((ey+Y)/2))
  b(hand,X-2,Y-2,5,5);b('#fff9df',X-2,Y-2,4)
 }
 return n=>{
  const step=Math.min(n,3),bounce=[0,0,0,0,1,-1,1,0,-1,0,0,0][n]
  c.drawImage(scenery(env,n),0,0,146,70)
  const x=shake?50+step:48+Math.round(step*(close?21:act==='stay'?6:13)/3),y=shake?96-step:95-Math.round(step*(close?14:9)/3)
  for(const X of [x,y])b('#392d33',X-13,63,26,3)
  c.drawImage(partner,y-22,65-height,44,height)
  const v=pretend?cheekExpression(variant,n,saved):null
  c.drawImage(pretend?actor('hero','front',0,!v[0],v[4]>0?'Happy':mood,'still',clothes,v[7],v):k,x-20,12,40,53)
  if(shake){
   const d=[11,7,4,1,1,1,1,1,1,4,7,11][n],h=[54,53,51,49,48,49,48,49,49,50,52,54][n]
   sleeve(x+9,44,x+10,49,73-d,h,'#ffdfb8',cloth)
   sleeve(y-11,65-Math.round(height*.41),y-11,48,73+d,h,white)
   if(d===1){b('#c17859',72,h-1,3);b('#ffdfba',72,h-2,2);b('#efb88c',73,h+1,2)}
  }else if(pretend){
   const contact=n>=3&&n<=8,x0=y-11,y0=65-Math.round(height*.41)
   const tarX=pinch?[0,1,3,5,6,7,7,7,6,4,2,0][n]:[0,0,2,4,8,12,15,15,13,9,5,1][n]
   const tarY=pinch?[51,45,40,38,37,37,37,37,38,42,47,51][n]:[51,48,43,36,27,17,16,15,16,24,36,48][n]
   sleeve(x0,y0,x0+2,Math.round((y0+tarY)/2)+3,x0-tarX,tarY+(contact?bounce:0),white)
  }else if(n>=2){
   if(close)sleeve(y+9,37,y+6,46,x+4,46,white)
   else if(reach)sleeve(x+8,43,x+9,48,y-7,({tie:34,cuff:46,shoulder:36,tug:49+bounce})[act]||48,'#ffdfb8',cloth)
  }else if(reach)sleeve(x+8,43,x+9,49,x+9,54,'#ffdfb8',cloth)
  grade(a,env)
 }
}
const protests=[
 ['Ich weine gleich.|我可要哭了。|I’m going to cry.','他闭紧眼睛。过了一会儿，又悄悄看了对方一眼。|He shuts his eyes tight, then steals a look.','Pretend sad'],
 ['Das war die falsche Seite.|您捏错边了。|That was the wrong cheek.','他一本正经地指了指另一边。|Quite solemnly, he points to his other cheek.','Focused'],
 ['Das zählt nicht.|这次不算。|That doesn’t count.','没忍住。话还没说完，他自己就笑了。|He starts to laugh before he can finish.','Happy'],
 ['Und jetzt?|……这下呢？|And now?','眼角已经湿了。他却还在等人哄他。|His eyes are damp. He waits, decidedly expectant.','Pretend sad']
]
export function social(api){
 const {state,add,btn,show,faces,relation,adjust,save,close}=api
 const say=(p,words,hero=false,exp='Calm')=>{faces.line(p,'',hero,exp);document.querySelector('#inside .words p:not(.greeting)').innerHTML=speechText(words);if(hero)faces.perform(exp)}
 function play(p,s,act,pretend=false,variant=0){
  const key=p.id+'-'+act,stage=add('<div class="gestureStage duet"></div>')
  const seen=s.gestureFilms??={}
  const clothes={...outfitFor(s),iris:s.expression?.v?.[8]||0,env:api.setting?.(),low:low(s)||subdued(s),variant}
  const film=document.createElement('canvas')
  film.width=240;film.height=194;film.className='gestureFilm';stage.append(film)
  const small=pair(stage,p.id,s,act,pretend,clothes)
  const cap=npcCap(s.day),context=film.getContext('2d')
  const timing=pretend?[240,115,125,155,215,180,265,180,165,170,165]:act==='hand'?[200,110,130,145,150,120,145,120,145,110,130]:null
  let pending
  function playCel(n=0){
   clearTimeout(pending)
   if(!stage.isConnected)return
   context.drawImage(drawGesture(p.id,act,n,clothes,cap),0,0)
   small(n)
   if(n+1<frameCount)pending=setTimeout(()=>playCel(n+1),timing?.[n]??(act==='linger'&&n>=4&&n<8?330:160))
  }
  // A deliberate action starts a fresh take. Replaying it never counts as
  // another interaction and keeps the same acting choice and weather.
  if(!seen[key]){seen[key]=true;save()}
  playCel()
  btn(L('重播','Replay'),()=>playCel())
 }
 function menu(p,r){
  const s=state(),id=p.id,off=officers[id],stage=[10,25,40,60].filter(n=>r.familiar>=n).length
  show(p.name,'talk','<small>'+L('好感','Familiarity')+' '+r.familiar+'% · '+L('信任','Trust')+' '+r.trust+'%</small>')
  const bond=Math.min(r.familiar,r.trust)
  const known=r.topics??={}
  if(bond>=20)known.second=true
  if(bond>=45)known.third=true
  const list=off?off.slice(0,1+Number(!!known.second)+Number(!!known.third)):[local[id]]
  if(!off&&bond>=15)list.push(['Haben Sie heute Zeit?|今天有空吗？|Do you have time today?','Ein bisschen.|有一点。|A little.','Für Sie schon.|您的话，有。|For you, yes.'])
  if(!off&&bond>=40)list.push(['Was macht Ihnen Freude?|什么事能让你开心？|What makes you happy?','Ein freier Nachmittag.|空闲的下午。|An afternoon off.','Gute Gesellschaft.|有人作伴。|Good company.'])
  list.forEach((row,i)=>btn(speechText(row[0]),()=>ask(p,row,r,i)))
  api.remember?.(p.name,()=>menu(p,r))
  api.subjects?.(p)
  if(off&&stage){
   add('<h3>'+L('小动作','Gestures')+'</h3>')
   const grid=add('<div class="grid"></div>')
  if(id==='officer'&&r.familiar>=100&&r.trust>=100&&available(s,id)&&!low(s)){
   btn(L('踮起脚，亲一下马蒂亚斯','Rise on tiptoe and kiss Matthias'),()=>{
    say(p,'Darf ich?|可以吗？|May I?',true,'Shy')
    btn(L('等他回答','Wait for his answer'),()=>{
     say(p,'Ja, gern.|嗯，好。|Yes, gladly.')
     play(p,s,'hug',false,7)
     add('<p>'+L('康斯塔丁轻轻拉住他的袖口，踮起脚，在他脸颊上亲了一下。马蒂亚斯微微俯身，等他站稳了才松开手。','Konstantin catches his cuff, rises on tiptoe and kisses his cheek. Matthias bends a little and holds his hand until his heels touch the ground again.')+'</p>')
     again(p,r)
    })
   },'',false,grid)
  }
   for(const [name,line,act] of acts.filter(a=>['hand','tug','whisper','hug'].includes(a[2])).slice(0,stage).filter(a=>!low(s)||!['tug','shoulder','whisper'].includes(a[2])))btn(tr(name),()=>{
    say(p,low(s)?'Bitte.|请。|Please.':line,true,['hug','linger'].includes(act)?'Shy':'Calm')
    btn(L('继续','Continue'),()=>{
     say(p,({captain:'Gewiss, Falkensee.|当然，法尔肯西。|Certainly, Falkensee.',hagedorn:'Na, kommen Sie her.|来，过来吧。|Well, come here.',officer:'Gern.|好。|Gladly.'})[id])
     play(p,s,act);relation(id,'gesture'+act,2,tr(name));adjust(3,1,0,3);again(p,r)
    })
   },'',false,grid)
  }
  btn('Leave',close)
 }
 function again(p,r){btn(L('再聊一会儿','Stay a little'),()=>menu(p,r));btn('Leave',close)}
 // Keep the form of address established in the scene. Never soften a duty report.
 function phrasing(p,r,s,topic,choices){
  if(low(s)||subdued(s)||s.cryMinutes>0||s.griefMinutes>0)return choices
  const lines=choices.slice(),close=r.familiar>=70&&r.trust>=70
  if(topic==='awake'&&s.energy<40)lines[1]='Noch fünf Minuten …|再五分钟……|Five more minutes…'
  if(!close)return lines
  if(topic==='moment'&&p.id==='officer')lines[0]='Was denn?|怎么了呢？|What is it?'
  if(topic==='pencil')lines[0]='Ach, da ist er ja. Danke.|啊，原来在这儿。谢谢。|Oh, there it is. Thank you.'
  if(topic==='plans'&&p.id==='officer')lines[0]='Nein. Wollen wir ein Stück gehen?|没有。一起走一段吗？|No. Shall we walk a little?'
  if(topic===1&&p.id==='officer')lines[1]='Ich wollte doch auf Sie warten.|我想等您一起走嘛。|I did want to wait for you.'
  if(topic===2&&p.id==='officer'&&s.mood>=75)lines[1]='Ach, kommen Sie doch einfach mit.|啊，您一起来就好。|Oh, just come along.'
  if(topic==='coffee'&&s.mood>=70)lines[1]='Darf ich Ihnen auch eine einschenken?|我也给您倒一杯，好吗？|May I pour you one too?'
  return lines
 }
 function ask(p,row,r,index,existing=false){
  const id=p.id,s=state()
  const professional=s.onWatch||!!pressure(s)&&(['duty','wireless'].includes(index)||index===0&&['officer','captain'].includes(id)||index===1&&id==='hagedorn')
  const exchange=!professional&&officers[id]&&privateExchange(s,pressure(s),id,index)
  const mischief=!exchange&&!professional&&!low(s)&&!subdued(s)&&officers[id]&&r.familiar>=60&&r.trust>=60
  if(!existing)say(p,row[0])
  const quiet=!professional&&(!!exchange||low(s)||subdued(s)&&!['duty','wireless'].includes(index)),answers=exchange?exchange.map(pair=>pair[0]):quiet&&!existing?quietAnswers(id,index):row.slice(1,mischief?4:3)
  const options=exchange||professional?answers:phrasing(p,r,s,index,answers)
  options.forEach((line,i)=>btn(speechText(line),()=>{
   const trick=i===2
   if(trick)r.teases=(r.teases||0)+1
   const catchIt=mischief&&((trick&&r.teases>3)||(!trick&&Math.random()<.09))
   if(catchIt&&trick)r.teases=0
   relation(id,'answer'+index+'-'+i,i===0?4:i===1?3:2,L('聊了几句','A conversation'))
   adjust(i===0?1:i===1?3:5,i===0?2:0,0,4)
   say(p,line,true,trick?'Happy':i?'Shy':'Focused')
   btn('Continue',()=>{
    const reply=quiet?['Verstanden.|明白。|Understood.','Ich lasse Ihnen Zeit.|您慢慢来。|Take your time.']:response[id]||['Dann machen wir es so.|就这么办。|Then it’s settled.','Das merke ich mir.|我记住了。|I’ll remember.']
    const base=exchange?.[i]?.[1]||followUp(id,index,i,quiet)||reply[i]
    const personal={
     captain:['Ich verlasse mich auf Sie, Falkensee.|法尔肯西，我信得过您。|I can count on you, Falkensee.','Und zeigen Sie mir nachher Ihre Skizze.|一会儿也让我看看您的速写。|Show me your sketch later.','Den Nachmittag halte ich Ihnen frei.|我给您把下午空出来。|I’ll keep the afternoon free for you.'],
     hagedorn:['Bei Ihnen brauche ich keinen Spiegel mehr.|有您在，我连镜子都省了。|With you here I need no mirror.','Gut, dass Sie so genau hinsehen.|幸好您看得仔细。|I’m glad you look so closely.','Zum Glück habe ich Sie gefragt.|幸好我问了您。|Good thing I asked you.'],
     officer:['Sie kennen meine Hand schon am ersten Zeichen.|我才敲第一个字，您就听出来了。|You know my fist from the very first signal.','Ich bin froh, dass Sie noch da sind.|您还在这儿，我很高兴。|I’m glad you’re still here.','Ich komme selbst vorbei.|我会亲自过来。|I’ll come by myself.']
    }
    const extra=!professional&&!quiet&&!trick&&Math.min(r.familiar,r.trust)>=55&&personal[id]?.[index]
    say(p,extra?base.split('|').map((line,j)=>line+' '+extra.split('|')[j]).join('|'):base,false,trick?'Happy':'Calm')
    if(catchIt){
     const pick=Math.random()<.5?3:4
     const pinch=pick===3
     // Choose once per encounter, not once per redraw or replay. Avoid the
     // previous performance even if a different officer was involved.
     const variant=(s.lastCheek==null?Math.floor(Math.random()*4):(s.lastCheek+1+Math.floor(Math.random()*3))%4)
     {s.lastCheek=variant;save()}
     add('<p>'+tr(reply[pick])+'</p>');play(p,s,pinch?'pinch':'pat',true,variant)
     btn('Continue',()=>{
      if(pinch){
       const [line,aside,face]=protests[variant]
       say(p,line,true,face)
       add('<p>'+tr(aside)+'</p>')
      }else{
       say(p,'Also wirklich…|真是的……|Really now…',true,'Pretend sad')
       add('<p>'+L('眉梢和眼角一起垂下去。他悄悄抬眼，看看对方信了没有。','His brows and eyes droop together. A quick glance up to see if it worked.')+'</p>')
      }
      discover(s,'playful','他会故意装委屈，偶尔也会偷看对方的反应。','He sometimes feigns hurt and peeks at the result.',api);again(p,r)
     })
    }else again(p,r)
   })
  },i===2?L('逗他一下','Tease'):''))
 }
 function offer(p){
  if(!officers[p.id]&&!local[p.id]||(!available(state(),p.id)&&p.room!=='POTSDAM'))return
  const r=state().life?.relations[p.id]
  if(!r)return
  const s=state()
  btn(L('聊一聊','Conversation'),()=>menu(p,r),L('信任 ','Trust ')+r.trust+'%')
 }
 function respond(p,k){
  const r=state().life?.relations[p.id]
  if(!r||!officers[p.id]&&!local[p.id])return
  const lines={
   breakfast:['Nur Brot.|只吃了面包。|Just bread.','Noch nicht. Und Sie?|还没。您呢？|Not yet. And you?','Zählt Kuchen?|蛋糕算吗？|Does cake count?'],
   awake:['Ich gehe gleich.|这就去睡。|I’m going now.','Noch fünf Minuten.|再等五分钟。|Five more minutes.','Sie doch auch.|您也还醒着。|So are you.'],
   moment:['Ja. Was gibt’s?|嗯。什么事？|Yes. What is it?','Einen Augenblick, bitte.|请稍等一下。|Just a moment.','Genau eine Minute.|正好有一分钟。|Exactly one minute.'],
   showSketch:['Ja. Hier.|可以。给您。|Yes. Here.','Wenn ich fertig bin.|等我画完。|When I’m done.','Die letzte Seite bleibt zu.|最后一页不许翻。|The last page stays shut.'],
   plans:['Nein, ich habe Zeit.|没有。我有空。|No, I’m free.','Ich muss noch zur Post.|还要去邮局。|I still have to go to the post office.','Ich warte auf die Kaffeepause.|等着喝咖啡呢。|Waiting for the coffee break.'],
   pencil:['Danke. Den habe ich gesucht.|谢谢。我一直在找。|Thanks. I was looking for it.','Den können Sie behalten.|您留着吧。|You can keep it.','Er ist kürzer geworden.|怎么短了一截。|It’s got shorter.'],
   cloud:['Ein Segel.|一面帆。|A sail.','Ich zeichne sie Ihnen.|我画给您看。|I’ll draw it for you.','Ein Schnurrbart.|两撇胡子。|A moustache.'],
   wind:['Ach je.|哎呀。|Oh dear.','Ich habe einen Spiegel.|我有镜子。|I have a mirror.','Die andere Hälfte hält.|另一半还挺牢。|The other half is holding.'],
   rain:['Der Wind dreht.|风转向了。|The wind is turning.','Ich mag den Regen.|我倒喜欢下雨。|I like the rain.','Befehl an die Wolken?|要给云下道命令吗？|Orders for the clouds?'],
   music:['Noch einmal, bitte.|请再放一次。|Once more, please.','Ich spiele es Ihnen vor.|我弹给您听。|I’ll play it for you.','Sie singen dazu, ja?|那您唱，好吗？|You’ll sing along, yes?'],
   coffee:['Mit Milch, bitte.|加点牛奶。|With milk, please.','Für Sie auch eine Tasse?|也给您来一杯？|One for you too?','Ihre Tasse ist größer.|您的杯子大些嘛。|Your cup is bigger.'],
   rest:['Nur kurz.|一小会儿。|Just briefly.','Bleiben Sie noch?|您再坐会儿？|Will you stay?','Wecken Sie mich morgen.|明天叫醒我吧。|Wake me tomorrow.'],
   food:['Ich habe Hunger.|饿了。|I’m hungry.','Essen wir zusammen?|一起吃吗？|Shall we eat together?','Erst den Nachtisch.|先吃甜点。|Dessert first.'],
   art:['Nur eine Skizze.|随手画的。|Just a sketch.','Darf ich Sie zeichnen?|能画您吗？|May I draw you?','Nicht blinzeln.|不许眨眼。|No blinking.'],
   duty:['Alles in Ordnung.|一切正常。|All in order.','Ich kann übernehmen.|我来接替您。|I can take over.','Sie sehen schon müde aus.|您看着已经困了嘛。|You look sleepy already.'],
   walk:['Bis zur Ecke.|走到拐角吧。|As far as the corner.','Neben Ihnen gern.|跟您一起的话，好。|With you, gladly.','Nur wenn Sie Schritt halten.|您得跟得上。|Only if you can keep up.'],
   moustache:['Er sitzt gut.|贴得很牢。|It sits well.','Sehr vornehm.|很气派。|Very distinguished.','Links löst er sich.|左边要掉了。|It’s coming off on the left.'],
   wireless:['Klar und deutlich.|听得很清楚。|Loud and clear.','Ich schreibe mit.|我来记。|I’ll take it down.','Das war meine Melodie.|那是我谱的曲子。|That was my tune.'],
   captain:['Gut, Herr Kapitän.|很好，舰长。|Very well, Captain.','Mir fehlt die Seydlitz.|有点想念塞德利茨号。|I miss Seydlitz.','Sie fehlen dort.|那里少了您。|They need you there.'],
   officer:['Danke Ihnen.|谢谢您。|Thank you.','Neben Ihnen?|在您旁边？|Next to you?','Nur einen?|只留了一个？|Only one?'],
   company:['Ich erinnere mich.|我记得。|I remember.','Gern wieder.|下次还去。|Let’s go again.','Sie schulden mir Kuchen.|您还欠我一块蛋糕。|You owe me a slice of cake.']
  }
  const words=lines[k==='hagedorn'?'moustache':k]||['Ich höre.|我在听。|I’m listening.','Erzählen Sie weiter.|您接着说。|Do go on.','Raten Sie mal.|您猜。|Take a guess.']
  ask(p,['',...words],r,k,true)
 }
 function june(p){
  const s=state(),r=s.life.relations[p.id]
  if(s.experienced?.juneTalk)return
  say(p,'Sie hören selbst dann noch zu, wenn alle anderen schon eine Antwort wissen. Darauf verlasse ich mich. |别人早已认定答案时，您还肯听。这一点，我始终信得过。|You still listen when everyone else has the answer. I count on that.')
  play(p,s,'stay')
  btn(L('听他说下去','Listen'),()=>{
   say(p,'Nach der Wache suche ich Sie, auch wenn ich gar nichts zu berichten habe. Ich habe Sie lieb, Konstantin. Sie müssen mir heute nichts versprechen.|下了更，即使没什么可交代的，我也会去找您。我喜欢您，康斯塔丁。今天您不必向我许诺什么。|After watch I look for you even when I have nothing to report. I’m fond of you, Konstantin. You needn’t promise me anything today.')
   for(const [reply,end,answer] of [
    ['Ich warte ja auf Sie.|我也在等您呢。|I wait for you, too.','他在我身边坐了下来。|He sat down beside me.','stay'],
    ['Bitte lassen Sie mir etwas Zeit.|请让我想一想。|Please give me a little time.','他点了点头，没再追问。|He nodded and let the matter rest.','time']]){
    btn(speechText(reply),()=>{
     if(s.experienced?.juneTalk)return
     ;(s.experienced??={}).juneTalk=true;s.juneAnswer=answer
     say(p,reply,true,answer==='stay'?'Shy':'Calm');add('<p>'+tr(end)+'</p>')
     discover(s,'juneTalk',...end.split('|'),{save,toast:()=>{}});save();again(p,r)
    })
   }
  })
 }
 return {june,offer,respond,topics:p=>{const r=state().life?.relations[p.id];if(r)menu(p,r);else if(local[p.id])menu(p,{trust:0,familiar:0})}}
}
