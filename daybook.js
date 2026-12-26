import {service} from './service.js'
// Suggested times, not a duty roster. Track actual activities, even before the page opens.
const harbour=[
 ['08:00','Morning rounds',[
  ['weather','weather','Log the weather','Enter an observation at the weather station.'],
  ['signal','signalBridge','Look out to sea','Watch the entrance from the signal station.'],
  ['watch','bow','Stand a watch','Stay for a watch at the forward lookout.']]],
 ['11:30','Shore leave',[
  ['photo','bridge','A view for home','Keep a new photograph in the album.'],
  ['pup','dog','A familiar step','Play with the dachshund or give him a biscuit.'],
  ['chapter','books','Between the shelves','Read by the window at the bookshop.']]],
 ['15:00','Café Möwe',[
  ['sip','cafe','The first sip','Order at the window table and take a sip.'],
  ['pairs','cafe','A good memory','Clear a board of picture pairs.'],
  ['tuneQuiz','cafe','By ear','Identify a piano piece in Table games.']]],
 ['20:00','Off watch',[
  ['record','berth','One more record','Play a record on the cabin gramophone.'],
  ['letter','berth','A letter for Bremen','Read the unfinished letter in the cabin.'],
  ['launch','aftScope','The last launch','Follow the launch with the aft binoculars.']]]
]
export function daybook(api){
 const {state,show,add,btn,save,adjust,log,clock,calendar,walk,close}=api
 const voyage=[harbour[0],['11:30','On deck',[
  ['wheel','wheelhouse','Under glass','Check the bridge clock.'],['flags','locker','The flag locker','Sort the signal flags.'],['engines','engine','Machinery log','Listen at the skylight.']]],
  ['15:00','Off duty',[
  ['gallery','gallery','Wake study','Sketch at the stern.'],['round','quarter','Finish the round','Sign the quartermaster’s book.'],['photo','stern','The horizon','Keep a new photograph.']]],harbour[3]]
 const shore=[[harbour[0][0],'In town',[['breakfast','hotel','Morning table','Order at the hotel.'],['market','souvenir','A keepsake','Visit the souvenir counter.'],['pastry','bakery','Something sweet','Visit the pastry shop.']]],harbour[1],harbour[2],['20:00','Before bed',[['benchRest','bench','Fresh air','Rest on a bench for twenty minutes.'],['print','books','Browse prints','Open the print display.'],['rail','station','At the station','Watch a train depart.']]]]
 const slots=()=>service(state()).voyage?voyage:service(state()).hull?harbour:shore
 function page(){
  const s=state()
  if(s.plan?.day!==s.day)s.plan=s.plans?.[s.day]??{day:s.day,done:{},choice:slots().map((_,i)=>((s.day+i*2)%3+3)%3),claimed:false}
  if(s.done?.includes('cg:desk')&&!s.plan.done.letter&&slots()[3][2][s.plan.choice[3]][0]==='letter')s.plan.choice[3]=2
  return s.plan
 }
 const choice=(i,r=page())=>slots()[i][2][r.choice[i]]
 const count=()=>slots().filter((_,i)=>page().done[choice(i)[0]]).length
 function progress(id){
  const r=page()
  if(r.done[id])return
  r.done[id]=clock()
  for(let i=0;i<slots().length;i++)if(choice(i)[0]===id)log('Day plan · '+choice(i)[2])
  save()
 }
 function open(){
  const s=state(),r=page()
  show('Day plan','book','',true)
  const sheet=add('<div class="diarySheet"><div class="diaryTitle"></div><small>Follow the suggested hours or go in any order. A fresh page starts at midnight.</small></div>')
  sheet.querySelector('.diaryTitle').textContent=calendar(s)+'  ·  '+clock()+'   /   '+count()+' of 4'
  for(const [i,[when,part,choices]] of slots().entries()){
   const [id,where,title,hint]=choice(i),done=r.done[id]
   const row=document.createElement('article')
   row.className=done?'complete':''
   row.innerHTML='<time>'+when+'</time><div><strong>'+title+'</strong><small>'+hint+'</small></div><div class="diaryActions"></div>'
   sheet.append(row)
   const actions=row.lastElementChild
   if(done)actions.textContent=done
   else{
    btn('Go',()=>walk(where,id),'',false,actions).setAttribute('aria-label','Go · '+title)
    btn('Change',()=>{r.choice[i]=(r.choice[i]+1)%choices.length;save();open()},'',false,actions).setAttribute('aria-label','Change · '+part)
   }
  }
  const stamps=add('<div class="stampLine"></div>')
  stamps.textContent='Completed days · '+(s.planStamps||0)+'   '+['⚓','♬','✎','✦'].map((a,i)=>i<count()?a:'◇').join('  ')
  btn(r.claimed?'Reward collected':'Collect the day’s allowance',()=>{
   if(count()<4||r.claimed||r.day!==state().day)return
   r.claimed=true;s.planStamps=(s.planStamps||0)+1;log('Completed the day plan · +1.00 M');adjust(6,8,100,0);open()
  },'+1.00 M',r.claimed||count()<4).classList.add('hot')
  if(api.daily)btn(api.heading(s),api.daily,'Tagesmeldungen')
  btn('Close day plan',close)
 }
 return {progress,open,count,items:()=>slots().map(([when],i)=>{const [id,,title]=choice(i);return {when,title,done:page().done[id]}}),next:()=>{const i=slots().findIndex((_,i)=>!page().done[choice(i)[0]]);return i<0?'✓ 4 / 4':choice(i)[2]}}
}
