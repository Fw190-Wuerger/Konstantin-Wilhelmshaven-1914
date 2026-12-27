import {printedDay} from './service.js'
import {L} from './journal.js'

// Small ink drawings on separate scraps, printed into one banner.
const pin=(x,y)=>`<g transform="translate(${x} ${y}) rotate(30)" stroke-width="1">
 <path d="M0 8v10" stroke="#534139" stroke-width="2"/>
 <ellipse cy="7" rx="7" ry="3.5" fill="#862f21"/>
 <path d="M-4-4l-2 10Q0 9 6 6L4-4" fill="#b94926"/>
 <ellipse cy="-4" rx="7" ry="3.7" fill="#e87536"/>
 <path d="M-4-5l3-1" stroke="#ffe3a4" stroke-width="2"/>
</g>`
const clip=`<path d="M33 12V4a7 7 0 0 1 14 0v22a5 5 0 0 1-10 0V8" stroke="#746052" stroke-width="3" fill="none"/><path d="M33 12V4a7 7 0 0 1 14 0v22a5 5 0 0 1-10 0V8" stroke="#f2dfbc" stroke-width="1.5" fill="none"/>`
const stamp=`<rect x="8" y="14" width="64" height="52" rx="2" fill="#fdf1d3" stroke="#dbc095" stroke-width="6" stroke-dasharray="4 2"/><path d="M14 57l19-18m31 18L47 38M8 14l30 31h5l29-31" fill="#f2dfb4"/><circle cx="40" cy="44" r="8" fill="#9f3d32"/><path d="M37 46l3-6 3 6m-5-2h4" stroke="#eab27b" fill="none"/>`
const pencil=`<g transform="translate(38 40) rotate(-40)">
 <path fill="#9a432b" d="M-6-31V33l6 17 6-17v-64Z"/>
 <path fill="#d68437" d="M-6 32v-63h6v61Z"/>
 <path fill="#efc992" d="M-6 32l6-3 6 3-6 18Z"/>
 <path fill="#45352a" d="M-2 44h4l-2 6Z"/>
 <rect x="-6" y="-44" width="12" height="14" rx="2.5" fill="#c66d59"/>
 <path fill="#c6bca0" d="M-6-38H6v10H-6Z"/><path d="M-6-35H6m-12 4H6"/>
 </g>`
const photo=`<path d="M6 5h69v75H6Z" fill="#fff1d4"/><path d="M11 10h59v57H11Z" fill="#abc0bc"/>
 <path d="M13 36h20m-14-3h8m6-12h15m-10 3h21" fill="none" stroke="#f5ebd6" stroke-width="2.6"/>
 <path d="M11 49h59v18H11z" fill="#597375" stroke="none"/>
 <path d="M12 46l13 1v-5h8v-4h7v4h9v-3h5v5h9v-2h4l-7 10H20Z" fill="#45382e"/>
 <path d="M35 39v-8h4v8m5 3V32h4v10M29 43V25m-4 6h9m20 12V23m-4 5h10M18 46l11-21 25-2 10 20" fill="none" stroke-width="1"/>
 <path d="M16 56h11m6 4h9m4-4h14m-4 6h9M22 64h7" fill="none" stroke="#d1dbc8"/>`
const compass=`<circle cx="40" cy="9" r="7" fill="none" stroke="#a57940" stroke-width="4"/>
 <circle cx="40" cy="45" r="33" fill="#d5a962"/><circle cx="40" cy="45" r="29" fill="#efe3c0"/>
 <circle cx="40" cy="45" r="25" stroke-dasharray="1 4" stroke-width="4" fill="none"/>
 <path d="M40 22l4 19 18 4-18 4-4 19-4-19-18-4 18-4Z" fill="#537978"/>
 <path d="M25 58l12-17 18-10-11 17Z" fill="#b45639"/><path d="M25 58l12-17 7 7Z" fill="#f3d59d"/>
 <circle cx="40" cy="45" r="3.2" fill="#ecc66e"/>`
const typewriter=`<rect x="15" y="5" width="50" height="35" fill="#fff4d9"/>
 <path d="M21 13h30m-30 5h38m-38 5h13M5 32h70" stroke-width="2.3"/>
 <rect x="11" y="28" width="58" height="10" rx="2" fill="#483933"/>
 <path fill="#407575" d="M11 35h58l-2 14 9 20v5H4v-5l9-20Z"/>
 <path d="M18 38q22 21 44 0Z" fill="#e3c986"/><path d="M38 38v6m4-6v6M14 50h52"/>
 <path d="M15 55h50m-53 6h56M26 68h28" stroke="#f3dfb0" stroke-width="4" fill="none" stroke-dasharray="4 2"/>
 <path d="M25 69h30" stroke-width="3" stroke="#362f2c"/>`
const camera=`<rect x="11" y="9" width="48" height="57" rx="2" fill="#6d4332"/>
 <path d="M14 14h41v47H14z" fill="#3e3330"/>
 <path d="M19 18l50 11v31l-50 0Z" fill="#a6683f"/>
 <path d="M24 20v38m5-37v37m5-36v36m5-35v35m5-33v33" stroke-width="2.5"/>
 <path d="M44 25h28v37H44Z" fill="#ce995d"/>
 <ellipse cx="61" cy="43" rx="13" ry="15" fill="#48332a"/><ellipse cx="63" cy="43" rx="10" ry="12" fill="#447475"/>
 <path d="M56 42q1-7 7-8" stroke="#b8d9cb" fill="none" stroke-width="2.5"/>
 <path d="M7 66h63m-39 0L16 85m24-19 11 19m-14-19v19" stroke-width="4"/>`
const present=`<path d="M40 24c-23 3-31-15-20-19 10-3 15 7 20 19 26-1 30-19 17-19-7 0-14 11-17 19Z" fill="#ad4635"/>
 <path d="M34 21Q13 16 20 10t14 11m12 0Q56 4 60 10t-14 11" fill="#efc68e"/>
 <rect x="12" y="31" width="56" height="41" fill="#59807b"/><rect x="8" y="24" width="64" height="14" fill="#83a399"/>
 <path d="M34 24h12v48H34Z" fill="#c96346"/><path d="M17 42v24h12" fill="none" stroke="#d6bd80"/>`
const cake=`<path d="M4 64h72l-8 6H12Z" fill="#a0c3bb"/><path d="M12 36h56v27H12Z" fill="#b66b43"/><path d="M12 53h56v5H12Z" fill="#eed193"/>
 <path d="M12 32h56v11q-6 13-12 0-5 8-10-1-6 16-12 1-6 8-12 0-6 10-10-1Z" fill="#fff2ce"/>
 ${[24,40,56].map((x,i)=>`<g transform="translate(${x} ${i?i==1?0:5:5})"><path d="M-3 13h6v${i===1?18:13}h-6Z" fill="#b75341"/><path d="M-2 19l4-3m-4 8 4-3" stroke="#fff0bc"/><path d="M0 11Q-7 9 1 0q7 10-1 11" fill="#e29e37"/></g>`).join('')}`
const forms={
 birthday:['Zum Geburtstag',present,cake,'#f3d8b5'],
 year:['Neujahr',photo+clip,camera,'#cdd8cb'],
 month:['Monatsbeginn',typewriter,pencil,'#e1e1c6'],
 week:['Wochenbeginn',photo+clip,compass,'#d9dfcd'],
 day:['Tagesblatt',stamp+pin(40,11),pencil,'#f1dfbf']
}
export function dayCard(element,isoDate){
 const d=new Date(isoDate+'T00:00Z'),mmdd=isoDate.slice(5)
 const kind=mmdd==='01-21'?'birthday':mmdd==='01-01'?'year':mmdd.endsWith('-01')?'month':d.getUTCDay()===1?'week':'day'
 const [title,left,right,tint]=forms[kind]
 const str=options=>d.toLocaleDateString(L('zh-CN','en-GB'),{...options,timeZone:'UTC'})
 const date=str({year:'numeric',month:'long',day:printedDay(isoDate)?'numeric':undefined}),weekday=printedDay(isoDate)?str({weekday:'long'}):['Winter','Frühling','Sommer','Herbst'][Math.floor((d.getUTCMonth()+1)%12/3)]
 element.innerHTML=`<div class="dayLeaf noTranslate">
 <svg aria-hidden="true" viewBox="0 0 440 118" fill="none" xmlns="http://www.w3.org/2000/svg">
 <path d="M49 21L385 9l8 93-332 7Z" fill="#d1b58b" stroke="#9a785a"/>
 <path d="M44 15L389 17l7 82-354 5Z" fill="#faebc9" stroke="#c7a675"/>
 <path d="M19 22L114 12l117 5 80-2 108 9-7 69-91 6-109-3-85 5-98-9Z" fill="${tint}" stroke="#fff0cd" stroke-width="2"/>
 <path d="M93 41h254M90 89h260" stroke="#977254" opacity=".64" stroke-dasharray="2 2"/>
 <path d="M97 27h39m168 0h39" stroke="#9b765b"/>
 <g stroke-linejoin="round" stroke="#533d30" stroke-width="1.6" fill="#f5d799">
 <g transform="translate(10 20) rotate(-11 40 40)">${left}</g>
 <g transform="translate(350 20) rotate(10 40 40)">${right}</g>
 </g></svg>
 <div><span lang="de">${title}</span><strong>${date}</strong><small>${weekday}</small></div></div>`
}
