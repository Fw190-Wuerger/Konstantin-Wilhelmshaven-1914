import {remember} from './feelings.js'
import {L,tr,discover} from './journal.js'
import {speechText} from './fragments.js'
import {plate} from './plates.js'
import {outfitFor} from './wardrobe.js'
import {worldDate} from './service.js'
// The five occasions are from the character record. Dialogue, staging and
// the exact placement of summer and spring recollections are game writing.
function kielLine(english,zh,full=false){
 const name=L('劳伦斯·爱德华·阿瑟利<em>Laurence Edward Atherley</em>','Laurence Edward Atherley')
 return '<span class="kielVoice british noTranslate"><b>'+name+'</b><span lang="en">“'+english+'”</span>'+L('<small>'+zh+'</small>','')+'</span>'
}
function replyLabel(id,text){
 return id==='kiel'?'<span class="kielVoice german noTranslate"><b>'+L('康斯塔丁','Konstantin')+'</b>'+speechText(text)+'</span>':speechText(text)
}
function passage(value){return typeof value==='function'?value():tr(value)}
export const sequence=[
 ['kiel','1914-06-24','基尔帆船赛|Kiel Week','Kiel · Juni 1914',
 [()=>L('两顶白帽檐差一点撞在一起。康斯塔丁穿着短夹克，微微仰起头，才看清那位英国军官的眼睛。','Their white caps nearly touch in the wind. In his short jacket, Konstantin looks up.')+kielLine('Which boat were you cheering for?','您刚才替哪一艘加油？',true),
 'Die mit dem roten Wimpel.|红色三角旗那艘。|The one with the red pennant.',()=>kielLine('That’s one of ours.','那可是我们这边的船。')+replyLabel('kiel','Ich weiß.|我知道。|I know.'),
 'Für den Wind.|我给风加油。|The wind.',()=>kielLine('Oh, a safe bet!','噢，那您肯定能赢！')+L('劳伦斯笑出了声。','Laurence laughs.')],
 [()=>kielLine('May I borrow your cap? Let’s see how tall you are without it.','能借您的帽子用一下吗？让我瞧瞧，摘了帽子您有多高。')+L('劳伦斯取下康斯塔丁的帽子，轻轻摸了摸他的头发。康斯塔丁的耳尖一下红了。','Laurence lifts the cap and gently pats Konstantin’s hair. The tips of Konstantin’s ears go pink.'),
 'Das zählt doch nicht.|这可不算啊。|Surely that doesn’t count.',()=>kielLine('Quite right. I’ll have to take mine off too.','当然，得把我的也摘了才公平。')+L('劳伦斯照做了。康斯塔丁低头笑了一下。','Laurence takes his cap off. Konstantin smiles down at his shoes.'),
 'Meine Mütze, bitte.|请把帽子还我。|My cap, please.','劳伦斯双手递还。康斯塔丁扣好帽子，等他转身，才悄悄抚平翘起的刘海。|Laurence returns it with both hands. When he turns away, Konstantin smooths down his fringe.'],
 '在基尔帆船赛认识了劳伦斯·爱德华·阿瑟利。|Met Laurence Edward Atherley at Kiel Week.'],
 ['dogger','1915-01-24','多格尔沙洲 · 舰尾|Dogger Bank · Aft','SMS Seydlitz',
 ['舰尾的巨响过后，桌上的铅笔一支接一支滚了下来。第二声来得太快。他在烟里认出了哈格多恩的声音。|The pencils roll off the table one by one. The second noise comes almost at once. He recognises Hagedorn’s voice in the smoke.',
 'Hier, Herr Korvettenkapitän!|我在，少校！|Here, sir!','哈格多恩听见了，隔着人群向他指了个位置。|Hagedorn hears him and points through the crowd.',
 'Wer fehlt?|还少谁？|Who’s missing?','一个名字传过来。他对着名单确认了一遍，又报给哈格多恩。|A name comes back. He checks the list and repeats it to Hagedorn.'],
 ['他跟着第一军官参加损管。两只手贴在湿透的帆布上，水从袖管里灌进去。身旁的人换了一次手，他才发现自己也快握不住了。|He joins the damage-control party under the First Officer. Water runs down both sleeves. Only when the man beside him shifts his grip does he realise his own hands are slipping.',
 'Ich übernehme.|我来。|I’ll take it.','对方退了半步，又把肩膀靠了回来。两人没有再说话。|The other man steps back, then puts his shoulder beside his again. Neither speaks.',
 'Noch einer, bitte!|请再来一个人！|One more man, please!','第三双手接住了重量。康斯塔丁终于能把手指伸直。|A third pair of hands takes the weight. He can straighten his fingers again.'],
 ['后来，海风把湿透的袖口吹得冰凉。有人在说战果，他低头找刚才记下的名字。|Afterwards the wind chills his wet cuffs. Someone is talking about the engagement. He looks for the name he wrote down.',
 'Überlebende?|幸存者呢？|Survivors?','他站在那里，等到有人肯回答。|He stays until someone answers.',
 'Die Liste, bitte.|请把名单给我。|The list, please.','有一行被水洇开了。他找人问清楚，重新写好。|One line has run. He asks, then copies it out again.'],
 '在哈格多恩指挥下参加损管。事后，他惦记的仍是名单上的人。|He served in Hagedorn’s damage-control party. Afterwards he was still thinking of the names.'],
 ['summer','1915-07-01','那个夏天|That summer','Sommer 1915',
 ['课程结束得早。康斯塔丁本想去买一块千层酥。有人带话，说长官要问他海上值更的事。他把今天的记录重新看了一遍。|Class finishes early. He has time for a mille-feuille. A message comes that a senior officer wants to discuss his watch at sea. He checks the log again.',
 'Jetzt?|现在？|Now?','他把写着店名的纸条折起来，夹进了笔记本。|He folds the slip with the café’s name into his notebook.',
 'Das Wachbuch auch?|值更簿也带上？|The watch book as well?','没有人知道。他把簿子抱在手里。|No one knows. He takes the book with him.'],
 ['出来时，楼梯上还有太阳。他在最上一级站了很久。值更簿从头到尾没翻开过。有人问他怎么了，他很平静地说了句没事。等门在身后响了一声，他才发现自己抖得这么厉害。|The steps are still in the sun when he comes out. He stands on the top one for a long time. The watch book was never opened. Someone asks what is wrong. “Nothing,” he says quite evenly. Only when the door clicks behind him does he notice how badly he is shaking.',
 'Warten Sie bitte.|请等一等。|Please wait.','那人停在楼梯下面。康斯塔丁也说不上要他等什么。他只是怕那人走了。|The man stops at the foot of the stairs. Konstantin cannot say what he wants him to wait for. He is afraid the man will leave.',
 'Gehen Sie ein Stück mit mir?|陪我走一段，好吗？|Would you walk a little way with me?','“到街角？”他点点头。走到了街角，他又朝前指了指。|“To the corner?” He nods. At the corner he points a little further down the street.'],
 ['几天以后。楼道里有人叫他的姓。他往墙边让了让。那人也停下来，在离他几步远的地方等。|Several days later. Someone calls his name in the corridor. He steps close to the wall. The other man stops a few paces away and waits.',
 'Bitte dort bleiben.|请您站在那里。|Please stay there.','“当然。”脚步声没有再靠近。他缓缓松开袖口。|“Of course.” No footsteps come closer. He slowly lets go of his cuff.',
 'Einen Augenblick.|稍等。|A moment.','对方把信件放在窗台上，等他自己去取。|The man leaves the letters on the sill for him to collect.'],
 ['那天夜里，他又翻到了那一页。到底哪儿记错了？他把交班的时刻和每一项记录都核了一遍。没有错。那天，人家连值更簿都没看。|That night he turns back to the page. What had he got wrong? He checks the time of the handover and every entry that follows. There is no mistake. That day the officer had not even looked at the book.',
 'Ich habe nichts falsch gemacht.|我没有做错。|I did nothing wrong.','他把簿子合上。这一次没有重新翻开。|He closes the book. This time he leaves it shut.',
 'Licht anlassen.|灯留着。|Leave the light on.','灯亮了一夜。早晨，他给自己倒了一杯水。|The lamp stays on through the night. In the morning he pours a glass of water.'],
 '那年夏天以后，突然的碰触会令他害怕。先问一声，等他自己决定。|After that summer, unexpected touch can frighten him. Ask first and let him decide.'],
 ['jutland','1916-06-01','日德兰 · 最后一份电报|Jutland · The last message','SMS Lützow · SMS G 38',
 ['5 月 31 日，约 18 时 25 分。无线电室遭到重创。他听不清自己的声音。右脸发烫，右腿使不上力，帽子也不见了。桌上还压着最后一份电报。|31 May, about 18.25. The wireless room is wrecked. He cannot hear his own voice. His right cheek burns, his leg will not hold him, and his cap is gone. The last message is still on the table.',
 'Bestätigt?|确认了吗？|Confirmed?','对方凑近他左边的耳朵，又把回执读给他听。|Someone leans to his left ear and reads the receipt back.',
 'Noch einmal vorlesen.|再念一遍。|Read it back.','他一字一字听完，点在纸上的手指终于挪开了。|He listens to every word before lifting his finger from the page.'],
 ['转移到 G 38 时，他只看见一小截黑色舰影。有人替他把毯子掖好。他试着坐高一点，身后的人扶住了他。|During the transfer to G 38 he sees only part of a dark hull. Someone tucks in the blanket and steadies him when he tries to sit up.',
 'Die anderen?|其他人呢？|The others?','身边的人挨个念他认得的名字。念到一半，他又失去了意识。|Someone begins naming familiar men. Halfway down the list he loses consciousness.',
 'Ich habe Angst.|我害怕。|I’m afraid.','握着担架的人说听见了。那只手一直留在他看得见的地方。|The man at the stretcher says he heard. His hand stays where Konstantin can see it.'],
 ['6 月 1 日。醒来才有人告诉他，吕佐夫号已经沉了。他闭上眼，那截舰影在脑海里一点一点没入水下。明明没能看见最后一刻，却怎么也止不住眼泪。|1 June. He wakes to the news that Lützow has sunk. Eyes shut, he sees the silhouette slipping slowly under the water in his mind. He never saw the last moment. He cannot stop crying.',
 'Wann?|什么时候？|When?','他听到了时刻。过了一会儿，他又小声问了一遍。|He hears the time. A moment later he asks again.',
 'Bitte bleiben Sie.|请您留下。|Please stay.','椅子被挪到床边。他终于不再用手遮着脸。|A chair is drawn up. He lets his hand fall away from his face.'],
 '负伤后仍确认了最后一份电报。次日在 G 38 得知吕佐夫号沉没。|Wounded, he checked the last message. The next day on G 38 he learnt that Lützow had sunk.'],
 ['fond','1917-05-01','多摆了一只杯子|A second cup','SMS König · Mai 1917',
 ['那天，和他在吕佐夫号上共过事的那位值更军官出了点差错。康斯塔丁听他讲完，低头才发现自己一直在搅一杯没有加糖的咖啡。|The officer he knew on Lützow has had a difficult day. After listening to the whole account, Konstantin notices he has been stirring an unsweetened coffee.',
 'Noch Kaffee?|还喝咖啡吗？|More coffee?','他替对方倒了黑咖啡。牛奶一滴也没添。|He pours the other man’s coffee black. Not a drop of milk.',
 'Ich höre zu.|我听着呢。|I’m listening.','对方笑了笑，重新坐下。这回从更早的地方讲起。|The officer smiles and settles back, beginning a little earlier this time.'],
 ['第二天没有约好。到了同一个钟点，他还是把两只杯子都洗了一遍。门外响起脚步，过去了。又折回来。有人轻轻敲了两下。|They made no plans. At the same hour the next day he rinses two cups anyway. Footsteps pass his door and double back. Two soft knocks.',
 'Herein.|请进。|Come in.','门一开，他便把空杯子往对面推了推。|As the door opens, he nudges the empty cup across the table.',
 'Sind Sie es?|是您吗？|Is it you?','“你怎么知道？”康斯塔丁笑了一下。他可没打算承认自己记得那人的脚步声。|“How did you know?” He smiles. He has no intention of admitting he knows the sound of those footsteps.'],
 ['又过了几天。他去餐厅的脚步比平日快，拐到走廊尽头，又故意慢下来。只是想到一会儿会见面，心情就已经很好了。|A few days later he catches himself hurrying to the wardroom. At the last turn he deliberately slows down. Just knowing he will see him is enough.',
 'Ach so…|原来是这样……|Oh, I see…','他把手拢在身前。才刚坐下，又朝门边看了一眼。|He folds his hands. Barely seated, he glances at the door again.',
 'Morgen auch?|明天也来吗？|Tomorrow too?','问出口以后，他低下头去整理一只平整的袖口。|Having asked, he smooths a perfectly smooth cuff.'],
 '他渐渐开始期待和那位军官见面。两人始终没有给这段关系起名字。|He began to look forward to the officer’s visits. They never gave it a name.'],
 ['mutiny','1918-11-05','基尔 · 手心|Kiel · A hand','SMS König · Kiel',
 ['港内升起红旗。甲板上传来的话互相矛盾。康斯塔丁从舷边转过身来，在人群里找一个很熟悉的身影。|Red flags over the harbour. Reports from the deck contradict one another. Konstantin turns from the rail and looks for a familiar figure in the crowd.',
 'Wo ist er?|他在哪儿？|Where is he?','他问了第二个人，才听清回答。|He has to ask a second man to hear the answer.',
 'Platz, bitte.|请让一下。|Let me through, please.','人群让开一条窄路。他几乎是跑过去的。|A narrow path opens. He almost runs.'],
 ['他跪下来。那位军官紧紧握着他的手，紧得指节发疼。他也回握住。身后的声音忽然像隔着一扇很厚的门。|He kneels. The officer holds his hand so tightly it hurts. He holds on too. The noise behind him seems to come from beyond a heavy door.',
 'Ich bin hier.|我在。|I’m here.','他又说了一次。这一次，手里的力气慢慢松了。|He says it again. Slowly the grip slackens.',
 'Hören Sie mich?|您听见了吗？|Can you hear me?','他低下头去等。没有回答，那只手一点点松开了。|He bends closer and waits. No answer. The hand slowly opens.'],
 ['那位军官已经去世了。有人递给他一支笔。康斯塔丁的眼睛睁得很大，笔尖悬在纸上，一动也没动。很久以后，他才在那个空位旁坐下。他看了看旁边的茶杯，慢慢低下头。|The officer has died. Someone hands him a pen. His eyes are wide open, the nib motionless above the paper. Much later he sits beside the empty chair. He looks at the teacup there and slowly lowers his head.',
 'Einen Augenblick.|等一等。|One moment.','纸上落了一点墨。他看着那点墨慢慢洇开。|A drop of ink falls. He watches it spread.',
 'Den Namen schreibe ich.|名字我来写。|I’ll write the name.','他写得很慢。写完以后，手心里还留着那阵疼。|He writes very slowly. The ache in his palm remains.'],
 '基尔兵变中，他失去了那位军官。接下来很长一段时间，他不愿主动接近别人。|He lost the officer during the Kiel mutiny. For a long time afterwards he kept his distance from others.']
]
// One canvas per illustration. A reply can change the expression without
// cutting away, even when the player taps while an earlier beat is running.
function illustrate(node,id,i,s,year,replay){
 const listening=id==='fond'&&i===1, cup=id==='mutiny'&&i===2,sinking=id==='jutland'&&i===2
 const turning=id==='summer'&&i<2
 const motion=turning||id==='kiel'||listening||cup||sinking
 const fit=outfitFor({...s,day:Math.round((Date.parse(sequence.find(a=>a[0]===id)[1])-Date.UTC(1914,5,1))/86400000)+1}),frame=plate(id,i,fit,year,motion?0:1)
 frame.className='memoryPlate'
 node.classList.add('plateHolder');node.append(frame)
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 let run=0
 function animate(poses){
  if(!frame.isConnected)return
  const ticket=++run
  const draw=t=>{
   const g=frame.getContext('2d')
   if(turning&&!i&&t>0&&t<1){
    g.drawImage(plate(id,i,fit,year,0),0,0);g.save();g.globalAlpha=t;g.drawImage(plate(id,i,fit,year,1),0,0);g.restore()
   }else g.drawImage(plate(id,i,fit,year,t),0,0)
  }
  if(reduced){draw(poses.at(-1)[1]);return}
  for(const [ms,t] of poses)setTimeout(()=>{
   if(ticket===run&&frame.isConnected)draw(t)
  },ms)
 }
 const start=()=>{
  if(id==='kiel'){const frames=i?31:9;animate(Array.from({length:frames},(_,j)=>[i?260+j*90+(j>=5?180:0)+(j>=14?200:0)+(j>=21?170:0)+(j>=25?160:0):[320,440,660,940,1190,1320,1470,1820,1980][j],(j+1)/frames]))}
  else if(turning){
   if(!i)return animate([[930,.1],[980,.32],[1030,.68],[1080,.9],[1130,1]])
   const times=[370,490,620,790,900,1040,1140,1490,1575,1660,1750,1850,1950,2060,2350,2720]
   animate(times.map((ms,k)=>[ms,k/(times.length-1)]))
  }
  else if(sinking)animate([[450,.15],[780,.32],[1130,.48],[1590,.64],[2020,.82],[2440,1]])
  else if(cup)animate([[380,.2],[780,.32],[1310,.5],[1460,.65],[1610,.8],[1820,1]])
  else if(listening){
   const knocks=[[180,.2],[360,.02],[570,.3]]
   if(replay===3)knocks.push([950,.55],[1120,1])
   animate(knocks)
  }
 }
 if((turning||id==='kiel')&&!reduced){
  frame.tabIndex=0;frame.style.cursor='pointer';frame.setAttribute('role','button')
  frame.title=L('重播这段动画','Replay this animation')
  frame.setAttribute('aria-label',frame.title)
  frame.onclick=()=>{frame.getContext('2d').drawImage(plate(id,i,fit,year,0),0,0);start()}
  frame.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();frame.click()}}
 }
 if(replay&&motion&&globalThis.IntersectionObserver&&frame.isConnected){
  const observer=new IntersectionObserver(items=>{
   if(!frame.isConnected||items.some(e=>e.isIntersecting)){observer.disconnect();start()}
  })
  observer.observe(frame)
 }else start()
 return (holder,choice)=>{
  holder.classList.add('plateHolder');holder.append(frame)
  if(listening)animate(choice===3?[[0,.3],[170,.56],[360,1]]:[[0,.3]])
 }
}
// In older saves the summer corridor was the second scene. Leave the
// newly inserted interlude unanswered when reviewing those records.
function replies(s,id){
 const a=(s.recollections??={})[id]??=[]
 if(id==='summer'&&!s.summerInterlude){
  if(a.length>1)a.splice(1,0,null)
  s.summerInterlude=true
 }
 return a
}
export function chronicle(api){
 const {state,show,add,btn,save,close,toast}=api
 function schedule(before){
  const s=state(),now=worldDate(s)
  s.historyDone??={}
  for(const [id,date] of sequence){
   const prior=s.experienced?.['history:'+id]
   if(prior&&date<=now&&!s.historyDone[id]){s.historyDone[id]=date;(s.recollections??={})[id]=(prior.answers||[]).slice();if(id==='summer')s.summerInterlude=true}
  }
  const paused=s.historyPause&&s.historyQueue?.[0]
  s.historyQueue=sequence.filter(([id,d])=>d<=now&&!s.historyDone[id]).sort((a,b)=>a[1].localeCompare(b[1])).map(a=>a[0])
  s.historyPause=!!paused&&paused===s.historyQueue[0]
 }
 function tick(){
  const s=state()
  if(s.historyPause||!s.historyQueue?.length)return
  play(sequence.find(a=>a[0]===s.historyQueue[0]))
 }
 function play(chapter){
  if(!chapter)return
  const [id,date,name,place,...rows]=chapter,s=state()
  s.historyPause=true
  const answers=replies(s,id),note=rows.pop()
  function view(){
   const index=answers.length,row=rows[index]
   show(tr(name),'book','<small>'+date+' · '+place+' · '+(index+1)+' / '+rows.length+'</small>')
   const respond=illustrate(add('<div></div>'),id,index,s,+date.slice(0,4))
   add('<p class="noTranslate">'+passage(row[0])+'</p>')
   for(let choice of [1,3])btn(replyLabel(id,row[choice]),()=>{
    const end=row[choice+1]
    show(tr(name),'book','<small>'+date+' · '+place+'</small>')
    respond(add('<div></div>'),choice)
    add('<p>'+replyLabel(id,row[choice])+'</p><p class="noTranslate">'+passage(end)+'</p>')
    btn('Continue',()=>{
     if(s.historyDone[id]||answers.length!==index)return
     answers.push(choice)
     if(answers.length<rows.length){save();view();return}
     ;(s.experienced??={})['history:'+id]={date,answers:answers.slice()}
     remember(s,id);s.historyDone[id]=date;s.historyQueue=s.historyQueue.filter(k=>k!==id)
     discover(s,'chapter'+id,...note.split('|'),api)
     s.historyPause=false;save();close()
    })
   })
   btn(L('稍后从这里继续','Continue later'),()=>{save();close()})
  }
  view()
 }
 function list(back){
  const s=state()
  add('<small>'+L('按人物档案改编。部分月份内的日期和对话为游戏创作。','Based on the character record. Dialogue and some dates within months are fictional.')+'</small>')
  for(const c of sequence){
   const [id,date,name]=c
   if(worldDate(s)<date)continue
   btn(tr(name),()=>{
    if(!s.historyDone?.[id])return play(c)
    show(tr(name),'book','<small>'+date+' · '+c[3]+'</small>')
    for(const [i,k] of replies(s,id).entries()){
     illustrate(add('<div></div>'),id,i,s,+date.slice(0,4),k)
     add('<p class="noTranslate">'+passage(c[4+i][0])+'</p>')
     if(k)add('<p>'+replyLabel(id,c[4+i][k])+'</p><p class="noTranslate">'+passage(c[4+i][k+1])+'</p>')
    }
    btn('Back',back)
   },date+(s.historyDone?.[id]?'　✓':''))
  }

 }
 return {schedule,tick,list}
}
