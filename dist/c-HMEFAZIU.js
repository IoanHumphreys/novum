/*r1*/
import{s as Ie}from"./c-YGYVFAY7.js";import{a as z,b as Oe,c as qe,e as Ge}from"./c-FSBEDKPK.js";import{a as Fe,c as Te,j as re,k as We,l as _,m as de}from"./c-YONXVR6D.js";import{a as le,b as H,c as P,d as De}from"./c-HD6RGJRL.js";import{Aa as fe,Ba as we,Ca as ne,Da as Se,Fa as se,G as T,Ha as w,Ja as g,K as Z,La as oe,M as be,N as W,Na as Y,P as V,Qa as B,R,Ra as Ce,Sa as O,Ta as ie,Ua as C,V as F,Wa as q,Za as Ae,_a as N,b as D,f as a,n as K,na as he,o as X,p as $e,q as ye,r as me,ra as j,ta as ee,ua as te,va as ae,wa as ge,xa as ke,za as ve}from"./c-3EOO2NLC.js";function ut({s}){let i=a`<button class="icon-btn accent" onClick=${()=>x()} aria-label="New goal">${g.plus()}</button>`;return a`<${Ce} title="Goals" right=${i}><${He} s=${s} /><//>`}function He({s}){let[i,l]=D("active"),e=s.goals.map($=>({g:$,p:ne($,s)})).filter(({p:$})=>i==="done"?$.pct>=1:i==="active"?$.pct<1:!0);return a`
    <button class="card ny-mini tap" onClick=${ue}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>

    ${s.goals.length===0?a`<${Ae} icon=${g.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${a`<div class="empty-actions"><button class="btn btn-primary" onClick=${ue}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>x()}>Create Your Own</button></div>`} />`:a`
      <div class="pad-x mb12"><${O} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${i} onChange=${l} /></div>
      ${e.length===0&&a`<p class="muted center pad">${i==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${K.map($=>{let r=e.filter(({g:o})=>o.category===$.id);return r.length?a`<${C} key=${$.id} header=${$.label}>
          ${r.map(({g:o,p})=>a`<${_e} key=${o.id} g=${o} p=${p} />`)}
        <//>`:null})}`}`}function _e({g:s,p:i}){let l=(s.ticks||[]).includes(T());return a`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>Be(s.id)}>
    <${oe} pct=${i.pct} size=${46} stroke=${5} color=${s.color}><span class="ring-emoji ring-gi" style=${`color:${s.color}`}><${P} g=${s} /></span><//>
    <span class="row-main">
      <span class="row-title">${s.name}</span>
      <span class="row-sub">${z(s)?`${Oe(s)} today`:se(s)?`Counts from ${W(j(s).start,{day:"numeric",month:"short"})}`:i.label} · ${re(s)}</span>
    </span>
    ${z(s)&&!l?a`<${qe} g=${s} />`:s.type==="habit"?a`<button class="tick ${l?"on":""}" style="--c:${s.color}" aria-pressed=${l} aria-label="Done today"
          onClick=${n=>{n.stopPropagation(),_(s.id)}}>${g.check()}</button>`:a`<span class="row-detail">${Math.round(i.pct*100)}%</span><span class="row-chev">${g.chevron()}</span>`}
  </div>`}function Be(s){Y(i=>a`<${ze} id=${s} close=${i} />`,{tall:!0})}function ze({id:s,close:i}){let l=R(),n=l.goals.find(u=>u.id===s),[e,$]=D("");if(!n)return a`<${B} title="Goal" right=${a`<button class="link b" onClick=${i}>Done</button>`} />`;let r=ne(n,l),o=X(n.category),p=T(),h=()=>de({title:"Delete goal",text:`Delete “${n.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{i(),F(u=>{u.goals=u.goals.filter(d=>d.id!==s)}),N("Goal deleted")}}),b=()=>{let u=parseFloat(e);Number.isNaN(u)||(w(12),F(d=>{let v=d.goals.find(f=>f.id===s);v.entries=[...v.entries||[],{id:V(),date:p,value:u}]}),$(""))},y=null;if(n.type==="habit"){let u=(n.ticks||[]).includes(p),d=ve(n),v=we(n),f=v.filter(S=>S.done).length,m=be(new Date),J=Array.from({length:12},(S,I)=>Z(m,-7*(11-I))),G=new Set(n.ticks||[]);y=a`
      ${z(n)&&a`<${Ge} id=${s} />`}
      <button class=${`btn block big dh-main ${u?"on":""}`} onClick=${()=>_(s)}>
        ${u?a`${g.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${d.value}</b><span>${d.unit} streak</span></div>
        ${n.perWeek>=7?a`<div><b>${fe(n)}</b><span>best streak</span></div>`:a`<div><b>${f}/${n.perWeek}</b><span>this week</span></div>`}
        <div><b>${(n.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${v.map((S,I)=>a`<button class="wd ${S.done?"on":""} ${S.key===p?"today":""}" style="--c:${n.color}"
          disabled=${S.key>p} onClick=${()=>_(s,S.key)}><span>${"MTWTFSS"[I]}</span><i>${S.done?g.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${n.color}">
          ${J.map(S=>a`<div class="heat-col">${Array.from({length:7},(I,U)=>{let M=T(Z(S,U));return a`<i class="${G.has(M)?"on":""} ${M>p?"future":""}" title=${W(M)}></i>`})}</div>`)}
        </div>
      </div>`}else if(n.type==="numeric"&&n.auto==="money")y=a`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${W(j(n).start)}.</p>`;else if(n.type==="numeric"&&n.auto==="weight")y=a`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${Ie}>Log Weight</button>`;else if(n.type==="numeric"){let u=[...n.entries||[]].reverse();y=a`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${n.mode==="level"?`New value${n.unit?" ("+n.unit+")":""}`:n.unit==="£"?"Amount you saved (£)":`Add amount${n.unit?" ("+n.unit+")":""}`}
          value=${e} onInput=${d=>$(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&b()} />
        <button class="btn sm dh-add" disabled=${e===""} onClick=${b}>${n.mode==="level"?"Log":"Add"}</button>
      </div>
      ${u.length>0&&a`<${C} header="History">
        ${u.slice(0,30).map(d=>a`<div class="row" key=${d.id}>
          <span class="row-main"><span class="row-title">${n.mode==="level"?"":"+"}${d.value}${n.unit?" "+n.unit:""}</span><span class="row-sub">${W(d.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>F(v=>{let f=v.goals.find(m=>m.id===s);f.entries=f.entries.filter(m=>m.id!==d.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}`}else if(n.type==="quit"){let u=l.quits.find(d=>d.id===n.quitId)||l.quits[0];y=a`<p class="dh-info">Linked to your ${u.label.toLowerCase()} counter. Every day you stay ${u.label} free ${n.period==="2027"?`from ${W(Se(n,u))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</p>`}else y=a`<button class=${`btn block big dh-main ${n.done?"on":""}`}
      onClick=${()=>{w(15),F(u=>{let d=u.goals.find(v=>v.id===s);d.done=!d.done,d.doneDate=d.done?p:null}),n.done||N("Milestone complete")}}>
      ${n.done?a`${g.check()} Completed`:"Mark as Complete"}</button>`;return a`
    <${B} left=${a`<button class="link" onClick=${()=>x(n)}>Edit</button>`}
      right=${a`<button class="link b" onClick=${i}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${oe} pct=${r.pct} size=${150} stroke=${8} color=${n.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${n.color}`}><${P} g=${n} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${n.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${se(n)&&a`<div class="dh-note">Counts from ${W(j(n).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${o.label} · ${We(n)} · ${re(n)}</div>
      </div>
      ${y}
      <button class="fx-discard" onClick=${h}>Delete Goal</button>
    </div>`}function x(s){Y(i=>a`<${Ze} goal=${s} close=${i} />`,{tall:!0})}var ce=[{v:"habit",t:"Habit",d:"Something you do on certain days, like the gym, water or reading",ic:"sprout"},{v:"numeric",t:"Target",d:"A number to reach, like saving £500, running 100 km or a weight",ic:"target"},{v:"milestone",t:"Milestone",d:"A one-off you tick once, like booking a trip or passing a test",ic:"mountain"},{v:"quit",t:"Stay quit",d:"Fills by itself every day you stay quit",ic:"heart-pulse"}],Je=[[/gym|workout|lift|weights|train/,"dumbbell","fitness","#30D158"],[/run|jog|5k|10k|marathon/,"footprints","fitness","#30D158"],[/cycl|bike/,"bike","fitness","#30D158"],[/swim/,"waves","fitness","#5AC8FA"],[/walk|steps|hike/,"mountain","fitness","#30D158"],[/water|hydrat/,"droplet","health","#5AC8FA"],[/sleep|bed/,"bed","health","#BF5AF2"],[/wake|early|morning/,"alarm-clock","habits","#FF9F0A"],[/weigh|\bkg\b|lose|stone/,"weight","health","#FF375F"],[/eat|veg|fruit|diet|cook|meal|protein/,"salad","health","#30D158"],[/meditat|breath|mindful|calm/,"brain","habits","#5AC8FA"],[/sav|£|money|debt|budget|spend/,"piggy-bank","money","#FFD60A"],[/read|book/,"book","study","#BF5AF2"],[/study|exam|revis|learn|course|degree/,"book-open","study","#BF5AF2"],[/language|spanish|french|welsh|german/,"languages","study","#BF5AF2"],[/writ|journal/,"pen-line","habits","#3B9BFF"],[/guitar|piano|music|sing/,"music","habits","#FF9F0A"],[/code|coding|program/,"code","study","#3B9BFF"]],Qe=s=>{let i=Je.find(([$])=>$.test(String(s||"").toLowerCase()));if(!i)return null;let[,l,n,e]=i;return{icon:l,emoji:le.find($=>$.k===l)?.e||"🎯",category:n,color:e}},Xe=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];function Le({days:s,onToggle:i,label:l}){return a`<div class="nudge-days">${"MTWTFSS".split("").map((n,e)=>a`<button key=${e} type="button" class=${`nudge-day ${s.includes(e)?"on":""}`} aria-pressed=${s.includes(e)}
    aria-label=${`${l} ${Xe[e]}`} onClick=${()=>{w(),i(e)}}>${n}</button>`)}</div>`}function Ze({goal:s={},close:i}){let l=!!s.id,n=R(),[e,$]=D(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",dailyTarget:"",dailyUnit:"",quitId:n.quits[0]?.id||"",...s})),r=t=>$(c=>({...c,...t})),[o,p]=D(l||s.type?"form":"kind"),[h,b]=D(l||!!s.preset),[y,u]=D(!1),d=t=>{let c={name:t},k=!h&&Qe(t);if(k&&Object.assign(c,k),!l&&e.type==="habit"&&!e.gym&&te(t)){let A=ae(n);Object.assign(c,{gym:!0,days:A.length<7?A:[],perWeek:A.length||3})}else!l&&!s.gym&&e.gym&&!te(t)&&Object.assign(c,{gym:!1,days:[],perWeek:7});r(c)},v=t=>{w(),b(!0),r(t)},f=e.type==="habit"&&!!e.gym,m=e.days||[],J=(n.fitness?.routines||[]).length>0,[G,S]=D(()=>m.length?"days":(e.perWeek||7)>=7?"daily":"times"),I=t=>{w(),S(t),r(t==="daily"?{perWeek:7,days:[]}:t==="times"?{perWeek:Math.min(6,e.perWeek>=7?3:e.perWeek),days:[]}:{days:m.length?m:[0,2,4],perWeek:m.length||3})},U=(t,c)=>t.includes(c)?t.filter(k=>k!==c):[...t,c].sort(),M=t=>$(c=>{let k=U(c.days||[],t);return{...c,...k.length>=7?{days:[],perWeek:7}:{days:k,perWeek:k.length||c.perWeek}}}),Ne=t=>$(c=>{let k=c.days?.length||(c.perWeek??7)<7?c.days||[]:[0,1,2,3,4,5,6],A=U(k,t),Ye=!c.name.trim()||/^gym( (\d× a week|every day))?$/i.test(c.name.trim());return{...c,days:A,perWeek:A.length,...Ye&&A.length?{name:ge(A.length)}:{}}}),E=e.auto==="weight"?"weight":e.mode==="level"?"level":e.unit==="£"?"money":"sum",Me=t=>r(t==="money"?{auto:"",unit:"£",mode:"sum"}:t==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:e.startValue===""?+(he(n.profile)||0).toFixed(1):e.startValue}:{auto:"",mode:t,unit:e.auto||e.unit==="£"?"":e.unit}),Ee=e.type!=="numeric"||e.target!==""&&!Number.isNaN(parseFloat(e.target)),[L,Re]=D(Number(s.dailyTarget)>0),Pe=e.type!=="habit"||!L||parseFloat(e.dailyTarget)>0,xe=!f||m.length>0||e.perWeek>=7,Ue=e.type!=="habit"||f||G!=="days"||m.length>0,Q=e.name.trim()&&Ee&&Pe&&xe&&Ue&&(e.period==="2027"||e.end),pe=()=>{if(!Q)return;w(15);let t={...e,name:e.name.trim(),target:e.target===""?"":parseFloat(e.target),startValue:e.startValue===""?"":parseFloat(e.startValue),dailyTarget:e.type==="habit"&&L?parseFloat(e.dailyTarget):"",dailyUnit:e.type==="habit"&&L?String(e.dailyUnit||"").trim().slice(0,12):""};e.type!=="habit"&&delete t.gym,F(c=>{if(l){let k=c.goals.findIndex(A=>A.id===s.id);k>=0&&(c.goals[k]={...c.goals[k],...t})}else c.goals.push({ticks:[],entries:[],...t,id:V(),start:T(),createdAt:new Date().toISOString()});f&&ke(c,m.length?m:[0,1,2,3,4,5,6])}),i(),N(l?"Goal updated":"Goal added")};if(o==="kind")return a`
      <${B} title="New goal" left=${a`<button class="link" onClick=${i}>Cancel</button>`} />
      <div class="sheet-body">
        <p class="muted center sheet-intro">What kind of goal is it?</p>
        <${C}>
          ${ce.filter(t=>t.v!=="quit"||n.quits.length).map(t=>a`<button key=${t.v} class="row tap goal-kind" onClick=${()=>{w(),r({type:t.v}),p("form")}}>
            <span class="row-ic tinted" style="--c:#3B9BFF">${De(t.ic)}</span>
            <span class="row-main"><span class="row-title">${t.t}</span><span class="row-sub">${t.d}</span></span>
            <span class="row-chev">${g.chevron()}</span>
          </button>`)}
        <//>
        <button class="link sm goal-kind-ideas" onClick=${()=>{i(),setTimeout(ue,350)}}>Or Pick a Ready-Made Goal</button>
      </div>`;let Ke=ce.find(t=>t.v===e.type)||ce[0],Ve=!l&&!s.type,je={habit:"Like Gym, or Read 10 pages",numeric:"Like Save for a holiday",milestone:"Like Book a trip to Rome",quit:"Like Stay smoke free"}[e.type];return a`
    <${B} title=${l?"Edit goal":f?"New gym goal":`New ${Ke.t.toLowerCase()}`}
      left=${Ve?a`<button class="link" onClick=${()=>p("kind")}>Back</button>`:a`<button class="link" onClick=${i}>Cancel</button>`}
      right=${a`<button class="link b" disabled=${!Q} onClick=${pe}>${l?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${e.color}"><${P} g=${e} /></div>
        <input class="eh-name" placeholder=${je} value=${e.name} onInput=${t=>d(t.target.value)} maxlength="60" aria-label="Goal name" />
      </div>
      ${l&&a`<div class="pad"><${O} small options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...n.quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
        value=${e.type} onChange=${t=>r({type:t})} /></div>`}

      ${f&&a`<${C} header="Training days" footer=${!m.length&&e.perWeek<7?"Pick at least one day.":J?"These are your workout days in Fitness → This week. Change them here or there and both follow. A finished workout ticks the day.":"Pick the days you’ll train. A finished workout ticks the day."}>
        <${Le} days=${m.length||e.perWeek<7?m:[0,1,2,3,4,5,6]} onToggle=${Ne} label="Train on" />
      <//>`}

      ${e.type==="habit"&&!f&&a`<${C} header="How often">
        <div class="pad"><${O} small options=${[{value:"daily",label:"Every day"},{value:"days",label:"Set days"},{value:"times",label:"Times a week"}]} value=${G} onChange=${I} /></div>
        ${G==="days"&&a`<${Le} days=${m} onToggle=${M} label="On" />`}
        ${G==="times"&&a`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">${e.perWeek}× a week</span><span class="row-sub">On any days</span></span>
          <div class="stepper" role="group" aria-label="Times a week">
            <button type="button" disabled=${e.perWeek<=1} onClick=${()=>{w(),r({perWeek:Math.max(1,e.perWeek-1)})}} aria-label="Fewer"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${e.perWeek>=6} onClick=${()=>{w(),r({perWeek:Math.min(6,e.perWeek+1)})}} aria-label="More"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
      <//>`}

      ${e.type==="habit"&&a`<${C}>
        <div class="row">
          <span class="row-main"><span class="row-title">Daily amount</span>
            <span class="row-sub">${L?"Log how much each day. Reaching it ticks the day.":"Like 2,000 ml of water or 10,000 steps"}</span></span>
          <${ie} on=${L} label="Daily amount" onChange=${t=>{w(),Re(t),t&&!e.dailyUnit&&r(/water|drink|hydrat/i.test(e.name)?{dailyUnit:"ml",dailyTarget:e.dailyTarget||2e3}:/step|walk/i.test(e.name)?{dailyUnit:"steps",dailyTarget:e.dailyTarget||1e4}:{})}} />
        </div>
        ${L&&a`<${q} label="Each day"><input type="number" inputmode="decimal" step="any" min="0" placeholder="2000" value=${e.dailyTarget} onInput=${t=>r({dailyTarget:t.target.value})} aria-label="Daily amount" /><//>
          <${q} label="Unit"><input placeholder="ml, steps, pages…" maxlength="12" value=${e.dailyUnit} onInput=${t=>r({dailyUnit:t.target.value})} aria-label="Unit" /><//>`}
        <div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${e.remindAt?m.length?"Only on its days, unless it’s ticked":e.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A reminder at a time you choose"}</span></span>
          ${e.remindAt&&a`<input type="time" class="time-in" value=${e.remindAt} onChange=${t=>t.target.value&&r({remindAt:t.target.value})} />`}
          <${ie} on=${!!e.remindAt} label="Reminder" onChange=${t=>r({remindAt:t?"18:00":""})} />
        </div>
      <//>`}

      ${e.type==="numeric"&&a`<${C} header="What are you counting?">
        <div class="pad"><${O} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
          value=${E} onChange=${Me} /></div>
        ${!e.auto&&E!=="money"&&a`<${q} label="Unit"><input placeholder="km, books, hours…" value=${e.unit} onInput=${t=>r({unit:t.target.value})} /><//>`}
        ${(E==="level"||E==="weight")&&a`<${q} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${e.startValue} onInput=${t=>r({startValue:t.target.value})} /><//>`}
        <${q} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${E==="money"?"1000":"100"} value=${e.target} onInput=${t=>r({target:t.target.value})} /><//>
      <//>`}
      ${e.type==="quit"&&a`<${C} header="Which one?"><div class="pad"><${O} options=${n.quits.map(t=>({value:t.id,label:t.label}))} value=${e.quitId} onChange=${t=>r({quitId:t})} /></div><//>`}

      <${C} header="Deadline">
        <div class="pad"><${O} options=${[{value:"2027",label:"End of 2027"},{value:"date",label:"Pick a date"}]} value=${e.period} onChange=${t=>r({period:t})} /></div>
        ${e.period==="date"&&a`<${q} label="Finish by"><input type="date" value=${e.end} min=${T()} onInput=${t=>r({end:t.target.value})} /><//>`}
      <//>

      <${C}>
        <button class="row tap" aria-expanded=${y} onClick=${()=>u(!y)}>
          <span class="row-main"><span class="row-title">Look</span><span class="row-sub">${X(e.category).label} · ${H(e)?.l||"Icon"}</span></span>
          <span class=${`row-chev goal-look-chev ${y?"open":""}`}>${g.chevron()}</span>
        </button>
        ${y&&a`
          <div class="icon-grid" style=${`--c:${e.color}`}>${le.map(t=>a`<button key=${t.k} class=${`gi-btn ${H(e)?.k===t.k?"on":""}`} aria-label=${t.l} aria-pressed=${H(e)?.k===t.k} onClick=${()=>v({icon:t.k,emoji:t.e})}>${t.s()}</button>`)}</div>
          <div class="swatches">${$e.map(t=>a`<button class=${`sw ${e.color===t?"on":""}`} style="--c:${t}" aria-label=${t} onClick=${()=>v({color:t})}></button>`)}</div>
          <div class="chip-row goal-look-cats">${K.map(t=>a`<button class=${`chip big ${e.category===t.id?"on":""}`} style="--c:${t.color}" onClick=${()=>v({category:t.id})}>${t.label}</button>`)}</div>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!Q} onClick=${pe}>${l?g.check():g.plus()} ${l?"Save Changes":"Add Goal"}</button>
    </div>`}function ue(){Y(s=>a`<${et} close=${s} />`,{tall:!0})}function et({close:s}){let i=R(),l=Math.ceil((Te-Date.now())/Fe),n=new Set(i.goals.map(o=>o.preset).filter(Boolean)),e=o=>{if(o.key==="gym"&&!ae(i).length){x({...o.make(i),preset:o.key});return}w(15),F(p=>p.goals.push({ticks:[],entries:[],...o.make(p),preset:o.key,id:V(),start:T(),createdAt:new Date().toISOString()})),N("Added to your goals")},$=o=>{let p=R().goals.find(b=>b.preset===o.key);if(!p)return;let h=()=>{w(10),F(b=>{b.goals=b.goals.filter(y=>y.preset!==o.key)}),N("Removed from your goals")};(p.ticks||[]).length||(p.entries||[]).length||p.done?de({title:"Remove goal",text:`Remove “${p.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:h}):h()},r=o=>o.type==="habit"?ee(o)?`Habit · ${ee(o)}`:`${o.perWeek>=7?"Daily":o.perWeek+"× a week"} habit`:o.type==="numeric"?o.unit==="£"?`Log what you save · target £${Number(o.target).toLocaleString("en-GB")}`:o.auto==="weight"?`Target ${o.target} kg · edit to suit you`:`Target · ${o.target} ${o.unit}`:o.type==="quit"?"Linked to your quit counter":"One-off milestone";return a`
    <${B} right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${l>0?`${l} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${K.map(o=>{let p=[...ye(i),...me].filter(h=>h.make(i).category===o.id);return p.length?a`<${C} key=${o.id} header=${o.label}>
          ${p.map(h=>{let b=h.make(i),y=n.has(h.key),u=i.goals.find(d=>d.preset===h.key);return a`<div class="row tap" key=${h.key} role="button" onClick=${()=>u?Be(u.id):x({...b,preset:h.key})}>
              <span class="row-ic tinted" style=${`--c:${b.color}`}><${P} g=${b} /></span>
              <span class="row-main"><span class="row-title">${b.name}</span><span class="row-sub">${r(b)}</span></span>
              <button class="add-pill ${y?"on":""}" aria-pressed=${y} aria-label=${y?`Remove ${b.name}`:`Add ${b.name}`}
                onClick=${d=>{d.stopPropagation(),y?$(h):e(h)}}>${y?g.check():g.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}export{ut as a,He as b,_e as c,Be as d,ze as e,x as f,Ze as g,ue as h,et as i};
