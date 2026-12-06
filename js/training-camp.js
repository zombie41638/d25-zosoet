/* 第一課建立對局，後續課程沿用實戰狀態，只更換練習目標。 */
const TRAINING_DRILLS={
  yoshi:[
    ['天殺命中','勾選天殺並出牌，觀察雙方的牌槽。','S8','H4'],
    ['天殺被擋下','天殺冷卻時先正常出牌。冷卻結束後再發動，看看方塊如何擋下天殺。','S8','D6',{rounds:2}]
  ],
  umb:[['累積神罰','用紅心迎接木人樁的攻擊並回復生命。受擊累積到3層神罰時會進入神怒。','H4','S4',{cards:['H7','H9'],enemyCards:['S2','S3'],goal:'rage'}]],
  val:[
    ['預知眼與拼點','選擇黑牌，觀察預知眼如何影響拼點。','S6','S12'],
    ['用剩餘方塊閃避','保留♦K，打出紅心讓對方先攻擊，觀察預知眼和方塊的消耗。','H4','S8',{cards:['D13']}]
  ],
  rien:[
    ['完成指令','打出標記的指令牌，觀察加護如何累積。改出其他牌時，留意業的變化。','C6','H4',{enemyCards:['S5','S6'],goal:'grace'}],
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
  lkd:[['反擊兩次後還手','用方塊成功反擊兩次，獲得理髮卷後立即發動。','D6','S8',{cards:['D7','D8'],result:'發動【我的理髮卷'}]],
  kira:[['突襲並交給後備中指','先用方塊反擊兩次，再發動「這樣做就可以了吧，老爸」，觀察免費換人。','D6','S8',{cards:['D7','D8'],result:'發動【這樣做就可以了吧，老爸】'}]],
  teaflower:[
    ['讓梅花開花','勾選山茶花，把原始牌面 J 轉成梅花後斷補，觀察黃花標記。','S11','H4',{enemyCards:['C2','C3']}],
    ['春風爛漫','沿用木人樁身上的開花。先試春風爛漫封鎖梅花，再用命中累積開花試引爆。','C11','H4',{cards:['C6','C7','C8'],enemyCards:['H2','H3','C2','C3','C5'],rounds:4}]
  ],
  drunk:[
    ['從酌酒到覺醒','每次出牌前按酌酒，回合末累積1層小酌。留意2層時暗牌的變化，達5層時會覺醒並看見暗牌。','H4','S6',{cards:['H7','H9','H11','D5'],enemyCards:['S5','S4','S3','S2'],goal:'drunkAwake'}],
    ['受傷退酒','出紅心，讓木人樁用原始牌面至少7點的黑桃打中你。觀察退酒後暗牌如何蓋起。','H5','S8',{goal:'drunkSober'}]
  ],
  nut:[['在後備代受','保持高堅果在後備，讓前排出紅心並承受攻擊，觀察高堅果代受。','H4','S8']],
  wood:[['在後備點燃火炬','點擊火炬再選牌，比較使用前後的出牌點數。','S8','H4']],
  sunflower:[['累積陽光並取出暫時牌','讓前排出牌，累積開場和後續回合取得的陽光。陽光足夠後選花色取出暫時牌並打出。','S8','H4',{rounds:2,result:'打出向日葵的暫時手牌'}]],
  rean:[['累積 CP 並發動戰技','先用牌造成傷害或承受攻擊累積 CP，等 CP 足夠再試用戰技或神氣合一。','S8','H4',{rounds:4}]],
  estelle:[['累積 CP 並發動戰技','靠交鋒傷害累積 CP，再選擇可用的戰技。試著觀察立即技和下回合才生效的戰技。','S8','H4',{rounds:5}]],
  leo:[['累積 CP 並召喚分身','用攻擊累積 CP，等資源足夠再召喚分身，觀察分身如何上場。也可以試用大地之牆。','S8','H4',{rounds:4}]],
  leoc:[['用分身累積 CP','以5點生命的分身開始。靠攻擊累積 CP，等資源足夠再選擇戰技。','S8','H4',{rounds:4}]],
  shi_faust:[['拉弓、蓄矢與放矢','勾選拉弓並出牌。後續用紅心避開減點，累積矢後再勾選放矢。','H4','D5',{cards:['H7','H9'],rounds:3}]],
  lei:[['打完虎標彈並換彈','開場會配給虎標彈。用出牌介面選擇耗彈量，普通彈用盡後再試猛虎標彈。','S8','H4',{rounds:4}]],
  dihui:[['順行與逆行','先打紅牌累積順行，再打黑牌累積逆行。用介面選擇下一回合的路線。','H4','D5',{rounds:3}]],
  ailan:[['從創傷到追擊','用黑桃命中從零累積創傷。繼續造成傷害，觀察深度創傷與追擊何時觸發。','S8','H4',{rounds:3}]],
  firefu:[['第二次上場燒牌','連打兩回合，觀察第二次自己上場時的牌槽、最大生命和強壯。','S8','H4',{rounds:2}]],
  fsfu:[['使用高速粉碎彈','開場彈藥由角色規則決定。彈藥滿時勾選高速粉碎彈並出牌，觀察耗彈，再用攻擊補彈。','S8','H4',{rounds:2,goal:'fsfuShellUsed'}]],
  fslu:[['裝填、耗彈與隊友追擊','先用影之彼端裝填，再選黑牌並調整耗彈量。後備希斯克立夫會依條件追擊。','S8','H4']],
  lucio:[['達標黑牌與決鬥高潮','打出至少5點的黑牌拼點，觀察新施加的決鬥高潮與教材。','S8','C7'],['黑牌不足5點','試著打出低於5點的黑牌，觀察這次是否啟動拼點。','S4','C7']],
  sora:[
    ['從指令到 E.G.O.','從第一張指令牌累積加護，觀察解放各階段。升到解放二階後會自動解除抑制。','C6','H4',{enemyCards:['S5','S6'],goal:'soraEgo'}],
    ['抹殺姿態和壓迫感','沿用解放後的狀態。用攻擊累積壓迫感，或等生命曾降至上限40%後開啟抹殺姿態。','S8','H4',{rounds:2}]
  ],
  ren:[
    ['不受傷也不造成傷害','用紅心與對手互補，觀察月下青刀增加的層數。','H4','H5',{cards:['H7','H9','H11'],enemyCards:['H3','H6']}],
    ['方塊擋下劍痕','累積月下青刀到10層，放置下1回合的劍痕，觀察木人樁用方塊格擋。','S8','D6',{rounds:2,goal:'bladeScar'}],
    ['劍痕命中','繼續累積月下青刀，再放置下1回合的劍痕。這次木人樁優先用紅心，觀察傷害與永久易損。','S8','H4',{rounds:2,goal:'bladeScar'}]
  ],
  xichn:[['後備累積待後登場','先讓前排出牌，觀察後備賈惜春每回合累積待。累滿5層後再換上她，觀察登場效果。','S8','H4',{benched:true,rounds:6,goal:'xichnDeployed'}]],
  sinclair:[['用血換點與累積飢餓','讓場上角色出牌，觀察血量和無盡的飢餓從開場累積。達40層後勾選 La Castration。','S8','H4',{goal:'laCastrationUsed'}]],
  jia_qiu:[['問與不再期待','先問木人樁手牌。每次答錯都會降低期待，觀察期待歸零後的變化。','S8','H4',{wrongAnswer:true,goal:'notExpecting',allies:['yoshi']}]],
  zilu:[['先施加破裂再觸發','先用攻擊施加破裂，再用牌面較小的牌命中，觀察破裂如何消耗。','S5','H4',{rounds:2}]],
  rufo:[['完成三種花色任務','試黑桃命中、梅花斷補、方塊反擊或紅心回血，完成任意三種。戴上狼面後勾選爆裂呈現再出牌。','S8','H4',{cards:['C6','D6','H5'],enemyCards:['H6','S7'],goal:'rufoSkillUses'}]],
  sad:[['累積淚鋒再出擊','用方塊應對黑牌，從零累積淚鋒。達3層並消耗後，用下一張黑牌觀察加成。','D6','S5',{cards:['D7','D8','S7'],rounds:4}]],
  heathcliff:[['累積棺與觀察花色盾','用紅心迎接不同花色的攻擊，觀察棺如何增加，以及花色盾如何擋傷。','H4','S8',{cards:['H6','H7'],enemyCards:['C8','C9','S9'],rounds:3}]],
  verg:[['護盾破裂與 E.G.O.','從原本的開場護盾開始。讓木人樁攻擊，等護盾破裂，再觀察 E.G.O.。','H4','S8',{cards:['H6','H7'],enemyCards:['S9','S10'],goal:'vergEgo'}]],
  card_ish:[['組札與光斬','確認目前的組札花色，持續打出符合組札的牌累積光。達5層後勾選光斬。','C6','H4',{cards:['C7','C8','C9','C10'],result:'的【光斬】第'}]],
  yisang:[['第三回合的鏡世界','從前兩回合正常出牌，第三回合選擇想測試的場地，再完成該回合。','S8','H4',{rounds:3}]],
  bamboo:[['方塊反擊後的斷汝筋骨','勾選捨吾皮肉，出♠Q，觀察對手反擊後金笠存活時的效果。','S12','D6']],
  moses:[['累積不同花色的煙','觀察回合開始和出牌如何累積各色煙。累積到相應門檻後，再選可用的吐息。','S8','H4',{rounds:4}]],
  tkt:[['一次傷害打不穿多段血條','用紅心讓木人樁打出 K，注意實際扣除的生命與剩餘段數。','H4','S13']],
  iso:[['從初始經濟到應變','先用開局經濟選裝備，靠交鋒取得下一回合的收入。存到900時買應變，再選黑牌出牌。','S8','S6',{enemyCards:['S4','S5','S7'],rounds:3}]]
};

let trainingCamp=null,trainingPractice=null,trainingRoundBase=1;
const TRAINING_ALLIES={albina:['ring'],ring:['albina','rufo'],mat:['kira'],lkd:['mat'],kira:['mat'],ren:['dihui'],sora:['rien'],sinclair:['yoshi'],fslu:['fsfu'],fsfu:['fslu'],lucio:['val']};
const trainingRoom=(r=room)=>!!(r?.cfg.training&&trainingPractice?.id===r.cfg.training&&code===trainingPractice.roomCode);
const canTrainCharacter=id=>id!=='warden'&&id!==TEST_DUMMY&&Object.hasOwn(CHARS,id);
function trainingDrills(id){
  const drills=TRAINING_DRILLS[id]||[['角色實戰','試用角色的出牌效果與技能。','S8','H4']];
  return CHARS[id].d25Skills?.length?[...drills,['25絕技','黑桃命中、梅花斷補和方塊反擊會累積牌面點數，紅心則累積實際回血量。靠出牌剛好集到25點，再選擇絕技。','C8','H4',{ultimate:true}]]:drills;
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
  trainingCamp=null;
  startTutorial();
}
function returnToTrainingCamp(){
  const cards=trainingPractice?.cards;
  trainingPractice=null;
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
  for(const group of document.querySelectorAll('.training-faction'))group.hidden=!group.querySelector('[data-training-character]:not([hidden])');
  document.getElementById('trainingNoMatches').hidden=visible>0;
}
function trainingCampUI(){
  const groups=new Map(),term=trainingCamp.query.trim().toLocaleLowerCase();
  let visible=0;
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
    <button class="training-basics" type="button" onclick="startTrainingBasics()"><strong>遊戲基本規則</strong><span>練習四種花色與 25 點</span></button>
    <div class="training-catalog-heading"><h2>選擇練習角色</h2><label for="trainingSearch">搜尋角色</label><input type="search" id="trainingSearch" value="${esc(trainingCamp.query)}" oninput="filterTrainingCharacters(this.value)"></div>
    <p id="trainingNoMatches" role="status" ${visible?'hidden':''}>找不到符合的角色。</p>
    ${Array.from(groups,([faction,group])=>`<section class="training-faction" ${group.visible?'':'hidden'}><h3>${esc(faction)}</h3><div class="draft-grid">${group.cards.join('')}</div></section>`).join('')}
  </section>`;
}

function trainingScenario(id,step,roundBase,playerId,cards={hand:6,open:4}){
  const [title,hint,card,opponentCard,options={}]=trainingDrills(id)[step];
  const player=0;
  const seats=[{id:playerId,name:myName||'玩家'},{id:'training-opponent',name:'木人樁'}];
  const allies=options.allies||TRAINING_ALLIES[id]||[];
  const playerTeam=isPvz(id)||options.benched?['yoshi',id,...allies]:[id,...allies];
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
  const deck=newDeck(planned.flat());
  const opening=planned.flatMap(hand=>[...hand,...deck.splice(0,cfg.hand-hand.length)]);
  const r=startBattle({cfg,seats,round:roundBase,roundBase,draft:{picks}},[...opening,...deck]);
  r.hostId=playerId;
  r.d25Claimed=true;
  r.hp[1]=100;
  r.team[1][0].hp=100;
  return {r:options.ultimate?prepareTrainingScoring(r,player):r,title,hint,card,player,cards,
    rounds:options.rounds||1,startedRound:r.round,goal:options.goal,result:options.result,
    ultimate:!!options.ultimate,opponentCard,wrongAnswer:!!options.wrongAnswer};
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
  if(ultimate)return r.d25[player].used;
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
  if(r.status==='over')return true;
  return !isoPending(r)&&r.phase==='play'&&r.round-trainingPractice.startedRound>=trainingPractice.rounds&&trainingGoalReached(r);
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
  const [title,hint,card,opponentCard,options={}]=drills[next];
  if(next!==step)Object.assign(trainingPractice,{step:next,title,hint,card,opponentCard,startedRound:room.round,
    rounds:options.rounds||1,goal:options.goal,result:options.result,ultimate:!!options.ultimate,wrongAnswer:!!options.wrongAnswer});
  let nextRoom=room;
  if(room.status==='over'){
    // 打倒木人樁後可換上新木樁。玩家與友方、手牌、資源全都接續使用。
    const target=room.seats.findIndex((_,i)=>i!==player),hp=[...room.hp],st=[...room.st],team=room.team.map(members=>[...members]);
    hp[target]=100;st[target]=newSt();
    team[target][room.act[target]]={...team[target][room.act[target]],hp:100,st:st[target],dead:false};
    nextRoom={...room,hp,st,team,status:'playing',phase:'play',pair:[player,target],winner:null,pend:[]};
  }
  if(next!==step&&trainingPractice.ultimate)nextRoom=prepareTrainingScoring(nextRoom,player);
  if(nextRoom===room)render();else save(nextRoom);
  document.getElementById('trainingPracticeTitle')?.focus();
}
function prepareTrainingScoring(r,player){
  const d25=r.d25.map((d,i)=>i===player?{...d,val:0,bust:false,ready:false,used:false}:d);
  return {...r,d25,d25Claimed:false,d25Banner:null};
}
function trainingScoringInProgress(r){
  return trainingRoom(r)&&trainingPractice.ultimate&&!r.d25[trainingPractice.player].ready&&!r.d25[trainingPractice.player].used;
}
function trainingCanScore(r,i){
  return !trainingRoom(r)||trainingPractice.ultimate&&i===trainingPractice.player;
}
function retryTrainingScoring(){
  if(!trainingRoom()||!trainingPractice.ultimate||!room.d25[trainingPractice.player].bust||combatActionLocked())return;
  save(prepareTrainingScoring(room,trainingPractice.player));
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
  },1200);
}
function reopenTrainingUltimate(){
  if(!trainingRoom()||!trainingPractice.ultimate||!room.d25[trainingPractice.player].ready||room.d25[trainingPractice.player].used)return;
  d25BannerDismissed=false;
  render();
}
function retryTrainingPractice(){
  if(trainingRoom()&&!combatActionLocked())startTrainingPractice(trainingPractice.id,0,trainingPractice.cards);
}
function trainingCommand(r){
  const {id,player,step,ultimate}=trainingPractice;
  return !ultimate&&(id==='rien'||id==='sora'&&step===0)?r.st[player].cmd:null;
}
function trainingBotMove(r,i){
  if(!trainingRoom(r)||trainingPractice.player===i||!r.hands[i])return null;
  if(kiraCardLocked(r,i)||!envSilent(r)&&r.st[i].stun>0)return null;
  const valid=r.hands[i].filter(card=>!cardPlayBlocked(r,i,card)&&!(card[0]==='D'&&diamondBanned(r,i)));
  if(!valid.length)return null;
  let preferred=trainingPractice.opponentCard;
  const command=trainingCommand(r);
  if(command)preferred=command[0]==='D'?'S5':'H4';
  if(trainingPractice.id==='yoshi'&&trainingPractice.step===1&&r.st[trainingPractice.player].yoshiCd)preferred='H4';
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
    return scoring.sort((a,b)=>+b.slice(1)-+a.slice(1))[0]||harmless||null;
  }
  const preparingBlade=trainingPractice.goal==='bladeScar'&&renBlue(r.st[player])<10&&
    !r.st.some(st=>st.renMarks?.some(mark=>mark.by===player));
  if(id==='card_ish'){
    const matching=available.find(c=>c[0]===r.st[player].ishSet);
    if(matching)return matching;
  }
  const preferred=trainingCommand(r)||trainingRuferoCard(r)||(preparingBlade?'H4':card);
  if(id==='mat'&&matTarget(r,player,r.hp)>=0&&r.st[player].wrap<3){
    return available.find(c=>c[0]==='D')||null;
  }
  return available.find(c=>c===preferred)||available.find(c=>c[0]===(preferred||card)[0])||(id==='drunk'?available[0]:null)||null;
}
function trainingPracticeUI(){
  const {id,title,hint,step,player,ultimate}=trainingPractice,done=trainingPracticeFinished();
  if(trainingPractice.intro){
    const summary=formatBattleSkillNumbers(characterPickSummary(id));
    return `<section class="training-practice" aria-labelledby="trainingPracticeTitle">
      <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · 主要玩法</h2>
      ${trainingCoachUI(`<p>${summary}</p>`)}
      <div class="row"><button type="button" class="pri" onclick="startTrainingDemonstration()">開始演示</button></div>
    </section>`;
  }
  const target=room.pair?.find(i=>i!==player),practiceCard=trainingSuggestedCard();
  const score=room.d25[player],showUltimate=ultimate&&score.ready&&!score.used;
  const opponent=target===undefined?null:trainingBotMove(room,target);
  const last=step+1>=trainingDrills(id).length;
  const newDummy=done&&trainingNeedsNewDummy();
  const scoringTip=ultimate&&!score.ready&&!score.used&&!score.bust&&!practiceCard?
    drunkActive(room,player)&&drunkStacks(room.st[player])>=2&&!drunkAwake(room.st[player])?
      '<p>可先繼續酌酒，覺醒後再看牌面安排點數。</p>':
      '<p>手上暫時沒有建議的牌。可先打出不計分的牌，等補牌後再累積。</p>':'';
  const message=done?`<p role="status">${room.hp[player]<=0?'這場對局已結束。可以重新開始訓練。':newDummy?'木人樁倒下了。稍後會換上新的木人樁，繼續本課。':last?'訓練完成。':'已完成本課，稍後自動接續下一課。'}</p>`:
    `<p>${ultimate&&score.used?'絕技已發動。完成一輪出牌即可結束訓練。':ultimate&&score.bust?'已超過25點。可以重新練習計分。':formatBattleSkillNumbers(hint)}</p>${opponent&&!showUltimate?`<p class="training-matchup">木人樁預定出 ${cs(opponent.card)}${practiceCard?` · 建議出 ${cs(practiceCard)}`:''}</p>`:''}${scoringTip}`;
  return `<section class="training-practice" aria-labelledby="trainingPracticeTitle">
    <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · ${esc(title)} <span>${step+1} / ${trainingDrills(id).length}</span></h2>
    ${trainingCoachUI(message)}
    <div class="row">${ultimate&&score.bust?'<button type="button" class="pri" onclick="retryTrainingScoring()">重新練習計分</button>':''}
      ${showUltimate&&!done?'<button type="button" class="pri" onclick="reopenTrainingUltimate()">選擇25絕技</button>':''}
      <button type="button" onclick="retryTrainingPractice()">重新開始訓練</button>
      ${done&&last&&!newDummy&&room.hp[player]>0?'<button type="button" class="pri" onclick="returnToTrainingCamp()">完成訓練</button>':''}</div>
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
  wood:['.hand-extra-actions button[onclick="activateTorch()"]'],
  sunflower:['.hand-extra-actions button[onclick="activateSun()"]'],
  rean:['.skill-controls button[onclick="playS()"]'],
  estelle:['.skill-controls button[onclick="playS()"]'],
  leo:['.skill-controls button[onclick="playS()"]'],
  leoc:['.skill-controls button[onclick="playS()"]'],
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
    if(trainingPractice.intro)return find(['[onclick="startTrainingDemonstration()"]']);
    if(trainingPracticeFinished())return find(['.training-practice [onclick="returnToTrainingCamp()"]']);
    if(isoPending())return find(['.battle-stage-panel button:not(.popup-eye):not([disabled])']);
    if(valorantShopPending())return find(['.valorant-item button[onclick*="skill_adapt"]:not([disabled])','.valorant-shop-footer button:not([disabled])']);
    if(mirrorPending())return find(['.mirror-option:not([disabled])']);
    if(room.phase==='reveal')return find(['.combat-actions .hand .c:not(.sel):not([disabled])']);
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].ready&&!room.d25[trainingPractice.player].used)return find(['.pd-btn:not([disabled])','[onclick="reopenTrainingUltimate()"]']);
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].bust)return find(['[onclick="retryTrainingScoring()"]']);
    const {id,step,startedRound,goal}=trainingPractice;
    const round=room.round-startedRound;
    if(id==='sunflower'&&!trainingPractice.ultimate&&!sel&&!sunCardSel){
      const temporary=find(['.hand-workspace .hand .c.sun:not([disabled])']);
      if(temporary)return temporary;
    }
    const needsSkill=id==='drunk'?goal==='drunkAwake':
      id==='rien'||id==='ring'||id==='albina'||id==='ren'||id==='sora'?step>0&&(!goal||!room.st[trainingPractice.player][goal]):
      !['san','mat','card_ish','sinclair'].includes(id)||round>0;
    if(!trainingPractice.ultimate&&needsSkill&&(!sel||id==='bamboo')){
      const action=find(TRAINING_SKILL_TARGETS[id]||[]);
      if(action)return action;
    }
    if(id==='xichn'&&room.team[trainingPractice.player].some(member=>member.c==='xichn'&&member.st.xichnWait>=5)&&room.chars[trainingPractice.player]!=='xichn'){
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
  if(trainingRoom()&&trainingPractice.ultimate){
    return find(['[onclick="playDrunkDrink()"]']);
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
