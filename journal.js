import {pages as memories} from './fragments.js'
import {worldDate,service} from './service.js'
import {language,localize} from './zh.js'
export const L=(zh,en)=>language()==='zh-CN'?zh:en
export const tr=s=>s.includes('|')?L(...s.split('|')):s
export function discover(s,id,zh,en,api){
 const file=s.discoveries??={}
 if(file[id])return
 file[id]={date:worldDate(s),zh,en}
 api.save();api.toast(L('档案新增 · '+zh,'Recorded · '+en))
}
export function observations(s,add,date){
 const entries=Object.values(s.discoveries||{}).filter(e=>e.date<=date).reverse()
 add('<section class="dossierSection noTranslate"><h3>'+L('性格与来历','Temperament & origins')+'</h3><p>'+L('来自波茨坦。话很少，神情严肃，偶尔抬眼看人，算是答过了。','From Potsdam. Quiet and serious. Sometimes a glance is his entire answer.')+'</p></section>')
 const list=add('<section class="dossierSection noTranslate"><h3>'+L('相处时的发现','Personal observations')+'</h3></section>')
 if(!entries.length)list.append(L('这一页还空着。','This page is still blank.'))
 for(const e of entries){const p=document.createElement('p');p.textContent=e.date+'　'+L(e.zh,e.en);list.append(p)}
}
// Convert only known narrative excerpts in auto-written pages. Never rewrite a player's drafts.
const readings=[
 'I looked at my watch again. Half an hour already.','I closed my watch and realised I hadn’t read it.',
 'I meant to play just eight bars. I turned back another page.','By the time I finished, the street lamps were lit.',
 'I watched the cream rise before I took a sip.','I laid the spoon across the saucer.',
 'I caught the last light on the bridge.','I wrote down the exact minute.',
 'I traced the avenue again.','A dry leaf crackled under my shoe.',
 'I gave the two stamps a whole row.','I put the envelope on the last page.',
 'I should have looked at the waiter’s other hand. There was the salad.','I saved the crispiest corner for last.',
 'I read Father’s last line, then started again.','Still no date for coming home. I folded my reply.',
 'I drew in a little table for tea.','I marked where the shade falls at four.',
 'Someone at the next table took me for a Spaniard.','I still know every turn from that door to the kitchen.',
 'I slowed down. The student found the mistake himself.','I sent it twice. The student looked up the second time.',
 'I emptied the jug. Just enough.','A moment later I reached for the second jug.',
 'Our steward always walked a little farther with me.','I hardly slept the night before we went to the park.',
 'I slipped the photograph inside a fresh sheet of paper.','I wiped the frame with my handkerchief.',
 'I listened to the footsteps until the door shut.','I heard wheels outside. My tea went cold.',
 'I remember how he always held his cap at the change of watch.','I had smoothed out every crease by the last page.',
 'Father said I could have the whole day. I asked about tomorrow at once.','I held on to Father’s sleeve all the way home.',
 'I put the two books away side by side.','I filled in the relief’s name before closing the book.',
 'I put the second cup back, handle turned the way he liked it.','I sat there until my tea went cold.',
 'I wrote down two place names. I couldn’t cross out either one.','I’ve already dated tomorrow’s page.'
]
export function firstPerson(text){
 for(const [i,f] of memories.entries())for(const j of [0,1]){
  const [zh,en]=f[6+j*2].split('|')
  text=text.replace(zh,zh.replaceAll('他','我').replace('照片被我夹在新信纸里。','我把照片夹在了新信纸里。')).replace(en,readings[2*i+j])
 }
 return text
}
export function diary(api){
 const {state,show,add,btn,save,toast,close,clock}=api
 function open(){
  const s=state(),d=worldDate(s),pages=s.diary??=[]
  show(L('康斯塔丁的日记','Konstantin’s diary'),'book','<small>'+d+' · '+clock()+'</small>')
  add('<p class="note">'+L('每天结束时，康斯塔丁会自己记下几句。','Konstantin writes a few lines at the end of each day.')+'</p>')
  const drafts=Object.entries(s.drafts||{}).map(([date,text])=>({date,text,time:L('旧草稿','Draft')}))
  const items=[...pages,...drafts]
  const birthday='1915-01-21'
  if(s.birthdays?.[1915]&&!pages.some(p=>p.date===birthday&&p.private))items.push({date:birthday,place:s.birthdays[1915].place,text:''})
  let year=''
  for(const item of items.filter(n=>n.date<=d).sort((a,b)=>b.date.localeCompare(a.date))){
   const [y,m,day]=item.date.split('-')
   if(y!==year){year=y;add('<h3 class="inkYear">'+year+'</h3>')}
   const node=add('<details class="paperEntry familyLetter privateInk noTranslate"><summary></summary><p></p></details>')
   node.firstChild.textContent=L(y+'年'+Number(m)+'月'+Number(day)+'日',item.date)+' · '+(item.place?localize(item.place):L('地点未记','Place unrecorded'))
   let body=item.private?firstPerson(item.text):item.text
   if(s.birthdays?.[1915]&&item.date===birthday&&(item.private||!item.text))body+='\n'+L('哈格多恩给我的小虎鲸，肚子上那块绒最软。莫里茨把我的名字缩写刻在了镜头盖里面。K. L. F.，得拿近了才看得见。','The softest part of the little orca Hagedorn gave me is its belly. Moritz had my initials engraved inside the lens cap. K. L. F. I have to hold it quite close to see.')
   node.lastChild.textContent=body.trim().replaceAll('吕措号','吕佐夫号')
  }
  btn(L('合上','Close diary'),close)
 }
 return open
}
