import {eventArt,width,height} from './cg-art.js'
const scenes = [
 {
  id:'handkerchief',
  title:'The Handkerchief',
  where:'On the quay',
  clue:'Find the First Wireless Officer. Choose React, then Pretend sad.',
  alt:'Konstantin blushes and peers past the edge of a handkerchief, a tear on his cheek.',
  beats:[
   ['Konstantin senkt den Blick. Eine Träne bleibt an seiner Wimper hängen.', 'Konstantin lowers his eyes. A tear catches on his lashes.'],
   ['Er hebt das Taschentuch an die Wange. Bis zu den Ohren ist er rot.', 'He lifts the handkerchief to his cheek. He is red to the ears.'],
   ['Die Zeitung raschelt. Er blinzelt über den Rand des Tuchs.', 'The newspaper rustles. He steals a look over the edge of the cloth.']
  ]
 },
 {
  id:'milk',
  title:'Extra Milk',
  where:'Café Möwe',
  clue:'Share coffee with the First Wireless Officer. Order coffee with extra milk, then take the first sip.',
  alt:'A flushed Konstantin holds his coffee with both hands at the window table.',
  beats:[
   ['Der Erste Funkoffizier schiebt das Milchkännchen zu ihm hinüber.', 'The First Wireless Officer slides the little milk jug his way.'],
   ['„Sie wissen das noch.“', '“You remembered.”'],
   ['Konstantin umfasst die Tasse mit beiden Händen. Seine Wangen färben sich rosa.', 'Konstantin wraps both hands around the cup. A flush spreads across his cheeks.']
  ]
 },
 {
  id:'desk',
  title:'By Lamplight',
  where:'Konstantin’s cabin',
  clue:'Sit at the writing desk in the cabin and read the unfinished letter.',
  alt:'Konstantin raises a cuff to his damp eyes at the writing desk by the porthole.',
  beats:[
   ['Der Brief beginnt mit einem Gruß nach Bremen. Darunter steht noch nichts.', 'The letter opens with a greeting to Bremen. The space beneath is still blank.'],
   ['Er schiebt das Papier ein Stück zur Seite. Eine Träne fällt auf den Tisch.', 'He slides the paper aside. A tear falls onto the desk.'],
   ['Er tupft sich die Wange mit der Manschette ab. Dann richtet er den Brief wieder gerade.', 'He dabs his cheek with his cuff, then straightens the letter again.']
  ]
 },
 {"id": "rainShelter", "title": "Rain at the awning", "where": "Harbour · rain", "clue": "A shower on the promenade.", "alt": "Beneath the awning, he waits for the rain.", "beats": [["Konstantin bleibt unter dem Vordach stehen.", "Konstantin stops beneath the awning."], ["Ein Tropfen fällt von der Mütze.", "A drop falls from his cap."], ["Er wartet.", "He waits."]]},
 {"id": "fogRail", "title": "Beyond the fog", "where": "Upper deck · sea fog", "clue": "A misty watch on the upper deck.", "alt": "Konstantin leans against the rail, then looks back.", "beats": [["Konstantin legt die Hände auf die Reling.", "Konstantin rests his hands on the rail."], ["Der Hafen verschwindet im Nebel.", "The harbour disappears into the fog."], ["Er blickt zurück.", "He looks back."]]},
 {"id": "sketchPause", "title": "A page in the wind", "where": "Harbour · daytime", "clue": "A quiet bench on an ordinary afternoon.", "alt": "Konstantin sits, opens the sketchbook and draws the harbour.", "beats": [["Er setzt sich und schlägt das Skizzenbuch auf.", "He sits and opens his sketchbook."], ["Der Bleistift folgt der Linie der Brücke.", "His pencil follows the line of the bridge."], ["Er betrachtet die Skizze.", "He studies the sketch."]]},
 {"id": "quietWindow", "title": "A quiet window", "where": "Café Möwe", "clue": "Spend time alone or with company at the café.", "alt": "Konstantin sits by a sunlit window with a steaming cup.", "beats": [["Er sitzt am Fenster.", "He sits by the window."], ["Die Tasse ist noch warm.", "The cup is still warm."], ["Er stellt sie wieder ab.", "He sets it down again."]]},
 {"id": "nightRail", "title": "The last lights", "where": "Harbour · evening", "clue": "Stay out after the evening lamps are lit.", "alt": "From behind, Konstantin rests both elbows on the rail, then looks aside.", "beats": [["Die letzten Lichter spiegeln sich im Wasser.", "The last lights reflect in the water."], ["Konstantin lehnt sich an die Reling.", "Konstantin leans against the rail."], ["Er dreht den Blick zur Seite.", "He looks to the side."]]},
 {"id": "windCap", "title": "A sudden gust", "where": "Harbour · wind", "clue": "A fresh breeze along the quay.", "alt": "Konstantin holds his cap against a gust.", "beats": [["Eine Böe erfasst seine Mütze.", "A gust catches his cap."], ["Er hält den Schirm fest.", "He holds the peak."], ["Dann lässt er die Hand sinken.", "Then he lowers his hand."]]},
 {"id":"winterCup","title":"A little warmth","where":"Harbour · snowfall","clue":"Go out on a snowy day.","alt":"Konstantin stands beneath falling snow and cups his hands to warm them, then looks ahead.","beats":[["Es schneit. Er zieht die Schultern ein.","It is snowing. He draws his shoulders in."],["Er wärmt sich die Hände.","He warms his hands."],["Konstantin blickt auf die weißen Dächer.","Konstantin looks at the white roofs."]]}
]

export function specialEvents({history,show,btn,add,has,record,journal,close,outfit}) {
 const unlocked = scene => has('cg:'+scene.id)
 const modal = () => document.getElementById('modal')
 function paint(canvas,scene,beat,clothes,t=1){
  if(canvas.width!==width){canvas.width=width;canvas.height=height}
  const ctx=canvas.getContext('2d')
  ctx.imageSmoothingEnabled=false
  ctx.drawImage(eventArt(scene.id,beat,clothes,t),0,0)
 }
 function play(id,leave=close,replay=false) {
  const scene = scenes.find(s=>s.id===id)
  if(!scene || (replay&&!unlocked(scene)))return
  if(!replay&&unlocked(scene))return leave()
  if(!replay)record('cg:'+id,'Unlocked an illustration · '+scene.title+'.')
  let beat = 0
  const clothes=outfit()
  show(scene.title,'star','<figure class="cgScene"><canvas role="img"></canvas><figcaption></figcaption></figure><div class="cgLines parallel" aria-live="polite"><span lang="de"></span><span lang="en"></span></div>',true)
  modal().classList.add('cgDialog')
  const canvas = modal().querySelector('.cgScene canvas')
  canvas.setAttribute('aria-label',scene.alt)
  modal().querySelector('.cgScene figcaption').textContent = scene.where
  const text = modal().querySelector('.cgLines')
  const row=add('<div class="cgControls"></div>')
  const next=btn('Continue',()=>{
   if(beat===scene.beats.length-1){leave();return}
   beat++
   renderBeat()
  },'',false,row)
  next.classList.add('hot')
  const previous=btn('Previous',()=>{
   beat--
   renderBeat()
  },'',false,row)
  const exit=btn(replay?'Back to gallery':'Skip scene',leave,'',false,row)
  let timer
  btn('Replay motion',perform,'',false,row)
  function perform(){
   clearTimeout(timer)
   let frame=matchMedia('(prefers-reduced-motion: reduce)').matches?24:0
   function step(){
    if(!canvas.isConnected||!modal().open)return
    paint(canvas,scene,beat,clothes,frame/24)
    if(++frame<=24)timer=setTimeout(step,80)
   }
   step()
  }
  function renderBeat(){
   perform()
   const [german,english]=scene.beats[beat]
   text.children[0].textContent=german
   text.children[1].textContent=english
   next.textContent=beat===scene.beats.length-1?(replay?'Back to gallery':'Continue story'):'Continue'
   previous.disabled=beat===0
   exit.hidden=beat===scene.beats.length-1
  }
  renderBeat()
 }
 function gallery(){
  show('CG Gallery','star','<div class="galleryIntro"><p>Illustrations from Konstantin’s walk.</p><b>'+scenes.filter(unlocked).length+' / '+scenes.length+'</b></div><div class="cgGrid"></div>',true)
  modal().classList.add('cgAlbum')
  const grid = modal().querySelector('.cgGrid')
  for(const scene of scenes){
   const cell = document.createElement('article')
   const found = unlocked(scene)
   if(found) {
    const tile = btn('<canvas aria-hidden="true"></canvas><b></b>',()=>play(scene.id,gallery,true),'',false,cell)
    paint(tile.querySelector('canvas'),scene,scene.id==='handkerchief'?1:2,outfit())
    tile.querySelector('b').textContent=scene.title
   } else {
    cell.classList.add('cgLocked')
    cell.innerHTML='<div class="cgSilhouette" aria-hidden="true">◇</div><b></b><small></small>'
    cell.querySelector('b').textContent=scene.where
    cell.querySelector('small').textContent=scene.clue
   }
   grid.append(cell)
  }
  btn('Service & memories',history);btn('Back to journal',journal)
 }
 return {play,gallery,count:()=>scenes.filter(unlocked).length,total:scenes.length}
}
