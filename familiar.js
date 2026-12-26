import {low} from './spirits.js'
import {available,subdued} from './service.js'

// Private, save-local progress; the badge book never displays a hint or this counter.
export const familiarMarker='conversationMargin'
export const familiarScenes={
 captain:{
  opening:'“I recognise your step now, Falkensee.”',
  reply:'“Is — that so?”',
  ending:'“Quite. There is no need to hurry.”'
 },
 hagedorn:{
  opening:'“By now I can tell from your face whether I ought to look at the watch book again, Falkensee.”',
  reply:'“Is — that so?”',
  ending:'“Most of the time, at least.”'
 },
 officer:{
  opening:'“I recognise your step even with my face in the newspaper now.”',
  reply:'“Is — that so, then?”',
  ending:'“Most of the others walk a little faster.”'
 }
}
export function familiarOpportunity(s,id){
 const scene=familiarScenes[id],r=s.life?.relations?.[id]
 if(!scene||s.done.includes(familiarMarker)||!available(s,id)||low(s)||subdued(s)||!s.visits.includes(id)||!r||r.familiar<35||r.trust<20||r.visits<5)return {scene:null,changed:false}
 const records=s.conversationMargins??={}
 const now=s.day*1440+Math.floor(s.time)
 let entry=records[id]
 if(!entry){records[id]={last:now,n:1};return {scene:null,changed:true}}
 // Repeated clicks in an open conversation aren't separate encounters.
 if(now<entry.last){entry.last=now;return {scene:null,changed:true}}
 if(now-entry.last>=12){entry.last=now;entry.n=Math.min(3,entry.n+1);return {scene:entry.n>=3?scene:null,changed:true}}
 return {scene:entry.n>=3?scene:null,changed:false}
}
export function finishFamiliar(s){
 if(s.done.includes(familiarMarker))return false
 s.done.push(familiarMarker)
 return true
}
