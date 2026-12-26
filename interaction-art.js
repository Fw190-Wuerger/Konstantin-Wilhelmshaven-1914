import {icon} from './art.js'
import {destination} from './insignia.js'
const locations={sit:'chair',pair:'bench',shore:'ladder',board:'boat',ship:'bow',tea:'cafe',door:'berth'}
export function badge(key,stock=()=>null){
 if(key==='chart')return icon('map')
 return destination(locations[key]||key,stock)||icon('talk')
}
const cache=new Map()
export function markAction(el,key,stock){
 if(!el||(el.dataset.emblem||'')===(key||''))return
 if(!key){el.removeAttribute('data-emblem');el.style.removeProperty('--emblem');return}
 if(!cache.has(key))cache.set(key,'url("'+badge(key,stock).toDataURL()+'")')
 el.dataset.emblem=key;el.style.setProperty('--emblem',cache.get(key))
}
export function symbolFor(s){
 if(/^(Sit together|一起坐下|Invite someone to sit|叫个熟人来坐坐)$/.test(s))return 'pair'
 if(/bench|长椅/.test(s)&&/Sit|坐/.test(s))return 'bench'
 if(/^(Sit |Take a seat|Rest for ten minutes|坐在|坐下|坐一会儿|沙发上歇)/.test(s))return 'sit'
 if(/^(Stand up|起身|站起来)$/.test(s))return 'rise'
 if(/^(Go ashore|Return to the quay|上岸|跳到岸上)$/.test(s))return 'shore'
 if(/^(Go aboard|Board SMS |登舰)/.test(s))return 'board'
 if(/^(Stay aboard|Inspect ship in 3D)$/.test(s))return 'ship'
 if(/^(Passage options|Deck plan|Harbour map)$/.test(s))return 'chart'
 if(/^(Order at the outdoor table|Read over tea|读书与下午茶|喝茶|Drink coffee with milk)$/.test(s))return 'tea'
 if(s==='Ring the bell')return 'bell'
 if(s==='Go inside')return 'tea'
 if(/^(Enter Konstantin’s cabin|Back to the cabin)$/.test(s))return 'door'
}
