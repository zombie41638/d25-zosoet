/* 第一課建立對局，後續課程沿用實戰狀態，只更換練習目標。 */
const TRAINING_DRILLS={
  yoshi:[
    ['天殺命中','勾選天殺並出牌。看看對手與自己的牌槽數。','S8','H4'],
    ['天殺被擋下','木人樁會優先出方塊。天殺若還在冷卻，先正常出牌一回合，再比較哪些牌槽會保留。','S8','D6',{rounds:2}]
  ],
  umb:[['最後一層神罰','已累積2層神罰。用♥4迎接對方的攻擊，再看神怒。','H4','S8',{state:{stack:2}}]],
  val:[
    ['預知眼與拼點','選擇黑牌，觀察加上預知眼後誰贏得拼點。','S6','S12'],
    ['用剩餘方塊閃避','保留♦K，打出♥4讓對方先攻擊，觀察預知眼和方塊的消耗。','H4','S8',{cards:['D13']}]
  ],
  rien:[
    ['完成指令','打出標記的梅花斷補，觀察加護。也可以重練並改打其他牌來觀察業。','C6','H4',{state:{grace:3,cmd:'C6'}}],
    ['Furioso-Replica','繼續打指令牌，等加護達9層後發動 Furioso-Replica，觀察它如何取代出牌。','S8','D6',{goal:'repUsed'}]
  ],
  ring:[
    ['收集活體材料','打出梅花斷補，觀察最大生命與活體材料的變化。','C6','H4',{state:{lm:3,ringGaze:3}}],
    ['眺望歸零','延續上課的眺望。再用梅花命中，等眺望歸零後發動閉館。','C7','H4',{goal:'ringClosingUsed'}]
  ],
  albina:[
    ['解除鐵處女','已收集4層活體材料。用梅花斷補，觀察解除鐵處女後的狀態。','C6','H4',{state:{lm:4}}],
    ['在後備身上創作沉浸','解除鐵處女後，用創作沉浸指定後備卡利斯托，再用黑桃嘗試斷補。','S8','H4',{goal:'albinaImmersionReady'}]
  ],
  san:[['從吸血到血宴強化','先造成傷害吸血，再嘗試勾選血宴強化。比較扣血與實際回血。','S8','H4',{hp:22,state:{feast:5},rounds:2}]],
  mat:[['從反擊到萊萬汀','用方塊反擊取得第三份包裝紙。下一回合再勾選萊萬汀斬殺已有復仇標記的對手。','D6','S8',{state:{wrap:2},opponent:{fingerRevenge:{0:2}},rounds:2}]],
  spider:[['消耗赤曈或懺悔','選黑牌消耗赤曈來加點，或改出紅牌消耗懺悔取得護盾。所有角色與手牌會延續上一課的狀態。','S8','H4',{state:{spiderEye:15,spiderPenitence:15}}]],
  lkd:[['反擊兩次後還手','本課開始前已成功反擊一次。用方塊再反擊，接著打出理髮卷。','D6','S8',{state:{lkdCounters:1},rounds:2}]],
  kira:[['突襲並交給後備中指','已取得一次突襲資格。發動「這樣做就可以了吧，老爸」，觀察免費換人及對手不能出牌的回合。','D6','S8',{state:{kiraDadUses:1},allies:['mat']}]],
  teaflower:[
    ['讓梅花開花','勾選山茶花，把原始牌面 J 轉成梅花後斷補，觀察黃花標記。','S11','H4',{enemyCards:['C2','C3']}],
    ['春風爛漫','延續木人樁身上的開花。可以現在用春風爛漫封鎖梅花，或繼續命中再試引爆。','C11','H4',{cards:['C6','C7','C8'],enemyCards:['H2','H3','C2','C3','C5'],rounds:4}]
  ],
  drunk:[['覺醒與退酒','已有4層小酌，先發動酌酒。木人樁會用原牌面8點的黑桃攻擊，試著讓它打中，再重練用方塊反擊比較。','H4','S8',{state:{drunkSip:4},rounds:2}]],
  nut:[['在後備代受','保持高堅果在後備，讓前排出紅心並承受攻擊。查看三者的生命和護盾差異。','H4','S8']],
  wood:[['在後備點燃火炬','點擊火炬，再選牌。比較使用前後的出牌點數。','S8','H4']],
  sunflower:[['用陽光取出暫時牌','已有足夠陽光，選花色取得7點暫時牌，再打出那張牌。','S8','H4',{reserve:{sun:4}}]],
  rean:[['戰技與神氣合一','已有足夠 CP。先試著施放神氣合一，再選戰技出牌。','S8','H4',{cp:200,rounds:2}]],
  estelle:[['戰技與太極輪','已有足夠 CP。先選可用的戰技出牌，再重練比較太極輪。','S8','H4',{cp:200,rounds:2}]],
  leo:[['創造分身與支援戰技','先選擇分身戰技出牌，再用上場的分身打下一輪。也可以重練選大地之牆。','S8','H4',{cp:200,rounds:2}]],
  leoc:[['用分身施展戰技','以5點生命的分身出戰。選擇一項戰技，再打出手牌。','S8','H4',{cp:100}]],
  shi_faust:[['拉弓、蓄矢與放矢','勾選拉弓並出牌。第二回合可用紅心避開減點，接著試放矢。','H4','D5',{cards:['H7','H9'],rounds:3}]],
  lei:[['普通彈用盡後換彈','剩3枚虎標彈。全部用完，下一回合嘗試一次消耗5枚猛虎標彈。','S8','H4',{state:{hu:3,leiInit:1},rounds:2}]],
  dihui:[['順行與逆行','先打紅牌累積順行，再打黑牌累積逆行。用介面選擇下一回合的路線。','H4','D5',{rounds:3}]],
  ailan:[['創傷與追擊','對手已有1層創傷。嘗試用黑桃造成超過5點實際傷害，下一回合觀察深度創傷與追擊。','S8','H4',{opponent:{trauma:1},rounds:2}]],
  firefu:[['第二次上場燒牌','以首次登場開始，連打兩回合，觀察第二次自己上場時的牌槽、最大生命和強壯。','S8','H4',{rounds:2}]],
  fsfu:[['裝填後使用高速粉碎彈','已有4發彈藥。先攻擊命中取得第5發，再勾選高速粉碎彈出牌。','S8','H4',{state:{fsfuAmmo:4},rounds:2}]],
  fslu:[['裝填、耗彈與隊友追擊','彈藥從0發開始。先使用影之彼端裝填，再選黑牌並調整耗彈量。後備希斯克立夫會依條件追擊。','S8','H4',{state:{fsluAmmo:0},allies:['fsfu']}]],
  lucio:[['達標黑牌與決鬥高潮','用黑牌拼點，觀察標記與教材。或重練換一張牌比較結果。','S8','C7',{opponent:{duelClimax:2}}],['黑牌不足5點','打出♠4，觀察盧西奧這次是否啟動拼點。','S4','C7']],
  sora:[['從加護到 E.G.O.','已有5層加護。用指令牌斷補，觀察升到解放二階時的自動變身。','C6','H4',{state:{grace:5,cmd:'C6'}}],['抹殺姿態和壓迫感','沿用解放後的狀態。用攻擊累積壓迫感，或在生命曾降至上限40%後開啟抹殺姿態。','S8','H4',{rounds:2}]],
  ren:[
    ['不受傷也不造成傷害','用紅心與對手互補，觀察月下青刀增加的層數。','H4','H5',{state:{renBlue:4},cards:['H7','H9','H11'],enemyCards:['H3','H6']}],
    ['方塊擋下劍痕','沿用月下青刀層數，先用紅心等牌把青刀累積到10層。放置下1回合的劍痕，觀察木人樁用方塊格擋。','S8','D6',{rounds:2,goal:'bladeScar'}],
    ['劍痕命中','繼續累積青刀，再放置下1回合的劍痕。這次木人樁優先用紅心，觀察傷害與永久易損。','S8','H4',{rounds:2,goal:'bladeScar'}]
  ],
  xichn:[['後備累積待後登場','惜春正在後備且已有4層待。讓前排先打一次，再點惜春換上場。','S8','H4',{benched:true,reserve:{xichnWait:4},rounds:2}]],
  sinclair:[['用血換點與累積飢餓','先讓場上角色出牌，觀察血量和無盡的飢餓。累積到40層後試用 La Castration。','S8','H4',{state:{endlessHunger:38},rounds:2}]],
  jia_qiu:[['問與不再期待','已剩1層期待。先提問，再看木人樁答錯後如何改變狀態。','S8','H4',{state:{expectation:1},wrongAnswer:true,allies:['yoshi']}]],
  zilu:[['用小牌觸發破裂','對手已有破裂。選原始牌面較小的黑桃命中，看看破裂是否消耗。','S5','S9',{opponent:{rupture:2}}]],
  rufo:[['戴上狼面與四連擊','已完成梅花和方塊任務。再用黑桃命中，下一回合練習爆裂呈現。','S8','H4',{state:{rufoTasks:{S:false,C:true,D:true,H:false}},rounds:2}]],
  sad:[['淚鋒第三層','已有2層淚鋒。用方塊後再出一張黑牌，觀察兩次出牌的點數變化。','D6','S8',{state:{sadTears:2},rounds:2}]],
  heathcliff:[['第四層棺與花色盾','已有3層棺，持有梅花盾。比較對手改出不同花色後的棺層數。','H4','S8',{state:{coffin:3,shieldSuit:'C'}}]],
  verg:[['護盾破裂與 E.G.O.','初始護盾即將破裂。讓木人樁先攻擊，下一回合觀察 E.G.O. 開啟後再打出黑牌。','H4','S8',{state:{shield:1,shieldPersistent:1,vergInitialShield:1,vergSword:1},rounds:2}]],
  card_ish:[['組札與光斬','手上有4層光，組札是梅花。先打梅花，下一回合勾選光斬。','C6','H4',{state:{light:4,ishSet:'C'},rounds:2}]],
  yisang:[['第三回合的鏡世界','從前兩回合正常出牌，第三回合選擇想測試的場地，再完成該回合。','S8','H4',{rounds:3}]],
  bamboo:[['方塊反擊後的斷汝筋骨','勾選捨吾皮肉，打出♠Q，觀察對手用方塊反擊後，金笠存活會觸發什麼。','S12','D6']],
  moses:[['累積不同花色的煙','從已有煙霧開始，先試吐息，接著打黑牌或紅牌比較煙色累積。','S8','H4',{state:{smoke:{red:6,purple:6,white:6}},rounds:2}]],
  tkt:[['一次傷害打不穿多段血條','用紅心讓木人樁打出 K，注意實際扣除的生命與剩餘段數。','H4','S13']],
  iso:[['開店與應變','商店內有足夠經濟。購入並啟用應變，然後跟對手同時出黑牌。也可以重練比較雙源。','S8','S6',{credits:3000}]]
};

let trainingCamp=null,trainingPractice=null,trainingRoundBase=1;
const TRAINING_ALLIES={albina:['ring'],ring:['albina','rufo'],mat:['kira'],lkd:['mat'],kira:['mat'],ren:['dihui'],sora:['rien'],sinclair:['yoshi'],fslu:['fsfu'],fsfu:['fslu'],lucio:['val']};
const trainingRoom=(r=room)=>!!(r?.cfg.training&&trainingPractice?.id===r.cfg.training&&code===trainingPractice.roomCode);
const canTrainCharacter=id=>id!=='warden'&&id!==TEST_DUMMY&&Object.hasOwn(CHARS,id);
function trainingDrills(id){
  const drills=TRAINING_DRILLS[id]||[['角色實戰','試用角色的出牌效果與技能。','S8','H4']];
  return CHARS[id].d25Skills?.length?[...drills,['25絕技','用梅花8、梅花6、梅花J依序斷補，讓二十五之刻剛好達到25點，再選擇絕技。','C8','H4',{ultimate:true}]]:drills;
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

function trainingScenario(id,step,roundBase,playerId){
  const [title,hint,card,opponentCard,options={}]=trainingDrills(id)[step];
  const player=0;
  const seats=[{id:playerId,name:myName||'玩家'},{id:'training-opponent',name:'木人樁'}];
  const allies=options.allies||TRAINING_ALLIES[id]||[];
  const playerTeam=isPvz(id)||options.benched?['yoshi',id,...allies]:[id,...allies];
  const picks=[playerTeam,[TEST_DUMMY]];
  const cfg={n:seats.length,hp:35,hand:6,open:0,time:0,chars:true,events:false,
    training:id,hostId:playerId,v3:true};
  const r=startBattle({cfg,seats,round:roundBase,roundBase,draft:{picks}});
  r.hostId=playerId;
  const rounds=options.rounds||1;
  const used=new Set(),planned=seats.map(()=>[]);
  const addCards=(seat,candidates,count)=>{
    for(const candidate of candidates){
      if(planned[seat].length>=count)break;
      if(used.has(candidate))continue;
      used.add(candidate);
      planned[seat].push(candidate);
    }
  };
  const later=trainingDrills(id).slice(step+1).filter(([, , , , next])=>!next?.ultimate);
  addCards(player,[card,...(options.cards||[]),...later.flatMap(([, , nextCard, , next])=>[nextCard,...(next?.cards||[])])],6);
  for(const [seat] of seats.entries()){
    if(seat!==player)addCards(seat,[opponentCard,...(options.enemyCards||[]),...later.flatMap(([, , , nextCard, next])=>[nextCard,...(next?.enemyCards||[])]),...Array.from({length:13},(_,value)=>opponentCard[0]+(value+1))],6);
  }
  const deck=newDeck(planned.flat());
  for(const [seat,cards] of planned.entries()){
    r.hands[seat]=[...cards,...deck.splice(0,Math.max(0,6-cards.length))];
    r.up[seat]=r.hands[seat].slice(0,r.oc[seat]);
  }
  r.deck=deck;
  Object.assign(r.st[player],options.state);
  r.st.forEach((st,seat)=>{if(seat!==player)Object.assign(st,options.opponent);});
  if(options.reserve)Object.assign(r.team[player].find(member=>member.c===id).st,options.reserve);
  if(options.hp)r.hp[player]=options.hp;
  if(options.cp)r.cp[player]=options.cp;
  if(options.credits&&r.valorantEconomy?.[player])r.valorantEconomy[player].credits=options.credits;
  r.d25Claimed=true;
  syncEnvironmentTeam(r);
  r.hp[1]=100;
  r.team[1][0].hp=100;
  return {r:options.ultimate?prepareTrainingScoring(r,player):r,title,hint,card,player,rounds,startedRound:r.round,goal:options.goal,ultimate:!!options.ultimate,opponentCard,wrongAnswer:!!options.wrongAnswer};
}

function startTrainingPractice(id,step){
  if(!canTrainCharacter(id)||roomConnecting||code&&!trainingRoom())return;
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
function trainingDummyAt(r,i){
  return r.cfg.training&&trainingRoom(r)&&i!==trainingPractice.player&&r.chars[i]===TEST_DUMMY;
}
function trainingPracticeFinished(r=room){
  if(!trainingRoom(r))return false;
  const {player,rounds,startedRound,goal,ultimate}=trainingPractice;
  if(r.status==='over')return true;
  if(isoPending(r)||r.phase==='reveal'||r.round-startedRound<rounds)return false;
  if(ultimate)return r.d25[player].used;
  if(goal==='bladeScar')return (r.last?.log||[]).some(line=>/劍痕.*移除標記/u.test(line));
  return !goal||!!r.st[player][goal];
}
function nextTrainingPractice(){
  if(!trainingPracticeFinished()||combatActionLocked())return;
  const {id,step,player}=trainingPractice,drills=trainingDrills(id),next=step+1;
  if(next>=drills.length)return;
  if(room.hp[player]<=0)return;
  const [title,hint,card,opponentCard,options={}]=drills[next];
  Object.assign(trainingPractice,{step:next,title,hint,card,opponentCard,startedRound:room.round,
    rounds:options.rounds||1,goal:options.goal,ultimate:!!options.ultimate,wrongAnswer:!!options.wrongAnswer});
  let nextRoom=room;
  if(room.status==='over'){
    // 打倒木人樁後可換上新木樁。玩家與友方、手牌、資源全都接續使用。
    const target=room.seats.findIndex((_,i)=>i!==player),hp=[...room.hp],st=[...room.st],team=room.team.map(members=>[...members]);
    hp[target]=100;st[target]=newSt();
    team[target][room.act[target]]={...team[target][room.act[target]],hp:100,st:st[target],dead:false};
    nextRoom={...room,hp,st,team,status:'playing',phase:'play',pair:[player,target],winner:null,pend:[]};
  }
  if(trainingPractice.ultimate)nextRoom=prepareTrainingScoring(nextRoom,player);
  if(nextRoom===room)render();else save(nextRoom);
  document.getElementById('trainingPracticeTitle')?.focus();
}
const TRAINING_SCORING_CARDS=['C8','C6','C11'];
const TRAINING_SCORING_OPPONENT=['H4','H5','H6'];
function prepareTrainingScoring(r,player){
  const scripted=new Set([...TRAINING_SCORING_CARDS,...TRAINING_SCORING_OPPONENT]);
  const hands=r.seats.map((_,i)=>[...(i===player?TRAINING_SCORING_CARDS:TRAINING_SCORING_OPPONENT),...r.hands[i].filter(card=>!scripted.has(card))]);
  const up=r.seats.map((_,i)=>r.up[i].filter(card=>!scripted.has(card)));
  const d25=r.d25.map((d,i)=>i===player?{...d,val:0,bust:false,ready:false,used:false}:d);
  return {...r,hands,up,d25,deck:r.deck.filter(card=>!scripted.has(card)),d25Claimed:false,d25Banner:null};
}
function syncTrainingScoringCards(r){
  if(!trainingRoom(r)||!trainingPractice.ultimate)return r;
  const {player}=trainingPractice,score=r.d25[player];
  if(score.bust||score.used||r.hp[player]<=0)return r;
  const enemy=r.seats.findIndex((_,i)=>i!==player);
  if(r.hp[enemy]<=0){
    r.hp[enemy]=100;r.st[enemy]=newSt();
    r.team[enemy][r.act[enemy]]={...r.team[enemy][r.act[enemy]],hp:100,st:r.st[enemy],dead:false};
    Object.assign(r,{status:'playing',phase:'play',winner:null,pair:[player,enemy],pend:[]});
  }
  const step=[0,8,14].indexOf(score.val);
  if(step<0||score.ready)return r;
  for(const [seat,card] of [[player,TRAINING_SCORING_CARDS[step]],[enemy,TRAINING_SCORING_OPPONENT[step]]]){
    if(r.hands[seat].includes(card))continue;
    const other=seat===player?enemy:player;
    r.hands[other]=r.hands[other].filter(c=>c!==card);
    r.up[other]=r.up[other].filter(c=>c!==card);
    r.deck=r.deck.filter(c=>c!==card);
    r.hands[seat]=[card,...r.hands[seat]];
  }
  return r;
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
    trainingPractice.step+1<trainingDrills(trainingPractice.id).length;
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
  if(trainingRoom()&&!combatActionLocked())startTrainingPractice(trainingPractice.id,0);
}
function trainingBotMove(r,i){
  if(!trainingRoom(r)||trainingPractice.player===i||!r.hands[i])return null;
  if(kiraCardLocked(r,i)||!envSilent(r)&&r.st[i].stun>0)return null;
  const valid=r.hands[i].filter(card=>!cardPlayBlocked(r,i,card)&&!(card[0]==='D'&&diamondBanned(r,i)));
  if(!valid.length)return null;
  let preferred=trainingPractice.opponentCard;
  if(trainingPractice.ultimate){
    preferred=TRAINING_SCORING_OPPONENT.find(c=>valid.includes(c))||preferred;
  }
  if(trainingPractice.id==='yoshi'&&trainingPractice.step===1&&r.st[trainingPractice.player].yoshiCd)preferred='H4';
  if(trainingPractice.goal==='bladeScar'&&preferred[0]==='D'&&!(r.st[i].renMarks||[]).some(mark=>!mark.c4&&mark.placed<r.round&&mark.remaining===1))preferred='H4';
  const card=valid.find(c=>c===preferred)||valid.find(c=>c[0]===preferred[0])||valid[0];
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
function trainingSuggestedCard(r=room){
  if(!trainingRoom(r))return tutorialLesson()?.player||null;
  const {player,card}=trainingPractice,available=(r.hands[player]||[]).filter(c=>!cardPlayBlocked(r,player,c));
  if(trainingPractice.ultimate&&!r.d25[player].used){
    const remaining=25-r.d25[player].val;
    return available.find(c=>'SC'.includes(c[0])&&+c.slice(1)===remaining)||TRAINING_SCORING_CARDS.find(c=>available.includes(c)&&+c.slice(1)<=remaining)||null;
  }
  const preparingBlade=trainingPractice.goal==='bladeScar'&&renBlue(r.st[player])<10&&
    !r.st.some(st=>st.renMarks?.some(mark=>mark.by===player));
  const preferred=r.chars[player]==='rien'||r.chars[player]==='sora'?r.st[player].cmd:preparingBlade?'H4':card;
  return available.find(c=>c===preferred)||available.find(c=>c[0]===(preferred||card)[0])||null;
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
  const message=done?`<p role="status">${room.hp[player]<=0&&!last?'這場對局已結束。可以重新開始訓練。':last?'訓練完成。':room.status==='over'?'木人樁倒下了。換上新的木人樁後，你的狀態會接到下一課。':'已完成本課，稍後自動接續下一課。'}</p>`:
    `<p>${ultimate&&score.used?'絕技已發動。完成一輪出牌即可結束訓練。':ultimate&&score.bust?'已超過25點。可以重新練習計分。':formatBattleSkillNumbers(hint)}</p>${opponent&&!showUltimate?`<p class="training-matchup">木人樁預定出 ${cs(opponent.card)}${practiceCard?` · 建議出 ${cs(practiceCard)}`:''}</p>`:''}`;
  return `<section class="training-practice" aria-labelledby="trainingPracticeTitle">
    <h2 id="trainingPracticeTitle" tabindex="-1">${esc(CHARS[id].n)} · ${esc(title)} <span>${step+1} / ${trainingDrills(id).length}</span></h2>
    ${trainingCoachUI(message)}
    <div class="row">${ultimate&&score.bust?'<button type="button" class="pri" onclick="retryTrainingScoring()">重新練習計分</button>':''}
      ${showUltimate&&!done?'<button type="button" class="pri" onclick="reopenTrainingUltimate()">選擇25絕技</button>':''}
      <button type="button" onclick="retryTrainingPractice()">重新開始訓練</button>
      ${done&&last?'<button type="button" class="pri" onclick="returnToTrainingCamp()">完成訓練</button>':''}</div>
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
    if(room.phase==='reveal')return find(['[onclick="confirmReveal()"]:not([disabled])','.combat-actions .hand .c:not([disabled])']);
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].ready&&!room.d25[trainingPractice.player].used)return find(['.pd-btn:not([disabled])','[onclick="reopenTrainingUltimate()"]']);
    if(trainingPractice.ultimate&&room.d25[trainingPractice.player].bust)return find(['[onclick="retryTrainingScoring()"]']);
    const {id,step,startedRound,goal}=trainingPractice;
    const round=room.round-startedRound;
    const needsSkill=id==='rien'||id==='ring'||id==='albina'||id==='ren'||id==='sora'?step>0&&(!goal||!room.st[trainingPractice.player][goal]):
      !['san','mat','fsfu','card_ish','sinclair'].includes(id)||round>0;
    if(!trainingPractice.ultimate&&needsSkill&&(!sel||id==='bamboo')){
      const action=find(TRAINING_SKILL_TARGETS[id]||[]);
      if(action)return action;
    }
    if(id==='xichn'&&round>0&&room.chars[trainingPractice.player]!=='xichn'){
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
