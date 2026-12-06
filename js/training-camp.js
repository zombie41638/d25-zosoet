/* 角色教學沿用同一場實戰，依當前機制安排下一次交鋒。 */
const TRAINING_DRILLS={
  yoshi:[
    ['天殺命中','勾選天殺並出牌，觀察雙方的牌槽。','S8','H4'],
    ['天殺被擋下','天殺冷卻時先正常出牌。冷卻結束後再發動，看看方塊如何擋下天殺。','S8','D6',{rounds:2}]
  ],
  umb:[['累積神罰','用紅心迎接木人樁的攻擊並回復生命。受擊累積到3層神罰時會進入神怒。','H4','S4',{cards:['H7','H9'],enemyCards:['S2','S3'],goal:'rage'}]],
  val:[
    ['預知眼與拼點','選擇黑牌，觀察平手時預知眼如何贏下拼點並累積巴勒莫劍術。','S6','S12',{cards:['C13','S13','C12']}],
    ['用剩餘方塊閃避','保留♦K，打出紅心讓對方先攻擊，觀察預知眼和方塊的消耗。','H4','S8',{cards:['D13']}],
    ['預知眼過熱與恢復','用紅心迎接木人樁的兩次黑桃，觀察預知眼耗盡。過熱時繼續按提示出牌，觀察預知眼恢復。','H6','S11',{exchanges:[['H6','S11'],['H7','S10'],['H8','D2'],['H9','H10'],['H11','H12']],rounds:5}]
  ],
  rien:[
    ['指令加護與業','打出標記的指令牌。觀察方塊反擊讓指令失敗時的加護，再用成功命中推進解放。略過指令則會累積業。','S6','D4',{exchanges:[['S6','D4'],['C6','H4'],['C7','H5'],['S8','H6']],rounds:4}],
    ['Furioso-Replica','繼續打指令牌，加護達9層後發動 Furioso-Replica，觀察它如何取代出牌。','S8','D6',{goal:'repUsed'}]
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
  shi_faust:[['拉弓、蓄矢與放矢','勾選拉弓並出牌。後續用紅心避開減點，累積矢後再勾選放矢。','H4','D5',{cards:['H7','H9'],rounds:3}]],
  lei:[['打完虎標彈並換彈','開場會配給虎標彈。用出牌介面選擇耗彈量，普通彈用盡後再試猛虎標彈。','S8','H4',{rounds:4}]],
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
  bamboo:[['方塊反擊後的斷汝筋骨','勾選捨吾皮肉，出♠Q，觀察對手反擊後金笠存活時的效果。','S12','D6']],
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
const canTrainCharacter=id=>id!=='warden'&&id!==TEST_DUMMY&&['bus','valorant'].includes(CHARS[id]?.f);
function trainingDrills(id){
  const drills=TRAINING_DRILLS[id]||[['角色實戰','試用角色的出牌效果與技能。','S8','H4']];
  return [...drills,['25絕技','訓練已備好 25 點。選擇並發動這名角色的絕技，觀察效果後結束訓練。','C8','H4',{ultimate:true}]];
}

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
function startTrainingBasics(){
  if(!trainingCamp||roomConnecting||code)return;
  trainingCamp=null;
  startTutorial();
}
function returnToTrainingCamp(){
  trainingPractice=null;
  leave();
  openTrainingCamp();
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
  for(const group of document.querySelectorAll('.training-faction'))group.hidden=!group.querySelector('[data-training-character]:not([hidden])');
  document.getElementById('trainingNoMatches').hidden=visible>0;
}
function trainingCampUI(){
  const groups=new Map(),term=trainingCamp.query.trim().toLocaleLowerCase();
  const basicsName='遊戲基本規則 木人樁',basicsVisible=basicsName.includes(term);
  let visible=Number(basicsVisible);
  for(const [id,character] of Object.entries(CHARS)){
    if(!canTrainCharacter(id))continue;
    const faction=FAC[character.f]||character.f,summary=characterPickSummary(id),name=[character.n,character.t,faction].join(' ');
    const matches=name.toLocaleLowerCase().includes(term),art=imgK(id);
    if(matches)visible++;
    const button=`<button type="button" class="draft-option" data-training-character="${esc(name)}" ${matches?'':'hidden'} onclick="selectTrainingCharacter('${esc(id)}')">
      <div class="draft-art"><img src="${esc(charCardSrc(art,'left'))}" data-k="${esc(art)}" data-p="left" data-s="0" onerror="imgFb(this)" alt="" loading="lazy" decoding="async"></div>
      <div class="draft-card-info">${characterTitleUI(character)}<span class="draft-card-name">${esc(character.n)}</span><span class="draft-desc">${formatBattleSkillNumbers(summary)}</span></div>
    </button>`;
    if(!groups.has(faction))groups.set(faction,{cards:[],visible:false});
    const group=groups.get(faction);
    group.cards.push(button);
    group.visible||=matches;
  }
  return `<section class="box draft-box training-camp" aria-labelledby="trainingTitle">
    <header class="training-header"><h1 id="trainingTitle" class="draft-title" tabindex="-1">訓練營</h1><button type="button" onclick="closeTrainingCamp()">回主選單</button></header>
    <div class="training-catalog-heading"><h2>選擇練習角色</h2><label for="trainingSearch">搜尋角色</label><input type="search" id="trainingSearch" value="${esc(trainingCamp.query)}" oninput="filterTrainingCharacters(this.value)"></div>
    <section class="training-faction" ${basicsVisible?'':'hidden'}><div class="draft-grid">
      <button type="button" class="draft-option" data-training-character="${basicsName}" onclick="startTrainingBasics()">
        <div class="draft-art"><img src="${esc(charCardSrc(TEST_DUMMY,'left'))}" data-k="${TEST_DUMMY}" data-p="left" data-s="0" onerror="imgFb(this)" alt="木人樁"></div>
        <div class="draft-card-info"><span class="draft-card-name">遊戲基本規則</span><span class="draft-desc">練習四種花色與 25 點</span></div>
      </button>
    </div></section>
    <p id="trainingNoMatches" role="status" ${visible?'hidden':''}>找不到符合的角色。</p>
    ${Array.from(groups,([faction,group])=>`<section class="training-faction" ${group.visible?'':'hidden'}><h3>${esc(faction)}</h3><div class="draft-grid">${group.cards.join('')}</div></section>`).join('')}
  </section>`;
}

function trainingFixedDeck(excluded){
  const omit=new Set(excluded);
  return Array.from({length:13},(_,i)=>[...'SCHD'].map(s=>s+(i+1))).flat().filter(card=>!omit.has(card));
}

function trainingLesson(id,step,startedRound){
  const [title,hint,card,opponentCard,options={}]=trainingDrills(id)[step];
  const mine=[card,...(options.cards||[])],enemy=[opponentCard,...(options.enemyCards||[])];
  const exchanges=options.exchanges||Array.from({length:Math.max(mine.length,enemy.length)},(_,i)=>[mine[i%mine.length],enemy[i%enemy.length]]);
  return {step,title,hint,card,opponentCard,exchanges,startedRound,rounds:options.rounds||1,
    goal:options.goal,result:options.result,ultimate:!!options.ultimate,wrongAnswer:!!options.wrongAnswer};
}

function trainingIsoSkill(){
  const round=room.round-trainingPractice.startedRound;
  if(trainingPractice.step===0)return round===1?'adapt':null;
  if(trainingPractice.step===1)return round===0?'cut':round>=2?'dual':null;
  return null;
}

function trainingExchange(r){
  const {player,id,step,goal,exchanges,startedRound}=trainingPractice;
  if(r.trainingPrepared?.key===step+':'+r.round)return r.trainingPrepared.cards;
  const offset=Math.max(0,r.round-startedRound);
  const repeating=commandUser(id)&&step===0&&offset>=exchanges.length;
  let [card,opponent]=exchanges[repeating?exchanges.length-1:offset%exchanges.length];
  if(id==='yoshi'&&step===1&&r.st[player].yoshiCd)opponent='H4';
  if(goal==='bladeScar'&&opponent[0]==='D'&&!r.st.some(st=>st.renMarks?.some(mark=>!mark.c4&&mark.placed<r.round&&mark.remaining===1)))opponent='H4';
  if(id==='mat'&&offset>0&&r.st[player].wrap<3){
    card=['D6','D7','D8','D9'][(offset-1)%4];
    opponent='S8';
  }
  if(id==='rufo'&&!r.st[player].rufoReady){
    for(const [suit,pair] of [['S',['S8','H4']],['C',['C6','H6']],['D',['D6','S7']],['H',['H5','D4']]]){
      if(r.st[player].rufoTasks?.[suit])continue;
      [card,opponent]=pair;
      break;
    }
  }
  if(id==='sora'&&r.st[player].soraStance>0){
    // The stance prohibits the command card, so use a different card for this example.
    card='C6';
  }
  if(id==='card_ish'&&r.st[player].ishSet)card=r.st[player].ishSet+(6+offset%5);
  if(goal==='bladeScar'&&renBlue(r.st[player])<10&&!r.st.some(st=>st.renMarks?.some(mark=>mark.by===player)))card='H4';
  if(card===opponent)opponent=card[0]==='H'?'D1':'H1';
  return [card,opponent];
}

function prepareTrainingRound(r){
  if(!trainingRoom(r)||r.status!=='playing'||r.phase!=='play'||trainingPractice.ultimate)return r;
  const {id,player,step}=trainingPractice,key=step+':'+r.round;
  if(r.trainingPrepared?.key===key)return r;
  const opponent=r.pair.find(i=>i!==player);
  if(opponent===undefined)return r;
  const cards=trainingExchange(r);
  const seats=[player,opponent];
  // Put the next example into each hand without changing its size or duplicating any card.
  seats.forEach((seat,index)=>{
    const hand=r.hands[seat],card=cards[index],other=seats[1-index];
    if(hand.includes(card))return;
    const slot=hand.findLastIndex(value=>value!==cards[1-index]);
    if(slot<0)return;
    const spare=hand[slot],otherSlot=r.hands[other].indexOf(card),deckSlot=r.deck.indexOf(card);
    hand[slot]=card;
    r.up[seat]=r.up[seat].map(value=>value===spare?card:value);
    if(otherSlot>=0){
      r.hands[other][otherSlot]=spare;
      r.up[other]=r.up[other].map(value=>value===card?spare:value);
    }else if(deckSlot>=0)r.deck[deckSlot]=spare;
    else r.deck.push(spare);
  });
  if(commandUser(r.chars[player])&&r.st[player].cmd){
    const command=r.st[player].soraStance>0?r.hands[player].find(card=>card!==cards[0]):cards[0];
    r.st[player].cmd=command;
    if(r.oc[player]>0&&!r.up[player].includes(command))r.up[player]=[command,...r.up[player].slice(1)];
    r.team[player][r.act[player]].st.cmd=command;
  }
  if(id==='heathcliff'&&r.st[player].shieldSuit){
    // Alternate a matching and a differing suit to show both outcomes.
    r.st[player].shieldSuit=(r.round-trainingPractice.startedRound)%2===0?cards[1][0]:'H';
    r.team[player][r.act[player]].st.shieldSuit=r.st[player].shieldSuit;
    r.sLog=(r.sLog||[]).map(line=>line.includes('獲得隨機花色盾：')?line.replace(/獲得隨機花色盾：.*/u,'獲得花色盾：'+SU[r.st[player].shieldSuit]):line);
  }
  r.trainingPrepared={key,cards};
  return r;
}

function trainingScenario(id,roundBase,playerId){
  const drills=trainingDrills(id);
  const [, ,card,opponentCard,options={}]=drills[0];
  const player=0;
  const seats=[{id:playerId,name:myName||'玩家'},{id:'training-opponent',name:'木人樁'}];
  const allies=options.allies||TRAINING_ALLIES[id]||[];
  const playerTeam=options.benched?['yoshi',id,...allies]:[id,...allies];
  const picks=[playerTeam,[TEST_DUMMY]];
  const cfg={n:seats.length,hp:35,hand:6,open:4,time:0,chars:true,events:false,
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
  const later=drills.slice(1).filter(([, , , , next])=>!next?.ultimate);
  addCards(player,[card,...(options.cards||[]),...later.flatMap(([, , nextCard, , next])=>[nextCard,...(next?.cards||[])])]);
  addCards(1,[opponentCard,...(options.enemyCards||[]),...later.flatMap(([, , , nextCard, next])=>[nextCard,...(next?.enemyCards||[])])]);
  const deck=trainingFixedDeck(planned.flat());
  const opening=planned.flatMap(hand=>[...hand,...deck.splice(0,cfg.hand-hand.length)]);
  const r=startBattle({cfg,seats,round:roundBase,roundBase,draft:{picks}},[...opening,...deck]);
  r.hostId=playerId;
  r.d25Claimed=true;
  r.hp[1]=100;
  r.team[1][0].hp=100;
  return {r,player,...trainingLesson(id,0,r.round)};
}

function startTrainingPractice(id){
  if(!canTrainCharacter(id)||roomConnecting||code&&!trainingRoom())return;
  const scenario=trainingScenario(id,trainingRoundBase,uid);
  trainingRoundBase+=32;
  const {r,...lesson}=scenario;
  trainingPractice={id,...lesson,roomCode:`TRAINING-${r.roundBase}`};
  trainingCamp=null;
  setGuestSeat(null);cleanup();netClose();isHost=true;test=false;skOn=false;artPick='';leiPick=0;spiderPick=0;fsluPick=0;
  enter(trainingPractice.roomCode);save(r);
  document.getElementById('trainingPracticeTitle')?.focus();
}
function selectTrainingCharacter(id){
  if(!trainingCamp)return;
  startTrainingPractice(id);
}
function trainingDummyAt(r,i){
  return r.cfg.training&&trainingRoom(r)&&i!==trainingPractice.player&&r.chars[i]===TEST_DUMMY;
}
function trainingGoalReached(r){
  const {player,goal,result,ultimate}=trainingPractice;
  const st=r.st[player],log=r.last?.log||[];
  if(ultimate)return r.d25[player].used&&!isoPending(r);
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
  if(isoPending(r))return false;
  if(trainingPractice.ultimate)return trainingGoalReached(r)||r.status==='over';
  if(r.status==='over')return true;
  return (r.phase==='play'||valorantShopPending(r))&&r.round-trainingPractice.startedRound>=trainingPractice.rounds&&trainingGoalReached(r);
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
  if(next!==step){
    const logs=[...(room.last?.log||[]),...(room.sLog||[])];
    const recap=logs.filter(line=>TRAINING_STATUS_NAMES[id]?.test(line)||trainingPractice.result&&line.includes(trainingPractice.result)).slice(-3);
    Object.assign(trainingPractice,trainingLesson(id,next,room.round),{recap});
  }
  let nextRoom=structuredClone(room);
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
      const log=[...(nextRoom.sLog||[])];
      Object.assign(nextRoom,settleCharacters(nextRoom,{...nextRoom,forcedSwaps:{[player]:member},instant:true,log}));
      nextRoom.sLog=log;
    }
    if(valorantShopPending(nextRoom)){
      nextRoom.valorantShop.confirmed=[...nextRoom.valorantShop.seats];
      nextRoom.phase='play';
      nextRoom=beginRound(nextRoom);
    }
    prepareTrainingUltimate(nextRoom,player);
  }
  save(nextRoom);
  document.getElementById('trainingPracticeTitle')?.focus();
}
function prepareTrainingUltimate(r,player){
  Object.assign(r.d25[player],{val:25,bust:false,ready:false,used:false});
  r.d25Claimed=false;
  r.d25Banner=null;
  claimEnvironmentD25(r,[player]);
}
function trainingCanScore(r){
  return !trainingRoom(r);
}
let trainingAdvanceTimer=null;
function syncTrainingAdvance(){
  const canAdvance=trainingRoom()&&trainingPracticeFinished()&&!combatActionLocked()&&room.hp[trainingPractice.player]>0&&
    (trainingNeedsNewDummy()||trainingPractice.step+1<trainingDrills(trainingPractice.id).length);
  if(!canAdvance){clearTimeout(trainingAdvanceTimer);trainingAdvanceTimer=null;return;}
  if(trainingAdvanceTimer!==null)return;
  const practice=trainingPractice,step=practice.step;
  trainingAdvanceTimer=setTimeout(()=>{
    trainingAdvanceTimer=null;
    if(trainingPractice===practice&&practice.step===step)nextTrainingPractice();
  },0);
}
function reopenTrainingUltimate(){
  if(!trainingRoom()||!trainingPractice.ultimate||!room.d25[trainingPractice.player].ready||room.d25[trainingPractice.player].used)return;
  d25BannerDismissed=false;
  render();
}
function retryTrainingPractice(){
  if(trainingRoom()&&!combatActionLocked())startTrainingPractice(trainingPractice.id);
}
function trainingBotMove(r,i){
  if(!trainingRoom(r)||trainingPractice.player===i||!r.hands[i])return null;
  if(kiraCardLocked(r,i)||!envSilent(r)&&r.st[i].stun>0)return null;
  const valid=r.hands[i].filter(card=>!cardPlayBlocked(r,i,card)&&!(card[0]==='D'&&diamondBanned(r,i)));
  if(!valid.length)return null;
  const [,preferred]=trainingExchange(r);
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
  if(!trainingRoom(r)||trainingPracticeFinished(r)||trainingPractice.ultimate)return null;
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
  const {id,player}=trainingPractice,available=(r.hands[player]||[]).filter(c=>
    !cardPlayBlocked(r,player,c)&&!(c[0]==='D'&&diamondBanned(r,player))&&drunkCanSee(r,player,player,r.up[player].includes(c)));
  if(trainingPractice.ultimate)return null;
  const [preferred]=trainingExchange(r);
  return available.find(c=>c===preferred)||available.find(c=>c[0]===preferred[0])||
    (id==='drunk'||r.st[player].soraStance>0?available[0]:null)||null;
}
const TRAINING_STATUS_NAMES={
  yoshi:/天殺|呼吸/u,umb:/神罰|神怒/u,val:/預知眼|過熱|守護|強壯/u,rien:/指令|加護|業|解放|Furioso/u,
  sora:/指令|加護|業|解放|抑制|抹殺|壓迫/u,ring:/活體材料|眺望|閉館/u,albina:/活體材料|鐵處女|沉浸/u,
  san:/血宴|硬血/u,mat:/包裝紙|復仇|炎傷/u,spider:/赤曈|懺悔/u,lkd:/理髮/u,kira:/突襲|熱情/u,
  teaflower:/開花|黃花|紅花|山茶花/u,drunk:/小酌|酌酒|覺醒/u,shi_faust:/拉弓|矢/u,lei:/虎標彈/u,
  dihui:/順行|逆行/u,ailan:/創傷|追擊/u,firefu:/炎傷|強壯/u,fsfu:/彈藥|粉碎彈/u,fslu:/彈藥|影之彼端/u,
  lucio:/決鬥高潮|教材/u,ren:/月下青刀|劍痕/u,xichn:/待|目標階段/u,sinclair:/飢餓/u,jia_qiu:/期待|問/u,
  zilu:/破裂/u,rufo:/狼面|任務|爆裂/u,sad:/淚鋒/u,heathcliff:/花色盾|棺|毅力/u,verg:/護盾|E\.G\.O/u,
  card_ish:/組札|光/u,yisang:/鏡世界/u,bamboo:/捨吾皮肉|斷汝筋骨/u,moses:/煙|吐息/u,tkt:/血條|生命/u,iso:/雙源|應變|經濟|槍/u
};
function trainingHighlightedStatus(name){
  return trainingRoom()&&TRAINING_STATUS_NAMES[trainingPractice.id]?.test(name);
}
function toggleTrainingRules(open){
  if(trainingPractice)trainingPractice.rulesOpen=open;
}
function trainingPracticeUI(){
  const {id,title,hint,step,player,ultimate,recap,rulesOpen}=trainingPractice;
  const done=trainingPracticeFinished()&&!combatActionLocked(),last=step+1>=trainingDrills(id).length;
  const newDummy=done&&trainingNeedsNewDummy(),win=done&&last&&trainingGoalReached(room);
  const target=room.pair?.find(i=>i!==player),practiceCard=trainingSuggestedCard();
  const score=room.d25[player],showUltimate=ultimate&&score.ready&&!score.used;
  const opponent=target===undefined||ultimate?null:trainingBotMove(room,target);
  const character=CHARS[id];
  const result=win?(room.instantFx?.log||room.sLog||[]):[];
  const message=win?`<p role="status">25 絕技已發動，訓練完成。</p>${result.length?`<p>${battleEffectText(result.at(-1))}</p>`:''}`:
    done&&room.hp[player]<=0?'<p role="status">這場對局已結束。可以重新開始訓練。</p>':
    `<p>${formatBattleSkillNumbers(hint)}</p>${opponent?`<p class="training-matchup">木人樁預定出 ${cs(opponent.card)}${practiceCard?` · 建議出 ${cs(practiceCard)}`:''}</p>`:''}`;
  return `<section class="training-practice" aria-labelledby="trainingPracticeTitle">
    <h2 id="trainingPracticeTitle" tabindex="-1">${esc(character.n)} · ${esc(title)}</h2>
    ${trainingCoachUI(`${!step&&!room.last?`<p>${formatBattleSkillNumbers(characterPickSummary(id))}</p><p>戰場上有金框的狀態可點開查看觸發條件。</p>`:''}${message}`)}
    ${recap?.length?`<p class="training-recap">${recap.map(line=>battleEffectText(line)).join(' · ')}</p>`:''}
    <details class="training-rules" ${rulesOpen?'open':''} ontoggle="toggleTrainingRules(this.open)">
      <summary>角色機制與絕技</summary>
      <p>${formatBattleSkillNumbers(character.d)}</p>
      ${character.ss?`<p><strong>${esc(character.ss.n)}</strong> · ${formatBattleSkillNumbers(character.ss.desc)}</p>`:''}
      ${(character.d25Skills||[]).map(skill=>`<p><strong>${esc(skill.name)}</strong> · ${formatBattleSkillNumbers(skill.desc)}</p>`).join('')}
    </details>
    <div class="row">
      ${showUltimate&&!done?'<button type="button" class="pri" onclick="reopenTrainingUltimate()">選擇25絕技</button>':''}
      <button type="button" onclick="retryTrainingPractice()">重新開始訓練</button>
      ${win&&!newDummy?'<button type="button" class="pri" onclick="returnToTrainingCamp()">完成訓練</button>':''}</div>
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
  lkd:['.skill-controls button[onclick="playS()"]'],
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
  moses:['button[onclick="useMosesBreath(\'all\')"]'],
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
    if(trainingPracticeFinished())return find(['.training-practice [onclick="returnToTrainingCamp()"]']);
    if(isoPending())return find(['button[onclick*="playIsoCard"][onclick*="D13"]:not([disabled])','.battle-stage-panel button:not(.popup-eye):not([disabled])']);
    if(valorantShopPending())return find([`button[onclick*="skill_${trainingIsoSkill()}"]:not([disabled])`,'.valorant-shop-footer button.pri:not([disabled])']);
    if(mirrorPending())return find(['.mirror-option:not([disabled])']);
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].ready&&!room.d25[trainingPractice.player].used)return find(['.pd-btn button:not([disabled])','button.pd-btn:not([disabled])','[onclick="reopenTrainingUltimate()"]']);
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
  return trainingRoom()?find(['.hand-workspace .temp-sun-card:not([disabled])','.hand-workspace .hand .c:not([disabled])']):null;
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
  const coach=document.querySelector('.training-coach'),target=coach&&preferredTrainingControl();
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
