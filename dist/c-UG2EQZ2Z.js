/*r1*/
import{a as Q,b as w,c as M,d as P,e as F,g as Z,h as tt,i as et,j as nt,k as B,l as st,m as G}from"./c-2QLDTSGM.js";import{k as R,l as V,m as q}from"./c-SL36EOFN.js";import{d as J}from"./c-EEVTOINR.js";import{c as U,d as E}from"./c-NHFSODCF.js";import{Ca as f,Ea as $,G as H,Ia as S,K as _,La as C,Oa as D,P as z,Pa as b,R as N,S as K,Ua as X,V as g,Va as A,b as v,c as W,f as n,oa as I,ta as x}from"./c-ZR2N34PP.js";function L(){let[e,t]=v(N());return W(()=>K(t),[]),e}var at=20,lt=6,ht=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],ft=[{name:"Protein shake",icon:"cup-soda",times:["10:00","16:00"]},{name:"Creatine",icon:"pill",times:["09:00"]},{name:"Drink water",icon:"droplet",times:["10:00","13:00","16:00","19:00"]},{name:"Vitamins",icon:"pill",times:["08:00"]},{name:"Stretch",icon:"wind",times:["20:00"]},{name:"Eat a proper meal",icon:"utensils",times:["13:00"]}],bt=["cup-soda","pill","droplet","utensils","apple","salad","coffee","zap","dumbbell","wind","bed","sun","moon","heart-pulse","sparkles"];var rt=e=>[...new Set((e||[]).filter(t=>/^\d{2}:\d{2}$/.test(t)))].sort().slice(0,lt);function gt(e,t=1){let i=H(),s=0,a=1,r="";return g(u=>{let l=(u.fitness.nudges||[]).find(h=>h.id===e);l&&(a=P(l),r=l.name,l.log=Object.fromEntries(Object.entries(l.log||{}).filter(([h])=>h>=H(_(new Date,-40)))),l.log[i]=Math.max(0,Math.min(a,(l.log[i]||0)+t)),s=l.log[i])}),t>0?(f(s>=a?[15,30,15]:12),s>=a&&a>1&&A(`${r}: all ${a} done today`)):f(8),{done:s,goal:a}}var Gt=(e,t)=>(e.fitness?.nudges||[]).find(i=>i.name.trim().toLowerCase()===String(t||"").trim().toLowerCase());function yt({name:e,icon:t,times:i,days:s}){if((N().fitness.nudges||[]).length>=at)return A(`You can have up to ${at} nudges`),null;let r={id:z(),name:String(e||"").trim().slice(0,40)||"Nudge",icon:t||wt(e),times:rt(i),days:(s||[]).filter(u=>u>=0&&u<=6),log:{}};return g(u=>{u.fitness.nudges=[...u.fitness.nudges||[],r]}),r}function wt(e){let t=String(e||"").toLowerCase();return/shake|protein|smoothie/.test(t)?"cup-soda":/creatine|vitamin|supplement|pill|tablet|omega|magnesium|zinc/.test(t)?"pill":/water|drink|hydrat/.test(t)?"droplet":/meal|eat|lunch|dinner|breakfast|snack/.test(t)?"utensils":/stretch|mobility|yoga/.test(t)?"wind":/sleep|bed/.test(t)?"bed":/walk|steps|run/.test(t)?"footprints":/coffee|caffeine/.test(t)?"coffee":"sparkles"}function Lt({s:e}){let t=B(e);return n`<button class="nudge-btn ai-card" aria-label=${t?`Nudges, ${t} to tick off`:"Nudges"} onClick=${()=>{f(),kt()}}>
    <span class="nudge-btn-ic">${$.bell()}</span><span>Nudges</span>${t>0&&n`<span class="nudge-count">${t>9?"9+":t}</span>`}
  </button>`}function kt(){S(e=>n`<${vt} close=${e} />`,{tall:!0})}function vt({close:e}){let t=L(),i=t.fitness.nudges||[],s=i.filter(o=>M(o)),a=i.filter(o=>!M(o)),r=(t.goals||[]).filter(o=>o.type==="habit"),u=Z(t),l=s.reduce((o,y)=>o+P(y)-F(y),0)+nt(t),h=B(t),m=J()&&!t.bot?.blocked&&!(I(t.profile)!=null&&I(t.profile)<18)&&!!t.bot?.agreedAt,k=(t.fitness.routines||[]).some(o=>o.days?.length);return n`
    <${C} title="Nudges" left=${i.length?n`<button class="link" onClick=${ot}>Add</button>`:null} right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${(i.length>0||r.length>0)&&n`<p class="muted center sheet-intro">${h&&h<l?`${h} due now · ${l} left today`:l?`${l} to tick off today`:s.length||u.length?"All done for today. Nice.":"Nothing for today."}</p>`}
      ${r.length>0&&n`<${b} header="Habits" footer=${"Ticking here ticks them on Home too. Tap one to change its reminder."}>
        ${r.map(o=>n`<${St} key=${o.id} s=${t} g=${o} off=${!u.includes(o)} />`)}
        <button class="row tap" onClick=${()=>Tt()}>
          <span class="row-ic tinted" style="--c:#8E8E93">${$.bell()}</span>
          <span class="row-main"><span class="row-title">Habit reminder</span><span class="row-sub">${t.notifyPrefs?.habits===!1?"Off":`${w(t.notifyPrefs?.habitsAt||"18:00")} · habits without their own time`}</span></span>
          <span class="row-chev">${$.chevron()}</span></button>
      <//>`}
      ${i.length?n`
        ${s.length>0&&n`<${b} header="Today">${s.map(o=>n`<${it} key=${o.id} n=${o} />`)}<//>`}
        ${a.length>0&&n`<${b} header="Other days">${a.map(o=>n`<${it} key=${o.id} n=${o} off />`)}<//>`}
        <button class="btn btn-tinted block" onClick=${ot}>${$.plus()} Add a Nudge</button>`:n`<${X} icon=${$.bell()} color="#5AC8FA" title=${r.length?"No nudges yet":"Nothing to remember yet"} text="Add the small things you want to keep on top of, like a protein shake twice a day. You'll get a notification at each time, and tick them off here." />
        <${ct} onPick=${o=>Y(null,o)} />`}
      ${m&&n`<button class="card ai-card nudge-renu tap" onClick=${()=>{e(),Dt()}}>
        <span class="ai-k">${$.sparkle()} Set it up with Renu</span>
        <span class="nudge-renu-s">Say what you need, like “remind me to have a protein shake at 10 and 4”.</span>
      </button>`}
      <${b} header="Workouts" footer=${k?"On days you’ve planned a workout and haven’t trained yet.":"Plan workout days in This week to get these."}>
        <div class="row">
          <span class="row-ic tinted" style="--c:#30D158">${$.dumbbell()}</span>
          <span class="row-main"><span class="row-title">Planned days</span><span class="row-sub">${t.fitness.planAt?`Reminder at ${w(t.fitness.planAt)}`:"No reminder"}</span></span>
          ${t.fitness.planAt&&n`<input type="time" class="time-in" value=${t.fitness.planAt} onChange=${o=>o.target.value&&g(y=>{y.fitness.planAt=o.target.value})} />`}
          <${D} on=${!!t.fitness.planAt} label="Planned workout reminder" onChange=${o=>g(y=>{y.fitness.planAt=o?"08:00":""})} />
        </div>
      <//>
      <p class="tiny muted center">Nudges arrive as notifications when they're switched on in Profile → Notifications.</p>
    </div>`}function it({n:e,off:t}){let i=P(e),s=F(e),a=s>=i,r=st(e),u=t?`${G(e)}${e.times?.length?` · ${e.times.map(w).join(", ")}`:""}`:a?"Done for today":`${i>1?`${s} of ${i}`:"To do"}${r?` · next ${w(r)}`:e.times?.length?"":" · any time"}`;return n`<div class=${`row nudge-row ${a&&!t?"full":""}`}>
    <button class="nudge-main" onClick=${()=>Y(e.id)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${E(e.icon)}</span>
      <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">${u}</span></span>
    </button>
    ${!t&&n`<button class=${`nudge-tick ${a?"on":""}`} aria-label=${a?`${e.name} done. Tap to undo one`:`Tick off ${e.name}`}
      onClick=${()=>gt(e.id,a?-1:1)}>
      ${i>1&&!a?n`<${xt} n=${i} d=${s} />`:$.check()}
    </button>`}
  </div>`}function St({s:e,g:t,off:i}){let s=tt(t),a=et(e,t),r=a?`${t.remindAt?"Reminder":"With habit reminder"} · ${w(a)}`:"No reminder",u=i?`${x(t)||R(t)} · ${r}`:s?"Done for today":`${R(t)} · ${r}`;return n`<div class=${`row nudge-row ${s&&!i?"full":""}`}>
    <button class="nudge-main" onClick=${()=>Ct(t.id)}>
      <span class="row-ic tinted" style=${`--c:${t.color||"#3B9BFF"}`}><${U} g=${t} /></span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${u}</span></span>
    </button>
    ${!i&&n`<button class=${`nudge-tick ${s?"on":""}`} aria-pressed=${s} aria-label=${s?`${t.name} done. Tap to undo`:`Tick off ${t.name}`}
      onClick=${()=>V(t.id)}>${$.check()}</button>`}
  </div>`}function Ct(e){S(t=>n`<${At} id=${e} close=${t} />`)}function At({id:e,close:t}){let i=L(),s=(i.goals||[]).find(l=>l.id===e);if(!s)return null;let a=l=>g(h=>{let m=h.goals.find(k=>k.id===e);m&&(m.remindAt=l)}),r=i.notifyPrefs?.habits===!1?"":i.notifyPrefs?.habitsAt||"18:00",u=()=>{t(),import("./c-B4OOKRIB.js").then(l=>setTimeout(()=>l.openGoalEditor(s),350))};return n`<${C} title=${s.name} left=${n`<button class="link" onClick=${u}>Edit</button>`} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${b} header="Reminder" footer=${s.remindAt?"A notification at this time on the habit’s days, unless it’s ticked.":r?`Comes with your habit reminder at ${w(r)}, unless it’s ticked.`:"No reminder. Switch on its own time, or the habit reminder."}>
        <div class="row">
          <span class="row-main"><span class="row-title">Its own time</span></span>
          ${s.remindAt&&n`<input type="time" class="time-in" value=${s.remindAt} onChange=${l=>l.target.value&&a(l.target.value)} aria-label="Reminder time" />`}
          <${D} on=${!!s.remindAt} label="Its own time" onChange=${l=>{f(6),a(l?r||"18:00":"")}} />
        </div>
      <//>
      <p class="tiny muted center">${x(s)?`Set for ${x(s)}. `:""}Change its days and target with Edit.</p>
    </div>`}function Tt(){S(e=>n`<${Nt} close=${e} />`)}function Nt({close:e}){let i=L().notifyPrefs||{},s=a=>g(r=>{r.notifyPrefs={...r.notifyPrefs,...a}});return n`<${C} title="Habit reminder" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${b} footer="One notification listing the habits not ticked yet today. Habits with their own time get their own.">
        <div class="row">
          <span class="row-main"><span class="row-title">Habit reminder</span></span>
          ${i.habits!==!1&&n`<input type="time" class="time-in" value=${i.habitsAt||"18:00"} onChange=${a=>a.target.value&&s({habitsAt:a.target.value})} aria-label="Habit reminder time" />`}
          <${D} on=${i.habits!==!1} label="Habit reminder" onChange=${a=>{f(6),s({habits:a})}} />
        </div>
      <//>
    </div>`}function xt({n:e,d:t}){let s=2*Math.PI*15,a=3,r=s/e-a;return n`<svg class="nudge-ring" viewBox="0 0 36 36" aria-hidden="true">${Array.from({length:e},(u,l)=>n`<circle key=${l} cx="18" cy="18" r=${15}
    class=${l<t?"on":""} stroke-dasharray=${`${r} ${s-r}`} stroke-dashoffset=${-(l*(s/e))+s/4} />`)}<text x="18" y="22.5">${t}/${e}</text></svg>`}function ct({onPick:e}){return n`<${b} header="Ideas">
    ${ft.map(t=>n`<button class="row tap" key=${t.name} onClick=${()=>e(t)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${E(t.icon)}</span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${t.times.length===1?`Once a day · ${w(t.times[0])}`:`${t.times.length} times a day`}</span></span>
      <span class="row-chev">${$.chevron()}</span></button>`)}
    <button class="row tap" onClick=${()=>e(null)}>
      <span class="row-ic tinted" style="--c:#8E8E93">${$.plus()}</span>
      <span class="row-main"><span class="row-title">Your own</span><span class="row-sub">Anything you want reminding about</span></span>
      <span class="row-chev">${$.chevron()}</span></button>
  <//>`}function ot(){S(e=>n`<${C} title="Add a nudge" left=${n`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body"><${ct} onPick=${t=>{e(),setTimeout(()=>Y(null,t),350)}} /></div>`,{tall:!0})}function Dt(){try{sessionStorage.setItem("renuDraft","Remind me to ")}catch{}location.hash="#bot"}function Y(e,t=null){S(i=>n`<${Et} id=${e} tpl=${t} close=${i} />`,{tall:!0})}function Et({id:e,tpl:t,close:i}){let s=(N().fitness.nudges||[]).find(c=>c.id===e),a=s||t||{name:"",icon:"sparkles",times:["09:00"],days:[]},[r,u]=v(a.name),[l,h]=v(a.icon||"sparkles"),[m,k]=v(a.times||[]),[o,y]=v(a.days?.length?a.days:[0,1,2,3,4,5,6]),j=r.trim()&&o.length,dt=()=>{if(!j)return;let c=o.length===7?[]:[...o].sort();if(s)g(d=>{let p=d.fitness.nudges.find(T=>T.id===e);p&&Object.assign(p,{name:r.trim().slice(0,40),icon:l,times:rt(m),days:c})});else if(!yt({name:r,icon:l,times:m,days:c}))return;f(15),A(s?"Nudge saved":"Nudge added"),i()},ut=()=>q({title:"Delete nudge",text:`Delete “${s.name}”? You won't be reminded any more.`,confirm:"Delete Nudge",onConfirm:()=>{i(),g(c=>{c.fitness.nudges=c.fitness.nudges.filter(d=>d.id!==e)}),A("Nudge deleted")}}),$t=(c,d)=>k(p=>p.map((T,O)=>O===c?d:T)),pt=()=>{f(),k(c=>{let d=c.length?Q(c.slice().sort().pop()):360,p=Math.min(22*60,d+180);return[...c,`${String(Math.floor(p/60)).padStart(2,"0")}:${String(p%60).padStart(2,"0")}`]})},mt=c=>{f(6),y(d=>d.includes(c)?d.filter(p=>p!==c):[...d,c])};return n`
    <${C} title=${s?"Edit nudge":"New nudge"} left=${n`<button class="link" onClick=${i}>Cancel</button>`} right=${n`<button class="link b" disabled=${!j} onClick=${dt}>Save</button>`} />
    <div class="sheet-body">
      <div class="card rb-name"><input class="fx-name in-card" placeholder="e.g. Protein shake" maxlength="40" value=${r} onInput=${c=>u(c.target.value)} aria-label="Name" /></div>
      <${b} header="Icon">
        <div class="nudge-icons">${bt.map(c=>n`<button key=${c} class=${`nudge-icon ${c===l?"on":""}`} aria-label=${c} aria-pressed=${c===l} onClick=${()=>{f(6),h(c)}}>${E(c)}</button>`)}</div>
      <//>
      <${b} header=${m.length>1?`${m.length} times a day`:"When"} footer=${m.length?"A notification at each time. Each one is a tick.":"No set time: one tick a day, whenever suits you."}>
        ${m.map((c,d)=>n`<div class="row" key=${d}>
          <span class="row-main"><span class="row-title">${m.length>1?`Time ${d+1}`:"Time"}</span></span>
          <input type="time" class="time-in" value=${c} onChange=${p=>p.target.value&&$t(d,p.target.value)} aria-label=${`Time ${d+1}`} />
          <button class="icon-btn muted" aria-label="Remove this time" onClick=${()=>{f(6),k(p=>p.filter((T,O)=>O!==d))}}>${$.trash()}</button>
        </div>`)}
        ${m.length<lt&&n`<button class="row tap" onClick=${pt}><span class="row-main"><span class="row-title nudge-add-t">${$.plus()} Add a Time</span></span></button>`}
      <//>
      <${b} header="Days" footer=${o.length?G({days:o.length===7?[]:o}):"Pick at least one day."}>
        <div class="nudge-days">${ht.map((c,d)=>n`<button key=${c} class=${`nudge-day ${o.includes(d)?"on":""}`} aria-pressed=${o.includes(d)} onClick=${()=>mt(d)}>${c[0]}</button>`)}</div>
      <//>
      ${s&&n`<button class="fx-discard" onClick=${ut}>Delete Nudge</button>`}
    </div>`}export{at as a,ft as b,gt as c,Gt as d,yt as e,wt as f,Lt as g,kt as h,Y as i};
