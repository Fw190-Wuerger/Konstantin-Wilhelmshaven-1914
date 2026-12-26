// Scapa Flow. The activities are documented, the programme is fictional.
import {paper,actor} from './art.js'
import {L} from './journal.js'
import {service,expression} from './service.js'
import {outfitFor} from './wardrobe.js'
import {hotelRecordings} from './record-player.js'

const ink='#192334',oak='#87553a',pine='#bd8454',gold='#dcab5d',light='#ffedc9',iron='#475565'
function pig({g,b,o,f,p},x,y,eats,mirror,spots,beat){
 g.save();g.translate(x,y);if(mirror)g.scale(-1,1)
 const skin='#de8974',bright='#f6ad8b',shade='#9b5450',edge='#512f36'
 o('#512d3263',0,12,22,4)
 for(let u of [-12,-7,7,12]){b(edge,u-1,6,5,9);b(u===7||u===-12?skin:shade,u,7,3,6)}
 p(shade,-16,-4,-22,-6,-22,-9,-20,-10,-19,-8,-21,-6,-23,-8)
 o(edge,0,0,19,12);o(skin,0,0,18,11);o(bright,-2,-3,15,7)
 if(spots){o('#754147',-6,-4,5,5);o('#754147',1,-7,3,3);o('#9d605d',-10,4,2)}
 g.translate(eats?15:17,eats?5+(beat%2):-1)
 o(edge,0,0,10,10);o(skin,0,0,9,9);o(bright,1,-2,8,6)
 f(edge,-9,-3,-12,-13,-5,-11,0,-5);f(shade,-8,-4,-10,-11,-6,-10,-2,-5)
 f(edge,3,-8,10,-12,8,-4);f(skin,4,-7,9,-10,8,-6)
 b(ink,2,-3,2,beat===3?1:3);b(light,2,-3)
 o(edge,9,3,6,4);o('#f28d7a',9,3,5,3);b(shade,8,2,1,3);b(shade,11,2,1,3)
 g.restore()
}
function player(p,s,x,y,side=true){
 const v=expression(s),outfit=outfitFor(s)
 const image=actor('hero',side?'side':'back',0,false,v?.name||'Calm','still',outfit,v?.v?.[7]||0,v?.v)
 p.g.save();p.g.translate(x,y);p.g.scale(-1,1)
 p.g.drawImage(image,-34,-92);p.g.restore()
}
function concert(p,s,t){
 const {g,b,f,o,l}=p
 b('#402d32',0,0,240,135)
 for(let x=0;x<240;x+=12){b('#744333',x,0,11,78);b('#96563c',x,0,1,78)}
 for(let x of [37,196]){
  o(ink,x,31,20);o('#b17943',x,30,18);o(gold,x,30,16);o(ink,x,30,14);o('#394664',x,30,12)
  for(let i=0;i<6;i++)b('#8199a1',x-10+i,34+i,20-2*i)
  b(light,x-5,36,4);b(light,x+1,39,4)
 }
 b('#201c28',0,76,240,59)
 for(let i=0;i<7;i++){b('#9e6846',0,78+i*7,240,6);b('#ca8b59',0,78+i*7,240)}
 for(let x of [13,117,222]){
  b(ink,x,0,2,12);o('#ffb04824',x,17,29,27);o('#ffb0482a',x,17,16,16)
  f('#422e28',x-10,14,x-5,9,x+5,9,x+11,14);o(light,x,15,8,3)
 }
 // Piano, pianist and folded programme. Hat rims catch the lamp light.
 b(ink,97,34,77,60);b('#462d2c',99,36,73,56);b(pine,97,35,77,2);b('#301e29',102,38,67,20)
 for(let x of [103,167])b(ink,x,90,5,9)
 b(oak,92,57,85,6);b(ink,90,62,88,10);b('#e5d5bb',92,63,84,6)
 for(let x=95;x<175;x+=4){b(ink,x,63,1,6);if((x-95)%28!==8&&(x-95)%28!==24)b(ink,x-1,63,2,3)}
 for(let x of [122,136]){b('#d3b793',x,44,14,16);b(light,x+1,44,12,14);for(let i=0;i<4;i++)b('#7b6753',x+2,47+i*3,9)}
 g.drawImage(actor('sailor','back',0,false,'Calm','still',{cap:'blue'}),99,24,68,92)
 b(ink,112,93,43,6);b(pine,114,93,39,2);b(ink,115,99,4,13);b(ink,148,99,4,13)
 for(let x of [28,208]){o('#ffb84220',x,69,32,45);g.drawImage(actor('sailor','front',0,t===2,'Calm','still',{cap:'blue'}),x-27,35,54,73)
  b(ink,x,79,2,25);b(ink,x-8,103,17);b(ink,x-11,66,25,17);b('#ddbd8e',x-9,67,21,13);b('#9a7a56',x+1,67,1,13)}
 b('#32182b43',0,0,240,135)
 for(let x of [6,115,168,207,240]){o(ink,x,133,30,15);o(ink,x,116,19,19);o('#444051',x,105,23,10);o(ink,x,107,23,9)}
 player(p,s,60,156,false);b('#30172533',0,0,240,135)
}
export function anchorage(s,weather,type='pen',t=0,fed=false,bite=false){
 const a=paper(240,135),{b,l,f,o,p}=a
 if(type==='music'){concert(a,s,t);return a.c}
 const night=s.time<360||s.time>=1230,dusk=s.time>=1040||s.time<465
 const wet=['snow','rain','mist','overcast'].includes(weather)
 b(wet?'#8192a2':'#78a4be',0,0,240,61)
 for(let i=0;i<15;i++)b(wet?'#a1adb4':'#a9c5cf',i*67%249-30,i*23%36,20+i*5,2+i%4)
 b('#c8c4b4',0,38,240,20)
 if(dusk&&!night){b('#dc866e75',0,0,240,51);o('#ffdc9e',182,31,10)}
 f('#596673',0,33,29,22,50,25,75,37,94,40,154,39,192,28,240,23,240,52,0,52)
 f('#657370',0,39,29,27,48,30,34,34,63,38,92,43,141,42,198,33,240,30,240,52,0,52)
 f('#465866',0,40,34,38,63,46,110,47,155,45,197,38,228,37,240,35,240,52,0,52)
 b('#416279',0,51,240,84)
 for(let i=0;i<162;i++)b(i%5?'#5d8292':'#a2b5b6',(i*47+t*(i%4))%250-8,52+i*31%83,4+i%9)
 for(let x of [8,139]){
  f('#263747',x,51,x+53,51,x+49,55,x+5,55)
  for(let j of [15,27])b('#293b4a',x+j,43,5,9)
  p(ink,x+9,51,x+9,37,x+34,39,x+34,51);b(ink,x+6,40,7)
 }
 if(weather==='mist')b('#c7c8c390',0,0,240,79)
 const W=type==='pen'?240:93
 b(ink,0,77,W,58)
 for(let y=78;y<135;y+=8){b('#9d795b',0,y,W,7);b('#bd9777',0,y,W)}
 for(let x=0;x<W;x+=35){b(iron,x,51,3,28);b('#93a0a3',x,51,1,28)}
 for(let y of [51,62,72]){b(ink,0,y,W,2);b('#899ca0',0,y,W)}
 if(type==='pen'){
  const rail=(y,x,w)=>{
   for(let u=x;u<=x+w;u+=36){b('#412f31',u,y,5,30);b(pine,u+1,y+1,2,28)}
   for(let v of [y+3,y+16]){b('#503635',x-1,v,w+7,6);b(oak,x,v+1,w+5,4);b('#d29b67',x,v,w+5)}
  }
  rail(52,74,144)
  for(let i=0;i<90;i++){let x=76+i*41%145,y=81+i*29%36;l(i%3?'#d9a755':'#f6ce82',x,y,x+i%4+2,y-i%3)}
  pig(a,116,86,fed,false,true,t);pig(a,184,88,fed,true,false,(t+1)%4)
  f(ink,122,99,177,99,173,113,127,113);b('#9c6843',126,103,48,8);b(fed?'#e5ba68':'#523832',124,100,52,3)
  rail(97,64,162)
  for(let x of [64,226]){l('#462d2c',x,99,x===64?75:219,54,3);l(pine,x,99,x===64?75:219,54)}
  o('#30223475',41,125,22,5)
  player(a,s,41,128)
  o(ink,74,126,10,3);b(iron,65,114,19,12);o(ink,74,114,9,3);o(fed?iron:gold,74,114,8,2);b('#8296a1',67,117,2,8)
 }else{
  b(iron,90,76,8,59);b('#8e9899',90,76,2,59)
  player(a,s,49,118)
  l(ink,58,91,152,34,3);l(pine,59,91,154,34)
  f(ink,36,77,45,77,46,86,57,82,61,91,46,99,36,98)
  f(outfitFor(s).coat==='shirt'?'#f4ebd8':'#2b3852',37,79,45,79,45,89,54,85,58,91,45,97,37,96)
  l(gold,52,86,55,93,2);l(light,56,84,59,91,2)
  o('#693c38',62,87,5,5);o('#ffd6a4',62,86,4,4);b('#edab83',63,87,3)
  p('#c8cabc',154,34,166,48,175,83+(bite?16:0))
  const y=bite?101+t%2:84+t%3
  o('#bacdd2',175,y+4,bite?17:8,2);o('#456275',175,y+4,bite?14:6,1)
  b(ink,173,y-6,5,11);b('#fffbcc',174,y-5,3,7);b('#ce5537',174,y-5,3,3)
  if(bite){p(light,167,y-1,164,y-5);p(light,182,y-1,185,y-6);b(light,174,75,3,10);b(light,174,88,3,3)}
 }
 if(night)b('#1019379c',0,0,240,135)
 else if(dusk)b('#51182c30',0,0,240,135)
 if(['snow','rain'].includes(weather))for(let i=0;i<56;i++)l('#f4faff9c',i*79%240,(i*43+5*t)%135,i*79%240-1,(i*43+5*t)%135+(weather==='snow'?1:4))
 return a.c
}

const programmes=hotelRecordings.map((t,i)=>[['致爱丽丝','肖邦 · 降 A 大调夜曲','肖邦 · G 小调夜曲','萨蒂 · 金诺佩蒂第一曲','肖邦 · 降 E 大调夜曲'][i]+' · '+t.detail,t.title+' · '+t.detail])
const fish=[['青鳕','Pollack'],['鲭鱼','Mackerel'],['鳕鱼','Cod'],['鲽鱼','Plaice']]
export const interned=s=>service(s).voyage?.[2]==='Scapa Flow'
let ticker=null,playerAudio=null
export function leaveScapa(){
 clearInterval(ticker);ticker=null
 if(playerAudio){playerAudio.pause();playerAudio.removeAttribute('src');playerAudio.load();playerAudio=null}
}
export function scapa(api){
 const {s,show,add,btn,close,weather,clock,sound,save,adjust,visit,log}=api
 if(!interned(s))return
 const d=service(s).d,day=s.day,month=Number(d.slice(5,7)),date=new Date(d+'T00:00:00Z')
 const ledger=s.anchorage??={dates:{},catches:0,best:0}
 const today=ledger.dates[d]??={fed:false,casts:0,caught:0,heard:false}
 const monthNo=month===12?0:month,weekday=date.getUTCDay()
 const choice=(monthNo+Math.floor((day-1)/7))%programmes.length
 const title=L('斯卡帕湾 · 国王号','Scapa Flow · SMS König')
 const live=weekday===0||weekday===3||[12,1].includes(month)&&['12-24','12-25','01-21'].includes(d.slice(5))
 const early=s.time<1140,late=s.time>=1320
 function head(name,scene){
  show(name,'anchor','<small>'+d+'　'+clock()+'　·　'+L('国王号','SMS König')+'</small>')
  const wrap=add('<section></section>'),c=anchorage(s,weather(),scene,0,today.fed)
  c.className='memoryPlate';wrap.append(c)
  return c
 }
 function back(){btn(L('回到活动表','Programme'),menu);btn(L('离开','Leave'),close)}
 function menu(){
  if(s.day!==day)return scapa(api)
  head(title,live&&!early&&!late?'music':'pen')
  add('<p>'+[L('刚到锚地。木板还剩几块，水兵们正好拿来围猪圈。','A few spare boards from the first days at anchor make a pen.'),L('一月的白昼很短。他钓鱼时，连手套也不想摘。','January days are short. He keeps his gloves on to fish.'),L('有人又借走了铅笔。明天的曲目写在一张旧信封上。','Someone has borrowed his pencil again. The programme is on an old envelope.'),L('冰凉的水珠顺着钓线滑下来。天亮得早了一些。','Cold drops run down the line. The mornings are a little lighter.'),L('风停了。连猪圈里嚼东西的声音都听得见。','The wind drops. He can hear the pigs chewing.'),L('将近九点，舷窗外的山还是绿的。','Even at nine, the hills beyond the port are still green.'),L('值更簿翻到了六月。他把这一页折了个角。','June in the watch book. He turns down the corner of the page.')][monthNo]+'</p>')
  btn(L('去舰尾喂猪','Visit the pig pen'),api.walk?()=>api.walk('pen'):pen,today.fed?L('已喂过','Fed'):L('还有饲料','Feed ready'))
  btn(L('舷边垂钓','Fish over the side'),api.walk?()=>api.walk('fishing'):fishing,L('共钓到 ','Total ')+ledger.catches)
  if(s.catchBox?.length&&api.cook)btn(L('料理鲜鱼','Prepare fish'),api.cook)
  btn(live?L('晚间音乐会','Evening concert'):L('听排练','Listen to rehearsal'),api.walk?()=>api.walk('concert'):music,'19:00–22:00')
  const archive=add('<details><summary>'+L('舰上记录与资料','Activity log & sources')+'</summary></details>')
  const days=Object.keys(ledger.dates).filter(k=>k<=d).sort().reverse()
  const count=f=>days.filter(k=>ledger.dates[k][f]).length
  archive.innerHTML+='<p>'+L('喂食天数 ','Days fed ')+count('fed')+'　·　'+L('听过的场次 ','Performances ')+count('heard')+'　·　'+L('最大鱼获 ','Best catch ')+ledger.best+' cm</p><small>'+L('国王号的猪圈、德国舰艇上的垂钓和演出可见奥克尼群岛博物馆馆藏。曲目、排期和人物活动为游戏创作。','Orkney Museums documents the pig pen on König, fishing and performances aboard German ships. The music, schedule and personal scenes are fictional.')+' <a href="https://orkneymuseums.co.uk/scuttling-the-german-fleet-life-aboard/" target="_blank" rel="noopener noreferrer">Orkney Museums ↗</a></small>'
  btn(L('回去','Return'),close)
 }
 function pen(){
  head(L('舰尾的小围栏','A pen aft'),'pen')
  add('<p>'+ (today.fed?L('两只小猪挤在食槽边上。花背那只把耳朵也沾湿了。','Both pigs crowd the trough. The spotted one has got its ears wet.'):L('他刚把桶放下，两个鼻尖就都伸了过来。','Two snouts reach for the bucket before he can put it down.'))+'</p>')
  if(!today.fed)btn(L('把饲料倒进槽里','Fill the trough'),()=>{
   if(today.fed)return
   today.fed=true;log(L('喂过舰尾的两只小猪。','Fed the two pigs aft.'));adjust(3,-1,0,5)
   pen();visit('pigsty');sound(165,.16,.045);sound(123,.13,.036,'triangle',.15)
  },'5 min')
  else add('<p class="asideThought">'+L('（慢点。没人抢你的。）','(Slowly. Nobody wants yours.)')+'</p>')
  back()
 }
 function fishing(){
  const c=head(L('舷边垂钓','Fishing'),'fish')
  const note=add('<p>'+L('等浮子沉下去，出现「！」时点画面或按「提竿」。','When the float dips and you see “!”, tap the picture or press Reel in.')+'</p>')
  let elapsed=0,bite=false,over=false
  const strike=10+Math.floor(12*Math.random())
  const reel=btn(L('提竿','Reel in'),()=>finish(bite),'10 min')
  function finish(hit){
   if(over)return
   over=true;clearInterval(ticker);ticker=null;c.onclick=null
   today.casts++
   if(hit){
    const n=Math.floor(Math.random()*fish.length),size=16+Math.floor(Math.random()*42)
    ledger.best=Math.max(ledger.best,size);ledger.catches++;today.caught++;(s.catchBox??=[]).push({n,size});if(api.cook)btn(L('送到军官厨房','Take to the officers’ galley'),api.cook)
    note.textContent=L('一条','A ')+L(...fish[n])+' · '+size+' cm　'+(size===ledger.best?L('最大的一条。','A personal best.'):L('（送到军官厨房去。）','(For the officers’ galley.)'))
    log(note.textContent);sound(532);sound(679,.2,.04,'sine',.12)
   }else note.textContent=elapsed>strike?L('浮子又冒出来了。晚了一步。','It bobbed back up. Too late.'):L('（……是浪。）','(…Just a wave.)')
   adjust(hit?4:0,-2,0,10);visit('rod')
   reel.textContent=L('再抛一次','Cast again');reel.onclick=s.day===day?fishing:menu
  }
  c.onclick=()=>finish(bite);c.style.cursor='pointer'
  ticker=setInterval(()=>{
   if(!c.isConnected){leaveScapa();return}
   elapsed++
   if(elapsed===strike){bite=true;sound(740,.12);reel.classList.add('hot')}
   if(elapsed===strike+10)return finish(false)
   c.getContext('2d').drawImage(anchorage(s,weather(),'fish',elapsed%4,false,bite),0,0)
  },175)
  back()
 }
 function music(){
  const track=hotelRecordings[choice]
  head(live?L('晚间音乐会','Evening concert'):L('钢琴排练','Piano rehearsal'),'music')
  add('<h3>'+L(...programmes[choice])+'</h3><small>'+L('周三、周日演出，其余晚上排练。','Performances on Wednesdays and Sundays. Rehearsals on other evenings.')+'</small>')
  if(early)btn(L('等到晚上七点','Wait until 19:00'),()=>{adjust(0,0,0,1140-s.time);scapa(api)},'19:00')
  else if(late)add('<p>'+L('琴盖已经合上了。明晚再来。','The piano is closed for the night. Come back tomorrow.')+'</p>')
  else{
   const line=add('<p>'+L('他在最后一排找了个空位。','He finds a place in the back row.')+'</p>')
   const play=btn(L('坐下听一会儿','Sit and listen'),()=>{
    if(playerAudio&&!playerAudio.paused){playerAudio.pause();play.textContent=L('继续听','Resume');return}
    if(!playerAudio){playerAudio=new Audio('./music/'+track.file);playerAudio.volume=.25}
    const audio=playerAudio
    audio.onended=()=>{play.textContent=L('重听','Listen again')}
    audio.play().then(()=>{
     if(audio!==playerAudio)return
     play.textContent=L('暂停','Pause')
     line.textContent=live?L('最后一排没有节目单。他听了两个小节，手指就跟着敲起来了。','There are no programmes left. Two bars in, he taps out the tune.'):L('（这小节……再来一遍。）','(That bar… once more.)')
     if(!today.heard){today.heard=true;log(L(...programmes[choice]));adjust(6,2,0,20);visit('concert')}
    }).catch(()=>{if(audio===playerAudio)line.textContent=L('没有播放成功。请再点一次。','Playback could not start. Try again.')})
   },today.heard?'':'+20 min',!!s.muted)
   if(s.muted)add('<small>'+L('请先在设置里打开声音。','Turn on sound in Settings first.')+'</small>')
  }
  back()
 }
 ;({pen,fishing,concert:music}[api.station]||menu)()
}
