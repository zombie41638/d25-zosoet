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
    ['眺望歸零','繼續用黑牌命中。活體材料達標後，提比婭能讓眺望扣得更快。眺望歸零時發動閉館。','C7','H4',{goal:'ringClosingUsed'}]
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
    ['從酌酒到覺醒','出牌前勾選酌酒。回合末紅牌加1層小酌，黑牌扣1層。留意2層時暗牌的變化，達5層後下回合覺醒。','H4','S6',{cards:['H7','H9','H11','D5'],enemyCards:['S5','S4','S3','S2'],goal:'drunkAwake'}],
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
  ailan:[['從創傷到追擊','用黑桃命中從零累積創傷。繼續造成傷害，觀察深度創傷與追擊何時觸發。','S8','H4',{rounds:3}]],
  firefu:[['第二次上場燒牌','觀察第二次自己上場時的牌槽、最大生命和強壯。','S8','H4',{goal:'firefuBurned'}]],
  fsfu:[['使用高速粉碎彈','開場彈藥由角色規則決定。彈藥滿時勾選高速粉碎彈並出牌，觀察耗彈，再用攻擊補彈。','S8','H4',{rounds:2,goal:'fsfuShellUsed'}]],
  fslu:[['消耗彈藥','選擇黑牌後，調整這次出牌消耗的彈藥。','S8','H4']],
  lucio:[
    ['黑牌不足5點','還沒有教材時，打出不足5點的黑牌，觀察這次不會拼點。','S4','C7',{goal:'lucioNoClash'}],
    ['決鬥高潮與教材','用達標黑牌贏下拼點，取得教材。','S8','C7',{goal:'lucioLesson'}],
    ['教材補足點數','再打一次不足5點的黑牌，觀察教材如何讓它達標並觸發拼點。','S4','C7',{result:'使♠4基礎點數轉換為'}]
  ],
  sora:[
    ['從指令到 E.G.O.','照指示打出指令牌，觀察一次失敗與後續命中所給的加護。升到解放二階後會自動解除抑制。','S6','D4',{exchanges:[['S6','D4'],['C6','H4'],['C7','H5']],goal:'soraEgo'}],
    ['壓迫感與代行','用梅花命中累積壓迫感。達到 5 層時，發動「代行：抹殺-本望」，觀察壓迫感清空。','C8','H6',{exchanges:[['C8','H6'],['C9','H7'],['C10','H8'],['C11','H9'],['C12','H10']],result:'代行：抹殺-本望'}],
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
  heathcliff:[['累積棺與觀察花色盾','用紅心迎接不同花色的攻擊，觀察棺如何增加，以及花色盾如何擋傷。','H4','S8',{cards:['H6','H7'],enemyCards:['C8','C9','S9'],rounds:3}]],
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

let trainingCamp=null,trainingPractice=null,trainingRoundBase=1;
const trainingRoom=(r=room)=>!!(r?.cfg.training&&trainingPractice?.id===r.cfg.training&&code===trainingPractice.roomCode);
const canTrainCharacter=id=>Object.hasOwn(CHARS,id)&&!CHARS[id].hidden&&['bus','valorant'].includes(CHARS[id].f);
function trainingDrills(id){
  if(!canTrainCharacter(id))return [];
  return [...TRAINING_DRILLS[id],['25絕技','選擇一項 25 絕技。','C8','H4',{ultimate:true}]];
}

function trainingCardSettings(){
  if(!document.getElementById('hand'))return {hand:6,open:4};
  const hand=num('hand',3,8,6);
  return {hand,open:document.getElementById('mode').value==='hidden'?0:num('open',1,hand,4)};
}
function openTrainingCamp(cards=trainingCardSettings()){
  if(roomConnecting||code)return;
  trainingCamp={query:'',cards};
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
  trainingBasicsCards=trainingCamp.cards;
  trainingCamp=null;
  startTutorial(mode);
}
function trainingBasicsUI(){
  return `<section class="box draft-box training-camp" aria-labelledby="trainingTitle">
    <header class="training-header"><h1 id="trainingTitle" class="draft-title" tabindex="-1">新手教學</h1><button type="button" onclick="backToTrainingCatalog()">返回訓練場</button></header>
    <div class="training-basic-options">
      <button type="button" onclick="startTrainingBasics('basics')"><b>遊戲玩法教學</b><span>練習四種花色、明牌與暗牌，以及換牌。</span></button>
      <button type="button" onclick="startTrainingBasics('clock')"><b>25之刻</b><span>練習累積到 25 點並發動一項絕技。</span></button>
    </div>
  </section>`;
}
let trainingBasicsCards=null;
function returnToTrainingCamp(){
  const cards=trainingPractice?.cards||trainingBasicsCards;
  trainingPractice=null;
  trainingBasicsCards=null;
  leave();
  openTrainingCamp(cards);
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
    <header class="training-header"><h1 id="trainingTitle" class="draft-title" tabindex="-1">新手訓練營 &amp; 角色訓練營</h1><button type="button" onclick="closeTrainingCamp()">回主選單</button></header>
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

function trainingScenario(id,step,roundBase,playerId,cards={hand:6,open:4}){
  const [title,,card,opponentCard,options={}]=trainingDrills(id)[step];
  const player=0;
  const opponent=id==='yoshi'?'san':TEST_DUMMY;
  const seats=[{id:playerId,name:myName||'玩家'},{id:'training-opponent',name:opponent===TEST_DUMMY?'木人樁':CHARS[opponent].n}];
  const picks=[[id],[opponent]];
  const cfg={n:seats.length,...cards,hp:25,time:0,chars:true,events:false,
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
  return {r:options.ultimate?prepareTrainingUltimate(r,player):r,title,card,player,cards,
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
const TRAINING_PLAY_PAIRS={
  umb:[[['H4','S4'],['H7','S2'],['H9','S3'],['S5','H6']]],
  val:[null,[['H4','S8']]],
  san:[[['S8','S5'],['H5','D4'],['S9','H6'],['H7','S4']]],
  mat:[[['H4','S8'],['D6','S5'],['D7','S6'],['D8','S7'],['S9','H6']]],
  drunk:[[['H4','S6'],['H7','S5'],['H9','S4'],['H11','S3'],['H6','S2']],[['H5','S8']]],
  rufo:[[['S8','H4'],['C6','H5'],['D6','S7'],['S5','H7']]],
  sad:[[['D6','S5'],['D7','S6'],['D8','S4'],['S4','H5']]],
  heathcliff:[[['H4','S8'],['H6','C8'],['H7','D9'],['S9','H5']]],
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
  umb:[[0,s=>s.stack===1&&{stack:2}]],
  shi_faust:[[1,s=>s.bow&&s.arrow>0&&s.arrow<4&&{arrow:4}]],
  val:[[2,s=>!s.heat&&s.eye>2&&{eye:2}],[2,s=>s.heat>1&&{heat:1}]],
  ring:[[1,s=>{
    const lastHit=ringTibia(s)?2:1;
    return ringGaze(s)>lastHit&&{ringGaze:lastHit};
  }]],
  mat:[[0,s=>s.wrap===1&&{wrap:2}]],
  sora:[[1,s=>s.soraEgo&&soraPressureCount(s)>0&&soraPressureCount(s)<SORA_PRESSURE_CAP-1&&{soraPressure:SORA_PRESSURE_CAP-1}]],
  ren:[[1,s=>renBlue(s)<REN_BLUE_CAP&&{renBlue:REN_BLUE_CAP}],[2,s=>renBlue(s)<REN_BLUE_CAP&&{renBlue:REN_BLUE_CAP}]],
  sinclair:[
    [0,s=>s.endlessHunger>0&&s.endlessHunger<19&&{endlessHunger:19}],
    [0,s=>s.noble&&s.endlessHunger<39&&{endlessHunger:39}]
  ],
  jia_qiu:[[0,s=>s.expectation===2&&{expectation:1}]],
  verg:[[0,(s,r)=>!s.vergEgo&&s.shield>1&&s.shield<damageAmount(r.cfg.hp*.6)&&{shield:1}]],
  card_ish:[[0,s=>s.light>0&&s.light<4&&{light:4}]]
};

function trainingPreparedState(r){
  if(!trainingRoom(r)||trainingPractice.intro||trainingPractice.ultimate||r.phase!=='play')return r;
  const {id,step,player}=trainingPractice,used=r.trainingShortcuts||[];
  const shortcuts=TRAINING_SHORTCUTS[id]||[];
  for(const [index,[lesson,prepare]] of shortcuts.entries()){
    if(lesson!==step||used.includes(index))continue;
    const changes=prepare(r.st[player],r);
    if(!changes)continue;
    const st=r.st.map((s,i)=>i===player?{...s,...changes}:s);
    const team=r.team.map((members,i)=>i===player?members.map((member,k)=>k===r.act[i]?{...member,st:{...st[i]}}:member):members);
    return {...r,st,team,trainingDeal:null,trainingShortcuts:[...used,index]};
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
  const sequence=trainingDrills(id)[step][4]?.exchanges||TRAINING_PLAY_PAIRS[id]?.[step];
  if(sequence&&elapsed<sequence.length)return sequence[elapsed];
  if(goal==='drunkAwake')return ['H4','S3'];
  if(goal==='rufoSkillUses'&&r.st[player].rufoReady)return ['S5','H7'];
  if(goal==='bladeScar'&&renBlue(r.st[player])<10&&!r.st.some(st=>st.renMarks?.some(mark=>mark.by===player)))return ['H4','H5'];
  return [card,opponentCard];
}

function stageTrainingRound(r){
  if(!trainingRoom(r)||r.status!=='playing'||r.phase!=='play'||trainingPracticeFinished(r))return r;
  if(trainingPractice.ultimateUse&&trainingUltimateResult(r))return r;
  const key=`${trainingPractice.step}:${r.round}`;
  if(r.trainingDeal?.key===key)return r;
  const pair=trainingRoundPair(r);
  if(!pair)return r;
  const player=trainingPractice.player,opponent=r.pair.find(i=>i!==player);
  const next={...r,hands:{...r.hands},up:{...r.up},deck:[...r.deck],trainingDeal:{key,pair}};
  const deals=[[player,opponent,...pair],[opponent,player,pair[1],pair[0]]];
  if(trainingPractice.id==='val'&&trainingPractice.step===1)deals.push([player,opponent,'D13',pair[0]]);
  for(const [i,other,wanted,otherWanted] of deals){
    if(!next.hands[i]?.length||next.hands[i].includes(wanted))continue;
    const choices=next.hands[i].filter(c=>c!==otherWanted&&!(trainingPractice.id==='val'&&i===player&&c==='D13')&&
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
    const suit=(r.round-trainingPractice.startedRound)%2===0?pair[1][0]:'H';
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

function startTrainingPractice(id,step,cards){
  if(!canTrainCharacter(id)||roomConnecting||code&&!trainingRoom())return;
  const scenario=trainingScenario(id,step,trainingRoundBase,uid,cards);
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
  startTrainingPractice(id,0,trainingCamp.cards);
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
  const {id,step}=trainingPractice;
  const settlingCooldown=id==='yoshi'&&step===1&&
    (r.st[i].yoshiCd||diamondBanned(r,battleOpponent(r,i)));
  const waitingForMirror=id==='yisang'&&r.round-r.roundBase<2;
  const waitingForQuestion=id==='jia_qiu'&&r.round<r.st[i].askReadyRound;
  const waitingForEye=id==='val'&&step===2&&r.st[i].heat>0;
  if(!settlingCooldown&&!waitingForMirror&&!waitingForQuestion&&!waitingForEye)return null;
  const card=trainingSuggestedCard(r);
  return card?{card,visible:r.up[i].includes(card)}:null;
}
function trainingOpponentPreview(r,i){
  if(r.status!=='playing'||r.phase!=='play'||combatActionLocked(r))return null;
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
  ailan:['創傷'],firefu:['渴火','紅艷煞'],fsfu:['彈藥'],fslu:['彈藥'],lucio:['教材','決鬥高潮'],
  sora:['指令牌','加護','業'],ren:['月下青刀'],xichn:['待'],sinclair:['迫切的飢餓','無盡的飢餓'],
  jia_qiu:['期待'],zilu:['破裂'],rufo:['任務','狼面'],sad:['淚鋒'],heathcliff:['棺','花色盾'],verg:['護盾','毅力'],
  card_ish:['組札','光'],yisang:['鏡世界'],bamboo:['捨吾皮肉'],moses:['紅煙','紫煙','白煙'],
  tkt:['五段血條'],iso:['雙源','應變']
};
const TRAINING_SOLO_SUMMARIES={
  yoshi:'良秀用天殺逐步縮減對手的牌槽。',
  albina:'攻擊命中可收集活體材料，斷補可取得更多。材料足夠後就能解除鐵處女。',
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
    .replace(/[-+＋−]?\s*\d+(?=\s*(?:層|點|血|張))/g,'#')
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
    return null;
  }
  const profile=battleCharacterProfiles.get(id);
  const statuses=TRAINING_OPENING_STATUS[id]||[];
  const names=[...statuses,...[...(profile?.skills||[]),...(profile?.terms||[])].map(([name])=>name)];
  const triggered=line=>
    /發動|觸發|耗盡|耗掉|消耗|獲得|累積|解除|解放|進入|倒下|退酒|覺醒|閃避|格擋|禁止|施加|封鎖|歸零|使用|轉為|無效|失去|減少|抵擋|恢復|清除|標記|生效|燒毀|受到攻擊|選擇額外事件/.test(line)&&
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
  return trainingFeedbackPosition({key,beats})<beats.length?{key,beats}:null;
}
function trainingFeedback(r=room){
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
  if(event.defaultPrevented||!trainingRoom()||
    event.target.closest?.('button,a,input,label,select,textarea,summary,[onclick],[role="button"],[role="dialog"],[contenteditable]')||
    window.getSelection()?.isCollapsed===false)return;
  advanceTrainingFeedback();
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
    <div class="row"><button type="button" class="pri" onclick="returnToTrainingCamp()">返回訓練場</button></div>
  </section>`;
  if(trainingPractice.intro){
    return `<section class="training-practice training-opening" aria-labelledby="trainingPracticeTitle">
      <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · 主要玩法</h2>
      ${trainingCoachUI(`<p class="training-opening-topic" role="status">${formatBattleSkillNumbers(trainingSoloSummary(id))}</p>`)}
      <div class="row"><button type="button" class="pri" onclick="startTrainingDemonstration()">開始演練</button></div>
    </section>`;
  }
  const effect=!combatActionLocked()&&trainingFeedback();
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
    ${trainingCoachUI(message||'<p data-training-action role="status"></p>',!message)}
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
  if(combatActionLocked()||battleObservationActive())return null;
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
  }else if(room?.cfg.tutorial&&room.phase==='reveal')return find(['.tutorial-reveal .pri:not([disabled])','.tutorial-reveal-hand']);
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
