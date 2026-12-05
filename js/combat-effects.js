const CombatEffects=(()=>{
  const catalog={
    valDisposalHit:{label:'處置 / 拼點勝利',character:'瓦倫希娜',category:'25 絕技',kind:'valDisposal',actor:'val',target:'mat',duration:6840,impact:1700},
    valDisposalMiss:{label:'處置 / 拼點失敗',character:'瓦倫希娜',category:'25 絕技',kind:'valDisposal',actor:'val',target:'mat',duration:6840,impact:1700},
    matCounter:{label:'方塊反擊成功',character:'馬蒂亞斯',category:'出牌',kind:'matCounter',actor:'mat',target:'val',duration:3720,impact:960}
  };
  const register=entries=>Object.assign(catalog,entries);
  const actionKey=(actor,action)=>actor==='mat'&&action==='counter'?'matCounter':actor+':'+action;
  const draftKey='d25CombatEffectsDraft';
  const empty=()=>({version:1,scenes:{}});
  const defaults=()=>({art:'',artAt:0,artScale:100,sound:'',mute:false,soundAt:0,volume:100,push:100,motion:'native',keyframes:[]});
  const key=event=>event.effectKey??(event.kind==='valDisposal'?(event.won?'valDisposalHit':'valDisposalMiss'):event.kind==='matCounter'?'matCounter':event.kind==='matLaevateinn'?'mat:laevateinn':null);
  const number=(value,min,max,label)=>{
    if(typeof value!=='number'||!Number.isInteger(value)||value<min||value>max)throw Error(`${label}須介於 ${min} 和 ${max}。`);
    return value;
  };
  const path=(value,type,extensions)=>{
    if(value==='')return '';
    if(typeof value!=='string'||value.length>200||!value.startsWith(`assets/${type}/`)||
      /[\\%?#:\x00-\x1f]/.test(value)||value.split('/').some(part=>!part||part==='.'||part==='..')||
      !extensions.includes(value.split('.').at(-1).toLowerCase()))throw Error('請輸入有效的遊戲素材路徑。');
    return value;
  };
  function validate(config){
    if(config?.version!==1||!config.scenes||typeof config.scenes!=='object'||Array.isArray(config.scenes))throw Error('設定檔版本或格式有誤。');
    const next=empty();
    for(const name of Object.keys(config.scenes)){
      if(!Object.hasOwn(catalog,name))throw Error('設定檔含有不支援的觸發條件。');
    }
    for(const [name,def] of Object.entries(catalog)){
      if(!Object.hasOwn(config.scenes,name))continue;
      const entry=config.scenes[name];
      if(!entry||typeof entry!=='object'||Array.isArray(entry))throw Error('特效設定格式有誤。');
      const p={...defaults(),...entry};
      if(typeof p.mute!=='boolean'||!['native','keyframes'].includes(p.motion)||!Array.isArray(p.keyframes)||p.keyframes.length>12)throw Error('音效或位移設定格式有誤。');
      let last=0;
      const keyframes=p.keyframes.map(frame=>{
        const at=number(frame?.at,last+1,def.duration-1,'位移時間');
        last=at;
        return {at,x:number(frame.x,-200,200,'水平位移'),y:number(frame.y,-100,100,'垂直位移')};
      });
      const scene={
        art:path(p.art,'images',['gif','webp','png','jpg','jpeg','apng']),
        artAt:number(p.artAt,0,5000,'特效延遲'),artScale:number(p.artScale,25,250,'特效比例'),
        sound:path(p.sound,'audio',['mp3','ogg','wav','m4a','flac']),
        mute:p.mute,soundAt:number(p.soundAt,0,def.duration-1,'音效時間'),
        volume:number(p.volume,0,100,'音量'),push:number(p.push,0,200,'原版擊退'),
        motion:p.motion,keyframes
      };
      if(JSON.stringify(scene)!==JSON.stringify(defaults()))next.scenes[name]=scene;
    }
    return next;
  }
  const frames=(profile,duration)=>[{at:0,x:0,y:0},...profile.keyframes,{at:duration,x:0,y:0}];
  function sample(profile,duration,at){
    const points=frames(profile,duration),end=points.findIndex(frame=>frame.at>at);
    if(end<1)return {x:0,y:0};
    const a=points[end-1],b=points[end],t=(at-a.at)/(b.at-a.at);
    return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
  }
  async function load(root){
    const response=await fetch(new URL('config/combat-effects.json',root),{cache:'no-store'});
    if(!response.ok)throw Error('目前無法讀取遊戲特效設定。');
    return validate(await response.json());
  }
  return {catalog,register,actionKey,draftKey,empty,defaults,key,validate,frames,sample,load};
})();
