import {service,chapters} from './service.js'
import {linesDE} from './speech.js'
// Playable reconstructions. The original record supplies the occasions;
// the bilingual dialogue and the within-month timing are written for the game.
export const episodes={
 '1915-09-01':{
  place:'Café Möwe',at:'cafe',lead:'Three men have finished a round of Skat. The dealer slides ten cards across the table to Konstantin. A piece of cream cake waits on the saucer beside him.',
  start:['Ihr Blatt, Falkensee. Diesmal spielen Sie die Runde zu Ende.','Your hand, Falkensee. This time you’ll play the whole round.'],
  paths:[
   [['Noch Trumpf?','Still trump?'],['Der Bube? Immer. Jedenfalls bei diesem Spiel.','The jack? Always. In this game, at least.']],
   [['Ich versuch’s allein.','I’ll try it on my own.'],['Gut. Dann legen Sie die Karte hin, ehe Sie es sich anders überlegen.','Good. Play the card before you change your mind.']]],
  turn:'He loses. No one takes the cards out of his hands this time. He finishes his piece of cake and listens. Back aboard Lützow, two neatly folded sheets change hands.',
  end:['Für die Anfänger. Die zweite Stunde halten Sie morgen.','For the beginners. You’re giving the second lesson tomorrow.'],
  last:['Beide Übungen?','Both exercises?'],log:'Finished a first hand of Skat. Took two exercises back to the cabin.'},
 '1916-09-01':{
  place:'SMS König · Wardroom',at:'mess',lead:'In the wardroom, a familiar voice asks the steward for another jug. Konstantin stops beside an empty chair.',
  start:['Für den Herrn dort bitte noch Milch. Das kleine Kännchen reicht nicht.','More milk for that gentleman, please. The little jug won’t be enough.'],
  paths:[
   [['Sie wissen das noch?','You still remember?'],['Sie haben auf der Lützow jedes Mal die ganze Kanne gebraucht.','On Lützow you needed the whole jug every time.']],
   [['Genug. Danke.','Enough. Thank you.'],['Wirklich? Sie haben noch gar nicht umgerührt.','Really? You haven’t even stirred it yet.']]],
  turn:'He stirs his coffee. The spoon touches the rim twice. For the first time since his transfer, he leaves his papers unopened through breakfast.',
  end:['Der Platz neben mir ist noch frei.','The seat next to me is free.'],
  last:['Er setzt sich.','He sits down.',true],log:'Met again in the wardroom. He remembered the milk.'},
 '1917-05-01':{
  place:'SMS König · Cabin',at:'desk',lead:'Two soft knocks. The officer has had a difficult day. He stays at the threshold with his cap in his hand.',
  start:['Mir ist heute ein Fehler unterlaufen. Kann ich einen Augenblick hierbleiben?','I made a mistake today. May I stay here for a moment?'],
  paths:[
   [['Setzen Sie sich. Platte wenden?','Sit down. Turn the record over?'],['Bitte. Den Anfang habe ich verpasst.','Please do. I missed the beginning.']],
   [['Ich höre zu.','I’m listening.'],['Erst einmal möchte ich nur hier sitzen.','For now, I’d just like to sit here.']]],
  turn:'The clock makes a soft click. Later, Konstantin can tell who is coming by the footfall in the passage. Some evenings, there is nothing in particular to discuss.',
  end:['Heute habe ich gar keinen Grund zu kommen.','Today I have no particular reason to come.'],
  last:['Macht nichts.','That’s all right.'],log:'Another visit. No particular reason this time.'}
}
function quote(pair){
 const str=pair[2]?pair[1]:'“'+pair[1]+'”';linesDE[str]=pair[2]?pair[0]:'„'+pair[0]+'“';return str
}
export function storyScenes(api){
 const {state,show,btn,add,save,record,relation,get,faces,close}=api
 function play(id,back=close,live=false){
  const e=episodes[id],s=state(),title=chapters.find(c=>c[0]===id)[1]
  const p={...get('officer'),room:e.place.toUpperCase()+' · '+id.slice(0,7)}
  const line=(pair,hero=false,expression='Calm')=>faces.line(p,quote(pair),hero,expression,true,true)
  const next=fn=>btn('Continue',fn).classList.add('hot')
  const finish=()=>{
   if(live&&!s.experienced?.['story'+id]){
    ;(s.experienced??={})['story'+id]=true
    if(!s.visits.includes('officer'))s.visits.push('officer')
    if(!s.done.includes('story'+id))relation('officer','story'+id,5,e.log)
    record('story'+id,e.log);save()
   }
   back()
  }
  show(title,'book','<div class="serviceTitle"><small>'+e.place+' · '+id.slice(0,7)+'</small><p>'+e.lead+'</p></div>')
  btn('Begin',()=>{
   line(e.start)
   for(const [question,response] of e.paths)btn(quote(question),()=>{
    line(question,true,'Shy')
    next(()=>{
     line(response,false,'Happy')
     next(()=>{
      show(title,'book','<p>'+e.turn+'</p>')
      next(()=>{line(e.end);next(()=>{line(e.last,true,'Shy');btn('Finish the scene',finish).classList.add('hot')})})
     })
    })
   })
  }).classList.add('hot')
  btn('Perhaps later',back)
 }
 function offer(at,back=close){
  const s=state(),q=service(s)
  for(const [id,e] of Object.entries(episodes)){
   if(at!==e.at||id.slice(0,7)!==q.d.slice(0,7)||!q.officer||s.experienced?.['story'+id]||s.done.includes('story'+id))continue
   if(at==='desk'&&s.time<1080){add('<small>A visitor may call at your desk after 18:00.</small>');continue}
   btn(chapters.find(c=>c[0]===id)[1],()=>play(id,back,true),'Story').classList.add('hot')
  }
 }
 return {play,offer}
}
