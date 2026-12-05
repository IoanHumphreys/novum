/*r1*/
import{s as Le}from"./c-TEWO7K7C.js";import{a as _,b as qe,c as Ge,e as Ie}from"./c-IKIGKNUL.js";import{a as Oe,c as Me,j as ce,k as Be,l as H,m as ue}from"./c-D3S6JCLC.js";import{a as de,b as Y,c as x,d as We}from"./c-HYSIRDJJ.js";import{Aa as Ce,Ba as Ae,Ca as oe,Da as De,Fa as ie,G as O,H as ge,Ha as S,Ja as g,K as ee,L as ke,La as le,M as te,N as M,Na as j,P as K,Qa as L,R,Ra as Fe,Sa as B,Ta as re,Ua as C,V as W,Wa as q,Za as Te,_a as N,b as F,f as a,n as U,na as ve,o as Z,p as me,q as be,r as he,ra as V,ta as ae,ua as ne,va as se,wa as fe,xa as we,za as Se}from"./c-PUCBQL4Z.js";function $t({s}){let i=a`<button class="icon-btn accent" onClick=${()=>P()} aria-label="New goal">${g.plus()}</button>`;return a`<${Fe} title="Goals" right=${i}><${ze} s=${s} /><//>`}function ze({s}){let[i,l]=F("active"),e=s.goals.map($=>({g:$,p:oe($,s)})).filter(({p:$})=>i==="done"?$.pct>=1:i==="active"?$.pct<1:!0);return a`
    <button class="card ny-mini tap" onClick=${$e}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>

    ${s.goals.length===0?a`<${Te} icon=${g.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${a`<div class="empty-actions"><button class="btn btn-primary" onClick=${$e}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>P()}>Create Your Own</button></div>`} />`:a`
      <div class="pad-x mb12"><${B} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${i} onChange=${l} /></div>
      ${e.length===0&&a`<p class="muted center pad">${i==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${U.map($=>{let r=e.filter(({g:o})=>o.category===$.id);return r.length?a`<${C} key=${$.id} header=${$.label}>
          ${r.map(({g:o,p:u})=>a`<${Je} key=${o.id} g=${o} p=${u} />`)}
        <//>`:null})}`}`}function Je({g:s,p:i}){let l=(s.ticks||[]).includes(O());return a`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>Ee(s.id)}>
    <${le} pct=${i.pct} size=${46} stroke=${5} color=${s.color}><span class="ring-emoji ring-gi" style=${`color:${s.color}`}><${x} g=${s} /></span><//>
    <span class="row-main">
      <span class="row-title">${s.name}</span>
      <span class="row-sub">${_(s)?`${qe(s)} today`:ie(s)?`Counts from ${M(V(s).start,{day:"numeric",month:"short"})}`:i.label} · ${ce(s)}</span>
    </span>
    ${_(s)&&!l?a`<${Ge} g=${s} />`:s.type==="habit"?a`<button class="tick ${l?"on":""}" style="--c:${s.color}" aria-pressed=${l} aria-label="Done today"
          onClick=${n=>{n.stopPropagation(),H(s.id)}}>${g.check()}</button>`:a`<span class="row-detail">${Math.round(i.pct*100)}%</span><span class="row-chev">${g.chevron()}</span>`}
  </div>`}function Ee(s){j(i=>a`<${Qe} id=${s} close=${i} />`,{tall:!0})}function Qe({id:s,close:i}){let l=R(),n=l.goals.find(p=>p.id===s),[e,$]=F("");if(!n)return a`<${L} title="Goal" right=${a`<button class="link b" onClick=${i}>Done</button>`} />`;let r=oe(n,l),o=Z(n.category),u=O(),h=()=>ue({title:"Delete goal",text:`Delete “${n.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{i(),W(p=>{p.goals=p.goals.filter(d=>d.id!==s)}),N("Goal deleted")}}),b=()=>{let p=parseFloat(e);Number.isNaN(p)||(S(12),W(d=>{let f=d.goals.find(w=>w.id===s);f.entries=[...f.entries||[],{id:K(),date:u,value:p}]}),$(""))},y=null;if(n.type==="habit"){let p=(n.ticks||[]).includes(u),d=Se(n),f=Ae(n),w=f.filter(k=>k.done).length,m=te(new Date),z=new Set(n.ticks||[]),G=[n.start,...n.ticks||[]].filter(Boolean).sort()[0]||u,E=Math.max(1,Math.min(12,Math.round(ke(te(ge(G)),m)/7)+1)),J=Array.from({length:E},(k,T)=>ee(m,-7*(E-1-T)));y=a`
      ${_(n)&&a`<${Ie} id=${s} />`}
      <button class=${`btn block big dh-main ${p?"on":""}`} onClick=${()=>H(s)}>
        ${p?a`${g.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${d.value}</b><span>${d.unit} streak</span></div>
        ${n.perWeek>=7?a`<div><b>${Ce(n)}</b><span>best streak</span></div>`:a`<div><b>${w}/${n.perWeek}</b><span>this week</span></div>`}
        <div><b>${(n.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${f.map((k,T)=>a`<button class="wd ${k.done?"on":""} ${k.key===u?"today":""}" style="--c:${n.color}"
          disabled=${k.key>u} onClick=${()=>H(s,k.key)}><span>${"MTWTFSS"[T]}</span><i>${k.done?g.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">${E<12?"Since you started":"Last 12 weeks"}</div>
        <div class="heat" style="--c:${n.color}">
          ${"MTWTFSS".split("").map((k,T)=>a`<b key=${"h"+T}>${k}</b>`)}
          ${J.flatMap(k=>Array.from({length:7},(T,Q)=>{let A=O(ee(k,Q));return a`<i key=${A} class="${z.has(A)?"on":""} ${A>u?"future":""}" title=${M(A)}></i>`}))}
        </div>
      </div>`}else if(n.type==="numeric"&&n.auto==="money")y=a`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${M(V(n).start)}.</p>`;else if(n.type==="numeric"&&n.auto==="weight")y=a`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${Le}>Log Weight</button>`;else if(n.type==="numeric"){let p=[...n.entries||[]].reverse();y=a`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${n.mode==="level"?`New value${n.unit?" ("+n.unit+")":""}`:n.unit==="£"?"Amount you saved (£)":`Add amount${n.unit?" ("+n.unit+")":""}`}
          value=${e} onInput=${d=>$(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&b()} />
        <button class="btn sm dh-add" disabled=${e===""} onClick=${b}>${n.mode==="level"?"Log":"Add"}</button>
      </div>
      ${p.length>0&&a`<${C} header="History">
        ${p.slice(0,30).map(d=>a`<div class="row" key=${d.id}>
          <span class="row-main"><span class="row-title">${n.mode==="level"?"":"+"}${d.value}${n.unit?" "+n.unit:""}</span><span class="row-sub">${M(d.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>W(f=>{let w=f.goals.find(m=>m.id===s);w.entries=w.entries.filter(m=>m.id!==d.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}`}else if(n.type==="quit"){let p=l.quits.find(d=>d.id===n.quitId)||l.quits[0];y=a`<p class="dh-info">Linked to your ${p.label.toLowerCase()} counter. Every day you stay ${p.label} free ${n.period==="2027"?`from ${M(De(n,p))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</p>`}else y=a`<button class=${`btn block big dh-main ${n.done?"on":""}`}
      onClick=${()=>{S(15),W(p=>{let d=p.goals.find(f=>f.id===s);d.done=!d.done,d.doneDate=d.done?u:null}),n.done||N("Milestone complete")}}>
      ${n.done?a`${g.check()} Completed`:"Mark as Complete"}</button>`;return a`
    <${L} left=${a`<button class="link" onClick=${()=>P(n)}>Edit</button>`}
      right=${a`<button class="link b" onClick=${i}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${le} pct=${r.pct} size=${150} stroke=${8} color=${n.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${n.color}`}><${x} g=${n} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${n.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${ie(n)&&a`<div class="dh-note">Counts from ${M(V(n).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${o.label} · ${Be(n)} · ${ce(n)}</div>
      </div>
      ${y}
      <button class="fx-discard" onClick=${h}>Delete Goal</button>
    </div>`}function P(s){j(i=>a`<${tt} goal=${s} close=${i} />`,{tall:!0})}var pe=[{v:"habit",t:"Habit",d:"Something you do on certain days, like the gym, water or reading",ic:"sprout"},{v:"numeric",t:"Target",d:"A number to reach, like saving £500, running 100 km or a weight",ic:"target"},{v:"milestone",t:"Milestone",d:"A one-off you tick once, like booking a trip or passing a test",ic:"mountain"},{v:"quit",t:"Stay quit",d:"Fills by itself every day you stay quit",ic:"heart-pulse"}],Xe=[[/gym|workout|lift|weights|train/,"dumbbell","fitness","#30D158"],[/run|jog|5k|10k|marathon/,"footprints","fitness","#30D158"],[/cycl|bike/,"bike","fitness","#30D158"],[/swim/,"waves","fitness","#5AC8FA"],[/walk|steps|hike/,"mountain","fitness","#30D158"],[/water|hydrat/,"droplet","health","#5AC8FA"],[/sleep|bed/,"bed","health","#BF5AF2"],[/wake|early|morning/,"alarm-clock","habits","#FF9F0A"],[/weigh|\bkg\b|lose|stone/,"weight","health","#FF375F"],[/eat|veg|fruit|diet|cook|meal|protein/,"salad","health","#30D158"],[/meditat|breath|mindful|calm/,"brain","habits","#5AC8FA"],[/sav|£|money|debt|budget|spend/,"piggy-bank","money","#FFD60A"],[/read|book/,"book","study","#BF5AF2"],[/study|exam|revis|learn|course|degree/,"book-open","study","#BF5AF2"],[/language|spanish|french|welsh|german/,"languages","study","#BF5AF2"],[/writ|journal/,"pen-line","habits","#3B9BFF"],[/guitar|piano|music|sing/,"music","habits","#FF9F0A"],[/code|coding|program/,"code","study","#3B9BFF"]],Ze=s=>{let i=Xe.find(([$])=>$.test(String(s||"").toLowerCase()));if(!i)return null;let[,l,n,e]=i;return{icon:l,emoji:de.find($=>$.k===l)?.e||"🎯",category:n,color:e}},et=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];function Ne({days:s,onToggle:i,label:l}){return a`<div class="nudge-days">${"MTWTFSS".split("").map((n,e)=>a`<button key=${e} type="button" class=${`nudge-day ${s.includes(e)?"on":""}`} aria-pressed=${s.includes(e)}
    aria-label=${`${l} ${et[e]}`} onClick=${()=>{S(),i(e)}}>${n}</button>`)}</div>`}function tt({goal:s={},close:i}){let l=!!s.id,n=R(),[e,$]=F(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",dailyTarget:"",dailyUnit:"",quitId:n.quits[0]?.id||"",...s})),r=t=>$(c=>({...c,...t})),[o,u]=F(l||s.type?"form":"kind"),[h,b]=F(l||!!s.preset),[y,p]=F(!1),d=t=>{let c={name:t},v=!h&&Ze(t);if(v&&Object.assign(c,v),!l&&e.type==="habit"&&!e.gym&&ne(t)){let D=se(n);Object.assign(c,{gym:!0,days:D.length<7?D:[],perWeek:D.length||3})}else!l&&!s.gym&&e.gym&&!ne(t)&&Object.assign(c,{gym:!1,days:[],perWeek:7});r(c)},f=t=>{S(),b(!0),r(t)},w=e.type==="habit"&&!!e.gym,m=e.days||[],z=(n.fitness?.routines||[]).length>0,[G,E]=F(()=>m.length?"days":(e.perWeek||7)>=7?"daily":"times"),J=t=>{S(),E(t),r(t==="daily"?{perWeek:7,days:[]}:t==="times"?{perWeek:Math.min(6,e.perWeek>=7?3:e.perWeek),days:[]}:{days:m.length?m:[0,2,4],perWeek:m.length||3})},k=(t,c)=>t.includes(c)?t.filter(v=>v!==c):[...t,c].sort(),T=t=>$(c=>{let v=k(c.days||[],t);return{...c,...v.length>=7?{days:[],perWeek:7}:{days:v,perWeek:v.length||c.perWeek}}}),Q=t=>$(c=>{let v=c.days?.length||(c.perWeek??7)<7?c.days||[]:[0,1,2,3,4,5,6],D=k(v,t),_e=!c.name.trim()||/^gym( (\d× a week|every day))?$/i.test(c.name.trim());return{...c,days:D,perWeek:D.length,..._e&&D.length?{name:fe(D.length)}:{}}}),A=e.auto==="weight"?"weight":e.mode==="level"?"level":e.unit==="£"?"money":"sum",Re=t=>r(t==="money"?{auto:"",unit:"£",mode:"sum"}:t==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:e.startValue===""?+(ve(n.profile)||0).toFixed(1):e.startValue}:{auto:"",mode:t,unit:e.auto||e.unit==="£"?"":e.unit}),xe=e.type!=="numeric"||e.target!==""&&!Number.isNaN(parseFloat(e.target)),[I,Pe]=F(Number(s.dailyTarget)>0),Ue=e.type!=="habit"||!I||parseFloat(e.dailyTarget)>0,Ke=!w||m.length>0||e.perWeek>=7,Ve=e.type!=="habit"||w||G!=="days"||m.length>0,X=e.name.trim()&&xe&&Ue&&Ke&&Ve&&(e.period==="2027"||e.end),ye=()=>{if(!X)return;S(15);let t={...e,name:e.name.trim(),target:e.target===""?"":parseFloat(e.target),startValue:e.startValue===""?"":parseFloat(e.startValue),dailyTarget:e.type==="habit"&&I?parseFloat(e.dailyTarget):"",dailyUnit:e.type==="habit"&&I?String(e.dailyUnit||"").trim().slice(0,12):""};e.type!=="habit"&&delete t.gym,W(c=>{if(l){let v=c.goals.findIndex(D=>D.id===s.id);v>=0&&(c.goals[v]={...c.goals[v],...t})}else c.goals.push({ticks:[],entries:[],...t,id:K(),start:O(),createdAt:new Date().toISOString()});w&&we(c,m.length?m:[0,1,2,3,4,5,6])}),i(),N(l?"Goal updated":"Goal added")};if(o==="kind")return a`
      <${L} title="New goal" left=${a`<button class="link" onClick=${i}>Cancel</button>`} />
      <div class="sheet-body">
        <p class="muted center sheet-intro">What kind of goal is it?</p>
        <${C}>
          ${pe.filter(t=>t.v!=="quit"||n.quits.length).map(t=>a`<button key=${t.v} class="row tap goal-kind" onClick=${()=>{S(),r({type:t.v}),u("form")}}>
            <span class="row-ic tinted" style="--c:#3B9BFF">${We(t.ic)}</span>
            <span class="row-main"><span class="row-title">${t.t}</span><span class="row-sub">${t.d}</span></span>
            <span class="row-chev">${g.chevron()}</span>
          </button>`)}
        <//>
        <button class="link sm goal-kind-ideas" onClick=${()=>{i(),setTimeout($e,350)}}>Or Pick a Ready-Made Goal</button>
      </div>`;let je=pe.find(t=>t.v===e.type)||pe[0],Ye=!l&&!s.type,He={habit:"Like Gym, or Read 10 pages",numeric:"Like Save for a holiday",milestone:"Like Book a trip to Rome",quit:"Like Stay smoke free"}[e.type];return a`
    <${L} title=${l?"Edit goal":w?"New gym goal":`New ${je.t.toLowerCase()}`}
      left=${Ye?a`<button class="link" onClick=${()=>u("kind")}>Back</button>`:a`<button class="link" onClick=${i}>Cancel</button>`}
      right=${a`<button class="link b" disabled=${!X} onClick=${ye}>${l?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${e.color}"><${x} g=${e} /></div>
        <input class="eh-name" placeholder=${He} value=${e.name} onInput=${t=>d(t.target.value)} maxlength="60" aria-label="Goal name" />
      </div>
      ${l&&a`<div class="pad"><${B} small options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...n.quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
        value=${e.type} onChange=${t=>r({type:t})} /></div>`}

      ${w&&a`<${C} header="Training days" footer=${!m.length&&e.perWeek<7?"Pick at least one day.":z?"These are your workout days in Fitness → This week. Change them here or there and both follow. A finished workout ticks the day.":"Pick the days you’ll train. A finished workout ticks the day."}>
        <${Ne} days=${m.length||e.perWeek<7?m:[0,1,2,3,4,5,6]} onToggle=${Q} label="Train on" />
      <//>`}

      ${e.type==="habit"&&!w&&a`<${C} header="How often">
        <div class="pad"><${B} small options=${[{value:"daily",label:"Every day"},{value:"days",label:"Set days"},{value:"times",label:"Times a week"}]} value=${G} onChange=${J} /></div>
        ${G==="days"&&a`<${Ne} days=${m} onToggle=${T} label="On" />`}
        ${G==="times"&&a`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">${e.perWeek}× a week</span><span class="row-sub">On any days</span></span>
          <div class="stepper" role="group" aria-label="Times a week">
            <button type="button" disabled=${e.perWeek<=1} onClick=${()=>{S(),r({perWeek:Math.max(1,e.perWeek-1)})}} aria-label="Fewer"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${e.perWeek>=6} onClick=${()=>{S(),r({perWeek:Math.min(6,e.perWeek+1)})}} aria-label="More"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
      <//>`}

      ${e.type==="habit"&&a`<${C}>
        <div class="row">
          <span class="row-main"><span class="row-title">Daily amount</span>
            <span class="row-sub">${I?"Log how much each day. Reaching it ticks the day.":"Like 2,000 ml of water or 10,000 steps"}</span></span>
          <${re} on=${I} label="Daily amount" onChange=${t=>{S(),Pe(t),t&&!e.dailyUnit&&r(/water|drink|hydrat/i.test(e.name)?{dailyUnit:"ml",dailyTarget:e.dailyTarget||2e3}:/step|walk/i.test(e.name)?{dailyUnit:"steps",dailyTarget:e.dailyTarget||1e4}:{})}} />
        </div>
        ${I&&a`<${q} label="Each day"><input type="number" inputmode="decimal" step="any" min="0" placeholder="2000" value=${e.dailyTarget} onInput=${t=>r({dailyTarget:t.target.value})} aria-label="Daily amount" /><//>
          <${q} label="Unit"><input placeholder="ml, steps, pages…" maxlength="12" value=${e.dailyUnit} onInput=${t=>r({dailyUnit:t.target.value})} aria-label="Unit" /><//>`}
        <div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${e.remindAt?m.length?"Only on its days, unless it’s ticked":e.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A reminder at a time you choose"}</span></span>
          ${e.remindAt&&a`<input type="time" class="time-in" value=${e.remindAt} onChange=${t=>t.target.value&&r({remindAt:t.target.value})} />`}
          <${re} on=${!!e.remindAt} label="Reminder" onChange=${t=>r({remindAt:t?"18:00":""})} />
        </div>
      <//>`}

      ${e.type==="numeric"&&a`<${C} header="What are you counting?">
        <div class="pad"><${B} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
          value=${A} onChange=${Re} /></div>
        ${!e.auto&&A!=="money"&&a`<${q} label="Unit"><input placeholder="km, books, hours…" value=${e.unit} onInput=${t=>r({unit:t.target.value})} /><//>`}
        ${(A==="level"||A==="weight")&&a`<${q} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${e.startValue} onInput=${t=>r({startValue:t.target.value})} /><//>`}
        <${q} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${A==="money"?"1000":"100"} value=${e.target} onInput=${t=>r({target:t.target.value})} /><//>
      <//>`}
      ${e.type==="quit"&&a`<${C} header="Which one?"><div class="pad"><${B} options=${n.quits.map(t=>({value:t.id,label:t.label}))} value=${e.quitId} onChange=${t=>r({quitId:t})} /></div><//>`}

      <${C} header="Deadline">
        <div class="pad"><${B} options=${[{value:"2027",label:"End of 2027"},{value:"date",label:"Pick a date"}]} value=${e.period} onChange=${t=>r({period:t})} /></div>
        ${e.period==="date"&&a`<${q} label="Finish by"><input type="date" value=${e.end} min=${O()} onInput=${t=>r({end:t.target.value})} /><//>`}
      <//>

      <${C}>
        <button class="row tap" aria-expanded=${y} onClick=${()=>p(!y)}>
          <span class="row-main"><span class="row-title">Look</span><span class="row-sub">${Z(e.category).label} · ${Y(e)?.l||"Icon"}</span></span>
          <span class=${`row-chev goal-look-chev ${y?"open":""}`}>${g.chevron()}</span>
        </button>
        ${y&&a`
          <div class="icon-grid" style=${`--c:${e.color}`}>${de.map(t=>a`<button key=${t.k} class=${`gi-btn ${Y(e)?.k===t.k?"on":""}`} aria-label=${t.l} aria-pressed=${Y(e)?.k===t.k} onClick=${()=>f({icon:t.k,emoji:t.e})}>${t.s()}</button>`)}</div>
          <div class="swatches">${me.map(t=>a`<button class=${`sw ${e.color===t?"on":""}`} style="--c:${t}" aria-label=${t} onClick=${()=>f({color:t})}></button>`)}</div>
          <div class="chip-row goal-look-cats">${U.map(t=>a`<button class=${`chip big ${e.category===t.id?"on":""}`} style="--c:${t.color}" onClick=${()=>f({category:t.id})}>${t.label}</button>`)}</div>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!X} onClick=${ye}>${l?g.check():g.plus()} ${l?"Save Changes":"Add Goal"}</button>
    </div>`}function $e(){j(s=>a`<${at} close=${s} />`,{tall:!0})}function at({close:s}){let i=R(),l=Math.ceil((Me-Date.now())/Oe),n=new Set(i.goals.map(o=>o.preset).filter(Boolean)),e=o=>{if(o.key==="gym"&&!se(i).length){P({...o.make(i),preset:o.key});return}S(15),W(u=>u.goals.push({ticks:[],entries:[],...o.make(u),preset:o.key,id:K(),start:O(),createdAt:new Date().toISOString()})),N("Added to your goals")},$=o=>{let u=R().goals.find(b=>b.preset===o.key);if(!u)return;let h=()=>{S(10),W(b=>{b.goals=b.goals.filter(y=>y.preset!==o.key)}),N("Removed from your goals")};(u.ticks||[]).length||(u.entries||[]).length||u.done?ue({title:"Remove goal",text:`Remove “${u.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:h}):h()},r=o=>o.type==="habit"?ae(o)?`Habit · ${ae(o)}`:`${o.perWeek>=7?"Daily":o.perWeek+"× a week"} habit`:o.type==="numeric"?o.unit==="£"?`Log what you save · target £${Number(o.target).toLocaleString("en-GB")}`:o.auto==="weight"?`Target ${o.target} kg · edit to suit you`:`Target · ${o.target} ${o.unit}`:o.type==="quit"?"Linked to your quit counter":"One-off milestone";return a`
    <${L} right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${l>0?`${l} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${U.map(o=>{let u=[...be(i),...he].filter(h=>h.make(i).category===o.id);return u.length?a`<${C} key=${o.id} header=${o.label}>
          ${u.map(h=>{let b=h.make(i),y=n.has(h.key),p=i.goals.find(d=>d.preset===h.key);return a`<div class="row tap" key=${h.key} role="button" onClick=${()=>p?Ee(p.id):P({...b,preset:h.key})}>
              <span class="row-ic tinted" style=${`--c:${b.color}`}><${x} g=${b} /></span>
              <span class="row-main"><span class="row-title">${b.name}</span><span class="row-sub">${r(b)}</span></span>
              <button class="add-pill ${y?"on":""}" aria-pressed=${y} aria-label=${y?`Remove ${b.name}`:`Add ${b.name}`}
                onClick=${d=>{d.stopPropagation(),y?$(h):e(h)}}>${y?g.check():g.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}export{$t as a,ze as b,Je as c,Ee as d,Qe as e,P as f,tt as g,$e as h,at as i};
