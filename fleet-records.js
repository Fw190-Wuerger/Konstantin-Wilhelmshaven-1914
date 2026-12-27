// Dated historical register. Only the game date is used, never the player's unlocks.
// Rows dated to the month are conservatively released at the end of that month.
const fleet={
 Seydlitz:{
  specs:['200.6 × 28.5 m','26.5 kn',4,'5 × 2 × 28 cm','12 × 15 cm'],
  log:[
   ['1911-02','在汉堡布洛姆与福斯船厂铺设龙骨。','Keel laid at Blohm & Voss, Hamburg.'],
   ['1913-08','建成。试航航速达 28.13 节。','Completed. Reached 28.13 knots on trials.'],
   ['1914-11-03','第一侦察集群出击，炮击雅茅斯。','Bombardment of Yarmouth with I Scouting Group.'],
   ['1914-12-16','参加哈特尔浦炮击。','Took part in the bombardment of Hartlepool.'],
   ['1915-01-24','多格尔沙洲海战。舰艉两座主炮塔起火，官兵向弹药库注水。','Dogger Bank. Both after turrets burned. The crew flooded the magazines.'],
   ['1916-04','在前往英格兰东海岸途中触雷，返港修理。','Struck a mine on passage to the English east coast and turned back for repairs.'],
   ['1916-05-29','结束触雷后的修理。','Returned from mine damage repairs.'],
   ['1916-05-31','日德兰海战。多格尔沙洲海战后，海军已着手加强炮塔供弹通路的防火措施，改装尚未全部完成。','Jutland. Work across the fleet to improve flash protection in ammunition hoists after Dogger Bank was still incomplete.'],
   ['1916-06-02','遭多发炮弹及一枚鱼雷命中后返抵德国。','Reached German waters after numerous shell hits and one torpedo hit.'],
   ['1916-09','在威廉港修复战损。','Battle damage repaired at Wilhelmshaven.']
  ]
 },
 'Lützow':{
  specs:['≈ 210 × 29 m','26 kn',4,'4 × 2 × 30.5 cm','14 × 15 cm'],
  log:[
   ['1912-05-15','在但泽希肖船厂铺设龙骨。','Keel laid at Schichau, Danzig.'],
   ['1913-11-29','下水。','Launched.'],
   ['1915-08-08','升旗服役，开始验收试航。','Commissioned for acceptance trials.'],
   ['1915-08-23','驶往基尔，完成最后的舾装工作。','Sent to Kiel for final fitting out.'],
   ['1915-10-25','试航中左舷低压汽轮机受损，送往基尔修理。','Port low-pressure turbine damaged on trials. Sent to Kiel for repairs.'],
   ['1916-01','汽轮机修复。','Turbine repairs completed.'],
   ['1916-02-19','结束后续试航。','Further trials completed.'],
   ['1916-03-20','编入第一侦察集群。','Assigned to I Scouting Group.'],
   ['1916-03-24','与第一侦察集群会合，随塞德利茨号、毛奇号出海。','Joined the group at sea with Seydlitz and Moltke.'],
   ['1916-04-25','参加对英格兰东海岸的炮击。','Participated in the bombardment of the English east coast.'],
   ['1916-05-31','日德兰海战。与狮号交火，舰艏多处进水。','Jutland. Engaged HMS Lion. Flooding spread through the bow.'],
   ['1916-06-01','凌晨，官兵撤离。吕佐夫号由己方鱼雷艇击沉。','Crew evacuated in the early hours. Sunk by a German torpedo boat.']
  ]
 },
 'König':{
  specs:['175.4 × 29.5 m','21 kn',3,'5 × 2 × 30.5 cm','14 × 15 cm'],
  log:[
   ['1911-10','在威廉港帝国造船厂铺设龙骨。','Keel laid at the Imperial Dockyard, Wilhelmshaven.'],
   ['1913-03-01','下水。','Launched.'],
   ['1914-08-09','服役。','Commissioned.'],
   ['1914-12-07','从波罗的海训练返航时在运河搁浅，舰艉又遭大选帝侯号撞击。','Grounded in the canal after Baltic exercises and was struck astern by Grosser Kurfürst.'],
   ['1915-03-29','向泰尔斯海灵岛方向出击。','Sortie towards Terschelling.'],
   ['1916-04-25','为洛斯托夫特及雅茅斯袭击提供支援。','Supported the raid on Lowestoft and Yarmouth.'],
   ['1916-05-31','日德兰海战。位于战列线前列，中弹后向左舷倾斜。','Jutland. At the head of the battle line, listed to port after heavy hits.'],
   ['1916-06-01','因进水导致吃水加深，等候涨潮后通过浅滩，下午进港。','Flooding increased draught. Waited for high water to pass the bank and docked that afternoon.'],
   ['1916-06-06','在基尔开始修理。','Repairs began at Kiel.'],
   ['1916-07-26','完成战损修理。','Battle damage repairs completed.'],
   ['1917-06-16','威廉港改装。换装带炮火指挥所的重型管状前桅。此时防雷网已拆除。','Refit at Wilhelmshaven. A heavy tubular foremast carried a gunnery control position. Torpedo nets had been removed by this date.'],
   ['1917-10-12','阿尔比恩行动。支援厄塞尔岛登陆，炮击岸防阵地。','Operation Albion. Supported the landing on Ösel and engaged shore batteries.'],
   ['1917-11-17','因返航途中搁浅而在基尔修理，重新下水。','Refloated at Kiel following repairs after grounding on the return passage.'],
   ['1918-12-06','与德累斯顿号一同被扣留于斯卡帕湾。','Interned at Scapa Flow with Dresden.']
  ]
 }
}
export const fleetDates=Object.values(fleet).flatMap(sheet=>sheet.log.map(([date])=>date)).filter(d=>d.length===10)
export function shipRecord(name,date,zh,open=false){
 const file=fleet[name]
 if(!file||!date)return ''
 const at=zh?1:2
 const rows=file.log.filter(([d])=>d.length===7?d<date.slice(0,7)||d===date.slice(0,7)&&new Date(date+'T00:00:00Z').getUTCDate()===new Date(Date.UTC(+d.slice(0,4),+d.slice(5),0)).getUTCDate():d<=date)
 if(!rows.length)return ''
 const labels=zh?['总长 × 舰宽','设计航速','推进轴数','主炮','副炮']:['Length × beam','Design speed','Shafts','Main battery','Secondary']
 return '<details class="sourceGroup fleetRecord noTranslate"'+(open?' open':'')+'><summary>SMS '+name+'　·　'+(zh?'舰历':'Service log')+'</summary><section class="serviceRoll"><small>'+(zh?'建造设计数据':'Design particulars')+'</small><dl>'+labels.map((t,i)=>'<dt>'+t+'</dt><dd>'+file.specs[i]+'</dd>').join('')+'</dl><small>'+(zh?'记录截至 ':'As of ')+date+'</small>'+rows.reverse().map(r=>'<div><time>'+r[0]+'</time><span>'+r[at]+'</span></div>').join('')+'</section></details>'
}
export function register(add,date,zh){
 for(const name of Object.keys(fleet)){
  const html=shipRecord(name,date,zh)
  if(html)add(html)
 }
}
