import {observations} from './journal.js'
// KLvF 1911–1944, current character record. This is the original character's
// fictional service record, not a biography of a historical officer.
export const firstDate='1911-04-01',lastDate='1944-11-11'
const epoch=Date.UTC(1914,5,1),ms=86400000
export const worldFirst='1914-06-01',worldLast='1919-06-21'
const dateForDay=day=>new Date(Date.UTC(1914,5,day)).toISOString().slice(0,10)
export const dateKey=s=>dateForDay(s.dossierDay??s.day)
export const dayFromDate=d=>Math.floor((Date.parse(d+'T00:00:00Z')-epoch)/ms)+1
function validDate(date,min,max){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<min||date>max)return false
 const d=dayFromDate(date);return Number.isFinite(d)&&dateForDay(d)===date
}
export function jumpDate(s,date){
 if(!validDate(date,firstDate,lastDate))return false
 s.dossierDay=dayFromDate(date);return true
}
// World calendar is independent of archive browsing.
export function jumpWorldDate(s,date){
 if(!validDate(date,worldFirst,worldLast))return false
 const day=dayFromDate(date),delta=day-s.day;s.day=day
 if(s.life){
  s.life.payDay=day-(s.time<420?1:0)
  s.life.lastStory=day*1440+s.time;s.life.pending=null
 }
 return true
}
export function nextWorldDay(s){
 const last=dayFromDate(worldLast)
 if(s.day>=last&&s.dossierDay==null)s.dossierDay=s.day
 if(s.dossierDay!=null)s.dossierDay=Math.min(dayFromDate(lastDate),s.dossierDay+1)
 s.day=Math.min(last,s.day+1)
}
const record=[
 ['1911-04-01','Apr 1911','Seekadett','Kaiserliche Marine','Enters the Imperial Navy and begins basic training.'],
 ['1911-05-01','May 1911','SMS Victoria Louise','Training cruise','Basic seamanship and an overseas training voyage, through March 1912.'],
 ['1912-04-01','Apr 1912','Fähnrich zur See','Marineschule Mürwik','Officer course, April 1912–March 1913.'],
 ['1913-04-01','Apr 1913','Speziallehrgänge','Specialist courses','Continues specialist training through September.'],
 ['1913-10-01','Oct 1913','SMS Stettin','Bordausbildung','Shipboard training, October 1913–February 1914.'],
 ['1914-02-01','Feb 1914','SMS Seydlitz','Bordausbildung','Continues shipboard training aboard Seydlitz.'],
 ['1914-08-01','Aug 1914','Leutnant zur See','SMS Seydlitz','Promoted; watch officer through May 1915.'],
 ['1915-01-24','24 Jan 1915','Doggerbank','Service distinction','His service aboard Seydlitz earns the Iron Cross, 2nd Class.'],
 ['1915-06-01','Jun 1915','F.T.-Lehrgang','Wireless telegraphy','Attends the wireless course in June and July.'],
 ['1915-08-01','Aug 1915','SMS Lützow','II. Funkentelegraphie-Offizier','Second wireless officer during fitting out and trials, and subsequent service.'],
 ['1916-06-01','Jun 1916','Skagerrak','Service record','Survives the battle with serious injuries. The experience remains part of his later life.'],
 ['1916-08-01','Aug 1916','SMS König','I. Funkentelegraphie-Offizier','First wireless officer through December 1918.'],
 ['1917-04-01','Apr 1917','Oberleutnant zur See','SMS König','Promoted to lieutenant.'],
 ['1917-06-01','Jun 1917','Decorations','Service distinction','Awarded the Bremen Hanseatic Cross. The Hohenzollern House Order, Knight’s Cross with Swords, is also recorded in the first half of 1917.'],
 ['1917-12-31','1917','Family','Personal record','Reunites with his father after years apart. Becomes close to a former colleague; their relationship remains undefined.'],
 ['1918-02-01','Feb 1918','III. Geschwader','Flaggleutnant','Additional duty as flag lieutenant to the Third Squadron, through August.'],
 ['1918-11-05','Nov 1918','Loss','Personal record','A close fellow officer dies during the naval mutiny. The collapse of the old order and his loss weigh heavily on him.'],
 ['1918-12-06','6 Dec 1918','SMS König','Wachoffizier','Watch officer with the interned fleet at Scapa Flow.'],
 ['1919-06-21','21 Jun 1919','Internment','Service record','The Scapa Flow scuttling is followed by British detention until January 1920.'],
 ['1920-01-01','Jan 1920','Vorläufige Reichsmarine','Return to Germany','Released and retained in the provisional navy.'],
 ['1920-06-01','Jun 1920','Marinestation der Nordsee','Adjutant','Adjutant at North Sea Naval Station headquarters, through September 1921.'],
 ['1921-01-01','Jan 1921','Kapitänleutnant','Reichsmarine','Transfers into the Reichsmarine; his wellbeing gradually begins to recover around this period.'],
 ['1921-10-01','Oct 1921','Torpedoschule','Torpedo course','Training through March 1922.'],
 ['1922-04-01','Apr 1922','V 3','Kommandant','Commands torpedo boat V 3, 3. Torpedoboots-Halbflottille, through September 1923.'],
 ['1923-10-01','Oct 1923','3. Torpedoboots-Halbflottille','Chef','Leads the half-flotilla through March 1925.'],
 ['1925-04-01','Apr 1925','Kleiner Kreuzer Hamburg','Navigationsoffizier','Navigation officer aboard Hamburg, with North Sea and overseas training cruises, through June 1927.'],
 ['1927-10-01','Oct 1927','Torpedo- und Nachrichtenschule','Lehrer für Funkentelegraphie','Wireless telegraphy instructor at Flensburg-Mürwik, through October 1928.'],
 ['1928-10-01','Oct 1928','Reichswehrministerium','Pressereferent für Marineangelegenheiten','Naval affairs press officer, through September 1929.'],
 ['1929-10-01','Oct 1929','Korvettenkapitän','Führergehilfenausbildung','Advanced staff training under the naval education inspectorate through March 1931.'],
 ['1931-04-01','Apr 1931','B.d.A.','Admiralstabsoffizier','Naval staff officer, reconnaissance forces command.'],
 ['1931-09-01','Sep 1931','B.d.A.','1. Admiralstabsoffizier','First naval staff officer through March 1934.'],
 ['1934-03-20','20 Mar 1934','Fregattenkapitän','Kommandant · Köln','Commands light cruiser Köln through 30 September 1935.'],
 ['1935-06-01','Jun 1935','Kriegsmarine','Service record','The character’s record continues in the renamed German navy.'],
 ['1935-10-01','Oct 1935','Flottenkommando','2. Admiralstabsoffizier','Second naval staff officer through June 1936.'],
 ['1936-04-01','Apr 1936','Kapitän zur See','Promotion','Promoted to captain.'],
 ['1936-07-01','Jul 1936','Admiral Graf Spee','Kommandant','Commands the armored ship through February 1938; later deployments include non-intervention patrols in Spanish waters.'],
 ['1937-05-20','20 May 1937','Fleet Review','Service record','Attends the international coronation fleet review for George VI.'],
 ['1938-03-01','Mar 1938','B.d.P.','1. Admiralstabsoffizier','First naval staff officer, armored ships command, through December 1939.'],
 ['1939-12-01','Dec 1939','Admiral Hipper','Kommandant','Commands the heavy cruiser through June 1940.'],
 ['1940-07-01','Jul 1940','Marinegruppenkommando West','Chef des Stabes','Chief of staff, through November 1941.'],
 ['1940-10-01','Oct 1940','Konteradmiral','Promotion','Promoted to rear admiral.'],
 ['1941-12-01','Dec 1941','B.d.S.','Acting commander','Acting commander of battleships.'],
 ['1942-02-01','Feb 1942','B.d.S.','Befehlshaber der Schlachtschiffe','Appointed commander of battleships, through June 1942.'],
 ['1942-06-01','Jun 1942','Vizeadmiral','Befehlshaber der Kreuzer','Promoted; commander of cruisers until February 1943.'],
 ['1942-12-31','1942','Later years','Personal record','Known among some colleagues as Der kummervolle Vater; unmarried and without children. His guilt and accumulated resentment are increasingly evident in the record, but do not define every part of his life.'],
 ['1943-02-01','Feb 1943','Befehlshaber der Kampfgruppe','Command','Cruiser command is renamed the battle group command; serves through January 1944.'],
 ['1944-02-01','Feb 1944','Admiral','Flottenchef · MGK Nord','Fleet commander and commander-in-chief of Naval Group North, through July 1944.'],
 ['1944-09-01','Sep 1944','Arrest','Personal record','Arrested in connection with the 20 July plot.'],
 ['1944-10-01','Oct 1944','Reichskriegsgericht','Personal record','Sentenced to death by the Reich Military Court.'],
 ['1944-11-11','11 Nov 1944','End of record','Berlin','Executed in Berlin. His record ends here.']
]
export function unlockedAt(date){return record.filter(r=>r[0]<=date)}
const promotions=new Set(['Seekadett','Fähnrich zur See','Leutnant zur See','Oberleutnant zur See','Kapitänleutnant','Korvettenkapitän','Fregattenkapitän','Kapitän zur See','Konteradmiral','Vizeadmiral','Admiral'])
export function currentRank(s){const latest=unlockedAt(dateKey(s)).filter(r=>promotions.has(r[2])).at(-1);return latest?.[2]||'Before naval service'}
export function archiveAge(s){let date=dateKey(s);if(date>lastDate)date=lastDate;return +date.slice(0,4)-1900-(date.slice(5)<'01-21'?1:0)}
export function profile({state,show,add,btn,save,close,back, portrait,changeDate}){
 const s=state(),date=dateKey(s),entries=unlockedAt(date).filter(r=>r[2]!=='Family'||s.discoveries?.homecoming),next=record.find(r=>r[0]>date)
 show('Personal dossier','book','<div class="dossierTop"><div class="dossierPortrait"></div><div><small>PERSONALAKTE · KLvF</small><h3 class="noTranslate">Konstantin Leopold<br>von Falkensee</h3><p class="dossierChinese" lang="zh-CN">康斯塔丁·利奥波德·冯·法尔肯西</p><p>'+currentRank(s)+'<br>Born 21 January 1900 · Potsdam<br>Age '+archiveAge(s)+(date>=lastDate?' at final record':'')+'</p><small>'+(date.slice(0,4)==='1914'?'161 cm (1914)':date.slice(0,4)==='1944'?'171 cm (1944)':'')+'</small></div></div>',true)
 document.getElementById('modal').classList.add('dossierDialog')
 const photo=document.querySelector('.dossierPortrait');const face=portrait();face.id='dossierFace';photo.append(face)
 add('<div class="dossierStamp"><span>Record as of <b>'+new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})+'</b></span><span>'+entries.length+' / '+record.length+' entries</span></div>')
 const controls=add('<div class="dossierDates"><label>Archive date <input aria-label="Archive date" type="date" min="'+firstDate+'" max="'+lastDate+'" value="'+(date>lastDate?lastDate:date<firstDate?firstDate:date)+'"></label></div>')
 const set=d=>{if(changeDate(d))profile({state,show,add,btn,save,close,back,portrait,changeDate})}
 btn('Jump to date',()=>set(controls.querySelector('input').value),'',false,controls)
 if(s.dossierDay!=null)btn('Follow world date',()=>{delete s.dossierDay;save();profile({state,show,add,btn,save,close,back,portrait,changeDate})},'',false,controls)
 btn('Next record',()=>next&&set(next[0]),next?'Advance date':'Archive complete',!next,controls).classList.add('hot')
 add('<small class="dossierNote">The archive follows passing game days. Jump its date independently; later records close again if you go backwards. Browsing leaves your current ship, world date and money unchanged. Month-only dates use the first of the month; year-only personal notes use year’s end.</small>')
 observations(s,add,date)
 const list=add('<section class="dossierSection"><h3>Dienstlaufbahn · Service record</h3><div class="dossierTimeline"></div></section>').querySelector('.dossierTimeline')
 for(const r of [...entries].reverse()){
  const el=document.createElement('article');el.className='dossierEntry'
  el.innerHTML='<time>'+r[1]+'</time><div><b>'+r[2]+'</b><small>'+r[3]+'</small><p>'+r[4]+'</p></div>'
  list.append(el)
 }
 if(!entries.length)list.textContent='No naval record at this date.'
 if(next)add('<p class="note">Later entries remain sealed until their date.</p>')
 add('<p class="note">Source: KLvF 1911–1944, author’s original-character record. This is an alternate fictional career, not a historical biography.</p>')
 btn('Back to character',back)
}
