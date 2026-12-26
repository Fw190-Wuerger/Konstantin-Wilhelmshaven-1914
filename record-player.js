export const recordings = [
 {file:'beethoven-elise.mp3', title:'Für Elise', detail:'Ludwig van Beethoven · WoO 59', credit:'V Gao · CC0', source:'https://commons.wikimedia.org/wiki/File:FurElise.ogg'},
 {file:'chopin-op32-2.mp3', title:'Nocturne in A-flat major', detail:'Frédéric Chopin · Op. 32 No. 2', credit:'Patrizia Prati · CC BY-SA 4.0', source:'https://commons.wikimedia.org/wiki/File:Fryderyk_Chopin_-_Nocturne_op._32_n.2_As-dur_-_Patrizia_Prati.ogg'},
 {file:'chopin-op15-3.mp3', title:'Nocturne No. 6 in G minor', detail:'Frédéric Chopin · Op. 15 No. 3', credit:'Olga Gurevich · Musopen', source:'https://commons.wikimedia.org/wiki/File:Chopin_Nocturne_in_G_minor,_Op_15_no_3_Olga_Gurevich.ogg'},
 {file:'gymnopedie-alciatore.mp3',title:'Gymnopédie No. 1',detail:'Erik Satie · Robin Alciatore / Musopen',credit:'Robin Alciatore · Musopen · Public domain',source:'https://commons.wikimedia.org/wiki/File:Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg'},
 {file:'op9-2-levy.mp3',title:'Nocturne in E-flat major',detail:'Frédéric Chopin · Op. 9 No. 2 · Frank Levy',credit:'Frank Levy · Musopen · Public domain',source:'https://commons.wikimedia.org/wiki/File:Nocturne_in_E_flat_major,_Op._9_no._2.mp3'}
]
export const hotelRecordings=recordings.slice()

export function recordPlayer({read, write, display, playlist=recordings,volume=.27}) {
 const audio = new Audio()
 audio.preload = 'none'
 audio.volume = volume
 let active = false, index = -1, ready = false, attempt = 0, blocked = false
 function report() {
  display({track:playlist[index], playing:active && ready && !audio.paused, enabled:read(), blocked})
 }
 function choose(pick) {
  if(playlist.includes(pick))index=playlist.indexOf(pick)
  else
  if(index < 0) index = Math.floor(Math.random() * playlist.length)
  else index = (index + 1 + Math.floor(Math.random() * (playlist.length - 1))) % playlist.length
  audio.src = './music/' + playlist[index].file
  ready = false
 }
 async function play() {
  if(!active || !read()) return
  if(index < 0) choose()
  const token = ++attempt
  blocked = false
  try {
   await audio.play()
   if(token !== attempt) return
   ready = true
  } catch(error) {
   if(token !== attempt) return
   blocked = true
  }
  report()
 }
 function stop() {
  attempt++
  audio.pause()
  ready = false
  blocked = false
  report()
 }
 function next() { choose(); report(); if(read()) play() }
 audio.addEventListener('ended', () => { if(active && read()) next() })
 audio.addEventListener('playing', report)
 audio.addEventListener('pause', report)
 return {
  enter() { active = true; next() },
  leave() {
   active = false
   stop()
   audio.removeAttribute('src')
   audio.load()
  },
  next,
  get track(){return playlist[index]},
  get audible(){return ready&&active&&!audio.paused},
  select(track) { write(true); choose(track); play() },
  toggle() {
   if(blocked) { play(); return }
   write(!read())
   if(read()) play()
   else stop()
  },
  duck(underPiano) { audio.volume = underPiano ? 0.04 : volume }
 }
}
