import {galleyNotes} from './galley-notes.js'
import {register} from './fleet-records.js'
import {career} from './laufbahn.js'
import {paper} from './art.js'
import {service} from './service.js'
import {linesDE,speak} from './speech.js'
Object.assign(linesDE,{
 '“The launch is ready, sir.”':'„Die Barkasse liegt bereit.“',
 '“Falkensee. The watch book, if you please.”':'„Falkensee. Das Wachbuch, wenn ich bitten darf.“',
 '“Your left side, sir.”':'„Links, Herr Korvettenkapitän.“',
 '“What about my left side?”':'„Was ist mit meiner linken Seite?“',
 '“Your moustache. It’s coming off.”':'„Der Schnurrbart. Er löst sich.“',
 'He presses the tip back into place. “That stays between us.”':'Er drückt die Spitze wieder fest. „Das bleibt unter uns.“',
 '“At last, a man who can tell port from starboard.”':'„Endlich einer, der Backbord und Steuerbord auseinanderhalten kann.“',
 '“Do you draw, Falkensee? Look at the shape of that cloud. Almost an airship.”':'„Zeichnen Sie, Falkensee? Sehen Sie die Wolke dort? Fast ein Luftschiff.“',
 '“All signed, sir.”':'„Alles abgezeichnet, Herr Korvettenkapitän.“',
 '“Thank you. Run along before someone finds you more work.”':'„Danke. Gehen Sie, bevor Ihnen noch jemand Arbeit gibt.“'
})
export function hagedornTalk(p,{state,show,add,btn,close,faces,finish,record,relation,inviteCoffee,companionChoices}){
 const s=state(),q=service(s),line=(t,h=false,m='Calm')=>faces.line(p,t,h,m)
 const back=()=>btn('Back to the First Officer',start)
 function start(){
  if(faces.familiarAside(p,start))return
  line(s.done.includes('wax')?'“At last, a man who can tell port from starboard.”':'“Falkensee. The watch book, if you please.”')
  btn('Return the watch book',()=>{
   line('“All signed, sir.”',true);btn('Continue',()=>{
    line('“Thank you. Run along before someone finds you more work.”',false,'Happy')
    record('bookSigned','Returned the watch book to Hagedorn.');relation(p.id,'log',4,'Returned the watch book.');back();btn('Take a break',()=>finish('Off watch.',4,5,0,10))
   })
  })
  btn('Point out the loose end',()=>{
   line('“Your left side, sir.”',true);btn('Continue',()=>{line('“What about my left side?”');btn('“Your moustache. It’s coming off.”',()=>{
    line('“Your moustache. It’s coming off.”',true);btn('Continue',()=>{
    line('He presses the tip back into place. “That stays between us.”',false,'Happy')
    relation(p.id,'wax',6,'Kept his little secret.');record('wax','His moustache came loose. I said nothing to the others.');back()
   })})})
  })
  btn('Watch the clouds',()=>{line('“Do you draw, Falkensee? Look at the shape of that cloud. Almost an airship.”');back()})
  btn('Service record',()=>{
   show('Max Hagedorn','book',career('hagedorn',service(state()).d,document.documentElement.lang==='zh-CN'))
   back()
  })
  if(!q.voyage)btn('Invite for coffee',()=>inviteCoffee(p),'Café Möwe')
  companionChoices(p);btn('Leave',close)
 }
 start()
}
export function historyLinks({show,add,date}){
 show('Historical notes','anchor','<p>Konstantin is the author’s original character. His unusually early career and private life follow KLvF 1911–1944. Dialogue, friendships, prices, railway rides and shops are fictional.</p><p>Wilhelmshaven’s bridge opened in 1907. The same compact promenade also stands in for leave at Kiel and Danzig. Calendar sailing windows represent selected voyages and exercises. Unmarked days allow shore play, without claiming the ship was alongside on that day.</p><p>Upper decks share a compressed walking plan. The silhouettes distinguish Seydlitz’s staggered wing positions, Lützow’s two end pairs, König’s additional central position and the three funnels of the light cruiser Stettin. The cabin and bridge interiors are imagined. The archive and play calendar have separate limits.</p>',true)
 const groups=[
 [
  "人物与服役考评",
  "Officers & assessments",
  [
   [
    "Moritz von Egidy · Deutsche Biographie",
    "https://www.deutsche-biographie.de/gnd135902436.html"
   ],
   [
    "Hagedorn · service assessments",
    "https://api.pageplace.de/preview/DT0400.9783756893607_A45123349/preview-9783756893607_A45123349.pdf#page=10"
   ],
   [
    "High Seas Fleet · commanding officers",
    "https://www.gwpda.org/naval/hsfcpco.htm"
   ]
  ]
 ],
 [
  "海军军官名册",
  "Navy lists",
  [
   [
    "Rangliste der Kaiserlich-Deutschen Marine · SLUB Dresden",
    "https://katalog.slub-dresden.de/id/0-823089045"
   ],
   [
    "Rangliste 1916 · Internationales Maritimes Museum Hamburg",
    "https://imm-hamburg.de/objekt/bib-57027-15/"
   ]
  ]
 ],
 [
  "舰船与作战记录",
  "Ships & operations",
  [
   [
    "Seydlitz · dimensions & operations","https://www.worldwar1.co.uk/battlecruiser/sms-seydlitz.html"
   ],
   [
    "28 cm SK L/50 · flash protection, NavWeaps","https://www.navweaps.com/Weapons/WNGER_11-50_skc09.php"
   ],
   [
    "König · class particulars","https://www.worldwar1.co.uk/battleship/sms-konig.html"
   ],
   [
    "Seydlitz · pre-war photograph",
    "https://www.historyofwar.org/Pictures/pictures_sms_seydlitz_prewar.html"
   ],
   [
    "Naval History and Heritage Command · Seydlitz NH 46838",
    "https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/NH-46000/NH-46838.html"
   ],
   [
    "Derfflinger class · Lützow",
    "https://www.worldwar1.co.uk/battlecruiser/sms-derfflinger.html"
   ],
   [
    "Lützow · construction & trials, Gedanopedia",
    "https://gdansk.gedanopedia.pl/gdansk/?title=L%C3%9CTZOW%2C_SMS%2C_kr%C4%85%C5%BCownik_liniowy"
   ],
   [
    "König · fact sheet",
    "https://www.scapaflowwrecks.com/resources/wrecks/konig-factsheet.pdf#page=2"
   ]
  ]
 ],
 [
  "制服与海军制度",
  "Uniforms & naval service",
  [
   [
    "Australian War Memorial · Officer’s frock coat REL/00142.001",
    "https://collection.awm.gov.au/C104107"
   ],
   [
    "Neudeck &amp; Schröder · Das kleine Buch von der Marine (1911)",
    "https://prussia.online/Data/Book/da/das-kleine-buch-von-der-marine-1911/Neudeck%20G.%2C%20Schr%C3%B6der%20H.%20Das%20kleine%20Buch%20von%20der%20Marine%20%281911%29%20Google%2C%20OCR.pdf#page=114"
   ]
  ]
 ],
 [
  "舰上生活与斯卡帕湾",
  "Life aboard & Scapa Flow",
  [
   [
    "Imperial German Navy · officer’s mess, c. 1914",
    "https://www.historyofwar.org/Pictures/pictures_officers_mess_imperial_german_navy.html"
   ],
   [
    "Orkney Museums · Life aboard",
    "https://orkneymuseums.co.uk/scuttling-the-german-fleet-life-aboard/"
   ],
   [
    "ScapaMAP · survey of König",
    "https://www.scapaflowwrecks.com/resources/scapa-map/ScapaMAP2006.pdf#page=39"
   ]
  ]
 ],
 [
  "录音与授权",
  "Recordings & licences",
  [
   [
    "Café piano recordings and licences",
    "music/CREDITS.txt"
   ]
  ]
 ]
]
 const zh=document.documentElement.lang==='zh-CN'
 add('<h3 class="noTranslate">'+(zh?'服役记录':'Service records')+'</h3>')
 for(const [id,name] of [['captain','Moritz von Egidy'],['hagedorn','Max Hagedorn']]){
  add('<details class="sourceGroup noTranslate"><summary>'+name+'</summary>'+career(id,date,zh)+'</details>')
 }
 register(add,date,zh)
 add('<h3 class="noTranslate">'+(zh?'参考资料':'References')+'</h3>')
 add(galleyNotes(zh))
 for(const [cn,en,refs] of groups){
  add('<details class="sourceGroup noTranslate"><summary>'+(zh?cn:en)+'</summary><ul class="references">'+refs.map(([label,url])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a></li>').join('')+'</ul></details>')
 }

}
// Bridge interior, drawn in the native pixel grid.
export function bridgeView(q,time,night,view=0){
 const {c,b,o,f,l,p}=paper(300,112),iron='#192939',gold='#bc813c',light='#f8d782',rim='#735339',wood='#693e31',white='#f5e3bd'
 b(iron,0,0,300,112);b(night?'#394868':'#82bfce',0,7,300,50)
 o(night?'#ffe7b9':'#fff0bf',225-view*35,26,10)
 for(let x=0;x<320;x+=29){b(night?'#495775':'#d1d9cc',x+view*5,24+x%13,22,3);b(night?'#495775':'#d1d9cc',x+8+view*5,22+x%13,9,3)}
 b(night?'#26394c':q.voyage?.[2]==='Baltic Sea'?'#34777d':'#396683',0,44,300,20)
 if(!q.voyage){
  for(let i=0;i<19;i++){
   const x=i*18-21+view*14,h=(i*11)%14
   b('#6e5e55',x,39-h,17,9+h);b('#463b3b',x,37-h,17,2)
   for(let j=0;j<3;j++)b(night?light:iron,x+2+5*j,42-h,2,3)
   if(i%5===0){b(iron,x+4,20,2,26);p(iron,x-7,27,x+2,19,x+22,28,x-9,27);b(iron,x+21,28,1,10)}
  }
 }else if(q.voyage[2]==='Scapa Flow')for(let x=-20;x<320;x+=24)o('#636e64',x,45,26,6+Math.abs(x%7))
 for(let i=0;i<87;i++)b(i%7?night?'#496478':'#6595a4':white,(i*107+view*53)%300,49+i%14,3+i%5,1)
 b('#403331',0,63,300,50)
 for(let x=0;x<300;x+=20)b(wood,x,68,18,36)
 for(let i=0;i<=5;i++){
  let x=i*59
  b(iron,x,5,9,61);b('#47525a',x+2,7,5,58);b('#939282',x+2,7,1,56)
  b('#34282b',x+3,62,60,5);b('#ba7b48',x+4,62,56,2)
  for(let j of [13,31,52])b('#a49268',x+4,j,2,2)
 }
 for(let y of [4,67]){b(rim,0,y,300,2);b(gold,0,y,300,1)}
 for(let [x,y,r] of [[33,30,15],[251,77,22],[86,86,12]]){
  b(iron,x-4,y,9,90);b(gold,x-2,y,4,90)
  for(let [d,col] of [[3,iron],[2,rim],[1,light],[0,gold],[-2,iron],[-3,white]])o(col,x,y,r+d)
  for(let i=0;i<12;i++)b(wood,x+(r-6)*Math.sin(i*.524),y-(r-6)*Math.cos(i*.524),2,2)
  let a=x===33?time/720*6.283:-.77
  l(iron,x,y,x+(r-8)*Math.sin(a),y-(r-8)*Math.cos(a),2)
  a=time/60*6.283;if(x===33)l(iron,x,y,x+10*Math.sin(a),y-10*Math.cos(a))
  if(x===251){l(wood,x,y,x+20,y-22,4);o(iron,x+22,y-22,5);o('#b5422c',x+22,y-23,3)}
  o(rim,x,y,2)
 }
 b(iron,144,63,14,49);b(gold,146,63,2,49)
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,x=Math.cos(a),y=Math.sin(a)
  l('#38292b',149,91,149+x*39,91+y*39,6);l('#bb7339',150,92,150+x*38,92+y*38,3)
 }
 for(let r=30;r>23;r--)for(let i=0;i<128;i++)b(r===30||r===24?iron:r===28?light:rim,151+r*Math.cos(i*.0491),93+r*Math.sin(i*.0491),2,2)
 o(iron,152,94,10);o(gold,152,94,8);o(light,152,94,5);o(wood,152,94,4)
 return c
}
export function deckActivity(p,{state,show,add,btn,close,finish,progress,record,clock,darkness,service,weather,go,get,book,passage,sound,chart,save,log}){
 const s=state(),q=service(s),w=weather(),sea=q.voyage?.[2]||q.port
 const start=(id,msg,t=10)=>{progress(id);log(msg);finish(msg,3,2,0,t)}
 if(p.id==='wheelhouse'){
  let view=0
  show('Navigation bridge','anchor','<div class="cabinHeader"><b>'+q.ship+' · '+sea+'</b><span>'+clock()+'</span></div><div id="pilothouse"></div><p>'+w.name+' · '+w.temp+' °C · '+w.wind+'</p>',true)
  function render(i){view=i;const art=bridgeView(q,s.time,darkness()>.53,i);art.className='artPanel';art.setAttribute('aria-label','View through the wheelhouse windows');document.getElementById('pilothouse').replaceChildren(art)}
  render(0);const grid=add('<div class="grid"></div>')
  btn('Look to port',()=>render(-1),'',false,grid);btn('Look to starboard',()=>render(1),'',false,grid)
  btn('Check the bridge clock',()=>start('wheel','Bridge clock checked · '+clock(),3),'3 min')
  btn('Open chart room',chart);if(q.voyage)btn('Passage options',passage)
  if(q.captain)btn('Find the captain',()=>go(get('captain')))
 }else if(p.id==='locker'){
  show('Signal lockers','anchor','<p>Stow the pennants from left to right in the order on the inventory slip.</p>')
  const colors=['#c04235','#28537a','#cc8c27','#3e795c'],labels=['Red','Blue','Yellow','Green']
  const order=colors.map((_,i)=>i).sort((a,b)=>Math.sin(s.day+a*11)-Math.sin(s.day+b*11))
  const row=add('<div class="flagSlip"></div>')
  row.innerHTML=order.map(i=>'<span style="--flag:'+colors[i]+'">'+labels[i]+'</span>').join('')
  let index=0
  for(let [i,v] of labels.entries())btn(v,()=>{
   if(index===4)return
   if(order[index]!==i){index=0;for(let a of row.children)a.className='';sound(168);return}
   row.children[index++].className='filed';sound(312+index*78)
   if(index===4)start('flags','All four pennants stowed.',8)
  })
 }else if(p.id==='gallery'){
  show('After gallery','anchor','<p>His pencil pauses at the edge of the page. A line of silver runs under the stern.</p>')
  btn('Sketch the wake',()=>{progress('gallery');record('seaSketch','A silver wake, drawn in pencil.');book.open()})
  btn('Lean on the rail',()=>finish('A few minutes of quiet.',5,4,0,10))
 }else if(p.id==='engine'){
  show('Engine-room skylight','anchor','<p>Through the grating come the smell of warm oil and the steady tick of machinery.</p>')
  btn('Listen and write in the log',()=>{for(let i=0;i<8;i++)sound(i%2?96:73,.22,.06,'triangle',.31*i);start('engines','Machinery log · A steady rhythm.',7)})
  btn('Walk to the wardroom',()=>go(get('mess')))
 }else{
  show('Quartermaster’s desk','book','<div class="serviceTitle"><small>WACHBUCH · '+q.d+'</small><h3>'+sea+'</h3><p>'+q.ship+' · '+clock()+'</p></div>')
  btn('Sign for the round',()=>start('round','Signed the watch book · K. L. v. Falkensee.',5))
  btn('Walk to the bridge',()=>go(get('wheelhouse')))
 }
 btn('Back on deck',close)
}
