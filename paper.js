import {L} from './journal.js'
import {releases} from './releases.js'
export const latestRelease=releases.at(-1)[0]
export function development(show,add){
 show(L('开发日志','Development Changelog'),'book','',true)
 const labels={A:L('新增','Added'),C:L('调整','Changed'),F:L('修复','Fixed'),R:L('移除','Removed'),I:L('优化','Improved')}
 const list=add('<div class="noTranslate editions"></div>')
 list.innerHTML='<p>'+L('按美国东部时间记录各版源码提交日期。仅收录已实现的主要变化，原型日期另注。','Source dates use US Eastern time. Highlights cover implemented changes. The prototype is dated separately.')+'</p>'
 for(const [v,date,...notes] of releases.slice().reverse()){
  const entry=document.createElement('details')
  entry.open=v===latestRelease
  entry.innerHTML='<summary>V'+v+'<time>'+(date||L('2026 年 12 月 · 日期未核实','December 2026 · day unknown'))+'</time></summary>'
  for(const k of Object.keys(labels)){
   const lines=notes.filter(n=>n[0]===k)
   if(!lines.length)continue
   entry.innerHTML+='<section><b>'+labels[k]+'</b><div>'+lines.map(([,zh,en])=>'<p>'+L(zh,en)+'</p>').join('')+'</div></section>'
  }
  list.append(entry)
 }
}
export const planIcon='<svg aria-hidden="true" viewBox="0 0 28 28" width="26" height="26"><path fill="#314550" d="M3 4h20v23H3z"/><path fill="#fcf3d8" d="M6 5h15v19H6z"/><path fill="#984134" d="M6 5h15v5H6z"/><path stroke="#ba955a" stroke-width="2" d="M9 2v5m8-5v5"/><path stroke="#736452" d="M8 13h10M8 16h8M8 19h6"/><path fill="#bb8838" stroke="#65452f" d="m15 22 1-4 9-10 2 2-9 10z"/></svg>'
const etchings={
 ship:'M4 30h39l-5 5H10z M13 29v-4h17v4M17 25v-5h3v5m4 0v-6h3v6M12 28V13m-5 5h10M33 28V14m-5 5h10M12 14l20 13M33 15l-7 6',
 pier:'M3 33h40M6 36v-6h10v6M34 36V9h-6v21m-3-21h12l-6-6zM27 19h7m-7 3h7M2 7l22 4M3 16l21-3M9 30V18l9 11z',
 bridge:'M1 30h43M8 36V10h4v26m21 0V10h4v26M8 14h29M12 22q11 12 21 0M1 29l7-15m29 0 7 15M17 26v4m10-4v4',
 yard:'M2 34h42M5 33V22l8-4v5l8-5v15M29 34V5l14 10H17L29 5M40 16v9l-2 2h3M25 33l7-14 3 15M8 28h2m5 0h2',
 market:'M3 22Q17 6 34 21l8-6v14l-8-6Q17 37 3 22zM13 16q6 6 0 12M9 21h2M18 14l7-6 4 7M20 30l5 4',
 town:'M2 34h41M5 33V19l8-10 8 10v14m0-13 6-6 5 6v13m0-19 5-8 5 8v19M10 20h6m-6 4h6m-5 9v-5h4v5m10-9h3m7-8h4M37 6V2'
}
export function placeArt(root,ship,area){
 const kind=ship?'ship':area.includes('Bridge')?'bridge':area==='Shipyard'?'yard':area==='Fish Market'?'market':/Pier|Hafen/.test(area)?'pier':'town'
 if(root.dataset.etching===kind)return
 root.dataset.etching=kind
 const crown='<path d="M55 1v6m-3-4h6m-11 7q0-5 8-2 8-3 8 2l-3 5H50zM55 8v7m-5 2h10M55 23v13m-6-11h12m-15 4q9 14 18 0m-18 4v-4h4m10 0h4v4"/><circle cx="55" cy="21" r="2"/>'
 root.firstElementChild.innerHTML='<svg viewBox="0 0 '+(ship?67:46)+' 42" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="'+etchings[kind]+'"/><path stroke="#a6c4c6" d="M3 38h11m3 0h15m3 0h7M11 41h15"/>'+(ship?crown:'')+'</svg>'
}
