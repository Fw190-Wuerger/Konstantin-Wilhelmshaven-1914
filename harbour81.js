// Dates are scenario windows for yard activity, not individual ships' dock records.
export const jobs=[
 ['1914-08-29','1914-09-12','赫尔戈兰湾海战','Heligoland Bight','巡洋舰','cruiser'],
 ['1914-12-17','1914-12-26','英格兰东北海岸袭击','North East Coast raid','巡洋舰','cruiser'],
 ['1915-01-25','1915-02-16','多格尔沙洲海战','Dogger Bank','战列巡洋舰','battlecruiser'],
 ['1915-08-20','1915-09-04','里加湾海战','Gulf of Riga','战列巡洋舰','battlecruiser'],
 ['1916-04-26','1916-05-22','雅茅斯与洛斯托夫特袭击','Yarmouth and Lowestoft raid','战列巡洋舰','battlecruiser'],
 ['1916-06-02','1916-07-15','日德兰海战','Jutland','主力舰','capital ship'],
 ['1916-08-21','1916-09-06','北海出击','North Sea sortie','战列舰','battleship'],
 ['1916-11-06','1916-11-22','丹麦海岸潜艇袭击','Submarine attack off Denmark','战列舰','battleship'],
 ['1917-10-22','1917-11-16','阿尔比恩行动','Operation Albion','战列舰','battleship'],
 ['1917-11-18','1917-12-03','第二次赫尔戈兰湾海战','Second Heligoland Bight','巡洋舰','cruiser'],
 ['1918-04-26','1918-05-24','挪威海域出击','Norwegian sortie','战列巡洋舰','battlecruiser']
]
export const repairAt=d=>jobs.find(([a,b])=>a<=d&&d<=b)
export const uprising=d=>d>='1918-11-03'&&d<'1918-12-01'
export const shuttered=['grocer','cafe','terrace','stamp','music','books','souvenir','bakery','arcade','paperShop','roon','atelierSeat','fish','adalbert','news']
