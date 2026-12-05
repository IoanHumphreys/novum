/*r1*/
import{s as ye}from"./c-HDEMFTSX.js";import{a as ue,c as $e,j as J,k as pe,l as O,m as Q}from"./c-SL36EOFN.js";import{a as ce,b as z,c as M}from"./c-NHFSODCF.js";import{Aa as U,Ca as v,Ea as b,G as D,Ga as _,Ia as L,K as Y,La as G,M as ae,Ma as re,N as T,Na as x,Oa as j,P as R,Pa as w,R as A,Ra as E,Ua as de,V as C,Va as q,b as I,f as a,n as N,na as oe,o as X,p as Z,q as ee,r as te,ra as B,ta as W,ua as se,va as ne,wa as le,xa as H,ya as ie}from"./c-ZR2N34PP.js";function qe({s}){let r=a`<button class="icon-btn accent" onClick=${()=>P()} aria-label="New goal">${b.plus()}</button>`;return a`<${re} title="Goals" right=${r}><${ve} s=${s} /><//>`}function ve({s}){let[r,$]=I("active"),g=s.goals.map(n=>({g:n,p:H(n,s)})).filter(({p:n})=>r==="done"?n.pct>=1:r==="active"?n.pct<1:!0);return a`
    <button class="card ny-mini tap" onClick=${be}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${b.chevron()}</span>
    </button>

    ${s.goals.length===0?a`<${de} icon=${b.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${a`<div class="empty-actions"><button class="btn btn-primary" onClick=${be}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>P()}>Create Your Own</button></div>`} />`:a`
      <div class="pad-x mb12"><${x} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${r} onChange=${$} /></div>
      ${g.length===0&&a`<p class="muted center pad">${r==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${N.map(n=>{let m=g.filter(({g:o})=>o.category===n.id);return m.length?a`<${w} key=${n.id} header=${n.label}>
          ${m.map(({g:o,p:d})=>a`<${he} key=${o.id} g=${o} p=${d} />`)}
        <//>`:null})}`}`}function he({g:s,p:r}){let $=(s.ticks||[]).includes(D());return a`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>me(s.id)}>
    <${_} pct=${r.pct} size=${46} stroke=${5} color=${s.color}><span class="ring-emoji ring-gi" style=${`color:${s.color}`}><${M} g=${s} /></span><//>
    <span class="row-main">
      <span class="row-title">${s.name}</span>
      <span class="row-sub">${U(s)?`Counts from ${T(B(s).start,{day:"numeric",month:"short"})}`:r.label} · ${J(s)}</span>
    </span>
    ${s.type==="habit"?a`<button class="tick ${$?"on":""}" style="--c:${s.color}" aria-pressed=${$} aria-label="Done today"
          onClick=${e=>{e.stopPropagation(),O(s.id)}}>${b.check()}</button>`:a`<span class="row-detail">${Math.round(r.pct*100)}%</span><span class="row-chev">${b.chevron()}</span>`}
  </div>`}function me(s){L(r=>a`<${ge} id=${s} close=${r} />`,{tall:!0})}function ge({id:s,close:r}){let $=A(),e=$.goals.find(c=>c.id===s),[g,n]=I("");if(!e)return a`<${G} title="Goal" right=${a`<button class="link b" onClick=${r}>Done</button>`} />`;let m=H(e,$),o=X(e.category),d=D(),p=()=>Q({title:"Delete goal",text:`Delete “${e.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{r(),C(c=>{c.goals=c.goals.filter(l=>l.id!==s)}),q("Goal deleted")}}),y=()=>{let c=parseFloat(g);Number.isNaN(c)||(v(12),C(l=>{let h=l.goals.find(S=>S.id===s);h.entries=[...h.entries||[],{id:R(),date:d,value:c}]}),n(""))},u=null;if(e.type==="habit"){let c=(e.ticks||[]).includes(d),l=se(e),h=le(e),S=h.filter(i=>i.done).length,f=ae(new Date),F=Array.from({length:12},(i,k)=>Y(f,-7*(11-k))),t=new Set(e.ticks||[]);u=a`
      <button class=${`btn block big dh-main ${c?"on":""}`} onClick=${()=>O(s)}>
        ${c?a`${b.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${l.value}</b><span>${l.unit} streak</span></div>
        ${e.perWeek>=7?a`<div><b>${ne(e)}</b><span>best streak</span></div>`:a`<div><b>${S}/${e.perWeek}</b><span>this week</span></div>`}
        <div><b>${(e.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${h.map((i,k)=>a`<button class="wd ${i.done?"on":""} ${i.key===d?"today":""}" style="--c:${e.color}"
          disabled=${i.key>d} onClick=${()=>O(s,i.key)}><span>${"MTWTFSS"[k]}</span><i>${i.done?b.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${e.color}">
          ${F.map(i=>a`<div class="heat-col">${Array.from({length:7},(k,V)=>{let K=D(Y(i,V));return a`<i class="${t.has(K)?"on":""} ${K>d?"future":""}" title=${T(K)}></i>`})}</div>`)}
        </div>
      </div>`}else if(e.type==="numeric"&&e.auto==="money")u=a`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${T(B(e).start)}.</p>`;else if(e.type==="numeric"&&e.auto==="weight")u=a`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${ye}>Log Weight</button>`;else if(e.type==="numeric"){let c=[...e.entries||[]].reverse();u=a`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${e.mode==="level"?`New value${e.unit?" ("+e.unit+")":""}`:e.unit==="£"?"Amount you saved (£)":`Add amount${e.unit?" ("+e.unit+")":""}`}
          value=${g} onInput=${l=>n(l.target.value)} onKeyDown=${l=>l.key==="Enter"&&y()} />
        <button class="btn sm dh-add" disabled=${g===""} onClick=${y}>${e.mode==="level"?"Log":"Add"}</button>
      </div>
      ${c.length>0&&a`<${w} header="History">
        ${c.slice(0,30).map(l=>a`<div class="row" key=${l.id}>
          <span class="row-main"><span class="row-title">${e.mode==="level"?"":"+"}${l.value}${e.unit?" "+e.unit:""}</span><span class="row-sub">${T(l.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>C(h=>{let S=h.goals.find(f=>f.id===s);S.entries=S.entries.filter(f=>f.id!==l.id)})}>${b.trash()}</button>
        </div>`)}
      <//>`}`}else if(e.type==="quit"){let c=$.quits.find(l=>l.id===e.quitId)||$.quits[0];u=a`<p class="dh-info">Linked to your ${c.label.toLowerCase()} counter. Every day you stay ${c.label} free ${e.period==="2027"?`from ${T(ie(e,c))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</p>`}else u=a`<button class=${`btn block big dh-main ${e.done?"on":""}`}
      onClick=${()=>{v(15),C(c=>{let l=c.goals.find(h=>h.id===s);l.done=!l.done,l.doneDate=l.done?d:null}),e.done||q("Milestone complete")}}>
      ${e.done?a`${b.check()} Completed`:"Mark as Complete"}</button>`;return a`
    <${G} left=${a`<button class="link" onClick=${()=>P(e)}>Edit</button>`}
      right=${a`<button class="link b" onClick=${r}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${_} pct=${m.pct} size=${150} stroke=${8} color=${e.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${e.color}`}><${M} g=${e} /></span><b>${Math.round(m.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${e.name}</h2>
        <div class="dh-label">${m.label} <span class="muted">${m.sub}</span></div>
        ${U(e)&&a`<div class="dh-note">Counts from ${T(B(e).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${o.label} · ${pe(e)} · ${J(e)}</div>
      </div>
      ${u}
      <button class="fx-discard" onClick=${p}>Delete Goal</button>
    </div>`}function P(s){L(r=>a`<${ke} goal=${s} close=${r} />`,{tall:!0})}function ke({goal:s={},close:r}){let $=!!s.id,[e,g]=I(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:A().quits[0]?.id||"",...s})),n=t=>g(i=>({...i,...t})),m=A(),o=e.days||[],[d,p]=I(o.length>0),y=t=>{let i=[...new Set(t)].sort();i.length===7?(n({days:[],perWeek:7}),p(!1)):n(i.length?{days:i,perWeek:i.length}:{days:[]})},u=[...new Set((m.fitness?.routines||[]).flatMap(t=>t.days||[]))].sort(),c=e.category==="fitness"||e.icon==="dumbbell",l=e.auto==="weight"?"weight":e.mode==="level"?"level":e.unit==="£"?"money":"sum",h=t=>n(t==="money"?{auto:"",unit:"£",mode:"sum"}:t==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:e.startValue===""?+(oe(m.profile)||0).toFixed(1):e.startValue}:{auto:"",mode:t,unit:e.auto||e.unit==="£"?"":e.unit}),S=e.type!=="numeric"||e.target!==""&&!Number.isNaN(parseFloat(e.target)),f=e.name.trim()&&S&&(e.period==="2027"||e.end),F=()=>{if(!f)return;v(15);let t={...e,name:e.name.trim(),target:e.target===""?"":parseFloat(e.target),startValue:e.startValue===""?"":parseFloat(e.startValue)};C(i=>{if($){let k=i.goals.findIndex(V=>V.id===s.id);k>=0&&(i.goals[k]={...i.goals[k],...t})}else i.goals.push({ticks:[],entries:[],...t,id:R(),start:D(),createdAt:new Date().toISOString()})}),r(),q($?"Goal updated":"Goal added")};return a`
    <${G} title=${$?"Edit goal":"New goal"}
      left=${a`<button class="link" onClick=${r}>Cancel</button>`}
      right=${a`<button class="link b" disabled=${!f} onClick=${F}>${$?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${e.color}"><${M} g=${e} /></div>
        <input class="eh-name" placeholder="Goal name" value=${e.name} onInput=${t=>n({name:t.target.value})} maxlength="60" />
      </div>

      <${w} header="Icon">
        <div class="icon-grid" style=${`--c:${e.color}`}>${ce.map(t=>a`<button key=${t.k} class="gi-btn ${z(e)?.k===t.k?"on":""}" aria-label=${t.l} aria-pressed=${z(e)?.k===t.k} onClick=${()=>{v(),n({icon:t.k,emoji:t.e})}}>${t.s()}</button>`)}</div>
      <//>
      <${w} header="Colour">
        <div class="swatches">${Z.map(t=>a`<button class="sw ${e.color===t?"on":""}" style="--c:${t}" aria-label=${t} onClick=${()=>{v(),n({color:t})}}></button>`)}</div>
      <//>
      <${w} header="Category">
        <div class="chip-row">${N.map(t=>a`<button class="chip big ${e.category===t.id?"on":""}" style="--c:${t.color}" onClick=${()=>{v(),n({category:t.id})}}>${t.label}</button>`)}</div>
      <//>

      <${w} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[e.type]}>
        <div class="pad"><${x} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...A().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${e.type} onChange=${t=>n({type:t})} /></div>
        ${e.type==="habit"&&a`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${e.perWeek>=7?"Every day":`${e.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${e.perWeek<=1} onClick=${()=>{v(),n({perWeek:Math.max(1,e.perWeek-1),days:[]}),p(!1)}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${e.perWeek>=7} onClick=${()=>{v(),n({perWeek:Math.min(7,e.perWeek+1),days:[]}),p(!1)}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${e.type==="habit"&&(e.perWeek<7||d)&&a`<div class="row">
          <span class="row-main"><span class="row-title">Set days</span>
            <span class="row-sub">${o.length?W({days:o})||"Every day":d?"Pick the days below":"Any days. Shows in your check-in every day"}</span></span>
          <${j} on=${d} label="Set days" onChange=${t=>{p(t),y(t?c&&u.length?u:[]:[])}} />
        </div>
        ${d&&a`<div class="nudge-days">${["M","T","W","T","F","S","S"].map((t,i)=>a`<button key=${i} type="button" class=${`nudge-day ${o.includes(i)?"on":""}`} aria-pressed=${o.includes(i)} aria-label=${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][i]} onClick=${()=>{v(),y(o.includes(i)?o.filter(k=>k!==i):[...o,i])}}>${t}</button>`)}</div>
          ${u.length>0&&W({days:u})!==W({days:o})&&a`<button type="button" class="link sm goal-plan-days" onClick=${()=>{v(),y(u)}}>Use my workout days (${W({days:u})})</button>`}`}`}
        ${e.type==="habit"&&a`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${e.remindAt?o.length?"Only on the days you set, unless it’s ticked":e.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${e.remindAt&&a`<input type="time" class="time-in" value=${e.remindAt} onChange=${t=>t.target.value&&n({remindAt:t.target.value})} />`}
          <${j} on=${!!e.remindAt} label="Reminder" onChange=${t=>n({remindAt:t?"18:00":""})} />
        </div>`}
        ${e.type==="numeric"&&a`
          <div class="pad"><${x} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${l} onChange=${h} /></div>
          ${!e.auto&&l!=="money"&&a`<${E} label="Unit"><input placeholder="km, books, hours…" value=${e.unit} onInput=${t=>n({unit:t.target.value})} /><//>`}
          ${(l==="level"||l==="weight")&&a`<${E} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${e.startValue} onInput=${t=>n({startValue:t.target.value})} /><//>`}
          <${E} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${l==="money"?"1000":"100"} value=${e.target} onInput=${t=>n({target:t.target.value})} /><//>
`}
        ${e.type==="quit"&&a`<div class="pad"><${x} options=${m.quits.map(t=>({value:t.id,label:`} ${t.label}`}))} value=${e.quitId} onChange=${t=>n({quitId:t})} /></div>`}
      <//>

      <${w} header="Deadline">
        <div class="pad"><${x} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${e.period} onChange=${t=>n({period:t})} /></div>
        ${e.period==="date"&&a`<${E} label="Finish by"><input type="date" value=${e.end} min=${D()} onInput=${t=>n({end:t.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!f} onClick=${F}>${$?b.check():b.plus()} ${$?"Save Changes":"Add Goal"}</button>
    </div>`}function be(){L(s=>a`<${fe} close=${s} />`,{tall:!0})}function fe({close:s}){let r=A(),$=Math.ceil(($e-Date.now())/ue),e=new Set(r.goals.map(o=>o.preset).filter(Boolean)),g=o=>{v(15),C(d=>d.goals.push({ticks:[],entries:[],...o.make(d),preset:o.key,id:R(),start:D(),createdAt:new Date().toISOString()})),q("Added to your goals")},n=o=>{let d=A().goals.find(y=>y.preset===o.key);if(!d)return;let p=()=>{v(10),C(y=>{y.goals=y.goals.filter(u=>u.preset!==o.key)}),q("Removed from your goals")};(d.ticks||[]).length||(d.entries||[]).length||d.done?Q({title:"Remove goal",text:`Remove “${d.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:p}):p()},m=o=>o.type==="habit"?W(o)?`Habit · ${W(o)}`:`${o.perWeek>=7?"Daily":o.perWeek+"× a week"} habit`:o.type==="numeric"?o.unit==="£"?`Log what you save · target £${Number(o.target).toLocaleString("en-GB")}`:o.auto==="weight"?`Target ${o.target} kg · edit to suit you`:`Target · ${o.target} ${o.unit}`:o.type==="quit"?"Linked to your quit counter":"One-off milestone";return a`
    <${G} right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${$>0?`${$} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${N.map(o=>{let d=[...ee(r),...te].filter(p=>p.make(r).category===o.id);return d.length?a`<${w} key=${o.id} header=${o.label}>
          ${d.map(p=>{let y=p.make(r),u=e.has(p.key),c=r.goals.find(l=>l.preset===p.key);return a`<div class="row tap" key=${p.key} role="button" onClick=${()=>c?me(c.id):P({...y,preset:p.key})}>
              <span class="row-ic tinted" style=${`--c:${y.color}`}><${M} g=${y} /></span>
              <span class="row-main"><span class="row-title">${y.name}</span><span class="row-sub">${m(y)}</span></span>
              <button class="add-pill ${u?"on":""}" aria-pressed=${u} aria-label=${u?`Remove ${y.name}`:`Add ${y.name}`}
                onClick=${l=>{l.stopPropagation(),u?n(p):g(p)}}>${u?b.check():b.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}export{qe as a,ve as b,he as c,me as d,ge as e,P as f,ke as g,be as h,fe as i};
