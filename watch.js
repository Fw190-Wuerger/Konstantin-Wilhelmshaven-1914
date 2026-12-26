import {L,tr} from './journal.js'
import {service} from './service.js'
import {speechText} from './fragments.js'
// Fictional duty stations, outside the circle of personal acquaintances.
const ranks=[
 ['巡更军官|Rounds officer',-9.8,-5,'rounds','在灯罩背面记检修日期。|Dating the repair label on the lamp.',
 'Die Lampe dort flackert. Seit wann?|那盏灯忽明忽暗的。多久了？|How long has that lamp been flickering?',
 'Seit der Ablösung.|换更以后。|Since the relief.','Dann fangen wir dort an.|那就从那边查起。|Then that’s where we start.'],
 ['轮机军官|Engineer officer',12.6,5,'engineer','袖子挽到一半，正听机舱里的声音。|Listening at the engine hatch, sleeves rolled up.',
 'Hören Sie das Klopfen?|听见那阵敲击声了么？|Hear that knocking?',
 'Zweimal. Dann Pause.|两下。然后停了。|Twice. Then a pause.','Richtig. Sie haben ein gutes Ohr.|对。您耳朵真灵。|Exactly. A good ear.'],
 ['帆缆军士|Boatswain’s mate',-22,4.6,'boatswain','把磨毛的绳头重新缠紧。|Whipping a frayed rope end.',
 'Der Knoten hält auch mit nassen Händen.|手湿了也能把这个结打牢。|Even with wet hands this knot holds.',
 'Langsam, bitte.|请慢些。|Slowly, please.','Die Schlaufe zuerst. Jetzt ziehen.|先留个圈。现在拉。|Loop first. Now pull.'],
 ['信号军士|Signal petty officer',6,-5.2,'signalman','把洗净的旗子按序叠好。|Folding the washed flags in order.',
 'Die kleine gelbe fehlt mir noch.|还差面小黄旗。|I’m missing the little yellow one.',
 'Unter der blauen.|在蓝的下面。|Under the blue one.','Da soll einer drauf kommen!|这谁想得到！|Who would have thought it!'],
 ['甲板水兵|Deck hand',-16,-4.9,'deckhand','一边擦黄铜，一边小声哼歌。|Polishing brass and humming.',
 'Kennen Sie die zweite Strophe?|您知道第二段怎么唱么？|Do you know the second verse?',
 'Nur den Anfang.|只记得开头。|Just the beginning.','Dann singen wir den eben zweimal.|那我们把开头唱两遍。|We’ll sing that twice, then.'],
 ['瞭望水兵|Lookout',24,-3.6,'lookout','仔细擦去镜片上的盐点。|Cleaning salt off the lenses.',
 'Drei Möwen auf einem Fass, Herr Leutnant.|中尉先生，一只桶上站了三只海鸥。|Three gulls on one barrel, sir.',
 'Vier.|四只。|Four.','Ach, die kleine hinten!|哦，后面还有只小的！|Oh, the little one behind!']
]
export const duties=ranks.map(([name,x,z,type],i)=>['duty'+i,tr(name),x,z-62,type,'talk'])
export function rounds(p,s,show,add,btn,close){
 const i=+p.id.slice(4),[name,,,type,work,line,reply,end]=ranks[i],q=service(s)
 const holiday=/12-2[45]$/.test(q.d),key=q.d.slice(0,4)+p.id
 const hello=holiday&&!(s.holidays??={})[key]
 if(hello)s.holidays[key]=1
 function page(text,first=false){
 show(tr(name),'talk','<small>'+q.ship+'　·　'+tr(work)+'</small>'+(first&&hello?'<p>'+speechText('Frohe Weihnachten!|圣诞快乐！|Merry Christmas!')+'</p>':'')+'<p>'+speechText(text)+'</p>')
 }
 page(line,true)
 btn(speechText(reply),()=>{page(end);btn('Leave',close)})
 btn(speechText('Gute Wache.|值更顺利。|Good watch.'),close)
}
