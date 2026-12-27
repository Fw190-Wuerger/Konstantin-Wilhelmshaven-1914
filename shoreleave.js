const familiarZh={
 'Falkensee! How have you been?':'法尔肯西！近来好吗？',
 'I nearly walked straight past you.':'差点就这么从您身边走过去了。',
 'Good to see you again.':'很高兴又见到您了。',
 'Our old bench is still here.':'我们从前坐的那张长椅还在。',
 'I was just about to look for you.':'我刚要去找您呢。',
 'Have you a moment before the next watch?':'下一更之前，您有空吗？',
 'There is still some hot milk.':'牛奶还热着呢。',
 'I’ll put the pot here between us.':'我把壶搁在咱们中间吧。',
 'Shall we sit out of the wind?':'我们找个背风处坐坐？',
 'No need to talk. I’m quite comfortable here.':'不说话也好。我坐在这里挺舒服的。',
 'I have time today. Shall we walk a little?':'我今天有空。走一段吗？',
 'I can stay a little, if you like.':'您愿意的话，我可以再待一会儿。',
 'I was hoping to see you today.':'我今天还盼着能见到您呢。',
 'I saved you a cup. How much milk today?':'给您留了一杯。今天加多少牛奶？',
 'I recognise your hand at the key now, even before the call sign.':'现在您一发报，还没到呼号，我就听出来了。',
 'I’d rather you explained it to me. You never rush.':'我倒想请您讲。您讲起来从不着急。',
 'You have the watch? Then I can go below in peace.':'是您值更？那我就放心下去了。',
 'Shall we go over the watch book together?':'一起看看值更簿，好吗？',
 'I always read your reports first. They are brief and precise.':'您的报告我总是先看。简短，准确。',
 'The air is clear today. Walk with me for a while?':'今天天气清朗。和我走一会儿吗？',
'Did you bring an umbrella? We can share mine.':'带伞了吗？我这把够两个人用。','It’s quiet here. I’ll sit with you, if I may.':'这里清静。我能陪您坐一会儿吗？','Today you get the crisp piece.':'今天把煎得最脆的那块留给您。','Would you play that piece from last time for me again?':'上次那首曲子，能再弹一遍给我听吗？','May I watch you draw this time?':'这回能让我看着您画吗？','Another walk together? I have time.':'再一起走走？我有空。','You’ve noticed before I have again. Which side?':'又是您先看出来。哪一边？'}
import {service,available,shoreGuest} from './service.js'
import {L} from './journal.js'
import {linesDE} from './speech.js'
import {uprising,shuttered} from './harbour81.js'
import {eligible,windows} from './service.js'
export {eligible}
const pools={
 captain:[
 ['Zeit für eine Runde am Kai, Falkensee?','Time for a turn along the quay, Falkensee?'],
 ['Sie haben den Skizzenblock dabei. Darf ich nachher einmal hineinsehen?','You have your sketchbook with you. May I look through it later?'],
 ['Sie schauen auf die Uhr. Haben Sie noch etwas vor?','You keep looking at the clock. Do you have somewhere to be?']],
 hagedorn:[
 ['Sitzt er gerade? Seien Sie ehrlich, Falkensee.','Is it straight? Be honest, Falkensee.'],
 ['Ein Windstoß, und der halbe Schnurrbart war fort.','One gust and half the moustache was gone.'],
 ['Schauen Sie sich die Wolke an. Was würden Sie daraus machen?','Look at that cloud. What would you make of it?']],
 officer:[
 ['Falkensee? Ich wollte Ihnen noch etwas zeigen. Haben Sie einen Augenblick?','Falkensee? I wanted to show you something. Have you a moment?'],
 ['Sie haben gestern den Bleistift bei mir liegen lassen. Hier.','You left your pencil with me yesterday. Here.'],
 ['Darf ich ein Stück mitkommen? Ich brauche etwas Luft.','May I walk with you a little? I could use some air.']]
}
const topics={
 coffee:[/kaffee|milch|café|coffee|milk|cafe|tea\b|tee\b|咖啡|牛奶|茶/,[
 ['Schwarz, für mich. Für Sie bestelle ich die Milch gleich dazu.','Black for me. I’ll order the milk for you at once.'],
 ['Am Fenster ist noch ein Tisch frei. Wir können die Schlepper zählen.','There’s a free table by the window. We can count the tugs.']]],
 music:[/musik|klavier|spielen|piano|music|play|beethoven|chopin|钢琴|音乐|肖邦/,[
 ['Spielen Sie noch einmal den Anfang. Nur die ersten vier Takte.','Play the opening again. Just the first four bars.'],
 ['Ist das Chopin? Ich kenne die Stelle, aber der Titel fällt mir nicht ein.','Is that Chopin? I know that passage, but the title escapes me.']]],
 art:[/draw|paint|sketch|zeichen|zeichnen|malen|bild|kunst|海报|画|素描/,[
 ['Das Wasser ist Ihnen gut gelungen. Wie haben Sie die Reflexe gemacht?','The water came out well. How did you do the reflections?'],
 ['Lassen Sie den Schornstein ruhig so. Der Rauch zieht wirklich schräg.','Leave the funnel as it is. The smoke really does drift at an angle.']]],
 food:[/hunger|essen|torte|kuchen|süß|sweet|food|cake|hungry|dinner|lunch|吃|蛋糕|饿|甜|点心/,[
 ['Die letzte Scheibe ist für Sie. Ich habe schon zwei gehabt.','The last slice is yours. I’ve already had two.'],
 ['Fisch mit Kartoffelpüree? Ich dachte mir, dass Sie das nehmen.','Fish with mashed potatoes? I had a feeling you’d choose that.']]],
 rest:[/traurig|müde|ruhe|angst|schlaf|tired|scared|sad|hurt|sleep|累|难受|害怕|困|睡|哭/,[
 ['Wir können auch einfach ein paar Minuten hierbleiben.','We can just stay here for a few minutes.'],
 ['Sie müssen mir nichts erklären. Soll ich bleiben?','You needn’t explain anything to me. Shall I stay?']]],
 rain:[/weather|wind|regen|nebel|wetter|sun|warm|kalt|fog|rain|雪|风|天气|雨|雾/,[]],
 duty:[/duty|ship|rank|watch|schiff|wache|dienst|brücke|上班|军衔|舰|船|值更/,[]],
 wireless:[/wireless|radio|morse|funk|signal|电报|无线电|信号/,[
 ['Zwei kurze Übungen genügen für morgen. Lassen Sie die Anfänger erst zuhören.','Two short exercises will do for tomorrow. Let the beginners listen first.'],
 ['Hören Sie auch die Pausen? Die sind ebenso wichtig.','Can you hear the pauses too? They matter just as much.']]],
 company:[/friend|how are|trust|miss|like me|freun|wie geht|vermiss|mögen|kennen|好感|朋友|喜欢|想我|最近/,[]],
 walk:[/walk|spazieren|mitkommen|kai|promenade|散步|走走|一起/,[
 ['Gern. Geben Sie das Tempo an.','Gladly. You set the pace.'],
 ['Einmal hin und wieder zurück?','There and back?']]],
 hello:[/hallo|hello|guten|abend|morning|tag\b|你好|早|晚安/,[]]
}
const variants=[
 ['Wie meinen Sie das?','What do you mean?'],
 ['Einen Augenblick. Ich habe die Frage nicht ganz verstanden.','One moment. I didn’t quite catch the question.'],
 ['Dazu fällt mir im Augenblick wenig ein. Was meinen Sie selbst?','Nothing comes to mind just now. What do you think?']]
const topicKeys=Object.keys(topics)
const asLine=([de,en])=>{const t='“'+(familiarZh[en]?L(familiarZh[en],en):en)+'”';linesDE[t]='„'+de+'“';return t}
import {gesture,due,mayOffer,mark,reserved} from './intervals.js'
export function shoreLife(api){
 function pick(key,list){
  const history=state().recentSpeech??={},last=history[key]||[]
  const choices=list.filter(e=>!last.includes(e[0]))
  const pool=choices.length?choices:list
  const answer=pool[Math.floor(Math.random()*pool.length)]
  history[key]=[answer[0],...last].slice(0,Math.min(4,list.length-1))
  return answer
 }
 const {adjust,state,get,show,add,btn,close,save,faces,go,personName,relation,chooseCompany,coffee,street,life,change,sync,roam,interact,clock}=api
 const known=id=>!(life.data().relations[id]?.firstDay>state().day)&&(life.data().relations[id]?.trust||0)>0
 const named=id=>personName(id)
 const officerIDs=['captain','hagedorn','officer']
 const replyKeys={captain:['walk','showSketch','plans'],officer:['moment','pencil','walk'],hagedorn:['moustache','wind','cloud']}
 const introductions={
  captain:['Falkensee! Wie geht es Ihnen?','Falkensee! How have you been?'],
  hagedorn:['Sie erkennen mich noch? Sogar mit dem neuen Schnurrbart?','You still recognise me? Even with the new moustache?'],
  officer:['Da sind Sie ja. Ich habe Ihnen einen Platz freigehalten.','There you are. I saved you a seat.']
 }
 function invitations(){
  const s=state(),q=service(s)
  show('Shore invitations','book','<div class="serviceTitle"><small>'+q.d+' · '+q.port+'</small><h3>Wilhelmshaven</h3><p>Invite an officer you have already met. A guest spends the day ashore and keeps his own posting.</p></div>')
  const names=officerIDs.filter(id=>known(id)&&s.visits.includes(id))
  if(!names.length)add('<p>Meet an officer in person first. His name will appear here.</p>')
  for(let id of names){
   const p=get(id),here=shoreGuest(s,id)
   const row=add('<section class="dossierSection"><h3>'+named(id)+'</h3></section>')
   if(here)btn('Meet on the quay',()=>go(p),'Visiting today',false,row)
   else if(q[id])btn('Find on duty',()=>go(p),p.deck?'Aboard':'Ashore',false,row)
   else if(eligible(s,id)){
    btn('Send an invitation',()=>{
     ;(s.shoreVisitors??={})[id]=s.day
     sync();save();relation(id,'reunion',3,'Met again in Wilhelmshaven.')
     show(named(id),'talk','<p>A reply has arrived. Your guest will meet you on the quay today.</p>')
     const a=add('<p class="parallel"></p>')
     const [de,en]=introductions[id];a.innerHTML='<span lang="de">„'+de+'“</span><span lang="en">“'+en+'”</span>'
     btn('Meet on the quay',()=>go(p)).classList.add('hot');btn('Back to invitations',invitations)
    },'Possible leave',false,row)
   }else{
    const next=windows[id].find(([start])=>start>q.d)
    const note=document.createElement('p')
    note.textContent=q.voyage?'No shore visits during this passage.':q.port!=='Wilhelmshaven'?'You are away from Wilhelmshaven.':'No visit arranged for this date.'
    row.append(note)
    if(next)btn('Go to possible leave',()=>{if(change(next[0])){sync();invitations()}},next[0],false,row)
   }
  }
  add('<small>Fictional leave windows based on postings and selected ship movements. Private duty rosters are unknown. Visiting does not reassign officers to your ship.</small>')
  btn('Back to acquaintances',life.relations)
 }
 function answer(p,k){
  const s=state(),q=service(s),weather=life.weather(),trust=life.data().relations[p.id]?.trust||0
  const last=p.id+':'+k
  if(Math.min(trust,life.data().relations[p.id]?.familiar||0)>=50){
   if(k==='duty'&&!shoreGuest(s,p.id)){
    if(p.id==='captain')return ['Ihre Berichte lese ich immer zuerst. Kurz und genau.','I always read your reports first. They are brief and precise.']
    if(p.id==='hagedorn')return ['Sehen wir uns das Wachbuch zusammen an?','Shall we go over the watch book together?']
    if(p.id==='officer'&&s.onWatch)return ['Sie haben die Wache? Dann kann ich ja beruhigt nach unten gehen.','You have the watch? Then I can go below in peace.']
   }
   if(k==='wireless')return p.id==='officer'?['Ihre Hand erkenne ich jetzt schon vor dem Rufzeichen.','I recognise your hand at the key now, even before the call sign.']:['Erklären Sie mir das doch. Sie nehmen sich immer Zeit.','I’d rather you explained it to me. You never rush.']
   if(k==='rain'&&!['rain','snow','mist'].includes(weather.key)&&!q.voyage)return ['Heute ist die Luft so klar. Gehen Sie ein Stück mit?','The air is clear today. Walk with me for a while?']
   const familiar={hello:['Ich hatte gehofft, Sie heute zu sehen.','I was hoping to see you today.'],coffee:['Eine Tasse habe ich Ihnen aufgehoben. Wie viel Milch heute?','I saved you a cup. How much milk today?'],rain:['Haben Sie den Schirm dabei? Sonst teilen wir meinen.','Did you bring an umbrella? We can share mine.'],rest:['Hier ist es still. Ich setze mich zu Ihnen, wenn ich darf.','It’s quiet here. I’ll sit with you, if I may.'],food:['Heute lasse ich Ihnen das knusprige Stück.','Today you get the crisp piece.'],music:['Spielen Sie mir das Stück vom letzten Mal noch einmal vor?','Would you play that piece from last time for me again?'],art:['Darf ich diesmal zusehen, wie Sie zeichnen?','May I watch you draw this time?'],walk:['Wieder ein Stück zusammen? Ich habe Zeit.','Another walk together? I have time.'],moustache:['Sie sehen es schon wieder vor mir. Welche Seite?','You’ve noticed before I have again. Which side?']}
   const other={
    hello:[['Ich wollte Sie gerade suchen.','I was just about to look for you.'],['Haben Sie vor der nächsten Wache einen Augenblick Zeit?','Have you a moment before the next watch?']],
    coffee:[['Die Milch ist noch warm.','There is still some hot milk.'],['Ich stelle die Kanne hier zwischen uns.','I’ll put the pot here between us.']],
    rest:[['Setzen wir uns in den Windschatten?','Shall we sit out of the wind?'],['Wir brauchen nicht zu reden. Ich sitze hier ganz gut.','No need to talk. I’m quite comfortable here.']]
   }
   if(familiar[k])return other[k]?pick(last,[familiar[k],...other[k]]):familiar[k]
  }
  if(k==='rain'){
   return ['rain','snow','mist'].includes(weather.key)?['Bleiben Sie lieber unter dem Dach. Es wird gleich noch dichter.','Best stay under cover. It’ll thicken in a moment.']:['An der Wasserlinie ist die Luft heute klarer.','The air is clearer by the water today.']
  }
  if(k==='hello')return s.time<680?['Guten Morgen. Schon gefrühstückt?','Good morning. Have you eaten yet?']:s.time>1060?['Guten Abend. Sie sind noch auf?','Good evening. Still up?']:['Guten Tag, Falkensee. Haben Sie einen Augenblick?','Good afternoon, Falkensee. Have you a moment?']
  if(k==='company')return trust>=30?['Mit Ihnen muss ich nicht jeden stillen Augenblick mit Worten füllen. Das mag ich.','With you I don’t have to fill every silence. I like that.']:trust>=10?['Ich freue mich immer, wenn ich Sie sehe.','I’m always glad to see you.']:['Wir kennen uns noch nicht lange. Erzählen Sie mir etwas von sich.','We haven’t known each other long. Tell me something about yourself.']
  if(k==='duty'){
   if(shoreGuest(s,p.id))return ['Heute bin ich nur zu Besuch. Wie gefällt Ihnen Ihr neuer Posten?','I’m just visiting today. How do you like your new post?']
   if(p.id==='officer'&&q.hull==='König')return ['Diesmal sind Sie der Erste Funkoffizier, Falkensee.','This time you’re the First Wireless Officer, Falkensee.']
   if(p.id==='captain')return ['Auf der Seydlitz erwarte ich einen knappen Bericht. Sie können das.','On Seydlitz I expect a concise report. You know how.']
   if(p.id==='hagedorn')return ['Das Wachbuch, Falkensee. Diesmal bitte mit der Uhrzeit.','The watch book, Falkensee. With the time, please.']
   return q.voyage?['Wir bleiben an Bord, bis wir wieder im Hafen sind.','We stay aboard until we’re back in port.']:['Sie haben jetzt Zeit für einen Spaziergang.','You have time for a walk now.']
  }
  if(k==='wireless'&&p.id!=='officer')return ['Das können Sie mir gewiss besser erklären als ich Ihnen.','I’m quite sure you could explain that better than I could.']
  if(k==='coffee'&&p.id==='officer'&&q.d>='1916-09-01')return ['Natürlich weiß ich das noch. Viel Milch. Sehr viel Milch.','Of course I remember. Plenty of milk. A great deal of milk.']
  if(k==='coffee'&&q.voyage)return ['In der Messe ist noch Kaffee. Kommen Sie mit?','There’s still coffee in the wardroom. Coming?']
  if(k==='moustache'&&p.id==='captain')return ['Einen Moment, Falkensee. Meinen Sie etwa Herrn Hagedorn?','One moment, Falkensee. Do you mean Hagedorn, by any chance?']
  if(k==='moustache'&&p.id==='hagedorn')return ['Er hält. Ich habe heute doppelt so viel Wachs genommen.','It’ll hold. I used twice as much wax today.']
  if(k==='chat')return pick(p.id,pools[p.id]||[...topics.music[1],...topics.art[1]])
  return pick(last,topics[k]?.[1]?.length?topics[k][1]:variants)
 }
 function speakTo(p,k){
  const s=state(),q=service(s)
  if(!available(s,p.id)&&p.room!=='POTSDAM')return close()
  const home=p.room==='POTSDAM'
  const where=home?'POTSDAM':shoreGuest(s,p.id)?'WILHELMSHAVEN · VISITING':p.deck?q.ship.toUpperCase():q.port.toUpperCase()
  if(k==='chat'&&faces.familiarAside({...p,room:where},()=>speakTo(p,k)))return
  faces.line({...p,room:where},asLine(answer(p,k)),false,k==='rest'?'Calm':'Happy')

  if(k)relation(p.id,'ask'+k,1,'Talked together · '+k+'.')
  if(!home&&k==='walk')btn('Walk together',()=>api.request(p,'follow'))
  if(!home&&k==='coffee'&&!q.voyage)btn('Invite for coffee',()=>coffee(p))
  if(!home&&k==='coffee'&&q.voyage)btn('Walk to the wardroom',()=>go(get('mess')))
  api.respond(p,k==='hello'?(s.time<680?'breakfast':s.time>1060?'awake':'moment'):k);btn('Back',()=>api.topics(p))
 }
 function subjects(p,embedded=false){
  if(!embedded)show(named(p.id),'talk')
  const group=(cn,en,items)=>{
   const head=add('<h3 class="noTranslate">'+L(cn,en)+'</h3>')
   const row=add('<div class="grid social noTranslate"></div>')
   const bond=life.data().relations[p.id]||{},level=Math.min(bond.familiar||0,bond.trust||0)
   for(const [k,zh,en] of items){
    const need=({rest:5,coffee:5,food:8,music:12,art:15,walk:10,company:24,wireless:12,moustache:30})[k]||0
    const known=bond.topics??={}
    if(!known[k]&&level>=need&&(!need||bond.visits>=Math.ceil(need/5)||!bond.visits)){
     known[k]=true
    }
    if(known[k])btn(L(zh,en),()=>speakTo(p,k),'',false,row)
   }
   if(!row.childElementCount){head.remove();row.remove()}
  }
  group('聊近况','Catching up',[['hello','今天过得怎样？','How was your day?'],['rain','这两天的天气','The weather'],['rest','歇一会儿','A quiet moment'],['company','相处的这段日子','Our time together']])
  group('闲下来','Off duty',[['coffee','咖啡','Coffee'],['food','晚饭','Supper'],['music','钢琴曲','Piano music'],['art','速写','Sketches'],['walk','去走走','A walk']])
  if(officerIDs.includes(p.id))group('舰上的事','Aboard',[['duty','值更','Watchkeeping'],['wireless','无线电','Wireless'],...(p.id==='hagedorn'?[['moustache','那副胡子','That moustache']]:[])])
  const s=state(),record=s.life.relations[p.id]
  if(record&&p.id==='officer'){
   const known=record.topics??={}
   if((s.experienced?.juneTalk&&service(s).d>='1917-06-01'&&record.visits>2)||known.afterWatch){
    known.afterWatch=true
    btn(L('换更以后','After watch'),()=>{
     const words=pick('afterWatch',[
      ['Ich habe heute Zeit. Gehen wir ein Stück?','I have time today. Shall we walk a little?'],
      ['Ich bleibe noch hier, wenn Sie mögen.','I can stay a little, if you like.']])
     faces.line({...p,name:p.name||named(p.id)},asLine(words))
     btn(L('一起坐一会儿','Sit a while'),()=>{relation(p.id,'quiet',3,'After watch.');adjust(2,3,0,10);close()})
     btn('Leave',close)
    })
   }
  }
  save()
  if(!embedded)btn('Back',()=>interact(p))
 }
 function more(p,box){
  if(p.id==='dog')return

  btn('Give a gift',()=>street.gifts(p.id),'',false,box)
 }
 function outing(p){
  const s=state(),q=service(s),r=s.life.relations[p.id]
  if(!r||r.familiar<10||q.voyage||s.ship||s.lastOuting===s.day)return
  const routes={
   captain:[['stamp','Ich brauche noch Marken. Kommen Sie mit?','我还差几张邮票。一起去吗？','I need stamps. Coming along?'],['bridge','Sehen wir uns die Brücke an?','去看桥开合？','Watch the bridge with me?'],['books','Ich suche einen Atlas. Kommen Sie mit?','我想找本地图册。一起去？','I need an atlas. Come along?']],
   hagedorn:[['books','Sehen wir nach, was der Buchhändler bekommen hat?','去看看书店到了什么新书？','Shall we see what came in at the bookshop?'],['bakery','Sie wählen heute das Gebäck.','今天由您来挑点心。','You choose the pastries today.'],['stamp','Welche Ansicht schicken wir nach Hause?','我们挑张什么风景寄回家？','Which view shall we send home?']],
   officer:[['bakery','Vielleicht gibt es noch ein Stück Sahnetorte für uns.','也许还剩一块奶油点心，咱们分着吃。','Perhaps there’s a pastry left for us to share.'],['books','Suchen wir zusammen ein Buch aus?','一起挑本书吗？','Shall we choose a book together?'],['music','Hören wir uns die neue Platte an?','去听听新到的唱片？','Shall we try the new record?'],['rest','Im Garten ist noch eine Bank frei.','花园里还有张空长椅。','There’s a free bench in the garden.']]
  }
  const options=(routes[p.id]||[]).filter(([id])=>get(id)&&!get(id).hidden&&available(s,id)&&!(uprising(q.d)&&shuttered.includes(id)))
  if(!options.length)return
  const route=pick('outing'+p.id,options)
  const [target,de,zh,en]=route
  add('<p class="noTranslate"><span lang="de">„'+de+'“</span><small style="display:block">'+L(zh,en)+'</small></p>')
  btn(L('这次就不去了，谢谢。','Not today, thank you.'),()=>{s.lastOuting=s.day;save();faces.line(p,asLine(['Heute lieber nicht. Danke.','Not today, thank you.']),true);btn('Continue',close)})
  btn(L('好，一起去。','Yes, let’s go.'),()=>{s.lastOuting=s.day;save();api.outing(p,target)},get(target).name)
 }
 function reception(p,answered=false){
  const q=service(state()),visiting=shoreGuest(state(),p.id)
  const place=visiting?'WILHELMSHAVEN · VISITING':p.deck?q.ship.toUpperCase():q.port.toUpperCase()
  if(p.id==='officer'&&due(state())&&state().time>=540&&state().time<1170)return api.june({...p,room:place})
  const detail=p.id==='officer'&&gesture(state(),life.weatherKey(),answered)
  if(detail){
   show(named(p.id),'talk');add('<p>'+detail+'</p>');save()
   btn(L('留一会儿','Stay a moment'),()=>{relation(p.id,'quiet',3,'A quiet moment.');close()})
   btn('Leave',close);return
  }
  if(faces.familiarAside({...p,room:place},()=>reception(p)))return
  const line=visiting?pick('reunion'+p.id,[introductions[p.id],
   ['Fast wäre ich an Ihnen vorbeigelaufen.','I nearly walked straight past you.'],
   ['Schön, Sie wiederzusehen.','Good to see you again.'],
   ['Unsere alte Bank steht noch da.','Our old bench is still here.']]):pick(p.id,pools[p.id])
  faces.line({...p,room:place},asLine(line),false,'Happy')
  api.respond(p,visiting?p.id:replyKeys[p.id][pools[p.id].indexOf(line)])
  outing(p)
  if(!q.voyage&&!uprising(q.d))btn('Invite for coffee',()=>coffee(p),'Café Möwe')
  else if(q.hull)btn('Walk to the wardroom',()=>go(get('mess')))
  chooseCompany(p);btn('Take your leave',close)
 }
 // The caller actually walks the same navigation grid, then waits nearby.
 const hail=document.getElementById('caller')
 let elapsed=0,next=38,caller=null,callDay,shown=false,ordinary=false,timeout=0,repath=0
 function cancel(){if(caller)roam.release(caller.id);caller=null;shown=false;hail.hidden=true;hail.onclick=null;elapsed=0;next=62+Math.random()*59}
 function tick(dt,indoors,free,party){
  const s=state()
  if(indoors||party||s.onWatch||!free||s.seat||s.time<420||s.time>1290){if(caller)cancel();return}
  if(caller&&(callDay!==s.day||(!shown&&ordinary&&!mayOffer(s))))return cancel()
  if(!caller){
   const special=/01-21$|12-2[45]$/.test(service(s).d)
   const priority=due(s)&&s.time>=540&&s.time<1170&&!get('officer')?.hidden&&get('officer')?.deck===!!s.ship
   if(!priority&&!special&&(!mayOffer(s)||(!reserved(s,'visit')&&(Math.imul(s.day,2246822519)>>>16)%3!==1)))return
   elapsed+=dt;if(elapsed<(priority?4:(special&&s.lastHail!==s.day?7:next)))return
   if((s.lastHail===s.day||s.incidents?.['hail'+s.day]!=null)&&!priority)return
   const choices=officerIDs.map(get).filter(p=>!p.hidden&&p.deck===!!s.ship&&known(p.id)&&available(s,p.id))
   if(!choices.length){elapsed=0;next=19;return}
   caller=priority?get('officer'):choices.sort((a,b)=>life.data().relations[b.id].familiar-life.data().relations[a.id].familiar)[special?0:Math.floor(Math.random()*choices.length)]
   callDay=s.day;ordinary=!special&&!priority
   repath=0;timeout=48
  }
  timeout-=dt
  if(timeout<=0||caller.hidden||caller.deck!==!!s.ship||!available(s,caller.id))return cancel()
  const distance=Math.hypot(caller.x-s.x,caller.z-s.z)
  if(distance<=1.85){
   if(!shown){
    shown=true
    if(!due(s)){mark(s,'hail'+s.day);save()}
   }
   hail.hidden=false;hail.textContent=named(caller.id)+L(' · 回应',' · Answer')
   hail.onclick=()=>{if(!caller||callDay!==s.day)return cancel();const p=caller;s.lastHail=s.day;cancel();if(p){reception(p,ordinary);mark(s,'hail'+s.day);save()}}
  }else{
   hail.hidden=true;repath-=dt
   if(repath<=0){if(!roam.approach(caller.id,s.x,s.z))return cancel();repath=2}
  }
 }
 return {subjects,invitations,more,reception,tick,cancel}
}
