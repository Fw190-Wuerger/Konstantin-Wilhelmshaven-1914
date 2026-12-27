// Dates retain the precision of the source. No inferred first day of a posting is printed.
const shared=[
 ['1914-11-03','随塞德利茨号参加雅茅斯袭击。','Raid on Yarmouth aboard SMS Seydlitz.'],
 ['1914-12-16','随舰参加英格兰东北海岸袭击。','North-east coast raid aboard Seydlitz.'],
 ['1915-01-24','多格尔沙洲海战。塞德利茨号为希佩尔的旗舰，舰艉炮塔遭重创。','Dogger Bank. Hipper’s flagship Seydlitz sustained severe damage aft.']
]
const records={
 captain:[
 ['1888-04-13','在德累斯顿中学毕业后加入德意志帝国海军。','Joined the Imperial German Navy after school in Dresden.'],
 ['1889–1890','训练航行，前往南美洲与美国。','Training voyages to South America and the United States.'],
 ['1904','航赴远东。','Sailed to East Asia.'],
 ['战前','曾任海因里希亲王副官。','Served as adjutant to Prince Heinrich.'],
 ['1913-05-22','以海军上校军衔出任大型巡洋舰塞德利茨号舰长。','Took command of SMS Seydlitz as Kapitän zur See.'],
 ...shared,
 ['1916-05-31','指挥塞德利茨号参加日德兰海战。','Commanded Seydlitz at Jutland.'],
 ['1916-06-02','率重创的塞德利茨号返航。','Brought the damaged Seydlitz home after Jutland.'],
 ['1917-11-29','结束塞德利茨号舰长任期。','Relinquished command of Seydlitz.'],
 ['1918','战争末期曾任米尔维克海军学校校长。','Served as commandant of the naval academy at Mürwik near the end of the war.','1918-11-11']
 ],
 hagedorn:[
 ['1893-04-04','加入德意志帝国海军。','Entered the Imperial German Navy.'],
 ['1896-09-15','晋为海军少尉（Unterleutnant zur See）。','Promoted to Unterleutnant zur See.'],
 ['1897','任职于萨克森号铁甲舰。','Served aboard the armoured ship Sachsen.'],
 ['1900','考评簿列为海军中尉。','Listed as Oberleutnant zur See in the service assessments.'],
 ['1904-05-17','晋为海军上尉。','Promoted to Kapitänleutnant.'],
 ['1905','海军上尉年度考评为「甚佳」。','Annual assessment as Kapitänleutnant rated very good.'],
 ['1907','任德皇卡尔大帝号第二炮术官。','Second gunnery officer aboard Kaiser Karl der Große.'],
 ['1909','任海军炮术试验司令部参谋，服役于阿达尔贝特亲王号。','Staff officer with the artillery trials command, serving aboard Prinz Adalbert.'],
 ['1910-08-29','晋为海军少校。','Promoted to Korvettenkapitän.'],
 ['1911','任海军炮术试验司令部业务参谋，考评另记其对飞艇的兴趣。','Staff work at the artillery trials command. His assessors also noted an interest in airships.'],
 ['1912','由炮术试验司令部调任毛奇号副舰长。','Moved from the artillery trials command to be first officer of Moltke.'],
 ['1913','考评记录为毛奇号副舰长。','Recorded as first officer of Moltke.'],
 ['战前','曾任基尔帝国造船厂副官。','Served as adjutant at the Imperial Dockyard, Kiel.'],
 ['1914-08','由基尔调任塞德利茨号副舰长。','Transferred from Kiel to Seydlitz as first officer.'],
 ...shared,
 ['1915-01-24','与米勒、黑林赶往注水阀，协力保护弹药库。','With Müller and Hering, reached the flooding valves to protect the magazines.'],
 ['1916-02','离开塞德利茨号，接掌小巡洋舰斯图加特号。','Left Seydlitz to command the light cruiser Stuttgart.'],
 ['1916-04-24','晋为海军中校。','Promoted to Fregattenkapitän.'],
 ['1916-05-31','率第四侦察集群所属的斯图加特号参加日德兰海战。','Commanded Stuttgart in the IV Scouting Group at Jutland.'],
 ['1916-12-15','斯图加特号退役，率原舰官兵接收新造的埃姆登号。','Stuttgart decommissioned. Took over the new Emden with her crew.'],
 ['1917-08','卸任埃姆登号舰长，出任公海舰队航空兵指挥官。','Left Emden to command aviation forces of the High Seas Fleet.'],
 ['1918-02','截至本月已获奥尔登堡腓特烈·奥古斯特十字勋章一级及符腾堡王冠勋章佩剑指挥官十字。','By February his decorations included the Friedrich August Cross I and the Commander’s Cross of the Württemberg Crown with swords.'],
 ['1918-11-11','担任舰队航空兵指挥官直至停战。','Held the fleet aviation command through the armistice.']
 ]
}
export const officerDates=Object.values(records).flatMap(list=>list.map(([date,,,gate])=>gate||date)).filter(d=>d.length===10)
export function career(id,date,zh){
 const entries=records[id].filter(([d,,,gate])=>d==='战前'||(gate||d)<=date)
 return '<section class="serviceRoll noTranslate"><small>DIENSTLAUFBAHN　·　'+date.slice(0,7)+'</small>'+entries.map(([d,a,b])=>'<div><time>'+(d==='战前'&&!zh?'Pre-war':d)+'</time><span>'+(zh?a:b)+'</span></div>').join('')+
 '<details><summary>'+(zh?'史料与日期说明':'Sources and dates')+'</summary><p>'+(zh?'仅列可核实的节点。未查明月份或日期的记录保留原有精度。':'Only documented milestones are shown. Dates retain the available precision.')+'</p></details></section>'
}
