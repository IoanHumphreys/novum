/*r1*/
import{a as ct,b as C,c as W,d as I,e as Y,g as R,h as dt,i as ut,j as $t,k as pt,l as j,m as mt,n as _}from"./c-YKYFZZ54.js";import{a as D,b as it,c as ot,d as lt,g as rt}from"./c-T7AP5X76.js";import{d as at}from"./c-LVQJTHE7.js";import{k as G,l as nt,m as st}from"./c-R7CQ4T2A.js";import{c as L,d as O}from"./c-37DFHWKW.js";import{Ca as g,Ea as h,G as B,Ia as T,K as J,La as N,Oa as H,P as Z,Pa as y,R as A,S as tt,Ua as et,V as v,Va as x,b as S,c as q,f as s,oa as F,ta as P}from"./c-3EZ6POZJ.js";function z(){let[e,t]=S(A());return q(()=>tt(t),[]),e}var ht=20,gt=6,Tt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Nt=[{name:"Protein shake",icon:"cup-soda",times:["10:00","16:00"]},{name:"Creatine",icon:"pill",times:["09:00"]},{name:"Drink water",icon:"droplet",times:["10:00","13:00","16:00","19:00"]},{name:"Vitamins",icon:"pill",times:["08:00"]},{name:"Stretch",icon:"wind",times:["20:00"]},{name:"Eat a proper meal",icon:"utensils",times:["13:00"]}],xt=["cup-soda","pill","droplet","utensils","apple","salad","coffee","zap","dumbbell","wind","bed","sun","moon","heart-pulse","sparkles"];var yt=e=>[...new Set((e||[]).filter(t=>/^\d{2}:\d{2}$/.test(t)))].sort().slice(0,gt);function Dt(e,t=1){let o=B(),n=0,a=1,c="",$="",r=null,w=0;return v(p=>{let m=(p.fitness.nudges||[]).find(d=>d.id===e);if(!m)return;a=I(m),c=m.name,m.log=Object.fromEntries(Object.entries(m.log||{}).filter(([d])=>d>=B(J(new Date,-40))));let l=m.log[o]||0;m.log[o]=Math.max(0,Math.min(a,l+t)),n=m.log[o];let k=R(p.goals,m),b=k&&p.goals.find(d=>d.id===k.id);if(b&&D(b))n!==l&&(r=b.id,w=(n-l)*(Number(b.dailyTarget)/a));else if(b&&l>=a!=n>=a){let d=new Set(b.ticks||[]);n>=a?d.has(o)||(d.add(o),$=b.name):d.delete(o),b.ticks=[...d].sort()}}),r&&ot(r,w),t>0?(g(n>=a?[15,30,15]:12),$?x(`${$} ticked for today`):n>=a&&a>1&&x(`${c}: all ${a} done today`)):g(8),{done:n,goal:a}}var qt=(e,t)=>(e.fitness?.nudges||[]).find(o=>o.name.trim().toLowerCase()===String(t||"").trim().toLowerCase());function Et({name:e,icon:t,times:o,days:n,habit:a=""}){if((A().fitness.nudges||[]).length>=ht)return x(`You can have up to ${ht} nudges`),null;let $={id:Z(),name:String(e||"").trim().slice(0,40)||"Nudge",icon:t||Pt(e),times:yt(o),days:(n||[]).filter(r=>r>=0&&r<=6),...a?{habit:a}:{},log:{}};return v(r=>{r.fitness.nudges=[...r.fitness.nudges||[],$]}),$}function Pt(e){let t=String(e||"").toLowerCase();return/shake|protein|smoothie/.test(t)?"cup-soda":/creatine|vitamin|supplement|pill|tablet|omega|magnesium|zinc/.test(t)?"pill":/water|drink|hydrat/.test(t)?"droplet":/meal|eat|lunch|dinner|breakfast|snack/.test(t)?"utensils":/stretch|mobility|yoga/.test(t)?"wind":/sleep|bed/.test(t)?"bed":/walk|steps|run/.test(t)?"footprints":/coffee|caffeine/.test(t)?"coffee":"sparkles"}function Jt({s:e}){let t=j(e);return s`<button class="nudge-btn ai-card" aria-label=${t?`Nudges, ${t} to tick off`:"Nudges"} onClick=${()=>{g(),Ht()}}>
    <span class="nudge-btn-ic">${h.bell()}</span><span>Nudges</span>${t>0&&s`<span class="nudge-count">${t>9?"9+":t}</span>`}
  </button>`}function Ht(){T(e=>s`<${Ot} close=${e} />`,{tall:!0})}function Ot({close:e}){let t=z(),o=t.fitness.nudges||[],n=o.filter(l=>W(l)),a=o.filter(l=>!W(l)),c=(t.goals||[]).filter(l=>l.type==="habit"),$=dt(t),r=n.reduce((l,k)=>l+I(k)-Y(k),0)+pt(t),w=j(t),p=at()&&!t.bot?.blocked&&!(F(t.profile)!=null&&F(t.profile)<18)&&!!t.bot?.agreedAt,m=(t.fitness.routines||[]).some(l=>l.days?.length);return s`
    <${N} title="Nudges" left=${o.length?s`<button class="link" onClick=${bt}>Add</button>`:null} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${(o.length>0||c.length>0)&&s`<p class="muted center sheet-intro">${w&&w<r?`${w} due now · ${r} left today`:r?`${r} to tick off today`:n.length||$.length?"All done for today. Nice.":"Nothing for today."}</p>`}
      ${c.length>0&&s`<${y} header="Habits" footer=${"Ticking here ticks them on Home too. Tap one to change its reminder."}>
        ${c.map(l=>s`<${It} key=${l.id} s=${t} g=${l} off=${!$.includes(l)} />`)}
        <button class="row tap" onClick=${()=>Bt()}>
          <span class="row-ic tinted" style="--c:#8E8E93">${h.bell()}</span>
          <span class="row-main"><span class="row-title">Habit reminder</span><span class="row-sub">${t.notifyPrefs?.habits===!1?"Off":`${C(t.notifyPrefs?.habitsAt||"18:00")} · habits without their own time`}</span></span>
          <span class="row-chev">${h.chevron()}</span></button>
      <//>`}
      ${o.length?s`
        ${n.length>0&&s`<${y} header="Today">${n.map(l=>s`<${ft} key=${l.id} n=${l} />`)}<//>`}
        ${a.length>0&&s`<${y} header="Other days">${a.map(l=>s`<${ft} key=${l.id} n=${l} off />`)}<//>`}
        <button class="btn btn-tinted block" onClick=${bt}>${h.plus()} Add a Nudge</button>`:s`<${et} icon=${h.bell()} color="#5AC8FA" title=${c.length?"No nudges yet":"Nothing to remember yet"} text="Add the small things you want to keep on top of, like a protein shake twice a day. You'll get a notification at each time, and tick them off here." />
        <${kt} onPick=${l=>K(null,l)} />`}
      ${p&&s`<button class="card ai-card nudge-renu tap" onClick=${()=>{e(),Gt()}}>
        <span class="ai-k">${h.sparkle()} Set it up with Renu</span>
        <span class="nudge-renu-s">Say what you need, like “remind me to have a protein shake at 10 and 4”.</span>
      </button>`}
      <${y} header="Workouts" footer=${m?"On days you’ve planned a workout and haven’t trained yet.":"Plan workout days in This week to get these."}>
        <div class="row">
          <span class="row-ic tinted" style="--c:#30D158">${h.dumbbell()}</span>
          <span class="row-main"><span class="row-title">Planned days</span><span class="row-sub">${t.fitness.planAt?`Reminder at ${C(t.fitness.planAt)}`:"No reminder"}</span></span>
          ${t.fitness.planAt&&s`<input type="time" class="time-in" value=${t.fitness.planAt} onChange=${l=>l.target.value&&v(k=>{k.fitness.planAt=l.target.value})} />`}
          <${H} on=${!!t.fitness.planAt} label="Planned workout reminder" onChange=${l=>v(k=>{k.fitness.planAt=l?"08:00":""})} />
        </div>
      <//>
      <p class="tiny muted center">Nudges arrive as notifications when they're switched on in Profile → Notifications.</p>
    </div>`}function ft({n:e,off:t}){let o=I(e),n=Y(e),a=n>=o,c=mt(e),$=t?`${_(e)}${e.times?.length?` · ${e.times.map(C).join(", ")}`:""}`:a?"Done for today":`${o>1?`${n} of ${o}`:"To do"}${c?` · next ${C(c)}`:e.times?.length?"":" · any time"}`,r=R(A().goals,e);return s`<div class=${`row nudge-row ${a&&!t?"full":""}`}>
    <button class="nudge-main" onClick=${()=>K(e.id)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${O(e.icon)}</span>
      <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">${$}${r?` · counts towards ${r.name}`:""}</span></span>
    </button>
    ${!t&&s`<button class=${`nudge-tick ${a?"on":""}`} aria-label=${a?`${e.name} done. Tap to undo one`:`Tick off ${e.name}`}
      onClick=${()=>Dt(e.id,a?-1:1)}>
      ${o>1&&!a?s`<${Lt} n=${o} d=${n} />`:h.check()}
    </button>`}
  </div>`}function It({s:e,g:t,off:o}){let n=ut(t),a=$t(e,t),c=a?`${t.remindAt?"Reminder":"With habit reminder"} · ${C(a)}`:"No reminder",$=o?`${P(t)||G(t)} · ${c}`:D(t)?`${n?"Done · ":""}${it(t)}`:n?"Done for today":`${G(t)} · ${c}`;return s`<div class=${`row nudge-row ${n&&!o?"full":""}`}>
    <button class="nudge-main" onClick=${()=>Rt(t.id)}>
      <span class="row-ic tinted" style=${`--c:${t.color||"#3B9BFF"}`}><${L} g=${t} /></span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${$}</span></span>
    </button>
    ${!o&&(D(t)&&!n?s`<${lt} g=${t} cls="in-nudges" />`:s`<button class=${`nudge-tick ${n?"on":""}`} aria-pressed=${n} aria-label=${n?`${t.name} done. Tap to undo`:`Tick off ${t.name}`}
      onClick=${()=>D(t)?rt(t.id):nt(t.id)}>${h.check()}</button>`)}
  </div>`}function Rt(e){T(t=>s`<${Mt} id=${e} close=${t} />`)}function Mt({id:e,close:t}){let o=z(),n=(o.goals||[]).find(r=>r.id===e);if(!n)return null;let a=r=>v(w=>{let p=w.goals.find(m=>m.id===e);p&&(p.remindAt=r)}),c=o.notifyPrefs?.habits===!1?"":o.notifyPrefs?.habitsAt||"18:00",$=()=>{t(),import("./c-URW3P2HG.js").then(r=>setTimeout(()=>r.openGoalEditor(n),350))};return s`<${N} title=${n.name} left=${s`<button class="link" onClick=${$}>Edit</button>`} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${y} header="Reminder" footer=${n.remindAt?"A notification at this time on the habit’s days, unless it’s ticked.":c?`Comes with your habit reminder at ${C(c)}, unless it’s ticked.`:"No reminder. Switch on its own time, or the habit reminder."}>
        <div class="row">
          <span class="row-main"><span class="row-title">Its own time</span></span>
          ${n.remindAt&&s`<input type="time" class="time-in" value=${n.remindAt} onChange=${r=>r.target.value&&a(r.target.value)} aria-label="Reminder time" />`}
          <${H} on=${!!n.remindAt} label="Its own time" onChange=${r=>{g(6),a(r?c||"18:00":"")}} />
        </div>
      <//>
      <p class="tiny muted center">${P(n)?`Set for ${P(n)}. `:""}Change its days and target with Edit.</p>
    </div>`}function Bt(){T(e=>s`<${Ft} close=${e} />`)}function Ft({close:e}){let o=z().notifyPrefs||{},n=a=>v(c=>{c.notifyPrefs={...c.notifyPrefs,...a}});return s`<${N} title="Habit reminder" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${y} footer="One notification listing the habits not ticked yet today. Habits with their own time get their own.">
        <div class="row">
          <span class="row-main"><span class="row-title">Habit reminder</span></span>
          ${o.habits!==!1&&s`<input type="time" class="time-in" value=${o.habitsAt||"18:00"} onChange=${a=>a.target.value&&n({habitsAt:a.target.value})} aria-label="Habit reminder time" />`}
          <${H} on=${o.habits!==!1} label="Habit reminder" onChange=${a=>{g(6),n({habits:a})}} />
        </div>
      <//>
    </div>`}function Lt({n:e,d:t}){let n=2*Math.PI*15,a=3,c=n/e-a;return s`<svg class="nudge-ring" viewBox="0 0 36 36" aria-hidden="true">${Array.from({length:e},($,r)=>s`<circle key=${r} cx="18" cy="18" r=${15}
    class=${r<t?"on":""} stroke-dasharray=${`${c} ${n-c}`} stroke-dashoffset=${-(r*(n/e))+n/4} />`)}<text x="18" y="22.5">${t}/${e}</text></svg>`}function kt({onPick:e}){return s`<${y} header="Ideas">
    ${Nt.map(t=>s`<button class="row tap" key=${t.name} onClick=${()=>e(t)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${O(t.icon)}</span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${t.times.length===1?`Once a day · ${C(t.times[0])}`:`${t.times.length} times a day`}</span></span>
      <span class="row-chev">${h.chevron()}</span></button>`)}
    <button class="row tap" onClick=${()=>e(null)}>
      <span class="row-ic tinted" style="--c:#8E8E93">${h.plus()}</span>
      <span class="row-main"><span class="row-title">Your own</span><span class="row-sub">Anything you want reminding about</span></span>
      <span class="row-chev">${h.chevron()}</span></button>
  <//>`}function bt(){T(e=>s`<${N} title="Add a nudge" left=${s`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body"><${kt} onPick=${t=>{e(),setTimeout(()=>K(null,t),350)}} /></div>`,{tall:!0})}function Gt(){try{sessionStorage.setItem("renuDraft","Remind me to ")}catch{}location.hash="#bot"}function K(e,t=null){T(o=>s`<${Wt} id=${e} tpl=${t} close=${o} />`,{tall:!0})}function Wt({id:e,tpl:t,close:o}){let n=(A().fitness.nudges||[]).find(i=>i.id===e),a=n||t||{name:"",icon:"sparkles",times:["09:00"],days:[]},[c,$]=S(a.name),[r,w]=S(a.icon||"sparkles"),[p,m]=S(a.times||[]),[l,k]=S(a.days?.length?a.days:[0,1,2,3,4,5,6]),b=(A().goals||[]).filter(i=>i.type==="habit"),[d,X]=S(()=>R(b,{name:a.name||"",habit:a.habit})?.id||""),[Q,U]=S(!!a.habit),V=c.trim()&&l.length,wt=()=>{if(!V)return;let i=l.length===7?[]:[...l].sort();if(n)v(u=>{let f=u.fitness.nudges.find(E=>E.id===e);f&&Object.assign(f,{name:c.trim().slice(0,40),icon:r,times:yt(p),days:i,habit:Q?d||"none":""})});else if(!Et({name:c,icon:r,times:p,days:i,habit:Q?d||"none":""}))return;g(15),x(n?"Nudge saved":"Nudge added"),o()},vt=()=>st({title:"Delete nudge",text:`Delete “${n.name}”? You won't be reminded any more.`,confirm:"Delete Nudge",onConfirm:()=>{o(),v(i=>{i.fitness.nudges=i.fitness.nudges.filter(u=>u.id!==e)}),x("Nudge deleted")}}),St=(i,u)=>m(f=>f.map((E,M)=>M===i?u:E)),Ct=()=>{g(),m(i=>{let u=i.length?ct(i.slice().sort().pop()):360,f=Math.min(22*60,u+180);return[...i,`${String(Math.floor(f/60)).padStart(2,"0")}:${String(f%60).padStart(2,"0")}`]})},At=i=>{g(6),k(u=>u.includes(i)?u.filter(f=>f!==i):[...u,i])};return s`
    <${N} title=${n?"Edit nudge":"New nudge"} left=${s`<button class="link" onClick=${o}>Cancel</button>`} right=${s`<button class="link b" disabled=${!V} onClick=${wt}>Save</button>`} />
    <div class="sheet-body">
      <div class="card rb-name"><input class="fx-name in-card" placeholder="e.g. Protein shake" maxlength="40" value=${c} onInput=${i=>$(i.target.value)} aria-label="Name" /></div>
      <${y} header="Icon">
        <div class="nudge-icons">${xt.map(i=>s`<button key=${i} class=${`nudge-icon ${i===r?"on":""}`} aria-label=${i} aria-pressed=${i===r} onClick=${()=>{g(6),w(i)}}>${O(i)}</button>`)}</div>
      <//>
      <${y} header=${p.length>1?`${p.length} times a day`:"When"} footer=${p.length?"A notification at each time. Each one is a tick.":"No set time: one tick a day, whenever suits you."}>
        ${p.map((i,u)=>s`<div class="row" key=${u}>
          <span class="row-main"><span class="row-title">${p.length>1?`Time ${u+1}`:"Time"}</span></span>
          <input type="time" class="time-in" value=${i} onChange=${f=>f.target.value&&St(u,f.target.value)} aria-label=${`Time ${u+1}`} />
          <button class="icon-btn muted" aria-label="Remove this time" onClick=${()=>{g(6),m(f=>f.filter((E,M)=>M!==u))}}>${h.trash()}</button>
        </div>`)}
        ${p.length<gt&&s`<button class="row tap" onClick=${Ct}><span class="row-main"><span class="row-title nudge-add-t">${h.plus()} Add a Time</span></span></button>`}
      <//>
      <${y} header="Days" footer=${l.length?_({days:l.length===7?[]:l}):"Pick at least one day."}>
        <div class="nudge-days">${Tt.map((i,u)=>s`<button key=${i} class=${`nudge-day ${l.includes(u)?"on":""}`} aria-pressed=${l.includes(u)} onClick=${()=>At(u)}>${i[0]}</button>`)}</div>
      <//>
      ${b.length>0&&s`<${y} header="Counts towards" footer=${d?`When all of a day's ticks are done, ${b.find(i=>i.id===d)?.name} is ticked for that day too.`:"Pick a habit and finishing this nudge ticks it too."}>
        <button class=${`row tap nudge-link ${d?"":"on"}`} aria-pressed=${!d} onClick=${()=>{g(6),X(""),U(!0)}}>
          <span class="row-main"><span class="row-title">No habit</span></span>${!d&&s`<span class="nudge-link-ok">${h.check()}</span>`}</button>
        ${b.map(i=>s`<button key=${i.id} class=${`row tap nudge-link ${d===i.id?"on":""}`} aria-pressed=${d===i.id} onClick=${()=>{g(6),X(i.id),U(!0)}}>
          <span class="row-ic tinted" style=${`--c:${i.color||"#3B9BFF"}`}><${L} g=${i} /></span>
          <span class="row-main"><span class="row-title">${i.name}</span></span>${d===i.id&&s`<span class="nudge-link-ok">${h.check()}</span>`}</button>`)}
      <//>`}
      ${n&&s`<button class="fx-discard" onClick=${vt}>Delete Nudge</button>`}
    </div>`}export{ht as a,Nt as b,Dt as c,qt as d,Et as e,Pt as f,Jt as g,Ht as h,K as i};
