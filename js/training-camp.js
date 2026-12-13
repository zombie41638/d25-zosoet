/* 第一課建立對局，後續課程沿用實戰狀態，只更換練習目標。 */
const TRAINING_DRILLS={
  yoshi:[
    ['天殺命中','勾選天殺並出牌，觀察雙方的牌槽。','S8','H4',{result:'發動【天殺】'}],
    ['方塊格擋天殺','冷卻結束後再次發動天殺。','S8','D6',{result:'方塊免疫傷害，但無法反擊'}]
  ],
  umb:[
    ['累積神罰','用紅心迎接木人樁的攻擊並回復生命。受擊累積到3層神罰時會進入神怒。','H4','S4',{cards:['H7','H9'],enemyCards:['S2','S3'],goal:'rage'}],
    ['神怒出牌','神怒時打出一張低點數黑牌，觀察它轉成同花色的 K。','S3','H6']
  ],
  val:[
    ['預知眼與拼點','選擇黑牌，觀察平手時預知眼如何贏下拼點並累積巴勒莫劍術。','S6','S12',{cards:['C13','S13','C12'],result:'獲得巴勒莫劍術'}],
    ['用剩餘方塊閃避','保留♦K，打出紅心讓對方先攻擊，觀察預知眼和方塊的消耗。','H4','S8',{cards:['D13'],result:'預知眼閃避'}],
    ['預知眼過熱與恢復','先讓預知眼耗盡，再觀察過熱結束時的恢復。','H6','S11',{exchanges:[['H6','S11'],['H8','D2']],result:'過熱結束'}]
  ],
  rien:[
    ['完成指令','打出標記的指令牌並斷補，取得加護，觀察解放一階提供的守護。','C6','H4',{goal:'grace'}],
    ['看一次違反指令','這回合改出未被標記的紅心。結算後觀察業，之後回到完成指令的流程。','H5','H7',{goal:'karma'}],
    ['解放與 Furioso-Replica','完成接下來的指令，觀察解放二階和三階。加護滿9層後發動 Furioso-Replica，取代這回合的出牌。','C7','H8',{cards:['C9','C10'],goal:'repUsed'}]
  ],
  ring:[
    ['收集活體材料','用梅花命中或斷補來收集活體材料，觀察木人樁最大生命與眺望的變化。','C6','H4',{goal:'lm'}],
    ['眺望歸零','用黑桃和梅花命中，再用方塊反擊。材料達標後，提比婭會加快眺望減少。眺望歸零時發動閉館。','S5','H5',{exchanges:[['S5','H5'],['C7','H4'],['D4','S6']],goal:'ringClosingUsed'}]
  ],
  albina:[
    ['收集材料並解除鐵處女','先以黑桃命中及方塊反擊各取得1層材料，再用梅花斷補取得3層。達5層時解除鐵處女。','S3','S8',{exchanges:[['S3','S8'],['D8','S6'],['C6','H4']],goal:'albinaFascia'}],
    ['創作沉浸','用創作沉浸強化自己，再用黑桃斷補。','S8','H4',{goal:'albinaImmersionReady'}]
  ],
  san:[['從吸血到血宴強化','用黑牌與木人樁互攻，受傷後再靠吸血或紅心收集血宴。達5層時勾選血宴強化並出牌。','S8','S5',{cards:['H5','S9','H7'],result:'發動【血宴強化'}]],
  mat:[['從反擊到萊萬汀','先出紅心讓木人樁打中你，建立復仇對象。再用方塊反擊累積3份包裝紙，勾選萊萬汀並出牌。','H4','S8',{cards:['D6','D7','D8','D9'],result:'發動【萊萬汀'}]],
  spider:[
    ['赤曈強化黑牌','先用黑桃累積赤曈，再消耗至少5層強化下一張黑牌。','S8','H4',{goal:'spiderEyeSpent'}],
    ['懺悔轉為護盾','用方塊成功反擊累積懺悔，再消耗至少5層取得護盾。','D7','S5',{goal:'spiderPenitenceSpent'}]
  ],
  lkd:[['從復仇到理髮卷','先讓黑桃打中你，觀察復仇與償還。接著用方塊成功反擊兩次，獲得理髮卷後立即發動。','H4','S8',{exchanges:[['H4','S8'],['D6','S7'],['D7','S6']],result:'發動【我的理髮卷'}]],
  kira:[
    ['累積復仇與熱絲','讓黑桃先命中以標記復仇對象。接著用兩次方塊反擊，觀察熱絲和技能資格，再發動「這樣做就可以了吧，老爸」。','H4','S10',{exchanges:[['H4','S10'],['D6','S7'],['D7','S6']],result:'發動【這樣做就可以了吧，老爸】'}]
  ],
  teaflower:[
    ['讓梅花開花','勾選山茶花，把原始牌面 J 轉成梅花後斷補，觀察黃花標記。','S11','H4',{enemyCards:['C2','C3'],result:'獲得1層〔開花〕'}],
    ['春風爛漫封鎖梅花','開花未滿3層時，用春風爛漫封鎖對手的梅花。','H4','C5',{goal:'teaBan'}],
    ['三層開花引爆','開花達3層後用春風爛漫引爆，固定傷害為（最低標記牌點數＋2）÷2。','C6','H5',{rounds:0,result:'引爆'}],
    ['盛放','用高點數梅花將開花疊滿。引爆5層時，固定傷害為（最高＋最低標記牌點數＋6）÷2，對手本回合空過。','C11','H5',{exchanges:[['C11','H5'],['C12','H5'],['C6','H5']],rounds:0,goal:'teaBloomCap'}]
  ],
  drunk:[
    ['從酌酒到覺醒','出牌前勾選酌酒。紅牌在回合末增加1層小酌；黑牌點數＋1，在回合末扣1層。留意2層時暗牌的變化，正好5層時會覺醒。','H4','S6',{cards:['H7','H9','H11','D5'],enemyCards:['S5','S4','S3','S2'],goal:'drunkAwake'}],
    ['受傷退酒','出紅心，讓木人樁用原始牌面至少7點的黑桃打中你。觀察退酒後暗牌如何蓋起。','H5','S8',{goal:'drunkSober'}]
  ],
  shi_faust:[
    ['拉弓與蓄矢','勾選拉弓後出牌。下一回合使用黑牌，觀察點數降低及矢的累積。','H4','H5',{exchanges:[['H4','H5'],['S8','H4']],goal:'arrow'}],
    ['放矢與紅矢','矢滿4層後勾選放矢。觀察對手的易損、虛弱及取得的紅矢。','H7','H6',{result:'發動【放矢】'}],
    ['消耗紅矢','用黑牌消耗紅矢，觀察出牌點數倍率。','S6','H5',{result:'的紅矢發動'}]
  ],
  lei:[['打完虎標彈並換彈','開場會配給虎標彈。用出牌介面選擇耗彈量，普通彈用盡後再一次消耗5枚猛虎標彈。','S8','H4',{result:'發動特殊攻擊【快刀亂麻】'}]],
  dihui:[
    ['累積順行－憐憫','打出紅牌累積順行。順行與逆行合計滿2層後，出戰回合開始才會自動標記對手手牌。','H4','S6',{goal:'shunxing'}],
    ['啟用順行並累積逆行','選擇啟用順行，再打出黑牌累積逆行。','S7','H4',{goal:'dihuiForward'}],
    ['啟用逆行與殘像追擊','選擇啟用逆行。對手用未標記的牌後，再打出黑牌觀察殘像追擊。','S6','H5',{rounds:2,goal:'dihuiAfterimage'}]
  ],
  ailan:[['從創傷到追擊','先用梅花比較 5 點與 6 點傷害，再用方塊反擊累積第二層創傷。最後用黑桃確認追擊。','C10','H4',{exchanges:[['C10','H4'],['C12','H5'],['D6','S7'],['S3','H6']],rounds:4}]],
  firefu:[['第二次上場燒牌','觀察第二次自己上場時的牌槽、最大生命和強壯。','S8','H4',{goal:'firefuBurned'}]],
  fsfu:[['補彈與高速粉碎彈','用梅花命中或方塊反擊補充彈藥。補滿後，勾選高速粉碎彈並出牌。','C4','H5',{exchanges:[['C4','H5'],['D3','S4'],['S3','H6']],rounds:3,goal:'fsfuShellUsed'}]],
  fslu:[['消耗彈藥','選擇黑牌後，調整這次出牌消耗的彈藥。','S8','H4']],
  lucio:[
    ['黑牌不足5點','還沒有教材時，打出不足5點的黑牌，觀察這次不會拼點。','S4','C7',{goal:'lucioNoClash'}],
    ['決鬥高潮與教材','用達標黑牌贏下拼點，取得教材。','S8','C7',{goal:'lucioLesson'}],
    ['教材補足點數','再打一次不足5點的黑牌，觀察教材如何讓它達標並觸發拼點。','S4','C7',{result:'使♠4基礎點數轉換為'}]
  ],
  sora:[
    ['從指令到 E.G.O.','照指示打出指令牌，觀察一次失敗與後續命中所給的加護。升到解放二階後會自動解除抑制。','S6','D4',{exchanges:[['S6','D4'],['C6','H4'],['C7','H5']],goal:'soraEgo'}],
    ['壓迫感與代行','用梅花、黑桃和方塊反擊累積壓迫感。達到 5 層時，發動「代行：抹殺-本望」，觀察壓迫感清空。','C8','H6',{exchanges:[['C8','H6'],['S6','H7'],['D6','S8'],['C10','H8'],['C11','H9']],result:'代行：抹殺-本望'}],
    ['抹殺姿態','先用紅心承受強力黑桃攻擊，將生命降到四成以下。啟動抹殺姿態後出非指令牌，觀察固定傷害與業。','H1','S13',{exchanges:[['H1','S13'],['H2','S12'],['C6','H5'],['C7','H6']],result:'的【抹殺姿態】：'}]
  ],
  ren:[
    ['不受傷也不造成傷害','用紅心與對手互補，觀察月下青刀增加的層數。','H4','H5',{cards:['H7','H9','H11'],enemyCards:['H3','H6']}],
    ['方塊擋下劍痕','累積月下青刀到10層，放置下1回合的劍痕，觀察木人樁用方塊格擋。','S8','D6',{rounds:2,goal:'bladeScar'}],
    ['劍痕命中','繼續累積月下青刀，再放置下1回合的劍痕。這次木人樁優先用紅心，觀察傷害與永久易損。','S8','H4',{rounds:2,goal:'bladeScar'}]
  ],
  xichn:[
    ['以黑桃鍛鍊威力','黑桃攻擊成功時，威力路線成長。','S11','H4',{goal:'xichnPower'}],
    ['回血提升生命上限','用紅心成功回血，提高目前與最大生命。','H10','S8',{goal:'xichnHealth'}],
    ['反擊改善防護','方塊反擊成功時，防護路線成長。','D10','S8',{goal:'xichnGuard'}],
    ['斷補改善回復','用梅花成功斷補，提高所有來源的回復量。','C6','H4',{goal:'xichnHeal'}]
  ],
  sinclair:[['用血換點與累積飢餓','先用黑桃觀察血量換成點數，再打紅心回復生命以持續累積飢餓。觀察 20 層的高貴品格，達 40 層後勾選 La Castration。','S8','H4',{exchanges:[['S8','H4'],['H10','H5'],['H11','H6'],['H12','H7'],['H13','H8'],['H9','H3'],['H10','H5'],['H11','H6'],['H12','H7'],['H13','H8'],['H9','H3'],['D6','S5']],goal:'laCastrationUsed'}]],
  jia_qiu:[['問與不再期待','先問木人樁手牌。每次答錯都會降低期待，觀察期待歸零後的變化。','S8','H4',{wrongAnswer:true,goal:'notExpecting'}]],
  zilu:[['先施加破裂再觸發','先用攻擊施加破裂，再用牌面較小的牌命中，觀察破裂如何消耗。','S5','H4',{rounds:2}]],
  rufo:[['完成三種花色任務','試黑桃命中、梅花斷補、方塊反擊或紅心回血，完成任意三種。戴上狼面後勾選爆裂呈現再出牌。','S8','H4',{cards:['C6','D6','H5'],enemyCards:['H6','S7'],goal:'rufoSkillUses'}]],
  sad:[['累積淚鋒再出擊','用方塊應對黑牌，從零累積淚鋒。達3層並消耗後，用下一張黑牌觀察加成。','D6','S5',{cards:['D7','D8','S7'],rounds:4}]],
  heathcliff:[['四種花色盾與累積棺','先觀察各種花色盾對傷害與回復的影響，再看對手打出不同花色時怎麼累積棺。','H2','S12',{rounds:5}]],
  verg:[['護盾破裂與 E.G.O.','從原本的開場護盾開始。讓木人樁攻擊，等護盾破裂，再觀察 E.G.O.。','H4','S8',{cards:['H6','H7'],enemyCards:['S9','S10'],goal:'vergEgo'}]],
  card_ish:[['組札與光斬','確認目前的組札花色，持續打出符合組札的牌累積光。達5層後勾選光斬。','C6','H4',{cards:['C7','C8','C9','C10'],result:'的【光斬】第'}]],
  yisang:[['第三回合的鏡世界','選擇想測試的場地。','S8','H4',{result:'選擇額外事件'}]],
  bamboo:[['方塊反擊後的斷汝筋骨','勾選捨吾皮肉，出♠Q，觀察對手反擊後金笠存活時的效果。','S12','D6',{result:'發動【斷汝筋骨】'}]],
  moses:[['累積三色煙並吐息','交替用黑桃、梅花、方塊和紅心，觀察出牌與回合開始提供的煙霧。紅、紫、白各達 6 層後，發動三色混合吐息。','S8','H4',{exchanges:[['S8','H4'],['C7','H5'],['D6','S6'],['H7','H6']],result:'發動【混合吐息-紅＋白＋紫】'}]],
  tkt:[['一次傷害打不穿多段血條','用紅心讓木人樁打出 K，注意實際扣除的生命與剩餘段數。','H4','S13']],
  iso:[
    ['從初始經濟到應變','確認開局裝備後用黑桃互攻。下一回合購買並發動應變，再出黑牌觀察雙方傷害歸零。','S8','S6',{exchanges:[['S8','S6'],['S9','S4']],rounds:2}],
    ['削減與雙源','先購買削減、用黑桃打紅心，觀察增傷。接著存到 2000 購買雙源，再用黑桃互攻觀察護盾抵擋和刷新。','S9','H4',{exchanges:[['S9','H4'],['S8','H5'],['S7','S5']],rounds:3}]
  ]
};

const BEGINNER_BRIEFINGS={
  basics:[
    ['這是一場用手牌交鋒的對戰。畫面上的生命降到 0 時，角色就會倒下。','每回合選一張手牌，雙方出牌後一起結算。牌上的圖案叫花色，決定牌的作用。','黑桃（♠）用來攻擊對手。','黑桃造成的基礎傷害等於牌面點數。♠5 命中就會造成 5 點基礎傷害。','雙方都出黑桃時，點數較小的一方先出手。如果先攻打倒對手，對手就無法還擊。','兩張黑桃點數一樣時，雙方會同時攻擊。','黑桃也可能遇到會格擋並反擊的方塊。稍後會練習。'],
    ['方塊（♦）可以擋住黑桃攻擊，並對攻擊者反擊。','反擊的基礎傷害看方塊的點數。♦4 反擊會造成 4 點基礎傷害。'],
    ['紅心（♥）用來回復自己的生命。','紅心的牌面是可回復的點數。生命最多補到上限，多出的點數不會保留。'],
    ['梅花（♣）會攻擊對手，遇到紅心時也能阻止它回復生命。這個結果叫「斷補」。','梅花的基礎傷害是牌面點數的一半。對手出 ♣4 時會造成 2 點基礎傷害，實際傷害結算時向下取整。'],
    ['方塊可以擋住黑桃，也能擋住梅花的攻擊。','反擊傷害仍看你打出的方塊。♦4 擋住梅花後會反擊 4 點。'],
    ['「空防」指打出方塊，卻沒有擋到任何可以反擊的攻擊。','紅心只會回復生命，你出方塊時沒有攻擊能擋，也不會造成反擊傷害。'],
    ['連續兩回合出方塊卻沒有反擊成功，下一回合就無法再出方塊。'],
    ['方塊停用時仍可打出其他花色。','用同為 6 點的牌比較：黑桃命中造成 6 點基礎傷害，梅花命中造成一半，也就是 3 點。'],
    ['對手用紅心回復生命時，可用梅花斷補，讓對手回復量變成 0。'],
    ['找不到想出的牌時，可以用「我牌太爛啦！」換掉整手牌。','換牌會結束這個回合，第一次扣 5 點生命。之後每次再多扣 5 點。']
  ],
  clock:[
    ['二十五之刻是每位玩家的得分量表。從 0 點開始，靠出牌成功累積。','黑桃（♠）用來攻擊。它命中時，量表增加牌面點數。♠5 命中就加 5 點。','這次雙方都打出 ♠5。兩張黑桃同點時會互相攻擊。'],
    ['紅心（♥）能回復自己的生命，量表只增加實際回復量。','你目前只少 5 點生命。♥10 最多補到生命上限，所以這次量表只會加 5 點。'],
    ['方塊（♦）能格擋攻擊並反擊。反擊成功時，量表增加方塊的牌面點數。','♦5 成功反擊會加 5 點。沒有擋到攻擊的空防不會加點。'],
    ['梅花（♣）能阻止對手的紅心回復，這叫斷補。','梅花成功斷補時，量表增加整張牌的牌面點數。♣10 斷補會加 10 點，即使它的基礎傷害只有 5 點。','現在有 15 點，再加 10 就剛好到 25 點。超過 25 點，量表就會崩壞。']
  ]
};
const REVEAL_BRIEFING=[
  '每人有 6 張手牌。這場對戰的標準配置是 4 張明牌、2 張暗牌。',
  '明牌的花色與點數對所有人公開。角色下方有牌面的格子就是明牌。',
  '暗牌只有持牌者能看牌面。其他人看見的是菱形牌背。',
  '剛才打掉了一張明牌，因此暫時只剩 3 張明牌。你要從另外 3 張牌中保留 2 張為暗牌，剩下的 1 張會公開。'
];
const CLOCK_ULTIMATE_BRIEFING=[
  '剛好集滿 25 點，就取得「完美決鬥」資格，可以選擇一項絕技。',
  '同一回合有多人集滿時，他們先點擊爭奪，再由加權輪盤選出一位使用者。',
  '本課的絕技二選一：對木人樁造成 20 點傷害，或回復自己 20 點生命。'
];

const CHARACTER_BRIEFINGS={
  yoshi:[
    ['天殺會把你這次打出的牌變成特殊攻擊，先結算。','傷害會用你打出那張牌的點數計算，並使對手打出的牌失效。','命中後對手失去本次用過的牌槽。沒有血缘時，你也會失去自己的那個牌槽。'],
    ['方塊是天殺的格擋手段，可以擋住天殺並保留自己的牌槽。','這次方塊只能格擋，無法反擊。良秀未取得血缘時仍會失去自己使用的牌槽。']
  ],
  umb:[
    ['神罰是受擊後累積的層數。它會讓傘神逐步進入神怒。','累積 3 層神罰就會進入神怒。紅心能在這段過程回復生命。'],
    ['神怒會強化打出的牌。','神怒期間，打出的牌會轉成同花色的 K，牌面是 13 點。低點數牌也會轉成 K。']
  ],
  val:[
    ['拼點是兩邊黑牌之間的較量。瓦倫希娜能用預知眼贏下同點的拼點。','拼點獲勝會消耗預知眼並累積巴勒莫劍術，提高之後的出牌點數。'],
    ['預知眼還能用手牌裡的方塊閃避攻擊。','要保留一張足以閃避的方塊。觸發時，方塊和預知眼都會消耗。'],
    ['預知眼用完會使瓦倫希娜過熱。','過熱時輸出降低，過熱結束後才會恢復預知眼。']
  ],
  rien:[
    ['指令牌是本回合被指定的手牌。打出它並成功觸發牌效，可以獲得加護。','完成指令也會推進解放。解放一階會提供守護，讓你少受傷。'],
    ['打出別張牌會違反指令。','違反指令會增加業。這回合用紅心來看一次違反指令的結果。'],
    ['隨著解放進度上升，里恩會解鎖更多效果。','存到 9 層加護可以發動 Furioso-Replica。這個技能會取代本回合出牌。']
  ],
  ring:[
    ['卡利斯托靠黑桃、梅花或方塊反擊命中收集活體材料，也能靠斷補取得更多材料。','生命上限下降時，卡利斯托的眺望也會逐步減少。'],
    ['眺望是閉館的倒數。歸零後才能發動閉館。','活體材料達標後，提比婭能讓眺望減得更快。']
  ],
  albina:[
    ['阿爾比娜造成傷害時，會降低對手最大生命，並獲得活體材料。','一般傷害取得 1 層活體材料。成功斷補取得 3 層。','材料達 5 層會解除鐵處女。這一課會用命中、反擊和斷補湊滿。'],
    ['創作沉浸是阿爾比娜強化自己的技能。','解除鐵處女後，黑桃也能在命中時阻止對手的紅心回復。']
  ],
  san:[['桑丘可用黑牌造成傷害時吸血，也能用紅心回復。回血會累積血宴。','血宴達 5 層後，可以勾選血宴強化。血宴更多時會提升到第二階。']],
  mat:[['馬蒂亞斯記住打傷自己的人，將對方列為復仇目標。','方塊反擊能累積包裝紙。存到 3 份，可勾選萊萬汀打擊復仇層數最高的對手。']],
  spider:[
    ['赤曈是良秀強化黑牌用的資源，可用黑牌累積。','至少花 5 層才會啟動強化，出牌前可選要用多少。'],
    ['方塊反擊成功會累積另一項資源，叫懺悔。','至少花 5 層懺悔，可把這項資源轉成護盾。']
  ],
  lkd:[['受傷時，雷橫會記下對手的復仇並獲得償還。','接著用方塊成功反擊可累積理髮卷。取得後可以發動技能。']],
  kira:[['綺羅會記下打傷自己的復仇對象。方塊反擊則會累積熱絲。','這課先受擊，再成功反擊兩次，等「這樣做就可以了吧，老爸」可以使用。']],
  teaflower:[
    ['勾選山茶花可以把這次打出的牌轉成同點數的梅花。','梅花斷補成功時，對手的手牌會被加上開花標記。'],
    ['春風爛漫會依開花層數改變效果。','開花還不到 3 層時，春風爛漫會讓對手暫時不能打梅花。'],
    ['開花達 3 層時，春風爛漫能引爆開花。','引爆的基礎傷害為最低標記牌點數加 2，再除以 2。'],
    ['達 5 層開花時，引爆會強化成盛放。','盛放以最高和最低標記牌的點數計算傷害，並讓對手空過本回合。']
  ],
  drunk:[
    ['酌酒是出牌前可勾選的技能，會依打出的牌累積或降低小酌。','紅心和方塊是紅牌，勾選酌酒並打紅牌會加 1 層。打出黑桃或梅花時，牌點數＋1，回合末扣 1 層。','2 層開始看不見自己的暗牌。正好 5 層會覺醒，共有 2 強壯、2 守護，並能看見全場暗牌。'],
    ['醉手夜客受重擊時會退酒，讓小酌層數降低。','每回合首次受到原始牌面至少 7 點的牌傷害時，會失去 1 層小酌。']
  ],
  shi_faust:[
    ['拉弓會讓四協浮士德進入累積矢的狀態。','拉弓時，紅心以外的牌點數會降低。'],
    ['放矢可以結束拉弓，消耗已累積的矢。','累積到 4 層再放矢，可以觀察對手的弱化效果和取得的紅矢。'],
    ['紅矢是放矢後保留的強化。','下次使用黑牌可消耗紅矢，讓這張牌的點數提高。']
  ],
  lei:[['雷橫可用虎標彈強化出牌。選牌後可以決定消耗多少彈藥。','普通彈會先用完。一次消耗 5 枚猛虎標彈，就會觸發快刀亂麻。']],
  dihui:[
    ['地彗星打出紅牌會累積順行，打出黑牌會累積逆行。','兩種層數合計每滿 2 層，對手就獲得 1 層「已確定的對手」。有層數時，地彗星會在參戰回合開始標記對手手牌。'],
    ['順行－憐憫是偏防禦的強化。','選擇啟用後會在下一次參戰生效。出黑牌時仍可累積逆行。'],
    ['逆行－憎惡是偏攻擊的強化。','對手打出未標記的牌會累積殘像糾纏。這課會接著觀察殘像追擊。']
  ],
  ailan:[['艾蘭用創傷壓低對手的回復量。黑桃、梅花、方塊反擊等傷害都可以觸發。','要看單次實際傷害。剛好 5 點不會觸發，超過 5 點才會加 1 層創傷。','累積 2 層後，下回合會轉為深度創傷。艾蘭接下來參戰時會對這名對手發動夜錐追擊。']],
  firefu:[['浮士德會燃燒自己的牌槽，換取生命上限與強壯。','燒牌會在她第二次參戰時出現，第一場交鋒先走正常出牌流程。']],
  fsfu:[['句點浮士德每次對敵人造成傷害，都會補充 1 發彈藥。','彈藥滿 5 發時，可以勾選高速粉碎彈，消耗全部彈藥讓這次出牌點數加 10。每場只能使用一次。']],
  fslu:[['鴻璐能在出牌時花彈藥提高牌點數。','選好黑牌後，再調整要消耗的彈藥量。消耗的彈藥會在出牌時扣除。']],
  lucio:[
    ['盧西奧可以用黑牌與對手拼點，也就是比較雙方的出牌點數。','沒有教材時，低於 5 點的黑牌無法發動這項拼點。'],
    ['黑牌達標時，可以發動拼點。','贏下拼點會取得教材，對手累積的決鬥高潮也會影響比較結果。'],
    ['教材能補足較小的黑牌點數。','原本低於 5 點的牌也可能因此達標，進入拼點。']
  ],
  sora:[
    ['空每回合會拿到一張指令牌。打對牌並讓它成功結算，可累積加護。','指令被擋下時，效果與成功命中不同。達到解放二階後會解除 E.G.O. 抑制。'],
    ['空解放 E.G.O. 後，黑桃、梅花和方塊反擊等傷害都能累積壓迫感。','達到 5 層可使用「代行：抹殺-本望」，發動後會清空壓迫感。'],
    ['生命曾降到上限的 40% 或以下，就會永久解鎖抹殺姿態。','啟動後禁用指令牌。姿態造成的固定傷害可以累積壓迫感。']
  ],
  ren:[
    ['月下青刀是蓮放置劍痕用的資源。','一回合既沒受傷也沒造成傷害時，可以累積月下青刀。'],
    ['存到 10 層月下青刀可以放置劍痕，下一回合才會生效。','對手用方塊格擋時，劍痕會被擋下。'],
    ['劍痕沒有被擋下時，會對對手造成傷害。','成功命中還會讓對手獲得永久易損，之後受到更多傷害。']
  ],
  xichn:[
    ['切磋琢春會按照出牌結果提升不同路線。黑桃對應威力。','惜春自己用黑桃攻擊成功就可升 2 階。','場上其他角色用黑桃造成超過 5 點傷害，也能讓惜春累積半階。惜春在場上或後備都能觀摩。每場交鋒每種花色只計一次，自己成功時優先計入2階。'],
    ['紅心對應最大生命。','惜春自己成功回復生命升 2 階。他人成功回復則累積半階。','這場對手會用黑桃攻擊。若它造成超過 5 點傷害，惜春回血時，紅心仍升 2 階，黑桃也累積半階。'],
    ['方塊對應防護，成長會改善惜春受到的傷害。','惜春自己成功反擊升 2 階。他人反擊造成超過 5 點傷害則累積半階。'],
    ['梅花對應回復量，成長後會影響所有來源的回復。','惜春自己成功斷補升 2 階。他人成功斷補則升 1 階。']
  ],
  sinclair:[['辛克萊會用生命換取出牌點數，同時累積無盡飢餓。','達 20 層會進入高貴品格。達 40 層可勾選 La Castration，施放全體攻擊。']],
  jia_qiu:[['賈丘可以問對手手牌的資訊，對手需要作答。','答錯會消耗期待。期待歸零後，賈丘會進入不再期待並變強。']],
  zilu:[['子路可以靠攻擊施加破裂。','有破裂時再用小點數牌命中，可以觸發並消耗破裂。']],
  rufo:[['魯弗的任務對應四種花色，分別是命中、斷補、反擊和回血。','完成任意三種會取得狼面，並解鎖可勾選的爆裂呈現。']],
  sad:[['羅佳出方塊會累積淚鋒。','淚鋒達到 3 層後會消耗，讓下一張牌得到加成。']],
  heathcliff:[['魔王希斯克利夫每回合會換一種花色盾。盾的花色決定它影響哪一種傷害或回復。','黑桃盾讓你受到的黑桃傷害減半。方塊盾則要讓對手用方塊反擊你，才會減半那次反擊傷害。','梅花盾讓你的紅心被斷補時仍能回復一半。紅心盾會讓對手的回復量減半。','回合結束時，對手沒出和盾相同花色的牌，你就獲得 1 層棺。是否受傷和累積棺無關。']],
  verg:[['維吉里烏斯開場有護盾。護盾會先吸收攻擊傷害。','當護盾破裂後，對戰會出現 E.G.O. 的變化。']],
  card_ish:[['組札會指定一種花色。出這種花色可以累積光。','光達 5 層可勾選光斬，用完這張牌後還會追擊。']],
  yisang:[['鏡世界能在現有場地加上一種環境效果。','這課會在第三回合出現場地選項。先看每個效果，再選要使用的場地。']],
  bamboo:[['捨吾皮肉會讓打出的黑牌改為固定 3 點傷害。','若對手成功用方塊反擊，金笠只要存活就會發動斷汝筋骨。']],
  moses:[['摩西可以靠不同花色與回合開始效果收集三種煙霧。','紅、紫、白各有 6 層時，可以發動三色混合吐息。']],
  tkt:[['時間殺人魔的生命分成五段血條。每局的血條狀態會重新排列，點立繪旁的時鐘，就能在「時間階段」查看完整順序。','單次傷害最多打掉目前一段。失去一段血條後，會套用下一段的狀態。']],
  iso:[
    ['離索在出牌前可以用經濟購買裝備與技能。','應變會把雙方本回合黑牌的主攻傷害固定為 0。先買好技能，再看互攻結果。'],
    ['削減會提高對手受到的傷害。雙源可以抵擋一次傷害。','雙源有機會在互攻後刷新。這課會分開使用兩種技能，觀察增傷和擋傷。']
  ]
};

let trainingCamp=null,trainingPractice=null,trainingRoundBase=1;
const trainingRoom=(r=room)=>!!(r?.cfg.training&&trainingPractice?.id===r.cfg.training&&code===trainingPractice.roomCode);
const canTrainCharacter=id=>Object.hasOwn(CHARS,id)&&!CHARS[id].hidden&&['bus','valorant'].includes(CHARS[id].f);
function trainingDrills(id){
  if(!canTrainCharacter(id))return [];
  return [...TRAINING_DRILLS[id],['25絕技','選擇一項 25 絕技。','C8','H4',{ultimate:true}]];
}

const TRAINING_HAND_SETTINGS={hand:6,open:4};
function openTrainingCamp(){
  if(roomConnecting||code)return;
  trainingCamp={query:''};
  render();
  document.getElementById('trainingTitle')?.focus();
}
function closeTrainingCamp(){
  trainingCamp=null;
  render();
  document.getElementById('lobbyTutorial')?.focus();
}
function openTrainingBasics(){
  if(!trainingCamp||roomConnecting||code)return;
  trainingCamp.basics=true;
  render();
  document.getElementById('trainingTitle')?.focus();
}
function backToTrainingCatalog(){
  trainingCamp.basics=false;
  render();
  document.getElementById('trainingTitle')?.focus();
}
function startTrainingBasics(mode){
  if(!trainingCamp?.basics||roomConnecting||code)return;
  trainingCamp=null;
  startTutorial(mode);
}
function trainingBasicsUI(){
  return `<section class="box draft-box training-camp" aria-labelledby="trainingTitle">
    <header class="training-header"><h1 id="trainingTitle" class="draft-title" tabindex="-1">新手教學</h1></header>
    <div class="training-basic-options">
      <button type="button" onclick="startTrainingBasics('basics')"><b>遊戲玩法教學</b><span>練習四種花色、明牌與暗牌，以及換牌。</span></button>
      <button type="button" onclick="startTrainingBasics('clock')"><b>25之刻</b><span>練習累積到 25 點並發動一項絕技。</span></button>
    </div>
  </section>`;
}
function returnToTrainingCamp(){
  trainingPractice=null;
  leave();
  openTrainingCamp();
}
function endTrainingPractice(){
  if(!trainingRoom()){returnToTrainingCamp();return;}
  trainingPractice.ended=true;
  render();
  document.getElementById('trainingPracticeTitle')?.focus();
}
function filterTrainingCharacters(query){
  if(!trainingCamp)return;
  trainingCamp.query=query;
  const term=query.trim().toLocaleLowerCase();
  let visible=0;
  for(const button of document.querySelectorAll('[data-training-character]')){
    button.hidden=!button.dataset.trainingCharacter.toLocaleLowerCase().includes(term);
    if(!button.hidden)visible++;
  }
  document.getElementById('trainingNoMatches').hidden=visible>0;
}
function trainingCampUI(){
  if(trainingCamp.basics)return trainingBasicsUI();
  const term=trainingCamp.query.trim().toLocaleLowerCase();
  const cards=[];
  const dummy=charArtSrc(TEST_DUMMY,'left');
  let visible=0;
  for(const id of sortCharacterChoices(Object.keys(CHARS).filter(canTrainCharacter))){
    const character=CHARS[id];
    const faction=FAC[character.f]||character.f,summary=trainingSoloSummary(id),name=[character.n,character.t,faction].join(' ');
    const matches=name.toLocaleLowerCase().includes(term),art=imgK(id);
    if(matches)visible++;
    cards.push(`<button type="button" class="draft-option" data-training-character="${esc(name)}" ${matches?'':'hidden'} onclick="selectTrainingCharacter('${esc(id)}')">
      <div class="draft-art"><img src="${esc(charCardSrc(art,'left'))}" data-k="${esc(art)}" data-p="left" data-s="0" onerror="imgFb(this)" alt="" loading="lazy" decoding="async"></div>
      <div class="draft-card-info">${characterTitleUI(character)}${characterChoiceName(id)}<span class="draft-desc">${formatBattleSkillNumbers(summary)}</span></div>
    </button>`);
  }
  return `<section class="box draft-box training-camp" aria-labelledby="trainingTitle">
    <header class="training-header"><h1 id="trainingTitle" class="draft-title" tabindex="-1">新手訓練營 &amp; 角色訓練營</h1></header>
    <div class="training-catalog-heading"><h2>新手訓練營</h2></div>
    <div class="draft-grid">
      <button type="button" class="draft-option" onclick="openTrainingBasics()">
        <div class="draft-art"><img src="${esc(dummy)}" alt="" decoding="async"></div>
        <div class="draft-card-info"><span class="draft-card-name">新手教學</span><span class="draft-desc">遊戲玩法教學與 25 之刻。</span></div>
      </button>
    </div>
    <div class="training-catalog-heading"><h2>角色訓練營</h2><label for="trainingSearch">搜尋教學</label><input type="search" id="trainingSearch" value="${esc(trainingCamp.query)}" oninput="filterTrainingCharacters(this.value)"></div>
    <p id="trainingNoMatches" role="status" ${visible?'hidden':''}>找不到符合的教學。</p>
    ${characterDifficultyGuide()}
    <div class="draft-grid">${cards.join('')}</div>
  </section>`;
}

function trainingScenario(id,step,roundBase,playerId){
  const [title,,card,opponentCard,options={}]=trainingDrills(id)[step];
  const player=0;
  const opponent=id==='yoshi'?'san':TEST_DUMMY;
  const seats=[{id:playerId,name:myName||'玩家'},{id:'training-opponent',name:opponent===TEST_DUMMY?'木人樁':CHARS[opponent].n}];
  const picks=[[id],[opponent]];
  const cfg={n:seats.length,...TRAINING_HAND_SETTINGS,hp:25,time:0,chars:true,events:false,
    training:id,hostId:playerId};
  const used=new Set(),planned=seats.map(()=>[]);
  const addCards=(seat,candidates)=>{
    for(const candidate of candidates){
      if(planned[seat].length>=cfg.hand)break;
      if(used.has(candidate))continue;
      used.add(candidate);
      planned[seat].push(candidate);
    }
  };
  const later=trainingDrills(id).slice(step+1).filter(([, , , , next])=>!next?.ultimate);
  addCards(player,[card,...(options.cards||[]),...later.flatMap(([, , nextCard, , next])=>[nextCard,...(next?.cards||[])])]);
  addCards(1,[opponentCard,...(options.enemyCards||[]),...later.flatMap(([, , , nextCard, next])=>[nextCard,...(next?.enemyCards||[])]),...Array.from({length:13},(_,value)=>opponentCard[0]+(value+1))]);
  const deck=trainingDeck(id,planned.flat());
  const opening=planned.flatMap(hand=>[...hand,...deck.splice(0,cfg.hand-hand.length)]);
  const r=startBattle({cfg,seats,round:roundBase,roundBase,draft:{picks}},[...opening,...deck]);
  r.hostId=playerId;
  return {r:options.ultimate?prepareTrainingUltimate(r,player):r,title,card,player,
    rounds:options.rounds??1,startedRound:r.round,goal:options.goal,result:options.result,
    ultimate:!!options.ultimate,opponentCard,wrongAnswer:!!options.wrongAnswer};
}

function trainingDeck(id,exclude){
  const all='SCHD'.split('').flatMap(suit=>Array.from({length:13},(_,rank)=>suit+(rank+1)));
  const offset=[...id].reduce((seed,letter)=>seed+letter.charCodeAt(0),0)%all.length;
  return all.map((_,i)=>all[(offset+i*17)%all.length]).filter(card=>!exclude.includes(card));
}

// These pairs teach the expected interactions. Repeating a prerequisite uses
// the same sequence until the player actually triggers its effect.
const HEATHCLIFF_TRAINING_ROUNDS=[
  {shield:'S',pair:['H2','S12']},
  {shield:'C',pair:['H6','C8']},
  {shield:'D',pair:['S5','D8']},
  {shield:'H',pair:['S7','H4']},
  {shield:'H',pair:['H5','C6']}
];
const TRAINING_PLAY_PAIRS={
  umb:[[['H4','S4'],['H7','S2'],['H9','S3'],['S5','H6']]],
  val:[null,[['H4','S8']]],
  san:[[['S8','S5'],['H5','D4'],['S9','H6'],['H7','S4']]],
  mat:[[['H4','S8'],['D6','S5'],['D7','S6'],['D8','S7'],['S9','H6']]],
  drunk:[[['H4','S6'],['H7','S5'],['H11','S3'],['H6','S2']],[['H5','S8']]],
  rufo:[[['S8','H4'],['C6','H5'],['D6','S7'],['S5','H7']]],
  sad:[[['D6','S5'],['D7','S6'],['D8','S4'],['S4','H5']]],
};
function trainingIsoSkill(r=room){
  if(trainingPractice.ultimate)return null;
  const round=r.round-trainingPractice.startedRound;
  if(trainingPractice.step===0)return round===1?'adapt':null;
  if(trainingPractice.step===1)return round===0?'cut':round>=2?'dual':null;
  return null;
}

// 只在訓練中略過已看過的累積過程，並保留觸發技能的最後一步。
const TRAINING_SHORTCUTS={
  umb:[[0,s=>s.stack===1&&{stack:2},'受傷累積神罰的方式相同，先略過第 2 層的累積。接下來演示達到第 3 層的效果。']],
  drunk:[[0,s=>s.drunkSip===2&&{drunkSip:3},'接著略過一次用紅牌酌酒，直接從 3 層小酌繼續。再酌酒一次，留意第 4 層的暗牌變化。']],
  shi_faust:[[1,s=>s.bow&&s.arrow>0&&s.arrow<4&&{arrow:4},'後續蓄矢的出牌方式相同，直接補滿 4 層矢。現在練習放矢。']],
  val:[
    [2,s=>!s.heat&&s.eye>2&&{eye:2},'預知眼的閃避方式相同，直接將層數調到 2，接著演示耗完預知眼時會發生什麼。'],
    [2,s=>s.heat>1&&{heat:1},'略過中間的過熱倒數，保留最後一回合觀察預知眼重新充能。']
  ],
  ring:[[1,(s,r)=>{
    if(r.round-trainingPractice.startedRound<2)return null;
    const lastHit=ringTibia(s)?2:1;
    return ringGaze(s)>lastHit&&{ringGaze:lastHit};
  },'已經看過不同花色的命中如何消耗目光。略過剩下的重複命中，下一次命中就會耗盡目光。']],
  mat:[[0,s=>s.wrap===1&&{wrap:2},'略過一次用方塊累積包裝紙的過程。下一次反擊會推進到新效果。']],
  fsfu:[[0,s=>!fsfuShellSpent(s)&&fsfuAmmo(s)>0&&fsfuAmmo(s)<4&&{fsfuAmmo:4},
    s=>`每次造成傷害都補 1 發。中間的補彈方式相同，這裡從 ${fsfuAmmo(s)} 發補到 4 發。再造成一次傷害就能解鎖高速粉碎彈。`]],
  sora:[[1,(s,r)=>r.round-trainingPractice.startedRound>=2&&s.soraEgo&&soraPressureCount(s)>0&&soraPressureCount(s)<SORA_PRESSURE_CAP-1&&{soraPressure:SORA_PRESSURE_CAP-1},
    '略過中間重複的壓迫感累積。下一次造成傷害就會達到 5 層，可以演示代行。']],
  lei:[[0,s=>s.leiInit&&!s.leiHeavyAmmo&&s.hu<8&&s.hu>3&&{hu:3,bulletSpent:bulletSpent('lei',s)+s.hu-3},
    '剛才已經演練用虎標彈增加點數。略過重複耗彈，保留最後 3 枚。用完後會換成猛虎標彈。']],
  ren:[
    [1,s=>renBlue(s)<REN_BLUE_CAP&&{renBlue:REN_BLUE_CAP},'你已看過零傷害回合如何增加月下青刀。略過重複回合，直接累積到 10 層來練習劍痕。'],
    [2,s=>renBlue(s)<REN_BLUE_CAP&&{renBlue:REN_BLUE_CAP},'略過再次累積月下青刀的回合，直接回到 10 層。這次觀察劍痕命中的效果。']
  ],
  sinclair:[
    [0,s=>s.endlessHunger>0&&s.endlessHunger<19&&{endlessHunger:19},'略過中間累積飢餓的回合，先到 19 層。下一次增加飢餓就能觀察高貴品格。'],
    [0,s=>s.noble&&s.endlessHunger<39&&{endlessHunger:39},'後續累積方式相同，直接來到 39 層。下一次增加飢餓就能解鎖 La Castration。']
  ],
  jia_qiu:[[0,s=>s.expectation===2&&{expectation:1},'已看過答錯會失去期待。略過一次答錯，保留最後 1 層來演示期待歸零。']],
  verg:[[0,(s,r)=>!s.vergEgo&&s.shield>1&&s.shield<damageAmount(r.cfg.hp*.6)&&{shield:1},'你已看過護盾如何抵擋傷害。略過中間消耗護盾的攻擊，保留 1 點護盾來演示破裂。']],
  card_ish:[[0,s=>s.light>0&&s.light<4&&{light:4},'接著略過數次符合組札的出牌，直接累積到 4 層光。再打出一張符合組札的牌就能解鎖光斬。']]
};

function trainingPreparedState(r){
  if(!trainingRoom(r)||trainingPractice.intro||trainingPractice.ultimate||r.phase!=='play')return r;
  const {id,step,player}=trainingPractice,used=r.trainingShortcuts||[];
  const shortcuts=TRAINING_SHORTCUTS[id]||[];
  for(const [index,[lesson,prepare,explain]] of shortcuts.entries()){
    if(lesson!==step||used.includes(index))continue;
    const before=r.st[player],changes=prepare(before,r);
    if(!changes)continue;
    const st=r.st.map((s,i)=>i===player?{...s,...changes}:s);
    const team=r.team.map((members,i)=>i===player?members.map((member,k)=>k===r.act[i]?{...member,st:{...st[i]}}:member):members);
    const text=typeof explain==='function'?explain(before):explain;
    return {...r,st,team,trainingDeal:null,trainingShortcuts:[...used,index],trainingSkip:{round:r.round,index,text}};
  }
  return r;
}

function trainingRoundPair(r){
  const {id,step,player,startedRound,goal,ultimate,card,opponentCard}=trainingPractice;
  const elapsed=r.round-startedRound;
  if(ultimate){
    if(trainingQualifying(r)){
      const remaining=25-r.d25[player].val;
      // 教材會抬高小牌。先出一張中點數牌，保留可精確補上的差額。
      const lowLucio=id==='lucio'&&r.st[player].lucioLesson>0;
      const rank=lowLucio&&remaining>=14?Math.min(13,remaining-5):Math.min(13,remaining);
      return ['C'+rank,'H1'];
    }
    return trainingUltimateExercise(r)?.pairs[r.round-trainingPractice.ultimateUse.round]||null;
  }
  if(id==='teaflower'&&step===1&&!teaBlooms(r,battleOpponent(r,player)).length)return ['C6','H4'];
  if(id==='yoshi'&&step===1){
    const opponent=r.pair.find(i=>i!==player);
    return r.st[player].yoshiCd||diamondBanned(r,opponent)?['C13','H6']:['S8','D6'];
  }
  if(id==='heathcliff'&&HEATHCLIFF_TRAINING_ROUNDS[elapsed])return HEATHCLIFF_TRAINING_ROUNDS[elapsed].pair;
  const sequence=trainingDrills(id)[step][4]?.exchanges||TRAINING_PLAY_PAIRS[id]?.[step];
  if(sequence&&elapsed<sequence.length)return sequence[elapsed];
  if(goal==='drunkAwake')return ['H4','S3'];
  if(goal==='rufoSkillUses'&&r.st[player].rufoReady)return ['S5','H7'];
  if(goal==='bladeScar'&&renBlue(r.st[player])<10&&!r.st.some(st=>st.renMarks?.some(mark=>mark.by===player)))return ['H4','H5'];
  return [card,opponentCard];
}

function trainingFreshPair(r,pair,seats){
  const spent=trainingPlayedCards(r.last);
  const reserved=new Set([...spent,...pair]);
  return pair.map((wanted,index)=>{
    if(!spent.includes(wanted)||firefuThirstCard(r,seats[index],wanted))return wanted;
    const rank=Number(wanted.slice(1)),exactScore=trainingQualifying(r)&&index===0;
    // 先找同花色的替代牌，保留對牌效果。集分回合不能把差額加到超過 25。
    const limit=exactScore?25-r.d25[seats[index]].val:13;
    for(let distance=1;distance<=12;distance++){
      for(const value of [rank+distance,rank-distance]){
        const card=wanted[0]+value;
        if(value<1||value>limit||reserved.has(card))continue;
        reserved.add(card);
        return card;
      }
    }
    return wanted;
  });
}
function trainingPlayedCards(result){
  return (result?.plays||[]).map(play=>play.originalCard||play.card);
}

function stageTrainingRound(r){
  if(!trainingRoom(r)||r.status!=='playing'||r.phase!=='play'||trainingPracticeFinished(r))return r;
  if(trainingPractice.ultimateUse&&trainingUltimateResult(r))return r;
  const key=`${trainingPractice.step}:${r.round}`;
  if(r.trainingDeal?.key===key)return r;
  const wanted=trainingRoundPair(r);
  if(!wanted)return r;
  const player=trainingPractice.player,opponent=r.pair.find(i=>i!==player);
  const pair=trainingFreshPair(r,wanted,[player,opponent]);
  const next={...r,hands:{...r.hands},up:{...r.up},deck:[...r.deck],trainingDeal:{key,pair}};
  const deals=[[player,opponent,...pair],[opponent,player,pair[1],pair[0]]];
  if(trainingPractice.id==='val'&&trainingPractice.step===1&&!trainingPlayedCards(r.last).includes('D13'))deals.push([player,opponent,'D13',pair[0]]);
  for(const [i,other,wanted,otherWanted] of deals){
    if(!next.hands[i]?.length||next.hands[i].includes(wanted))continue;
    const submitted=moves[r.round+'_'+i]?.card;
    if(moves[r.round+'_'+other]?.card===wanted&&next.hands[other].includes(wanted))continue;
    const choices=next.hands[i].filter(c=>c!==submitted&&c!==otherWanted&&!(trainingPractice.id==='val'&&i===player&&c==='D13')&&
      !teaCardMark(r,i,c,r.up[i].includes(c)));
    if(!choices.length)continue;
    // Keep the original slot's visibility and leave the rest of the hand intact.
    const replace=choices.find(c=>next.up[i].includes(c))||choices.at(-1);
    next.hands[i]=next.hands[i].map(c=>c===replace?wanted:c);
    next.up[i]=next.up[i].map(c=>c===replace?wanted:c);
    if(next.hands[other].includes(wanted)){
      next.hands[other]=next.hands[other].map(c=>c===wanted?replace:c);
      next.up[other]=next.up[other].map(c=>c===wanted?replace:c);
    }else{
      next.deck=next.deck.filter(c=>c!==wanted);
      if(!next.deck.includes(replace)&&!next.hands[other].includes(replace))next.deck.push(replace);
    }
  }
  if(trainingPractice.id==='yoshi'&&trainingPractice.step===0&&next.chars[opponent]==='san'){
    const st={...next.st[opponent],feast:Math.max(5,next.st[opponent].feast||0)};
    next.st=next.st.map((s,i)=>i===opponent?st:s);
    next.team=next.team.map((members,i)=>i===opponent?members.map((m,k)=>k===next.act[i]?{...m,st:{...st}}:m):members);
  }
  if(commandUser(next.chars[player])&&!next.st[player].sealT){
    const pool=next.cfg.open?next.up[player]:next.hands[player];
    const {goal,ultimate}=trainingPractice;
    const cmd=goal==='karma'||ultimate||trainingPractice.id==='sora'&&trainingPractice.step>0?pool.find(c=>c!==pair[0]):
      pool.find(c=>c===pair[0])||pool.find(c=>c[0]===pair[0][0])||pool[0];
    const st={...next.st[player],cmd:cmd||null};
    next.st=next.st.map((s,i)=>i===player?st:s);
    if(next.team){
      next.team=next.team.map((members,i)=>i===player?members.map((m,k)=>k===next.act[i]?{...m,st:{...st}}:m):members);
    }
  }
  if(trainingPractice.id==='dihui'&&next.st[player].markTarget===opponent){
    const state=next.st[player],hand=next.hands[opponent];
    let marks=state.markedCards.map(c=>hand[r.hands[opponent].indexOf(c)]??c);
    // 用可預期的一張未標記牌呈現殘像糾纏，保留正常的標記張數。
    if(marks.length<hand.length&&marks.includes(pair[1])){
      const unmarked=hand.find(c=>!marks.includes(c));
      marks=marks.map(c=>c===pair[1]?unmarked:c);
    }
    if(marks.some((c,k)=>c!==state.markedCards[k])){
      const st={...state,markedCards:marks};
      next.st=next.st.map((s,i)=>i===player?st:s);
      next.team=next.team.map((members,i)=>i===player?members.map((m,k)=>k===next.act[i]?{...m,st:{...st}}:m):members);
    }
  }
  if(trainingPractice.id==='heathcliff'&&!trainingPractice.ultimate&&next.st[player].shieldSuit){
    const suit=HEATHCLIFF_TRAINING_ROUNDS[r.round-trainingPractice.startedRound]?.shield||next.st[player].shieldSuit;
    const st={...next.st[player],shieldSuit:suit};
    next.st=next.st.map((s,i)=>i===player?st:s);
    next.team=next.team.map((members,i)=>i===player?members.map((m,k)=>k===next.act[i]?{...m,st:{...st}}:m):members);
    next.sLog=(next.sLog||[]).map(line=>line.includes('獲得隨機花色盾：')?line.replace(/獲得隨機花色盾：.*/u,'獲得花色盾：'+SU[suit]):line);
  }
  return next;
}
function trainingRoomState(r){
  let next=stageTrainingRound(trainingRoom(r)&&r.phase==='reveal'?finishReveal(r,true):r);
  if(!trainingRoom(next))return next;
  if(trainingPractice.qualifying&&next.d25[trainingPractice.player].val===25&&next.hp[trainingPractice.player]>0){
    if(next.status==='over')next=trainingReplaceOpponent(next,trainingPractice.player);
    trainingPractice.qualifying=false;
    trainingPractice.qualifiedRound=next.round;
    next=prepareTrainingUltimate(next,trainingPractice.player);
  }
  return trainingD25Visible(next)?prepareTrainingBanner(next):next;
}

function startTrainingPractice(id,step){
  if(!canTrainCharacter(id)||roomConnecting||code&&!trainingRoom())return;
  trainingBriefingPages.clear();
  const scenario=trainingScenario(id,step,trainingRoundBase,uid);
  trainingRoundBase+=32;
  const {r,...lesson}=scenario;
  trainingPractice={id,step,...lesson,intro:step===0,roomCode:`TRAINING-${r.roundBase}`};
  trainingCamp=null;
  setGuestSeat(null);cleanup();netClose();isHost=true;test=false;skOn=false;artPick='';leiPick=0;spiderPick=0;fsluPick=0;
  enter(trainingPractice.roomCode);save(r);
  document.getElementById('trainingPracticeTitle')?.focus();
}
function selectTrainingCharacter(id){
  if(!trainingCamp)return;
  startTrainingPractice(id,0);
}
function trainingIntroActive(){
  return trainingRoom()&&trainingPractice.intro;
}
function startTrainingDemonstration(){
  if(!trainingIntroActive())return;
  trainingPractice.intro=false;
  render();
  document.getElementById('trainingPracticeTitle')?.focus();
  tick();
}
function trainingOpponentAt(r,i){
  return trainingRoom(r)&&r.seats[i]?.id==='training-opponent';
}
function trainingDummyAt(r,i){
  return trainingOpponentAt(r,i)&&r.chars[i]===TEST_DUMMY;
}
function trainingGoalReached(r){
  const {player,goal,result,ultimate,startedRound}=trainingPractice;
  const st=r.st[player],log=r.last?.round>=startedRound?r.last.log||[]:[];
  if(ultimate)return !!trainingPractice.completed;
  if(result)return [...log,...(r.sLog||[])].some(line=>line.includes(result));
  if(goal==='bladeScar')return log.some(line=>/劍痕.*移除標記/u.test(line));
  if(goal==='drunkAwake')return drunkAwake(st);
  if(goal==='drunkSober')return !drunkAwake(st)&&st.drunkWakeRound===r.last?.round;
  if(goal==='albinaFascia')return albinaFascia(st);
  if(goal==='lucioNoClash')return r.last?.plays?.some(play=>play.i===player&&play.card==='S4')&&!log.some(line=>line.includes('觸發拼點'));
  if(goal==='teaBloomCap')return (r.sLog||[]).some(line=>line.includes('引爆'+Math.min(5,r.cfg.hand)+'層'));
  if(goal==='teaBan')return r.teaClubBan?.[battleOpponent(r,player)]===r.last?.round&&r.last?.round>=startedRound;
  if(goal==='dihuiForward')return st.nixing>0&&!!st.dihuiBuff?.guard;
  if(goal==='dihuiAfterimage')return log.some(line=>line.includes('殘像糾纏追擊'))&&st.afterimage>0;
  const route=['xichnPower','xichnHealth','xichnGuard','xichnHeal'].indexOf(goal);
  if(route>=0)return st.xichnStages[route]>0;
  return !goal||!!st[goal];
}
function trainingPracticeFinished(r=room){
  if(!trainingRoom(r))return false;
  if(trainingPractice.ended||trainingPractice.completed)return true;
  if(trainingPractice.ultimate&&r.status==='playing')return false;
  if(trainingPractice.ultimateUse)return !!trainingPractice.completed;
  if(r.status==='over')return true;
  return !isoPending(r)&&(r.phase==='play'||valorantShopPending(r))&&r.round-trainingPractice.startedRound>=trainingPractice.rounds&&trainingGoalReached(r);
}
function trainingNeedsNewDummy(r=room){
  return r.status==='over'&&r.hp[trainingPractice.player]>0&&!trainingGoalReached(r);
}
function nextTrainingPractice(){
  if(!trainingPracticeFinished()||combatActionLocked())return;
  const {id,step,player}=trainingPractice,drills=trainingDrills(id);
  const next=trainingNeedsNewDummy()||trainingQualifying()?step:step+1;
  if(next>=drills.length)return;
  if(room.hp[player]<=0)return;
  const [title,,card,opponentCard,options={}]=drills[next];
  if(next!==step)Object.assign(trainingPractice,{step:next,title,card,opponentCard,startedRound:room.round,
    rounds:options.rounds??1,goal:options.goal,result:options.result,ultimate:!!options.ultimate,wrongAnswer:!!options.wrongAnswer});
  let nextRoom=room.status==='over'?trainingReplaceOpponent(room,player):room;
  if(next!==step&&trainingPractice.ultimate){
    trainingPractice.qualifying=nextRoom.d25[player].val!==25;
    if(!trainingPractice.qualifying)nextRoom=prepareTrainingUltimate(nextRoom,player);
  }
  save(nextRoom);
  document.getElementById('trainingPracticeTitle')?.focus();
}
function trainingReplaceOpponent(r,player){
  const target=r.seats.findIndex((_,i)=>i!==player),hp=[...r.hp],st=[...r.st],team=r.team.map(members=>[...members]);
  st[target]=newSt();
  hp[target]=characterMaxHp(r,target,r.chars[target],st[target]);
  team[target][r.act[target]]={...team[target][r.act[target]],hp:hp[target],st:st[target],dead:false};
  return {...r,hp,st,team,status:'playing',phase:'play',pair:[player,target],winner:null,pend:[]};
}
function prepareTrainingUltimate(r,player){
  // 保留角色演練的戰況，直接開啟絕技示範。
  const d25=r.d25.map((d,i)=>i===player?{...d,val:25,bust:false,ready:true,used:false}:{...d,ready:false});
  return {...r,d25,d25Claimed:true,d25Banner:null,trainingDeal:null};
}
function prepareTrainingBanner(r){
  const i=trainingPractice.player;
  if(!r.d25[i].ready||r.d25[i].used||r.chars[i]!==trainingPractice.id)return r;
  if(r.d25Banner?.round===r.round&&r.d25Banner.seat===i&&!r.d25Banner.draw)return r;
  return {...r,d25Banner:{id:`training-${r.roundBase}-${r.round}-${trainingPractice.ultimateIndex||0}`,
    round:r.round,seat:i,name:r.seats[i].name}};
}
function trainingUltimateStage(r){
  return trainingRoom(r)&&trainingPractice.ultimate;
}
function trainingQualifying(r=room){
  return trainingRoom(r)&&!!trainingPractice.qualifying;
}
function trainingScoreGain(r,i,score,gain){
  if(!trainingRoom(r)||i!==trainingPractice.player)return gain;
  // 讓角色機制先走完。會超過25的出牌照常結算，但不結束這段練習。
  const next=score+gain;
  if(next>25||r.chars[i]==='lucio'&&next>20&&next<25)return 0;
  return gain;
}
function trainingD25Visible(r){
  return !trainingRoom(r)||trainingPractice.ultimate&&!trainingPractice.qualifying&&!trainingPractice.ultimateUse&&r.chars[trainingPractice.player]===trainingPractice.id;
}
function trainingUltimateAllowed(r,i,skill){
  if(!trainingRoom(r))return true;
  const id=CHARS[trainingPractice.id].d25Skills[trainingPractice.ultimateIndex||0]?.id;
  return trainingD25Visible(r)&&i===trainingPractice.player&&skill===id;
}
function noteTrainingUltimate(r,i,skillId){
  if(!trainingRoom(r))return;
  const skill=CHARS[r.chars[i]].d25Skills.find(s=>s.id===skillId);
  if(!trainingPractice.ultimateCheckpoint)trainingPractice.ultimateCheckpoint=JSON.parse(JSON.stringify(r));
  trainingPractice.ultimateUse={skill,round:r.round};
}
// 有些絕技只在出牌或回合結算時見效。這裡沿用結算引擎演示，
// 待戰鬥結果看完再還原選擇絕技前的戰況。
const TRAINING_ULTIMATE_EXERCISES={
  yoshi:{2:{pairs:[['H4','H6'],['S8','H4']],skill:(r,i)=>!r.st[i].yoshiCd,observe:/天殺|血缘|牌槽/}},
  umb:{1:{pairs:[['H4','S8']],observe:/麻痺|攻擊/},2:{pairs:[['S6','H4']],observe:/神滅|造成/}},
  val:{2:{pairs:[['C9','S9']],observe:/預知眼|拼點/}},
  rien:{1:{pairs:[['C6','H5']],observe:/指令牌|加護|斷補/}},
  mat:{1:{pairs:[['H4','H5']],observe:/炎傷/}},
  spider:{1:{pairs:[['S6','H5']],observe:/赤曈成功/}},
  teaflower:{
    1:{pairs:[['S8','H5']],observe:/開花|盛開的內心/},
    2:{pairs:[['C11','H4'],['C7','H4'],['H4','C6']],action:(r,i)=>teaBlooms(r,battleOpponent(r,i)).length>=3&&teaSpringAvailable(r,i)?'instant':null,observe:/開花|引爆|馥郁芬芳/}
  },
  shi_faust:{
    1:{pairs:[['S6','H4']],observe:/紅矢|造成/},
    2:{pairs:[['H4','H5'],['S6','H5']],skill:(r,i)=>!r.st[i].bow,observe:/拉弓|層矢/}
  },
  dihui:{
    1:{pairs:[['S6','H4'],['S6','H4']],action:(r,i)=>r.round===trainingPractice.ultimateUse.round&&!r.st[i].dihuiNext?'forward':null,observe:/標記|殘像/},
    2:{pairs:[['H4','H5'],['S6','H5']],action:(r,i)=>r.round===trainingPractice.ultimateUse.round&&!r.st[i].dihuiNext?'reverse':null,observe:/無負面|啟用逆行/}
  },
  ailan:{1:{pairs:[['S7','H4']],observe:/超追擊|夜錐追擊/},2:{pairs:[['S5','H8']],observe:/無法回復|超深度創傷|治療/}},
  lucio:{2:{pairs:[['S4','C7']],observe:/教材|拼點/}},
  sora:{2:{pairs:[['H4','H5'],['H5','H6']],observe:/強烈的壓迫感/}},
  ren:{2:{
    pairs:[['H4','H5'],['H6','H7'],['H7','H8']],
    action:(r,i)=>!renC4Marks(r,i).length&&renActive(r,i,'mark',0)?'c4':null,
    complete:r=>(r.last?.log||[]).some(line=>line.includes('落星一轟')&&line.includes('移除標記')),
    observe:/落星一轟|永久易損/
  }},
  sinclair:{1:{pairs:[['S6','H5']],observe:/la demande|追擊/i}},
  sad:{2:{pairs:[['D8','S5']],observe:/淚鋒|反擊/}},
  heathcliff:{2:{pairs:[['S6','H5']],observe:/杜拉罕|群體/}},
  card_ish:{2:{pairs:[['C6','H4']],observe:/組札|光/}},
  bamboo:{1:{pairs:[['S6','D5']],skill:()=>true,observe:/捨吾皮肉|斷汝筋骨/},2:{pairs:[['S12','D5']],skill:()=>true,observe:/捨吾皮肉|斷汝筋骨/}},
  moses:{
    1:{pairs:[['C13','H4'],['S12','H4'],['C6','H4']],action:(r,i)=>canMosesBreath(r,i,'crimson')?'crimson':null,observe:/煙霧-深紅|吐息-深紅/},
    2:{pairs:[['C6','H4']],observe:/青煙/}
  }
};
function trainingUltimateExercise(r){
  const use=trainingPractice.ultimateUse;
  if(!use||r.status!=='playing')return null;
  return TRAINING_ULTIMATE_EXERCISES[trainingPractice.id]?.[use.skill.id]||null;
}
function trainingUltimateAction(r){
  if(!trainingRoom(r)||r.phase!=='play')return null;
  const exercise=trainingUltimateExercise(r),use=trainingPractice.ultimateUse;
  return exercise&&!trainingUltimateResult(r)&&r.round-use.round<exercise.pairs.length?exercise.action?.(r,trainingPractice.player):null;
}
function trainingUltimateResult(r=room){
  const use=trainingPractice.ultimateUse;
  if(!use||!r.d25[trainingPractice.player].used||isoPending(r))return false;
  const exercise=trainingUltimateExercise(r);
  return !exercise||r.round-use.round>=exercise.pairs.length||r.last?.round>=use.round&&!!exercise.complete?.(r);
}
function finishTrainingUltimate(){
  if(!trainingRoom()||!trainingUltimateResult()||combatActionLocked())return;
  const practice=trainingPractice;
  const checkpoint=JSON.parse(JSON.stringify(practice.ultimateCheckpoint));
  const index=CHARS[practice.id].d25Skills.findIndex((skill,i)=>i>(practice.ultimateIndex||0)&&d25SkillAvailable(checkpoint,practice.player,skill.id));
  if(index<0){
    practice.completed=true;
    render();
    return;
  }
  practice.ultimateIndex=index;
  practice.ultimateUse=null;
  checkpoint.combatActionUntil=0;
  checkpoint.trainingReplay=index;
  checkpoint.d25Banner={...checkpoint.d25Banner,id:`training-${checkpoint.roundBase}-${checkpoint.round}-${index}`};
  for(const path of Object.keys(store)){
    if(path.startsWith(`rooms/${code}/moves/`))delete store[path];
  }
  moves={};busy='';sel=null;selUp=null;hideSel=[];hideSlots=[];skOn=false;
  lastR=checkpoint.last?.round??0;
  lastInstantFxKey=checkpoint.instantFx?`${code}:${checkpoint.roundBase}:${checkpoint.instantFx.id}`:'';
  d25BannerDismissed=false;
  save(checkpoint);
}
function trainingContinuation(){
  if(!trainingRoom()||trainingPractice.intro||trainingPractice.ended||trainingPractice.completed||combatActionLocked())return null;
  if(trainingPractice.ultimateUse)return trainingUltimateResult()?finishTrainingUltimate:null;
  if(trainingQualifying()&&room.status==='over')return room.hp[trainingPractice.player]>0?nextTrainingPractice:null;
  if(trainingPracticeFinished()&&room.hp[trainingPractice.player]>0&&
    (trainingNeedsNewDummy()||trainingPractice.step+1<trainingDrills(trainingPractice.id).length))return nextTrainingPractice;
  return null;
}
function trainingCommand(r){
  const {id,player,step,goal,ultimate}=trainingPractice;
  return !ultimate&&goal!=='karma'&&(id==='rien'||id==='sora'&&step===0)?r.st[player].cmd:null;
}
function trainingBotMove(r,i){
  if(!trainingRoom(r)||trainingPractice.player===i||!r.hands[i])return null;
  if(kiraCardLocked(r,i)||!envSilent(r)&&r.st[i].stun>0)return null;
  const valid=r.hands[i].filter(card=>!cardPlayBlocked(r,i,card)&&!(card[0]==='D'&&diamondBanned(r,i)));
  if(!valid.length)return null;
  let preferred=r.trainingDeal?.pair[1]||trainingPractice.opponentCard;
  const command=trainingCommand(r);
  if(trainingPractice.id==='dihui'&&r.st[trainingPractice.player].markTarget===i){
    const unmarked=valid.filter(c=>!r.st[trainingPractice.player].markedCards.includes(c));
    const card=unmarked.find(c=>c===preferred)||unmarked.find(c=>c[0]==='H')||unmarked[0];
    if(card)return {card,visible:r.up[i].includes(card)};
  }
  if(command&&(command[0]==='D'?!'SC'.includes(preferred[0]):preferred[0]!=='H'))preferred=command[0]==='D'?'S5':'H4';
  if(trainingPractice.goal==='bladeScar'&&preferred[0]==='D'&&!(r.st[i].renMarks||[]).some(mark=>!mark.c4&&mark.placed<r.round&&mark.remaining===1))preferred='H4';
  const {goal}=trainingPractice;
  const drunkCard=goal==='drunkAwake'||goal==='drunkSober'?
    valid.find(c=>c[0]==='S'&&(+c.slice(1)>=7)===(goal==='drunkSober')):null;
  const safeDrunkCard=goal==='drunkAwake'?valid.find(c=>'HD'.includes(c[0])):null;
  const practiceTarget=goal==='rufoSkillUses'&&trainingRuferoCard(r)?.[0]==='D'?valid.find(c=>'SC'.includes(c[0])):null;
  const card=practiceTarget||valid.find(c=>c===preferred)||drunkCard||safeDrunkCard||valid.find(c=>c[0]===preferred[0])||valid[0];
  const skill=trainingPractice.id==='yoshi'&&trainingPractice.step===0&&r.chars[i]==='san'&&card[0]==='H'&&r.st[i].feast>=5;
  return {card,visible:r.up[i].includes(card),...(skill?{skill:true}:{})};
}
function trainingSetupMove(r,i){
  if(!trainingRoom(r)||trainingPractice.intro||i!==trainingPractice.player||r.phase!=='play')return null;
  if(trainingPractice.ultimate){
    const exercise=trainingUltimateExercise(r),card=r.trainingDeal?.pair[0];
    if(!card||!r.hands[i].includes(card)||(!trainingQualifying(r)&&(!exercise||trainingUltimateResult(r))))return null;
    const marks=trainingPractice.id==='ren'&&exercise?renC4Marks(r,i):[];
    return {card,visible:r.up[i].includes(card),skill:!!exercise?.skill?.(r,i),
      ...(marks.length?{renC4Detonations:marks.map(mark=>mark.id)}:{})};
  }
  if(!trainingSetupExplanation(r))return null;
  const card=trainingSuggestedCard(r);
  return card?{card,visible:r.up[i].includes(card)}:null;
}
function trainingSetupExplanation(r){
  if(r.phase!=='play'||trainingPractice.ultimate||trainingPracticeFinished(r))return null;
  const {id,step,player}=trainingPractice;
  const st=r.st[player];
  if(id==='yoshi'&&step===1&&(st.yoshiCd||diamondBanned(r,battleOpponent(r,player)))){
    return '天殺還沒冷卻完畢。等待期間由訓練代為出牌，接著練習方塊格擋。';
  }
  if(id==='yisang'&&r.round-r.roundBase<2)return '鏡世界在第 3 回合開啟。前兩回合由訓練代為出牌，接著由你選擇場地。';
  if(id==='jia_qiu'&&r.round<st.askReadyRound)return '再次提問前需要等待。這段由訓練代為出牌，準備好後再練習提問。';
  if(id==='val'&&step===2&&st.heat>0)return '預知眼過熱期間由訓練代為出牌。請留意最後一回合的預知眼恢復。';
  return null;
}
function trainingSkipSequence(key,text){
  if(!text)return null;
  const sequence={key,beats:[{kind:'skip',text}]};
  return trainingFeedbackPosition(sequence)<sequence.beats.length?sequence:null;
}
function trainingOpponentPreview(r,i){
  if(r.status!=='playing'||r.phase!=='play'||combatActionLocked(r)||trainingBriefing(r))return null;
  if(r.cfg.tutorial){const card=tutorialLesson(r)?.opponent;return i===1&&card?{card}:null;}
  if(!trainingRoom(r)||trainingPractice.intro||trainingPracticeFinished(r))return null;
  return trainingBotMove(r,i);
}
function trainingBotAnswer(r,q){
  if(!trainingRoom(r)||q.target===trainingPractice.player)return null;
  const hand=r.hands[q.target];
  const truth=q.kind==='max'?Math.max(0,...hand.map(c=>+c.slice(1))):hand.filter(c=>c[0]===q.suit).length;
  return {answer:trainingPractice.wrongAnswer?(truth===0?1:0):truth};
}
let trainingCoachPortraitMissing=false;
const trainingBriefingPages=new Map();
function trainingBriefing(r=room){
  if(!r||r.status!=='playing')return null;
  let key,pages;
  if(r.cfg.tutorial){
    const round=r.round-r.roundBase;
    key=`new:${r.cfg.tutorial}:${round}:${r.phase}`;
    pages=r.phase==='reveal'?REVEAL_BRIEFING:BEGINNER_BRIEFINGS[r.cfg.tutorial]?.[round];
    if(!pages&&r.cfg.tutorial==='clock'&&r.d25[0].ready)pages=CLOCK_ULTIMATE_BRIEFING;
  }else if(trainingRoom(r)&&!trainingPractice.intro&&!trainingPractice.ended&&!trainingPractice.completed&&!trainingPractice.ultimateUse){
    const {id,step,ultimate}=trainingPractice;
    key=`character:${step}`;
    pages=ultimate?['二十五之刻剛好集滿 25 點後，可從這名角色的兩種絕技選一項發動。','絕技的效果會寫在選擇畫面。演示完第一項後，訓練會回到選擇畫面，讓你練習第二項。']:CHARACTER_BRIEFINGS[id]?.[step];
  }
  const index=trainingBriefingPages.get(key)||0;
  return pages&&index<pages.length?{key,text:pages[index],index}:null;
}
function trainingBriefingUI(briefing){
  return trainingCoachUI(`<p tabindex="0" data-training-briefing role="status">${formatBattleSkillNumbers(briefing.text)}</p>${trainingContinueHint}`);
}
function advanceTrainingBriefing(){
  const briefing=trainingBriefing();
  if(!briefing||combatActionLocked()||battleObservationActive())return false;
  const keyboard=document.activeElement?.matches?.('[data-training-briefing]');
  trainingBriefingPages.set(briefing.key,briefing.index+1);
  render();
  if(keyboard)(document.querySelector('[data-training-briefing]')||preferredTrainingControl()||document.getElementById('trainingPracticeTitle')||document.getElementById('tutorialTitle'))?.focus({preventScroll:true});
  tick();
  return true;
}
function trainingCoachUI(content,hidden=false){
  const portrait=trainingCoachPortraitMissing?'':'<img src="assets/images/ui/dante.png" alt="" onerror="trainingCoachPortraitMissing=true;this.hidden=true">';
  return `<div class="training-coach" ${hidden?'hidden':''}><div class="training-coach-face" aria-hidden="true"><span>◷</span>${portrait}</div><div class="training-coach-message"><strong class="training-coach-name">但丁</strong>${content}</div></div>`;
}
function trainingRuferoCard(r){
  const {player,goal}=trainingPractice,st=r.st[player];
  if(goal!=='rufoSkillUses'||st.rufoReady)return null;
  for(const suit of ['S','C','D','H']){
    if(st.rufoTasks?.[suit])continue;
    const card=r.hands[player].find(c=>c[0]===suit&&!cardPlayBlocked(r,player,c)&&!(suit==='D'&&diamondBanned(r,player)));
    if(card)return card;
  }
  return null;
}
function trainingSuggestedCard(r=room){
  if(!trainingRoom(r))return tutorialLesson()?.player||null;
  const {id,player,card}=trainingPractice,available=(r.hands[player]||[]).filter(c=>
    !cardPlayBlocked(r,player,c)&&!(c[0]==='D'&&diamondBanned(r,player))&&drunkCanSee(r,player,player,r.up[player].includes(c)));
  if(trainingPractice.ultimate)return null;
  const preparingBlade=trainingPractice.goal==='bladeScar'&&renBlue(r.st[player])<10&&
    !r.st.some(st=>st.renMarks?.some(mark=>mark.by===player));
  if(id==='card_ish'){
    const matching=available.find(c=>c[0]===r.st[player].ishSet);
    if(matching)return matching;
  }
  const preferred=trainingCommand(r)||trainingRuferoCard(r)||(preparingBlade?'H4':r.trainingDeal?.pair[0]||card);
  if(id==='mat'&&matTarget(r,player,r.hp)>=0&&r.st[player].wrap<3){
    return available.find(c=>c[0]==='D')||null;
  }
  return available.find(c=>c===preferred)||available.find(c=>c[0]===(preferred||card)[0])||(id==='drunk'?available[0]:null)||null;
}
const TRAINING_OPENING_STATUS={
  yoshi:['天殺'],umb:['神罰','神怒'],val:['預知眼','巴勒莫'],rien:['指令牌','加護','業'],
  ring:['眺望','活體材料'],albina:['鐵處女','活體材料'],san:['血宴'],mat:['包裝紙','中指'],
  spider:['赤曈','懺悔'],lkd:['反擊累積','償還'],kira:['反擊累積','熱絲'],teaflower:['開花','山茶花'],
  drunk:['小酌'],shi_faust:['拉弓','矢'],lei:['虎標彈','猛虎標彈'],dihui:['順行','逆行'],
  ailan:['創傷'],firefu:['渴火','紅艷煞'],fsfu:['彈藥','高速粉碎彈'],fslu:['彈藥'],lucio:['教材','決鬥高潮'],
  sora:['指令牌','加護','業'],ren:['月下青刀'],xichn:['待'],sinclair:['迫切的飢餓','無盡的飢餓'],
  jia_qiu:['期待'],zilu:['破裂'],rufo:['任務','狼面'],sad:['淚鋒'],heathcliff:['棺','花色盾'],verg:['護盾','毅力'],
  card_ish:['組札','光'],yisang:['鏡世界'],bamboo:['捨吾皮肉'],moses:['紅煙','紫煙','白煙'],
  tkt:['五段血條'],iso:['雙源','應變']
};
const TRAINING_SOLO_SUMMARIES={
  yoshi:'良秀用天殺逐步縮減對手的牌槽。',
  albina:'鐵處女讓阿爾比娜帶著3虛弱和3守護開戰。攻擊命中能收集活體材料，斷補可取得更多，集滿5層就能解除鐵處女。',
  ring:'命中敵人會削減最大生命，同時降低眺望。眺望歸零後就能發動閉館。',
  fslu:'打牌時可以用彈藥提高點數。子彈用完後，可以用影之彼端再裝填。',
  xichn:'用黑桃、紅心、方塊和梅花分別練習威力、生命上限、防護與回復量。',
  sinclair:'用生命換取出牌點數，同時累積無盡飢餓。飢餓達標後能發動 La Castration。',
  yisang:'每隔幾回合可以選擇一種環境，疊加到目前的場地。',
  jia_qiu:'出牌前可以詢問對手的手牌。對手答錯會降低期待，期待歸零後賈丘會變強。'
};
function trainingSoloSummary(id){
  return TRAINING_SOLO_SUMMARIES[id]||characterPickSummary(id);
}
function trainingExplanationLines(text){
  const lines=[];
  let start=0,depth=0;
  const independent=/^(獲得|消耗|移除|取消|每|下回合|持續|立即|對手|本回合|之後|施加|解除|給予|回復|造成|失去|退酒|覺醒|業【福爾圖娜】[+＋]|小酌[+＋])/;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if('（(〔【「'.includes(c))depth++;
    else if('）)〕】」'.includes(c))depth=Math.max(0,depth-1);
    if(!depth&&('。；！？'.includes(c)||'，並'.includes(c)&&independent.test(text.slice(i+1).trimStart()))){
      const line=text.slice(start,i+1).trim();
      if(line.length>1)lines.push(line.replace(/[，；並]$/,'。'));
      start=i+1;
    }
  }
  const last=text.slice(start).trim();
  if(last)lines.push(/[。！？]$/.test(last)?last:last+'。');
  return lines;
}
function trainingFeedbackPosition({key,beats}){
  let index=trainingPractice.feedbackPositions?.get(key)||0;
  while(beats[index]?.repeatKey&&trainingPractice.seenFeedback?.has(beats[index].repeatKey))index++;
  return index;
}
function trainingRepeatKey(text){
  return text
    .replace(/[（(](?:共|剩(?:餘)?|目前)?\s*[-×+]?\d+\s*(?:[／/]\s*\d+)?\s*(?:層|次|張|點)?\s*[）)]/g,'')
    .replace(/[-+＋−]?\s*\d+(?=\s*(?:層|點|血|張|發|枚))/g,'#')
    .replace(/×\s*\d+/g,'×#')
    .replace(/\s+/g,'');
}
function trainingFeedbackSequence(r){
  if(!trainingRoom(r)||trainingPractice.intro||trainingPractice.ended||trainingPractice.completed)return null;
  const {id,startedRound,ultimate,ultimateUse,feedbackPositions}=trainingPractice;
  const prefix=`${trainingPractice.step}:${r.trainingReplay||0}`;
  if(ultimateUse){
    const activation=ultimateUse.effects||[];
    const details=activation.length?activation:trainingExplanationLines(ultimateUse.skill.desc);
    const summarize=lines=>lines.filter(line=>!/【25絕技】/.test(line)).flatMap(trainingExplanationLines).map(text=>({kind:'ultimate',text}));
    const intro={key:`${prefix}:ultimate:${ultimateUse.round}`,beats:summarize(details)};
    if(trainingFeedbackPosition(intro)<intro.beats.length)return intro;
    const exercise=TRAINING_ULTIMATE_EXERCISES[id]?.[ultimateUse.skill.id];
    const plays=r.last?.round>=ultimateUse.round?[...(r.last.log||[]),...(r.sLog||[])]:[];
    const isoEnd=id==='iso'&&ultimateUse.skill.id===1&&!isoPending(r)?r.instantFx?.log||[]:[];
    return {key:`${prefix}:ultimate-result:${r.last?.round??r.round}`,
      beats:summarize(isoEnd.length?isoEnd:exercise?[...new Set(plays.filter(line=>exercise.observe.test(line)))]:[])};
  }
  if(ultimate){
    if(trainingPractice.qualifiedRound!==r.round)return null;
    return {key:`${prefix}:qualified:${r.round}`,beats:[{kind:'status',label:'二十五之刻',text:'這張牌成功結算，二十五之刻剛好集滿25點。'}]};
  }
  const skip=r.trainingSkip;
  if(skip?.round===r.round&&!trainingPracticeFinished(r)){
    const notice=trainingSkipSequence(`${prefix}:skip:${r.round}:${skip.index}`,skip.text);
    if(notice)return notice;
  }
  const setupNotice=()=>trainingSkipSequence(`${prefix}:setup`,trainingSetupExplanation(r));
  const log=r.last?.round>=startedRound?r.last.log||[]:[];
  if(id==='yoshi'){
    const key=`${prefix}:turn:${r.last?.round}`;
    const opponent=r.seats.findIndex((_,i)=>i!==trainingPractice.player);
    const enemy=r.seats[opponent].name;
    const feast=trainingPractice.step===0&&r.chars[opponent]==='san'&&
      r.last?.plays?.some(play=>play.i===opponent&&play.card?.startsWith('H'));
    if(log.some(line=>line.includes('方塊免疫傷害，但無法反擊')))return {key,beats:[
      {kind:'clash',side:'enemy',text:`${enemy}的方塊擋下了天殺。`},
      {kind:'clash',side:'enemy',text:'這張方塊沒有反擊。'},
      {kind:'slots',side:'enemy',text:`${enemy}的牌槽保留了。`},
      {kind:'slots',side:'mine',text:'良秀仍然會失去本次使用的牌槽。'}
    ]};
    if(log.some(line=>line.includes('發動【天殺】')))return {key,beats:[
      {kind:'clash',side:'mine',text:'天殺優先結算。'},
      {kind:'clash',side:'enemy',text:feast?'桑丘的血宴強化被天殺取消。':`${enemy}打出的牌失去效果。`},
      {kind:'slots',text:'雙方本次使用的牌槽被永久消除。'}
    ]};
    return setupNotice();
  }
  if(id==='heathcliff'&&log.length){
    const player=trainingPractice.player;
    const beats=log.flatMap(line=>{
      const shield=line.match(/的【(黑桃盾|梅花盾|方塊盾|紅心盾)】(.+)/u);
      if(shield){
        const [,name,effect]=shield;
        return [{kind:'clash',side:name==='梅花盾'?'mine':'enemy',text:`${name}${effect}`}];
      }
      if(line.includes('獲得1層棺'))return [{kind:'status',label:'棺',text:'木人樁沒有打出和花色盾相同的牌，這回合獲得 1 層棺。'}];
      return [];
    });
    const shield=HEATHCLIFF_TRAINING_ROUNDS[r.last.round-startedRound]?.shield;
    if(r.last.plays.some(play=>play.i!==player&&play.card?.[0]===shield)&&!beats.some(beat=>beat.label==='棺')){
      beats.push({kind:'status',label:'棺',text:`木人樁出了與${SU[shield]}盾相同花色的牌，這回合不增加棺。`});
    }
    const sequence={key:`${prefix}:shield:${r.last.round}`,beats};
    if(trainingFeedbackPosition(sequence)<beats.length)return sequence;
  }
  const profile=battleCharacterProfiles.get(id);
  const statuses=TRAINING_OPENING_STATUS[id]||[];
  const names=[...statuses,...[...(profile?.skills||[]),...(profile?.terms||[])].map(([name])=>name)];
  const triggered=line=>
    !(id==='heathcliff'&&/獲得(?:1層棺|花色盾)/u.test(line))&&/發動|觸發|耗盡|耗掉|消耗|獲得|累積|增加|就緒|解除|解放|進入|倒下|退酒|覺醒|閃避|格擋|禁止|施加|封鎖|歸零|使用|轉為|無效|失去|減少|抵擋|恢復|清除|標記|生效|燒毀|受到攻擊|選擇額外事件/.test(line)&&
    names.some(name=>line.includes(name));
  const playerName=r.seats[trainingPractice.player].name+' ';
  const describe=lines=>[...new Set(lines.filter(triggered))].flatMap(line=>{
    const nameIn=value=>names.find(name=>value.includes(name));
    const spoken=line.startsWith(playerName)?`你${line.slice(playerName.length).trimStart()}`:line;
    return trainingExplanationLines(spoken).map(text=>({kind:'status',text,label:nameIn(text)||nameIn(line),repeatKey:trainingRepeatKey(text)}));
  });
  const instantKey=round=>`${prefix}:instant:${round}`;
  if(log.length){
    // 即時效果也會被收進回合紀錄，已講過的段落可以跳過。
    const key=`${prefix}:turn:${r.last.round}`;
    const beats=describe(log).slice(feedbackPositions?.get(instantKey(r.last.round))||0);
    if(trainingFeedbackPosition({key,beats})<beats.length)return {key,beats};
  }
  const key=instantKey(r.round);
  const beats=describe(r.sLog||[]);
  return trainingFeedbackPosition({key,beats})<beats.length?{key,beats}:setupNotice();
}
function trainingFeedback(r=room){
  if(trainingBriefing(r))return null;
  const sequence=trainingFeedbackSequence(r);
  if(!sequence)return null;
  return sequence.beats[trainingFeedbackPosition(sequence)]||null;
}
function advanceTrainingFeedback(){
  if(!trainingRoom()||combatActionLocked())return;
  const sequence=trainingFeedbackSequence(room);
  const key=sequence?.key;
  const position=sequence?trainingFeedbackPosition(sequence):0;
  const feedback=sequence?.beats[position];
  if(feedback){
    const positions=trainingPractice.feedbackPositions??=new Map();
    positions.set(key,position+1);
    if(feedback.repeatKey)(trainingPractice.seenFeedback??=new Set()).add(feedback.repeatKey);
  }
  const next=trainingFeedback()?null:trainingContinuation();
  if(next){next();return;}
  if(!feedback)return;
  if(trainingPractice.qualifiedRound===room.round&&!trainingFeedback())trainingPractice.qualifiedRound=null;
  render();
  tick();
}
globalThis.document?.addEventListener?.('click',event=>{
  if(event.defaultPrevented||!(trainingRoom()||room?.cfg.tutorial)||
    event.target.closest?.('button,a,input,label,select,textarea,summary,[onclick],[role="button"],[role="dialog"],[contenteditable]')||
    window.getSelection()?.isCollapsed===false)return;
  if(!advanceTrainingBriefing())advanceTrainingFeedback();
});
globalThis.document?.addEventListener?.('keydown',event=>{
  if(!event.target.matches?.('[data-training-briefing]')||!['Enter',' '].includes(event.key))return;
  event.preventDefault();
  if(!event.repeat)advanceTrainingBriefing();
});
const trainingContinueHint='<p class="training-feedback-next">點擊空白處繼續</p>';
function trainingOutcomeUI(feedback){
  if(!feedback)return '';
  const slots=feedback.kind==='slots'&&room.last?.trainingSlots;
  const comparison=slots?slots.flatMap((count,i)=>{
    const mine=i===trainingPractice.player;
    if(feedback.side&&feedback.side!==(mine?'mine':'enemy'))return [];
    return [`${mine?'你':room.seats[i].name} ${count} → ${room.hands[i].length}`];
  }).join(' · '):'';
  return `<div class="training-outcome" data-training-outcome="${feedback.kind}"${feedback.side?` data-training-side="${feedback.side}"`:''}${feedback.label?` data-training-effect-label="${esc(feedback.label)}"`:''} role="status">
    <p>${formatBattleSkillNumbers(feedback.text)}${comparison?`<span class="training-slot-comparison">${esc(comparison)}</span>`:''}</p>
  </div>`;
}
function trainingPracticeUI(){
  const {id,title,step,player,ultimate,ultimateUse}=trainingPractice,done=trainingPracticeFinished();
  if(trainingPractice.ended||trainingPractice.completed)return `<section class="training-practice" aria-labelledby="trainingPracticeTitle">
    <h2 id="trainingPracticeTitle" tabindex="-1">訓練結束</h2>
    ${trainingPractice.completed?trainingCoachUI('<p role="status">25 絕技演示完畢。</p>'):''}
  </section>`;
  if(trainingPractice.intro){
    return `<section class="training-practice training-opening" aria-labelledby="trainingPracticeTitle">
      <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · 主要玩法</h2>
      ${trainingCoachUI(`<p class="training-opening-topic" role="status">${formatBattleSkillNumbers(trainingSoloSummary(id))}</p>`)}
      <div class="row"><button type="button" class="pri" onclick="startTrainingDemonstration()">開始演練</button></div>
    </section>`;
  }
  const briefing=trainingBriefing();
  const effect=!briefing&&!combatActionLocked()&&trainingFeedback();
  const shortBlossom=id==='teaflower'&&trainingPractice.goal==='teaBloomCap'&&room.cfg.hand<5;
  const heading=shortBlossom?'滿手開花引爆':ultimateUse?.skill.name||(id==='yoshi'&&!ultimate?(step===0?'天殺':effect?title:'再次演練天殺'):title);
  const newDummy=done&&trainingNeedsNewDummy();
  let message;
  if(effect)message=trainingOutcomeUI(effect)+trainingContinueHint;
  else if(trainingQualifying()&&!done)message='<p role="status">觀察最後的對牌如何讓二十五之刻剛好集滿25點。</p>';
  else if(ultimateUse&&!done&&!trainingUltimateResult()&&!isoPending())message='<p role="status">觀察絕技在接下來的對牌中生效。</p>';
  else if(trainingContinuation())message=`<p role="status">${newDummy?'準備更換練習對手。':'這段演示已完成。'}</p>${trainingContinueHint}`;
  else if(done&&room.hp[player]<=0)message='<p role="status">這場對局已結束。</p>';
  return `<section class="training-practice" aria-labelledby="trainingPracticeTitle">
    <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · ${esc(heading)}</h2>
    ${briefing?trainingBriefingUI(briefing):trainingCoachUI(message||'<p data-training-action role="status"></p>',!message)}
  </section>`;
}

const TRAINING_SKILL_TARGETS={
  yoshi:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  rien:['.skill-controls button[onclick="playRep()"]'],
  ring:['.skill-controls button[onclick="playS()"]'],
  albina:['.skill-controls button[onclick="playAlbinaImmersion()"]'],
  san:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  mat:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  lkd:['.skill-controls button[onclick="playS()"]'],
  moses:['button[onclick="useMosesBreath(\'all\')"]'],
  kira:['.skill-controls button[onclick="playS()"]'],
  teaflower:['.skill-controls button[onclick="playS()"]'],
  drunk:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  shi_faust:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  fsfu:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  fslu:['.skill-controls button[onclick="playS()"]'],
  sora:['.skill-controls button[onclick="playS(\'stance\')"]','.skill-controls button[onclick="playS(\'erase\')"]'],
  ren:['.skill-controls button[onclick^="playRen(\'mark\'"]'],
  sinclair:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  jia_qiu:['.hand-extra-actions button[onclick^="askJia("]'],
  rufo:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  card_ish:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  bamboo:['.skill-controls input[onchange^="skOn"]:not(:checked)']
};
const TRAINING_CARD_MECHANICS=new Set(['umb','val','rien','ring','albina','san','mat','spider','lkd','kira','teaflower',
  'drunk','shi_faust','lei','dihui','ailan','fsfu','fslu','lucio','sora','ren','xichn','sinclair','zilu','rufo','sad',
  'heathcliff','verg','card_ish','bamboo','moses','tkt']);
let trainingSpotlightFrame=0,trainingSpotlightTimer=0,trainingSpotlightWatching=false;
let trainingCue=null,trainingResizeObserver=null,trainingObservedTarget=null,trainingObservedCoach=null;
function nextTrainingCue(previous,session,key,now){
  if(previous?.session!==session)return {session,key,readyAt:now,shown:!!key};
  if(previous.key===key)return previous;
  const delay=key&&previous.shown?(800):0;
  return {session,key,readyAt:now+delay,shown:previous.shown||!!key};
}
function preferredTrainingControl(){
  const find=selectors=>{
    for(const selector of selectors){
      const candidates=[...document.querySelectorAll(selector)]
        .filter(node=>!node.disabled&&node.getClientRects().length&&getComputedStyle(node).visibility==='visible')
        .map(node=>node.type==='checkbox'?node.closest('label')||node:node);
      const node=candidates.find(candidate=>trainingVisibleBounds(candidate))||candidates[0];
      if(node)return node;
    }
    return null;
  };
  if(combatActionLocked()||battleObservationActive()||trainingBriefing())return null;
  if(trainingRoom()){
    if(trainingPractice.intro||trainingFeedback()||trainingPracticeFinished())return null;
    if(isoPending())return find(['.iso-duel button[onclick^="playIsoCard"]:not([disabled])','.battle-stage-panel button:not(.popup-eye):not([disabled])']);
    if(mirrorPending())return find(['.mirror-option:not([disabled])']);
    if(room.phase!=='play')return null;
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].ready&&!room.d25[trainingPractice.player].used)return find(['button.pd-btn:not([disabled])','.pd-btn button:not([disabled])']);
    if(trainingPractice.ultimate||trainingSetupMove(room,trainingPractice.player))return null;
    const {id,step,startedRound,goal}=trainingPractice;
    const round=room.round-startedRound;
    if(sel&&id==='fslu'&&!fsluPick)return find(['.skill-controls input[onchange*="fsluPick"]:not([disabled])']);
    if(sel&&id==='spider'&&!spiderPick)return find(['.skill-controls input[onchange*="spiderPick"]:not([max="0"])']);
    if(sel&&id==='lei'&&!leiPick)return find(['.skill-controls select[onchange^="leiPick"]']);
    if(id==='dihui'&&step>0&&!sel&&!room.st[trainingPractice.player].dihuiNext&&
       (step===1||round===0||!room.st[trainingPractice.player].dihuiBuff?.strong)){
      const route=step===1?'forward':'reverse';
      return find([`button[onclick="chooseDihui('${route}')"]`]);
    }
    if(id==='iso'&&!sel){
      const skill=find([`button[onclick="useIsoSkill('${trainingIsoSkill()}')"]:not([disabled])`]);
      if(skill)return skill;
    }
    const needsSkill=id==='teaflower'?step<2||teaBlooms(room,battleOpponent(room,trainingPractice.player)).length>=(step===2?3:Math.min(5,room.cfg.hand)):
      id==='shi_faust'?step===0?!room.st[trainingPractice.player].bow:step===1:
      id==='drunk'?goal==='drunkAwake':
      id==='rien'||id==='ring'||id==='albina'||id==='ren'||id==='sora'?step>0&&(!goal||!room.st[trainingPractice.player][goal]):
      !['san','mat','card_ish','sinclair'].includes(id)||round>0;
    if(needsSkill&&(!sel||id==='bamboo')){
      const selectors=id==='teaflower'&&step===0?['.skill-controls input[onchange^="skOn"]:not(:checked)']:TRAINING_SKILL_TARGETS[id]||[];
      const action=find(selectors);
      if(action)return action;
    }
    if(sel||!(TRAINING_CARD_MECHANICS.has(id)||id==='yoshi'&&skOn))return null;
  }else if(room?.cfg.tutorial&&room.phase==='reveal')return find(['.tutorial-reveal-hand']);
  else if(tutorialLesson()?.redraw)return find(['.tutorial-lesson .redraw-button']);
  else if(!tutorialLesson())return null;
  else if(sel)return find(['.commit-card:not([disabled])']);
  const card=trainingSuggestedCard();
  if(card){
    const exact=find([`.hand-workspace [data-training-card="${card}"]:not([disabled])`]);
    if(exact)return exact;
  }
  if(trainingRoom()&&drunkActive(room,trainingPractice.player)){
    const player=trainingPractice.player,planned=room.trainingDeal?.pair[0];
    const slot=subtractCards(room.hands[player],room.up[player]).indexOf(planned);
    if(slot>=0){
      const hidden=find([`.hand-workspace [onclick="pickDrunkCard(false,${slot})"]:not([disabled])`]);
      if(hidden)return hidden;
    }
  }
  return null;
}
function trainingActionText(target){
  if(target.dataset.trainingCard)return `選擇 ${cs(target.dataset.trainingCard)}。`;
  if(target.matches('.hand .c'))return '選擇這張暗牌。';
  if(target.matches('input[onchange*="fsluPick"],select[onchange^="leiPick"]'))return '選擇本次消耗的彈藥量。';
  if(target.matches('input[onchange*="spiderPick"]'))return '消耗至少5層，再出牌。';
  if(target.matches('button.pd-btn'))return '請照指示選擇絕技。';
  if(target.matches('.mirror-option'))return '選擇場地。';
  const name=target.textContent.trim().split(/[（(｜\n]/)[0].trim();
  if(target.matches('label')&&name)return `勾選「${name}」。`;
  return name&&name.length<=18?`按「${name}」。`:'請照指示操作。';
}
function trainingViewport(){
  const root=document.documentElement,view=window.visualViewport;
  const left=view?.offsetLeft||0,top=view?.offsetTop||0;
  return {left,top,right:Math.min(root.clientWidth,left+(view?.width??root.clientWidth)),
    bottom:Math.min(root.clientHeight,top+(view?.height??root.clientHeight))};
}
function trainingVisibleBounds(element,viewport=trainingViewport()){
  const rect=element.getBoundingClientRect();
  if(!rect.width||!rect.height)return null;
  const bounds={left:Math.max(rect.left,viewport.left),top:Math.max(rect.top,viewport.top),
    right:Math.min(rect.right,viewport.right),bottom:Math.min(rect.bottom,viewport.bottom)};
  for(let parent=element.parentElement;parent&&parent!==document.body;parent=parent.parentElement){
    const style=getComputedStyle(parent);
    const clipX=/^(auto|scroll|hidden|clip|overlay)$/.test(style.overflowX);
    const clipY=/^(auto|scroll|hidden|clip|overlay)$/.test(style.overflowY);
    if(!clipX&&!clipY)continue;
    const box=parent.getBoundingClientRect(),left=box.left+parent.clientLeft,top=box.top+parent.clientTop;
    if(clipX){bounds.left=Math.max(bounds.left,left);bounds.right=Math.min(bounds.right,left+parent.clientWidth);}
    if(clipY){bounds.top=Math.max(bounds.top,top);bounds.bottom=Math.min(bounds.bottom,top+parent.clientHeight);}
  }
  return bounds.right>bounds.left&&bounds.bottom>bounds.top?bounds:null;
}
function trainingSpotlightGeometry(target,coach,viewport,layer){
  const clip=(rect,pad)=>{
    if(!rect)return null;
    const left=Math.max(viewport.left,rect.left-pad),top=Math.max(viewport.top,rect.top-pad);
    return {x:left-layer.left,y:top-layer.top,
      w:Math.min(viewport.right,rect.right+pad)-left,h:Math.min(viewport.bottom,rect.bottom+pad)-top};
  };
  const focus=clip(target,5),speaker=clip(coach,4);
  if(!focus)return null;
  const fx=focus.x+focus.w/2;
  const below=speaker&&speaker.y>=focus.y+focus.h;
  return {focus,speaker,line:speaker?{
    fromX:speaker.x+Math.min(speaker.w-4,Math.max(4,fx-speaker.x)),fromY:below?speaker.y:speaker.y+speaker.h,
    toX:fx,toY:below?focus.y+focus.h:focus.y
  }:null};
}
function observeTrainingLayout(target,coach){
  if(!window.ResizeObserver||target===trainingObservedTarget&&coach===trainingObservedCoach)return;
  trainingResizeObserver??=new ResizeObserver(syncTrainingSpotlight);
  trainingResizeObserver.disconnect();
  trainingObservedTarget=target;
  trainingObservedCoach=coach;
  const app=document.getElementById('app');
  for(const element of [app,target,coach])if(element)trainingResizeObserver.observe(element);
}
function drawTrainingSpotlight(){
  const coach=document.querySelector('.training-coach');
  const effect=coach?.querySelector('[data-training-effect-label]')?.dataset.trainingEffectLabel;
  const statuses=[...document.querySelectorAll('.fighter [data-training-status]')];
  const matching=effect?statuses.filter(node=>node.dataset.trainingStatus.includes(effect)):[];
  const observed=matching.find(node=>trainingVisibleBounds(node))||matching[0];
  for(const node of statuses)node.classList.toggle('training-observed-status',node===observed);
  const control=coach&&preferredTrainingControl();
  const compact=window.matchMedia('(max-width:760px), (pointer:coarse), (max-width:1100px) and (max-height:540px) and (orientation:landscape)').matches;
  const target=control||(compact?observed:null);
  const action=coach?.querySelector('[data-training-action]');
  if(action){
    coach.hidden=!control;
    if(control){
      const prompt=trainingActionText(control);
      if(action.textContent!==prompt)action.textContent=prompt;
    }
  }
  observeTrainingLayout(target,coach);
  let layer=document.getElementById('trainingSpotlight');
  const session=`${code}:${room?.roundBase}`;
  const key=control?`${room.round}:${room.phase}:${trainingPractice?.step??''}:${control.dataset.trainingCard||control.getAttribute('onclick')||control.textContent.trim()}`:null;
  const now=Date.now();
  trainingCue=nextTrainingCue(trainingCue,session,key,now);
  clearTimeout(trainingSpotlightTimer);
  trainingSpotlightTimer=0;
  if(!target){layer?.remove();return;}
  if(trainingCue.readyAt>now){
    layer?.remove();
    trainingSpotlightTimer=setTimeout(syncTrainingSpotlight,trainingCue.readyAt-now);
    return;
  }
  const viewport=trainingViewport();
  const targetBounds=trainingVisibleBounds(target,viewport);
  if(!targetBounds){layer?.remove();return;}
  if(!layer){
    layer=document.createElementNS('http://www.w3.org/2000/svg','svg');
    layer.id='trainingSpotlight';
    layer.setAttribute('aria-hidden','true');
    layer.setAttribute('preserveAspectRatio','none');
    document.body.appendChild(layer);
  }
  const canvas=layer.getBoundingClientRect(),coachBounds=trainingVisibleBounds(coach,viewport);
  const {focus,speaker,line}=trainingSpotlightGeometry(targetBounds,coachBounds,viewport,canvas);
  const box=({x,y,w,h},attributes)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" ${attributes}/>`;
  const path=line?`<path class="training-spotlight-line" d="M${line.fromX},${line.fromY} C${line.fromX},${(line.fromY+line.toY)/2} ${line.toX},${(line.fromY+line.toY)/2} ${line.toX},${line.toY}"/>`:'';
  layer.dataset.trainingFocus=target===observed?'status':'control';
  layer.setAttribute('viewBox',`0 0 ${canvas.width} ${canvas.height}`);
  layer.innerHTML=`<defs><mask id="trainingSpotlightMask"><rect width="100%" height="100%" fill="white"/>${box(focus,'fill="black"')}${speaker?box(speaker,'fill="black"'):''}</mask></defs><rect class="training-spotlight-dim" width="100%" height="100%" mask="url(#trainingSpotlightMask)"/>${path}${box(focus,'class="training-spotlight-ring"')}`;
}
function syncTrainingSpotlight(){
  if(!window.requestAnimationFrame)return;
  const active=trainingRoom()||room?.cfg.tutorial;
  if(active&&!trainingSpotlightWatching){
    window.addEventListener('resize',syncTrainingSpotlight);
    window.addEventListener('scroll',syncTrainingSpotlight,true);
    window.visualViewport?.addEventListener('resize',syncTrainingSpotlight);
    window.visualViewport?.addEventListener('scroll',syncTrainingSpotlight);
    document.addEventListener('load',syncTrainingSpotlight,true);
    trainingSpotlightWatching=true;
  }else if(!active&&trainingSpotlightWatching){
    window.removeEventListener('resize',syncTrainingSpotlight);
    window.removeEventListener('scroll',syncTrainingSpotlight,true);
    window.visualViewport?.removeEventListener('resize',syncTrainingSpotlight);
    window.visualViewport?.removeEventListener('scroll',syncTrainingSpotlight);
    document.removeEventListener('load',syncTrainingSpotlight,true);
    trainingResizeObserver?.disconnect();
    trainingObservedTarget=trainingObservedCoach=null;
    trainingSpotlightWatching=false;
  }
  if(!active){
    clearTimeout(trainingSpotlightTimer);
    trainingSpotlightTimer=0;
    trainingCue=null;
    document.getElementById('trainingSpotlight')?.remove();
    return;
  }
  if(trainingSpotlightFrame)return;
  trainingSpotlightFrame=window.requestAnimationFrame(()=>{trainingSpotlightFrame=0;drawTrainingSpotlight();});
}
