// 房主只保存公開的結算數字，不保存手牌、選牌或私有技能資料。
const BattleReport=(()=>{
  const fields=['輸出傷害','生命傷害','對敵扣盾','承受損血','護盾吸收','有效治療','最高單擊傷害','反擊成功','25 絕技'];
  const empty=()=>({life:0,shield:0,taken:0,guard:0,heal:0,peak:0,counter:0,cast:0});
  const add=(s,key,n)=>s[key]=tidyHp(s[key]+n);
  const output=s=>tidyHp(s.life+s.shield);
  const values=s=>[output(s),s.life,s.shield,s.taken,s.guard,s.heal,s.peak,s.counter,s.cast];
  const attacks={spade:'♠ 進攻',club:'♣ 干擾',counter:'♦ 反擊',fixed:'固定傷害',burn:'燃燒',wardenExecution:'連擊'};
  const available=r=>r?.seats&&['playing','over'].includes(r.status)&&!r.cfg.training&&!r.cfg.tutorial&&!r.cfg.effectPreview;
  function collect(r,event,stats,round,instant,casts){
    const lines=[],index=new Map();
    for(const c of event.combat||[]){
      if(Number.isInteger(c.damageIndex))index.set(c.damageIndex,c);
    }
    // 扣盾與溢出是同一擊的兩筆事件。統計只讀一次 damage，combat 僅提供來源。
    (event.damage||[]).forEach((e,k)=>{
      if(!stats[e.seat]||!(e.amount>0)||e.candle)return;
      const c=index.get(k),by=c?.source;
      const source=stats[by]&&environmentEnemies(r,by).includes(e.seat)?by:-1;
      add(stats[e.seat],e.shield?'guard':'taken',e.amount);
      if(source>=0){
        add(stats[source],e.shield?'shield':'life',e.amount);
        if(!e.shield)stats[source].peak=Math.max(stats[source].peak,e.amount);
      }
      const prev=lines.at(-1);
      if(!e.shield&&c?.overflow&&prev?.shield&&prev.to===e.seat&&prev.member===e.member&&prev.by===source){
        prev.life=e.amount;return;
      }
      lines.push({by:source,to:e.seat,member:e.member,kind:c?.attackKind||'',before:c?.incoming,after:c?.adjusted,hp:c?.hpBefore,
        shield:e.shield?e.amount:0,life:e.shield?0:e.amount});
    });
    for(const e of event.healing||[]){
      if(!stats[e.seat]||!(e.amount>0))continue;
      const by=stats[e.source]?e.source:e.seat;
      add(stats[by],'heal',e.amount);
      lines.push({by,to:e.seat,member:e.member,heal:e.amount});
    }
    for(const i of event.counters||[])if(stats[i])stats[i].counter++;
    const uses=[];
    casts.forEach((n,i)=>{if(n>stats[i].cast){uses.push([i,n-stats[i].cast]);stats[i].cast=n}});
    if(instant&&!lines.length&&!uses.length&&!event.counters?.length)return;
    // 限制同步封包大小，超長連擊仍全數計入統計。
    return {round,instant,lines:lines.slice(0,36),extra:Math.max(0,lines.length-36),uses,counters:event.counters||[]};
  }
  function attach(r,previous){
    if(!available(r))return r;
    const old=previous?.roundBase===r.roundBase?previous?.report:null;
    const stats=old?old.stats.map(s=>({...s})):r.seats.map(empty);
    const rows=old?[...old.rows]:[],casts=r.reportCasts||[];
    let last=old?.last||0,fx=old?.fx||0;
    const push=row=>{if(row)rows.unshift(row)};
    if(r.last?.round>last){
      last=r.last.round;
      push(collect(r,r.last,stats,last,false,[]));
    }
    if(r.instantFx?.id>fx){
      fx=r.instantFx.id;
      push(collect(r,r.instantFx,stats,r.round,true,casts));
    }else if(casts.some((n,i)=>n>stats[i].cast))push(collect(r,{},stats,r.round,true,casts));
    r.report={stats,rows:rows.slice(0,12),last,fx};
    return r;
  }
  function titles(r,i,stats){
    const s=stats[i],result=[];
    const won=r.winner>=0&&(r.cfg.boss?(i===1)===(r.winner===1):r.winner===i);
    if(output(s)>0&&stats.every(t=>output(t)<=output(s)))result.push(['破陣先鋒','全場輸出最高']);
    if(s.peak>=10)result.push(['一擊重創','單擊造成至少 10 點生命傷害']);
    if(s.guard>=10)result.push(['銅牆鐵壁','護盾吸收至少 10 點傷害']);
    if(s.heal>=10)result.push(['妙手回春','有效治療至少 10 點']);
    if(s.counter>=2)result.push(['反擊大師','成功反擊至少 2 次']);
    if(s.cast)result.push(['掌握時刻','發動過 25 絕技']);
    if(won&&r.hp[i]>0&&r.hp[i]<=3)result.push(['絕境求生','勝利時上場角色剩餘 1～3 點生命']);
    if(won&&!s.taken&&output(s)>0)result.push(['毫髮無傷','造成傷害且個人承受損血為 0 時獲勝']);
    return result;
  }
  function summary(r,stats,name){
    const awards=stats.map((s,i)=>titles(r,i,stats));
    const rows=stats.map(values);
    return `<section class="br-panel br-final"><h2>戰後統計</h2>
      <div class="br-awards">${awards.map((list,i)=>list.length?`<div><strong>${name(i)}</strong>${list.map(([t,d])=>`<span><b>${t}</b>${d}</span>`).join('')}</div>`:'').join('')}</div>
      <table><thead><tr><th>全場累計</th>${stats.map((_,i)=>`<th>${name(i)}</th>`).join('')}</tr></thead>
      <tbody>${fields.map((field,k)=>{
        const high=Math.max(...rows.map(v=>v[k]));
        return `<tr><th scope="row">${field}</th>${rows.map(v=>`<td class="${k!==3&&high&&v[k]===high?'br-best':''}">${v[k]}</td>`).join('')}</tr>`;
      }).join('')}</tbody></table><p>輸出＝對敵生命傷害＋扣盾量。最高單擊僅算生命傷害。統計按玩家合併上場與後備，僅計入結算事件。環境與無來源的損血不算玩家輸出。</p></section>`;
  }
  function detail(r,row,name){
    const notices=[...row.uses.map(([i,n])=>name(i)+' 發動 25 絕技 × '+n),...row.counters.map(i=>name(i)+' 反擊成功')];
    return `<article><h4>第 ${row.round-(r.roundBase||1)+1} 回合 · ${row.instant?'即時效果':'交鋒結算'}</h4>
      ${notices.map(t=>`<div class="br-note">${t}</div>`).join('')}
      ${row.lines.map(e=>{
        const member=r.team?.[e.to]?.[e.member],target=name(e.to)+(member?'・'+esc(CHARS[member.c]?.n||'角色'):'');
        const from=e.by<0?'環境／其他':name(e.by);
        const kind=e.heal?'治療':attacks[e.kind]||'傷害';
        const change=e.before!=null?`<small>攻擊 ${e.before} → 增減傷後 ${e.after}</small><small>生命 ${e.hp} → ${tidyHp(e.hp-e.life)}</small>`:'';
        return `<div class="br-hit"><div>${from} → ${target}<small>${kind}</small>${change}</div>
          <div>${e.heal?`<b class="br-green">生命 +${e.heal}</b>`:`${e.shield?`<b class="br-blue">護盾 −${e.shield}</b>`:''}<b>生命 −${e.life}</b>`}</div></div>`;
      }).join('')||'<p>沒有扣盾、損血或治療紀錄</p>'}
      ${row.extra?`<p>另有 ${row.extra} 筆已計入統計</p>`:''}</article>`;
  }
  function ui(r,open){
    if(!available(r)||!r.report)return '';
    const {stats,rows}=r.report,name=i=>esc(r.seats[i].name);
    const final=r.status==='over'?summary(r,stats,name):'';
    return final+(rows.length?`<details class="br-panel br-history" data-key="${r.roundBase}-${r.report.last}-${r.report.fx}" ${open?'open':''}><summary>戰鬥結算明細 <span>最近 ${rows.length} 次</span></summary>
      <div class="br-scroll">${rows.map(row=>detail(r,row,name)).join('')}</div></details>`:'');
  }
  return {attach,ui,titles};
})();
