import {request,grant} from './feelings.js'
import {pressure} from './service.js'
import {afterDawn} from './spirits.js'
import {service,subdued} from './service.js'
import {L,tr,firstPerson} from './journal.js'
const echoes={
 '1915-07-01':['不太想谈自己的事。|I’d rather keep it to myself.','安静一点也好。|I like the quiet.'],
 '1916-06-01':['还会想起吕佐夫号。|I still think of Lützow.','有时还在等那封电报的下半句。|Sometimes I still wait for the rest of that signal.'],
 '1918-11-05':['又想起马蒂亚斯了。|I miss Matthias.','有句话想留给他。写到这里才想起来。|I had something to tell him. I only remembered as I wrote this.']
}
const sky={
 rain:['雨声很匀。|The rain keeps perfect time.','雨把灯光拖得很长。|Long streaks of lamplight in the rain.'],
 mist:['雾里听得更远。|Sounds carry in fog.','雾把远处都擦掉了。|The distance has gone quite blank.'],
 snow:['雪落下来，四周就轻了。|Snow softens every sound.','很白。比信纸还白。|Whiter than the writing paper.'],
 wind:['风没歇。|The wind is still up.','风从袖口钻进去。|The wind gets in at my cuffs.'],
 clear:['天很清。|Clear skies.','今晚看得很远。|I can see a long way tonight.','这样的天，舍不得早睡。|A pity to sleep on a night like this.'],
 overcast:['云压得很低。|Low clouds.','天色像没擦干净的铅笔印。|The sky looks like a half-erased pencil mark.']
}
export function observe(s,key,value=true){
 grant(s,key)
 if(s.privateDays?.[s.day])return
 const day=(s.impressions??={})[s.day]??={}
 day[key]=value
}
export function personal(s,w){
 const q=service(s),night=s.time<360||s.time>=1320,short=s.lastNight?.minutes<360
 const strain=!s.onWatch&&pressure(s)
 const tired=strain?.kind==="spent"&&strain.degree>=2||afterDawn(s)||s.energy<35||short&&s.energy<60,quiet=s.cryMinutes>0||s.griefMinutes>0||s.mood<35
 const echo=strain?[strain.line,...(echoes[strain.start]||[]).filter(x=>x!==strain.line).slice(0,1)]:subdued(s)?echoes[q.effect[0]]:null
 const today=s.impressions?.[s.day]||{}
 const recent=x=>x&&s.day>=x.day&&(s.day-x.day<=1||s.previousNight?.day===s.day&&s.previousNight.from===x.day)
 const inclination=recent(s.recentMeal)&&s.recentMeal.kind==='cake'?'来杯不加糖的茶就好了。|Tea without sugar would be nice.':recent(s.recentObject)&&s.recentObject.id==='orca'?'再抱一会儿吧。|Just a little longer.':recent(s.recentItem)&&/book|Sketch/i.test(s.recentItem.a)?'想翻翻刚收好的那本。|I’d like to look through the book I put away.':!today.ate&&s.time>=700&&s.time<810?([12,1,2].includes(+q.d.slice(5,7))?'想喝一碗热汤。|I’d like a bowl of hot soup.':'有些饿了。想吃点鱼。|A little hungry. Fish would be nice.'):null
 const lines=[
 ['心情|Mood',afterDawn(s)?'眼睛还疼。现在不想说话。|My eyes still hurt. I don’t feel like talking yet.':s.cryMinutes>0?'还止不住眼泪。|Still in tears.':quiet?'今天不想说话。|I don’t feel like talking.':echo?'想独自待一会儿。|A little time alone.':s.mood>=80?'心里很轻快。|Quite content.':'还好。|All right.'],
 ['精神|Attention',quiet?'有点走神。|My thoughts keep wandering.':tired?'得读两遍才记得住。|I have to read things twice.':today.read?'还在想着刚才那一页。|Still thinking about that page.':'头脑很清醒。|Clear-headed.'],
 ['身体|Condition',q.role==='Convalescence'?'伤还在养。慢慢走。|Still recovering. Slowly.':s.energy<20?'腿有点发沉。|Heavy legs.':w==='snow'&&!s.ship&&!s.inPotsdam?'手指有点冷。|Cold fingers.':'走动起来很轻松。|Easy on my feet.'],
 ['疲劳|Fatigue',s.energy<15?'眼睛快睁不开了。|My eyes won’t stay open.':tired?'坐一会儿吧。|I could use a seat.':night?'有些困了。|Getting sleepy.':'还不累。|Not tired yet.'],
 ['睡眠|Sleep',s.lastNight?L('上次睡了 ','Last slept ')+Math.floor(s.lastNight.minutes/60)+L(' 小时 ',' h ')+Math.floor(s.lastNight.minutes%60)+L(' 分。',' min.')+ (short?L('还不够。',' Not enough.'):''):L('还没有睡眠记录。','No sleep recorded yet.')],
 ['挂念|On my mind',s.griefMinutes>0?'刚才的回忆还没散。|That memory still lingers.':echo?.[0]||'眼下没什么牵挂。|Nothing pressing.'],
 ['想做的事|Inclination',tired||night?'想早点睡。|Bed, soon.':quiet||echo?'让我静一静。|Some quiet, please.':inclination|| (today.read?'再看一页。|One more page.':w==='rain'||s.coffee?'想喝点热的。|Something warm.':today.ate?'去散散步。|A short walk.':'想去看看外面。|I’d like a look outside.')]]
 return {lines:lines.map(row=>row.map(tr)),echo,tired,quiet,night,today}
}
export function closeDay(s,w){
 const {d}=service(s),pages=s.diary??=[]
 if((s.privateDays??={})[s.day])return
 const {echo,quiet,tired,today:a}=personal(s,w)
 const fragment=s.fragments?.find(x=>x.date===d)
 const pick=(list,i=0)=>{
  const start=Math.abs(s.day+i)%list.length
  const options=list.slice(start).concat(list.slice(0,start)).map(tr)
  return options.find(t=>!pages.slice(0,2).some(p=>p.private&&p.text?.includes(t)))||options[0]
 }
 const subjects=[]
 if(fragment)subjects.push(firstPerson(L(fragment.zh,fragment.en)))
 if(a.read)subjects.push('«'+a.read+'»　'+a.line)
 if(a.talk){
  const r=s.life?.relations?.[a.partner]
  const fond=a.partner==='officer'&&r?.trust>=70&&r?.familiar>=70
  const reflection=quiet?'有些话，还是明天再说吧。|Some things will keep until tomorrow.':fond?pick(['其实还想跟他多待一会儿。那时怎么没说呢。|I wanted to stay with him a little longer. Why didn’t I say so?','刚才那句话，我到现在想起来还想笑。|I still smile when I think of what he said.']):pick(['方才没想到怎么答。现在倒想到了。|I couldn’t think of an answer then. Now I have one.','说了几句。这样就很好。|We only exchanged a few words. I liked that.','我说得太轻了些。不知道对方听清没有。|I spoke rather softly. I wonder if I was heard.'])
  subjects.push(L('今天和','I spoke with ')+a.talk+L('说了几句话。','. ')+tr(reflection))
 }
 if(a.ate)subjects.push(pick(['我吃得太快了些。|I ate a little too quickly.','吃过东西，才觉出方才有多饿。|Only after eating did I realise how hungry I was.','下回我想慢慢吃。|I’ll take my time next time.']))
 if(a.bought)subjects.unshift(L('我在杂货行买了','At the grocer’s I bought ')+a.bought+L('。','.'))
 if(a.issued)subjects.unshift(L('今天我从厨房领了','Today I collected ')+a.issued+L('。',' from the galley.'))
 if(a.coffee)subjects.push(pick(['咖啡还是加牛奶好。|Coffee is better with milk.','下回少放一点牛奶。只少一点。|A little less milk next time. Just a little.']))
 if(d.endsWith('01-21'))subjects.unshift(L('我今天满','Today I turned ')+service(s).age+L('岁。','.'))
 const after=quiet?['写不下去了。|I can’t write any more.','明天再说。|Tomorrow, perhaps.','想回家。|I want to go home.']:echo|| (tired?['字都写歪了。睡了。|The lines are crooked. Bed.','明早再看。|I’ll look in the morning.']:s.mood>=80?['今天过得快。|Today went quickly.','还不太想把灯熄掉。|I’m reluctant to put the light out.','这样就好。|This will do nicely.','明天也这样就好了。|Another day like this would suit me.']:['没什么急事。|Nothing urgent.','写到这里。|I’ll stop here.','还有点时间。|A little time left.'])
 const air=pick(sky[w]||sky.overcast,Math.floor(s.day/3))
 if(a.cooked)subjects.unshift(L('我做了','I made ')+a.cooked+pick(['。围裙上还留着一点香气。|. I can still smell it on my apron.','。下回还想照这个做法试试。|. I think I’ll make it this way again.','。装盘时，我才发现自己一直哼着曲子。|. I caught myself humming as I dished it up.']))
 if(a.sharedDish)subjects.unshift(L('我把','I shared ')+a.sharedDish+L('分了出去。一起吃，时间过得真快。','. The time passed quickly.'))
 if(s.fineDays?.[s.day]&&!quiet&&!echo)subjects.push(pick(['今天倒有一会儿，正好能做自己想做的事。|I had a little time for just what I wanted today.','明天若也能空出这么一会儿就好了。|I hope I have a little time like that tomorrow.','这点空闲，比我想的还要好。|I enjoyed those few minutes more than I expected.']))
 if(a.card)subjects.unshift(L('今天给父亲寄了张明信片。','I sent Father a postcard today.'))
 if(a.posted)subjects.unshift(L('我把回信寄出去了。','I sent my reply.'))
 if(a.detail)subjects.unshift(a.detail)
 const focus=subjects.slice(0,2).join(' ')
 const text=[...(s.day%2?[air,focus]:[focus,air]),pick(after,Math.floor(s.day/2))].filter(Boolean).join(' ')
 pages.unshift({date:d,time:'23:59',place:s.inPotsdam?'Potsdam':s.coffee?'Café Möwe':s.ship&&service(s).hull?service(s).ship:service(s).port,text,private:true})
 s.privateDays[s.day]=true;delete (s.impressions||{})[s.day]
}
export function crest(){
 const c=document.createElement('canvas');c.width=23;c.height=37;c.className='kvSeal'
 const g=c.getContext('2d')
 const rows=['           x','          xxx','           x','       xxxxxxxx','    xxx   xxx  xxx','   x  x  xx xx x  x','   x  x   xxx  x  x','    x  x   x  x  x','     x  x xxx x x','      xxxxxxxxxx','      x   x    x','      xxxxxxxxxx','','          xxx','         x   x','         x   x','          xxx','  bb       x       bb','  bbbbbb   x   bbbbbb','  bwwwwbb xxx bbwwwwb','  bwwxxxxxxxxxxxxxwwb','  bbbbwww xxx wwwbbbb','  bwwwwbbb x bbbwwwwb','  bbbbb    x    bbbbb','  bb       x       bb','           x','  xx       x       xx','  xxxx     x     xxxx',' xxxxxxx   x   xxxxxxx',' x  xx     x     xx  x','     xx    x    xx','      xxx  x  xxx','        xxxxxxx','           x']
 rows.forEach((r,y)=>[...r].forEach((p,x)=>{if(p!==' '){g.fillStyle=p==='b'?'#191919':p==='w'?'#fff':(y%5===0?'#97743b':'#bc9a57');g.fillRect(x,y,1,1)}}))
 return c
}
export function labelBubble(el){
 if(!el.textContent.trim()||el.querySelector(':scope > .kvSeal'))return
 el.dataset.seal=L('康斯塔丁','Konstantin')
 if(!el.children.length){
  const text=el.textContent.trim().replace(/^[（(〔]\s*|\s*[）)〕]$/g,'')
  const match=text.match(/^(.*?(?:Wo war ich denn|Ich möchte kurz allein sein|Ein bisschen mehr Milch, bitte|Ach, sehr schön|Nur noch ein bisschen|Noch fünf Minuten|Qué bien|Ya es tarde|Bueno|Gracias|Por favor|Muy bien)[.!?…])\s+(.+)$/i)
  el.textContent=L('（','(')+(match?match[1]:text)+L('）',')')
  if(match){const small=document.createElement('small');small.textContent=match[2];el.append(small)}
 }
 const seal=crest();seal.setAttribute('aria-hidden','true');el.append(seal)
}
let timer
export function bubble(text){
 const host=document.querySelector('dialog[open]')||document.body
 let el=document.getElementById('kvBubble')||document.createElement('div')
 el.id='kvBubble';el.className='asideThought noTranslate';el.setAttribute('role','status')
 el.textContent=text;delete el.dataset.seal;labelBubble(el);host.append(el)
 clearTimeout(timer);timer=setTimeout(()=>el.remove(),3600)
}
const actions={
 cuff:['reach cuff cuff2 cuff cuff2 settle','袖口又歪了。|There’s that cuff again.'],
 hair:['lift brush temple brush temple lift','又翘起来了。|It won’t lie flat.'],
 watch:['go:watch:0 go:watch:0.4 go:watch:0.5 go:watch:0.5 go:watch:0.4 go:watch:0','还早。|Time yet.'],
 stare:['away away away blink away returnLook','刚才想到哪儿了？|Where was I?'],
 window:['glance away away blink away returnLook','窗外亮些。|Lighter by the window.'],
 yawn:['lift mouth yawn yawn mouth settle','困了。|Sleepy.'],
 coffee:['go:cup:0 go:cup:0.5 go:cup:1 go:cup:1 go:cup:0.5 go:cup:0','还热着。|Still warm.'],
 read:['go:book:0 go:book:1 go:book:1 go:book:1 go:book:1 go:book:0','只看一页。|Just one page.']
}
let next=12000,start=0,frames=[],last=''
export function ambient(s,t,room,busy,hasBook,w){
 if(busy||s.onWatch||afterDawn(s)){frames=[];next=Math.max(next,t+5500);return}
 if(t<next)return
 next=t+15000+Math.random()*21000
 const {quiet,night,tired,echo}=personal(s,w)
 const strain=pressure(s)
 const pool=strain?({alert:['window','cuff','stare'],spent:['stare','yawn','window'],loss:['stare','window','stare']})[strain.kind]:quiet||echo?['stare','cuff']:['watch','cuff','hair','stare']
 if(room)pool.push('window')
 if(night||tired)pool.push('yawn','yawn','yawn')
 if(hasBook&&!tired&&!quiet&&!strain)pool.push(...Array(room&&['rain','snow'].includes(w)?5:2).fill('read'))
 if(room==='cafe'&&s.coffee?.seated&&['milk','coffee'].includes(s.coffee?.order?.[0]?.drink)&&s.coffee?.served&&!s.coffee.sips)pool.push('coffee')
 const choices=pool.filter(x=>x!==last)
 last=choices[Math.floor(Math.random()*choices.length)]
 start=t;frames=actions[last][0].split(' ')
 if(Math.random()>=.31)return
 if(quiet||echo){
  if(room==='cabin'&&s.orca&&service(s).d>='1915-01-21'&&Math.random()<.45){request(s,'orca');bubble(L('想抱一会儿小虎鲸。','I’d like to hold my little orca.'));return}
  if(s.onWatch)return
  if(echo&&(!strain||s.aftereffects[strain.id].lastAside!==s.day)&&Math.random()<(echo[0].includes('Matthias')?.05:.38)){if(strain)s.aftereffects[strain.id].lastAside=s.day;bubble(tr(echo[0]));return}
  const wishes=room==='cabin'?[['','我想静一静。|I need a moment.'],s.cabinLamp===false?['rest','想躺一会儿。|I’d like to lie down.']:['dim','灯能调暗些吗？|Could we dim the lamp?']]:
   room==='cafe'?[s.coffee?.seated?['','坐这里就好。|I’d like to sit here.']:['sit','在这里坐一会儿，好吗？|Could we sit here?'],['','慢一点吧。|A little slower, please.']]:
   [['company','能陪我一会儿吗？|Would you stay a little?'],['sit','想坐下来歇一会儿。|I’d like to sit down.']]
  const [key,line]=wishes[Math.floor(Math.random()*wishes.length)]
  if(key)request(s,key)
  bubble(tr(line))
  return
 }
 if(last==='yawn')request(s,'rest')
 if(last==='read')request(s,'read')
 if(last==='coffee')request(s,'coffee')
 bubble(last==='yawn'&&tired&&!quiet?L('Noch fünf Minuten… 再五分钟……','Noch fünf Minuten… Five more minutes…'):last==='watch'&&night?L('这么晚了。','So late.'):tr(actions[last][1]))
}
export function idleFrame(t){return frames[Math.floor((t-start)/380)]}
export function sweet(s,bought,faces){
 const k=bought?'boxes':'bites',n=s[k]=(s[k]||0)+1
 if(!bought){grant(s,'sweet');s.recentMeal={day:s.day,kind:'cake'};observe(s,'ate')}
 const text=s.mood<35?L('慢慢吃。','Slowly.'):tr((bought?['还是这个。|The usual.','这次，包好一点。|Wrap it carefully this time.','Ach, sehr schön. 啊，真不错。|Ach, sehr schön. Oh, how nice.']:['嗯。就是这个味道。|Mm. Just as I remember.','再切小一点。|Smaller bites.','Qué bien. 真好。|Qué bien. Lovely.','Nur noch ein bisschen. 再吃一点嘛。|Nur noch ein bisschen. Just a little more.'])[(n-1)%(bought?3:4)])
 if(s.mood>=35&&!subdued(s))faces.react(n%3?'Happy':'Shy')
 queueMicrotask(()=>bubble(text))
}
