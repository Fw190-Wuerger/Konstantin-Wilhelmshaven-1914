export function galleyNotes(zh){
 const refs=[
  ['Vestes Bellica · SMS Gneisenau','https://www.vestes-bellica.com/de/schwerpunkte/deutsches-reichsheer/eine-kleine-geschichte-der-kaiserlichen-marine-1-teil',
   '约 1910 年的格奈森瑙号厨房照片，见文章末尾。图注未说明是否专供军官使用。',
   'A galley photograph dated circa 1910 appears near the end of the article. Its caption does not identify which mess it served.'],
  ['Royal Museums Greenwich · HMS Dreadnought · NPB0607','https://www.rmg.co.uk/collections/objects/rmgc-object-54564',
   '无畏号主甲板设计图，比例 1∶48，供比较同期军舰的舱室布置。',
   'Main deck design at 1:48, included for comparison with contemporary warship layouts.'],
  ['H.M.S. Hood Association · Manpower and Accommodation','https://www.hmshood.org.uk/ship/hoodspecs6.htm',
   '稍晚的英国胡德号分别设有军官厨房和水兵厨房。军官厨房合计配备四座小型燃油炉灶。',
   'The later British battlecruiser had separate cooking facilities for officers and crew, with four small oil-fired ranges in the officers’ galleys.']
 ]
 const title=zh?'军官厨房 · 参考资料':'Officers’ galley · References'
 const note=zh?'游戏将这间厨房设定为军官厨房。塞德利茨号、吕佐夫号和国王号的炉具配置、舱室位置及通往军官餐厅的路线均为游戏推定。':'The game depicts an officers’ galley. Equipment, compartment positions and routes to the wardroom aboard Seydlitz, Lützow and König are interpretive.'
 return '<details class="sourceGroup noTranslate"><summary>'+title+'</summary><p>'+note+'</p><ul class="references">'+refs.map(([name,url,cn,en])=>'<li><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a><p>'+(zh?cn:en)+'</p></li>').join('')+'</ul></details>'
}
