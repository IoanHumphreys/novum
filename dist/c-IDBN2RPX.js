/*r1*/
import{s as ce}from"./c-TTPHXRCY.js";import{a as le,c as re,j as H,k as de,l as B,m as _}from"./c-KWZD4ONF.js";import{a as ie,b as Y,c as I}from"./c-KDZGUY6L.js";import{Aa as v,Ca as p,Ea as K,G as w,Ga as R,Ja as T,K as O,Ka as oe,La as D,M as Q,Ma as ne,N as S,Na as h,P as x,Pa as q,R as C,Sa as se,Ta as A,V as f,b as E,f as a,n as N,na as X,o as j,p as U,q as z,r as J,ra as F,sa as Z,ta as ee,ua as te,va as P,wa as ae,ya as V}from"./c-JFW7XU6C.js";function qe({s:o}){let l=a`<button class="icon-btn accent" onClick=${()=>M()} aria-label="New goal">${p.plus()}</button>`;return a`<${oe} title="Goals" right=${l}><${ve} s=${o} /><//>`}function ve({s:o}){let[l,d]=E("active"),y=o.goals.map(i=>({g:i,p:P(i,o)})).filter(({p:i})=>l==="done"?i.pct>=1:l==="active"?i.pct<1:!0);return a`
    <button class="card ny-mini tap" onClick=${ue}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${p.chevron()}</span>
    </button>

    ${o.goals.length===0?a`<${se} icon=${p.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${a`<div class="empty-actions"><button class="btn btn-primary" onClick=${ue}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>M()}>Create Your Own</button></div>`} />`:a`
      <div class="pad-x mb12"><${D} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${l} onChange=${d} /></div>
      ${y.length===0&&a`<p class="muted center pad">${l==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${N.map(i=>{let b=y.filter(({g:n})=>n.category===i.id);return b.length?a`<${h} key=${i.id} header=${i.label}>
          ${b.map(({g:n,p:r})=>a`<${ye} key=${n.id} g=${n} p=${r} />`)}
        <//>`:null})}`}`}function ye({g:o,p:l}){let d=(o.ticks||[]).includes(w());return a`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>$e(o.id)}>
    <${K} pct=${l.pct} size=${46} stroke=${5} color=${o.color}><span class="ring-emoji ring-gi" style=${`color:${o.color}`}><${I} g=${o} /></span><//>
    <span class="row-main">
      <span class="row-title">${o.name}</span>
      <span class="row-sub">${V(o)?`Counts from ${S(F(o).start,{day:"numeric",month:"short"})}`:l.label} · ${H(o)}</span>
    </span>
    ${o.type==="habit"?a`<button class="tick ${d?"on":""}" style="--c:${o.color}" aria-pressed=${d} aria-label="Done today"
          onClick=${e=>{e.stopPropagation(),B(o.id)}}>${p.check()}</button>`:a`<span class="row-detail">${Math.round(l.pct*100)}%</span><span class="row-chev">${p.chevron()}</span>`}
  </div>`}function $e(o){R(l=>a`<${ge} id=${o} close=${l} />`,{tall:!0})}function ge({id:o,close:l}){let d=C(),e=d.goals.find(t=>t.id===o),[y,i]=E("");if(!e)return a`<${T} title="Goal" right=${a`<button class="link b" onClick=${l}>Done</button>`} />`;let b=P(e,d),n=j(e.category),r=w(),$=()=>_({title:"Delete goal",text:`Delete “${e.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{l(),f(t=>{t.goals=t.goals.filter(s=>s.id!==o)}),A("Goal deleted")}}),c=()=>{let t=parseFloat(y);Number.isNaN(t)||(v(12),f(s=>{let m=s.goals.find(k=>k.id===o);m.entries=[...m.entries||[],{id:x(),date:r,value:t}]}),i(""))},u=null;if(e.type==="habit"){let t=(e.ticks||[]).includes(r),s=Z(e),m=te(e),k=m.filter(g=>g.done).length,W=Q(new Date),pe=Array.from({length:12},(g,G)=>O(W,-7*(11-G))),me=new Set(e.ticks||[]);u=a`
      <button class=${`btn block big dh-main ${t?"on":""}`} onClick=${()=>B(o)}>
        ${t?a`${p.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${s.value}</b><span>${s.unit} streak</span></div>
        ${e.perWeek>=7?a`<div><b>${ee(e)}</b><span>best streak</span></div>`:a`<div><b>${k}/${e.perWeek}</b><span>this week</span></div>`}
        <div><b>${(e.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${m.map((g,G)=>a`<button class="wd ${g.done?"on":""} ${g.key===r?"today":""}" style="--c:${e.color}"
          disabled=${g.key>r} onClick=${()=>B(o,g.key)}><span>${"MTWTFSS"[G]}</span><i>${g.done?p.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${e.color}">
          ${pe.map(g=>a`<div class="heat-col">${Array.from({length:7},(G,be)=>{let L=w(O(g,be));return a`<i class="${me.has(L)?"on":""} ${L>r?"future":""}" title=${S(L)}></i>`})}</div>`)}
        </div>
      </div>`}else if(e.type==="numeric"&&e.auto==="money")u=a`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${S(F(e).start)}.</p>`;else if(e.type==="numeric"&&e.auto==="weight")u=a`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${ce}>Log Weight</button>`;else if(e.type==="numeric"){let t=[...e.entries||[]].reverse();u=a`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${e.mode==="level"?`New value${e.unit?" ("+e.unit+")":""}`:e.unit==="£"?"Amount you saved (£)":`Add amount${e.unit?" ("+e.unit+")":""}`}
          value=${y} onInput=${s=>i(s.target.value)} onKeyDown=${s=>s.key==="Enter"&&c()} />
        <button class="btn sm dh-add" disabled=${y===""} onClick=${c}>${e.mode==="level"?"Log":"Add"}</button>
      </div>
      ${t.length>0&&a`<${h} header="History">
        ${t.slice(0,30).map(s=>a`<div class="row" key=${s.id}>
          <span class="row-main"><span class="row-title">${e.mode==="level"?"":"+"}${s.value}${e.unit?" "+e.unit:""}</span><span class="row-sub">${S(s.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>f(m=>{let k=m.goals.find(W=>W.id===o);k.entries=k.entries.filter(W=>W.id!==s.id)})}>${p.trash()}</button>
        </div>`)}
      <//>`}`}else if(e.type==="quit"){let t=d.quits.find(s=>s.id===e.quitId)||d.quits[0];u=a`<p class="dh-info">Linked to your ${t.label.toLowerCase()} counter. Every day you stay ${t.label} free ${e.period==="2027"?`from ${S(ae(e,t))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</p>`}else u=a`<button class=${`btn block big dh-main ${e.done?"on":""}`}
      onClick=${()=>{v(15),f(t=>{let s=t.goals.find(m=>m.id===o);s.done=!s.done,s.doneDate=s.done?r:null}),e.done||A("Milestone complete")}}>
      ${e.done?a`${p.check()} Completed`:"Mark as Complete"}</button>`;return a`
    <${T} left=${a`<button class="link" onClick=${()=>M(e)}>Edit</button>`}
      right=${a`<button class="link b" onClick=${l}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${K} pct=${b.pct} size=${150} stroke=${8} color=${e.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${e.color}`}><${I} g=${e} /></span><b>${Math.round(b.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${e.name}</h2>
        <div class="dh-label">${b.label} <span class="muted">${b.sub}</span></div>
        ${V(e)&&a`<div class="dh-note">Counts from ${S(F(e).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${n.label} · ${de(e)} · ${H(e)}</div>
      </div>
      ${u}
      <button class="fx-discard" onClick=${$}>Delete Goal</button>
    </div>`}function M(o){R(l=>a`<${he} goal=${o} close=${l} />`,{tall:!0})}function he({goal:o={},close:l}){let d=!!o.id,[e,y]=E(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:C().quits[0]?.id||"",...o})),i=t=>y(s=>({...s,...t})),b=C(),n=e.auto==="weight"?"weight":e.mode==="level"?"level":e.unit==="£"?"money":"sum",r=t=>i(t==="money"?{auto:"",unit:"£",mode:"sum"}:t==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:e.startValue===""?+(X(b.profile)||0).toFixed(1):e.startValue}:{auto:"",mode:t,unit:e.auto||e.unit==="£"?"":e.unit}),$=e.type!=="numeric"||e.target!==""&&!Number.isNaN(parseFloat(e.target)),c=e.name.trim()&&$&&(e.period==="2027"||e.end),u=()=>{if(!c)return;v(15);let t={...e,name:e.name.trim(),target:e.target===""?"":parseFloat(e.target),startValue:e.startValue===""?"":parseFloat(e.startValue)};f(s=>{if(d){let m=s.goals.findIndex(k=>k.id===o.id);m>=0&&(s.goals[m]={...s.goals[m],...t})}else s.goals.push({ticks:[],entries:[],...t,id:x(),start:w(),createdAt:new Date().toISOString()})}),l(),A(d?"Goal updated":"Goal added")};return a`
    <${T} title=${d?"Edit goal":"New goal"}
      left=${a`<button class="link" onClick=${l}>Cancel</button>`}
      right=${a`<button class="link b" disabled=${!c} onClick=${u}>${d?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${e.color}"><${I} g=${e} /></div>
        <input class="eh-name" placeholder="Goal name" value=${e.name} onInput=${t=>i({name:t.target.value})} maxlength="60" />
      </div>

      <${h} header="Icon">
        <div class="icon-grid" style=${`--c:${e.color}`}>${ie.map(t=>a`<button key=${t.k} class="gi-btn ${Y(e)?.k===t.k?"on":""}" aria-label=${t.l} aria-pressed=${Y(e)?.k===t.k} onClick=${()=>{v(),i({icon:t.k,emoji:t.e})}}>${t.s()}</button>`)}</div>
      <//>
      <${h} header="Colour">
        <div class="swatches">${U.map(t=>a`<button class="sw ${e.color===t?"on":""}" style="--c:${t}" aria-label=${t} onClick=${()=>{v(),i({color:t})}}></button>`)}</div>
      <//>
      <${h} header="Category">
        <div class="chip-row">${N.map(t=>a`<button class="chip big ${e.category===t.id?"on":""}" style="--c:${t.color}" onClick=${()=>{v(),i({category:t.id})}}>${t.label}</button>`)}</div>
      <//>

      <${h} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[e.type]}>
        <div class="pad"><${D} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...C().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${e.type} onChange=${t=>i({type:t})} /></div>
        ${e.type==="habit"&&a`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${e.perWeek>=7?"Every day":`${e.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${e.perWeek<=1} onClick=${()=>{v(),i({perWeek:Math.max(1,e.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${e.perWeek>=7} onClick=${()=>{v(),i({perWeek:Math.min(7,e.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${e.type==="habit"&&a`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${e.remindAt?e.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${e.remindAt&&a`<input type="time" class="time-in" value=${e.remindAt} onChange=${t=>t.target.value&&i({remindAt:t.target.value})} />`}
          <${ne} on=${!!e.remindAt} label="Reminder" onChange=${t=>i({remindAt:t?"18:00":""})} />
        </div>`}
        ${e.type==="numeric"&&a`
          <div class="pad"><${D} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${n} onChange=${r} /></div>
          ${!e.auto&&n!=="money"&&a`<${q} label="Unit"><input placeholder="km, books, hours…" value=${e.unit} onInput=${t=>i({unit:t.target.value})} /><//>`}
          ${(n==="level"||n==="weight")&&a`<${q} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${e.startValue} onInput=${t=>i({startValue:t.target.value})} /><//>`}
          <${q} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${n==="money"?"1000":"100"} value=${e.target} onInput=${t=>i({target:t.target.value})} /><//>
`}
        ${e.type==="quit"&&a`<div class="pad"><${D} options=${b.quits.map(t=>({value:t.id,label:`} ${t.label}`}))} value=${e.quitId} onChange=${t=>i({quitId:t})} /></div>`}
      <//>

      <${h} header="Deadline">
        <div class="pad"><${D} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${e.period} onChange=${t=>i({period:t})} /></div>
        ${e.period==="date"&&a`<${q} label="Finish by"><input type="date" value=${e.end} min=${w()} onInput=${t=>i({end:t.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!c} onClick=${u}>${d?p.check():p.plus()} ${d?"Save Changes":"Add Goal"}</button>
    </div>`}function ue(){R(o=>a`<${ke} close=${o} />`,{tall:!0})}function ke({close:o}){let l=C(),d=Math.ceil((re-Date.now())/le),e=new Set(l.goals.map(n=>n.preset).filter(Boolean)),y=n=>{v(15),f(r=>r.goals.push({ticks:[],entries:[],...n.make(r),preset:n.key,id:x(),start:w(),createdAt:new Date().toISOString()})),A("Added to your goals")},i=n=>{let r=C().goals.find(c=>c.preset===n.key);if(!r)return;let $=()=>{v(10),f(c=>{c.goals=c.goals.filter(u=>u.preset!==n.key)}),A("Removed from your goals")};(r.ticks||[]).length||(r.entries||[]).length||r.done?_({title:"Remove goal",text:`Remove “${r.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:$}):$()},b=n=>n.type==="habit"?`${n.perWeek>=7?"Daily":n.perWeek+"× a week"} habit`:n.type==="numeric"?n.unit==="£"?`Log what you save · target £${Number(n.target).toLocaleString("en-GB")}`:n.auto==="weight"?`Target ${n.target} kg · edit to suit you`:`Target · ${n.target} ${n.unit}`:n.type==="quit"?"Linked to your quit counter":"One-off milestone";return a`
    <${T} right=${a`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${d>0?`${d} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${N.map(n=>{let r=[...z(l),...J].filter($=>$.make(l).category===n.id);return r.length?a`<${h} key=${n.id} header=${n.label}>
          ${r.map($=>{let c=$.make(l),u=e.has($.key),t=l.goals.find(s=>s.preset===$.key);return a`<div class="row tap" key=${$.key} role="button" onClick=${()=>t?$e(t.id):M({...c,preset:$.key})}>
              <span class="row-ic tinted" style=${`--c:${c.color}`}><${I} g=${c} /></span>
              <span class="row-main"><span class="row-title">${c.name}</span><span class="row-sub">${b(c)}</span></span>
              <button class="add-pill ${u?"on":""}" aria-pressed=${u} aria-label=${u?`Remove ${c.name}`:`Add ${c.name}`}
                onClick=${s=>{s.stopPropagation(),u?i($):y($)}}>${u?p.check():p.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}export{qe as a,ve as b,ye as c,$e as d,ge as e,M as f,he as g,ue as h,ke as i};
