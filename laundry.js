import {paper} from './art.js'
// An unmarked personal effect; not a quest, waypoint, or outfit.
export const laundryItem='Konstantin’s striped briefs'
export const laundryKey='personal-laundry'
export const laundrySpot={x:-26.24,z:14.66,approachX:-26.2,approachZ:13.9}
export function laundryArt(){
 const {c,b,l,p}=paper(32,24)
 // A flat article of clothing in a small, softly shaded pixel silhouette.
 for(let y=4;y<=20;y++){
  const margin=y<8?1:Math.round((y-7)*.77)+1
  const left=2+margin,right=29-margin
  if(right<left)continue
  b('#829fb0',left-1,y,right-left+3)
  for(let x=left;x<=right;x++){
   const stripe=Math.floor((y-5)/3)%2===0
   b(y>17?(stripe?'#abc4d3':'#dfdfd6'):(stripe?'#b8d8e6':'#f5f3e9'),x,y)
  }
  if(y>=9)b('#dfe8e8',left,y,1)
 }
 b('#89a8bb',3,3,26,1);b('#f1f5ef',3,4,26,2);b('#c9e0e8',3,6,26)
 p('#91b1c1',3,8,5,11,8,15,12,20);p('#91b1c1',28,8,26,11,23,15,19,20)
 b('#c5dbe2',12,20,8);b('#a2bbc6',13,21,6)
 // Tiny folded fabric label on the waistband.
 b('#f7f4e3',14,4,4,2);b('#8c9ba3',15,5,2)
 return c
}
