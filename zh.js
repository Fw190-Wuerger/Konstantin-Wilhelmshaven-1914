// Keep English identifiers and save data intact. Only translate visible interface text.
// Names of ships and composers are left in their original spelling where appropriate.
const raw = `Repair party|船厂抢修组
Nocturne in E-flat major|降 E 大调夜曲
Gymnopédie No. 1|金诺佩蒂第一曲
Before dawn|天亮以前
He asked to sleep.|他说想睡了。
Matthias von Rohdewald|马蒂亚斯·冯·罗德瓦尔德
Bahnhof · Königstraße|国王街 · 火车站
Roonstraße · Photo-Atelier|罗恩街 · 照相馆
Friedrich-Wilhelm-Platz|腓特烈·威廉广场
Adalbertstraße · Zeitung|阿达尔贝特街 · 报亭
Königstraße · Blumen|国王街 · 花店
Those days|那些日子
Iris size|眼珠大小
Engraved lens cap|刻字的黄铜镜头盖
Propelling pencil|自动铅笔
Nocturne record|夜曲唱片
Birthday photograph album|生日相册
Hand-knitted gloves|深蓝手织手套
Plush orca|小虎鲸玩偶
White shirt|白衬衫
Hands free|空手
Porcelain blossom brooch|瓷花胸针
Painted folding fan|手绘折扇
Copper maple leaf|红铜枫叶
Red wool scarf|红色羊毛围巾
Straw Christmas star|麦秆圣诞星
Lucky horseshoe|幸运马蹄铁
Birthday parcel|生日礼盒
Honeyed pear & quark|蜂蜜梨子配凝乳
Warm plum cake|热李子蛋糕
Baked apple with almonds|烤苹果配杏仁
Spiced milk|香料牛奶
Lemon barley water|柠檬大麦水
Linden blossom tea|椴花茶
Diary|日记本
Set pocket money (M)|修改随身金额（马克）
Set balance|确认金额
Enter an amount from 0 to 999 marks.|请输入 0 到 999 马克，最多两位小数。
Extra earnings go into reserve.|超过 999 马克的收入会自动存入备用金。
Pocket limit reached.|随身最多带 999 马克。
Historical references|历史参考资料
Walk to stand up|移动即可起身
Sideboard|餐具柜
Coffee urn|咖啡壶
Dining table|餐桌
Newspapers|报纸
Playing cards|纸牌
Bookshelf|书架
Reading chair|阅读座椅
Portholes|舷窗
Ship’s clock|舰上座钟
Wardroom lamps|餐厅吊灯
Officers’ dining room. Sideboard on the left, dining table in the middle, books and chairs on the right.|军官餐厅。左侧是餐具柜，中间是餐桌，右侧是书架和座椅。
Invite a fellow officer|邀请一位军官
Invite an acquaintance currently serving aboard your ship to join you in the wardroom.|邀请一位认识的、目前在本舰服役的军官来餐厅坐坐。
Shared a table in the wardroom.|在军官餐厅一起用餐。
No acquaintances from your present ship are available yet.|目前没有本舰的熟人可以邀请。
A meal together in the wardroom.|在军官餐厅一起吃饭。
White linen, china and silverware. The steward has laid the table for the next meal.|白色桌布、瓷盘和银餐具。事务兵已经为下一顿饭铺好了桌子。
Sit at the table|在餐桌旁坐下
Dismiss guest|结束相聚
The coffee urn is still warm. There is a small jug of milk beside the cups.|咖啡壶还热着。杯子旁边有一小壶牛奶。
Offer someone coffee|邀请别人喝咖啡
Plates, folded napkins and silverware are secured behind the cabinet doors.|瓷盘、叠好的餐巾和银餐具都收在柜门后面。
Help set the table|帮忙摆放餐具
Helped set the wardroom table.|帮忙摆好了军官餐厅的餐具。
The paper is folded beside the plates. Konstantin reads the shipping notices first.|报纸折好放在餐盘旁边。康斯塔丁先翻看航运方面的消息。
Read the newspaper|读报
Read the newspaper in the wardroom.|在军官餐厅读了报纸。
Write a note|记点东西
Made a note in the wardroom.|在军官餐厅记了一笔。
A deck of cards lies on the table. Play a short round without stakes.|桌上放着一副牌。随便玩上一小轮，不下注。
Konstantin turns over the card.|康斯塔丁翻开了牌。
Played cards in the wardroom.|在军官餐厅打了牌。
Played cards together.|一起打了牌。
Another round|再来一轮
Back to the wardroom|返回军官餐厅
A few volumes of poetry, histories and naval handbooks sit behind the shelf rail.|书架挡条后面摆着几本诗集、历史书和海军手册。
Read a book in the wardroom.|在军官餐厅读了会儿书。
The chair is fastened to the deck. It is a quiet place to wait between duties.|座椅固定在甲板上。两次值更之间可以在这里安静地坐会儿。
Sit in the armchair|坐到扶手椅上
Rest for ten minutes|休息十分钟
Light from the sea moves across the brass rim and the varnished panels.|海面反射的光在黄铜窗沿和漆过的木板上晃动。
Watched the water from the wardroom.|在军官餐厅望了会儿海。
Checked the wardroom clock.|看了看军官餐厅的座钟。
Switch on the lamps|开灯
Switch off the lamps|关灯
The wardroom is a period-inspired composite, not a verified room plan of your individual ship.|军官餐厅参照同时期的照片绘制，并非对当前舰艇内部的精确复原。
SMS Lübeck · wardroom photograph, 1905|吕贝克号 · 军官餐厅照片（1905年）
Imperial German Navy · officer’s mess, c.1914 (location uncertain)|德意志帝国海军 · 约1914年的军官餐厅照片（地点未确定）
Entered the wardroom.|进了军官餐厅。
Room|舱室
West pier photographed.|拍下了西码头。
East pier photographed.|拍下了东码头。
Breakfast 06:00–11:00|早餐 06:00–11:00
Lunch 11:00–17:00|午餐 11:00–17:00
Dinner 17:00–22:00|晚餐 17:00–22:00
Music|音乐
Coffee|咖啡
Story|剧情
Eat or pack|吃掉或打包
Morse|莫尔斯电码
Day|日
SMS|SMS
Take the tram|搭乘电车
Market square|集市广场
A table by the window|窗边的桌子
English|English
Visiting|来访中
Wilhelmshaven · Konstantin’s Shore Leave 1914–1919|威廉港 · 康斯塔丁的岸上时光 1914–1919
Solo|单人
Take turns|轮流进行
Listen & guess|听音猜曲
His turn|轮到他
Your turn|轮到你
Pairs|配对
Turns|回合
Best|最佳成绩
the two cups|两只咖啡杯
the bridge|大桥
the crane|起重机
Served|已上桌
In town|在城里
From the ship|从舰上来
Konstantin’s reaction|康斯塔丁的反应
Continue story|继续剧情
Purchase|购物
Received payment|收到款项
A warm drink|一杯热饮
Your harbour photograph|你的港口照片
Harbour photograph|港口照片
West|西边
East|东边
Last 10|最近十张
Sound is off|声音已关闭
View|查看
Sketch|素描
sitting on bunk|坐在床沿
Jade|亚德河口
Aboard Seydlitz|塞德利茨号上
An evening visitor|晚间来客
Flag lieutenant|旗舰副官
Cancel walk|取消散步
Right|右
Left|左
Music seller|音乐商店店主
Delivered|已送达
Deliver|送货
Poor visibility|能见度较低
Wet paving|路面湿滑
Snow flurries|零星飘雪
Normal visibility|能见度正常
Space|空格键
Torpedo course|鱼雷课程
Fleet Review|阅舰式
Danzig|但泽
Kiel|基尔
Seydlitz|塞德利茨号
Lützow|吕佐夫号
König|国王号
Stettin|斯德丁号
Iron Cross II|二级铁十字勋章
Iron Cross I|一级铁十字勋章
Low spirits|情绪低落
Ignore this period’s effects|忽略这段时期的影响
at a candlelit table overlooking the water|坐在能望见海面、点着蜡烛的桌边
Books|书籍
Visiting today|今日来访
Possible leave|可能有岸上假期
Duty|值更与工作
A walk|散步
Art|绘画
Food|食物
Rest|休息
Wireless|无线电
Hello|问候
Chat|闲聊
Unknown|其他话题
Moustache|胡子
Answer|回答
By the window|窗边
Pencil|铅笔
Sketched|画了素描
Free sketch|自由绘画
Saved locally|已保存在本机
Eraser|橡皮
Blue ink|蓝墨水
Hagedorn|哈格多恩
service assessments|任职资料
pre-war photograph|战前照片
configuration drawing, May 1916 (Alexpl)|1916年5月构型图（Alexpl）
Derfflinger class|德弗林格尔级
construction & trials, Gedanopedia|建造与试航（Gedanopedia）
survey of König|国王号调查资料
fact sheet|基本资料
service chronology|服役时间线
Red|红
Blue|蓝
Yellow|黄
Green|绿
Coffee?|喝咖啡吗？
Australian War Memorial · Officer’s frock coat REL/00142.001|澳大利亚战争纪念馆 · 军官礼服长外套 REL/00142.001
Neudeck & Schröder · Das kleine Buch von der Marine (1911)|诺伊德克与施勒德 ·《海军小百科》（1911）
Naval History and Heritage Command · Seydlitz NH 46838|美国海军历史与遗产司令部 · 塞德利茨号 NH 46838
Marineschule Mürwik archive · Egidy portrait, 1917|米尔维克海军学校档案 · 埃吉迪肖像（1917）
Marineschule Mürwik|米尔维克海军学校
Speziallehrgänge|专业训练课程
F.T.-Lehrgang|无线电报课程
III. Geschwader|第三战列分舰队
Flaggleutnant|旗舰副官
Vorläufige Reichsmarine|临时国家海军
Torpedoschule|鱼雷学校
3. Torpedoboots-Halbflottille|第3鱼雷艇半支队
Chef|指挥官
Reichswehrministerium|国防部
Führergehilfenausbildung|参谋训练
Admiralstabsoffizier|海军参谋军官
1. Admiralstabsoffizier|第一海军参谋军官
2. Admiralstabsoffizier|第二海军参谋军官
Flottenkommando|舰队司令部
Marinegruppenkommando West|西部海军集群司令部
Admiral Hipper|希佩尔海军上将号
Ein Eintrag|一条记录
Funkentelegraphie|无线电报
Auf der Lützow|在吕佐夫号上
Aus Bremen|来自不来梅
Wiedersehen|重逢
Flottenchef|舰队司令
Selected|已选
pier photographed.|码头已拍照。
“I recognise your step now, Falkensee.”|“法尔肯西，我现在已经认得你的脚步声了。”
“By now I can tell from your face whether I ought to look at the watch book again, Falkensee.”|“法尔肯西，现在光看你那张脸，我就知道值更簿是不是还得再看一遍。”
“I recognise your step even with my face in the newspaper now.”|“现在就算我在看报纸，也听得出是你来了。”
“Is — that so?”|“是——这样吗？”
“Is — that so, then?”|“是——这样嘛？”
“Quite. There is no need to hurry.”|“正是。不必走得太急。”
“Most of the time, at least.”|“至少大多数时候是这样。”
“Most of the others walk a little faster.”|“其他人大多走得比你快一点。”
A familiar inflection|熟悉的语调
A small exchange between familiar faces.|熟人之间的一段小插曲。
The clock makes a soft click. Later, Konstantin can tell who is coming by the footfall in the passage. Some evenings, there is nothing in particular to discuss.|座钟轻轻响了一声。后来，康斯塔丁光凭走廊里的脚步声就能认出来人。有几个晚上，两人倒也没有什么话要说。
Two soft knocks. The officer has had a difficult day. He stays at the threshold with his cap in his hand.|门上响了两下轻轻的敲门声。那位军官今天不太顺利，拿着帽子站在门口。
He stirs his coffee. The spoon touches the rim twice. For the first time since his transfer, he leaves his papers unopened through breakfast.|他搅了搅咖啡。勺子碰了两下杯沿。调任以来，他第一次在吃早饭时没翻开随身带的文件。
In the wardroom, a familiar voice asks the steward for another jug. Konstantin stops beside an empty chair.|军官餐厅里，一个熟悉的声音叫事务兵再拿壶牛奶。康斯塔丁在一把空椅子旁停了下来。
He loses. No one takes the cards out of his hands this time. He finishes his piece of cake and listens. Back aboard Lützow, two neatly folded sheets change hands.|他输了。这次倒没有人把牌从他手里拿走。他吃完蛋糕，听着另外几个人说话。回到吕佐夫号上，他接过两张折得整整齐齐的纸。
Three men have finished a round of Skat. The dealer slides ten cards across the table to Konstantin. A piece of cream cake waits on the saucer beside him.|三个人刚打完一局斯卡特牌。发牌的人把十张牌滑到康斯塔丁面前。他手边的碟子里还放着一块奶油蛋糕。
“Today I have no particular reason to come.”|“今天也没什么事，就是过来一趟。”
“For now, I’d just like to sit here.”|“暂时就想在这儿坐一会儿。”
“Please do. I missed the beginning.”|“麻烦了。开头那段我没听到。”
“I made a mistake today. May I stay here for a moment?”|“我今天出了点差错。能在这儿待会儿吗？”
“The seat next to me is free.”|“我旁边还有个空位。”
“Really? You haven’t even stirred it yet.”|“真的？你还没搅呢。”
“On Lützow you needed the whole jug every time.”|“在吕佐夫号上的时候，你每次都得用一整壶。”
“More milk for that gentleman, please. The little jug won’t be enough.”|“请给那位先生再拿些牛奶。小奶壶可不够。”
“For the beginners. You’re giving the second lesson tomorrow.”|“给初学者的。明天第二堂课由你来讲。”
“Good. Play the card before you change your mind.”|“好。趁你还没改主意，把牌出掉。”
“The jack? Always. In this game, at least.”|“J？是主牌。至少这局是。”
“Your hand, Falkensee. This time you’ll play the whole round.”|“法尔肯西，你的牌。这次把整轮打完。”
He sits down.|他坐了下来。
“That’s all right.”|“没关系。”
“I’m listening.”|“我在听。”
“Sit down. Turn the record over?”|“坐吧。唱片翻面？”
“All right.”|“好。”
“Enough. Thank you.”|“够了，谢谢。”
“You still remember?”|“您还记得？”
“Both exercises?”|“两项练习？”
“I’ll try it on my own.”|“我自己试试。”
“Still trump?”|“还是主牌？”
“Thank you. Run along before someone finds you more work.”|“谢谢。趁还没人给你找别的活儿，快去吧。”
“All signed, sir.”|“全部签好了，少校。”
“Do you draw, Falkensee? Look at the shape of that cloud. Almost an airship.”|“法尔肯西，你画画？看看那朵云的形状。像个飞艇。”
“At last, a man who can tell port from starboard.”|“总算有个分得清左舷和右舷的人了。”
He presses the tip back into place. “That stays between us.”|他把翘起的那头重新按好。“这事就你我知道。”
“Your moustache. It’s coming off.”|“胡子。快掉了。”
“What about my left side?”|“我左边怎么了？”
“Your left side, sir.”|“左边，少校。”
“Falkensee. The watch book, if you please.”|“法尔肯西，麻烦把值更簿拿来。”
“The launch is ready, sir.”|“交通艇已准备就绪，长官。”
Raise your cup|举杯
He lifts his cup a little.|他稍稍举起杯子。
“Good day, Herr Kapitän.”|“日安，舰长。”
“Anything else today?”|“今天还有别的点心吗？”
“No hurry.”|“不急。”
“Know this one?”|“这首您听过？”
“Here, have a look.”|“给您看看。”
He looks up and waits.|他抬起眼睛，等着对方继续说。
He lowers his eyes. “May I stay?”|他垂下眼睛。“能再待会儿吗？”
“Stay a while, if you like.”|“想待的话，就再坐一会儿吧。”
The corners of his mouth lift.|他嘴角稍稍扬了一下。
“I just fell asleep.”|“睡着了嘛。”
“Bremen?”|“不来梅的？”
“The crane.”|“起重机。”
“Leave it as it is.”|“就这样。”
“Puff pastry?”|“酥皮点心？”
“Stay a moment?”|“能待会儿吗？”
Seasonal cap cover (automatic)|按季节自动换帽顶
Automatic cap covers are white from 30 April through 30 September, dark blue otherwise. You can choose a different cap at any time. White trousers are summer wear.|每年4月30日至9月30日自动换白顶帽，其余时间为深蓝顶帽。也可以随时手动换帽。白裤为夏季服装。
Settings|设置
Interface & language|界面与语言
Game language|游戏语言
German dialogue stays German. The translation underneath follows the selected language where available.|角色说话仍然使用德语，下方译文随游戏语言切换。
Interface colours|界面配色
Panel colour|面板颜色
Border / accent colour|边框与强调色
Detail text colour|辅助颜色
Restore detail text colour|恢复辅助文字原色
Icon style|图标样式
Muted|低饱和
Dark ink|深色
Original colours|原始配色
Text size|文字大小
Reset interface|恢复默认界面
Graphite|石墨灰
Midnight navy|深海蓝
Warm walnut|胡桃木
Bottle green|墨绿
Done|完成
Close|关闭
Back|返回
Cancel|取消
Resume|继续游戏
Continue|继续
Leave|离开
Konstantin|康斯塔丁
Konstantin Leopold von Falkensee|康斯塔丁·利奥波德·冯·法尔肯西
Wilhelmshaven|威廉港
Grosser Hafen|大港
Harbour map|港口地图
Map|地图
Journal|日志
Shore journal|岸上日志
Satchel|随身包
Camera|相机
Piano|钢琴
Move|移动
Run|跑步
Interact|互动
Rotate|转动视角
Character stats|角色状态
Mood|心情
Energy|精力
Character dossier|个人档案
Personal dossier|个人档案
Service & memories|服役与回忆
Full-length portrait|全身立绘
Full portrait|全身立绘
Expressions|表情
Change expression|调整表情
Respond with an expression|用表情回应
Answer with a look|用眼神回应
React|做个表情
Respond|回应
Expression saved|表情已保存
Reset|重置
Calm|平静
Happy|开心
Sad|忧伤
Shy|害羞
Tired|疲惫
Focused|专注
Angry|生气
Surprised|惊讶
Pretend to cry|装哭
Eyes|眼睛
Eyebrows|眉毛
Mouth|嘴形
Blush|脸红
Tears|眼泪
Smile|笑容
Look away|移开视线
Keep a straight face|一本正经
Try another look|换个表情
Give him a small smile|微微一笑
Back to conversation|继续对话
Achievements|成就
Achievement|成就解锁
All|全部
Easy|简单
Hard|困难
Hidden|隐藏
From the kitchen|厨房里的新品
Ask the proprietor about her latest pastries.|向店长打听今天的新点心。
A slice, please|来一块吧
Buy a Pearl Cake at Café Möwe.|在海鸥咖啡馆买一块珍珠蛋糕。
The last pearl|最后一颗珍珠
Have Konstantin eat a slice.|让康斯塔丁吃一块珍珠蛋糕。
Along the quay|沿码头漫步
Walk 100 metres.|步行一百米。
A familiar step|熟悉的脚步声
Make friends with the dachshund.|和腊肠狗成为朋友。
First print|第一张照片
Save a photograph.|保存一张照片。
The usual|还是老样子
Eat three slices to unlock a café set.|吃三块珍珠蛋糕，解锁常点套餐。
A dozen to go|来一打
Buy twelve slices of Pearl Cake in total.|累计购买十二块珍珠蛋糕。
Room for dessert|甜点总有位置
Eat ten slices of Pearl Cake.|累计吃十块珍珠蛋糕。
Three gangways|三艘舰
Board Seydlitz, Lützow and König.|登上塞德利茨号、吕佐夫号和国王号。
In good order|井井有条
Claim three completed day plans.|领取三次日程奖励。
In confidence|值得信赖
Reach 40 trust with one friend.|与一位朋友的信任达到40。
A private collection|私人收藏
Unlock six gallery scenes.|解锁六张特殊CG。
A secret to discover.|还有秘密等你发现。
My lips are sealed|守口如瓶
A perfect match|心有灵犀
Two forks|两把叉子
Evening on the terrace|露台上的傍晚
Mother of pearl|珍珠蛋糕常客
Keep Hagedorn’s secret.|替哈格多恩保守秘密。
Find all six pairs at the café.|在咖啡馆找齐六组对子。
Share a Pearl Cake and finish your portion.|与他人分享珍珠蛋糕，并吃完自己那份。
Eat Pearl Cake on the terrace after 18:00.|18点后在露台吃珍珠蛋糕。
Eat twenty-five slices of Pearl Cake.|累计吃二十五块珍珠蛋糕。
CG Gallery|CG画廊
Acquaintances|人际关系
Shore invitations|岸上邀约
Pocket ledger|随身账本
Harbour weather|港口天气
Harbour moments|港口日常
Harbour moment|港口日常
New harbour moment|有新的日常
New moment|新日常
Day plan|今日日程
Close day plan|关闭日程
Sketchbook|素描本
Read today’s entries|查看今天的记录
Photo album|相册
Logbook|航海日志
Back to journal|返回日志
Back to character|返回角色
Inspect uniform|查看制服
Officer’s uniform|军官制服
Summer peaked cap|夏季大檐帽
Am Hafen · Grocer|港湾杂货行
Naval frock coat|海军公服
Officer’s belt & sabre|军官腰带与佩刀
Cap badge|帽徽
Front|正面
Profile|侧面
Visit the wardrobe|去更衣室
Uniform wardrobe|军服衣柜
Kleiderkammer|更衣室
Coat|上衣
Headwear|帽子
Trousers|裤子
Equipment|配件
Frock coat|公服（Rock）
Short naval jacket|短夹克（Jackett）
White-covered cap|白顶帽
Blue cap|深色顶帽
Bareheaded|不戴帽
Dark blue wool|深蓝呢裤
White summer trousers|白色夏季裤
Without belt|不戴腰带
Silver-white belt|银白色腰带
Belt and sheathed sabre|腰带与入鞘海军刀
Shipboard|舰上常服
Wear this uniform|穿这套
View standing portrait|查看全身立绘
Apply|应用
Apply & view|应用并查看
Choose individual pieces or start with a set.|可以单独搭配，也可以先挑一整套。
Open satchel|打开随身包
Personal effects|随身物品
Put away|收起来
Carry this on your walk|拿在手里
Save portrait|保存立绘
Back to portrait|返回立绘
View photographs|查看照片
Pocket camera|袖珍相机
Keep photograph|保留照片
View album|查看相册
Discard|丢弃
Take photograph|拍照
Take a photograph|拍张照片
Previous|上一张
Next|下一张
Save image|保存图片
Remove print|移除照片
Noon|正午
Midnight|午夜
Dawn|黎明
Sunset|日落
Time of day|时间
Set time|设置时间
Set the time|设置时间
Set date|设置日期
Calendar date|日期
Date|日期
Return to daylight|回到白天
Wait one hour|等一小时
Next afternoon|次日下午
Choose a chapter|选择时间段
Choose another date|选择其他日期
Next posting|下一段服役
Back to the clock|返回时钟
Keep chapter effects|保留剧情影响
Ignore this period|忽略这段时期的影响
Disable story effects|关闭剧情影响
Passage options|航行选项
Scene filters|场景滤镜
Story effects|剧情影响
Sound effects|音效
Story tint|剧情色调
Natural|自然
Honey light|暖阳
Sea glass|海色
Faded print|褪色印相
Lantern|灯下
Blue hour|蓝调时刻
Silver plate|银盐相片
Old cinema|老电影
Strength|强度
Exposure|曝光
Reset colours|重置滤镜
Zoom out|缩小视角
Zoom in|放大视角
Reset view|重置视角
Return to the quay|回到码头
Historical notes|历史资料
Reset hidden collectible|重置隐藏收藏物
Reset hidden collectible?|重置隐藏收藏物？
Return the collectible|将收藏物放回原处
Hidden collectible reset.|隐藏收藏物已重置。
Collected|已收集
Available|可获得
Start a new walk|开始新游戏
New walk?|重新开始？
Keep playing|保留进度
Clear and restart|清空并重开
Back to settings|返回设置
Walk cancelled|已取消行走
Progress saves automatically in this browser.|游戏进度会自动保存在当前浏览器。
Storage unavailable. Progress lasts for this session.|浏览器无法存档，本次进度仅暂时保留。
This clears the current walk, including your photographs, journal and achievements.|这会清空当前存档，包括照片、日志和成就。
Only this hidden discovery will be returned to the world. Your other items, money, relationships and journal stay unchanged.|只重置这件隐藏物品，其他物品、钱、关系和日志均不受影响。
Café Möwe|海鸥咖啡馆
CAFÉ MÖWE|海鸥咖啡馆
Café Möwe · Terrace|海鸥咖啡馆 · 露台
Café terrace|咖啡馆露台
Café dachshund|咖啡馆的腊肠狗
The café dachshund|咖啡馆的腊肠狗
Café proprietor|咖啡馆店长
Waitress|女招待
Speak to the proprietor|和店长聊聊
Speak to the owner|和店长聊聊
New pastry available at Café Möwe.|咖啡馆的菜单里有新蛋糕了。
The proprietor added her Pearl Cake to the menu.|店长将珍珠蛋糕加进了菜单。
Go to Café Möwe|去海鸥咖啡馆
Go inside|进店
Sit outside at the terrace|去露台坐坐
Sit at the outdoor table|坐在露天餐桌旁
Order at the outdoor table|在露台点单
Order at table|点单
Outdoor table|露天餐桌
Outdoor dining|露天用餐
Takeaway menu|外带菜单
Order several|可以点多份
Invite someone|邀请一位朋友
Table for two|两人桌
Invite for coffee|邀请喝咖啡
Invite him for coffee|请他喝咖啡
Invite the First Wireless Officer|邀请第一无线电官
Invite Captain von Egidy|邀请埃吉迪舰长
Invite Max Hagedorn|邀请马克斯·哈格多恩
Ask for a dog biscuit|找店长要块狗饼干
Ask the waitress for a dog biscuit|找店长要块狗饼干
Free|免费
Sit down|坐下
Stand up|起身
Sit up|坐起来
Stay for a while|再坐一会儿
Stay a little longer|再待一会儿
Stay a moment|稍微待一会儿
Leave café|离开咖啡馆
Leave the café?|要离开咖啡馆吗？
Leave without finishing|不吃完就走
Return to the table|回到桌旁
Back to the table|回到桌旁
Your order|查看订单
Order|点单
Menu|菜单
Order again|再点一些
Place order|下单
Separate bills|各付各的
Pay|付款
Paid|已支付
Drink together|一起喝
Take a sip|喝一口
Eat pearl cake|吃珍珠蛋糕
Next round|下一份
Finish drinks|喝完饮料
The usual · Pearl Cake & milky coffee|常点套餐 · 珍珠蛋糕配牛奶咖啡
The usual is available inside Café Möwe.|海鸥咖啡馆现已提供常点套餐。
Pearl Cake|珍珠蛋糕
Cream cake|奶油蛋糕
Apple tart|苹果挞
Mille-feuille|千层酥
Chocolate cake|巧克力蛋糕
Coffee with extra milk|多加牛奶的咖啡
Coffee with milk|牛奶咖啡
Black coffee|黑咖啡
Hot chocolate|热巧克力
Tea with cream|奶油红茶
Milk chocolate|牛奶巧克力
Water|水
No dessert|不点甜点
Fish sandwich|鱼肉三明治
Fish with buttered potatoes|鱼配黄油土豆
Smoked herring|烟熏鲱鱼
Brown bread & butter|黑面包配黄油
At the counter|柜台
Kaffee & Kuchen|咖啡与点心
Have one now|先吃一份
Pack the rest|其余打包
Pack everything|全部打包
Included|已包含
Wardroom service|军官餐厅供应
Purse|钱包
Off|关
On|开
Back on deck|返回甲板
Konstantin’s cabin|康斯塔丁的舱室
Enter Konstantin’s cabin|进入康斯塔丁的舱室
Cabin|舱室
Below deck|甲板下
Bunk|床铺
Writing desk|书桌
Gramophone|留声机
Porthole|舷窗
Books & stamps|书籍与邮票
Lamp|台灯
Framed print|相框
Back to the cabin|回到舱室
Sit on the bunk|坐在床边
Lie down|躺下
Take a nap|小睡一会儿
Sleep until morning|睡到早晨
Sit at the desk|坐在书桌前
Read the unfinished letter|读那封还没写完的信
Square the papers|整理桌上的纸
Drink coffee with milk|喝牛奶咖啡
Look through the stamps|翻翻邮票
Look at the photograph album|翻看相册
Read a few pages|看几页书
Watch the water|看会儿海
By Lamplight|灯下
Asleep…|睡着了……
The blanket is warm.|被子暖暖的。
A faded burgundy blanket is folded back from the pillow.|褪色的酒红色毯子叠在枕边。
The letter lies under his pencil, beside a cup of coffee.|那封信压在铅笔下，旁边是一杯咖啡。
He taps the corners twice against the desk.|他拿起那叠纸，在桌沿轻轻磕了两下。
The cup has gone lukewarm. He takes another sip.|咖啡已经有点凉了。他又喝了一口。
He keeps his place with a postcard from Bremen.|他用一张不来梅的明信片夹住刚读到的那页。
The lamp is lit.|台灯亮了。
He turns out the lamp.|他把台灯关了。
Ten minutes pass at the porthole.|在舷窗边待了十分钟。
Move closer or choose an object below.|走近一点，或点下面的物件。
Walk with WASD or tap the floor. Tap an object to use it.|用 WASD 或点击地面走动，点击物件即可互动。
Walk with WASD or tap the floor. Tap the table for a seat.|用 WASD 或点击地面走动，点餐桌就能坐下。
Tap the counter to order or the floor to walk around.|点柜台点单，也可以点地面起来走走。
Your drinks are ready. Tap a cup to take a sip.|饮料上来了，点杯子就能喝。
A table for two by the window. Tap the counter to order.|靠窗的双人桌。点击柜台点单。
There is a small table beside the café door. Order coffee or a pastry and take your time with the harbour view.|咖啡馆门口有张小桌子，点杯咖啡或者一块蛋糕，慢慢看港口的风景。
Tap a dish to choose it. Use + and − for more servings or a mix. Up to six rounds, with water for any empty cup.|点菜名可直接选择，用加减号调整份数。最多点六轮，没点饮料的那份会配水。
He saves the last pearl for the last forkful of cream.|他把最后一颗珍珠留到了最后一口奶油。
The waiter now knows his usual. Look for it on the menu.|店长已经记住他平时都点什么了。下次菜单里可以直接点套餐。
Programme|曲目单
Pause|暂停
Play music|播放音乐
Pause music|暂停音乐
Next piece|下一曲
Piano in the café|咖啡馆里的钢琴
Table games|桌面小游戏
This afternoon at Café Möwe|海鸥咖啡馆 · 午后曲目
The piano by the wall.|墙边的那架钢琴。
Performances and licences|演奏录音与版权说明
Find the pairs|翻牌配对
Name that piece|猜曲子
Listen to a piece|听一段曲子
Another piece|换一首
Play from the beginning|从头播放
Picture pairs|图案配对
Deal again|重新发牌
Sketch the two cups|画下两个杯子
Sketch the table|画下餐桌
Ask about the music|聊聊音乐
Ask him to sit for a sketch|请他当会儿模特
Share your dessert|分他一点甜点
Open the sketchbook|打开素描本
Take out the sketchbook|拿出素描本
Take a seat together|一起坐下
Play a table game|玩个桌面游戏
First Wireless Officer|第一无线电官
Max Hagedorn|马克斯·哈格多恩
Moritz von Egidy|莫里茨·冯·埃吉迪
Captain von Egidy|埃吉迪舰长
Duty sailor|值更水兵
Dock worker|码头工人
Fishmonger|鱼贩
Piano seller|钢琴店店员
Bookseller|书店店员
Newsagent|报刊亭老板
Postcard seller|明信片摊主
Conductor|乘务员
Coxswain|舵手
Ask a question|问个问题
Ask another question|再问一个
Ask|询问
Chat a little|聊一聊
Talk|对话
Keep talking|继续聊
Give a gift|送个礼物
Take your leave|告辞
Perhaps later|下次吧
Walk together|一起散步
Walk with me|陪我走走
Hold hands|牵手
Keep walking|继续走
Part ways|各走各的
Parted ways.|已分开。
Meet on the quay|在码头见面
Find on duty|去找他
Send an invitation|发出邀约
Back to invitations|返回邀约
Go to possible leave|前往可休假日期
Back to acquaintances|返回人际关系
Find|寻找
Check shore leave|查看休假情况
Memories|回忆
Let the moment pass|略过这件事
Decide later|以后再说
Quayside bench|码头长椅
Garden bench|花园长椅
Fish market bench|鱼市长椅
East pier bench|东栈桥长椅
Shipyard bench|船厂长椅
Square bench|广场长椅
Rest for twenty minutes|休息二十分钟
Watch the harbour until sunset|看港口直到日落
Eat milk chocolate|吃牛奶巧克力
Close menu|关闭菜单
Fish market|鱼市
Fischmarkt|鱼市
The morning catch|今早的渔获
Kaiser Wilhelm Bridge|威廉皇帝桥
West pier|西栈桥
East pier|东栈桥
Imperial post office|帝国邮局
Newsstand|报刊亭
Music shop|乐器店
Shipyard crane|船厂起重机
Steam launch|蒸汽交通艇
Bookshop|书店
Postcard stall|明信片摊
Tram stop|电车站
Hotel zur Jade|亚德旅店
Souvenir shop|纪念品店
Konditorei|糕点店
Harbour railway|港口铁路
Old Quarter|老城区
Shipyard|船厂
Forecastle|艏楼
Quarterdeck|后甲板
Upper deck|上甲板
Choose a stop to walk there. Move manually to cancel.|选一个地点即可自动前往，也可以手动走路随时取消。
Choose a point on the promenade.|请选一个能走到的地方。
Go aboard|登舰
Stay aboard|留在舰上
Go ashore|上岸
Stay ashore|留在岸上
Deck plan|甲板平面图
Inspect ship in 3D|查看舰船模型
Gangway|舷梯
Ship’s bell|舰钟
Ring the bell|敲舰钟
Check the time|看时间
Anchor chains|锚链
Sketch the links|画下锚链
Weather station|气象观测处
Enter a weather observation|记录气象观测
Read the log|读日志
Aft binoculars|艉部望远镜
Ship’s boats|舰载小艇
Inspect the canvas covers|检查帆布罩
Signal station|信号台
Signal lockers|信号旗柜
Take a look around|四处看看
Go to the chart room|前往海图室
Navigation bridge|舰桥
Look to port|看向左舷
Look to starboard|看向右舷
Check the bridge clock|查看舰桥时钟
Open chart room|进入海图室
Find the captain|去见舰长
Wardroom|军官餐厅
Wardroom menu|军官餐厅菜单
Offiziermesse|军官餐厅
Walk to the wardroom|去军官餐厅
Take a sandwich for later|带一个三明治
Carry a cup|拿杯子
Wireless practice|无线电练习
Wireless station|无线电室
Check the station log|查看电报日志
Find the First Wireless Officer|去找第一无线电官
Bring him a cup of coffee|给他带杯咖啡
Join him|过去陪他
Return to the walk|继续散步
Walk to the First Wireless Officer|走去第一无线电官身边
Walk to the sailor|走去水兵身边
Nod and take the slip|点头，接过纸条
Find the duty sailor|去找值更水兵
After gallery|舰艉走廊
Sketch the wake|画下舰艉航迹
Lean on the rail|靠在栏杆上
Engine-room skylight|机舱天窗
Listen and write in the log|听一听，记入日志
Quartermaster’s desk|舵手值班桌
Sign for the round|签到
Walk to the bridge|前往舰桥
Service record|服役履历
Return the watch book|归还值更日志
Take a break|休息一下
Point out the loose end|指出翘起来的地方
Watch the clouds|看看云
Skip to shore|跳过航行，到下次靠岸
Rewind to shore|回到可上岸的日期
Fish market menu|鱼市菜单
Go to the postcard stall|去明信片摊
Find a stamp|找张邮票
Play the piano|弹钢琴
Visit the bookshop|去书店
Read by the window|在窗边读书
Photograph the bridge|给桥拍照
Look through the telescope|用望远镜看看
Go to the railway platform|去火车站台
Find a stamp|找张邮票
Wait until breakfast|等到早餐时间
Breakfast|早餐
Lunch|午餐
Dinner|晚餐
Invite a guest|请一位客人
Dine alone|自己吃
Serve the order|上菜
Stay for a conversation|再聊会儿
Order another course|再点一道菜
Leave the table|离席
Leave the dining room|离开餐厅
Pack in a paper box|用纸盒打包
Andenken|纪念品
Open gift box|打开礼品盒
A little gift|小礼物
Visit the souvenir shop|去纪念品店
Back to the shop|返回店铺
Prints & posters|版画与海报
Browse the shelves|看看书架
Buchhandlung|书店
Read for a while|读会儿书
Manage cabin wall|布置舱室墙面
Back to books|返回书架
Cabin wall|舱室墙面
Hang imported picture|挂上导入的图片
Forget imported picture|移除导入的图片
Original sailboat|原来的帆船画
Shop for prints|去买挂画
Watch the train depart|目送火车离站
Return to the tram stop|返回电车站
Stay by the rail|在轨道边待一会儿
Scratch his ears|挠挠耳朵
Offer your hand|把手伸过去
Fetch the ball|扔球玩
Give a biscuit|喂块饼干
Let him nap|让它睡会儿
Step back|退开
Harbour errands|港口差事
Put in reserve|存起来
Withdraw|取出
Not enough marks.|马克不够了。
Delivery collected|已取到货物
Hand over the delivery|交付货物
Return to the harbour|返回港口
Go|前往
Change|更换
Replay motion|重播动画
Undo|撤销
New page|新建一页
Close book|合上本子
Upright piano|立式钢琴
Archive date|档案日期
Jump to date|跳转日期
Follow world date|跟随游戏日期
Next record|下一条履历
Advance date|推进日期
Archive complete|档案已全部解锁
Record as of|档案截至
Wesen · Temperament|性格
Alltag · Interests|日常与爱好
Die frühen Jahre · Early life|早年经历
Dienstlaufbahn · Service record|服役履历
No naval record at this date.|此时还没有海军服役记录。
Later entries remain sealed until their date.|之后的记录将在对应日期解锁。
Source: KLvF 1911–1944, author’s original-character record. This is an alternate fictional career, not a historical biography.|来源：KLvF 1911–1944，作者的原创人物档案。这是虚构履历，并非历史真人传记。
Quiet, reserved and serious; observant rather than deliberately mysterious. He often answers with a glance or a gesture. In everyday life he moves slowly, looks sleepy, and can be gentle, playful or extremely shy. On duty his reactions are quick and precise. His manners are formal and considerate.|寡言，内敛，做事认真。善于观察，但并不刻意装得神秘。他经常以眼神或动作代替语言。平时行动比较慢，常是一副没睡醒的样子，有时温和、俏皮，也会非常害羞。但进入工作状态后反应迅速，判断准确。对人有礼，做事考虑得很周到。
Autumn walks, photography, stamps and souvenirs, piano and melancholic music, quiet cafés, books, and afternoon tea. His favourite is the Pearl Cake at Café Möwe. He likes mille-feuille, cream cake, caramel, butter-fried sole, creamy potatoes, East Frisian tea with cream and coffee with plenty of milk.|喜欢秋天散步、摄影、收集邮票和纪念品、弹钢琴、偏忧郁的音乐、安静的咖啡馆、看书和喝下午茶。最喜欢海鸥咖啡馆的珍珠蛋糕。爱吃奶油千层酥、奶油蛋糕、焦糖、黄油煎鳎鱼和奶油土豆，红茶里加奶油，咖啡里加很多牛奶。
His favourite is the Pearl Cake at Café Möwe.|最喜欢海鸥咖啡馆的珍珠蛋糕。
Interwar notes also recall his interest in jazz and learning the trumpet.|战间期还开始接触爵士乐，学过小号。
Born into an old Prussian family in Potsdam; lost his mother young. His father served in the army. He spent several childhood years in Madrid, then moved to Schwachhausen, Bremen, where walks in parks and cafés became fond memories.|出生于波茨坦一个古老的普鲁士家族，幼年丧母，父亲在陆军服役。童年有几年在马德里生活，之后迁到不来梅的施瓦赫豪森。公园里散步、去咖啡馆吃点心，都是他很喜欢的童年回忆。
The archive follows passing game days. Jump its date independently; later records close again if you go backwards. Browsing leaves your current ship, world date and money unchanged. Month-only dates use the first of the month; year-only personal notes use year’s end.|档案会随游戏日期推进。也可以单独调整档案日期，往回调时之后的履历会重新隐藏。浏览档案不影响当前舰艇、世界日期和钱。只确定月份的记录以月初为准，只确定年份的个人经历以年末为准。
Clear|晴
Overcast|阴
Cloudy|多云
Rain|下雨
Snow|下雪
Fog|雾
Spring|春
Summer|夏
Autumn|秋
Winter|冬
North Sea|北海
Baltic Sea|波罗的海
Scapa Flow|斯卡帕湾
SMS Seydlitz|塞德利茨号
SMS Lützow|吕佐夫号
SMS König|国王号
SMS Stettin|斯德丁号
Leutnant zur See|海军少尉
Oberleutnant zur See|海军中尉
Seekadett|海军学员
Fähnrich zur See|海军候补军官
Kapitänleutnant|海军上尉
Korvettenkapitän|海军少校
Fregattenkapitän|海军中校
Kapitän zur See|海军上校
Konteradmiral|海军少将
Vizeadmiral|海军中将
Admiral|海军上将
Kaiserliche Marine|德意志帝国海军
Reichsmarine|国家海军
Kriegsmarine|德国战争海军
Watch officer|值更军官
Promotion|晋升
Personal record|个人经历
Service distinction|服役表彰
Training cruise|训练巡航
Specialist courses|专业训练
Wireless telegraphy|无线电报
II. Funkentelegraphie-Offizier|第二无线电官
I. Funkentelegraphie-Offizier|第一无线电官
Wachoffizier|值更军官
Adjutant|副官
Bordausbildung|舰上训练
Navigationsoffizier|航海军官
Kommandant|舰长
Chef des Stabes|参谋长
Doggerbank|多格尔沙洲
Skagerrak|日德兰
Enters the Imperial Navy and begins basic training.|进入帝国海军，开始基础训练。
Basic seamanship and an overseas training voyage, through March 1912.|学习基本航海技术，进行海外训练巡航，至1912年3月。
Officer course, April 1912–March 1913.|1912年4月至1913年3月，参加军官课程。
Continues specialist training through September.|继续参加专业课程，至9月。
Shipboard training, October 1913–February 1914.|1913年10月至1914年2月，在舰上训练。
Continues shipboard training aboard Seydlitz.|转至塞德利茨号继续舰上训练。
Promoted; watch officer through May 1915.|晋升海军少尉，任值更军官至1915年5月。
His service aboard Seydlitz earns the Iron Cross, 2nd Class.|塞德利茨号服役期间获得二级铁十字勋章。
Attends the wireless course in June and July.|6月至7月参加无线电课程。
Second wireless officer during fitting out and trials, and subsequent service.|在吕佐夫号整备、试航及随后服役期间任第二无线电官。
Survives the battle with serious injuries. The experience remains part of his later life.|在日德兰海战中负重伤后幸存，这段经历对他日后的生活有着长久的影响。
First wireless officer through December 1918.|任第一无线电官至1918年12月。
Promoted to lieutenant.|晋升海军中尉。
Awarded the Bremen Hanseatic Cross. The Hohenzollern House Order, Knight’s Cross with Swords, is also recorded in the first half of 1917.|获得不来梅汉萨十字勋章，1917年上半年还获得带剑霍亨索伦家族骑士十字勋章。
Reunites with his father after years apart. Becomes close to a former colleague; their relationship remains undefined.|多年后与父亲重逢。与一位昔日同事关系逐渐亲近，具体关系仍未确定。
Additional duty as flag lieutenant to the Third Squadron, through August.|兼任第三战列舰分舰队旗官，至8月。
A close fellow officer dies during the naval mutiny. The collapse of the old order and his loss weigh heavily on him.|海军起义期间，一位亲近的军官同事去世。旧秩序的瓦解与友人的离世都给他带来很大打击。
Watch officer with the interned fleet at Scapa Flow.|随被扣留的舰队驻于斯卡帕湾，任值更军官。
“Good day, Lieutenant. Is there something you would like to ask?”|“您好，少尉先生。有什么想问的吗？”
“What else have you baked today?”|“今天还做了些什么点心？”
“There is another cake from the kitchen: thin layers, cream, caramel and little dark pearls. I shall put it on the menu for you.”|“厨房还做了一种新蛋糕，薄薄的千层、奶油、焦糖，还有几颗黑色的小珍珠。我这就给您加到菜单上。”
“Of course. Your pearl cake is still on the menu.”|“当然，您爱吃的珍珠蛋糕还在菜单上呢。”
“Thank you.”|“谢谢。”
“A table by the window? Or would you like something to take away?”|“坐靠窗的位置？还是想带些点心走？”
“Certainly, Falkensee. A cup of coffee sounds reasonable.”|“当然，法尔肯西。喝杯咖啡倒是不错。”
“Very well. Just for a little while.”|“好吧。就一会儿。”
“Very well. Lead the way, Falkensee.”|“好。带路吧，法尔肯西。”
“Certainly. Let us find a table.”|“当然。咱们找张桌子吧。”
“Of course. Here, take my hand.”|“当然。来，把手给我。”
“Gladly. Where shall we go?”|“很乐意。去哪儿？”
“Shall we walk a little further?”|“要不要再往前走走？”
He wags his tail and comes to your side.|它摇着尾巴，凑到了你身边。
He puts the loose Bremen stamp back under its paper corner.|他把那张不来梅的邮票重新压回纸角下面。
Water moves in the brass circle of the porthole.|海水在圆形的黄铜舷窗外缓缓涌动。
“Do you know this one?”|“您知道这首曲子吗？”
“I know the first four bars. After that I wait for you to play.”|“前四个小节我认得。再往后就等你弹了。”
“Again?”|“再来一局？”
“Only if you let me shuffle this time.”|“这回让我来洗牌就行。”
“You kept looking at the same card.”|“你刚才一直在看那张牌。”
He draws his shoulders in, fidgets with his cuff and steals a glance.|他微微缩起肩膀，手指不断摆弄袖口，又悄悄瞥了一眼。
He brushes a loose curl away from his eye.|他把垂到眼前的一缕头发拨开。
He raises his hand to his lips and looks away.|他抬手遮了一下嘴，移开视线。
His eyes widen. His fingers stop halfway to his collar.|他睁大了眼睛，伸向领子的手也停在半空。
He rests his chin on his knuckles.|他用指节托住下巴。
He runs a thumb along the edge of his lapel.|拇指慢慢蹭过翻领边缘。
He tries to swallow a laugh.|他努力把笑憋回去。
He turns away, then looks back.|他看向别处，又转了回来。
“You’ve been standing there for a while, Falkensee. Did you want something?”|“法尔肯西，你在那儿站了好一会儿了。有什么事吗？”
“A little company.”|“想有人陪。”
“Then give me a hand folding this paper. The wind has other ideas.”|“那帮我折一下报纸吧。这风可不肯听话。”
“You noticed.”|“被您发现了。”
“Yes.”|“嗯。”
“No.”|“不。”
“Go on.”|“继续。”
“Here.”|“给。”
“Half?”|“一半？”
“I’m in no hurry.”|“我不急。”
“Neither am I.” He turns the page without looking at it.|“我也不急。”他翻过一页报纸，却没看上面的字。
“You remembered.”|“您还记得。”
“To the afternoon.”|“敬这个下午。”
He gives a small nod.|他轻轻点了下头。
“All right. No hurry.”|“好。不着急。”
He looks away and straightens his bow tie. It was straight already.|他移开目光，伸手理了理蝴蝶结。其实原本就很整齐。
“Oh. I didn’t mean to put you on the spot.”|“哦。我没想让你为难。”
He blinks slowly. “Long watch.”|他慢慢眨了下眼。“值更太久了。”
“Take the seat by the window. Nobody will bother you there.”|“坐靠窗那边吧。不会有人打扰你。”
The corners of his mouth lift. “Glad I came.”|他嘴角微微扬起。“还好来了。”
“So am I.”|“我也很高兴。”
For a moment he looks down. “May I stay a bit?”|他低头看了一会儿。“我可以再待一会儿吗？”
“Of course. We can just sit here.”|“当然。就在这儿坐着也好。”
He lets his lower lip fall a little. A tear gathers. He sneaks a look up.|他的下唇微微垂下来，眼里蓄起一滴泪，又悄悄抬眼看了看。
“Oh dear. Wait a moment… are you having me on?”|“哎呀。等等……你是不是在逗我？”
He straightens a little. “Go on.”|他稍稍坐直了些。“继续。”
“Nothing escapes you, does it?”|“什么都瞒不过你，是吧？”
“I nearly sent for the surgeon.” He tries to keep a straight face. “Tea?”|“我差点去叫舰医了。”他努力板着脸。“喝茶吗？”
He folds the handkerchief with a perfectly solemn nod.|他一本正经地点点头，把手帕叠了起来。
“Coffee later?”|“等会儿喝咖啡？”
“Coffee later, if you have a moment.”|“有空的话，等会儿喝杯咖啡吧。”
“Shall we stay here a little longer?” He folds his paper.|“再坐一会儿吧？”他把报纸折了起来。
“Only if you keep the larger piece.” He sets a second fork beside the plate.|“不过大一点的那块得留给你。”他在盘旁放下第二把叉子。
“Here.” He slides the little jug across the table. “I remembered the extra milk.”|“给。”他将小奶壶推过来。“记得你喜欢多放点牛奶。”
“You’re just in time. Can you smell what’s come out of the oven?”|“您来得正好。闻到刚出炉的香味了吗？”
“The puff pastry?”|“酥皮点心？”
“The very same. I’ve saved you the corner with the most caramel.”|“就是那个。给您留了焦糖最多的那一角。”
“How would you like the piano tuned?”|“您希望钢琴怎么调音？”
“Leave it. I like that sound.”|“不用调了。我喜欢这个音色。”
“That’s a first. The last man who played here brought his own tuning fork.”|“这倒是头一次。上一个来弹琴的人还自己带了音叉呢。”
“Do you play, too?”|“您也弹琴？”
“A little.”|“会一点。”
“Funny. That’s what the last pianist said. Then he stayed until closing.”|“真巧。上一个弹琴的也是这么说的，后来一直弹到关门。”
“I’m told you can recognise a man by the way he taps out a message.”|“听说光听发报的手法就能认出是谁？”
“Sometimes.”|“有时。”
“I’d know yours, sir. You never use a word you can leave out.”|“您的手法我认得，长官。能省的字，您是绝对不会多发一个。”
“The little dog by the café watches every basket I carry.”|“咖啡馆门口那只小狗，每次都盯着我提的篮子。”
“The smell?”|“闻着味儿了？”
“Indeed. Even an empty basket has its admirers.”|“是的。就连空篮子也有人惦记。”
“Do I have to stand still for your picture?”|“您画画需要我站着不动吗？”
“I’m drawing the crane.”|“我画的是起重机。”
“Good. It’s much better at standing still.”|“那好。它站着不动可比我在行多了。”
“Any news from the fleet?”|“舰队有什么新消息吗？”
“Nothing for print.”|“没有能登报的。”
“Worth a try. How about a photograph of the harbour instead?”|“问问总没坏处。那来张港口的照片如何？”
“Shall I pick one for you?”|“我帮您挑一张？”
“Bremen. Have you got Bremen?”|“不来梅。有不来梅的吗？”
“All the way here to buy a picture of home?”|“大老远来这儿买张家乡的照片？”
“A smooth crossing today. Any particular seat?”|“今天船很稳。您想坐哪里？”
“By the stern.”|“船尾。”
“Good choice. The best view of the wake.”|“好位置，航迹看得最清楚。”
“Last time I saw you, you rode all the way to the end of the line.”|“上次碰见您，您一直坐到了终点站。”
“I fell asleep.”|“睡着了。”
“I know. I rang the bell three times.”|“知道。我都按了三次铃。”
“Falkensee, what on earth—” He puts down his paper and reaches for a handkerchief. “Did you just look up to see if I was watching?”|“法尔肯西，你这又是——”他放下报纸，伸手去拿手帕。“你刚才是不是还抬头看我有没有在看你？”
He turns his attention to the passing launch. “I’m going to the café in a minute. Come along if you like.”|他望向经过的小艇。“我等会儿去咖啡馆。你要是愿意，也一起来吧。”
He slides the folded newspaper along the bench. “Here. You can have my seat.”|他把叠好的报纸挪到长椅另一头。“来，坐这儿。”
“As long as you like.” He folds the paper and makes room beside him.|“想待多久都行。”他折好报纸，往旁边挪了挪。
He looks out of the window for a moment. “I’m glad you asked me along.”|他望了一会儿窗外。“很高兴你叫我一起来。”
He puts his paper aside. “I can stay.”|他把报纸放到一旁。“我还能待会儿。”
He pauses for a moment, then looks back up.|他顿了顿，又抬起眼。
The officer glances at him over the top of the paper. “You can give that back when you’ve finished.”|军官从报纸上方瞥了他一眼。“用完了再还给我。”
“By the window? I’ll bring the paper.”|“靠窗？我把报纸也带上。”
“Another few minutes? The launch hasn’t come round yet.”|“再等几分钟？交通艇还没绕回来。”
“You chose well. From here we can see the whole pier.”|“你选的位置不错。从这儿能看见整个栈桥。”
“Anything interesting?”|“有意思的吗？”
“The chess problem. I was hoping you’d help. I’ve lost two rooks already.”|“那道国际象棋题。正想请你帮忙呢，我已经丢了两个车。”
“Like this?” He folds the paper in half. “Mind you get my good side.”|“这样？”他把报纸对折。“记得挑我好看的那一边画。”
He sets his empty cup in the saucer. “Same table next time?”|他把空杯放回碟子里。“下次还坐这张桌子？”
He raises his cup. “To an afternoon with no one calling us back.”|他举起杯子。“敬一个没人催我们回去的下午。”
“A word for the duty sailor. Can you read it, Falkensee?”|“给值更水兵的一个词。法尔肯西，能译出来吗？”
“Precisely. The sailor beyond the café is waiting for the word.”|“正是。咖啡馆那头的水兵正等着这个词。”
“Still up, Falkensee? I thought I heard your step on the ladder.”|“法尔肯西，还没休息？刚才好像听见你上舷梯了。”
“I can see the café from here. The little dog has taken my chair.”|“从这儿能看见咖啡馆。那只小狗把我的椅子占了。”
“Black. You remembered.” He makes space at the rail.|“黑咖啡。你还记得。”他在栏杆旁让出了位置。
“Back already? I thought I might find you at the café.”|“这么快就回来了？还以为要去咖啡馆找你呢。”
“The duty sailor is on the far side of the café. Remember the word?”|“值更水兵在咖啡馆那头。还记得那个词吗？”
“Falkensee! I have a little wireless exercise for you, if you have a moment.”|“法尔肯西！有空的话，我这里有个小小的无线电练习。”
“You caught the line of the bridge beautifully. I’d know those towers anywhere.”|“桥的线条画得真好。那两座塔我一看就认得。”
He folds the newspaper and moves his cap off the seat beside him. For a while the two of you watch the launches go by.|他折起报纸，把放在身旁的帽子拿开。两个人就这样坐了一会儿，看小艇驶来驶去。
“The practice is over, sir. The launch is by the east pier.”|“练习已经结束了，长官。交通艇在东栈桥。”
“What word did the officer send, sir?”|“长官，那位军官发的是哪个词？”
“The First Wireless Officer was asking for you, sir. He’s back along the quay.”|“第一无线电官刚才找您，长官。他还在码头那边。”
“A little smoked fish on a roll? I can wrap it up for your walk.”|“来份烟熏鱼面包？我可以给您包起来，路上吃。”
The last collection has gone. Your card is on its way to Bremen.|最后一班邮件已经收走了。明信片正在前往不来梅的路上。
The letter box stands beneath the post office windows. You need a postcard and a stamp.|邮筒就在邮局窗户下边。得先准备一张明信片和邮票。
“The water is very blue today.”|“今天的海很蓝。”
“I found a café you would like.”|“找到一家你们应该会喜欢的咖啡馆。”
“Evening papers! Stamps, too. Say, have you any photographs for our window?”|“晚报！也卖邮票。对了，您手头有没有能放进我们橱窗的照片？”
“The bridge is our best seller. This one is a view from the south bank.”|“桥的明信片卖得最好。这张是从南岸看过去的。”
“You found my sheet music! Would you play the first bar?”|“您找到我的琴谱了！弹一下第一个小节如何？”
“I left a page of music in a book across the square. I believe the bookseller has it.”|“我把一页琴谱夹在广场对面的一本书里了。书店老板应该还留着。”
“A volume of sea stories, perhaps? Or have you come for that piece of music?”|“想看看海上的故事？还是来拿那页琴谱的？”
Each half of the Kaiser Wilhelm Bridge can swing clear of the channel. Tram rails run down its wooden deck.|威廉皇帝桥的两段桥身可以转开，为船只让出航道。木桥面上铺着电车轨道。
“See the hook? Follow its line down to the quay. That’s the only bit of the drawing I’d start with.”|“看见吊钩了吧？顺着它的线往下画到码头。我会先从这儿下笔。”
“Three crates of six lamps and two loose lamps. How many in all?”|“三箱灯，每箱六盏，还有两盏没装箱。一共多少盏？”
A wake crosses the reflection of the bridge. This is the western view for the newsagent.|一道航迹划过水中的桥影。这里可以拍报刊亭需要的西边视角。
A launch rocks quietly against its mooring. This is the eastern view for the newsagent.|一艘小艇在系泊处轻轻摇晃。这里可以拍报刊亭需要的东边视角。
“We’re leaving for the west pier. Coming along, sir?”|“我们要去西栈桥了，长官一起吗？”
“Next stop, the market square by the post office.”|“下一站，邮局旁的市场广场。”
He straightens his bow tie with two fingers.|他用两根手指理了理蝴蝶结。
He touches the peak of his cap.|他轻轻碰了一下帽檐。
He rubs one eye with his knuckle.|他用指节揉了揉一只眼睛。
He brings a hand to his lips to hide a smile.|他抬手遮住嘴，想把笑藏起来。
He takes a folded handkerchief from his pocket and dabs at his cheek.|他从口袋里取出叠好的手帕，轻轻擦了擦脸。
He holds the look in silence.|他保持着那个表情，没说话。
He knows your step. His tail starts up before you say a word.|它已经认得你的脚步声。还没等你开口，它就开始摇尾巴。
A long, low shape slips out from under a café chair. His nose reaches you first.|一只腊肠狗从咖啡馆的椅子底下钻出来，迫不及待地把鼻子凑到你面前。
He closes his eyes and leans his whole weight into your palm.|它闭上眼睛，整个身子往你手心里蹭。
He considers the glove, then places one small paw on it.|它打量了一下手套，把一只小爪子搭在上面。
He tears after the ball and brings it straight back to your boots.|它追着球跑出去，很快又把球叼到了你的靴子边。
“Sit.”|“坐。”
He sits very straight. His tail continues to sweep the step.|它坐得笔直，尾巴仍在台阶上扫来扫去。
A quick sniff. Two crunches. He checks your other hand.|它凑上来闻了闻，咔嚓两口吃完饼干，接着又去检查另一只手。
He puts his chin on his paws. The tip of one ear moves.|它把下巴搁在爪子上，耳朵尖还动了一下。
He sneaks a look up.|他悄悄抬眼看了一下。
He looks towards the quay. “I’m glad you came.”|他望向码头。“很高兴你来了。”
“A little longer, then.” He rests his arms on the rail.|“那就再待会儿。”他把双臂搭在栏杆上。
He stays beside him at the rail. “I can stay.”|他在栏杆边陪着对方。“我还可以待会儿。”
18 lamps|十八盏
20 lamps|二十盏
24 lamps|二十四盏
“Come in, Falkensee. You can see the harbour entrance from here.”|“进来吧，法尔肯西。从这里能看见港口入口。”
“Still a little time before your watch, Falkensee. What brings you up?”|“离你值更还有一点时间，法尔肯西。怎么上来了？”
“Herr Kapitän.”|“舰长。”
“At ease. We have a moment. Have a look at the chart if you like.”|“放松些。还有点时间，想看的话就看看海图。”
“Herr Hagedorn?”|“哈格多恩少校？”
“The First Officer is below. Tell him I will spare you for another minute.”|“第一军官在下面。告诉他我还留你一分钟。”
“The entrance is clear, Herr Kapitän.”|“报告舰长，港口航道畅通。”
“Good. Make a note of the time, please.”|“好。记一下时间。”
He follows the pencilled channel with one finger.|他用一根手指沿着铅笔标出的航道划过去。
He squares the little slip of paper with the edge of the chart.|他把小纸条的边角和海图对齐。
He smooths one point of his collar.|他抚平一边领角。
He smooths his cuff with his thumb.|他用拇指抚平袖口。
He covers a yawn with the back of his hand.|他用手背遮着嘴，打了个哈欠。
“Falkensee, what on earth—” He sets his newspaper aside. “Did you just look up to see if I was watching?”|“法尔肯西，你这又是……”他放下报纸。“刚才是不是还抬头看我有没有在看你？”
“Of course.” He moves the milk jug closer.|“当然。”他把奶壶往这边推了推。
“I’m on my rounds. Walk with me for a moment, Falkensee.”|“我正在巡视。法尔肯西，陪我走一段吧。”
“Falkensee. Your usual table?”|“法尔肯西。还是你常坐的那张桌子？”
“Still a little time before your watch, Falkensee. What brings you here?”|“离你值更还有会儿，法尔肯西。怎么到这儿来了？”
“Good day, Falkensee. I’m making my rounds.”|“你好，法尔肯西。我正在巡视。”
“Ah, Falkensee. Out for a walk?”|“哦，法尔肯西。出来散步？”
“A good place to sit, Falkensee. It is quiet here.”|“法尔肯西，这地方不错。很安静。”
“I recognise the melody. Please carry on playing.”|“这旋律我认得。继续弹吧。”
“From here, one has a rather good view of the harbour.”|“从这个位置看港口，视野很不错。”
“If you wish. I shall try to sit still.”|“如果你想画的话，我尽量坐着不动。”
“Thank you, Falkensee. Half will do nicely.”|“谢谢，法尔肯西。分一半给我就好。”
“We have another few minutes.”|“还有几分钟。”
“To a quiet afternoon, Falkensee.”|“敬一个安静的午后，法尔肯西。”
V to board or go ashore · L for the full portrait · T for time · N for sketchbook · K for piano · X for expressions · G to salute · H for the day plan. WASD or arrows to walk · Shift to run · E to interact. Click a speech bubble to walk over. Drag or use Q / R to rotate, scroll to zoom, or press F to reset.|V 上舰或上岸，L 全身立绘，T 调时间，N 素描本，K 钢琴，X 表情，G 敬礼，H 日程。WASD 或方向键走路，Shift 跑步，E 互动。点击标记可自动走过去，拖动或按 Q / R 转视角，滚轮缩放，F 重置。
Choose any time on this date. Walking, eating and resting also move the clock forward, including past midnight.|可以调整到当天的任意时间。走路、吃东西和休息也会推进时间，包括跨过午夜。
You can play from 1 June 1914 to 21 June 1919. Naval cap covers follow the date (30 April–30 September: white). Scenery can still be overridden in Weather.|游戏时间为1914年6月1日至1919年6月21日。军帽随日期更换帽顶（4月30日至9月30日为白顶），场景也可以在天气设置中单独调整。
The gangway is in. Stay aboard or move the calendar to the next shore day.|舷梯已收起。可以留在舰上，或跳过航行到下一次靠岸休假的日期。
Shore leave is unavailable for the rest of this chapter. You can return to an earlier date.|这段时期之后暂时不能上岸，可以把日期调回去。
On the quay|码头
A new page. The afternoon is yours.|新的一页。这个下午属于你。
At 80 or above, a brisk walk uses less energy. Try music, a sketch or something sweet.|心情在80及以上时，快步走消耗的精力更少。可以弹琴、画画，或者吃点甜的。
Running takes energy. Stand still or sit down to recover. Below 10, only walking is available.|跑步会消耗精力。站着休息或坐下都能恢复；低于10时只能走路。
The three letters in the logbook spell RED.|日志上的三个字母拼起来是 RED。
Not enough marks · Water is free|钱不够了 · 水是免费的
A biscuit for the dachshund.|给腊肠狗的一块饼干。
The window table|靠窗的桌子
At the window|窗边
Linger by the window|在窗边再待一会儿
Ship and clothing references|舰船和着装参考资料
Archive date|档案日期
Walk|前往
A window table|靠窗的桌子
A short signal|一则短电报
On the bridge|舰桥上
Small paws at the café|咖啡馆的小爪子
Dear Bremen|寄往不来梅
A tune for the crossing|渡口的一段旋律
Two views of the Jade|亚德湾的两张照片
Steel and sunlight|钢铁与阳光
Invite the First Wireless Officer to Café Möwe and share a drink.|邀请第一无线电官去咖啡馆喝点东西。
Pass the decoded word to the duty sailor.|把译出的词告诉值更水兵。
Talk to the First Wireless Officer on the quay.|在码头和第一无线电官聊聊。
Look for Kapitän zur See Moritz von Egidy on his rounds.|找到正在巡视的莫里茨·冯·埃吉迪舰长。
Offer your hand to the dachshund outside Café Möwe.|向咖啡馆门外的腊肠狗伸出手。
Write a few lines and post the card.|写几句话，把明信片寄出去。
Get a harbour postcard at the stall.|去摊位买张港口明信片。
Pick up a stamp from the newsstand.|在报刊亭买张邮票。
Play the phrase on the shop piano.|在乐器店的钢琴上弹出那段旋律。
Find the loose sheet at the bookshop.|去书店找那页琴谱。
Take a photograph on the west pier.|在西栈桥拍一张照片。
Take a photograph on the east pier.|在东栈桥拍一张照片。
Show both views to the newsagent.|把两张照片带给报刊亭老板。
Sketch the bridge from its deck.|站在桥上，把桥画下来。
Sketch the crane beside the shipyard.|画下船厂边的起重机。
Show your sketches to the officer.|把素描拿给军官看。
Morning rounds|早晨巡视
Shore leave|岸上休假
Off watch|下更之后
Off duty|休息时间
On deck|甲板上
Log the weather|记录天气
Enter an observation at the weather station.|去气象观测处记录一次天气。
Look out to sea|眺望海面
Watch the entrance from the signal station.|在信号台观察港口入口。
Stand a watch|值更
Stay for a watch at the forward lookout.|在舰艏瞭望点值一次更。
A view for home|把风景带回家
Keep a new photograph in the album.|在相册里保存一张新照片。
Play with the dachshund or give him a biscuit.|陪腊肠狗玩一会儿，或者喂块饼干。
Between the shelves|书架之间
Read by the window at the bookshop.|在书店窗边读一会儿书。
The first sip|第一口
Order at the window table and take a sip.|在靠窗桌子点杯喝的，然后喝一口。
A good memory|好记性
Clear a board of picture pairs.|完成一次翻牌配对。
By ear|听音识曲
Identify a piano piece in Table games.|在桌面小游戏里猜出一首钢琴曲。
One more record|再放一张唱片
Play a record on the cabin gramophone.|用舱室留声机播放唱片。
A letter for Bremen|寄往不来梅的信
Read the unfinished letter in the cabin.|读读舱室里那封未写完的信。
The last launch|末班交通艇
Follow the launch with the aft binoculars.|用舰艉的望远镜观察交通艇。
Under glass|玻璃窗内
Check the bridge clock.|去查看舰桥时钟。
The flag locker|信号旗柜
Sort the signal flags.|整理信号旗。
Machinery log|轮机日志
Listen at the skylight.|去机舱天窗边听听。
Wake study|舰艉速写
Sketch at the stern.|在舰艉画几笔。
Finish the round|完成巡视
Sign the quartermaster’s book.|在值班记录上签到。
The horizon|地平线
Keep a new photograph.|保存一张新照片。
Morning table|早餐桌
Order at the hotel.|在旅店点单。
A keepsake|纪念品
Visit the souvenir counter.|去纪念品柜台看看。
Something sweet|吃点甜的
Visit the pastry shop.|去糕点店逛逛。
Fresh air|透透气
Rest on a bench for twenty minutes.|找张长椅休息二十分钟。
Browse prints|看看版画
Open the print display.|打开挂画陈列。
At the station|站台
Watch a train depart.|目送一班列车离站。
Follow the suggested hours or go in any order. A fresh page starts at midnight.|可以按建议时间进行，也可以自由调整顺序。午夜会自动开启新的一页。
Reward collected|奖励已领取
Collect the day’s allowance|领取今日日程奖励
Completed days|已完成天数
Trust|信任
Familiarity|熟悉度
Acquaintance|初识
Recognises him|认识了
Familiar|熟悉
Trusted|信赖
Close acquaintance|关系亲近
Aboard|在舰上
Ashore|在岸上
Away|不在此处
No shared memories yet.|暂时没有共同回忆。
Shared memories|共同回忆
In pocket|随身携带
Kept in reserve|储蓄
Amount (M)|金额（马克）
Recent transactions|近期收支
No transactions yet.|暂时没有收支记录。
Taken from reserve|取出储蓄
Shore allowance: 1.50 M each day at 07:00 (game balance). Save extra coins in reserve or earn small errand payments.|每天07:00发放1.50马克岸上津贴（游戏设定）。可以将零钱存起来，也可以做些小差事挣零用钱。
Deliver a newspaper|送份报纸
Deliver the postcard bundle|送一捆明信片
Carry a wrapped book|送一本包好的书
Sea fog|海雾
Windy|大风
Light breeze|微风
Westerly breeze|西风
Fresh breeze|清风
Nearly calm|几乎无风
Strong westerly|强西风
Cold northerly|冷北风
Auto|自动
Gesture|动作
Replay|重播
Loop gesture|循环动作
Tempo|动作节奏
Slow|慢
Normal|正常
Quick|快
Fine-tune|微调
Mouth shape|嘴形
Closed|闭嘴
Parted|微张
Rounded|圆嘴
Open|打开
Open mouth|张嘴
Pig pen|猪圈
Fishing rail|垂钓处
Music stand|乐谱架
Conversation topics|聊点什么
Change the subject|换个话题
Watch officer|值更军官
Officer of the watch|值更军官
Pressed lips|抿嘴
Pretend sad|装作伤心
Look left / right|左右视线
Look up / down|上下视线
Brows|眉毛
Fidget & glance|扭捏、偷瞄
Tuck a loose curl|拨头发
Hide behind a hand|遮住嘴
Start in surprise|略微吃惊
Think it over|思考
Pinch a lapel|摆弄翻领
Suppress a laugh|憋笑
Look back|回头看
Adjust tie|整理领结
Nod|点头
Touch cap|碰帽檐
Rub an eye|揉眼睛
Hide smile|遮笑
Use handkerchief|用手帕擦脸
Smooth collar|整理领口
Smooth cuff|整理袖口
Stifle a yawn|掩住哈欠
None|无
React now|做出这个表情
This mouth shape has a fixed curve.|这个嘴形的弧度固定。
Six levels from frown to smile|从苦脸到笑脸，共六档
Fixed curve|固定弧度
Frühstück|早餐
Mittagstisch|午餐
Abendessen|晚餐
Kitchen|主菜
Pâtisserie|甜点
Drinks|饮料
Buttered roll & honey|黄油蜂蜜小面包
Soft egg with chives|细香葱溏心蛋
Westphalian ham on rye|威斯特法伦火腿黑麦面包
Apple porridge|苹果麦片粥
Smoked trout & toast|烟熏鳟鱼配吐司
Gooseberry preserves|醋栗果酱
Curd cheese & pears|凝乳奶酪配梨
Herb omelette|香草煎蛋卷
Warm currant bun|热葡萄干面包
Soft pretzel & butter|黄油碱水面包
Kipper with lemon|柠檬烟熏鲱鱼
Buckwheat pancakes|荞麦薄饼
Clear beef broth|牛肉清汤
Pea soup & croutons|豌豆汤配烤面包丁
Braised beef & red cabbage|炖牛肉配红甘蓝
Lemon sole in brown butter|焦化黄油煎柠檬鲽
Pike-perch with dill|莳萝梭鲈
Parsley potatoes|欧芹土豆
Bremen chicken ragout|不来梅奶油炖鸡
Pickled herring & apple|腌鲱鱼配苹果
Asparagus with butter|黄油芦笋
Mushroom vol-au-vent|蘑菇酥皮盅
North Sea shrimp on rye|北海虾黑麦面包
Cucumber salad|黄瓜沙拉
Consommé with dumplings|清汤配面团子
Celeriac soup|根芹浓汤
Roast duck & apples|烤鸭配苹果
Venison with lingonberries|鹿肉配越橘
Fillet of sole & potato purée|鳎鱼柳配土豆泥
Lobster with herb butter|香草黄油龙虾
Trout with almonds|杏仁鳟鱼
Viennese cutlet|维也纳炸肉排
Cauliflower gratin|焗菜花
Spinach & poached eggs|菠菜配水波蛋
Potatoes in cream|奶油土豆
Cheese board & dark bread|奶酪拼盘配黑面包
Vanilla mille-feuille|香草千层酥
Blackcurrant cream torte|黑加仑奶油蛋糕
Chocolate soufflé|巧克力舒芙蕾
Pear tart with almonds|杏仁梨挞
Rote Grütze & cream|红果冻配奶油
Marzipan petit fours|杏仁膏小蛋糕
Caramel custard|焦糖布丁
Chocolate truffle slice|松露巧克力蛋糕
East Frisian tea with cream|东弗里斯兰奶油红茶
Strong black coffee|浓黑咖啡
Apple spritzer|苹果气泡水
Table water|餐用水
Jade Bay almond crown|亚德湾杏仁皇冠酥
Bremen coffee cream torte|不来梅咖啡奶油蛋糕
Hazelnut parfait|榛子冰糕
Hot apple dumpling|热苹果团子
Rosewater meringue|玫瑰水蛋白霜
Walnut caramel slice|核桃焦糖蛋糕
Chocolate cherry gateau|巧克力樱桃蛋糕
Brass compass charm|黄铜指南针挂件
Enamel anchor pin|珐琅船锚胸针
Painted wooden lighthouse|彩绘木灯塔
Jade Bay postcard set|亚德湾明信片套装
Porcelain coffee cup|瓷咖啡杯
Pressed flower bookmark|压花书签
Ship in a bottle|瓶中船模
Brass pencil holder|黄铜笔筒
North Sea regatta|北海帆船赛
The swing bridge|旋转桥
Light on the coast|海岸上的光
Bremen rooftops|不来梅的屋顶
Milk coffee|牛奶咖啡
Moon over the Jade|亚德湾的月亮
A new ship|初登新舰
First watch|第一次值更
In the record|记录中的一笔
The course|无线电课程
A difficult summer|艰难的夏天
The new posting|新的任职
One round of Skat|一局斯卡特
A ship missing|失去的舰
Back on duty|重返岗位
An extra jug|多给一点牛奶
A new rank|晋升
Company|陪伴
A letter from Bremen|不来梅来信
Home again|重逢
Two appointments|两项任职
An empty chair|空椅子
The anchorage|锚地
Quiet and guarded|安静而警惕
After Jutland|日德兰之后
Grieving|悲伤
recovering|恢复中
Withdrawn|沉默寡言
grieving|哀伤
Read the scene|阅读剧情
View illustration|查看CG
Change world date|调整游戏日期
He has a berth aboard Seydlitz. His shipboard training continues.|他在塞德利茨号上有了自己的床位，继续接受舰上训练。
A new commission, a watch of his own and a place in the wardroom. Max Hagedorn is First Officer.|晋升后，他有了自己的值更和军官餐厅的位置。马克斯·哈格多恩担任第一军官。
The service record credits his work under Hagedorn. He is later awarded the Iron Cross, Second Class.|履历记下了他在哈格多恩手下的工作。此后他获得二级铁十字勋章。
He has left Seydlitz for two months of wireless training. There is a particular pleasure in reaching someone he cannot see.|离开塞德利茨号，参加为期两个月的无线电训练。能与看不见的人建立联系，对他而言有一种特别的乐趣。
An older officer violated his boundaries. For a while, unexpected touch frightens him. He needs time and a little space.|那位年长军官越过了他的界限。之后一段时间里，他对突如其来的接触感到害怕。他需要时间，也需要一点自己的空间。
He is Second Wireless Officer. His duties include keeping an inventory and preparing lessons. His immediate superior is the First Wireless Officer.|他担任第二无线电官，负责清点器材和准备课程等工作。直属上司是第一无线电官。
He manages to finish his first game, loses, then listens over dessert. Back on board, the First Wireless Officer gives him two exercises for tomorrow’s class.|终于打完了第一局牌，输了。吃甜点时他在一旁静静听着。回舰后，第一无线电官给了他两道明天上课的练习题。
He wakes to the news that Lützow is gone. His wounds will heal slowly. For a time, memories of the loss interrupt ordinary days.|醒来后，他得知吕佐夫号已经不在了。伤势需要慢慢恢复。之后的一段时间，关于失去的回忆有时会打断原本平静的日常。
He joins König as First Wireless Officer. The new cabin is unfamiliar. He unpacks his records.|他来到国王号，任第一无线电官。新的舱室还不太熟悉，他慢慢把自己的唱片收拾出来。
An old superior from Lützow is in the wardroom. He still remembers just how much milk Konstantin takes in his coffee.|昔日在吕佐夫号上的上司出现在军官餐厅。他仍然记得康斯塔丁的咖啡要加多少牛奶。
His promotion is entered in the register. The wireless watch continues.|晋升被写入名册，他仍照常负责无线电值更。
After a difficult day the other officer comes to sit with him. More visits follow, sometimes for no reason at all.|难熬的一天过后，那位军官来陪他坐了一会儿。之后也经常过来，有时没什么特别的原因。
His Bremen Hanseatic Cross is recorded this month. A ribbon and a folded letter lie on his desk.|这个月的记录里多了不来梅汉萨十字勋章。他的书桌上放着一段勋带和一封折好的信。
After years of letters, he and his father have finally spent time together again.|许多年间只能书信联系，如今他终于再次与父亲见面。
Alongside his wireless duties, he is now flag lieutenant on the staff of III Squadron.|除了无线电工作，如今还兼任第三分舰队参谋部的旗官。
His close friend has died at Kiel. He still attends to his duties. Sometimes he stops in a doorway and stands there for a long time.|亲近的友人在基尔去世了。他仍然履行自己的职责。有时会突然在门口停住，一站就是很久。
The ship is interned. He remains aboard as a watch officer. The days are long and the hills are almost always veiled.|舰艇遭到扣留。他作为值更军官留在舰上。日子变得很长，远处的山丘也几乎总藏在雾里。
Based on KLvF 1911–1944. Dates for undated memories, recovery periods and award display are narrative choices. No combat is played.|依据 KLvF 1911–1944 设定。未注明日期的回忆、心理恢复时段和勋章显示日期属于游戏处理。游戏不包含战斗玩法。
Summer cruise|夏季巡航
Sea trials|海试
Machinery trials|轮机试验
Acceptance trials|验收试航
Squadron exercises|分舰队演习
Autumn exercises|秋季演习
Fleet duties|舰队任务
Winter exercises|冬季演习
Squadron training|分舰队训练
Spring exercises|春季演习
Internment|扣留
Wireless course|无线电课程
Second Wireless Officer|第二无线电官
Convalescence|养伤
Flag lieutenant, III Squadron|第三分舰队旗官
Shipboard training|舰上训练
The Handkerchief|那块手帕
Extra Milk|多加牛奶
Rain at the awning|屋檐下的雨
Beyond the fog|雾的那边
A page in the wind|风里的一页
A quiet window|安静的窗边
The little purse|小小的钱包
A folded note|折好的纸条
The last lights|最后的灯光
A sudden gust|一阵风
A little warmth|一点暖意
Private cabin|私人舱室
A familiar acquaintance|熟悉的人
Konstantin lowers his eyes. A tear catches on his lashes.|康斯塔丁垂下眼。一滴眼泪挂在睫毛上。
He lifts the handkerchief to his cheek. He is red to the ears.|他抬起手帕贴近脸颊，已经红到耳根了。
The newspaper rustles. He steals a look over the edge of the cloth.|报纸沙沙响。他从手帕边缘偷偷瞥了一眼。
The First Wireless Officer slides the little milk jug his way.|第一无线电官把小奶壶推到他那边。
Konstantin wraps both hands around the cup. A flush spreads across his cheeks.|康斯塔丁双手捧住杯子，脸颊慢慢红了起来。
The letter opens with a greeting to Bremen. The space beneath is still blank.|信的开头是寄往不来梅的问候，下面还没有写字。
He slides the paper aside. A tear falls onto the desk.|他把纸往旁边挪了挪。一滴眼泪落到桌上。
He dabs his cheek with his cuff, then straightens the letter again.|他用袖口轻轻擦了擦脸，又把信纸摆正。
Konstantin stops beneath the awning.|康斯塔丁在屋檐下停住脚步。
A drop falls from his cap.|一滴水从帽檐落下。
He waits.|他静静地等着。
Konstantin rests his hands on the rail.|康斯塔丁双手搭在栏杆上。
The harbour disappears into the fog.|港口消失在雾里。
He looks back.|他回头看了一眼。
He sits and opens his sketchbook.|他坐下来，翻开素描本。
His pencil follows the line of the bridge.|铅笔顺着桥的轮廓划过纸面。
He studies the sketch.|他仔细看着刚画好的素描。
He sits by the window.|他在窗边坐下。
The cup is still warm.|杯子还温着。
He sets it down again.|他又把杯子放下了。
He empties his pocket onto the desk.|他把口袋里的零钱都倒在桌上。
One mark, and another.|一马克，又一马克。
He gathers the coins.|他把硬币拢到一起。
A note lies on the desk.|书桌上有张纸条。
Konstantin reads the line again.|康斯塔丁又把那行字读了一遍。
The last lights reflect in the water.|最后几盏灯倒映在水面。
Konstantin leans against the rail.|康斯塔丁靠在栏杆上。
He looks to the side.|他侧目望向一边。
A gust catches his cap.|突然一阵风掀起帽子。
He holds the peak.|他扶住帽檐。
Then he lowers his hand.|随后放下了手。
It is snowing. He draws his shoulders in.|下雪了。他微微缩起肩膀。
He warms his hands.|他暖了暖双手。
Konstantin looks at the white roofs.|康斯塔丁望着一片雪白的屋顶。
Released and retained in the provisional navy.|获释后继续在临时国家海军服役。
Adjutant at North Sea Naval Station headquarters, through September 1921.|任北海海军基地司令部副官，至1921年9月。
Transfers into the Reichsmarine; his wellbeing gradually begins to recover around this period.|转入国家海军，此时身心状态逐渐开始恢复。
Training through March 1922.|参加课程至1922年3月。
Commands torpedo boat V 3, 3. Torpedoboots-Halbflottille, through September 1923.|任第三鱼雷艇半区舰队V 3号艇艇长，至1923年9月。
Leads the half-flotilla through March 1925.|任半区舰队司令，至1925年3月。
Navigation officer aboard Hamburg, with North Sea and overseas training cruises, through June 1927.|任汉堡号航海军官，参加北海及海外训练巡航，至1927年6月。
Wireless telegraphy instructor at Flensburg-Mürwik, through October 1928.|在弗伦斯堡-米尔维克任无线电报教官，至1928年10月。
Naval affairs press officer, through September 1929.|任国防部海军事务新闻官，至1929年9月。
Advanced staff training under the naval education inspectorate through March 1931.|在海军教育监察机构下接受进阶参谋训练，至1931年3月。
Naval staff officer, reconnaissance forces command.|任侦察部队司令部海军参谋。
First naval staff officer through March 1934.|任第一海军参谋，至1934年3月。
Commands light cruiser Köln through 30 September 1935.|任轻巡洋舰科隆号舰长，至1935年9月30日。
The character’s record continues in the renamed German navy.|海军更名后继续服役。
Second naval staff officer through June 1936.|任第二海军参谋，至1936年6月。
Promoted to captain.|晋升海军上校。
Commands the armored ship through February 1938; later deployments include non-intervention patrols in Spanish waters.|任装甲舰舰长，至1938年2月。后期任务包括西班牙海域的不干涉巡逻。
Attends the international coronation fleet review for George VI.|参加乔治六世加冕国际阅舰式。
First naval staff officer, armored ships command, through December 1939.|任装甲舰部队司令部第一海军参谋，至1939年12月。
Commands the heavy cruiser through June 1940.|任重巡洋舰舰长，至1940年6月。
Chief of staff, through November 1941.|任参谋长，至1941年11月。
Promoted to rear admiral.|晋升海军少将。
Acting commander of battleships.|代理战列舰部队司令。
Appointed commander of battleships, through June 1942.|正式任战列舰部队司令，至1942年6月。
Promoted; commander of cruisers until February 1943.|晋升海军中将，任巡洋舰部队司令至1943年2月。
Known among some colleagues as Der kummervolle Vater; unmarried and without children. His guilt and accumulated resentment are increasingly evident in the record, but do not define every part of his life.|部分同僚称他为 Der kummervolle Vater。未婚，无子女。长期的负罪感与怨恨在记载中逐渐明显，但并不能概括他的整个人生。
Cruiser command is renamed the battle group command; serves through January 1944.|巡洋舰部队司令部改称战斗群司令部，任职至1944年1月。
Fleet commander and commander-in-chief of Naval Group North, through July 1944.|任舰队司令兼北方海军集团司令，至1944年7月。
Arrested in connection with the 20 July plot.|因与7月20日事件有关被捕。
Sentenced to death by the Reich Military Court.|由帝国军事法院判处死刑。
Executed in Berlin. His record ends here.|在柏林被处决。档案至此结束。
Tap a plate to eat or drink.|点一下盘子就可以吃，也可以喝饮料。
Everything is finished.|吃完了。
Enjoying|正在品尝
Table for one|单人桌
Change guest|换个客人
The dining room is closed|现在餐厅还没营业
Breakfast 06:00–11:00 · Lunch 11:00–17:00 · Dinner 17:00–22:00|早餐 06:00–11:00 · 午餐 11:00–17:00 · 晚餐 17:00–22:00
Invite someone you have met. You pay for your order and your guest orders separately.|可以邀请认识的人来。你们各付各的。
Talk to someone on the promenade first.|先去港口认识几位朋友吧。
Today only|今日特供
At ease|放松
Potsdam|波茨坦
Open pocket ledger|打开随身账本
End of record|档案结束
Berlin|柏林
Arrest|被捕
Reichskriegsgericht|帝国军事法院
Later years|后期经历
Acting commander|代理司令
Command|指挥
Loss|离世
Family|家庭
Decorations|勋章
Return to Germany|返回德国
The Scapa Flow scuttling is followed by British detention until January 1920.|斯卡帕湾自沉后，被英国扣押至1920年1月。
“Another cup, Falkensee?”|“法尔肯西，再来一杯？”
“I put the milk on your side.”|“奶壶给你放这边了。”
“The sole is excellent today, Falkensee.”|“今天的鳎鱼很不错，法尔肯西。”
“I nearly chose the same thing. May I try a little?”|“我刚才差点也点这个。可以尝一点吗？”
“Keep that corner. It has the most caramel.”|“那一角你留着吧，焦糖最多。”
Theodor Storm|特奥多尔·施托姆
Der Schimmelreiter|白马骑士
The boy studies the dikes and tries to understand the water. Konstantin makes a little sketch of the coast in the margin.|少年仔细观察堤坝，试图弄懂水流。康斯塔丁在书页空白处画了一小幅海岸速写。
Jules Verne|儒勒·凡尔纳
Zwanzigtausend Meilen unter dem Meer|海底两万里
He turns back to the description of the library on board the Nautilus. One day, he thinks, he would like a cabin with room for more books.|他又翻回描写鹦鹉螺号藏书室的那一页。他想，有一天自己的舱室里也能多放几本书就好了。
Annette von Droste-Hülshoff|安妮特·冯·德罗斯特-许尔斯霍夫
Gedichte|诗集
He reads a few lines of Der Knabe im Moor. For the rest of the afternoon he can hear the rhythm of the poem in his footsteps.|他读了几行《沼泽中的少年》。整个下午，走路时仿佛都能听见诗句的节奏。
Heinrich Heine|海因里希·海涅
Buch der Lieder|歌集
A dried cornflower slips out from between two poems. He keeps it between the same pages.|一朵干了的矢车菊从两首诗之间滑出来。他把花夹回原处。
Dog biscuit|狗饼干
Postage stamp|邮票
Postcard|明信片
Sheet music|乐谱
Carry in hand|拿在手里
Read|阅读
Hang|挂起来
Inspect|查看
Drink|喝
Eat|吃
Use|使用
Print|画报
Packed for later|已打包
Signal flag pin|信号旗别针
Konstantin’s striped briefs|康斯塔丁的条纹三角内裤
Porcelain cup|瓷杯
In hand|手持
Hands free|双手空闲
Harbour|港口
daytime|白天
evening|傍晚
wind|有风
snowfall|下雪
The first drops have darkened the paving stones. There is room beneath an awning.|雨点刚落下来，石板路已经湿了一片。路旁的雨棚下还有空位。
Wait for the shower|等雨停
The rail is cold. The farther end of the harbour has disappeared into white.|栏杆有些凉。港口的另一端已经完全隐没在白雾里。
A folded sketchbook, a sheltered seat and ten minutes to spare.|手边有素描本，附近有避风的座位，正好还能腾出十分钟。
Stop to sketch|停下来画画
The piano is playing. There is a moment before the next cup arrives.|钢琴声还没停，下一杯咖啡也还没端来。
Stay at the window|在窗边坐一会儿
The few coins in his pocket rattle against a brass key.|口袋里的几枚硬币碰着铜钥匙，叮当作响。
Count his marks|数数身上的钱
A note has been tucked beside his belongings: “Coffee later, if you have a moment.”|随身物品旁放着一张便条：“有空的话，晚些时候一起喝杯咖啡。”
Read the note|读便条
The evening lamps leave a narrow line of light along the rail.|入夜后，码头的灯光在栏杆上留下一道窄窄的亮线。
Watch the lights|看看灯火
The snow gathers along the edge of the pavement. He cups his hands together.|路边渐渐积起了雪。他把双手拢在一起。
Warm his hands|暖暖手
A fresh gust lifts the loose curls at his nape. He catches his cap.|一阵风掀起他颈后的发梢。他连忙扶住帽子。
Set the cap right|把帽子戴正
Find the First Wireless Officer. Choose React, then Pretend sad.|去找第一无线电官，在互动表情中选择假装难过。
Konstantin blushes and peers past the edge of a handkerchief, a tear on his cheek.|康斯塔丁红着脸，从手帕边缘悄悄往外看，脸颊上还挂着泪。
Share coffee with the First Wireless Officer. Order coffee with extra milk, then take the first sip.|和第一无线电官一起喝咖啡。点一杯多加奶的咖啡，喝下第一口。
A flushed Konstantin holds his coffee with both hands at the window table.|康斯塔丁红着脸坐在窗边，双手捧着咖啡杯。
Sit at the writing desk in the cabin and read the unfinished letter.|坐在舱室的书桌前，读那封没写完的信。
Konstantin raises a cuff to his damp eyes at the writing desk by the porthole.|康斯塔丁坐在舷窗旁的书桌前，抬起袖口擦了擦眼睛。
A shower on the promenade.|港口忽然下起一阵雨。
Beneath the awning, he waits for the rain.|他站在雨棚下等雨过去。
A misty watch on the upper deck.|雾天，在上甲板值更。
Konstantin leans against the rail, then looks back.|康斯塔丁倚着栏杆，回头看了一眼。
Harbour · daytime|港口 · 白天
A quiet bench on an ordinary afternoon.|平常的午后，空着的长椅。
Konstantin sits, opens the sketchbook and draws the harbour.|康斯塔丁坐下来，翻开素描本画港口。
Spend time alone or with company at the café.|独自或与熟人一起在咖啡馆坐一会儿。
Konstantin sits by a sunlit window with a steaming cup.|康斯塔丁坐在有阳光的窗边，杯里的饮料冒着热气。
An ordinary moment aboard.|舰上的寻常片刻。
Konstantin sits in his cabin and counts coins.|康斯塔丁坐在自己的舱室里数硬币。
Get to know the First Wireless Officer.|和第一无线电官慢慢熟悉起来。
Konstantin reads a small note, his cheeks pink.|康斯塔丁读着一张小便条，脸颊微红。
Harbour · evening|港口 · 傍晚
Stay out after the evening lamps are lit.|夜灯亮起后在外面多待一会儿。
From behind, Konstantin rests both elbows on the rail, then looks aside.|从背后看，康斯塔丁双肘搭在栏杆上，随后向一旁望去。
Harbour · wind|港口 · 有风
A fresh breeze along the quay.|码头上起了一阵风。
Konstantin holds his cap against a gust.|康斯塔丁伸手扶住帽子。
Harbour · snowfall|港口 · 下雪
Go out on a snowy day.|下雪的时候出去走走。
Konstantin stands beneath falling snow and cups his hands to warm them, then looks ahead.|康斯塔丁站在雪中，拢着双手暖了一会儿，又向前望去。
No new moment right now. Walk, visit the café or spend time on deck. The weather, hour and acquaintances will change what happens.|暂时没有新事件。可以去散步、坐坐咖啡馆，或到甲板上待一会儿。天气、时间和认识的人都会影响遇到的事。
Unlocked an illustration|解锁了一幅插画
Skip scene|跳过剧情
Squared the loose papers on the cabin desk.|把舱室书桌上的文件理整齐了。
Went below to the cabin.|下到舱室休息。
Found all six pairs at the window table.|在窗边的桌上找齐了六组配对。
Spoke with Kapitän zur See Moritz von Egidy.|与莫里茨·冯·埃吉迪上校交谈。
Copied the bridge clock into the log.|把舰桥时钟的时间抄进了日志。
Completed the day plan · +1.00 M|完成了当天安排 · +1.00 马克
Rested · Energy +35|休息过了 · 精力 +35
The practice word was RED. Find the duty sailor.|练习口令是 RED。去找值勤水兵。
I tried the little étude at the music shop.|在乐器店试弹了那首小练习曲。
A clear note across the water.|清脆的响声传过水面。
Four hours on deck.|在甲板上待了四个小时。
Weather at the stern|舰艉天气
Observation entered in the journal.|观测结果已记入日志。
Watched the water through the binoculars.|用望远镜观察了海面。
Ripples spread across the water.|水面泛起一圈圈波纹。
The canvas is dry under his palm.|手掌下的帆布已经干了。
Scanned the water from the signal station.|在信号站观察了水面。
You make a note of the visibility.|记下了当前的能见度。
Wrapped in paper · In your satchel|用纸包好了 · 已放进随身包
Checked the wireless log.|检查了无线电日志。
The columns are in order.|各栏记录都没问题。
Took coffee to the First Wireless Officer on deck.|给甲板上的第一无线电官送了咖啡。
A quiet moment at the rail.|在栏杆边安静地待了一会儿。
He recognised the bridge from the shape of its towers.|他认出了画上桥塔的轮廓。
Passed the word to the sailor. He gave me a signal flag pin.|把口令传给了水兵。他送了我一枚信号旗别针。
Signal delivered · Flag pin received|口令已传达 · 获得信号旗别针
Postcard sent to Bremen.|明信片已寄往不来梅。
Postage stamp collected.|领取了邮票。
Bridge postcard received.|拿到了一张印着桥的明信片。
Both views of the Jade are in the newsstand window.|亚德湾的两幅风景照都摆进了报摊橱窗。
The sheet belongs to the music shop.|这张乐谱是乐器店的。
Sheet music · E G D C E|乐谱 · E G D C E
A chapter finished · Energy +10|读完了一章 · 精力 +10
Checked the lamp delivery.|核对了送来的灯具。
Count confirmed · +0.50 M|数量核对无误 · +0.50 马克
Close view · Press F to reset|近距离视角 · 按 F 恢复
Daylight · 14:00|白天 · 14:00
Made friends with the dachshund at Café Möwe.|和海鸥咖啡馆的腊肠狗熟悉起来了。
Shore allowance received|收到上岸津贴
Shore allowance|上岸津贴
An hour passes.|过了一个小时。
A fresh afternoon · +1.00 M|清爽的午后 · +1.00 马克
A long conversation over coffee.|喝着咖啡聊了很久。
Pastries packed in the satchel.|点心已经装进随身包。
A quiet chapter.|安静地读了一章。
Watched the steam train leave the harbour.|目送蒸汽火车驶离港口。
Returned the watch book to Hagedorn.|把值更簿还给了哈格多恩。
Off watch.|下更了。
His moustache came loose. I said nothing to the others.|他的胡子松开了。我没告诉其他人。
A silver wake, drawn in pencil.|用铅笔画下银白的尾迹。
A few minutes of quiet.|安静了几分钟。
M for deck plan|按 M 查看甲板平面图
V for passage options|按 V 查看航行选项
See Service & memories|查看服役与回忆
In your satchel|已放进随身包
Daylight|白天
Received a present|收到礼物
Photograph saved|照片已保存
To Bremen, with love.|致不来梅的亲人。
Delivery completed|跑腿完成
Shared a table at Hotel zur Jade.|在亚德旅店一起吃了顿饭。
Talked over the last crumbs.|吃完饭后又聊了几句。
Returned the watch book.|归还了值更簿。
Kept his little secret.|替他保守了一个小秘密。
Delivered a parcel.|送达了一个包裹。
Held hands during a walk.|散步时牵了手。
Went for a walk together.|一起散了步。
Walked to Café Möwe together.|一起走到海鸥咖啡馆。
Met on the daily rounds.|在日常巡视中碰了面。
Spent time watching the launches.|一起看了会儿来往的小艇。
A walk together|一起散步
Met again in Wilhelmshaven.|在威廉港再次见面。
Talked together|聊了一会儿
A short conversation|简短交谈
West pier photographed.|拍下了西码头。
East pier photographed.|拍下了东码头。
Met the dachshund at Café Möwe.|在海鸥咖啡馆遇见了腊肠狗。
Cloth bindings · 0.55 M each|布面精装书 · 每本 0.55 马克
On wall|已挂在墙上
Choose a print to buy. Hang any owned print in the cabin.|挑一张喜欢的画报。买下后就可以挂在舱室里。
For the cabin|布置舱室
Choose someone you know in town.|选一位在城里认识的人。
Meet someone on your walk first.|先去散步，认识几位朋友吧。
There are no wrapped gifts in the satchel.|随身包里没有准备好的礼物。
Choose a keepsake to give away.|挑一件纪念品送人。
Delivery|送货
Gift|礼物
Printed poster|印刷画报
Errand|跑腿
A GIFT|礼物
Ship study|舰船模型
Light cruiser|轻巡洋舰
Battlecruiser|战列巡洋舰
Dreadnought|无畏舰
Full hull|全舰
From above|俯视
Bridge|舰桥
Boats|小艇
Funnels|烟囱
Stern|舰艉
Overall view|全舰概览
Broadside|舷侧
Amidships|舰体中部
Magnification|放大倍率
Drag to turn · Scroll to zoom · Fittings and dimensions are simplified for play.|拖动转动视角 · 滚轮缩放 · 舰上设备和尺寸为游戏简化模型。
Three narrow funnels and single shielded guns.|三座细长烟囱，以及带炮盾的单装炮。
One forward turret, two staggered wing turrets and a raised pair aft.|舰艏一座炮塔、两座错开的舷侧炮塔，舰艉两座背负式炮塔。
Two superfiring pairs, inboard boats and two slender pole masts.|舰艏和舰艉各有一组背负式炮塔，小艇布置在舰体中部，两座细长桅杆。
Five centreline turrets. The middle one is between the funnels.|五座炮塔均在中轴线上，中间一座位于两座烟囱之间。
The red lower hull, screws and rudder are visible below the waterline.|水线以下可以看到红色舰底、螺旋桨和舵。
The bow points to the right. Follow the boat stowage and the open runs of planking.|舰艏朝右，可以观察小艇的存放位置和木甲板。
Look for the bridge wings, searchlights, rangefinder and yardarms.|可以观察舰桥翼台、探照灯、测距仪与桅杆横桁。
Three narrow uptakes are visible between the masts.|两座桅杆之间可以看到三座细长的烟囱。
Look down between the funnels to see the boat cradles and davits.|从烟囱之间向下看，可以看到小艇支架和吊艇架。
The raised after turret carries a white recognition ring. The ensign flies at the stern.|后部较高的炮塔上有白色识别环，舰艉悬挂军舰旗。
Inspect the after gun positions, deck fittings and the ensign.|观察舰艉炮位、甲板设施和军舰旗。
Board ship|登舰
Konstantin in his current uniform|康斯塔丁目前的军服
Konstantin L. von Falkensee|康斯塔丁·L.·冯·法尔肯西
Konstantin L.|康斯塔丁·L.
Konstantin Leopold|康斯塔丁·利奥波德
von Falkensee|冯·法尔肯西
Gloves|手套
Book|书
Cup|杯子
Use the cabin wardrobe to change his clothes.|可以在舱室衣柜里更换军服。
Full-length portrait of Konstantin in his current uniform|康斯塔丁当前军服的全身立绘
Transparent PNG · 808 × 1456. You can also right-click or press and hold the image to save it.|透明背景 PNG · 808 × 1456 像素。也可以右键或长按图片保存。
Download PNG|下载 PNG
Live uniform preview|军服预览
Hour|小时
Minute|分钟
Morning|早晨
Afternoon|下午
Night|夜间
Today|今天
Choose piece|选择曲目
Free play|自由弹奏
Practice|练习
Sound on|声音开启
Sound off|声音关闭
Restart|重新练习
● Record|● 录音
■ Stop|■ 停止
Record|录音
Sustain|延音
Sustain on|延音开启
Sustain off|延音关闭
Listen|试听
Play take|播放录音
Stop|停止
Playback|回放
Recording|录音中
No recording|暂无录音
Keys|音域
Keys · C3–C5|音域 · C3–C5
Keys · C4–C6|音域 · C4–C6
Z & Q rows · Space for sustain|Z、Q 两排按键 · 空格键延音
Try a chord or record your own tune.|试试弹个和弦，也可以录下自己的曲子。
Hold several keys together. Record keeps your latest take in this browser.|可以同时按下多个琴键。录音会在当前浏览器中保存最近一次演奏。
Listening|试听中
Finished|完成
Well played.|弹得不错。
Try it again for a clean performance.|可以再试一次，争取把音弹准。
Every note right on the first try!|所有音都一次弹对了！
Follow the gold key at your own pace. A missed note won’t reset the piece.|跟着金色提示的琴键按自己的节奏弹。弹错了也不用从头再来。
Ready. The first key starts a new take, replacing the previous one when you stop.|准备好了，按下第一个琴键就开始录音。停止后将替换上一次录音。
The crossing|渡口
Afternoon on the Jade|亚德湾的午后
Ode to Joy|欢乐颂
Beethoven|贝多芬
theme|主题
The little ferry|小渡船
A walk in Bremen|不来梅散步
After the rain|雨后
Lento|慢板
Andante|行板
Waltz|圆舞曲
Adagio|柔板
A tune for the crossing · Story complete. Choose another piece or keep playing freely.|渡口的旋律 · 剧情完成了。可以选另一首曲子，也可以继续自由弹奏。
E · Read the letter or use the desk|E · 读信或使用书桌
E · Bunk   /   Walk to stand up|E · 床铺 / 移动即可起身
Walk around the cabin. Left to right, the bunk, shelf and framed print, writing desk and porthole, gramophone and wardrobe.|在舱室里走动。由左至右是床铺、书架与画框、书桌和舷窗、留声机与衣柜。
Café interior. Door on the left, window table in the middle, pastry counter on the right.|咖啡馆内景。左侧是门，中间是窗边桌，右侧是点心柜台。
3D harbour walk|港口三维散步
Please enable WebGL and hardware acceleration, then reload.|请启用 WebGL 和硬件加速，然后重新加载。
Filter achievements|筛选成就
“The usual” is available inside Café Möwe.|海鸥咖啡馆已经可以点老样子了。
Your guest orders a coffee and pays separately.|客人会自己点咖啡并单独付款。
Playing from the beginning. Listen, then try again.|从头播放。听一听，再试试看。
Listen again. The melody takes a different turn.|再听一遍，旋律在这里不一样。
Your drinks are still on the table.|你们点的饮料还放在桌上。
Who will join you at the window table?|想请谁来窗边坐坐？
Six pairs of illustrated cards are tucked inside the newspaper.|报纸里夹着六对带插画的卡片。
Listen for the first few notes. Which piece is playing?|听一下开头几个音，能认出是哪一首吗？
Talked at the window table.|在窗边聊了会儿。
Ask about the harbour|聊聊港口
Ask about the newspaper|聊聊报纸
Shared a dessert.|一起吃了份甜点。
Shared coffee at Café Möwe.|在海鸥咖啡馆一起喝了咖啡。
You take a sip. There is still time for a sketch.|抿了一口咖啡。还有时间画张速写。
Empty cups. The boat has passed the window.|杯子已经空了。窗外的小艇也驶过去了。
Look at the chart|查看海图
Ask about the First Officer|问问第一军官
Report the harbour entrance clear|报告港口入口情况
Read the service record|阅读服役记录
Chart room|海图室
An illustrated chart of the Jade and its channel|亚德湾及航道示意图
Copy the time into the log|将时间记入日志
Speak with the captain|与舰长交谈
Return to deck|返回甲板
Commanding officer|舰长
First Officer|第一军官
Jade approach|亚德湾入口
Reported to the captain.|向舰长报到了。
Spoke with the captain.|与舰长交谈。
Reported a clear harbour entrance to the captain.|向舰长报告了港口入口情况。
Falkensee assisted with damage control under Hagedorn. His record later lists the Iron Cross, Second Class.|法尔肯西曾在哈格多恩的指挥下参与损害管制。此后档案记载他获授二级铁十字勋章。
Begin|开始
Finish the scene|结束剧情
A visitor may call at your desk after 18:00.|18:00 之后，可能有人到书桌边拜访。
Finished a first hand of Skat. Took two exercises back to the cabin.|打完第一局斯卡特牌，拿着两份练习回到舱室。
Met again in the wardroom. He remembered the milk.|在军官餐厅再次碰面。他还记得牛奶。
Another visit. No particular reason this time.|又一次拜访。这次倒没什么特别的事。
Ignore effects for this period|忽略这段时期的影响
Keep the story expression|保留剧情表情
Completed a conversation.|聊完了一次。
Illustrations from Konstantin’s walk.|康斯塔丁散步时的插画。
Stay here|留在这里
Look at the first group. Dot, dash, dot is R.|看看第一组，点、划、点是 R。
Stay for a watch|留在这里值一班更
Show him both sketches|给他看看两张速写
Put the sketches away|收起速写
Collect your prepaid stamp|领取预付的邮票
Pick out a sample postcard|挑一张样品明信片
Lend both prints to the newsagent|把两张照片借给报摊
Take the loose sheet|拿起散页乐谱
Help check the manifest|帮忙核对清单
Remember the two loose lamps.|别忘了另外两盏灯。
Ask the dog to follow|让小狗跟着
Walking together · Holding hands|牵着手一起走
The bench is warm under his hands.|长椅摸起来有些暖。
There is room by the armrest.|扶手旁还有空位。
Hear the signal|听信号
Open the sketch|打开速写
Make a pencil sketch|画一张铅笔速写
Watch the horizon|望向地平线
Follow the launch|观察小艇
The night tray is out. A covered pot of coffee stands beside it.|夜间餐盘已经摆好了，旁边还有一壶盖好盖子的咖啡。
There is coffee on the stove and a plate of sandwiches.|炉子上有咖啡，旁边摆着一盘三明治。
The water is very blue today.|今天海水很蓝。
I found a café you would like.|我找到了一家你应该会喜欢的咖啡馆。
Illustrated harbour guide|港口图文指南
Ride to the west pier|乘车去西码头
Skat at Café Möwe|海鸥咖啡馆的斯卡特牌
Kiel · November|基尔 · 十一月
Your order is still on the table. Finish your drinks or leave the café before setting out.|点的东西还在桌上。准备出发时，可以先喝完或离开咖啡馆。
You have no prints yet. Use the camera on your walk.|还没有照片，散步时可以用相机拍几张。
The launch is alongside. The coxswain is waiting for passengers.|小艇已经靠过来了，艇长正在等乘客。
The bell rope hangs just above the deck.|舰钟的绳索垂在甲板上方。
One link lies flat, the next stands on edge. A fleck of white paint marks the chain where it runs into the hawsepipe.|锚链一环横着，一环竖着。在通向锚链孔的地方留有一小块白色油漆标记。
The thermometer sits in a slatted white box. The pencil in the margin of the log has been sharpened at both ends.|温度计放在白色百叶箱里。日志旁的铅笔两头都削好了。
Two launches sit high in the davits. Canvas covers are lashed over the thwarts.|两艘小艇高挂在吊艇架上，用绳子把帆布罩固定在艇上。
Signal flags are folded into their locker. There is an unobstructed view over the water.|信号旗折好收在柜子里，这里能毫无遮挡地望向海面。
The ticking of a clock is just audible between bursts of static. A fresh page lies open in the log.|杂音间隙里能隐约听见时钟的声音。日志翻开了新的一页。
Konstantin has no shipboard posting during this interval.|康斯塔丁在这段时间没有舰上任职。
Set the world date. Your photographs, friendships, purchases and keepsakes are preserved.|调整游戏日期。照片、人际关系、购入的物品和纪念品都会保留。
Suggested shore days and selected sea passages. Month-only postings start on the first. Sailing windows are simplified for play.|建议上岸的日期和部分航海时段。仅有月份的任职记录从月初算起，航海时段是游戏化简化。
The colour change can also be switched off separately under Scene filters.|也可以在场景滤镜中单独关闭色调变化。
White cover, black band and peak. Gold oak leaves surround the red, white and black cockade. The Imperial crown sits above it.|白色帽顶、黑色帽墙与帽檐。金色橡叶围绕红白黑帽徽，上方是帝国皇冠。
Five pairs of gilt buttons close the dark double-breasted coat. Three buttons flank each side of the rear vent. A single narrow stripe and crown mark the cuff of a Leutnant zur See.|深色双排扣公服有五对镀金纽扣，背面开衩两边各有三颗纽扣。海军少尉的袖口有一道细军衔条与皇冠。
Pixel interpretation. The black and white bow belongs to Konstantin.|像素画展示，黑白蝴蝶结为康斯塔丁的个人饰品。
The silver brocade reads as white in sunlight. Grey and red threads run through it. The gilt buckle bears a crowned anchor. The sheathed sabre hangs at the left hip.|银色织带在阳光下呈白色，其中织有灰色和红色丝线。镀金带扣为带皇冠的锚徽，带鞘的海军刀悬在左侧。
Dress study · Hermann Historica A109m, lot 7472 · Philipp Militaria 1646913247 · Australian War Memorial REL/07064. Ceremonial equipment is shown in the full-length portrait.|制服参考 · Hermann Historica A109m 第7472号拍品 · Philipp Militaria 1646913247 · 澳大利亚战争纪念馆 REL/07064。全身立绘展示礼仪装备。
Pale blue and white striped briefs|浅蓝白条纹三角内裤
A pair of pale blue-and-white striped briefs, with a small laundry label: K. L. v. Falkensee.|一条浅蓝白条纹的三角内裤，洗衣标签上写着 K. L. v. Falkensee。
Wind combs the surface into bands of dark and light. He rests his hands on the rail.|风把水面吹出明暗交错的波纹。他把手搭在栏杆上。
The reflections of the harbour lamps break apart in the wake of a launch.|港口的灯影在小艇尾迹中散开。
There is a slight swell against the hull. The breeze lifts the ends of his ribbon.|细浪轻轻拍打舰体，微风吹起他的帽带末端。
A gull circles above the distant water, its wings almost invisible when it turns.|远处的海面上一只海鸥在盘旋，转弯时几乎看不见翅膀。
Across the water, a lantern swings in a slow arc, then vanishes behind a shed.|水对面的灯缓缓晃过一道弧线，随后消失在棚屋后。
A launch crosses the harbour. Through the glasses he can make out the white paint on its bow.|一艘小艇穿过港口。透过望远镜，可以认出艇艏的白漆。
Café piano recordings and licences|咖啡馆钢琴录音与授权
Choose a record|选择唱片
Playback position|播放进度
Choose audio file|选择音频文件
Audio link|音频链接
Play|播放
Remove|移除
Volume|音量
Repeat|循环播放
Import a record|导入唱片
No file chosen|尚未选择文件
Import & play|导入并播放
Record case unavailable|唱片库无法使用
Browser storage unavailable. New records may last only until reload.|浏览器存储不可用，新唱片可能只保留到刷新前。
Imported records stay in this browser. Only add music you have permission to play.|导入的唱片只保存在当前浏览器里。请添加有权播放的音乐。
Press Play to start the record.|点击播放，开始播放唱片。
Could not play this source. Try an MP3 file or a playable HTTPS audio link.|无法播放这个来源，请试试 MP3 文件或可播放的 HTTPS 音频链接。
Playback failed. Check the file format or use a direct HTTPS audio link.|播放失败。请检查文件格式，或使用 HTTPS 音频直链。
Or paste a direct HTTPS audio link|或粘贴 HTTPS 音频直链
Record removed from this browser.|唱片已经从这个浏览器移除。
Choose an audio file or paste a direct HTTPS audio link.|请选一个音频文件，或粘贴 HTTPS 音频直链。
Offered a biscuit.|喂了块饼干。
Greeted the dachshund.|和腊肠狗打了招呼。
Conditions|天气状况
Season|季节
Familiarity grows through time spent together. Trust grows through completed conversations, shared activities and kept promises.|相处时间越长，就越熟悉对方。完成对话、一起活动、遵守约定都会增加信任。
Walking together and giving presents also build trust. Taking time apart never lowers it.|一起散步和送礼也会增加信任。一段时间没见面不会降低好感。
Pick up one small delivery, then bring it to its destination. Each errand can be completed once per day.|领取一件小包裹，然后送去目的地。每项跑腿每天可以完成一次。
Weather changes in three-hour watches. These are simulated conditions, not an archival weather record.|天气每三小时变化一次。这是模拟天气，不是历史天气记录。
Automatic weather|自动天气
Calendar season|随日历变化
Choose a season to change scenery and daylight without altering the date. Calendar season follows the in-game date.|可以选择季节，仅改变场景和日照，不修改日期。随日历变化则使用游戏当天对应的季节。
PERSONALAKTE · KLvF|个人档案 · KLvF
SMS Victoria Louise|维多利亚·路易丝号
Marinestation der Nordsee|北海海军基地司令部
Kleiner Kreuzer Hamburg|轻巡洋舰汉堡号
Torpedo- und Nachrichtenschule|鱼雷与通信学校
Lehrer für Funkentelegraphie|无线电报教官
Pressereferent für Marineangelegenheiten|海军事务新闻专员
Admiral Graf Spee|施佩伯爵海军上将号
Befehlshaber der Schlachtschiffe|战列舰部队司令
Befehlshaber der Kreuzer|巡洋舰部队司令
Befehlshaber der Kampfgruppe|战斗群司令
Flottenchef · MGK Nord|舰队司令 · 北方海军集团司令部
Before naval service|参军前
Unavailable watch · no combat scenes|海上勤务 · 不含战斗场景
Restore story effects|恢复剧情影响
Auf der Seydlitz|在塞德利茨号上
Ein schwerer Sommer|那个艰难的夏天
Eine Runde Skat|一局斯卡特牌
Nach dem Skagerrak|斯卡格拉克海战之后
Wieder im Dienst|重返岗位
In der Offiziermesse|在军官餐厅
Besuch in der Kammer|舱室里的拜访
Der leere Stuhl|空椅子
Hohenzollern House Order · Bremen Hanseatic Cross|霍亨索伦皇家勋章 · 不来梅汉萨十字勋章
Import a picture|导入图片
This image could not be decoded. Try PNG, JPEG or WebP.|无法读取这张图片，请试试 PNG、JPEG 或 WebP 格式。
Souvenirs from the quay|码头纪念品
Keep a memento or give one to a friend.|可以买一件自己留着，也可以送给熟人。
Change the print in the frame. Your own picture is reduced to a small, warm-toned pixel print and saved on this browser only.|可以更换画框中的图片。上传的图会变成小幅暖色像素画报，只保存在当前浏览器中。
Platform at the bridge|桥边站台
The train continues beyond the yard gates. The promenade ends here.|火车继续驶向港外，散步路线在这里暂时结束。
Konstantin at the table. Click his food to eat, or his portrait to change expression.|康斯塔丁坐在餐桌边。点食物进食，点人物调整表情。
Listening…|正在听……
Invite an officer you have already met. A guest spends the day ashore and keeps his own posting.|邀请一位已经认识的军官。客人会当天上岸，不改变原本的任职。
Meet an officer in person first. His name will appear here.|先和军官本人见面，他的名字就会出现在这里。
A reply has arrived. Your guest will meet you on the quay today.|收到回信了，客人今天会到码头见面。
Fictional leave windows based on postings and selected ship movements. Private duty rosters are unknown. Visiting does not reassign officers to your ship.|休假时段根据任职和部分舰船行程作游戏化安排，实际个人值勤表未知。拜访不代表调任。
Try a question about work, music, the weather or a walk. Questions stay on this device.|可以问问工作、音乐、天气或散步。输入的内容保存在本设备上。
No shore visits during this passage.|航行期间不能上岸拜访。
You are away from Wilhelmshaven.|目前不在威廉港。
No visit arranged for this date.|这天没有安排拜访。
Sketch page|素描页
Drawing…|绘制中……
‹ Prev|‹ 上一页
Next ›|下一页 ›
From the deck. The two towers, just before the span turns.|从甲板上看去，桥跨转动之前的两座桥塔。
The hook hangs clear of the quay.|吊钩悬在码头上方。
Café Möwe. He moved the milk jug out of the way.|海鸥咖啡馆。他把奶壶移到了一边。
The First Wireless Officer|第一无线电官
He said he could sit still for five minutes. He lasted three.|他说自己能坐着不动五分钟。结果只坐了三分钟。
Your own page. Draw with a mouse, a finger or a stylus.|这是你的画页，可以用鼠标、手指或触控笔画画。
Session only · Storage full|仅本次有效 · 存储空间已满
Pencil marks save in this browser.|画好的线条会保存在当前浏览器中。
Session only · Storage unavailable|仅本次有效 · 存储不可用
Erster Offizier · First Officer|第一军官
Korvettenkapitän Max Hagedorn|海军少校马克斯·哈格多恩
Later historical postings|此后的历史任职
Stow the pennants from left to right in the order on the inventory slip.|按清单上的顺序从左到右整理信号旗。
His pencil pauses at the edge of the page. A line of silver runs under the stern.|铅笔在纸边停了一会儿。舰艉下方拖着一道银色尾迹。
Through the grating come the smell of warm oil and the steady tick of machinery.|格栅下传来温热的机油气味和规律的机械声。
All four pennants stowed.|四面旗都收好了。
View through the wheelhouse windows|透过驾驶室窗户的视野
Bridge clock checked|已核对舰桥时钟
Signed the watch book · K. L. v. Falkensee.|已签署值更簿 · K. L. v. Falkensee。
Born 20 July 1876. Entered the navy on 4 April 1893. Promoted to Korvettenkapitän on 29 August 1910. Adjutant at the Imperial Dockyard in Kiel until August 1914, then First Officer of Seydlitz.|1876年7月20日出生，1893年4月4日加入海军，1910年8月29日晋升海军少校。1914年8月前担任基尔帝国船厂副官，随后出任塞德利茨号第一军官。
Hagedorn remained on Seydlitz until February 1916. He commanded Stuttgart from February to December 1916, was promoted to Fregattenkapitän on 24 April, and then commanded Emden until August 1917.|哈格多恩在塞德利茨号服役至1916年2月。1916年2月至12月担任斯图加特号舰长，4月24日晋升海军中校，随后担任埃姆登号舰长至1917年8月。
The meetings, appearance and detachable moustache belong to the author’s fictional interpretation. Sources are in Historical notes.|游戏里的相遇、外貌和可以取下的胡子是作者的虚构设定。历史资料见历史注释。
Konstantin is the author’s original character. His unusually early career and private life follow KLvF 1911–1944. Dialogue, friendships, prices, railway rides and shops are fictional.|康斯塔丁是作者的原创人物。他不同寻常的早期履历和私人生活依据 KLvF 1911–1944。对话、友情、价格、火车体验和店铺为虚构。
Für Elise|致爱丽丝
Moonlight Sonata · I|月光奏鸣曲 · 第一乐章
Clair de lune|月光
Nocturne in A-flat major|降A大调夜曲
Nocturne No. 6 in G minor|G小调第六夜曲
Gymnopédie No. 1|第一首金诺佩蒂
Ludwig van Beethoven|路德维希·范·贝多芬
Claude Debussy|克洛德·德彪西
Frédéric Chopin|弗雷德里克·肖邦
Erik Satie|埃里克·萨蒂
Suite bergamasque|贝加莫组曲
Lent et douloureux|缓慢而忧伤
Restaurant music|餐厅音乐
Prelude in C major · arrangement|C大调前奏曲 · 编配
Johann Sebastian Bach|约翰·塞巴斯蒂安·巴赫
Ah! vous dirai-je, Maman · theme|小星星变奏曲 · 主题
Wolfgang Amadeus Mozart|沃尔夫冈·阿马德乌斯·莫扎特
Ode to Joy · piano arrangement|欢乐颂 · 钢琴编配
Browse the music shop|逛逛乐器店
Look through the music|挑选音乐用品
Ask the shopkeeper|找店主聊聊
Back to the music shop|返回乐器店
Sheet music, records and small musical keepsakes.|乐谱、唱片，还有一些音乐相关的小物件。
Small gifts from the music shop.|乐器店的小礼品。
Blank music manuscript|空白五线谱本
Decorated record sleeve|装饰唱片套
Pitch pipe|定音器
Look out the window|看看窗外
Talk about the music|聊聊音乐
Listen to the music|听会儿音乐
Talk about the meal|聊聊菜品
Sit quietly|安静地坐一会儿
He sets the napkin beside his plate and looks out over the water.|他把餐巾放在盘子旁边，望向窗外的水面。
“The light on the water changes every minute.”|“水面上的光每时每刻都在变。”
He watches the reflection of the lamps on the water.|他望着水面上的灯影。
“I like this piece. Shall we listen for a moment?”|“我喜欢这首曲子。一起听一会儿？”
He listens to the music until the last notes fade.|他静静听着，直到最后几个音消失。
“There is still room for another little dessert, is there not?”|“是不是还可以来一份小甜点？”
“The kitchen has done well today.”|“今天厨房做得不错。”
“We need not say anything for a while.”|“可以安静地坐一会儿，不必说话。”
He folds his napkin and rests his hands on the table.|他叠好餐巾，把双手放在桌上。
Talked at Hotel zur Jade.|在亚德旅店聊了一会儿。
Wardroom door|军官餐厅门口
Forward lookout|舰艏瞭望台
Cabin hatch|舱室舱口
Stern rail|舰艉栏杆
Deck bench|甲板长椅
Forecastle bench|艏楼长椅
Quartermaster|舵手
Before bed|睡前
Correct|答对了
Collect|领取
A table by the window with|在窗边与
All six pairs|六对已找齐
AM HAFEN|港口
HAFENBAHN|港口铁路
WACHBUCH|值更簿
Cabin collection|舱室唱片收藏
Paused|已暂停
Playing|播放中
Linked recording|链接音频
Private record|私人唱片
Keep listening|继续听
“Time for a turn along the quay, Falkensee?”|“法尔肯西，有空沿着码头走一圈吗？”
“You have your sketchbook with you. May I look through it later?”|“你带着素描本。晚些时候可以让我看看吗？”
“You keep looking at the clock. Do you have somewhere to be?”|“你一直在看时间。等会儿有事？”
“Is it straight? Be honest, Falkensee.”|“戴正了没有？法尔肯西，说实话。”
“One gust and half the moustache was gone.”|“一阵风，半边胡子就没了。”
“Look at that cloud. What would you make of it?”|“看看那朵云。你打算怎么画？”
“Falkensee? I wanted to show you something. Have you a moment?”|“法尔肯西？有点东西想给你看看。有空吗？”
“You left your pencil with me yesterday. Here.”|“你昨天把铅笔落在我这儿了。给你。”
“May I walk with you a little? I could use some air.”|“可以跟你走一会儿吗？我想出去透透气。”
“Play the opening again. Just the first four bars.”|“再弹一次开头吧。前四小节。”
“Is that Chopin? I know that passage, but the title escapes me.”|“肖邦的曲子吗？这一段我听过，曲名倒想不起来了。”
“The water came out well. How did you do the reflections?”|“海水画得很好。倒影是怎么画的？”
“Leave the funnel as it is. The smoke really does drift at an angle.”|“烟囱就这样吧。烟本来就是斜着飘的。”
“We can just stay here for a few minutes.”|“也可以就在这里坐几分钟。”
“Two short exercises will do for tomorrow. Let the beginners listen first.”|“明天做两个简短的练习就够了。先让初学的人听一遍。”
“Can you hear the pauses too? They matter just as much.”|“听到那些停顿了吗？它们也一样重要。”
“Gladly. You set the pace.”|“好。按你的步子来。”
“There and back?”|“走一个来回？”
“What do you mean?”|“你的意思是？”
“Nothing comes to mind just now. What do you think?”|“暂时没想到什么。你觉得呢？”
“Falkensee! How are you getting on aboard your new ship?”|“法尔肯西！在新舰上一切还好吗？”
“You still recognise me? Even with the new moustache?”|“还认得出我？换了新胡子也认得？”
“There you are. I saved you a seat.”|“来了。给你留了个座位。”
“The air is clearer by the water today.”|“今天水边的空气要清爽一些。”
“Good morning. Have you eaten yet?”|“早安。吃过早饭了吗？”
“Good evening. Still up?”|“晚安。还没休息？”
“Good afternoon, Falkensee. Have you a moment?”|“日安，法尔肯西。有空吗？”
“On Seydlitz I expect a concise report. You know how.”|“在塞德利茨号上，报告要简洁。你知道怎么做。”
“The watch book, Falkensee. With the time, please.”|“法尔肯西，值更簿。这次请把时间写上。”
“You have time for a walk now.”|“现在你可以去散步了。”
“Of course I remember. Plenty of milk. A great deal of milk.”|“当然记得。多加奶，很多奶。”
“One moment, Falkensee. Do you mean Hagedorn, by any chance?”|“等一下，法尔肯西。你说的是哈格多恩先生吗？”
“What a surprise. Thank you!”|“真是没想到。谢谢你！”
UI|界面
“Black for me. I’ll order the milk for you at once.”|“我喝黑咖啡。你的那份，我替你把牛奶也点上。”
“There’s a free table by the window. We can count the tugs.”|“窗边还空着一桌。坐那儿，正好数数过往的拖船。”
“The last slice is yours. I’ve already had two.”|“最后一块留给你。我已经吃了两块了。”
“Fish with mashed potatoes? I had a feeling you’d choose that.”|“鱼配土豆泥？我就猜你会选这个。”
“You needn’t explain anything to me. Shall I stay?”|“不用跟我解释。要我陪你一会儿吗？”
“One moment. I didn’t quite catch the question.”|“等一下，刚才那句我没听清。”
“Best stay under cover. It’ll thicken in a moment.”|“先在这儿避一避吧。看样子，一时半会儿好不了。”
“With you I don’t have to fill every silence. I like that.”|“跟你待在一起，没话说的时候就能安安静静地待着。我喜欢这样。”
“I’m always glad to see you.”|“每次见到你，我都很高兴。”
“We haven’t known each other long. Tell me something about yourself.”|“咱们认识还没多久。说说你自己的事吧。”
“I’m just visiting today. How do you like your new post?”|“今天只是过来看看你。新职务还习惯吗？”
“This time you’re the First Wireless Officer, Falkensee.”|“这回你是第一无线电官了，法尔肯西。”
“We stay aboard until we’re back in port.”|“得等回港了才能上岸。”
“I’m quite sure you could explain that better than I could.”|“这个嘛，还是你比我讲得明白。”
“There’s still coffee in the wardroom. Coming?”|“军官餐厅还有咖啡。一起去？”
“It’ll hold. I used twice as much wax today.”|“这回掉不了。我今天抹了双份的蜡。”
“Coffee”|“咖啡”
“Duty”|“值勤”
“Music”|“音乐”
“A walk”|“散步”
“Long watch.”|“这班更真长。”
“Glad I came.”|“还好来了。”
“May I stay a bit?”|“我能再待一会儿吗？”
“May I stay?”|“我能留下吗？”
“Falkensee, what on earth—”|“法尔肯西，你这是——”
“Did you just look up to see if I was watching?”|“刚才抬头那一下，是想看我有没有注意你？”
“I’m going to the café in a minute. Come along if you like.”|“我一会儿去咖啡馆。想来的话就一起吧。”
“Here. You can have my seat.”|“来，坐我这儿。”
“As long as you like.”|“想待多久都行。”
“I’m glad you asked me along.”|“很高兴你叫我一起来。”
“Shall we stay here a little longer?”|“在这儿再待一会儿？”
“I can stay.”|“我可以留下。”
“I nearly sent for the surgeon.”|“我差点就去叫军医了。”
“Tea?”|“喝茶吗？”
“You can give that back when you’ve finished.”|“用完了再还我就好。”
“Like this?”|“这样？”
“Mind you get my good side.”|“记得挑我好看的那一边画。”
“Only if you keep the larger piece.”|“那你得把大块的留给自己。”
“Neither am I.”|“我也没有。”
“Same table next time?”|“下次还坐这桌？”
“I remembered the extra milk.”|“我记得，要多加奶。”
“To an afternoon with no one calling us back.”|“但愿这一下午都没人来叫咱们回去。”
“Black. You remembered.”|“黑咖啡。你还记得。”
“I’m glad you came.”|“你能来，我很高兴。”
“A little longer, then.”|“那就再待一会儿。”
“Of course.”|“当然。”
“Der Rhein”|《莱茵河》
Rhine|莱茵河
Pollack|青鳕
Mackerel|鲭鱼
Plaice|鲽鱼
The Rhine|莱茵河畔
Sat together, listening to the wind.|一起坐在长椅上，听了一会儿风。
Fed the two pigs aft.|喂过舰尾的两只小猪。
`
const dict=new Map(raw.trim().split('\n').map(row=>{const i=row.indexOf('|');return [row.slice(0,i),row.slice(i+1)]}))
const folded=new Map([...dict].map(([k,v])=>[k.toLowerCase(),v]))
let lang='en'
try{lang=localStorage.getItem('shoreLanguage')==='zh-CN'?'zh-CN':'en'}catch{}
export const language=()=>lang
const cache=new Map()
export function localize(value){
 if(typeof value==='string'&&value.includes('吕措'))value=value.replaceAll('吕措号','吕佐夫号')
 if(lang!=='zh-CN'||typeof value!=='string'||!/[a-z]/i.test(value))return value
 if(cache.has(value))return cache.get(value)
 const result=translate(value);if(cache.size>1800)cache.clear();cache.set(value,result);return result
}
function translate(value){
 if(lang!=='zh-CN'||typeof value!=='string')return value
 const leading=value.match(/^\s*/)[0],tail=value.match(/\s*$/)[0],s=value.trim()
 if(!s)return value
 let translated=dict.get(s)||folded.get(s.toLowerCase())
 if(!translated&&/[\u3400-\u9fff]/.test(s)){
  const b=s.split(/\s+·\s+/.test(s)?/(\s+·\s+)/:/(\s+\/\s+)/);return b.length>1?leading+b.map((part,i)=>i%2?part:localize(part)).join('')+tail:value
 }
 if(!translated){
  const date=/^(\d{1,2})?\s*(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+(\d{4})$/i.exec(s)
  if(date){const months=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];translated=date[3]+'年'+(months.indexOf(date[2].slice(0,3).toLowerCase())+1)+'月'+(date[1]?+date[1]+'日':'')}
  else if(/^\d+\.\s+/.test(s)){const [,n,label]=s.match(/^(\d+\.\s+)(.+)$/);translated=n+localize(label)}
  else if(/^\d+ selected\s*·\s*[\d.]+ M\s*\/\s*[\d.]+ M available$/.test(s))translated=s.replace(/^(\d+) selected\s*·\s*([\d.]+) M\s*\/\s*([\d.]+) M available$/,'已选 $1 份 · $2 马克 / 可用 $3 马克')
  else if(/^\d+ of \d+ stories finished$/.test(s))translated=s.replace(/(\d+) of (\d+) stories finished/,'剧情 $1/$2')
  else if(/^\d+ of \d+ places visited$/.test(s))translated=s.replace(/(\d+) of (\d+) places visited/,'到访地点 $1/$2')
  else if(/^(.*?)\s+×\s+(\d+)$/.test(s)){const [,name,n]=s.match(/^(.*?)\s+×\s+(\d+)$/);translated=localize(name)+' × '+n}
  else if(/^(\d+(?:\.\d+)?) marks$/.test(s))translated=s.replace(' marks',' 马克')
  else if(/^\d+ days$/.test(s))translated=s.replace(' days',' 天')
  else if(/^\d+ owned$/.test(s))translated=s.replace(/^(\d+) owned$/,'已有 $1 件')
  else if(/^Day \d+$/.test(s))translated=s.replace(/^Day (\d+)$/,'第 $1 天')
  else if(/^\d+ in your satchel$/.test(s))translated=s.replace(/^(\d+) in your satchel$/,'$1 件已放进随身包')
  else if(/^Energy \+\d+$/.test(s))translated=s.replace('Energy','精力')
  else if(/^Trust \+\d+$/.test(s))translated=s.replace('Trust','信任')
  else if(/^Album \d+\/\d+$/.test(s))translated=s.replace('Album','相册')
  else if(/^Put away (.+)$/.test(s))translated='收起'+localize(s.slice(9))
  else if(/^Back in (.+)$/.test(s))translated='回到'+localize(s.slice(8))
  else if(/^Came aboard (.+)\.$/.test(s))translated='登上了'+localize(s.slice(12,-1))+'。'
  else if(/^Visited (.+)\.$/.test(s))translated='去过'+localize(s.slice(8,-1))+'。'
  else if(/^(.+) added to your satchel\.$/.test(s))translated=localize(s.match(/^(.+) added to your satchel\.$/)[1])+'已放入随身包。'
  else if(/^Unlocked an illustration · (.+)\.$/.test(s))translated='解锁插画 · '+localize(s.match(/^Unlocked an illustration · (.+)\.$/)[1])
  else if(/^Received a present · (.+)\.$/.test(s))translated='收到礼物 · '+localize(s.match(/^Received a present · (.+)\.$/)[1])
  else if(/^Played “(.+)” on the upright\.$/.test(s))translated='在立式钢琴上弹奏了《'+localize(s.match(/^Played “(.+)” on the upright\.$/)[1])+'》。'
  else if(/^([+−-]?[\d.]+) M\.$/.test(s))translated=s.replace(' M.',' 马克。')
  else if(/^([+−-]?[\d.]+) M$/.test(s))translated=s.replace(' M',' 马克')
  else if(/^A walk together · (.+)\.$/.test(s))translated='一起散步 · '+localize(s.match(/^A walk together · (.+)\.$/)[1])
  else if(/^Talked together · (.+)\.$/.test(s))translated='一起聊天 · '+localize(s.match(/^Talked together · (.+)\.$/)[1]==='walk'?'A walk':s.match(/^Talked together · (.+)\.$/)[1])
  else if(/^To Bremen, with love\. (.+)$/.test(s))translated='致不来梅的亲人。 '+localize(s.match(/^To Bremen, with love\. (.+)$/)[1])
  else if(/^\d+\s*\/\s*256 notes$/.test(s))translated=s.replace(' notes',' 个音')
  else if(/^\d+ notes saved$/.test(s))translated=s.replace(/(\d+) notes saved/,'已录下 $1 个音')
  else if(/^\d+ notes$/.test(s))translated=s.replace(' notes',' 个音')
  else if(/^You played (.+?)\. Try (.+?) next\.$/.test(s)){const [,a,b]=s.match(/^You played (.+?)\. Try (.+?) next\.$/);translated='你弹的是 '+a+'，下一个音是 '+b+'。'}
  else if(/^Well played\. (.+)$/.test(s))translated='弹得不错。'+localize(s.match(/^Well played\. (.+)$/)[1])
  else if(/^Finished “(.+)”\. Added to your logbook\.$/.test(s))translated='弹完《'+localize(s.match(/^Finished “(.+)”\. Added to your logbook\.$/)[1])+'》，已记入日志。'
  else if(/^E · (.+?)\s*\/\s*Tap an object or walk with WASD$/.test(s))translated='E · '+localize(s.match(/^E · (.+?)\s*\/\s*Tap an object or walk with WASD$/)[1])+' / 点击物件或用 WASD 走动'
  else if(/^E · (.+)$/.test(s))translated='E · '+localize(s.slice(4))
  else if(/^3D model of (SMS .+?) · drag to rotate$/.test(s))translated=localize(s.match(/^3D model of (SMS .+?) · drag to rotate$/)[1])+' 三维模型 · 拖动旋转'
  else if(/^(\d+\s*×\s*[\d.]+) cm$/.test(s))translated=s.replace(' cm',' 厘米')
  else if(/^\d+ turns$/.test(s))translated=s.replace(' turns',' 回合')
  else if(/^Best \d+$/.test(s))translated=s.replace('Best','最佳')
  else if(/^Purse [\d.]+ M$/.test(s))translated=s.replace('Purse','余额').replace(' M',' 马克')
  else if(/^You paid [\d.]+ M$/.test(s))translated=s.replace('You paid','你付了').replace(' M',' 马克')
  else if(/^\d+ more rounds$/.test(s))translated=s.replace(/(\d+) more rounds/,'还有 $1 轮')
  else if(/^\d+ drinks?$/.test(s))translated=s.replace(/(\d+) drinks?/,'$1 杯饮料')
  else if(/^\d+ pastr(?:y|ies)$/.test(s))translated=s.replace(/(\d+) pastr(?:y|ies)/,'$1 份点心')
  else if(/^For (.+)$/.test(s))translated='送给 '+localize(s.slice(4))
  else if(/^With (.+)$/.test(s))translated='和 '+localize(s.slice(5))+' 一起'
  else if(/^From the pastry case · Today’s special is (.+)\.$/.test(s))translated='点心柜 · 今日限定：'+localize(s.match(/^From the pastry case · Today’s special is (.+)\.$/)[1])
  else if(/^\d+ of 4$/.test(s))translated=s.replace(/(\d+) of 4/,'$1 / 4')
  else if(/^A table by the window with (.+?)\. (.+)\.$/.test(s)){const [,who,order]=s.match(/^A table by the window with (.+?)\. (.+)\.$/);translated='和'+localize(who)+'在窗边坐坐。'+localize(order)+'。'}
  else if(/^A table by the window with (.+)$/.test(s))translated='和 '+localize(s.match(/^A table by the window with (.+)$/)[1])+' 在窗边坐坐'
  else if(/^\d+ h$/.test(s))translated=s.replace(' h',' 小时')
  else if(/^Pairs (\d+) \/ 6$/.test(s))translated=s.replace('Pairs','配对')
  else if(/^Turns (\d+)$/.test(s))translated=s.replace('Turns','回合')
  else if(/^Turn card (\d+)$/.test(s))translated=s.replace(/Turn card (\d+)/,'翻开第 $1 张牌')
  else if(/^3D model of (.+)$/.test(s))translated=localize(s.slice(12))+' 三维模型'
  else if(/^His expression is quiet during this chapter\. Your usual expression will return (.+)\.$/.test(s)){const d=s.match(/^His expression is quiet during this chapter\. Your usual expression will return (.+)\.$/)[1];translated='这段时期，他的表情会比较平淡。平常的表情将在'+(d==='after this chapter'?'本章结束后':d.replace(/^on /,''))+'恢复。'}
  else if(/^His expressions stay restrained (.+)\. Your own expression and filter settings are kept\.$/.test(s)){const d=s.match(/^His expressions stay restrained (.+)\. Your own expression and filter settings are kept\.$/)[1];translated='他的表情会保持平淡'+(d==='through the remaining playable months'?'，直至游戏时间结束。':'，直到 '+d.replace(/^until /,'')+'。')+'你自己的表情与滤镜设置会保留。'}
  else if(/^(.+)\s*\/\s*(\d+) of 4$/.test(s))translated=localize(s.match(/^(.+)\s*\/\s*(\d+) of 4$/)[1])+' / '+s.match(/(\d+) of 4$/)[1]+' / 4'
  else if(/^✓\s+/.test(s))translated='✓ '+localize(s.replace(/^✓\s+/,''))
  else if(/^Paid [\d.]+ M$/.test(s))translated=s.replace('Paid ','已支付 ').replace(' M',' 马克')
  else if(/^Age (\d+) at final record$/.test(s))translated=s.replace(/^Age (\d+) at final record$/,'档案结束时 $1 岁')
  else if(/^(Mood|Energy)\s+[\d]+\/100$/.test(s))translated=s.replace('Mood','心情').replace('Energy','精力')
  else if(/^\d+ m walked$/.test(s))translated=s.replace(/(\d+) m walked/,'已走 $1 米')
  else if(/^\d+ places visited$/.test(s))translated=s.replace(/(\d+) places visited/,'到访 $1 处')
  else if(/^\d+ stories finished$/.test(s))translated=s.replace(/(\d+) stories finished/,'完成 $1 段剧情')
  else if(/^\d+\s*\/\s*\d+ earned$/.test(s))translated=s.replace(' earned',' 项已解锁')
  else if(/^\d+\s*\/\s*\d+ entries$/.test(s))translated=s.replace(' entries',' 条记录')
  else if(/^Age (\d+)(?:\s*·\s*(.+))?$/.test(s)){const [,age,rest]=s.match(/^Age (\d+)(?:\s*·\s*(.+))?$/);translated=age+' 岁'+(rest?' · '+localize(rest):'')}
  else if(/^Konstantin (\d+) \/ (.+) (\d+)$/.test(s)){const [,mine,guest,his]=s.match(/^Konstantin (\d+) \/ (.+) (\d+)$/);translated='康斯塔丁 '+mine+' / '+localize(guest)+' '+his}
  else if(/^([\d.]+) M on delivery$/.test(s))translated=s.replace(' M on delivery',' 马克（送达后领取）')
  else if(/^Ashore in (.+)$/.test(s))translated='在'+localize(s.slice(10))+'岸上'
  else if(/^Potsdam · (.+)$/.test(s))translated='波茨坦 · '+localize(s.slice(10))
  else if(/^Print · (.+)$/.test(s))translated='画报 · '+localize(s.slice(8))
  else if(/^Sketched (.+)\.$/.test(s))translated='画了'+localize(s.slice(9,-1))+'。'
  else if(/^Play (First Wireless Officer|Max Hagedorn|Moritz von Egidy|Hagedorn|Egidy)$/.test(s))translated='与 '+localize(s.slice(5))+' 一起玩'
  else if(/^Hotel zur Jade · (.+?) with (.+)\.$/.test(s)){const [,meal,guest]=s.match(/^Hotel zur Jade · (.+?) with (.+)\.$/);translated='亚德旅店 · 和'+localize(guest)+'一起用'+localize(meal).split(' · ').filter((v,i,a)=>a.indexOf(v)===i).join(' · ')+'。'}
  else {
   const patterns=[
    [/^For (.+)$/,'送给$1'],[/^(\d+) h$/,'$1 小时'],[/^(\d+) cm$/,'$1 厘米'],
    [/^Walking to (.+)$/,'正在前往 $1'],[/^Walking with (.+)$/,'正在和 $1 散步'],[/^Talk to (.+)$/,'和 $1 聊聊'],[/^Board (.+)$/,'登上 $1'],[/^Back to (.+)$/,'返回 $1'],
    [/^Have (.+)$/,'吃一份 $1'],[/^Buy (.+)$/,'购买 $1'],[/^Add one (.+)$/,'加一份 $1'],[/^Remove one (.+)$/,'减一份 $1'],
    [/^Place order\s*·\s*(.+)$/,'下单 · $1'],[/^(\d+) selected$/,'已选 $1 份'],[/^(\d+) rounds?$/,'$1 轮'],[/^(\d+) bought$/,'已买 $1 块'],[/^(\d+) eaten$/,'已吃 $1 块'],
    [/^Born 21 January 1900 · Potsdam$/,'1900年1月21日生于波茨坦'],[/^Raised in Madrid and Bremen$/,'童年在马德里和不来梅度过'],
    [/^Trust (\d+) required$/,'需信任达到 $1'],[/^(\d+) min$/,'$1 分钟'],[/^([0-9.]+) M available$/,'可用 $1 马克'],
    [/^He opens his eyes slowly\. (.+)$/,'他慢慢睁开眼。$1'],[/^E · (.+)\s*\/\s*Tap an object or walk with WASD$/,'E · $1 / 点击物件或用 WASD 走动']
   ]
   for(const [re,pattern] of patterns){const m=s.match(re);if(m){translated=pattern.replace(/\$(\d)/g,(_,i)=>m[i]&&m[i]!==s?localize(m[i]):(m[i]||''));break}}
   if(!translated&&/\s+·\s+|\s+\/\s+/.test(s)){const bits=s.split(/\s+·\s+/.test(s)?/(\s+·\s+)/:/(\s+\/\s+)/);translated=bits.map((b,i)=>i%2?b:localize(b)).join('')}
   if(!translated&&/[.!]$/.test(s)){const stem=s.slice(0,-1),t=localize(stem);if(t!==stem)translated=t+(s.endsWith('.')?'。':'！')}
   // Paragraphs that include optional archival sentences, without translating arbitrary player text.
   if(!translated){let copy=s;for(const [a,b] of dict)if(a.length>38&&copy.includes(a))copy=copy.replace(a,b);if(copy!==s)translated=copy}
  }
 }
 return translated&&translated!==s?leading+translated+tail:value
}
// Record source text separately so switching languages never corrupts identifiers or save values.
const originals=new WeakMap(),attrOriginals=new WeakMap()
let observer
const skip='script,style,[contenteditable], [lang=de], .noTranslate'
const attributes=['title','aria-label','placeholder','aria-valuetext','alt']
const titleSource=typeof document!=='undefined'?document.title:''
function convert(n){
 const el=n.nodeType===3?n.parentElement:n
 if(!el||el.closest(skip))return
 if(n.nodeType===3){
  if(el.closest('textarea'))return
  // The option value is part of game logic; save it explicitly first.
  if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.value=el.textContent
  const previous=originals.get(n),source=previous&&n.data===previous.shown?previous.source:n.data
  const shown=localize(source)
  if(shown!==source||previous){originals.set(n,{source,shown});if(n.data!==shown)n.data=shown;if(el.matches('[lang=en],[lang=zh-CN]'))el.lang=shown!==source?'zh-CN':'en'}
 }else if(n.nodeType===1){
  for(const name of attributes){
   if(!el.hasAttribute(name))continue
   const prev=attrOriginals.get(el)?.[name],value=el.getAttribute(name),source=prev&&prev.shown===value?prev.source:value,shown=localize(source)
   if(shown!==source||prev){
    let all=attrOriginals.get(el)||{};all[name]={source,shown};attrOriginals.set(el,all);if(value!==shown)el.setAttribute(name,shown)
   }
  }
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT)
  let child
  while((child=walker.nextNode())){
   if(child.nodeType===3)convert(child)
   else if(!child.closest(skip))for(const name of attributes){
    if(child.hasAttribute(name)){
     const value=child.getAttribute(name),prev=attrOriginals.get(child)?.[name],source=prev&&prev.shown===value?prev.source:value,shown=localize(source)
     if(shown!==source||prev){const all=attrOriginals.get(child)||{};all[name]={source,shown};attrOriginals.set(child,all);if(value!==shown)child.setAttribute(name,shown)}
    }
   }
  }
 }
}
function observe(){
 observer?.disconnect()
 if(lang==='zh-CN'&&document.body){
  observer=new MutationObserver(records=>{
   for(const r of records){
    if(r.type==='characterData')convert(r.target)
    else if(r.type==='attributes')convert(r.target)
    else for(const node of r.addedNodes)if(node.nodeType===1||node.nodeType===3)convert(node)
   }
  })
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes})
 }
}
export function setLanguage(next){
 lang=next==='zh-CN'?'zh-CN':'en'
 try{localStorage.setItem('shoreLanguage',lang)}catch{}
 if(typeof document==='undefined')return
 observer?.disconnect()
 document.documentElement.lang=lang
 if(titleSource)document.title=localize(titleSource)
 convert(document.body);observe()
}
if(typeof document!=='undefined'&&document.documentElement)setLanguage(lang)
