const $=id=>document.getElementById(id);
const {catalog,defaults,empty,draftKey,validate,load}=CombatEffects;
const gameRoot=new URL('../../',location.href);
const repositoryApi='https://api.github.com/repos/zombie41638/d25-zosoet';
const endpoint=repositoryApi+'/contents/config/combat-effects.json';
const numberFields=['artAt','artScale','soundAt','volume','push'];
const dialog=$('publish-dialog');
let selected=Object.keys(catalog)[0],config=empty(),base=empty(),publishing=false;

function status(message,error=false,el=$('status')){
  el.textContent=message;
  el.dataset.error=String(error);
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

function draft(){
  try{
    const data=JSON.parse(localStorage.getItem(draftKey));
    return {config:validate(data.config),base:validate(data.base),scene:data.scene,side:data.side};
  }catch(error){return null}
}
function saveDraft(){
  localStorage.setItem(draftKey,JSON.stringify({config,base,scene:selected,side:$('side').value}));
}
function shownProfile(){
  return {
    art:$('art').value.trim(),sound:$('sound').value.trim(),mute:$('mute').checked,motion:$('motion').value,
    ...Object.fromEntries(numberFields.map(id=>[id,$(id).valueAsNumber])),
    keyframes:Array.from($('keyframes').children,row=>Object.fromEntries(
      Array.from(row.querySelectorAll('input'),input=>[input.name,input.valueAsNumber])))
  };
}
function updateConfig(){
  config=validate({version:1,scenes:{...config.scenes,[selected]:shownProfile()}});
}
function frameRow(frame){
  const row=document.createElement('div');
  row.className='frame-row';
  for(const [name,title,min,max] of [
    ['at','時間（毫秒）',1,catalog[selected].duration-1],['x','水平（%）',-200,200],['y','垂直（%）',-100,100]
  ]){
    const label=document.createElement('label'),input=document.createElement('input');
    label.textContent=title;
    Object.assign(input,{type:'number',name,min,max,step:1,value:frame[name]});
    label.append(input);
    row.append(label);
  }
  const remove=document.createElement('button');
  remove.type='button';
  remove.textContent='移除';
  remove.addEventListener('click',()=>{row.remove();updateTimeline()});
  row.append(remove);
  return row;
}
function buildCharacterList(){
  const names=new Map(Object.values(catalog).map(def=>[def.actor,def.character]));
  const entries=[...names].sort((a,b)=>a[0]==='plain'?-1:b[0]==='plain'?1:a[1].localeCompare(b[1],'zh-Hant'));
  $('character').replaceChildren(...entries.map(([id,name])=>new Option(name,id)));
}
function renderSceneList(){
  const actor=catalog[selected].actor,groups=new Map();
  $('character').value=actor;
  for(const [id,def] of Object.entries(catalog)){
    if(def.actor!==actor)continue;
    if(!groups.has(def.category)){
      const group=document.createElement('optgroup');
      group.label=def.category;
      groups.set(def.category,group);
    }
    groups.get(def.category).append(new Option(def.label+(config.scenes[id]?' •':''),id));
  }
  $('scene').replaceChildren(...groups.values());
  $('scene').value=selected;
}
function loadRoster(){
  const frame=document.createElement('iframe');
  frame.hidden=true;
  frame.title='角色技能清單';
  return new Promise((resolve,reject)=>{
    const cleanup=()=>{clearTimeout(timer);window.removeEventListener('message',receive);frame.remove()};
    const receive=event=>{
      if(event.origin!==location.origin||event.source!==frame.contentWindow||event.data?.type!=='d25-effect-catalog')return;
      CombatEffects.register(event.data.catalog);
      cleanup();
      resolve();
    };
    const timer=setTimeout(()=>{cleanup();reject(Error('無法讀取遊戲的角色技能清單。'))},6000);
    window.addEventListener('message',receive);
    frame.src='catalog.html?v=2';
    document.body.append(frame);
  });
}
function render(){
  renderSceneList();
  const profile=config.scenes[selected]||defaults();
  for(const id of ['art','sound','motion',...numberFields])$(id).value=profile[id];
  $('mute').checked=profile.mute;
  $('soundAt').max=catalog[selected].duration-1;
  $('keyframes').replaceChildren(...profile.keyframes.map(frameRow));
  updateTimeline();
}
const valueOrZero=value=>Number.isFinite(value)?Math.max(0,value):0;
function updateTimeline(){
  const profile=shownProfile(),def=catalog[selected],offset=valueOrZero(profile.artAt),total=offset+def.duration;
  const percent=value=>Math.max(0,Math.min(100,100*value/total));
  $('keyframe-editor').hidden=profile.motion!=='keyframes';
  $('push-field').hidden=profile.motion==='keyframes';
  $('artScale').disabled=!profile.art;
  $('sound').disabled=profile.mute;
  $('soundAt').disabled=profile.mute;
  $('volume').disabled=profile.mute;
  $('add-frame').disabled=profile.keyframes.length>=12;
  const dots=profile.motion==='keyframes'?profile.keyframes.map(({at},index)=>
    `<i class="timeline-dot timeline-handle" data-frame="${index}" style="left:${percent(offset+valueOrZero(at))}%"></i>`).join(''):'';

  $('timeline').innerHTML=`
    <div class="timeline-row"><span>動畫</span><div class="timeline-lane"><i class="timeline-bar" style="left:${percent(offset)}%;right:0"></i><i class="timeline-dot timeline-handle" data-field="artAt" style="left:${percent(offset)}%"></i></div></div>
    <div class="timeline-row"><span>音效</span><div class="timeline-lane">${profile.mute?'':`<i class="timeline-dot timeline-handle sound-handle" data-field="soundAt" style="left:${percent(offset+valueOrZero(profile.soundAt))}%"></i>`}</div></div>
    <div class="timeline-row"><span>目標位移</span><div class="timeline-lane">${dots}</div></div>
    <div class="timeline-axis"><span>0 ms</span><span>${total} ms</span></div>`;
}
let activeDrag=null;
$('timeline').addEventListener('pointerdown',event=>{
  const handle=event.target.closest('.timeline-handle');
  if(!handle||event.button!==0)return;
  const profile=shownProfile(),duration=catalog[selected].duration,offset=valueOrZero(profile.artAt);
  const lane=handle.parentElement.getBoundingClientRect();
  const field=handle.dataset.field,index=Number(handle.dataset.frame);
  const input=field?$(field):$('keyframes').children[index]?.querySelector('[name="at"]');
  if(!input)return;
  const min=field?0:(profile.keyframes[index-1]?.at??0)+1;
  const max=field?Number(input.max):(profile.keyframes[index+1]?.at??duration)-1;
  if(!Number.isFinite(min)||!Number.isFinite(max)||min>max)return;
  event.preventDefault();
  activeDrag={pointer:event.pointerId,input,min,max,lane,total:offset+duration,origin:field==='artAt'?0:offset};
  $('timeline').setPointerCapture(event.pointerId);
});
$('timeline').addEventListener('pointermove',event=>{
  const drag=activeDrag;
  if(drag?.pointer!==event.pointerId)return;
  const time=Math.round((event.clientX-drag.lane.left)*drag.total/drag.lane.width)-drag.origin;
  drag.input.value=Math.max(drag.min,Math.min(drag.max,time));
  updateTimeline();
});
$('timeline').addEventListener('lostpointercapture',()=>{activeDrag=null});
function run(action){
  try{action()}catch(error){status(error.message,true)}
}
function download(){
  updateConfig();
  saveDraft();
  const url=URL.createObjectURL(new Blob([serialize(config)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='combat-effects.json';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  status('已匯出特效設定。');
}
const serialize=value=>JSON.stringify(value,null,2)+'\n';
const encode=value=>btoa(Array.from(new TextEncoder().encode(value),byte=>String.fromCharCode(byte)).join(''));
const decode=value=>new TextDecoder().decode(Uint8Array.from(atob(value.replace(/\s/g,'')),char=>char.charCodeAt(0)));

async function github(token,method='GET',body,url=method==='GET'?endpoint+'?ref=main':endpoint){
  const response=await fetch(url,{
    method,cache:'no-store',redirect:'error',
    headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,
      'X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},
    ...(body?{body:JSON.stringify(body)}:{})
  });
  if(response.status===409||response.status===422)throw Error('GitHub 拒絕更新。可能有較新的版本，或 main 需要透過 PR 發布。');
  if(response.status===401||response.status===403||response.status===404)throw Error('GitHub 拒絕存取。請確認權杖有效，且對指定 repo 有 Contents 寫入權。');
  if(!response.ok)throw Error(`GitHub 暫時無法發布（HTTP ${response.status}）。`);
  return response.json();
}
async function checkPublishedAssets(next,token){
  const paths=new Set(Object.values(next.scenes).flatMap(profile=>[profile.art,profile.sound]).filter(Boolean));
  if(!paths.size)return;
  const result=await github(token,'GET',null,repositoryApi+'/git/trees/main?recursive=1');
  if(!Array.isArray(result.tree)||result.truncated)throw Error('GitHub 未提供完整的素材清單。');
  const files=new Set(result.tree.filter(entry=>entry.type==='blob').map(entry=>entry.path));
  for(const asset of paths)if(!files.has(asset))throw Error(`main 找不到素材 ${asset}。請先將素材加入 repo。`);
}
async function publish(event){
  event.preventDefault();
  if(publishing)return;
  const token=$('token').value.trim();
  $('token').value='';
  if(!token)return;
  publishing=true;
  $('confirm-publish').disabled=true;
  $('cancel-publish').disabled=true;
  const output=$('publish-status');
  status('正在檢查素材與 GitHub 版本…',false,output);
  try{
    const file=await github(token);
    const remote=validate(JSON.parse(decode(file.content)));
    if(same(config,remote)){
      base=remote;
      saveDraft();
      dialog.close();
      status('這份設定已在 main。');
      return;
    }
    if(!same(base,remote))throw Error('main 的設定已更新。請先匯出草稿，重新讀取發布版，再確認要套用的調整。');
    if(typeof file.sha!=='string'||!/^[0-9a-f]{40}$/.test(file.sha))throw Error('GitHub 未提供設定檔版本。');
    await checkPublishedAssets(config,token);
    const result=await github(token,'PUT',{
      branch:'main',message:'更新戰鬥特效設定',sha:file.sha,content:encode(serialize(config))
    });
    base=config;
    try{saveDraft()}catch(error){}
    dialog.close();
    status('已提交到 main，等待 GitHub Pages 部署。');
    const sha=result.commit?.sha;
    if(typeof sha==='string'&&/^[0-9a-f]{40}$/.test(sha)){
      const link=document.createElement('a');
      link.href='https://github.com/zombie41638/d25-zosoet/commit/'+sha;
      link.textContent='查看提交 '+sha.slice(0,7);
      link.target='_blank';link.rel='noopener';
      $('status').append(' ',link);
    }
  }catch(error){status(error.message,true,output)}
  finally{
    publishing=false;
    $('confirm-publish').disabled=false;
    $('cancel-publish').disabled=false;
  }
}
async function loadPublished(){
  const latest=await load(gameRoot);
  base=latest;config=latest;render();saveDraft();
}
async function init(){
  const pageControls=Array.from(document.querySelectorAll('main button, main input, main select'));
  for(const control of pageControls)control.disabled=true;
  try{await loadRoster()}
  catch(error){status(error.message,true)}
  buildCharacterList();
  const stored=draft();
  if(stored){
    ({config,base}=stored);
    if(Object.hasOwn(catalog,stored.scene))selected=stored.scene;
    if(stored.side==='right')$('side').value='right';
    render();
    status('已載入此瀏覽器的草稿。');
  }else{
    try{await loadPublished()}
    catch(error){render();status(error.message,true)}
  }
  for(const control of pageControls)control.disabled=false;
  updateTimeline();
}
$('character').addEventListener('change',()=>run(()=>{
  const actor=$('character').value;
  try{updateConfig()}catch(error){$('character').value=catalog[selected].actor;throw error}
  selected=Object.keys(catalog).find(id=>catalog[id].actor===actor);
  render();
}));
$('scene').addEventListener('change',()=>run(()=>{
  const next=$('scene').value;
  try{updateConfig()}catch(error){$('scene').value=selected;throw error}
  selected=next;
  render();
}));
document.querySelector('main').addEventListener('input',updateTimeline);
$('add-frame').addEventListener('click',()=>run(()=>{
  const rows=shownProfile().keyframes;
  const def=catalog[selected],at=rows.length?Math.max(...rows.map(frame=>valueOrZero(frame.at)))+160:def.impact;
  if(at>=def.duration)throw Error('請先提早上一個關鍵幀的時間。');
  const row=frameRow({at,x:35,y:0});
  $('keyframes').append(row);
  row.querySelector('input').focus();
  updateTimeline();
}));
$('reset').addEventListener('click',()=>run(()=>{
  delete config.scenes[selected];
  render();
  saveDraft();
  status('已還原此特效。');
}));
$('export').addEventListener('click',()=>run(download));
$('import').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',async()=>{
  const input=$('import-file'),file=input.files[0];
  input.value='';
  if(!file)return;
  try{
    if(file.size>1048576)throw Error('設定檔太大。');
    const next=validate(JSON.parse(await file.text()));
    if(!confirm('用此設定檔取代瀏覽器草稿？'))return;
    config=next;
    render();saveDraft();
    status('已匯入設定，可先試播再發布。');
  }catch(error){status(error.message,true)}
});
$('preview').addEventListener('click',()=>run(()=>{
  updateConfig();
  saveDraft();
  const url=new URL('duel25.html',gameRoot);
  url.searchParams.set('effect-preview',selected);
  url.searchParams.set('side',$('side').value);
  location.assign(url);
}));
$('publish').addEventListener('click',()=>run(()=>{
  updateConfig();
  saveDraft();
  status('',false,$('publish-status'));
  dialog.showModal();
}));
$('reload').addEventListener('click',async()=>{
  if(!confirm('用目前的發布版取代此瀏覽器的草稿？'))return;
  try{await loadPublished();status('已重新讀取發布版。')}
  catch(error){status(error.message,true)}
});
$('publish-form').addEventListener('submit',publish);
$('cancel-publish').addEventListener('click',()=>dialog.close());
dialog.addEventListener('cancel',event=>{if(publishing)event.preventDefault()});
dialog.addEventListener('close',()=>{$('token').value=''});
init();
