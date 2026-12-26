// Temporary fittings have their own visibility and collision bounds. All x,z pairs
// here are in deck coordinates, so the ship and its equipment share an origin.
const cos=Math.cos,sin=Math.sin,pi=Math.PI
const ink=0x24303a,metal=0x657581,silver=0xadb8bd,brass=0xc78b43,oak=0xaf7043,wood=0x623f32,
      straw=0xd5a556,cream=0xf6e4b6,shade=0x412c2b,red=0xb12f25

export function moorings({box,cy,rod,section,end,layer,unlayer}){
 const deck=section(0,-62)
 deck.visible=false
 const bounds=[]
 function object(x,z,w,d,fn){
  const g=layer(deck);g.position.set(x,0,z)
  bounds.push([x-w/2,z-62-d/2,x+w/2,z-62+d/2])
  fn(g);unlayer(deck)
 }
 const heads=[],tails=[]
 let trough,catchFish,cork
 function pig(parent,x,z,turn,spotted){
  const body=layer(parent)
  body.position.set(x,0,z);body.rotation.y=turn
  const pink=spotted?0xe69077:0xf2a489,peach=spotted?0xfab396:0xffc29d,
        rose=0xd37269,deep=0x924e50,spot=0x724347
  // Build up a rounded voxel silhouette from nested steps.
  box(pink,0,.48,0,.709,.496,.838)
  box(pink,0,.48,0,.58,.39,1.05)
  box(peach,0,.741,-.02,.576,.128,.715)
  box(peach,0,.731,-.003,.473,.101,.874)
  box(rose,0,.242,0,.55,.095,.7)
  for(const d of [-1,1]){
   box(pink,.35*d,.49,0,.095,.35,.68)
   for(const e of [-1,1]){
    box(pink,d*.21,.18,e*.31,.164,.26,.165)
    box(deep,d*.21,.091,e*.31,.167,.082,.17)
   }
  }
  if(spotted){
   box(spot,-.127,.807,-.16,.265,.034,.21)
   box(spot,-.255,.746,-.133,.122,.096,.255)
   box(spot,-.368,.62,-.132,.084,.199,.21)
   box(spot,.165,.806,.068,.159,.035,.149)
   box(spot,.372,.483,-.2,.09,.17,.154)
  }
  const tail=layer(body);tail.position.set(0,.55,-.49);tails.push(tail)
  rod(rose,0,0,0,0,.06,-.113,.049)
  for(let i=0;i<8;i++){
   const a=i*.69,point=t=>[.068*sin(t),.125-.068*cos(t),-.113-t*.012]
   rod(rose,...point(a),...point(a+.69),.035)
  }
  unlayer(body)
  const head=layer(body);head.position.set(0,.604,.34);heads.push(head)
  box(pink,0,.012,.195,.633,.468,.417)
  box(peach,0,.101,.245,.535,.371,.45)
  box(peach,0,.286,.218,.417,.066,.373)
  box(peach,0,.052,.449,.451,.322,.066)
  box(pink,0,-.12,.251,.53,.237,.39)
  box(rose,0,-.049,.496,.344,.217,.124)
  box(0xf39682,0,-.036,.563,.315,.173,.043)
  box(0xfaab95,-.002,.037,.554,.245,.046,.057)
  for(const d of [-1,1]){
   box(deep,d*.076,-.048,.588,.047,.082,.019)
   box(ink,d*.176,.115,.491,.078,.111,.025)
   box(cream,d*.168,.14,.504,.03,.035,.007)
   box(0xe78978,d*.228,.014,.481,.041,.035,.019)
   box(pink,d*.219,.292,.129,.173,.221,.117,0,-d*.31,-.18)
   box(rose,d*.224,.317,.192,.109,.122,.036,0,-d*.31,-.18)
   box(pink,d*.277,.403,.096,.084,.106,.078,0,-d*.31)
  }
  if(spotted)box(spot,-.238,.156,.124,.167,.26,.329)
  unlayer(body);unlayer(parent)
 }
 object(21.7,-4.68,3.3,2.12,g=>{
  box(wood,0,.038,0,3.28,.065,2.12)
  box(0xae8248,0,.07,0,3.14,.024,2)
  for(let i=0;i<98;i++){
   const x=((i*47)%113)/112*3.07-1.535,z=((i*31)%101)/100*1.9-.95
   box([0xd9ae65,0xd9ae65,0xf2c770,0xc99047][i%4],x,.088,z,.128+.024*(i%6),.027,.035,i*2.63)
  }
  for(const side of [-1,1]){
   for(const x of [-1.59,-.675,.675,1.59]){
    const h=side>0&&Math.abs(x)<1?.723:.93
    box(wood,x,h/2,side,.117,h,.119);box(straw,x,h,side,.12,.045,.12)
   }
   for(const y of [.28,.681]){
    box(oak,side*1.59,y,0,.086,.123,2.06)
    if(side===1&&y>.4){
     // Low feeding hatch leaves the little snouts visible over the boards.
     for(const sign of [-1,1]){
      box(oak,1.149*sign,.609,1,.956,.118,.084)
      box(straw,1.149*sign,.672,1,.959,.021,.086)
      box(ink,1.59*sign,.609,1.059,.041,.045,.032)
     }
     box(oak,0,.384,1,1.361,.083,.085)
     box(straw,0,.429,1,1.361,.015,.087)
    }else{
     box(oak,0,y,side,3.25,.129,.084)
     box(straw,0,y+.065,side,3.244,.023,.085)
     for(const x of [-1.59,-.675,.675,1.59])box(ink,x,y,side*1.059,.041,.045,.032)
    }
   }
   rod(oak,side*1.59,.24,-1,side*1.59,.68,1,.081)
   box(ink,-.668,.401,side*1.06,.22,.073,.045)
  }
  box(wood,0,.174,.617,1.12,.189,.38)
  box(shade,0,.261,.617,1.04,.028,.285)
  for(const sign of [-1,1])box(oak,0,.272,.616+sign*.177,1.15,.092,.065)
  trough=layer(g);box(straw,0,.288,.616,1.01,.047,.265)
  for(let i=0;i<15;i++)box(i%3?cream:0xe39743,-.46+.064*i,.321,.6+sin(i)*.083,.064,.042,.067)
  unlayer(g)
  pig(g,-.742,-.23,.592,true);pig(g,.74,-.158,-.59,false)
 })
 object(22.475,5.96,1.29,.8,g=>{
  // Bent rod in a wooden rest, brass reel, enamel pail and a red-tipped float.
  const points=[[.121,.29,-.362],[.079,.856,.119],[0,1.407,.676],[-.122,1.958,1.347],[-.2,2.317,2.128],[-.293,2.482,2.906],[-.35,2.491,3.657]]
  box(wood,.109,.087,-.156,.338,.15,.37)
  rod(ink,.137,.083,-.12,.116,.633,-.035,.101)
  for(let i=1;i<points.length;i++){
   rod(i===1?wood:i%2?straw:oak,...points[i-1],...points[i],.123-.0148*i)
   const [x,y,z]=points[i]
   box(ink,x,y,z,.141-i*.014,.094,.079)
   if(i>1){
    const [px,py,pz]=points[i-1]
    rod(cream,px,py-.069,pz,x,y-.069,z,.018)
   }
  }
  cy(ink,.208,.648,-.093,.167,.12,10,1,pi/2)
  cy(brass,.282,.648,-.093,.14,.048,10,1,pi/2)
  rod(ink,.321,.648,-.093,.321,.731,-.026,.037)
  box(wood,.363,.731,-.026,.084,.056,.061)
  rod(cream,-.35,2.491,3.657,-.4,-.52,4.12,.022)
  cork=layer(g);cork.position.set(-.4,-.701,4.12)
  box(cream,0,.107,0,.159,.233,.159);box(red,0,.288,0,.122,.145,.122)
  for(let i=0;i<14;i++){
   const a=i*pi/7,b=(i+.86)*pi/7
   rod(0x8fc1c7,sin(a)*.36,.025,cos(a)*.36,sin(b)*.36,.025,cos(b)*.36,.027)
  }
  unlayer(g)
  cy(metal,-.362,.247,0,.26,.468,12,1.13)
  cy(silver,-.362,.472,0,.31,.076,12)
  cy(ink,-.362,.511,0,.255,.019,12)
  for(const d of [-1,1])rod(ink,-.362+d*.301,.411,0,-.362+d*.118,.756,-.032,.029)
  box(wood,-.362,.756,-.032,.25,.045,.043)
  catchFish=layer(g)
  box(0x5b929c,-.385,.51,.058,.336,.095,.112,.3)
  box(silver,-.369,.554,.058,.229,.049,.087,.3)
  box(ink,-.493,.558,.129,.029,.028,.028)
  for(const d of [-1,1])box(0x8aafaf,-.182,.551,.008+d*.048,.123,.04,.071,-d*.62)
  unlayer(g)
 })
 object(-21.24,-4.43,2,1.06,g=>{
  // Portable music stand with individual notes, a folded instrument case and violin.
  const x=-.395
  for(const side of [-1,1]){
   rod(ink,x,.302,0,x+side*.377,.035,.273,.066)
   box(brass,x+side*.377,.046,.273,.108,.056,.104)
  }
  rod(ink,x,.302,0,x,.04,-.413,.065)
  box(ink,x,.745,0,.079,1.39,.071)
  box(brass,x,.646,0,.111,.122,.097)
  box(wood,x,1.344,0,1.133,.747,.1,0,0,-.221)
  box(oak,x,.968,.121,1.17,.086,.25)
  for(const d of [-1,1]){
   const u=x+.245*d
   box(cream,u,1.36,.071,.466,.64,.043,0,0,-.221)
   for(let j=0;j<2;j++){
    for(let k=0;k<5;k++){
     const y=1.158+j*.258+k*.035,z=.102-(y-1.36)*.224
     box(0x86715b,u,y,z,.391,.012,.014)
    }
    for(let k=0;k<4;k++){
     const y=1.16+j*.258+(k*2+j+d+2)%4*.035,z=.114-(y-1.36)*.224
     box(ink,u-.16+k*.097,y,z,.049,.034,.016)
     box(ink,u-.138+k*.097,y+.041,z-.007,.012,.087,.012,0,0,-.221)
    }
   }
   box(brass,u,1.666,.012,.079,.101,.07)
  }
  box(shade,.522,.121,-.085,.699,.206,.761)
  box(wood,.522,.249,-.085,.736,.093,.781)
  box(brass,.517,.192,.311,.101,.104,.027)
  box(0x9e5433,.513,.544,.113,.427,.298,.195,0,0,-.212)
  box(0xa3512d,.513,.544,.113,.327,.379,.198,0,0,-.212)
  box(0xc6753d,.513,.544,.143,.404,.273,.177,0,0,-.212)
  box(0xc6753d,.513,.544,.143,.297,.356,.178,0,0,-.212)
  box(0xb96a34,.513,.731,.079,.264,.332,.182,0,0,-.212)
  box(0xb96a34,.513,.899,.029,.381,.214,.194,0,0,-.212)
  box(0xc77638,.513,.899,.039,.303,.284,.194,0,0,-.212)
  box(wood,.513,1.148,-.025,.086,.636,.084,0,0,-.212)
  box(ink,.513,1.003,.075,.081,.72,.056,0,0,-.212)
  box(wood,.513,1.473,-.098,.113,.177,.119,0,0,-.212)
  for(const d of [-1,1]){
   box(ink,.513+d*.09,1.465,-.092,.079,.073,.051)
   box(shade,.513+d*.089,.714,.19,.032,.132,.023,0,0,-.212)
   box(shade,.513+d*.105,.773,.18,.048,.037,.029)
   box(shade,.513+d*.073,.65,.2,.048,.037,.029)
  }
  box(ink,.513,.5,.243,.083,.163,.041)
  box(straw,.513,.617,.236,.154,.038,.051)
  rod(cream,.513,.526,.274,.513,1.42,.001,.018)
  rod(wood,.795,.315,.161,.797,1.52,-.18,.034)
  rod(cream,.795,.353,.2,.797,1.471,-.124,.02)
 })
 end()
 function anchorage(day){
  trough.visible=!!day?.fed;catchFish.visible=!!day?.caught
 }
 anchorage()
 function tick(t){
  if(!deck.visible)return
  const fed=trough.visible
  for(let i=0;i<heads.length;i++){
   const a=t*(i?2.11:2.65)+i*2.64
   heads[i].rotation.x=fed?.209+.038*sin(2*a):.026+.069*sin(a)+.142*Math.max(0,cos(a*.41))
   heads[i].rotation.y=.098*sin(a*.541)
   tails[i].rotation.z=.32*sin(a*2.12)
  }
  cork.position.y=-.696+sin(2.71*t)*.009
  cork.rotation.z=.166*sin(t*2.34)
 }
 function activate(scapa,walls){
  deck.visible=scapa
  if(scapa)walls.push(...bounds)
 }
 return {activate,tick,anchorage}
}

// The little masonry bed outside the music shop keeps a permanent footprint.
// The conifer, parcels, pennants, and warm lights only appear for the holidays.
export function townFest({T,box,cy,rod,section,end,layer,unlayer,wall,cutaways,marketFronts}){
 const x=-4.65,z=12.35,plant=section(x,z)
 wall(x,z,2.14,2.14)
 cy(0x92725c,0,.108,0,1.188,.211,12)
 cy(0xd2b696,0,.283,0,1.108,.219,12)
 cy(0x7f644e,0,.412,0,1.116,.059,12)
 cy(0xd7b790,0,.499,0,1.191,.153,12)
 cy(0x503c30,0,.563,0,1.047,.052,12)
 const flowers=layer(plant)
 for(let i=0;i<67;i++){
  const a=i*2.4,r=.91*Math.sqrt(i/67),y=.705+.203*(1-r)+.036*sin(a*3)
  box([0x245442,0x376244,0x4a793c][i%3],sin(a)*r,y-.132,cos(a)*r,.256,.293,.228,a)
  if(i%3)box([0xf6cd6d,0xb44339,0xedd196,0xfb8a74][i%4],sin(a)*r,y+.05,cos(a)*r,.105,.102,.11,a)
 }
 unlayer(plant)
 const snow=layer(plant)
 cy(0xdeddda,0,.59,0,1.045,.094,12)
 for(let i=0;i<12;i++)box(0xe6e9e4,sin(i*pi/6)*1.08,.577,cos(i*pi/6)*1.08,.396,.044,.179,i*pi/6)
 unlayer(plant)
 const fir=layer(plant),green=0x164031,amber=0xf8bd58,ivory=0xfff4ba
 const lanterns=[]
 box(wood,0,1.217,0,.31,1.26,.317)
 for(let i=0;i<8;i++){
  const h=1.31+i*.512,r=1.611-i*.174
  cy(i%2?0x204833:0x225b42,0,h+.321,0,r,.904,10,.46)
  for(let j=0;j<13;j++){
   const a=j*2*pi/13+i*.347,v=sin(a),w=cos(a),radius=r*(.915+.055*sin(j*4.32+i)),
         height=h+.069*sin(a*7),C=[green,0x2c6040,0x286947,0x276045][(i*7+j)%4]
   // Irregular stepped boughs, followed by hanging glass and gilded nuts.
   box(C,v*radius*.823,height,w*radius*.823,.53*r,.265+.12*r,.556*r,a,0,.23)
   box(C,v*radius*1.072,height-.083,w*radius*1.072,.271*r,.274,.272*r,a,0,.338)
   if((j+i)%4===2)box(0xe0e4d8,v*radius*.99,height+.072,w*radius*.99,.266*r,.059,.237*r,a,0,.239)
   if(j%2===0){
    const X=v*radius*1.262,Z=w*radius*1.262
    if((j+2*i)%6===2){
     box(0xf9dcaf,X,height-.012,Z,.098,.233,.098)
     box(amber,X,height-.127,Z,.138,.052,.138)
     lanterns.push([X,height+.141,Z])
    }else{
     const color=[0xbc3c2c,0xe5a040,0x9d2c2f,0xb3c7cf,0xffdb8a][(i*3+j)%5]
     box(brass,X,height-.161,Z,.061,.197,.061)
     box(color,X,height-.284,Z,.181,.191,.185,a,.238)
     box(cream,X-.041,height-.242,Z+.079,.052,.057,.043)
    }
   }
  }
 }
 // Openwork, eight-point brass star.
 rod(brass,0,5.36,0,0,5.764,0,.049)
 for(let i=0;i<16;i++){
  const pos=j=>[sin(j*pi/8)*(j%2?.154:j%4?.314:.446),5.878+cos(j*pi/8)*(j%2?.154:j%4?.314:.446),0]
  rod(amber,...pos(i),...pos(i+1),.073)
 }
 for(let d of [-1,1])box(amber,0,5.88,0,.205,.205,.144,0,d*.392)
 lanterns.push([0,5.878,.089],[0,5.878,-.089])
 for(let i=0;i<6;i++){
  const a=i*pi/3+.216,X=sin(a)*.718,Z=cos(a)*.718,w=.384+.112*sin(i*2),h=.332+.16*cos(i*2)
  const ribbon=i%2?0xb92e2b:0xffce75
  box([red,0xd3bc86,0x2a6259,0xf8d29d][i%4],X,.657+h/2,Z,w,h,.383,a)
  box(ribbon,X,.657+h/2,Z,.072,h+.023,.392,a)
  box(ribbon,X,.657+h/2,Z,w+.014,h+.018,.065,a)
 }
 // A single instanced, self-lit batch keeps all candle tips visible after sunset.
 const lights=new T.InstancedMesh(new T.BoxGeometry(.099,.159,.099),new T.MeshBasicMaterial({color:ivory}),lanterns.length)
 const mx=new T.Matrix4()
 lanterns.forEach((p,i)=>lights.setMatrixAt(i,mx.makeTranslation(...p)))
 fir.add(lights)
 unlayer(plant)
 const cutaway=[plant,x,z,1.951,6.32]
 cutaways.push(cutaway)
 end()
 // Keep each swag on its own shop, even when a facade is hidden by the camera.
 const trim=[]
 for(const house of marketFronts){
  const facade=layer(house)
  trim.push(facade)
  for(let j=0;j<36;j++){
   const y=2.395-.165*Math.abs(sin(j*pi/12)),u=-3.544+j*.2
   box(j%3?0x2e5635:0x204533,u,y,1.676,.237,.154,.179,.19)
   if(j%6===0){
    for(const side of [-1,1])box(red,u+side*.115,y,1.785,.184,.128,.094,0,side*.38)
    box(amber,u,y,1.831,.091,.106,.037)
   }else if(j%3===0)box(0xffd788,u,y-.108,1.712,.089,.14,.092)
  }
  unlayer(house);end()
 }
 const bunting=section(0,0)
 // Swags between the lamp posts for the turn of the year.
 for(let [X,U] of [[-18,-8],[-8,2],[17,29]]){
  const count=18,point=i=>[X+(U-X)*i/count,3.531-.693*sin(i*pi/count),6.98]
  for(let j=0;j<count;j++){
   rod(wood,...point(j),...point(j+1),.032)
   const [xx,h,zz]=point(j+.5),color=[0x86372e,cream,0x37596a,amber][j%4]
   for(let i=0;i<4;i++)box(color,xx,h-.059-.105*i,zz,.414-.091*i,.114,.042,.21*sin(j))
  }
 }
 end()
 let holidays=false
 function date(d){
  const turn=/12-31$|01-01$/.test(d)
  holidays=/12-2[45]$/.test(d)
  fir.visible=holidays
  for(const garland of trim)garland.visible=holidays
  bunting.visible=turn
  cutaway[4]=holidays?6.32:0
 }
 function season(winter){
  flowers.visible=!winter&&!holidays;snow.visible=winter||holidays
 }
 return {date,season}
}
