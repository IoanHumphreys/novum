/*r1*/
import{a as it,b as v,c as G,d as I,e as W,g as ot,h as lt,i as rt,j as ct,k as Y,l as dt,m as j}from"./c-2QLDTSGM.js";import{a as H,b as nt,c as st,f as at}from"./c-A42OVMQP.js";import{d as et}from"./c-EEVTOINR.js";import{k as L,l as Z,m as tt}from"./c-SL36EOFN.js";import{c as B,d as O}from"./c-NHFSODCF.js";import{Ca as f,Ea as p,G as M,Ia as A,K as U,La as T,Oa as P,P as V,Pa as g,R as C,S as q,Ua as J,V as k,Va as N,b as S,c as Q,f as n,oa as F,ta as E}from"./c-ZR2N34PP.js";function _(){let[e,t]=S(C());return Q(()=>q(t),[]),e}var ut=20,mt=6,vt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],St=[{name:"Protein shake",icon:"cup-soda",times:["10:00","16:00"]},{name:"Creatine",icon:"pill",times:["09:00"]},{name:"Drink water",icon:"droplet",times:["10:00","13:00","16:00","19:00"]},{name:"Vitamins",icon:"pill",times:["08:00"]},{name:"Stretch",icon:"wind",times:["20:00"]},{name:"Eat a proper meal",icon:"utensils",times:["13:00"]}],Ct=["cup-soda","pill","droplet","utensils","apple","salad","coffee","zap","dumbbell","wind","bed","sun","moon","heart-pulse","sparkles"];var ht=e=>[...new Set((e||[]).filter(t=>/^\d{2}:\d{2}$/.test(t)))].sort().slice(0,mt);function At(e,t=1){let l=M(),s=0,i=1,c="",$="";return k(r=>{let d=(r.fitness.nudges||[]).find(a=>a.id===e);if(!d)return;i=I(d),c=d.name,d.log=Object.fromEntries(Object.entries(d.log||{}).filter(([a])=>a>=M(U(new Date,-40))));let m=d.log[l]||0;d.log[l]=Math.max(0,Math.min(i,m+t)),s=d.log[l];let b=d.habit&&(r.goals||[]).find(a=>a.id===d.habit&&a.type==="habit");if(b&&m>=i!=s>=i){let a=new Set(b.ticks||[]);s>=i?a.has(l)||(a.add(l),$=b.name):a.delete(l),b.ticks=[...a].sort()}}),t>0?(f(s>=i?[15,30,15]:12),$?N(`${$} ticked for today`):s>=i&&i>1&&N(`${c}: all ${i} done today`)):f(8),{done:s,goal:i}}var Xt=(e,t)=>(e.fitness?.nudges||[]).find(l=>l.name.trim().toLowerCase()===String(t||"").trim().toLowerCase());function Tt({name:e,icon:t,times:l,days:s,habit:i=""}){if((C().fitness.nudges||[]).length>=ut)return N(`You can have up to ${ut} nudges`),null;let $={id:V(),name:String(e||"").trim().slice(0,40)||"Nudge",icon:t||Nt(e),times:ht(l),days:(s||[]).filter(r=>r>=0&&r<=6),...i?{habit:i}:{},log:{}};return k(r=>{r.fitness.nudges=[...r.fitness.nudges||[],$]}),$}function Nt(e){let t=String(e||"").toLowerCase();return/shake|protein|smoothie/.test(t)?"cup-soda":/creatine|vitamin|supplement|pill|tablet|omega|magnesium|zinc/.test(t)?"pill":/water|drink|hydrat/.test(t)?"droplet":/meal|eat|lunch|dinner|breakfast|snack/.test(t)?"utensils":/stretch|mobility|yoga/.test(t)?"wind":/sleep|bed/.test(t)?"bed":/walk|steps|run/.test(t)?"footprints":/coffee|caffeine/.test(t)?"coffee":"sparkles"}function Qt({s:e}){let t=Y(e);return n`<button class="nudge-btn ai-card" aria-label=${t?`Nudges, ${t} to tick off`:"Nudges"} onClick=${()=>{f(),xt()}}>
    <span class="nudge-btn-ic">${p.bell()}</span><span>Nudges</span>${t>0&&n`<span class="nudge-count">${t>9?"9+":t}</span>`}
  </button>`}function xt(){A(e=>n`<${Dt} close=${e} />`,{tall:!0})}function Dt({close:e}){let t=_(),l=t.fitness.nudges||[],s=l.filter(a=>G(a)),i=l.filter(a=>!G(a)),c=(t.goals||[]).filter(a=>a.type==="habit"),$=ot(t),r=s.reduce((a,w)=>a+I(w)-W(w),0)+ct(t),d=Y(t),m=et()&&!t.bot?.blocked&&!(F(t.profile)!=null&&F(t.profile)<18)&&!!t.bot?.agreedAt,b=(t.fitness.routines||[]).some(a=>a.days?.length);return n`
    <${T} title="Nudges" left=${l.length?n`<button class="link" onClick=${pt}>Add</button>`:null} right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${(l.length>0||c.length>0)&&n`<p class="muted center sheet-intro">${d&&d<r?`${d} due now · ${r} left today`:r?`${r} to tick off today`:s.length||$.length?"All done for today. Nice.":"Nothing for today."}</p>`}
      ${c.length>0&&n`<${g} header="Habits" footer=${"Ticking here ticks them on Home too. Tap one to change its reminder."}>
        ${c.map(a=>n`<${Et} key=${a.id} s=${t} g=${a} off=${!$.includes(a)} />`)}
        <button class="row tap" onClick=${()=>Ht()}>
          <span class="row-ic tinted" style="--c:#8E8E93">${p.bell()}</span>
          <span class="row-main"><span class="row-title">Habit reminder</span><span class="row-sub">${t.notifyPrefs?.habits===!1?"Off":`${v(t.notifyPrefs?.habitsAt||"18:00")} · habits without their own time`}</span></span>
          <span class="row-chev">${p.chevron()}</span></button>
      <//>`}
      ${l.length?n`
        ${s.length>0&&n`<${g} header="Today">${s.map(a=>n`<${$t} key=${a.id} n=${a} />`)}<//>`}
        ${i.length>0&&n`<${g} header="Other days">${i.map(a=>n`<${$t} key=${a.id} n=${a} off />`)}<//>`}
        <button class="btn btn-tinted block" onClick=${pt}>${p.plus()} Add a Nudge</button>`:n`<${J} icon=${p.bell()} color="#5AC8FA" title=${c.length?"No nudges yet":"Nothing to remember yet"} text="Add the small things you want to keep on top of, like a protein shake twice a day. You'll get a notification at each time, and tick them off here." />
        <${ft} onPick=${a=>z(null,a)} />`}
      ${m&&n`<button class="card ai-card nudge-renu tap" onClick=${()=>{e(),Mt()}}>
        <span class="ai-k">${p.sparkle()} Set it up with Renu</span>
        <span class="nudge-renu-s">Say what you need, like “remind me to have a protein shake at 10 and 4”.</span>
      </button>`}
      <${g} header="Workouts" footer=${b?"On days you’ve planned a workout and haven’t trained yet.":"Plan workout days in This week to get these."}>
        <div class="row">
          <span class="row-ic tinted" style="--c:#30D158">${p.dumbbell()}</span>
          <span class="row-main"><span class="row-title">Planned days</span><span class="row-sub">${t.fitness.planAt?`Reminder at ${v(t.fitness.planAt)}`:"No reminder"}</span></span>
          ${t.fitness.planAt&&n`<input type="time" class="time-in" value=${t.fitness.planAt} onChange=${a=>a.target.value&&k(w=>{w.fitness.planAt=a.target.value})} />`}
          <${P} on=${!!t.fitness.planAt} label="Planned workout reminder" onChange=${a=>k(w=>{w.fitness.planAt=a?"08:00":""})} />
        </div>
      <//>
      <p class="tiny muted center">Nudges arrive as notifications when they're switched on in Profile → Notifications.</p>
    </div>`}function $t({n:e,off:t}){let l=I(e),s=W(e),i=s>=l,c=dt(e),$=t?`${j(e)}${e.times?.length?` · ${e.times.map(v).join(", ")}`:""}`:i?"Done for today":`${l>1?`${s} of ${l}`:"To do"}${c?` · next ${v(c)}`:e.times?.length?"":" · any time"}`,r=e.habit&&(C().goals||[]).find(d=>d.id===e.habit&&d.type==="habit");return n`<div class=${`row nudge-row ${i&&!t?"full":""}`}>
    <button class="nudge-main" onClick=${()=>z(e.id)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${O(e.icon)}</span>
      <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">${$}${r?` · counts towards ${r.name}`:""}</span></span>
    </button>
    ${!t&&n`<button class=${`nudge-tick ${i?"on":""}`} aria-label=${i?`${e.name} done. Tap to undo one`:`Tick off ${e.name}`}
      onClick=${()=>At(e.id,i?-1:1)}>
      ${l>1&&!i?n`<${Rt} n=${l} d=${s} />`:p.check()}
    </button>`}
  </div>`}function Et({s:e,g:t,off:l}){let s=lt(t),i=rt(e,t),c=i?`${t.remindAt?"Reminder":"With habit reminder"} · ${v(i)}`:"No reminder",$=l?`${E(t)||L(t)} · ${c}`:H(t)?`${s?"Done · ":""}${nt(t)}`:s?"Done for today":`${L(t)} · ${c}`;return n`<div class=${`row nudge-row ${s&&!l?"full":""}`}>
    <button class="nudge-main" onClick=${()=>Pt(t.id)}>
      <span class="row-ic tinted" style=${`--c:${t.color||"#3B9BFF"}`}><${B} g=${t} /></span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${$}</span></span>
    </button>
    ${!l&&(H(t)&&!s?n`<${st} g=${t} cls="in-nudges" />`:n`<button class=${`nudge-tick ${s?"on":""}`} aria-pressed=${s} aria-label=${s?`${t.name} done. Tap to undo`:`Tick off ${t.name}`}
      onClick=${()=>H(t)?at(t.id):Z(t.id)}>${p.check()}</button>`)}
  </div>`}function Pt(e){A(t=>n`<${Ot} id=${e} close=${t} />`)}function Ot({id:e,close:t}){let l=_(),s=(l.goals||[]).find(r=>r.id===e);if(!s)return null;let i=r=>k(d=>{let m=d.goals.find(b=>b.id===e);m&&(m.remindAt=r)}),c=l.notifyPrefs?.habits===!1?"":l.notifyPrefs?.habitsAt||"18:00",$=()=>{t(),import("./c-HGYGOKTM.js").then(r=>setTimeout(()=>r.openGoalEditor(s),350))};return n`<${T} title=${s.name} left=${n`<button class="link" onClick=${$}>Edit</button>`} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${g} header="Reminder" footer=${s.remindAt?"A notification at this time on the habit’s days, unless it’s ticked.":c?`Comes with your habit reminder at ${v(c)}, unless it’s ticked.`:"No reminder. Switch on its own time, or the habit reminder."}>
        <div class="row">
          <span class="row-main"><span class="row-title">Its own time</span></span>
          ${s.remindAt&&n`<input type="time" class="time-in" value=${s.remindAt} onChange=${r=>r.target.value&&i(r.target.value)} aria-label="Reminder time" />`}
          <${P} on=${!!s.remindAt} label="Its own time" onChange=${r=>{f(6),i(r?c||"18:00":"")}} />
        </div>
      <//>
      <p class="tiny muted center">${E(s)?`Set for ${E(s)}. `:""}Change its days and target with Edit.</p>
    </div>`}function Ht(){A(e=>n`<${It} close=${e} />`)}function It({close:e}){let l=_().notifyPrefs||{},s=i=>k(c=>{c.notifyPrefs={...c.notifyPrefs,...i}});return n`<${T} title="Habit reminder" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${g} footer="One notification listing the habits not ticked yet today. Habits with their own time get their own.">
        <div class="row">
          <span class="row-main"><span class="row-title">Habit reminder</span></span>
          ${l.habits!==!1&&n`<input type="time" class="time-in" value=${l.habitsAt||"18:00"} onChange=${i=>i.target.value&&s({habitsAt:i.target.value})} aria-label="Habit reminder time" />`}
          <${P} on=${l.habits!==!1} label="Habit reminder" onChange=${i=>{f(6),s({habits:i})}} />
        </div>
      <//>
    </div>`}function Rt({n:e,d:t}){let s=2*Math.PI*15,i=3,c=s/e-i;return n`<svg class="nudge-ring" viewBox="0 0 36 36" aria-hidden="true">${Array.from({length:e},($,r)=>n`<circle key=${r} cx="18" cy="18" r=${15}
    class=${r<t?"on":""} stroke-dasharray=${`${c} ${s-c}`} stroke-dashoffset=${-(r*(s/e))+s/4} />`)}<text x="18" y="22.5">${t}/${e}</text></svg>`}function ft({onPick:e}){return n`<${g} header="Ideas">
    ${St.map(t=>n`<button class="row tap" key=${t.name} onClick=${()=>e(t)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${O(t.icon)}</span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${t.times.length===1?`Once a day · ${v(t.times[0])}`:`${t.times.length} times a day`}</span></span>
      <span class="row-chev">${p.chevron()}</span></button>`)}
    <button class="row tap" onClick=${()=>e(null)}>
      <span class="row-ic tinted" style="--c:#8E8E93">${p.plus()}</span>
      <span class="row-main"><span class="row-title">Your own</span><span class="row-sub">Anything you want reminding about</span></span>
      <span class="row-chev">${p.chevron()}</span></button>
  <//>`}function pt(){A(e=>n`<${T} title="Add a nudge" left=${n`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body"><${ft} onPick=${t=>{e(),setTimeout(()=>z(null,t),350)}} /></div>`,{tall:!0})}function Mt(){try{sessionStorage.setItem("renuDraft","Remind me to ")}catch{}location.hash="#bot"}function z(e,t=null){A(l=>n`<${Ft} id=${e} tpl=${t} close=${l} />`,{tall:!0})}function Ft({id:e,tpl:t,close:l}){let s=(C().fitness.nudges||[]).find(o=>o.id===e),i=s||t||{name:"",icon:"sparkles",times:["09:00"],days:[]},[c,$]=S(i.name),[r,d]=S(i.icon||"sparkles"),[m,b]=S(i.times||[]),[a,w]=S(i.days?.length?i.days:[0,1,2,3,4,5,6]),x=(C().goals||[]).filter(o=>o.type==="habit"),[y,K]=S(x.some(o=>o.id===i.habit)?i.habit:""),X=c.trim()&&a.length,bt=()=>{if(!X)return;let o=a.length===7?[]:[...a].sort();if(s)k(u=>{let h=u.fitness.nudges.find(D=>D.id===e);h&&Object.assign(h,{name:c.trim().slice(0,40),icon:r,times:ht(m),days:o,habit:y})});else if(!Tt({name:c,icon:r,times:m,days:o,habit:y}))return;f(15),N(s?"Nudge saved":"Nudge added"),l()},gt=()=>tt({title:"Delete nudge",text:`Delete “${s.name}”? You won't be reminded any more.`,confirm:"Delete Nudge",onConfirm:()=>{l(),k(o=>{o.fitness.nudges=o.fitness.nudges.filter(u=>u.id!==e)}),N("Nudge deleted")}}),yt=(o,u)=>b(h=>h.map((D,R)=>R===o?u:D)),kt=()=>{f(),b(o=>{let u=o.length?it(o.slice().sort().pop()):360,h=Math.min(22*60,u+180);return[...o,`${String(Math.floor(h/60)).padStart(2,"0")}:${String(h%60).padStart(2,"0")}`]})},wt=o=>{f(6),w(u=>u.includes(o)?u.filter(h=>h!==o):[...u,o])};return n`
    <${T} title=${s?"Edit nudge":"New nudge"} left=${n`<button class="link" onClick=${l}>Cancel</button>`} right=${n`<button class="link b" disabled=${!X} onClick=${bt}>Save</button>`} />
    <div class="sheet-body">
      <div class="card rb-name"><input class="fx-name in-card" placeholder="e.g. Protein shake" maxlength="40" value=${c} onInput=${o=>$(o.target.value)} aria-label="Name" /></div>
      <${g} header="Icon">
        <div class="nudge-icons">${Ct.map(o=>n`<button key=${o} class=${`nudge-icon ${o===r?"on":""}`} aria-label=${o} aria-pressed=${o===r} onClick=${()=>{f(6),d(o)}}>${O(o)}</button>`)}</div>
      <//>
      <${g} header=${m.length>1?`${m.length} times a day`:"When"} footer=${m.length?"A notification at each time. Each one is a tick.":"No set time: one tick a day, whenever suits you."}>
        ${m.map((o,u)=>n`<div class="row" key=${u}>
          <span class="row-main"><span class="row-title">${m.length>1?`Time ${u+1}`:"Time"}</span></span>
          <input type="time" class="time-in" value=${o} onChange=${h=>h.target.value&&yt(u,h.target.value)} aria-label=${`Time ${u+1}`} />
          <button class="icon-btn muted" aria-label="Remove this time" onClick=${()=>{f(6),b(h=>h.filter((D,R)=>R!==u))}}>${p.trash()}</button>
        </div>`)}
        ${m.length<mt&&n`<button class="row tap" onClick=${kt}><span class="row-main"><span class="row-title nudge-add-t">${p.plus()} Add a Time</span></span></button>`}
      <//>
      <${g} header="Days" footer=${a.length?j({days:a.length===7?[]:a}):"Pick at least one day."}>
        <div class="nudge-days">${vt.map((o,u)=>n`<button key=${o} class=${`nudge-day ${a.includes(u)?"on":""}`} aria-pressed=${a.includes(u)} onClick=${()=>wt(u)}>${o[0]}</button>`)}</div>
      <//>
      ${x.length>0&&n`<${g} header="Counts towards" footer=${y?`When all of a day's ticks are done, ${x.find(o=>o.id===y)?.name} is ticked for that day too.`:"Pick a habit and finishing this nudge ticks it too."}>
        <button class=${`row tap nudge-link ${y?"":"on"}`} aria-pressed=${!y} onClick=${()=>{f(6),K("")}}>
          <span class="row-main"><span class="row-title">No habit</span></span>${!y&&n`<span class="nudge-link-ok">${p.check()}</span>`}</button>
        ${x.map(o=>n`<button key=${o.id} class=${`row tap nudge-link ${y===o.id?"on":""}`} aria-pressed=${y===o.id} onClick=${()=>{f(6),K(o.id)}}>
          <span class="row-ic tinted" style=${`--c:${o.color||"#3B9BFF"}`}><${B} g=${o} /></span>
          <span class="row-main"><span class="row-title">${o.name}</span></span>${y===o.id&&n`<span class="nudge-link-ok">${p.check()}</span>`}</button>`)}
      <//>`}
      ${s&&n`<button class="fx-discard" onClick=${gt}>Delete Nudge</button>`}
    </div>`}export{ut as a,St as b,At as c,Xt as d,Tt as e,Nt as f,Qt as g,xt as h,z as i};
