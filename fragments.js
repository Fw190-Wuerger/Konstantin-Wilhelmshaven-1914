import {L,tr,discover} from './journal.js'
import {worldDate} from './service.js'
// Month-only unlock dates and dialogue are narrative staging, independent of the service calendar.
export const pages=[
['hands','1914-08','bench rest seatAft','空着的十分钟|Ten minutes','他在长椅上拢着双手。远处一根吊索升上去，过了一会儿，又降下来。|His hands rest together. A cable at the far crane rises, hangs in the air and comes down again.',
'Noch ein wenig.|再坐一会儿。|A little longer.','等他再看表，已经过了半小时。|Half an hour has gone by.','Wie spät?|几点了？|What time is it?','他看了表，合上盖子。忘了看是几点。|He shuts the watch. He forgot to read it.','没事时常拢着手发呆。|He often sits lost in thought, hands folded.'],
['piano','1914-08','music piano','最后一个和弦|One last chord','琴盖还开着。店里的人正把椅子往桌子底下收。|The piano is open. Chairs are being pushed under the tables.',
'Nur den Schluss.|只弹结尾。|Just the ending.','他从结尾倒数了八小节。然后又往前翻了一页。|He counts back eight bars, then turns back another page.','Darf ich?|可以吗？|May I?','店主把椅子重新拉出来。等他弹完，街灯已经亮了。|The chair comes back out. When he finishes, the lamps are on.','他偏爱平淡忧伤的钢琴曲，弹起来会忘记时间。|He loses track of time playing quiet, wistful piano music.'],
['tea','1914-08','cafe terrace','白云|A little cloud','奶油落进红茶里。侍者伸手要替他搅开。|Cream sinks into the tea. The waiter reaches for the spoon.',
'Bitte nicht.|先别。|Please don’t.','白色一点点浮上来。他低头看完才端起杯子。|He waits until every white curl surfaces.','Den Löffel bitte.|勺子给我吧。|The spoon, please.','他把小勺横搁在碟子上。|He lays it across the saucer.','喜欢在东弗里斯兰红茶里加鲜奶油。|He takes East Frisian tea with cream.'],
['lens','1914-09','bridge glass look','等一等|Hold still','桥快合上了。他已经取下镜头盖，却迟迟没有按下快门。|The bridge is about to close. He has uncapped the lens but waits.',
'Jetzt.|现在。|Now.','快门轻响。照片里最后一缕斜光落在桥面。|A click. The last slant of light falls on the span.','Morgen wieder.|明天再来。|Tomorrow, then.','他记下了此刻的时分。|He writes down the exact minute.','总带着相机，喜欢的景色会先看很久。|He carries a camera and likes to look for a long time first.'],
['autumn','1914-10','bench squareSeat tram','车票背面|A tram ticket','他用铅笔在车票上画了一条很长的路。售票员提醒他，绕远了。|The conductor points out that the route pencilled on his ticket is a long detour.',
'Eben.|就是嘛。|Precisely.','他把那条穿过林荫道的线又描了一遍。|He traces the tree-lined stretch again.','Zu Fuß, bitte.|我走过去。|On foot, please.','鞋底踩过第一片干叶，发出轻轻的脆响。|A dry leaf crackles under his shoe.','最喜欢秋天，散步时特意挑落叶多的路。|Autumn is his favourite season for long walks.'],
['stamp','1914-11','stamp shelf souvenir','信封的一角|A corner of paper','一枚不来梅的邮戳刚好横跨两张邮票。剪刀停在半空。|A Bremen cancellation runs across two stamps. His scissors stop.',
'Zusammenlassen.|留在一起。|Keep them together.','他给两张邮票腾了一整行。|He gives the pair a whole row.','Den ganzen Umschlag.|信封也留着。|The whole envelope.','信封躺进了相册的末页。|The envelope slips into the last page.','他收集邮票和各地的小纪念品。|He collects stamps and small souvenirs.'],
['sole','1914-12','fish hotel mess','少了一样|Something missing','黄油把鱼边煎得微微发脆。他看了看盘子，又看向端盘子的人。|The sole is crisp at the edges. He studies the plate, then looks up.',
'Kartoffelsalat?|土豆沙拉呢？|Potato salad?','侍者笑了。另一只手上正端着一小碟。|The waiter smiles. There it is in his other hand.','Wie in Bremen.|跟不来梅的一样。|Just like Bremen.','他把最脆的一角留到了最后。|He saves the crispest corner for last.','爱吃不来梅式黄油煎鳎目鱼，配土豆沙拉。|He likes sole fried in butter with potato salad, as in Bremen.'],
['father','1915-01','post desk','同一种笔迹|The same hand','几年的信封叠起来，收件人的名字几乎能重合。寄件人是驻波茨坦的近卫骠骑兵团军官。|Several years of envelopes. His name lines up almost exactly. The sender serves in the Guards Hussars at Potsdam.',
'Vater.|父亲。|Father.','他读完末尾那句问候，又从开头读了一遍。|He reads the closing line and starts over.','Wann denn?|到底什么时候呢？|When, then?','没有归期。他把回信纸折好。|No date for coming home. He folds his reply.','父亲是普鲁士陆军军官，常年在外，每年写信给他。|His father is a Prussian army officer, often away, who writes every year.'],
['garden','1915-03','poster books berth','玫瑰园的平面图|A garden plan','折页上画着喷泉和弧形柱廊，背后是他的姓。园丁来信问长椅该挪到哪儿。|A fountain and curved colonnade on a folded plan. Where should the gardener move the bench?',
'Bei den Rosen.|玫瑰旁边。|By the roses.','他顺手添了一张放茶杯的小桌。|He pencils in a tea table.','Im Schatten.|背阴处。|In the shade.','他按下午四点的日影画了个圈。|He marks the four o’clock shadow.','在波茨坦有一座自己的小花园，种了许多玫瑰。|He has a small rose garden in Potsdam.'],
['madrid','1915-06','books news post','旧书里的地址|An address in a book','书页里夹了一张马德里的门牌拓印。旁边用西班牙语写着一个孩子的名字。|A rubbing of a Madrid house number and a child’s name in a Spanish hand.',
'¿Te acuerdas?|还记得吗？|Do you remember?','他念得很快。隔壁的人以为他是西班牙人。|Someone at the next table takes him for a Spaniard.','Die dritte Tür.|第三扇门。|The third door.','他还记得从那扇门到厨房要拐几个弯。|He can still count the turns to the kitchen.','小时候在马德里一位海军军官家住过几年，西班牙语很流利。|He lived with a naval officer’s family in Madrid and speaks fluent Spanish.'],
['watch','1915-08','signalBridge officer chart','一字之差|One letter','学员把呼号抄错了一位。康斯塔丁的指尖立刻停在那一行。|A student copies a call sign incorrectly. His finger stops at once.',
'Noch einmal.|再来。|Again.','这次他放慢了速度。对方自己找到了错处。|He goes slowly. The student finds the error.','Hören Sie.|听。|Listen.','他打了两次。学员在第二遍抬起头来。|He taps it twice. The student looks up.','平日慢吞吞，执勤时反应快，也愿意耐心教人。|Quick on duty, he takes time to teach others.'],
['milk','1915-09','officer coffee cafe','另一壶|Another jug','杯子里只剩一点咖啡。有人把牛奶壶推了过来。|Very little coffee remains. Someone passes the milk.',
'Mehr, bitte.|再多一点。|More, please.','壶空了。他看了看杯子，刚好。|An empty jug. Just enough.','Das reicht wohl.|应该够了。|That should do.','几秒钟后，他又把手伸向第二壶。|A few seconds later he reaches for the other jug.','咖啡里习惯加很多牛奶。|He takes a great deal of milk in coffee.'],
['bremen','1915-11','shelf stamp bakery','老地址|An old address','一张糖果店的纸袋露出半行字。施瓦赫豪森。那年他大约九岁。|A confectioner’s bag. Schwachhausen. He was about nine.',
'Noch bis zum Hafen.|再走到港口。|On to the harbour.','那时管家总肯陪他多走一段。|The family steward always agreed to walk a little farther.','Und morgen?|明天呢？|And tomorrow?','他还记得第二天要去公园，整晚都没怎么睡。|He hardly slept the night before their trip to the park.','九岁左右搬去不来梅。管家常带他去公园、港口和甜点店。|At about nine he moved to Bremen. His steward took him to parks, the harbour and cake shops.'],
['family','1916-01','desk post','相片背面|The back of a photograph','家里寄来一张旧合影。背面一串普鲁士贵族的姓氏，母亲的名字旁有一道细小的十字。|An old family photograph. A line of Prussian noble names. A small cross by his mother’s.',
'Die hier?|这张？|This one?','照片被他夹在新信纸里。|He tucks it inside a fresh sheet of paper.','Aufheben.|收好。|Keep it.','他用干净的手帕擦过相框。|He wipes the frame with a clean handkerchief.','家族是普鲁士旧贵族，母亲很早便去世了。|He comes from an old Prussian noble family and lost his mother young.'],
['fear','1916-06','hotel bench books bunk','楼上的椅子|Upstairs','楼上一把椅子轰地拖过地板。他放下杯子，看着茶面上的小圈。|A chair scrapes loudly upstairs. He sets the cup down. Rings spread across the tea.',
'Nur ein Stuhl.|只是椅子。|Just a chair.','他听着楼上的脚步，一直听到门关上。|He follows the steps until a door shuts.','Das Fenster, bitte.|请开一下窗。|The window, please.','外面传来车轮声。茶慢慢凉了。|Wheels outside. The tea cools.','日德兰之后，伤口在愈合，恐惧却没有一起消失。|After Jutland the wounds began to heal. The fear lingered.'],
['names','1916-08','papers chart desk','值更名册|The watch list','名单念到一半，他把一个拼错的姓圈出来，在旁边写上那个人的岗位。|Halfway down the list he corrects a surname and notes the man’s station.',
'Ich kenne ihn.|我认识他。|I know him.','他记得那个人交班时总把帽子拿在手里。|That man always carries his cap when relieved.','Die nächste Seite.|下一页。|The next page.','翻到末页，纸边已经被他抚平。|By the last page the creases have been smoothed out.','难过或生气时，翻舰员名册能让他平静些。|Reading the crew list sometimes settles him when upset.'],
['homecoming','1917-07','post desk station','站台上|On the platform','那人摘下手套。康斯塔丁原先想好的那一长句话，忽然一个字也想不起来。父亲先张开了双臂。|His father takes off his gloves and opens his arms. Every word of the speech Konstantin prepared is gone.',
'Bleibst du?|你会留下吗？|Will you stay?','父亲说，今天一整天都归他。他立刻又问了明天。|All of today, his father says. He asks about tomorrow at once.','Vater…|父亲……|Father…','他握住父亲的衣袖。一直到马车停稳也没松手。|He holds on to his father’s sleeve all the way home.','1917 年父子终于重逢。那段日子他几乎天天跟着父亲。|Reunited in 1917, he hardly left his father’s side.'],
['roster','1918-02','chart signalBridge captain','两本簿册|Two ledgers','桌上摊着两本值日簿。副官的那本里夹着几页无线电记录。|Two duty books on the table. Wireless notes are tucked inside the flag lieutenant’s book.',
'Beides.|两份都要。|Both.','他把两本簿册并排收好。|He packs the books side by side.','Einen Augenblick.|请稍等。|One moment.','他补上交班人的名字，才肯合上册子。|He adds the relief’s name before closing the book.','在第三战列舰分舰队兼任副官时，他仍负责无线电工作。|He retained his wireless work while flag lieutenant with III Squadron.'],
['silence','1918-11','seat table berth','两只杯子|Two cups','他从架上取了两只杯子。手停在第二只的杯耳上。|He takes down two cups. His fingers rest on the second handle.',
'Eine.|一只。|One.','第二只放回原位，杯耳仍朝着惯用的那一边。|The second goes back, handle turned the familiar way.','Stehen lassen.|就放这儿吧。|Leave it.','一直到茶凉了，他也没有换位置。|He stays in the same place until the tea is cold.','失去重要的人以后，他连主动走近别人都变得很难。|After his loss even approaching people became difficult.'],
['islands','1919-01','port window bow stern','远岸|Far shore','雾散了一点，海湾对岸出现一线草坡。他把掌心贴在舷窗上。|The mist clears. A strip of grass appears across the anchorage. His palm rests against the glass.',
'Nach Hause.|想回家。|Home.','他在纸上写了两个地名。两个都没有划去。|He writes two place names and crosses out neither.','Morgen vielleicht.|也许明天。|Perhaps tomorrow.','他把明天的日期预先写在了日记上。|He dates a blank diary page for tomorrow.','在斯卡帕湾，他开始很难想象往后的生活。|At Scapa Flow he finds it hard to picture a future.']
]
export const speechText=q=>{const [de,zh,en]=q.split('|');return '<span class="noTranslate" lang="de">„'+de+'“</span><small class="noTranslate" style="display:block">'+L(zh,en)+'</small>'}
export function scraps(api){
 const {state,show,btn,close,add,save,faces}=api
 const unseen=()=>pages.filter(([id,d])=>!state().discoveries?.[id]&&!state().experienced?.['page:'+id]&&worldDate(state()).slice(0,7)>=d&&(id!=='silence'||worldDate(state())>='1918-11-05'))
 function read(f){
  const [id,date,places,title,setup,a,A,b,B,note]=f
  show(tr(title),'book','<small>'+date+' · '+L('片段','A recollection')+'</small><p>'+tr(setup)+'</p>')
  for(const [line,ending] of [[a,A],[b,B]])btn(speechText(line),()=>{
   const s=state()
   if(s.discoveries?.[id])return close()
   ;(s.fragments??=[]).push({date:worldDate(s),zh:ending.split('|')[0],en:ending.split('|')[1]})
   ;(s.experienced??={})['page:'+id]=true
   discover(s,id,...note.split('|'),api)
   faces.react(['fear','silence','islands'].includes(id)?'Sad':line===a?'Happy':'Focused')
   close();api.toast(tr(ending))
  })
 }
 function index(){
  show(L('零散的记忆','Recollections'),'book','<small>'+L('翻一翻今天遇到的事和留下的旧物。','Things encountered and papers kept.')+'</small>')
  let n=0
  for(const f of unseen())if(state().foundPages?.includes(f[0])){btn(tr(f[3]),()=>read(f),f[1]);n++}
  for(const x of [...(state().fragments||[])].reverse())if(x.date<=worldDate(state())){const row=add('<div class="row"></div>');row.textContent=x.date+'　'+L(x.zh,x.en);n++}
  if(!n)add('<p>'+L('这会儿没有没看过的片段。散步时留意身边的小事吧。','No unread pages. Look around on your next walk.')+'</p>')
  btn(L('合上','Close'),close)
 }
 function visit(place){
  const s=state(),f=unseen().find(f=>!s.foundPages?.includes(f[0])&&f[2].split(' ').includes(place))
  if(!f)return
  if(!(s.foundPages??=[]).includes(f[0])){s.foundPages.push(f[0]);save()}
  return ()=>read(f)
 }
 return {visit,index,pages}
}
const thoughts={
bunk:'五分钟。|Five minutes.',desk:'铅笔又滚下去了。|There goes the pencil again.',player:'先听背面。|Side two first.',wardrobe:'领子。别折进去。|Mind the collar.',window:'今天看得到天边。|A clear horizon today.',shelf:'邮票夹在哪一页来着。|Where did I put that stamp?',lamp:'这样暖和些。|Warmer this way.',poster:'有点歪。|A little crooked.',
sideboard:'碟子在上面。|Saucers on top.',coffee:'还有牛奶吗？|Any milk left?',table:'坐哪里呢。|Where shall I sit?',papers:'这张昨天看过了。|Read this one yesterday.',cards:'这次能赢吗。|Perhaps I’ll win.',books:'只看两页。|Just two pages.',seat:'这里清静。|It’s quiet here.',port:'水花。|Spray.',clock:'又慢了一分。|Another minute slow.',landscape:'这地方……|I know that bend…',lamps:'别晃了。|Do stop swinging.',
station:'赶得上。|Plenty of time.',hotel:'先看看甜点。|Desserts first.',souvenir:'带一个回去。|One for home.',bakery:'焦糖。|Caramel.',wheelhouse:'这里风小。|Less wind here.',quarter:'鞋跟轻一点。|Soft steps.',gallery:'别碰到袖口。|Mind the cuff.',locker:'钥匙呢？|Where’s the key?',engine:'脚底下也在响。|I can feel it underfoot.',ladder:'扶稳。|Steady.',bell:'真响。|Quite loud.',bow:'风迎面来。|Wind in my face.',stern:'白白的一道。|A white trail.',chain:'铁锈。|Rust.',weather:'得带伞吗？|An umbrella?',aftScope:'再远一点。|Farther out.',berth:'回来了。|Back at last.',chart:'圆规收好。|Put the dividers away.',boats:'这只小艇倒干净。|A tidy launch.',signalBridge:'旗绳缠住了。|A tangled halyard.',mess:'吃饭。|Time to eat.',telegraph:'听得清楚。|Clear enough.',bridge:'正好有光。|Just the light.',glass:'慢一点对焦。|Focus slowly.',look:'好远。|So far away.',terrace:'这张桌子正好。|This table will do.',post:'会有信吗？|A letter for me?',piano:'摸一下琴键。|Just one note.',
bench:'再坐一会儿。|A little longer.',rest:'歇一下。|A rest.',marketSeat:'能闻到面包味。|Fresh bread.',eastSeat:'这里背风。|Out of the wind.',railSeat:'火车还没走。|The train’s still here.',squareSeat:'来来往往。|People passing.',seatAft:'那边空着。|A space over there.',seatFore:'帽子要吹掉了。|Mind my cap.',
cake:'奶油留到最后。|Cream for last.',pearl:'还想要一块。|Another slice, please.',choc:'掰一半。|Just half.',fish:'趁热。|While it’s hot.',cup:'有点烫。|Rather hot.',book:'这页还没画完。|An unfinished page.',camera:'镜头盖没丢吧。|Still have the lens cap?',counter:'挑哪样好。|Which one?',music:'看一眼琴。|A look at the piano.',cafe:'今天烤了什么？|What’s baking?'}
const personal={
 bunk:['再睡五分钟。就五分钟。|Five more minutes. Just five.','我不想动。|I don’t want to move.','Por fin… 终于。|Por fin… At last.'],
 desk:['Wo war ich denn? 昨天写到哪儿了呢？|Wo war ich denn? Where was I?','写不下去。先合上。|I can’t write. Close it for now.','这页写完就睡。|Just this page before bed.'],
 player:['从头再听一遍。|From the beginning again.','轻一点。|Softly, please.','别把隔壁吵醒了。|Mustn’t wake the neighbours.'],
 coffee:['Ein bisschen mehr Milch, bitte. 请再加一点牛奶。|Ein bisschen mehr Milch, bitte. A little more milk, please.','今天不想喝苦的。|Nothing bitter today.','这杯喝了还睡得着么。|Will I sleep after this?'],
 pearl:['Otra más. 再来一块。|Otra más. One more.','……半块就好。|…Just half.','这么晚了。还剩一块么？|This late… is there a slice left?'],
 piano:['从昨天弹错的那一小节开始。|Start where I slipped yesterday.','手指好沉。|My fingers feel heavy.','只弹右手。轻一点。|Right hand only. Pianissimo.'],
 bench:['这一头晒得到太阳。|This end gets the sun.','Ich möchte kurz allein sein. 我想一个人待一会儿。|Ich möchte kurz allein sein. I’d like a moment alone.','坐到那盏灯亮。|Until that lamp comes on.'],
 window:['外面亮了。|It’s light outside.','不想看见自己的倒影。|I don’t want to see my reflection.','只有我的灯还亮着？|Am I the only one still up?'],
 table:['还是坐老位置。|My usual seat.','没什么胃口。|I’m not hungry.','还有热汤么？|Any hot soup left?'],
 pen:['Despacio. 慢点吃。|Despacio. Slowly.','分你一半吧。|Have half of mine.','比我睡得早。|Asleep before me.'],
 fishing:['别急着提。|Wait for it.','陪我待一会儿吧。|Keep me company a while.','浮子看不清了。|I can barely see the float.'],
 concert:['这首我会。|I know this one.','只想听。|I just want to listen.','能再弹一遍么？|Once more?']
}
export function thought(id,s,weather){
 const line=thoughts[id],alts=personal[id]
 if(!s||!line&&!alts)return tr(line||'')
 const counts=s.thoughtCount??={},n=counts[id]=(counts[id]||0)+1
 const night=s.time<330||s.time>=1200,quiet=s.mood<42||s.energy<18
 if(alts&&(quiet||night||n%2))return tr(alts[quiet?1:night?2:0])
 const phrase=tr(line||alts[0])
 const pool=quiet?['……|…','算了。|Never mind.','今天就到这里。|Enough for today.']:night?['明天吧。|Tomorrow.','Ya es tarde. 很晚了。|Ya es tarde. It’s late.','轻一点。|Quietly.']:weather==='rain'?['又下雨了。|Rain again.','袖口都湿了。|My cuffs are wet.']:s.time<660?['还早。|Still early.','有点困。|Still sleepy.']:s.mood>=90?['Qué bien. 真好。|Qué bien. Lovely.','嗯。|Mm.']:['等一下。|A moment.','慢慢来。|No hurry.']
 return !night&&!quiet&&n%3===1?phrase:phrase+' '+tr(pool[(n+id.length+s.day)%pool.length])
}
