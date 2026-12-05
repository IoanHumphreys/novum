/*r1*/
import{s as ge}from"./c-ZSSHWULP.js";import{a as V,b as be,c as he,e as ve}from"./c-JVHWXQEO.js";import{a as pe,c as ye,j as X,k as me,l as P,m as Z}from"./c-R7CQ4T2A.js";import{a as $e,b as Q,c as N}from"./c-37DFHWKW.js";import{Aa as z,Ca as b,Ea as h,G as D,Ga as J,Ia as B,K as _,La as M,M as oe,Ma as ce,N as A,Na as E,Oa as U,P as L,Pa as w,R as W,Ra as I,Ua as ue,V as C,Va as G,b as q,f as a,n as R,na as ne,o as ee,p as te,q as ae,r as se,ra as O,ta as x,ua as le,va as ie,wa as re,xa as j,ya as de}from"./c-3EZ6POZJ.js";function Le({s}){let i=a`<button class="icon-btn accent" onClick=${()=>K()} aria-label="New goal">${h.plus()}</button>`;return a`<${ce} title="Goals" right=${i}><${Se} s=${s} /><//>`}function Se({s}){let[i,$]=q("active"),f=s.goals.map(n=>({g:n,p:j(n,s)})).filter(({p:n})=>i==="done"?n.pct>=1:i==="active"?n.pct<1:!0);return a`
    <button class="card ny-mini tap" onClick=${ke}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${h.chevron()}</span>
    </button>

    ${s.goals.length===0?a`<${ue} icon=${h.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${a`<div class="empty-actions"><button class="btn btn-primary" onClick=${ke}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>K()}>Create Your Own</button></div>`} />`:a`
      <div class="pad-x mb12"><${E} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${i} onChange=${$} /></div>
      ${f.length===0&&a`<p class="muted center pad">${i==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${R.map(n=>{let v=f.filter(({g:o})=>o.category===n.id);return v.length?a`<${w} key=${n.id} header=${n.label}>
          ${v.map(({g:o,p:r})=>a`<${Ce} key=${o.id} g=${o} p=${r} />`)}
        <//>`:null})}`}`}function Ce({g:s,p:i}){let $=(s.ticks||[]).includes(D());return a`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>fe(s.id)}>
    <${J} pct=${i.pct} size=${46} stroke=${5} color=${s.color}><span class="ring-emoji ring-gi" style=${`color:${s.color}`}><${N} g=${s} /></span><//>
    <span class="row-main">
      <span class="row-title">${s.name}</span>
      <span class="row-sub">${V(s)?`${be(s)} today`:z(s)?`Counts from ${A(O(s).start,{day:"numeric",month:"short"})}`:i.label} · ${X(s)}</span>
    </span>
    ${V(s)&&!$?a`<${he} g=${s} />`:s.type==="habit"?a`<button class="tick ${$?"on":""}" style="--c:${s.color}" aria-pressed=${$} aria-label="Done today"
          onClick=${e=>{e.stopPropagation(),P(s.id)}}>${h.check()}</button>`:a`<span class="row-detail">${Math.round(i.pct*100)}%</span><span class="row-chev">${h.chevron()}</span>`}
  </div>`}function fe(s){B(i=>a`<${Te} id=${s} close=${i} />`,{tall:!0})}function Te({id:s,close:i}){let $=W(),e=$.goals.find(d=>d.id===s),[f,n]=q("");if(!e)return a`<${M} title="Goal" right=${a`<button class="link b" onClick=${i}>Done</button>`} />`;let v=j(e,$),o=ee(e.category),r=D(),p=()=>Z({title:"Delete goal",text:`Delete “${e.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{i(),C(d=>{d.goals=d.goals.filter(l=>l.id!==s)}),G("Goal deleted")}}),y=()=>{let d=parseFloat(f);Number.isNaN(d)||(b(12),C(l=>{let k=l.goals.find(S=>S.id===s);k.entries=[...k.entries||[],{id:L(),date:r,value:d}]}),n(""))},u=null;if(e.type==="habit"){let d=(e.ticks||[]).includes(r),l=le(e),k=re(e),S=k.filter(m=>m.done).length,g=oe(new Date),Y=Array.from({length:12},(m,T)=>_(g,-7*(11-T))),H=new Set(e.ticks||[]);u=a`
      ${V(e)&&a`<${ve} id=${s} />`}
      <button class=${`btn block big dh-main ${d?"on":""}`} onClick=${()=>P(s)}>
        ${d?a`${h.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${l.value}</b><span>${l.unit} streak</span></div>
        ${e.perWeek>=7?a`<div><b>${ie(e)}</b><span>best streak</span></div>`:a`<div><b>${S}/${e.perWeek}</b><span>this week</span></div>`}
        <div><b>${(e.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${k.map((m,T)=>a`<button class="wd ${m.done?"on":""} ${m.key===r?"today":""}" style="--c:${e.color}"
          disabled=${m.key>r} onClick=${()=>P(s,m.key)}><span>${"MTWTFSS"[T]}</span><i>${m.done?h.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${e.color}">
          ${Y.map(m=>a`<div class="heat-col">${Array.from({length:7},(T,t)=>{let c=D(_(m,t));return a`<i class="${H.has(c)?"on":""} ${c>r?"future":""}" title=${A(c)}></i>`})}</div>`)}
        </div>
      </div>`}else if(e.type==="numeric"&&e.auto==="money")u=a`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${A(O(e).start)}.</p>`;else if(e.type==="numeric"&&e.auto==="weight")u=a`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${ge}>Log Weight</button>`;else if(e.type==="numeric"){let d=[...e.entries||[]].reverse();u=a`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${e.mode==="level"?`New value${e.unit?" ("+e.unit+")":""}`:e.unit==="£"?"Amount you saved (£)":`Add amount${e.unit?" ("+e.unit+")":""}`}
          value=${f} onInput=${l=>n(l.target.value)} onKeyDown=${l=>l.key==="Enter"&&y()} />
        <button class="btn sm dh-add" disabled=${f===""} onClick=${y}>${e.mode==="level"?"Log":"Add"}</button>
      </div>
      ${d.length>0&&a`<${w} header="History">
        ${d.slice(0,30).map(l=>a`<div class="row" key=${l.id}>
          <span class="row-main"><span class="row-title">${e.mode==="level"?"":"+"}${l.value}${e.unit?" "+e.unit:""}</span><span class="row-sub">${A(l.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>C(k=>{let S=k.goals.find(g=>g.id===s);S.entries=S.entries.filter(g=>g.id!==l.id)})}>${h.trash()}</button>
        </div>`)}
      <//>`}`}else if(e.type==="quit"){let d=$.quits.find(l=>l.id===e.quitId)||$.quits[0];u=a`<p class="dh-info">Linked to your ${d.label.toLowerCase()} counter. Every day you stay ${d.label} free ${e.period==="2027"?`from ${A(de(e,d))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</p>`}else u=a`<button class=${`btn block big dh-main ${e.done?"on":""}`}
      onClick=${()=>{b(15),C(d=>{let l=d.goals.find(k=>k.id===s);l.done=!l.done,l.doneDate=l.done?r:null}),e.done||G("Milestone complete")}}>
      ${e.done?a`${h.check()} Completed`:"Mark as Complete"}</button>`;return a`
    <${M} left=${a`<button class="link" onClick=${()=>K(e)}>Edit</button>`}
      right=${a`<button class="link b" onClick=${i}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${J} pct=${v.pct} size=${150} stroke=${8} color=${e.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${e.color}`}><${N} g=${e} /></span><b>${Math.round(v.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${e.name}</h2>
        <div class="dh-label">${v.label} <span class="muted">${v.sub}</span></div>
        ${z(e)&&a`<div class="dh-note">Counts from ${A(O(e).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${o.label} · ${me(e)} · ${X(e)}</div>
      </div>
      ${u}
      <button class="fx-discard" onClick=${p}>Delete Goal</button>
    </div>`}function K(s){B(i=>a`<${De} goal=${s} close=${i} />`,{tall:!0})}function De({goal:s={},close:i}){let $=!!s.id,[e,f]=q(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",dailyTarget:"",dailyUnit:"",quitId:W().quits[0]?.id||"",...s})),n=t=>f(c=>({...c,...t})),v=W(),o=e.days||[],[r,p]=q(o.length>0),y=t=>{let c=[...new Set(t)].sort();c.length===7?(n({days:[],perWeek:7}),p(!1)):n(c.length?{days:c,perWeek:c.length}:{days:[]})},u=[...new Set((v.fitness?.routines||[]).flatMap(t=>t.days||[]))].sort(),d=e.category==="fitness"||e.icon==="dumbbell",l=e.auto==="weight"?"weight":e.mode==="level"?"level":e.unit==="£"?"money":"sum",k=t=>n(t==="money"?{auto:"",unit:"£",mode:"sum"}:t==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:e.startValue===""?+(ne(v.profile)||0).toFixed(1):e.startValue}:{auto:"",mode:t,unit:e.auto||e.unit==="£"?"":e.unit}),S=e.type!=="numeric"||e.target!==""&&!Number.isNaN(parseFloat(e.target)),[g,Y]=q(Number(s.dailyTarget)>0),H=e.type!=="habit"||!g||parseFloat(e.dailyTarget)>0,m=e.name.trim()&&S&&H&&(e.period==="2027"||e.end),T=()=>{if(!m)return;b(15);let t={...e,name:e.name.trim(),target:e.target===""?"":parseFloat(e.target),startValue:e.startValue===""?"":parseFloat(e.startValue),dailyTarget:e.type==="habit"&&g?parseFloat(e.dailyTarget):"",dailyUnit:e.type==="habit"&&g?String(e.dailyUnit||"").trim().slice(0,12):""};C(c=>{if($){let F=c.goals.findIndex(we=>we.id===s.id);F>=0&&(c.goals[F]={...c.goals[F],...t})}else c.goals.push({ticks:[],entries:[],...t,id:L(),start:D(),createdAt:new Date().toISOString()})}),i(),G($?"Goal updated":"Goal added")};return a`
    <${M} title=${$?"Edit goal":"New goal"}
      left=${a`<button class="link" onClick=${i}>Cancel</button>`}
      right=${a`<button class="link b" disabled=${!m} onClick=${T}>${$?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${e.color}"><${N} g=${e} /></div>
        <input class="eh-name" placeholder="Goal name" value=${e.name} onInput=${t=>n({name:t.target.value})} maxlength="60" />
      </div>

      <${w} header="Icon">
        <div class="icon-grid" style=${`--c:${e.color}`}>${$e.map(t=>a`<button key=${t.k} class="gi-btn ${Q(e)?.k===t.k?"on":""}" aria-label=${t.l} aria-pressed=${Q(e)?.k===t.k} onClick=${()=>{b(),n({icon:t.k,emoji:t.e})}}>${t.s()}</button>`)}</div>
      <//>
      <${w} header="Colour">
        <div class="swatches">${te.map(t=>a`<button class="sw ${e.color===t?"on":""}" style="--c:${t}" aria-label=${t} onClick=${()=>{b(),n({color:t})}}></button>`)}</div>
      <//>
      <${w} header="Category">
        <div class="chip-row">${R.map(t=>a`<button class="chip big ${e.category===t.id?"on":""}" style="--c:${t.color}" onClick=${()=>{b(),n({category:t.id})}}>${t.label}</button>`)}</div>
      <//>

      <${w} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[e.type]}>
        <div class="pad"><${E} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...W().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${e.type} onChange=${t=>n({type:t})} /></div>
        ${e.type==="habit"&&a`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${e.perWeek>=7?"Every day":`${e.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${e.perWeek<=1} onClick=${()=>{b(),n({perWeek:Math.max(1,e.perWeek-1),days:[]}),p(!1)}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${e.perWeek>=7} onClick=${()=>{b(),n({perWeek:Math.min(7,e.perWeek+1),days:[]}),p(!1)}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${e.type==="habit"&&(e.perWeek<7||r)&&a`<div class="row">
          <span class="row-main"><span class="row-title">Set days</span>
            <span class="row-sub">${o.length?x({days:o})||"Every day":r?"Pick the days below":"Any days. Shows in your check-in every day"}</span></span>
          <${U} on=${r} label="Set days" onChange=${t=>{p(t),y(t?d&&u.length?u:[]:[])}} />
        </div>
        ${r&&a`<div class="nudge-days">${["M","T","W","T","F","S","S"].map((t,c)=>a`<button key=${c} type="button" class=${`nudge-day ${o.includes(c)?"on":""}`} aria-pressed=${o.includes(c)} aria-label=${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][c]} onClick=${()=>{b(),y(o.includes(c)?o.filter(F=>F!==c):[...o,c])}}>${t}</button>`)}</div>
          ${u.length>0&&x({days:u})!==x({days:o})&&a`<button type="button" class="link sm goal-plan-days" onClick=${()=>{b(),y(u)}}>Use my workout days (${x({days:u})})</button>`}`}`}
        ${e.type==="habit"&&a`<div class="row">
          <span class="row-main"><span class="row-title">Daily amount</span>
            <span class="row-sub">${g?"Log how much each day. Reaching it ticks the day.":"Like 2,000 ml of water or 10,000 steps"}</span></span>
          <${U} on=${g} label="Daily amount" onChange=${t=>{b(),Y(t),t&&!e.dailyUnit&&n(/water|drink|hydrat/i.test(e.name)?{dailyUnit:"ml",dailyTarget:e.dailyTarget||2e3}:/step|walk/i.test(e.name)?{dailyUnit:"steps",dailyTarget:e.dailyTarget||1e4}:{})}} />
        </div>
        ${g&&a`<${I} label="Each day"><input type="number" inputmode="decimal" step="any" min="0" placeholder="2000" value=${e.dailyTarget} onInput=${t=>n({dailyTarget:t.target.value})} aria-label="Daily amount" /><//>
          <${I} label="Unit"><input placeholder="ml, steps, pages…" maxlength="12" value=${e.dailyUnit} onInput=${t=>n({dailyUnit:t.target.value})} aria-label="Unit" /><//>`}`}
        ${e.type==="habit"&&a`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${e.remindAt?o.length?"Only on the days you set, unless it’s ticked":e.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${e.remindAt&&a`<input type="time" class="time-in" value=${e.remindAt} onChange=${t=>t.target.value&&n({remindAt:t.target.value})} />`}
          <${U} on=${!!e.remindAt} label="Reminder" onChange=${t=>n({remindAt:t?"18:00":""})} />
        </div>`}
        ${e.type==="numeric"&&a`
          <div class="pad"><${E} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${l} onChange=${k} /></div>
          ${!e.auto&&l!=="money"&&a`<${I} label="Unit"><input placeholder="km, books, hours…" value=${e.unit} onInput=${t=>n({unit:t.target.value})} /><//>`}
          ${(l==="level"||l==="weight")&&a`<${I} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${e.startValue} onInput=${t=>n({startValue:t.target.value})} /><//>`}
          <${I} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${l==="money"?"1000":"100"} value=${e.target} onInput=${t=>n({target:t.target.value})} /><//>
`}
        ${e.type==="quit"&&a`<div class="pad"><${E} options=${v.quits.map(t=>({value:t.id,label:`} ${t.label}`}))} value=${e.quitId} onChange=${t=>n({quitId:t})} /></div>`}
      <//>

      <${w} header="Deadline">
        <div class="pad"><${E} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${e.period} onChange=${t=>n({period:t})} /></div>
        ${e.period==="date"&&a`<${I} label="Finish by"><input type="date" value=${e.end} min=${D()} onInput=${t=>n({end:t.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!m} onClick=${T}>${$?h.check():h.plus()} ${$?"Save Changes":"Add Goal"}</button>
    </div>`}function ke(){B(s=>a`<${Ae} close=${s} />`,{tall:!0})}function Ae({close:s}){let i=W(),$=Math.ceil((ye-Date.now())/pe),e=new Set(i.goals.map(o=>o.preset).filter(Boolean)),f=o=>{b(15),C(r=>r.goals.push({ticks:[],entries:[],...o.make(r),preset:o.key,id:L(),start:D(),createdAt:new Date().toISOString()})),G("Added to your goals")},n=o=>{let r=W().goals.find(y=>y.preset===o.key);if(!r)return;let p=()=>{b(10),C(y=>{y.goals=y.goals.filter(u=>u.preset!==o.key)}),G("Removed from your goals")};(r.ticks||[]).length||(r.entries||[]).length||r.done?Z({title:"Remove goal",text:`Remove “${r.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:p}):p()},v=o=>o.type==="habit"?x(o)?`Habit · ${x(o)}`:`${o.perWeek>=7?"Daily":o.perWeek+"× a week"} habit`:o.type==="numeric"?o.unit==="£"?`Log what you save · target £${Number(o.target).toLocaleString("en-GB")}`:o.auto==="weight"?`Target ${o.target} kg · edit to suit you`:`Target · ${o.target} ${o.unit}`:o.type==="quit"?"Linked to your quit counter":"One-off milestone";return a`
    <${M} right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${$>0?`${$} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${R.map(o=>{let r=[...ae(i),...se].filter(p=>p.make(i).category===o.id);return r.length?a`<${w} key=${o.id} header=${o.label}>
          ${r.map(p=>{let y=p.make(i),u=e.has(p.key),d=i.goals.find(l=>l.preset===p.key);return a`<div class="row tap" key=${p.key} role="button" onClick=${()=>d?fe(d.id):K({...y,preset:p.key})}>
              <span class="row-ic tinted" style=${`--c:${y.color}`}><${N} g=${y} /></span>
              <span class="row-main"><span class="row-title">${y.name}</span><span class="row-sub">${v(y)}</span></span>
              <button class="add-pill ${u?"on":""}" aria-pressed=${u} aria-label=${u?`Remove ${y.name}`:`Add ${y.name}`}
                onClick=${l=>{l.stopPropagation(),u?n(p):f(p)}}>${u?h.check():h.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}export{Le as a,Se as b,Ce as c,fe as d,Te as e,K as f,De as g,ke as h,Ae as i};
