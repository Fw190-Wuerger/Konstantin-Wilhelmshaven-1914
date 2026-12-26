import {setLanguage,language} from './zh.js'

const presets={
 'Graphite':['#22282d','#aaa994'],
 'Midnight navy':['#21313e','#9aaab6'],
 'Warm walnut':['#36302c','#baaa8d'],
 'Bottle green':['#293a35','#a9b5a1']
}
const defaults={base:presets.Graphite[0],accent:presets.Graphite[1],detail:null,icons:'muted',text:100}
let prefs={...defaults}
try{Object.assign(prefs,JSON.parse(localStorage.getItem('shoreAppearance')||'{}'))}catch{}
const valid=(c,d)=>/^#[0-9a-f]{6}$/i.test(c)?c:d
function apply(){
 const root=document.documentElement
 root.style.setProperty('--ui-base',valid(prefs.base,defaults.base))
 root.style.setProperty('--ui-accent',valid(prefs.accent,defaults.accent))
 // Unset means each original shade of pale blue stays exactly as it was.
 const detail=valid(prefs.detail,null)
 if(detail)root.style.setProperty('--ui-detail',detail);else root.style.removeProperty('--ui-detail')
 root.style.setProperty('--ui-text-scale',Math.min(120,Math.max(90,+prefs.text||100))/100)
 root.dataset.icons=['muted','ink','original'].includes(prefs.icons)?prefs.icons:'muted'
 try{localStorage.setItem('shoreAppearance',JSON.stringify(prefs))}catch{}
}
apply()
export function appearance({show,btn,add,back,close}){
 show('Interface & language','gear','<div class="appearanceSample"><span>Konstantin</span><small>Wilhelmshaven · 14:30</small><div class="appearanceSwatches"></div></div>')
 const row=add('<div class="prefRow"><label for="gameLang">Game language</label><select id="gameLang"><option value="en">English</option><option value="zh-CN">简体中文</option></select></div>')
 const lang=row.querySelector('select');lang.value=language();lang.onchange=()=>setLanguage(lang.value)
 add('<small>German dialogue stays German. The translation underneath follows the selected language where available.</small>')
 add('<h3>Interface colours</h3>')
 const group=add('<div class="grid prefPresets"></div>')
 const colours=add('<div class="prefColours"></div>')
 const setColour=(key,label,fallback=defaults[key])=>{
  const el=document.createElement('label');el.className='prefRow';el.textContent=label
  const input=document.createElement('input');input.type='color';input.value=valid(prefs[key],fallback);input.setAttribute('aria-label',label)
  input.oninput=()=>{prefs[key]=input.value;apply()};el.append(input);colours.append(el);return input
 }
 const bg=setColour('base','Panel colour'),accent=setColour('accent','Border / accent colour')
 const detail=setColour('detail','Detail text colour','#b6d4e2')
 btn('Restore detail text colour',()=>{prefs.detail=null;detail.value='#b6d4e2';apply()},'',false,colours)
 for(const [name,[base,a]] of Object.entries(presets))btn(name,()=>{prefs.base=bg.value=base;prefs.accent=accent.value=a;apply()},'',false,group)
 const icons=add('<div class="prefRow"><label for="iconStyle">Icon style</label><select id="iconStyle"><option value="muted">Muted</option><option value="ink">Dark ink</option><option value="original">Original colours</option></select></div>').querySelector('select')
 icons.value=prefs.icons;icons.onchange=()=>{prefs.icons=icons.value;apply()}
 const sizes=add('<div class="prefRow"><label for="textSize">Text size</label><input id="textSize" type="range" min="90" max="120" step="5"><output></output></div>')
 const slider=sizes.querySelector('input'),output=sizes.querySelector('output');slider.value=prefs.text;output.textContent=slider.value+'%'
 slider.oninput=()=>{prefs.text=+slider.value;output.textContent=slider.value+'%';apply()}
 btn('Reset interface',()=>{prefs={...defaults};apply();appearance({show,btn,add,back,close})})
 btn('Done',back||close)
}
