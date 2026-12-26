// Each spoken alternative travels with its reply. No plot or relationship flags are changed.
const conversations={
 alert:{
  rest:[
   ['Hier am Fenster, bitte.|坐窗边吧。|By the window, please.','Ich rücke den Stuhl herüber.|我把椅子挪过来。|I’ll bring the chair over.'],
   ['Lassen Sie die Tür bitte offen.|请让门开着吧。|Please leave the door open.','Natürlich. Ich stelle etwas davor.|好，我拿东西挡住门。|Of course. I’ll prop it open.']],
  walk:[
   ['Lieber draußen am Wasser.|我想沿着水边走。|I’d rather walk along the water.','Dann gehen wir dort entlang.|那就沿那边走吧。|Let’s go that way.'],
   ['Gehen Sie ein Stück mit mir?|陪我走一段，好吗？|Would you walk with me a little?','Gern. Ich habe noch Zeit.|好啊，我还有时间。|Gladly. I have time.']]},
 spent:{
  rest:[
   ['Ich muss nur kurz die Augen schließen.|我只想闭一会儿眼睛。|I just need to close my eyes a moment.','Ich gebe Ihnen rechtzeitig Bescheid.|到时候我叫您。|I’ll let you know in time.'],
   ['Bleiben Sie noch ein wenig hier?|您能在这儿再坐一会儿吗？|Could you stay a little longer?','Ja. Ich lese hier weiter.|好，我就在这儿接着看书。|Yes. I’ll read here.']],
  officer1:[
   ['Ich brauche noch einen Augenblick.|我得再缓一会儿。|I need another moment.','Wir haben Zeit.|还来得及。|We have time.'],
   ['Ich wollte nicht allein zurückgehen.|我不想一个人回去。|I didn’t want to go back alone.','Dann gehen wir zusammen.|那我们一起走。|Then we’ll go together.']]},
 loss:{
  rest:[
   ['Ich würde gern eine Weile hier sitzen.|想在这里坐一会儿。|I’d like to sit here for a while.','Ich lasse Ihnen den Platz.|这儿留给您。|I’ll leave you this seat.'],
   ['Heute lieber allein, danke.|今天想一个人待一会儿，谢谢。|I’d rather be alone today, thank you.','Gewiss. Bis später.|好，回头见。|Of course. See you later.']],
  coffee:[
   ['Nur eine Tasse, bitte.|一杯就好。|Just one cup, please.','Hier, bitte.|请用。|Here you are.'],
   ['Heute lieber Tee, wenn es geht.|方便的话，今天我想喝茶。|Tea today, if possible.','Ich sehe nach, was da ist.|我去看看还有什么茶。|I’ll see what we have.']]}
}
export function privateExchange(s,strain,id,topic){
 if(!strain||s.onWatch||s.cryMinutes>0||s.dawnRest>0||s.griefMinutes>0)return
 const key=typeof topic==='number'?id+topic:topic
 return conversations[strain.kind]?.[key]
}
const observations={
 alert:{desk:'我把椅子转了点。这样就能看见门口了。|I turned my chair a little. Now I can see the door.',bench:'这里听得见脚步声。|I can hear footsteps from here.',bunk:'灯先别熄。|Leave the light on for a bit.'},
 spent:{desk:'这行字我已经读了三遍。|I’ve read this line three times.',bunk:'想躺一会儿。睡不着也好。|I’d like to lie down, even if I can’t sleep.',bench:'坐一会儿再走吧。|I’ll sit a little before going on.'},
 loss:{mess:'差点又多拿了一把勺子。|I nearly took another spoon.',desk:'笔尖的墨都干了。|The ink has dried on the nib.',bench:'这里倒还和从前一样。|It still looks the same here.'}
}
export function privateThought(s,strain,id){
 if(!strain||s.onWatch||s.cryMinutes>0||s.companion?.id)return
 const line=observations[strain.kind]?.[id]
 if(!line)return
 const row=s.aftereffects[strain.id]
 if(row.thoughtDay===s.day||row.lastObject===id&&s.day-row.thoughtDay<3)return
 row.thoughtDay=s.day;row.lastObject=id
 return line
}
