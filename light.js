import {subdued,service} from './service.js'
// Filter the artwork as one exposure, leaving captions & controls ungraded.
const tones=[
 ['Natural',0,0,0,0,0,0],['Honey light',.37,0,-9,.16,.05,.04],
 ['Sea glass',.25,0,137,-.09,.02,-.045],['Faded print',.56,.1,-12,-.18,-.09,.04],
 ['Lantern',.57,0,-24,.3,.08,-.08],['Blue hour',.38,.15,171,-.18,.06,-.14],
 ['Silver plate',.08,1,0,0,.12,-.04],['Old cinema',.96,.05,-7,-.2,.16,-.13]
]
export function grade(s){
 const [name,sep,grey,hue,sat,con,light]=tones[s.tone]||tones[0],a=(s.intensity??70)/100
 let f=(!s.tone||!a)?'':'sepia('+sep*a+') grayscale('+grey*a+') hue-rotate('+hue+'deg) saturate('+(1+sat*a)+') contrast('+(1+con*a)+') brightness('+(1+light*a)+')'
 if(s.exposure)f+=' brightness('+(1+s.exposure*.01)+')'
 if(subdued(s)&&s.storyTint!==false)f+=' saturate(.58) brightness(.81) contrast(.96)'
 return f.trim()||'none'
}
export function expose(s){document.documentElement.style.setProperty('--scene',grade(s))}
export function darkroom({s,show,add,btn,close,save,source}){
 show('Scene filters','camera','<div class="darkroom"><canvas class="plateView"></canvas><div class="printGrid"></div><div class="dials"></div></div>')
 const block=document.querySelector('.darkroom'),preview=block.querySelector('canvas')
 preview.width=source.width;preview.height=source.height;preview.getContext('2d').drawImage(source,0,0)
 const grid=block.querySelector('.printGrid'),dials=block.querySelector('.dials')
 function apply(){expose(s);save();[...grid.children].forEach((b,i)=>b.classList.toggle('hot',i===(s.tone||0)))}
 tones.forEach(([name],i)=>btn(name,()=>{s.tone=i;apply()},'',false,grid))
 function dial(label,k,lo,hi,orig){
  const row=document.createElement('label');dials.append(row)
  row.innerHTML=label+'<input type="range" min="'+lo+'" max="'+hi+'" value="'+(s[k]??orig)+'"><output></output>'
  const r=row.querySelector('input'),o=row.querySelector('output');o.textContent=r.value+'%'
  r.oninput=()=>{s[k]=+r.value;o.textContent=r.value+'%';apply()}
 }
 dial('Strength','intensity',0,100,70);dial('Exposure','exposure',-30,30,0)
 const more=add('<div class="grid"></div>')
 const tint=btn('Story tint',()=>{s.storyTint=s.storyTint===false;apply();label()},'',false,more)
 const label=()=>tint.textContent='Story tint · '+(s.storyTint===false?'Off':'On')
 label()
 btn('Reset colours',()=>{s.tone=0;s.intensity=70;s.exposure=0;apply();darkroom({s,show,add,btn,close,save,source})},'',false,more)
 if(subdued(s))add('<small>'+(service(s).effect?.[2]||'Story effects')+' · Turn off the story tint to keep just your own colours. Facial expressions have a separate switch in Settings.</small>')
 btn('Done',close).classList.add('hot');apply()
}
