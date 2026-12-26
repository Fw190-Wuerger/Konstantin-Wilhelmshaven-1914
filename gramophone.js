import {recordings} from './record-player.js'

// The record case is local to this browser. Only explicit direct links reach a host.
function openCase(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('wilhelmshaven-record-case',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('records',{keyPath:'key'})
  request.onerror=request.onblocked=()=>reject(Error('Record case unavailable'))
  request.onsuccess=()=>resolve(request.result)
 })
}
export function gramophone({show,add,btn,close,progress}){
 const audio=new Audio(),catalogue=new Map()
 audio.preload='none'
 audio.volume=.35
 let active=null,blob='',box=null,error='',storageIssue=false,db=null,seq=0,leaving=false
 const stock=recordings.map(r=>({key:r.file,title:r.title,subtitle:r.detail,url:'./music/'+r.file}))
 for(const r of stock)catalogue.set(r.key,r)
 const get=s=>box?.isConnected?box.querySelector(s):null
 function warn(msg){error=msg;refresh()}
 function saveRecord(r,remove=false){
  if(!db){storageIssue=true;return}
  try{
   const tx=db.transaction('records','readwrite'),store=tx.objectStore('records')
   tx.onabort=()=>{storageIssue=true;refresh()}
   if(remove)store.delete(r.key)
   else store.put(r)
  }catch{storageIssue=true;refresh()}
 }
 openCase().then(database=>{
  db=database
  const list=db.transaction('records').objectStore('records').getAll()
  list.onsuccess=()=>{
   for(const r of list.result){
    if(r.id||r.key.startsWith('rbx:')){
     // Keep imported audio and its original title; convert only the optional identifier.
     const {id,...record}=r
     record.key='personal:legacy:'+r.key
     record.subtitle=record.file?'Private record':'Linked recording'
     catalogue.set(record.key,record)
     try{
      const tx=db.transaction('records','readwrite'),store=tx.objectStore('records')
      store.put(record);store.delete(r.key)
      tx.onabort=()=>{storageIssue=true;refresh()}
     }catch{storageIssue=true}
    }else if(!catalogue.has(r.key))catalogue.set(r.key,r)
   }
   options()
  }
  list.onerror=()=>{storageIssue=true;refresh()}
 }).catch(()=>{storageIssue=true;refresh()})
 function options(){
  const sel=get('select')
  if(!sel)return
  const selected=sel.value
  sel.replaceChildren()
  for(const r of catalogue.values())sel.add(new Option(r.title,r.key))
  sel.value=catalogue.has(selected)?selected:active?.key||stock[0].key
  refresh()
 }
 function detach(){
  seq++;audio.pause();audio.removeAttribute('src');audio.load()
  if(blob)URL.revokeObjectURL(blob)
  blob='';active=null
 }
 function refresh(){
  if(!get('select'))return
  const selected=catalogue.get(get('select').value)
  get('[data-now]').textContent=active?(audio.paused?'Paused · ':'Playing · ')+active.title:'Choose a record'
  get('[data-sub]').textContent=active?.subtitle||'Cabin collection'
  get('[data-play]').textContent=selected!==active||audio.paused?'Play':'Pause'
  get('[data-remove]').hidden=!selected?.personal
  get('[data-status]').textContent=error
  get('[data-info]').textContent=storageIssue?'Browser storage unavailable. New records may last only until reload.':'Imported records stay in this browser. Only add music you have permission to play.'
  const elapsed=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
  const duration=Number.isFinite(audio.duration)?audio.duration:0
  get('[data-time]').textContent=elapsed(audio.currentTime||0)+' / '+elapsed(duration)
  const slider=get('[data-seek]')
  slider.disabled=!duration
  slider.max=duration||1
  slider.value=audio.currentTime||0
 }
 async function play(r){
  if(!r||leaving)return
  error=''
  if(active!==r||audio.error){
   detach()
   active=r
   audio.src=r.file?(blob=URL.createObjectURL(r.file)):r.url
  }
  if(get('select'))get('select').value=r.key
  const n=++seq
  refresh()
  try{await audio.play();if(seq===n)progress('record')}catch(e){
   if(seq===n)warn(e.name==='NotAllowedError'?'Press Play to start the record.':'Could not play this source. Try an MP3 file or a playable HTTPS audio link.')
  }
  refresh()
 }
 for(const event of ['timeupdate','playing','pause','loadedmetadata','ended'])audio.addEventListener(event,refresh)
 audio.addEventListener('error',()=>{if(audio.error&&active)warn('Playback failed. Check the file format or use a direct HTTPS audio link.')})
 function open(){
  leaving=false
  show('Gramophone','piano','',true)
  box=add(`<div class="recordCase">
   <div class="recordLabel"><i aria-hidden="true"></i><div><strong data-now></strong><small data-sub></small></div></div>
   <div class="recordLine"><input data-seek type="range" aria-label="Playback position" step="0.1"><output data-time></output></div>
   <div class="recordLine"><select aria-label="Record"></select><button data-play>Play</button><button data-remove>Remove</button></div>
   <div class="recordLine"><label for="volume">Volume</label><input id="volume" type="range" min="0" max="1" step="0.01"><label><input type="checkbox" data-repeat> Repeat</label></div>
   <h3>Import a record</h3>
   <div class="recordLine"><label class="importLabel">Choose audio file<input aria-label="Choose audio file" type="file" accept="audio/*,.m4a,.mp3,.wav,.ogg,.opus,.flac,.aac"></label><span data-file>No file chosen</span></div>
   <div class="recordLine"><input type="url" placeholder="Or paste a direct HTTPS audio link" aria-label="Audio link" autocomplete="off"><button data-import>Import &amp; play</button></div>
   <p role="status" data-status></p><small data-info></small>
  </div>`)
  const sel=get('select'),link=get('input[type=url]'),file=get('[type=file]')
  options()
  if(active)sel.value=active.key
  sel.onchange=refresh
  get('#volume').value=audio.volume
  get('#volume').oninput=e=>{audio.volume=Number(e.target.value)}
  get('[data-repeat]').checked=audio.loop
  get('[data-repeat]').onchange=e=>{audio.loop=e.target.checked}
  get('[data-seek]').oninput=e=>{audio.currentTime=Number(e.target.value)}
  get('[data-play]').onclick=()=>{
   const r=catalogue.get(sel.value)
   if(active===r&&!audio.paused){seq++;audio.pause()}else play(r)
  }
  get('[data-remove]').onclick=()=>{
   const r=catalogue.get(sel.value)
   if(!r?.personal)return
   if(active===r)detach()
   catalogue.delete(r.key);saveRecord(r,true);options();warn('Record removed from this browser.')
  }
  file.onchange=()=>{if(file.files[0])link.value='';get('[data-file]').textContent=file.files[0]?.name||'No file chosen'}
  link.oninput=()=>{if(link.value){file.value='';file.onchange()}}
  get('[data-import]').onclick=()=>{
   const track=file.files[0]
   let url='',title=track?.name
   if(!track){
    try{
     const u=new URL(link.value)
     if(u.protocol!=='https:'||u.username||u.password||/(^|\.)roblox\.com$/.test(u.hostname))throw Error()
     url=u.href;title=decodeURIComponent(u.pathname.split('/').pop()||u.hostname)
    }catch{return warn('Choose an audio file or paste a direct HTTPS audio link.')}
   }
   const key='personal:'+Date.now()
   const r={key,title,url,file:track,subtitle:track?'Private record':'Linked recording',personal:true}
   catalogue.set(key,r);saveRecord(r);options();play(r)
   file.value='';link.value='';file.onchange()
  }
  refresh()
  btn('Back to the cabin',close,'Keep listening')
 }
 return {open,get playing(){return !!active&&!audio.paused},get title(){return active?.title||''},
  leave(){leaving=true;seq++;audio.pause();box=null},
  pause(){seq++;audio.pause()}}
}
