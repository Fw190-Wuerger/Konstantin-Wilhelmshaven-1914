// Topic and selected answer identify a response independently of familiarity.
const lines={
 captain0:['Gut. Ich trage es ein.|好。我记下来。|Good. I’ll enter it.','Dann sehen Sie vorn noch nach.|那就再去前面看看。|Check forward, then.','Und? Bestehe ich die Prüfung?|那么，我合格了吗？|Well? Do I pass inspection?'],
 captain1:['Der hat ganz schön zu ziehen.|它拖得可够吃力的。|Quite a load for her.','Versuchen Sie das einmal mit Bleistift.|试试用铅笔把那片光画下来。|Try catching it in pencil.','Die erste sitzt noch, hoffe ich?|但愿第一顶还在我头上？|I trust the first is still on my head?'],
 captain2:['Gehen Sie bis zur Brücke.|走到桥边吧。|Walk as far as the bridge.','Dann lasse ich die Tür offen. Ich höre gern zu.|那我把门留着。我喜欢听。|Then I’ll leave the door open. I like listening.','Erst verbrauchen Sie die erste Hälfte.|先把这半天用完吧。|Use the first half-day first.'],
 hagedorn0:['Links von Ihnen oder von mir?|您的左边还是我的？|Your left or mine?','Gut. Ich halte still.|好，我不动。|Right. I’ll hold still.','Beide, natürlich!|当然是两撇！|Both, of course!'],
 hagedorn1:['Dann weiß ich, wen ich suchen muss.|那我知道该去找谁了。|Now I know who to look for.','Ich zähle von hinten.|我从后面数。|I’ll count from the back.','Der hat heute Landurlaub.|它今天上岸休假。|It has shore leave today.'],
 hagedorn2:['Da lese ich seit zehn Minuten!|我都看了十分钟报纸了！|I’ve been reading that paper for ten minutes!','Sie den Tisch, ich die Schubladen.|您看桌面，我找抽屉。|You take the table, I’ll take the drawers.','Dann warten wir, bis es Hunger hat.|那咱们等它饿了自己出来。|Then we wait until it gets hungry.'],
 officer0:['Die Pause vor dem Rufzeichen?|呼号前的停顿？|The pause before the call sign?','Das letzte Zeichen ziehe ich immer etwas länger.|最后那个我总是按得稍长。|I always hold the last one a little longer.','Dann nehmen Sie jetzt mit. Bereit?|那您来抄收。准备好了吗？|Take this down, then. Ready?'],
 officer1:['Natürlich. Der Platz ist frei.|当然。这里空着。|Of course. This seat is free.','Auf mich? Sie hätten klopfen können.|等我？您可以敲门的。|For me? You could have knocked.','Bitte sehr. Nach Ihnen.|请。您先走。|There. After you.'],
 officer2:['Warm wie sonst?|照旧，热的？|Warm as usual?','Dann bleibe ich wohl besser hier.|那我还是留在这里吧。|Then I’d better stay here.','Und wer bringt den Krug zurück?|那谁把壶送回去？|And who will take the jug back?']
}
const common={
 breakfast:'Dann noch ein Ei dazu.|那再添个鸡蛋。|Have an egg too.;Ich auch noch nicht.|我也还没吃。|Neither have I.;Nur mit einer zweiten Scheibe.|吃两块才算。|Only if you have two slices.',
 awake:'Gut. Schlafen Sie wohl.|好，晚安。|Good. Sleep well.;Ich sehe auf die Uhr.|我替您看着表。|I’ll watch the clock.;Mich löst gleich jemand ab.|马上有人来接我的更。|My relief is due.',
 moment:'Ich wollte Sie etwas fragen.|有件事想问您。|I wanted to ask you something.;Ich warte hier.|我在这儿等。|I’ll wait here.;Dann fasse ich mich kurz.|那我长话短说。|I’ll be brief.',
 showSketch:'Die Schatten sind gut getroffen.|影子画得很准。|You caught the shadows.;Dann später.|那等您画完。|Later, then.;Die letzte Seite ist also geheim?|最后一页保密？|So the last page is secret?',
 plans:'Dann kommen Sie mit.|那就一起吧。|Come along, then.;Die Post liegt auf meinem Weg.|我也经过邮局。|The post office is on my way.;Ich auch. Noch zehn Minuten.|我也在等。还有十分钟。|Me too. Ten minutes yet.',
 pencil:'Er lag unter dem Buch.|在书底下找到的。|It was under the book.;Dann leihe ich ihn mir.|那就借我用用。|I’ll borrow it then.;Ich habe ihn gespitzt.|我替您削了。|I sharpened it.',
 cloud:'Ein kleines, ganz rechts.|小小的一面，在最右边。|A small one on the right.;Schnell, bevor sie sich auflöst.|快画，要散了。|Quick, before it breaks up.;Meiner ist schöner.|还是我的好看。|Mine looks better.',
 wind:'Hier, der Kamm.|给您梳子。|Here’s a comb.;Dann sehen Sie selbst nach.|那您自己瞧瞧。|See for yourself.;Bis zur nächsten Bö.|撑到下一阵风吧。|Until the next gust.',
 rain:'Jetzt kommt er von Westen.|现在是西风。|Westerly now.;Dann bleiben wir noch draußen.|那就在外面再待会儿。|Let’s stay out a bit.;Die gehorchen mir nie.|它们从不听我的。|They never obey me.',
 music:'Von Anfang an?|从头开始？|From the beginning?;Ich höre zu.|我听着。|I’m listening.;Nur wenn Sie die Tür schließen.|您得先把门关上。|Only if you close the door.',
 coffee:'Die Milch steht rechts.|牛奶在右边。|Milk is on the right.;Ja, ohne Zucker.|好，不加糖。|Yes, without sugar.;Wollen wir tauschen?|那咱们换一下？|Shall we swap?',
 rest:'Dann nur bis zum nächsten Schlag.|那就等下次钟响。|Until the next bell.;Ja. Ich habe Zeit.|好，我有时间。|Yes. I have time.;Und Ihre Wache?|那您的更呢？|And your watch?',
 food:'Nehmen Sie mein Brot.|先吃我的面包吧。|Have my bread.;Ich hole zwei Teller.|我去拿两个盘子。|I’ll fetch two plates.;Die Suppe wird kalt.|汤要凉了。|The soup will go cold.',
 art:'Die Linien genügen schon.|这几笔就够了。|Those few lines are enough.;Im Profil?|画侧面吗？|In profile?;Dann zeichnen Sie schnell.|那您可得画快点。|Draw quickly, then.',
 duty:'Gut. Vermerken Sie die Uhrzeit.|好，记上时间。|Good. Note the time.;Danke. Ich übergebe Ihnen das Buch.|谢谢。簿子交给您。|Thank you. Here’s the log.;Das bleibt unter uns.|这事您替我保密。|Let’s keep that between us.',
 walk:'An der Ecke kehren wir um.|到拐角就回来。|We’ll turn at the corner.;Hier ist Platz.|这边有位置。|There’s room here.;Wer wartet denn auf wen?|究竟是谁在等谁？|Who’s waiting for whom?',
 moustache:'Der Klebstoff hält!|胶水果然管用！|The glue holds!;Das wollte ich hören.|就等您这句话。|Just what I wanted to hear.;Schon wieder links?|又是左边？|The left again?',
 wireless:'Dann stimmt die Einstellung.|那调得正好。|The tuning is right then.;Ich gebe etwas langsamer.|我发慢一点。|I’ll send a little slower.;Spielen Sie die zweite Strophe.|那就接着奏第二段吧。|Play the second verse then.',
 captain:'Das höre ich gern.|那我就放心了。|Glad to hear it.;Mir fehlt sie auch.|我也想念它。|I miss her too.;Das ist freundlich von Ihnen.|承蒙您惦记。|Kind of you to say so.',
 officer:'Gern geschehen.|不客气。|My pleasure.;Ja, hier links.|嗯，在我左边。|Yes, here on my left.;Wie viele brauchen Sie denn?|那您想占几个位置？|How many seats do you need?',
 company:'Sie wissen noch, wo?|还记得在哪儿吗？|Do you remember where?;Dann am selben Ort.|那就老地方。|Same place, then.;Mit Sahne, ich weiß.|要加奶油，我记得。|With cream, I remember.'
}
export function followUp(id,topic,i,quiet){
 if(typeof topic==='number'){
  if(quiet)return hushed[id+topic]?.[i]
  return lines[id+topic]?.[i]||localLines[topic===0?id:topic]?.split(';')[i]
 }
 return common[topic==='hagedorn'?'moustache':topic]?.split(';')[i]
}
const hushed={
 captain0:['Gut. Setzen Sie sich.|好，坐吧。|Good. Sit down.','Was fehlt noch?|还差哪里？|What remains?'],
 captain1:['Ganz glatt heute.|今天水面很平。|Quite smooth today.','Dann lasse ich Sie in Ruhe.|那我让您静静。|Then I’ll leave you in peace.'],
 captain2:['Ich lasse Sie wecken.|我会叫人喊您起床。|I’ll have you woken.','Mein Zimmer ist frei.|我的房间空着。|My room is free.'],
 hagedorn0:['Dann ab damit.|那我摘下来。|Off it comes.','Das genügt mir.|那就行。|That’ll do.'],
 hagedorn1:['Ich suche ihn.|我去找他。|I’ll find him.','Ich warte.|我等着。|I’ll wait.'],
 hagedorn2:['Ich finde es schon.|我能找到。|I’ll find it.','Den da?|那一位？|Him?'],
 officer0:['Die lasse ich Ihnen.|那就留着这个停顿。|I’ll keep that pause for you.','Auch bei schlechtem Empfang?|收讯不好也听得出？|Even with poor reception?'],
 officer1:['Ich warte mit Ihnen.|我陪您等。|I’ll wait with you.','Ich komme mit.|我和您一起走。|I’ll come along.'],
 officer2:['Ich bin gleich zurück.|我马上回来。|Back in a moment.','Ein Glas Wasser. Sofort.|一杯水。马上。|Water. Right away.']
}
const localLines={
 sailor:'Ich gebe den Takt an.|我来打拍子。|I’ll count the beat.;Dann sehen Sie zu.|那您看好了。|Watch, then.',
 cafe:'Noch etwas Karamell dazu.|给您添点焦糖。|Some extra caramel.;Zwei Teller?|要两个盘子吗？|Two plates?',
 books:'Heine steht links.|海涅的在左边。|Heine is on the left.;Versuchen Sie Cervantes.|读读塞万提斯吧。|Try Cervantes.',
 music:'Schon zu.|关好了。|Closed.;Dann bleibt es offen.|那就开着。|Open, then.',
 fish:'Die Butter schäumt schon.|黄油已经起泡了。|The butter is foaming.;Dann noch eine Minute.|那就多煎一分钟。|One more minute.',
 news:'Hier ist der Wetterbericht.|天气预报在这里。|Here’s the forecast.;Auf Seite drei.|在第三版。|On page three.',
 stamp:'Hier ist die Marke dazu.|配这张邮票。|Here’s the stamp.;Dann gebe ich Ihnen noch eine.|那再给您一张。|Have another, then.',
 boat:'Leinen los!|解缆！|Cast off!;Noch eine Runde also.|那就再来一趟。|Another round, then.',
 tram:'Die nächste Haltestelle.|下一站就是。|Next stop.;Dann bis zur Endstation.|那就坐到终点吧。|Ride to the terminus.',
 crane:'Mein bester Ärmel!|那是我最好看的袖子！|My best sleeve!;Gern, danke.|好啊，谢谢。|Yes, thank you.',
 1:'Dann nur ganz kurz.|那就长话短说。|I’ll be quick.;Das freut mich.|听您这么说真高兴。|I’m glad to hear it.',
 2:'Dann hoffe ich auf gutes Wetter.|那就盼个好天气吧。|Let’s hope for fine weather.;Ich bleibe noch.|我再陪您一会儿。|I’ll stay awhile.'
}
