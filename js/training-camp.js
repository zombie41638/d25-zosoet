/* 第一課建立對局，後續課程沿用實戰狀態，只更換練習目標。 */
const TRAINING_DRILLS={
  yoshi:[
    ['天殺命中','勾選天殺並出牌，觀察雙方的牌槽。','S8','H4',{result:'發動【天殺】'}],
    ['天殺被擋下','天殺冷卻時先正常出牌。冷卻結束後再發動，看看方塊如何擋下天殺。','S8','D6',{rounds:2,result:'方塊免疫傷害，但無法反擊'}]
  ],
  umb:[
    ['累積神罰','用紅心迎接木人樁的攻擊並回復生命。受擊累積到3層神罰時會進入神怒。','H4','S4',{cards:['H7','H9'],enemyCards:['S2','S3'],goal:'rage'}],
    ['神怒出牌','在神怒時打出一張低點數黑牌。比較牌面點數與神怒固定為 K 的出牌點數。','S3','H6']
  ],
  val:[
    ['預知眼與拼點','選擇黑牌，觀察平手時預知眼如何贏下拼點並累積巴勒莫劍術。','S6','S12',{cards:['C13','S13','C12'],result:'獲得巴勒莫劍術'}],
    ['用剩餘方塊閃避','保留♦K，打出紅心讓對方先攻擊，觀察預知眼和方塊的消耗。','H4','S8',{cards:['D13'],result:'預知眼閃避'}],
    ['預知眼過熱與恢復','用紅心迎接木人樁的兩次黑桃，觀察預知眼耗盡。過熱時繼續按提示出牌，觀察預知眼恢復。','H6','S11',{exchanges:[['H6','S11'],['H7','S10'],['H8','D2'],['H9','H10'],['H11','H12']],rounds:5}]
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
    ['收集材料並解除鐵處女','用梅花命中或斷補收集活體材料。達5層時觀察解除鐵處女。','C6','H4',{cards:['C7','C8'],enemyCards:['H5','H6'],goal:'albinaFascia'}],
    ['在後備身上創作沉浸','解除鐵處女後，用創作沉浸指定後備卡利斯托，再用黑桃嘗試斷補。','S8','H4',{goal:'albinaImmersionReady'}]
  ],
  san:[['從吸血到血宴強化','用黑牌與木人樁互攻，受傷後再靠吸血或紅心收集血宴。達5層時勾選血宴強化並出牌。','S8','S5',{cards:['H5','S9','H7'],result:'發動【血宴強化'}]],
  mat:[['從反擊到萊萬汀','先出紅心讓木人樁打中你，建立復仇對象。再用方塊反擊累積3份包裝紙，勾選萊萬汀並出牌。','H4','S8',{cards:['D6','D7','D8','D9'],result:'發動【萊萬汀'}]],
  spider:[['累積赤曈與懺悔','先打黑牌命中或用紅牌取得資源。累積後再出牌，觀察加點和護盾。','S8','H4',{cards:['H6','D7','C9'],rounds:3}]],
  lkd:[['從復仇到理髮卷','先讓黑桃打中你，觀察復仇與償還。接著用方塊成功反擊兩次，獲得理髮卷後立即發動。','H4','S8',{exchanges:[['H4','S8'],['D6','S7'],['D7','S6']],result:'發動【我的理髮卷'}]],
  kira:[
    ['累積復仇與熱絲','讓黑桃先命中以標記復仇對象。接著用兩次方塊反擊，觀察熱絲和技能資格，再發動「這樣做就可以了吧，老爸」。','H4','S10',{exchanges:[['H4','S10'],['D6','S7'],['D7','S6']],result:'發動【這樣做就可以了吧，老爸】'}],
    ['後備中指接力','對手目前無法出牌。用馬蒂亞斯攻擊，觀察後備的綺羅如何一起承受傷害。','S6','H4']
  ],
  teaflower:[
    ['讓梅花開花','勾選山茶花，把原始牌面 J 轉成梅花後斷補，觀察黃花標記。','S11','H4',{enemyCards:['C2','C3']}],
    ['春風爛漫','沿用木人樁身上的開花。先試春風爛漫封鎖梅花，再用命中累積開花試引爆。','C11','H4',{cards:['C6','C7','C8'],enemyCards:['H2','H3','C2','C3','C5'],rounds:4}]
  ],
  drunk:[
    ['從酌酒到覺醒','每次出牌前按酌酒，回合末累積1層小酌。留意2層時暗牌的變化，達5層時會覺醒並看見暗牌。','H4','S6',{cards:['H7','H9','H11','D5'],enemyCards:['S5','S4','S3','S2'],goal:'drunkAwake'}],
    ['受傷退酒','出紅心，讓木人樁用原始牌面至少7點的黑桃打中你。觀察退酒後暗牌如何蓋起。','H5','S8',{goal:'drunkSober'}]
  ],
  shi_faust:[['拉弓、蓄矢與放矢','勾選拉弓並出牌。後續用紅心避開減點，累積矢後再勾選放矢。','H4','D5',{cards:['H7','H9'],rounds:3,result:'發動【放矢】'}]],
  lei:[['打完虎標彈並換彈','開場會配給虎標彈。用出牌介面選擇耗彈量，普通彈用盡後再一次消耗5枚猛虎標彈。','S8','H4',{result:'發動特殊攻擊【快刀亂麻】'}]],
  dihui:[['順行與逆行','先打紅牌累積順行，再打黑牌累積逆行。用介面選擇下一回合的路線。','H4','D5',{rounds:3}]],
  ailan:[['從創傷到追擊','用黑桃命中從零累積創傷。繼續造成傷害，觀察深度創傷與追擊何時觸發。','S8','H4',{rounds:3}]],
  firefu:[['第二次上場燒牌','連打兩回合，觀察第二次自己上場時的牌槽、最大生命和強壯。','S8','H4',{rounds:2}]],
  fsfu:[['使用高速粉碎彈','開場彈藥由角色規則決定。彈藥滿時勾選高速粉碎彈並出牌，觀察耗彈，再用攻擊補彈。','S8','H4',{rounds:2,goal:'fsfuShellUsed'}]],
  fslu:[['裝填、耗彈與隊友追擊','先用影之彼端裝填，再選黑牌並調整耗彈量。後備希斯克立夫會依條件追擊。','S8','H4']],
  lucio:[['達標黑牌與決鬥高潮','打出至少5點的黑牌拼點，觀察新施加的決鬥高潮與教材。','S8','C7'],['黑牌不足5點','試著打出低於5點的黑牌，觀察這次是否啟動拼點。','S4','C7']],
  sora:[
    ['從指令到 E.G.O.','依高亮打出指令牌，觀察一次失敗與後續命中所給的加護。升到解放二階後會自動解除抑制。','S6','D4',{exchanges:[['S6','D4'],['C6','H4'],['C7','H5']],goal:'soraEgo'}],
    ['壓迫感與代行','用梅花命中累積壓迫感。達到 5 層時，發動「代行：抹殺-本望」，觀察壓迫感清空。','C8','H6',{exchanges:[['C8','H6'],['C9','H7'],['C10','H8'],['C11','H9'],['C12','H10']],result:'代行：抹殺-本望'}],
    ['抹殺姿態','先用紅心承受強力黑桃攻擊，將生命降到四成以下。啟動抹殺姿態後出非指令牌，觀察固定傷害與業。','H1','S13',{exchanges:[['H1','S13'],['H2','S12'],['C6','H5'],['C7','H6']],result:'的【抹殺姿態】：'}]
  ],
  ren:[
    ['不受傷也不造成傷害','用紅心與對手互補，觀察月下青刀增加的層數。','H4','H5',{cards:['H7','H9','H11'],enemyCards:['H3','H6']}],
    ['方塊擋下劍痕','累積月下青刀到10層，放置下1回合的劍痕，觀察木人樁用方塊格擋。','S8','D6',{rounds:2,goal:'bladeScar'}],
    ['劍痕命中','繼續累積月下青刀，再放置下1回合的劍痕。這次木人樁優先用紅心，觀察傷害與永久易損。','S8','H4',{rounds:2,goal:'bladeScar'}]
  ],
  xichn:[['後備累積待後登場','先讓前排出牌，觀察後備賈惜春每回合累積待。累滿5層後再換上她，觀察登場效果。','S8','H4',{benched:true,rounds:6,goal:'xichnDeployed'}]],
  sinclair:[['用血換點與累積飢餓','先用黑桃觀察血量換成點數，再打紅心回復生命以持續累積飢餓。觀察 20 層的高貴品格，達 40 層後勾選 La Castration。','S8','H4',{exchanges:[['S8','H4'],['H10','H5'],['H11','H6'],['H12','H7'],['H13','H8'],['H9','H3'],['H10','H5'],['H11','H6'],['H12','H7'],['H13','H8'],['H9','H3'],['D6','S5']],goal:'laCastrationUsed'}]],
  jia_qiu:[['問與不再期待','先問木人樁手牌。每次答錯都會降低期待，觀察期待歸零後的變化。','S8','H4',{wrongAnswer:true,goal:'notExpecting',allies:['yoshi']}]],
  zilu:[['先施加破裂再觸發','先用攻擊施加破裂，再用牌面較小的牌命中，觀察破裂如何消耗。','S5','H4',{rounds:2}]],
  rufo:[['完成三種花色任務','試黑桃命中、梅花斷補、方塊反擊或紅心回血，完成任意三種。戴上狼面後勾選爆裂呈現再出牌。','S8','H4',{cards:['C6','D6','H5'],enemyCards:['H6','S7'],goal:'rufoSkillUses'}]],
  sad:[['累積淚鋒再出擊','用方塊應對黑牌，從零累積淚鋒。達3層並消耗後，用下一張黑牌觀察加成。','D6','S5',{cards:['D7','D8','S7'],rounds:4}]],
  heathcliff:[['累積棺與觀察花色盾','用紅心迎接不同花色的攻擊，觀察棺如何增加，以及花色盾如何擋傷。','H4','S8',{cards:['H6','H7'],enemyCards:['C8','C9','S9'],rounds:3}]],
  verg:[['護盾破裂與 E.G.O.','從原本的開場護盾開始。讓木人樁攻擊，等護盾破裂，再觀察 E.G.O.。','H4','S8',{cards:['H6','H7'],enemyCards:['S9','S10'],goal:'vergEgo'}]],
  card_ish:[['組札與光斬','確認目前的組札花色，持續打出符合組札的牌累積光。達5層後勾選光斬。','C6','H4',{cards:['C7','C8','C9','C10'],result:'的【光斬】第'}]],
  yisang:[['第三回合的鏡世界','從前兩回合正常出牌，第三回合選擇想測試的場地，再完成該回合。','S8','H4',{rounds:3}]],
  bamboo:[['方塊反擊後的斷汝筋骨','勾選捨吾皮肉，出♠Q，觀察對手反擊後金笠存活時的效果。','S12','D6',{result:'發動【斷汝筋骨】'}]],
  moses:[['累積三色煙並吐息','交替用黑桃、梅花、方塊和紅心，觀察出牌與回合開始提供的煙霧。紅、紫、白各達 6 層後，發動三色混合吐息。','S8','H4',{exchanges:[['S8','H4'],['C7','H5'],['D6','S6'],['H7','H6']],result:'發動【混合吐息-紅＋白＋紫】'}]],
  tkt:[['一次傷害打不穿多段血條','用紅心讓木人樁打出 K，注意實際扣除的生命與剩餘段數。','H4','S13']],
  iso:[
    ['從初始經濟到應變','確認開局裝備後用黑桃互攻。下一回合購買並發動應變，再出黑牌觀察雙方傷害歸零。','S8','S6',{exchanges:[['S8','S6'],['S9','S4']],rounds:2}],
    ['削減與雙源','先購買削減、用黑桃打紅心，觀察增傷。接著存到 2000 購買雙源，再用黑桃互攻觀察護盾抵擋和刷新。','S9','H4',{exchanges:[['S9','H4'],['S8','H5'],['S7','S5']],rounds:3}]
  ]
};

let trainingCamp=null,trainingPractice=null,trainingRoundBase=1;
const TRAINING_ALLIES={albina:['ring'],ring:['albina','rufo'],mat:['kira'],lkd:['mat'],kira:['mat'],ren:['dihui'],sora:['rien'],sinclair:['yoshi'],fslu:['fsfu'],fsfu:['fslu'],lucio:['val']};
const trainingRoom=(r=room)=>!!(r?.cfg.training&&trainingPractice?.id===r.cfg.training&&code===trainingPractice.roomCode);
const canTrainCharacter=id=>Object.hasOwn(CHARS,id)&&!CHARS[id].hidden&&['bus','valorant'].includes(CHARS[id].f);
const TRAINING_FINISH_PAIRS=[['C8','H4'],['C6','H5'],['C11','H6']];
function trainingDrills(id){
  if(!canTrainCharacter(id))return [];
  return [...TRAINING_DRILLS[id],['25絕技','依序用梅花8、梅花6、梅花J斷補，實際累積到25點後發動25絕技。','C8','H4',{ultimate:true}]];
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
function startTrainingBasics(){
  if(!trainingCamp||roomConnecting||code)return;
  trainingBasicsCards=trainingCamp.cards;
  trainingCamp=null;
  startTutorial();
}
let trainingBasicsCards=null;
function returnToTrainingCamp(){
  const cards=trainingPractice?.cards||trainingBasicsCards;
  trainingPractice=null;
  trainingBasicsCards=null;
  leave();
  openTrainingCamp(cards);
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
  const term=trainingCamp.query.trim().toLocaleLowerCase();
  const cards=[];
  const basicName='遊戲基本規則 木人樁 四種花色';
  const dummy=charArtSrc(TEST_DUMMY,'left');
  cards.push(`<button type="button" class="draft-option" data-training-character="${basicName}" ${basicName.includes(term)?'':'hidden'} onclick="startTrainingBasics()">
    <div class="draft-art"><img src="${esc(dummy)}" alt="" decoding="async"></div>
    <div class="draft-card-info"><span class="draft-card-name">遊戲基本規則</span><span class="draft-desc">用木人樁練習四種花色與 25 點。</span></div>
  </button>`);
  let visible=Number(basicName.includes(term));
  for(const [id,character] of Object.entries(CHARS)){
    if(!canTrainCharacter(id))continue;
    const faction=FAC[character.f]||character.f,summary=characterPickSummary(id),name=[character.n,character.t,faction].join(' ');
    const matches=name.toLocaleLowerCase().includes(term),art=imgK(id);
    if(matches)visible++;
    cards.push(`<button type="button" class="draft-option" data-training-character="${esc(name)}" ${matches?'':'hidden'} onclick="selectTrainingCharacter('${esc(id)}')">
      <div class="draft-art"><img src="${esc(charCardSrc(art,'left'))}" data-k="${esc(art)}" data-p="left" data-s="0" onerror="imgFb(this)" alt="" loading="lazy" decoding="async"></div>
      <div class="draft-card-info">${characterTitleUI(character)}<span class="draft-card-name">${esc(character.n)}</span><span class="draft-desc">${formatBattleSkillNumbers(summary)}</span></div>
    </button>`);
  }
  return `<section class="box draft-box training-camp" aria-labelledby="trainingTitle">
    <header class="training-header"><h1 id="trainingTitle" class="draft-title" tabindex="-1">訓練營</h1><button type="button" onclick="closeTrainingCamp()">回主選單</button></header>
    <div class="training-catalog-heading"><h2>選擇練習</h2><label for="trainingSearch">搜尋教學</label><input type="search" id="trainingSearch" value="${esc(trainingCamp.query)}" oninput="filterTrainingCharacters(this.value)"></div>
    <p id="trainingNoMatches" role="status" ${visible?'hidden':''}>找不到符合的教學。</p>
    <div class="draft-grid">${cards.join('')}</div>
  </section>`;
}

function trainingScenario(id,step,roundBase,playerId,cards={hand:6,open:4}){
  const [title,,card,opponentCard,options={}]=trainingDrills(id)[step];
  const player=0;
  const seats=[{id:playerId,name:myName||'玩家'},{id:'training-opponent',name:'木人樁'}];
  const allies=options.allies||TRAINING_ALLIES[id]||[];
  const playerTeam=options.benched?['yoshi',id,...allies]:[id,...allies];
  const picks=[playerTeam,[TEST_DUMMY]];
  const cfg={n:seats.length,hp:35,...cards,time:0,chars:true,events:false,
    training:id,hostId:playerId,v3:true};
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
  r.hp[1]=100;
  r.team[1][0].hp=100;
  return {r:options.ultimate?prepareTrainingScoring(r,player):r,title,card,player,cards,
    rounds:options.rounds||1,startedRound:r.round,goal:options.goal,result:options.result,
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
  yoshi:[null,[['C13','H6'],['S8','D6']]],
  umb:[[['H4','S4'],['H7','S2'],['H9','S3'],['S5','H6']]],
  val:[null,[['H4','S8']]],
  san:[[['S8','S5'],['H5','D4'],['S9','H6'],['H7','S4']]],
  mat:[[['H4','S8'],['D6','S5'],['D7','S6'],['D8','S7'],['S9','H6']]],
  drunk:[[['H4','S6'],['H7','S5'],['H9','S4'],['H11','S3'],['H6','S2']],[['H5','S8']]],
  rufo:[[['S8','H4'],['C6','H5'],['D6','S7'],['S5','H7']]],
  sad:[[['D6','S5'],['D7','S6'],['D8','S4'],['S4','H5']]],
  heathcliff:[[['H4','S8'],['H6','C8'],['H7','D9'],['S9','H5']]],
};
function trainingIsoSkill(){
  const round=room.round-trainingPractice.startedRound;
  if(trainingPractice.step===0)return round===1?'adapt':null;
  if(trainingPractice.step===1)return round===0?'cut':round>=2?'dual':null;
  return null;
}

function trainingRoundPair(r){
  const {id,step,player,startedRound,goal,ultimate,card,opponentCard}=trainingPractice;
  const elapsed=r.round-startedRound;
  if(ultimate){
    const score=r.d25[player];
    if(score.used)return trainingPractice.ultimateUse?['S8','H7']:null;
    if(score.ready||score.bust)return null;
    const staged=TRAINING_FINISH_PAIRS[[0,8,14].indexOf(score.val)];
    return staged||['C'+Math.min(13,25-score.val),'H4'];
  }
  const sequence=trainingDrills(id)[step][4]?.exchanges||TRAINING_PLAY_PAIRS[id]?.[step];
  if(sequence&&elapsed<sequence.length)return sequence[elapsed];
  if(goal==='drunkAwake')return ['H4','S3'];
  if(goal==='rufoSkillUses'&&r.st[player].rufoReady)return ['S5','H7'];
  if(goal==='bladeScar'&&renBlue(r.st[player])<10&&!r.st.some(st=>st.renMarks?.some(mark=>mark.by===player)))return ['H4','H5'];
  const remaining=25-r.d25[player].val;
  if(remaining>0&&remaining<+card.slice(1)&&opponentCard[0]==='H'&&'SC'.includes(card[0])&&!['lucio','teaflower','val','bamboo'].includes(id)){
    return [card[0]+remaining,opponentCard];
  }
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
  for(const [i,other,wanted,otherWanted] of [[player,opponent,...pair],[opponent,player,pair[1],pair[0]]]){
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
  const next=stageTrainingRound(r);
  return trainingRoom(next)&&trainingD25Visible(next)?prepareTrainingBanner(next):next;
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
function trainingDummyAt(r,i){
  return r.cfg.training&&trainingRoom(r)&&i!==trainingPractice.player&&r.chars[i]===TEST_DUMMY;
}
function trainingGoalReached(r){
  const {player,goal,result,ultimate}=trainingPractice;
  const st=r.st[player],log=r.last?.log||[];
  if(ultimate)return !!trainingPractice.completed;
  if(result)return [...log,...(r.sLog||[])].some(line=>line.includes(result));
  if(goal==='bladeScar')return log.some(line=>/劍痕.*移除標記/u.test(line));
  if(goal==='drunkAwake')return drunkAwake(st);
  if(goal==='drunkSober')return !drunkAwake(st)&&st.drunkWakeRound===r.last?.round;
  if(goal==='albinaFascia')return albinaFascia(st);
  if(goal==='xichnDeployed')return r.chars[player]==='xichn';
  return !goal||!!st[goal];
}
function trainingPracticeFinished(r=room){
  if(!trainingRoom(r))return false;
  if(trainingPractice.ultimate&&trainingPractice.ultimateUse)return !!trainingPractice.completed;
  if(r.status==='over')return true;
  return !isoPending(r)&&(r.phase==='play'||valorantShopPending(r))&&r.round-trainingPractice.startedRound>=trainingPractice.rounds&&trainingGoalReached(r);
}
function trainingNeedsNewDummy(r=room){
  return r.status==='over'&&r.hp[trainingPractice.player]>0&&!trainingGoalReached(r);
}
function nextTrainingPractice(){
  if(!trainingPracticeFinished()||combatActionLocked())return;
  const {id,step,player}=trainingPractice,drills=trainingDrills(id);
  const next=trainingNeedsNewDummy()?step:step+1;
  if(next>=drills.length)return;
  if(room.hp[player]<=0)return;
  const [title,,card,opponentCard,options={}]=drills[next];
  if(next!==step)Object.assign(trainingPractice,{step:next,title,card,opponentCard,startedRound:room.round,
    rounds:options.rounds||1,goal:options.goal,result:options.result,ultimate:!!options.ultimate,wrongAnswer:!!options.wrongAnswer});
  let nextRoom=room;
  if(room.status==='over'){
    // 打倒木人樁後可換上新木樁。玩家與友方、手牌、資源全都接續使用。
    const target=room.seats.findIndex((_,i)=>i!==player),hp=[...room.hp],st=[...room.st],team=room.team.map(members=>[...members]);
    hp[target]=100;st[target]=newSt();
    team[target][room.act[target]]={...team[target][room.act[target]],hp:100,st:st[target],dead:false};
    nextRoom={...room,hp,st,team,status:'playing',phase:'play',pair:[player,target],winner:null,pend:[]};
  }
  if(next!==step&&trainingPractice.ultimate){
    const member=nextRoom.team[player].findIndex(m=>m.c===id&&!m.dead&&m.hp>0);
    if(member>=0&&member!==nextRoom.act[player]){
      nextRoom=JSON.parse(JSON.stringify(nextRoom));
      const log=[...(nextRoom.sLog||[])];
      Object.assign(nextRoom,settleCharacters(nextRoom,{...nextRoom,forcedSwaps:{[player]:member},instant:true,log}));
      nextRoom.sLog=log;
    }
    nextRoom=prepareTrainingBanner(nextRoom);
  }
  save(nextRoom);
  document.getElementById('trainingPracticeTitle')?.focus();
}
function prepareTrainingScoring(r,player){
  const d25=r.d25.map((d,i)=>i===player?{...d,val:0,bust:false,ready:false,used:false}:d);
  return {...r,d25,d25Claimed:false,d25Banner:null,trainingDeal:null};
}
function prepareTrainingBanner(r){
  const i=trainingPractice.player;
  if(!r.d25[i].ready||r.d25[i].used||r.chars[i]!==trainingPractice.id)return r;
  if(r.d25Banner?.round===r.round)return r;
  return {...r,d25Banner:{id:`training-${r.roundBase}-${r.round}-${trainingPractice.ultimateIndex||0}`,
    round:r.round,seat:i,name:r.seats[i].name}};
}
function trainingScoringInProgress(r){
  return trainingRoom(r)&&trainingPractice.ultimate&&!r.d25[trainingPractice.player].ready&&!r.d25[trainingPractice.player].used;
}
function trainingD25Visible(r){
  return !trainingRoom(r)||trainingPractice.ultimate&&!trainingPractice.ultimateUse&&r.chars[trainingPractice.player]===trainingPractice.id;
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
  trainingPractice.ultimateUse={skill,round:r.round,instant:(r.instantFx?.id||0)};
}
function trainingUltimateResult(r=room){
  const use=trainingPractice.ultimateUse;
  if(!use||!r.d25[trainingPractice.player].used||isoPending(r))return false;
  // Some ultimates modify a later card or a passive. Play one turn to show that effect.
  const actual=r.instantFx?.id>use.instant&&
    ((r.instantFx.damage?.length||r.instantFx.healing?.length)||r.instantFx.log?.some(line=>/倒下|斬殺|暗牌槽|移除.*牌槽/.test(line)));
  return !!actual||r.round>use.round||r.status==='over';
}
function finishTrainingUltimate(){
  if(!trainingRoom()||!trainingUltimateResult()||combatActionLocked())return;
  const practice=trainingPractice;
  const index=(practice.ultimateIndex||0)+1;
  if(index===CHARS[practice.id].d25Skills.length){
    practice.completed=true;
    render();
    return;
  }
  const checkpoint=JSON.parse(JSON.stringify(practice.ultimateCheckpoint));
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
function retryTrainingScoring(){
  if(!trainingRoom()||!trainingPractice.ultimate||!room.d25[trainingPractice.player].bust||combatActionLocked())return;
  save(prepareTrainingScoring(room,trainingPractice.player));
}
let trainingAdvanceTimer=null;
function syncTrainingAdvance(){
  if(syncTrainingFeedback()){
    clearTimeout(trainingAdvanceTimer);trainingAdvanceTimer=null;
    return;
  }
  if(trainingRoom()&&trainingPractice.ultimateUse){
    const practice=trainingPractice;
    if(practice.completed||combatActionLocked()||!trainingUltimateResult()){
      clearTimeout(trainingAdvanceTimer);trainingAdvanceTimer=null;
    }else if(trainingAdvanceTimer===null){
      trainingAdvanceTimer=setTimeout(()=>{
        trainingAdvanceTimer=null;
        if(trainingPractice===practice)finishTrainingUltimate();
      },2600);
    }
    return;
  }
  const canAdvance=trainingRoom()&&trainingPracticeFinished()&&!combatActionLocked()&&room.hp[trainingPractice.player]>0&&
    (trainingNeedsNewDummy()||trainingPractice.step+1<trainingDrills(trainingPractice.id).length);
  if(!canAdvance){clearTimeout(trainingAdvanceTimer);trainingAdvanceTimer=null;return;}
  if(trainingAdvanceTimer!==null)return;
  const practice=trainingPractice,step=practice.step;
  trainingAdvanceTimer=setTimeout(()=>{
    trainingAdvanceTimer=null;
    if(trainingPractice===practice&&practice.step===step)nextTrainingPractice();
  },1200);
}
function reopenTrainingUltimate(){
  if(!trainingRoom()||!trainingD25Visible(room)||!room.d25[trainingPractice.player].ready||room.d25[trainingPractice.player].used)return;
  d25BannerDismissed=false;
  render();
}
function retryTrainingPractice(){
  if(trainingRoom()&&!combatActionLocked())startTrainingPractice(trainingPractice.id,0,trainingPractice.cards);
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
  if(command&&(command[0]==='D'?!'SC'.includes(preferred[0]):preferred[0]!=='H'))preferred=command[0]==='D'?'S5':'H4';
  if(trainingPractice.id==='yoshi'&&trainingPractice.step===1&&r.st[trainingPractice.player].yoshiCd&&preferred[0]!=='H')preferred='H4';
  if(trainingPractice.goal==='bladeScar'&&preferred[0]==='D'&&!(r.st[i].renMarks||[]).some(mark=>!mark.c4&&mark.placed<r.round&&mark.remaining===1))preferred='H4';
  const {goal}=trainingPractice;
  const drunkCard=goal==='drunkAwake'||goal==='drunkSober'?
    valid.find(c=>c[0]==='S'&&(+c.slice(1)>=7)===(goal==='drunkSober')):null;
  const safeDrunkCard=goal==='drunkAwake'?valid.find(c=>'HD'.includes(c[0])):null;
  const practiceTarget=goal==='rufoSkillUses'&&trainingRuferoCard(r)?.[0]==='D'?valid.find(c=>'SC'.includes(c[0])):null;
  const card=practiceTarget||valid.find(c=>c===preferred)||drunkCard||safeDrunkCard||valid.find(c=>c[0]===preferred[0])||valid[0];
  return {card,visible:r.up[i].includes(card)};
}
function trainingOpponentPreview(r,i){
  if(r.status!=='playing'||r.phase!=='play'||combatActionLocked(r))return null;
  if(r.cfg.tutorial)return i===1?tutorialLesson()?.opponent:null;
  if(!trainingRoom(r)||trainingPractice.intro||trainingPracticeFinished(r))return null;
  return trainingBotMove(r,i)?.card;
}
function trainingBotAnswer(r,q){
  if(!trainingRoom(r)||q.target===trainingPractice.player)return null;
  const hand=r.hands[q.target];
  const truth=q.kind==='max'?Math.max(0,...hand.map(c=>+c.slice(1))):hand.filter(c=>c[0]===q.suit).length;
  return {answer:trainingPractice.wrongAnswer?(truth===0?1:0):truth};
}
let trainingCoachPortraitMissing=false;
function trainingCoachUI(content){
  const portrait=trainingCoachPortraitMissing?'':'<img src="assets/images/ui/dante.png" alt="" onerror="trainingCoachPortraitMissing=true;this.hidden=true">';
  return `<div class="training-coach"><div class="training-coach-face" aria-hidden="true"><span>◷</span>${portrait}</div><div class="training-coach-message"><strong class="training-coach-name">但丁</strong>${content}</div></div>`;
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
  if(trainingPractice.ultimate&&!r.d25[player].used){
    const remaining=25-r.d25[player].val;
    const target=r.pair?.find(i=>i!==player);
    const opposingSuit=trainingBotMove(r,target)?.card[0];
    const scoringSuits=opposingSuit==='H'?'SC':opposingSuit==='D'?'':'SCD';
    const scoring=available.filter(c=>scoringSuits.includes(c[0])&&+c.slice(1)<=remaining);
    const harmless=opposingSuit==='H'?available.find(c=>c[0]==='D'):null;
    const planned=r.trainingDeal?.pair[0];
    return scoring.find(c=>c===planned)||scoring.sort((a,b)=>+b.slice(1)-+a.slice(1))[0]||harmless||null;
  }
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
  ailan:['創傷'],firefu:['渴火'],fsfu:['彈藥'],fslu:['彈藥'],lucio:['教材','決鬥高潮'],
  sora:['指令牌','加護','業'],ren:['月下青刀'],xichn:['待'],sinclair:['迫切的飢餓','無盡的飢餓'],
  jia_qiu:['期待'],zilu:['破裂'],rufo:['任務','狼面'],sad:['淚鋒'],heathcliff:['棺','花色盾'],verg:['護盾','毅力'],
  card_ish:['組札','光'],yisang:['鏡世界'],bamboo:['捨吾皮肉'],moses:['紅煙','紫煙','白煙'],
  tkt:['五段血條'],iso:['雙源','應變']
};
function trainingOpeningGuide(id){
  const profile=battleCharacterProfiles.get(id);
  const topic=id==='iso'?'商店':TRAINING_OPENING_STATUS[id]?.[0]||profile?.skills[0]?.[0];
  return `<p class="training-opening-topic">${topic?`我們先看「${esc(topic)}」。`:'我們先試一次出牌。'}</p>`;
}
function trainingSituationGuide(id){
  const profile=battleCharacterProfiles.get(id);
  if(!profile)return '';
  return `<details class="training-situations"><summary>技能與其他情況</summary>
    ${battleGuideList('技能',profile.skills,profile)}
    ${battleGuideList('專有名詞',profile.terms,profile,'term')}
  </details>`;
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
function trainingFeedbackSequence(r){
  if(!trainingRoom(r)||trainingPractice.intro||trainingPractice.completed)return null;
  const {id,startedRound,ultimate,ultimateUse,feedbackPositions}=trainingPractice;
  const prefix=`${trainingPractice.step}:${r.trainingReplay||0}`;
  if(ultimateUse){
    const beats=trainingExplanationLines(ultimateUse.skill.desc).map(text=>({kind:'ultimate',text}));
    return {key:`${prefix}:ultimate:${ultimateUse.round}`,beats};
  }
  if(ultimate)return null;
  const log=r.last?.round>=startedRound?r.last.log||[]:[];
  if(id==='yoshi'){
    const key=`${prefix}:turn:${r.last?.round}`;
    if(log.some(line=>line.includes('方塊免疫傷害，但無法反擊')))return {key,beats:[
      {kind:'clash',side:'enemy',text:'木人樁的方塊擋下了天殺。'},
      {kind:'clash',side:'enemy',text:'這張方塊沒有反擊。'},
      {kind:'slots',side:'enemy',text:'木人樁的牌槽保留了。'},
      {kind:'slots',side:'mine',text:'良秀仍然會失去本次使用的牌槽。'}
    ]};
    if(log.some(line=>line.includes('發動【天殺】')))return {key,beats:[
      {kind:'clash',side:'mine',text:'天殺優先結算。'},
      {kind:'clash',side:'enemy',text:'木人樁打出的牌失去效果。'},
      {kind:'slots',text:'雙方本次使用的牌槽被永久消除。'}
    ]};
    return null;
  }
  const profile=battleCharacterProfiles.get(id);
  const statuses=TRAINING_OPENING_STATUS[id]||[];
  const names=[...statuses,...[...(profile?.skills||[]),...(profile?.terms||[])].map(([name])=>name)];
  const triggered=line=>
    /發動|觸發|耗盡|耗掉|消耗|獲得|累積|解除|解放|進入|倒下|退酒|覺醒|閃避|格擋|禁止|施加|封鎖|歸零|使用|轉為|無效|失去|減少|抵擋|恢復|清除|標記|生效/.test(line)&&
    names.some(name=>line.includes(name));
  const playerName=r.seats[trainingPractice.player].name+' ';
  const describe=lines=>[...new Set(lines.filter(triggered))].flatMap(line=>{
    const nameIn=value=>names.find(name=>value.includes(name));
    const spoken=line.startsWith(playerName)?`你${line.slice(playerName.length).trimStart()}`:line;
    return trainingExplanationLines(spoken).map(text=>({kind:'status',text,label:nameIn(text)||nameIn(line)}));
  });
  const instantKey=round=>`${prefix}:instant:${round}`;
  if(log.length){
    // 即時效果也會被收進回合紀錄，已講過的段落可以跳過。
    const key=`${prefix}:turn:${r.last.round}`;
    const beats=describe(log).slice(feedbackPositions?.get(instantKey(r.last.round))||0);
    if(beats[feedbackPositions?.get(key)||0])return {key,beats};
  }
  const key=instantKey(r.round);
  const beats=describe(r.sLog||[]);
  return beats[feedbackPositions?.get(key)||0]?{key,beats}:null;
}
function trainingFeedback(r=room){
  const sequence=trainingFeedbackSequence(r);
  if(!sequence)return null;
  return sequence.beats[trainingPractice.feedbackPositions?.get(sequence.key)||0]||null;
}
let trainingFeedbackTimer=null;
function advanceTrainingFeedback(pending=trainingFeedbackTimer){
  if(!pending||pending!==trainingFeedbackTimer||combatActionLocked())return;
  const {practice,key,timer}=pending;
  if(trainingPractice!==practice||trainingFeedbackSequence(room)?.key!==key)return;
  clearTimeout(timer);
  trainingFeedbackTimer=null;
  const positions=practice.feedbackPositions??=new Map();
  positions.set(key,(positions.get(key)||0)+1);
  render();
  tick();
}
globalThis.document?.addEventListener?.('click',event=>{
  if(event.defaultPrevented||!trainingFeedbackTimer||
    event.target.closest?.('button,a,input,label,select,textarea,summary,[onclick],[role="button"],[role="dialog"],[contenteditable]')||
    window.getSelection()?.isCollapsed===false)return;
  advanceTrainingFeedback();
});
function syncTrainingFeedback(){
  const sequence=trainingFeedbackSequence(room);
  const feedback=trainingFeedback();
  if(!feedback||combatActionLocked()){
    if(trainingFeedbackTimer)clearTimeout(trainingFeedbackTimer.timer);
    trainingFeedbackTimer=null;
    return !!feedback;
  }
  if(trainingFeedbackTimer?.key===sequence.key&&trainingFeedbackTimer.practice===trainingPractice)return true;
  if(trainingFeedbackTimer)clearTimeout(trainingFeedbackTimer.timer);
  const pending={key:sequence.key,practice:trainingPractice};
  pending.timer=setTimeout(()=>advanceTrainingFeedback(pending),Math.max(2200,Math.min(4500,1350+feedback.text.length*65)));
  trainingFeedbackTimer=pending;
  return true;
}
function trainingOutcomeUI(feedback){
  if(!feedback)return '';
  const slots=feedback.kind==='slots'&&room.last?.trainingSlots;
  const comparison=slots?slots.flatMap((count,i)=>{
    const mine=i===trainingPractice.player;
    if(feedback.side&&feedback.side!==(mine?'mine':'enemy'))return [];
    return [`${mine?'你':'木人樁'} ${count} → ${room.hands[i].length}`];
  }).join(' · '):'';
  return `<div class="training-outcome" data-training-outcome="${feedback.kind}"${feedback.side?` data-training-side="${feedback.side}"`:''}${feedback.label?` data-training-effect-label="${esc(feedback.label)}"`:''} role="status">
    <p>${formatBattleSkillNumbers(feedback.text)}${comparison?`<span class="training-slot-comparison">${esc(comparison)}</span>`:''}</p>
  </div>`;
}
function trainingPracticeUI(){
  const {id,title,step,player,ultimate,ultimateUse}=trainingPractice,done=trainingPracticeFinished();
  if(trainingPractice.intro){
    return `<section class="training-practice training-opening" aria-labelledby="trainingPracticeTitle">
      <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · 主要玩法</h2>
      ${trainingCoachUI(trainingOpeningGuide(id))}
      ${trainingSituationGuide(id)}
      <div class="row"><button type="button" class="pri" onclick="startTrainingDemonstration()">開始演示</button></div>
    </section>`;
  }
  const score=room.d25[player],showUltimate=ultimate&&score.ready&&!score.used;
  const effect=!combatActionLocked()&&trainingFeedback();
  const heading=ultimateUse?.skill.name||(id==='yoshi'&&!ultimate?(step===0?'天殺':'再次演練天殺'):title);
  const last=step+1>=trainingDrills(id).length;
  const newDummy=done&&trainingNeedsNewDummy();
  let message;
  if(trainingPractice.completed)message='<p role="status">所有 25 絕技都已演示，訓練完成。</p>';
  else if(effect)message=`${trainingOutcomeUI(effect)}<button class="training-feedback-next" type="button" onclick="advanceTrainingFeedback()">點空白處繼續</button>`;
  else if(combatActionLocked())message='<p role="status">等待結算。</p>';
  else if(done||ultimateUse&&trainingUltimateResult())message=`<p role="status">${room.hp[player]<=0?'這場對局已結束。':newDummy?'稍後換上新的木人樁。':'稍後自動接續。'}</p>`;
  else{
    const instruction=room.phase==='reveal'?'選擇要保留為暗牌的牌。':ultimate&&score.bust?'重新練習計分。':
      showUltimate?'選擇一項 25 絕技。':'選擇一張手牌。';
    message=`<p data-training-action role="status">${instruction}</p>`;
  }
  return `<section class="training-practice" aria-labelledby="trainingPracticeTitle">
    <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · ${esc(heading)}</h2>
    ${trainingCoachUI(message)}
    <div class="row">${ultimate&&score.bust?'<button type="button" class="pri" onclick="retryTrainingScoring()">重新練習計分</button>':''}
      ${showUltimate&&!done&&room.chars[player]===id?'<button type="button" class="pri" onclick="reopenTrainingUltimate()">選擇25絕技</button>':''}
      <button type="button" onclick="retryTrainingPractice()">重新開始訓練</button>
      ${done&&last&&!newDummy&&(room.hp[player]>0||trainingPractice.completed)?'<button type="button" class="pri" onclick="returnToTrainingCamp()">完成訓練</button>':''}</div>
  </section>`;
}

const TRAINING_SKILL_TARGETS={
  yoshi:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  rien:['.skill-controls button[onclick="playRep()"]'],
  ring:['.skill-controls button[onclick="playS()"]'],
  albina:['.skill-controls button[onclick="playAlbinaImmersion()"]'],
  san:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  mat:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  kira:['.skill-controls button[onclick="playS()"]'],
  teaflower:['.skill-controls input[onchange^="skOn"]:not(:checked)'],
  drunk:['.skill-controls button[onclick="playDrunkDrink()"]'],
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
let trainingSpotlightFrame=0,trainingSpotlightTimer=0,trainingSpotlightWatching=false;
let trainingCue=null;
function nextTrainingCue(previous,session,key,now){
  if(previous?.session!==session)return {session,key,readyAt:now,shown:!!key};
  if(previous.key===key)return previous;
  const delay=key&&previous.shown?(800):0;
  return {session,key,readyAt:now+delay,shown:previous.shown||!!key};
}
function preferredTrainingControl(){
  const find=selectors=>{
    for(const selector of selectors){
      const node=document.querySelector(selector);
      if(node&&!node.disabled&&node.getClientRects().length)return node.type==='checkbox'?node.closest('label')||node:node;
    }
    return null;
  };
  if(combatActionLocked()||battleObservationActive())return null;
  if(trainingRoom()){
    if(trainingPractice.intro){
      if(trainingPractice.id==='iso')return find(['.training-opening-controls .valorant-shop .valorant-shop-header','.training-opening-topic']);
      const label=TRAINING_OPENING_STATUS[trainingPractice.id]?.[0];
      const statuses=[...document.querySelectorAll('.fighter.mine [data-training-status],.reserve-status-popover [data-training-status]')];
      const relevant=label&&statuses.find(node=>node.dataset.trainingStatus.includes(label)&&node.getClientRects().length);
      if(relevant)relevant.classList.add('training-feature-focus');
      return relevant||find([
        ...(TRAINING_SKILL_TARGETS[trainingPractice.id]||[]),
        '.training-opening-controls .valorant-shop .valorant-shop-header',
        '.training-opening-topic'
      ]);
    }
    if(trainingFeedback())return null;
    if(trainingPracticeFinished())return find(['.training-practice [onclick="returnToTrainingCamp()"]']);
    if(isoPending())return find(['.battle-stage-panel button:not(.popup-eye):not([disabled])']);
    if(valorantShopPending())return find([`button[onclick*="skill_${trainingIsoSkill()}"]:not([disabled])`,'.valorant-shop-footer button.pri:not([disabled])']);
    if(mirrorPending())return find(['.mirror-option:not([disabled])']);
    if(room.phase==='reveal')return find(['.combat-actions .hand .c:not(.sel):not([disabled])']);
    if(trainingPractice.ultimate&&room.chars[trainingPractice.player]!==trainingPractice.id){
      const player=trainingPractice.player;
      const member=room.team[player].findIndex(m=>m.c===trainingPractice.id&&!m.dead);
      if(member>=0)return find([`.fighter.mine .rchip[data-damage-target="${player}:${member}"]`]);
    }
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].ready&&!room.d25[trainingPractice.player].used)return find(['button.pd-btn:not([disabled])','.pd-btn button:not([disabled])','[onclick="reopenTrainingUltimate()"]']);
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].bust)return find(['[onclick="retryTrainingScoring()"]']);
    const {id,step,startedRound,goal}=trainingPractice;
    const round=room.round-startedRound;
    const prompt=find(['#reserve-status-panel[open] button[onclick*="clickSw"]','#battleConfirmModal button.pri']);
    if(prompt)return prompt;
    if(id==='iso'&&!sel){
      const skill=find([`button[onclick="useIsoSkill('${trainingIsoSkill()}')"]:not([disabled])`]);
      if(skill)return skill;
    }
    const needsSkill=id==='drunk'?goal==='drunkAwake':
      id==='rien'||id==='ring'||id==='albina'||id==='ren'||id==='sora'?step>0&&(!goal||!room.st[trainingPractice.player][goal]):
      !['san','mat','card_ish','sinclair'].includes(id)||round>0;
    if(!trainingPractice.ultimate&&needsSkill&&(!sel||id==='bamboo')){
      const action=find(TRAINING_SKILL_TARGETS[id]||[]);
      if(action)return action;
    }
    if(id==='xichn'&&!pendSw(trainingPractice.player)&&room.team[trainingPractice.player].some(member=>member.c==='xichn'&&member.st.xichnWait>=5)&&room.chars[trainingPractice.player]!=='xichn'){
      const reserve=find(['.fighter.mine .rchip[data-damage-target="0:1"]']);
      if(reserve)return reserve;
    }
  }else if(!tutorialLesson())return null;
  if(sel)return find(['.commit-card:not([disabled])']);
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
  if(trainingRoom()&&trainingPractice.ultimate){
    return find(['[onclick="playDrunkDrink()"]']);
  }
  return trainingRoom()?find(['.hand-workspace .temp-sun-card:not([disabled])','.hand-workspace .hand .c:not([disabled])']):null;
}
function trainingActionText(target){
  if(target.matches('.commit-card'))return '按「出牌」。';
  if(target.dataset.trainingCard)return `選擇 ${cs(target.dataset.trainingCard)}。`;
  if(target.matches('.hand .c'))return room.phase==='reveal'?'選擇一張要保留為暗牌的牌。':'選擇這張暗牌。';
  if(target.matches('.rchip'))return '選擇聚光燈標示的後備角色。';
  if(target.matches('button.pd-btn'))return '選擇聚光燈標示的絕技。';
  if(target.matches('.mirror-option'))return '選擇場地。';
  const name=target.textContent.trim().split(/[（(｜\n]/)[0].trim();
  if(target.matches('label')&&name)return `勾選「${name}」。`;
  return name&&name.length<=18?`按「${name}」。`:'點選聚光燈標示的位置。';
}
function trainingSpotlightGeometry(target,coach,width,height){
  const clip=(rect,pad)=>{
    if(!rect||rect.bottom<=0||rect.right<=0||rect.top>=height||rect.left>=width)return null;
    const x=Math.max(0,rect.left-pad),y=Math.max(0,rect.top-pad);
    return {x,y,w:Math.min(width,rect.right+pad)-x,h:Math.min(height,rect.bottom+pad)-y};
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
function drawTrainingSpotlight(){
  const coach=document.querySelector('.training-coach');
  const effect=coach?.querySelector('[data-training-effect-label]')?.dataset.trainingEffectLabel;
  if(effect)for(const node of document.querySelectorAll('.fighter [data-training-status]')){
    node.classList.toggle('training-observed-status',node.dataset.trainingStatus.includes(effect));
  }
  const target=coach&&preferredTrainingControl();
  const action=coach?.querySelector('[data-training-action]');
  if(target&&action){
    const prompt=trainingActionText(target);
    if(action.textContent!==prompt)action.textContent=prompt;
  }
  let layer=document.getElementById('trainingSpotlight');
  const session=`${code}:${room?.roundBase}`;
  const key=target?`${room.round}:${room.phase}:${trainingPractice?.step??''}:${target.dataset.trainingCard||target.getAttribute('onclick')||target.textContent.trim()}`:null;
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
  const width=document.documentElement.clientWidth,height=document.documentElement.clientHeight;
  const geometry=trainingSpotlightGeometry(target.getBoundingClientRect(),coach.getBoundingClientRect(),width,height);
  if(!geometry){layer?.remove();return;}
  if(!layer){
    layer=document.createElementNS('http://www.w3.org/2000/svg','svg');
    layer.id='trainingSpotlight';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
  }
  const {focus,speaker,line}=geometry;
  const box=({x,y,w,h},attributes)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" ${attributes}/>`;
  const path=line?`<path class="training-spotlight-line" d="M${line.fromX},${line.fromY} C${line.fromX},${(line.fromY+line.toY)/2} ${line.toX},${(line.fromY+line.toY)/2} ${line.toX},${line.toY}"/>`:'';
  layer.setAttribute('viewBox',`0 0 ${width} ${height}`);
  layer.innerHTML=`<defs><mask id="trainingSpotlightMask"><rect width="100%" height="100%" fill="white"/>${box(focus,'fill="black"')}${speaker?box(speaker,'fill="black"'):''}</mask></defs><rect class="training-spotlight-dim" width="100%" height="100%" mask="url(#trainingSpotlightMask)"/>${path}${box(focus,'class="training-spotlight-ring"')}`;
}
function syncTrainingSpotlight(){
  if(!window.requestAnimationFrame)return;
  const active=trainingRoom()||room?.cfg.tutorial;
  if(active&&!trainingSpotlightWatching){
    window.addEventListener('resize',syncTrainingSpotlight);
    window.addEventListener('scroll',syncTrainingSpotlight,true);
    trainingSpotlightWatching=true;
  }else if(!active&&trainingSpotlightWatching){
    window.removeEventListener('resize',syncTrainingSpotlight);
    window.removeEventListener('scroll',syncTrainingSpotlight,true);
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
