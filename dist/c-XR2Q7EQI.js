/*r1*/
import{d as K}from"./c-FANAICLH.js";import{m as G}from"./c-KWZD4ONF.js";import{d as A}from"./c-KDZGUY6L.js";import{Aa as g,Ca as $,G as v,Ga as N,Ja as x,K as Y,Ma as _,Na as h,P as F,R as C,S as L,Sa as B,Ta as w,V as b,b as k,c as W,f as a,oa as E}from"./c-JFW7XU6C.js";function le(){let[e,t]=k(C());return W(()=>L(t),[]),e}var z=20,U=6,V=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],re=[{name:"Protein shake",icon:"cup-soda",times:["10:00","16:00"]},{name:"Creatine",icon:"pill",times:["09:00"]},{name:"Drink water",icon:"droplet",times:["10:00","13:00","16:00","19:00"]},{name:"Vitamins",icon:"pill",times:["08:00"]},{name:"Stretch",icon:"wind",times:["20:00"]},{name:"Eat a proper meal",icon:"utensils",times:["13:00"]}],ce=["cup-soda","pill","droplet","utensils","apple","salad","coffee","zap","dumbbell","wind","bed","sun","moon","heart-pulse","sparkles"],de=(e=new Date)=>(e.getDay()+6)%7,q=(e=new Date)=>e.getHours()*60+e.getMinutes(),I=e=>{let[t,n]=String(e).split(":").map(Number);return(t||0)*60+(n||0)},T=e=>{let[t,n]=String(e).split(":").map(Number),s=t<12?"am":"pm",i=t%12||12;return n?`${i}:${String(n).padStart(2,"0")}${s}`:`${i}${s}`},O=(e,t=new Date)=>!e.days?.length||e.days.includes(de(t)),D=e=>Math.max(1,e.times?.length||0),P=(e,t=new Date)=>Math.min(D(e),e.log?.[v(t)]||0);function ue(e,t=new Date){if(!O(e,t))return 0;let n=e.times?.length?e.times.filter(s=>I(s)<=q(t)).length:1;return Math.max(0,n-P(e,t))}var J=(e,t=new Date)=>(e.fitness?.nudges||[]).reduce((n,s)=>n+ue(s,t),0),pe=(e,t=new Date)=>(e.times||[]).slice().sort().find(n=>I(n)>q(t)),Q=e=>!e.days?.length||e.days.length===7?"Every day":[0,1,2,3,4].every(t=>e.days.includes(t))&&e.days.length===5?"Weekdays":e.days.length===2&&e.days.includes(5)&&e.days.includes(6)?"Weekends":e.days.slice().sort().map(t=>V[t]).join(", "),Z=e=>[...new Set((e||[]).filter(t=>/^\d{2}:\d{2}$/.test(t)))].sort().slice(0,U);function $e(e,t=1){let n=v(),s=0,i=1,r="";return b(u=>{let d=(u.fitness.nudges||[]).find(y=>y.id===e);d&&(i=D(d),r=d.name,d.log=Object.fromEntries(Object.entries(d.log||{}).filter(([y])=>y>=v(Y(new Date,-40)))),d.log[n]=Math.max(0,Math.min(i,(d.log[n]||0)+t)),s=d.log[n])}),t>0?(g(s>=i?[15,30,15]:12),s>=i&&i>1&&w(`${r}: all ${i} done today`)):g(8),{done:s,goal:i}}var Ae=(e,t)=>(e.fitness?.nudges||[]).find(n=>n.name.trim().toLowerCase()===String(t||"").trim().toLowerCase());function me({name:e,icon:t,times:n,days:s}){if((C().fitness.nudges||[]).length>=z)return w(`You can have up to ${z} nudges`),null;let r={id:F(),name:String(e||"").trim().slice(0,40)||"Nudge",icon:t||ge(e),times:Z(n),days:(s||[]).filter(u=>u>=0&&u<=6),log:{}};return b(u=>{u.fitness.nudges=[...u.fitness.nudges||[],r]}),r}function ge(e){let t=String(e||"").toLowerCase();return/shake|protein|smoothie/.test(t)?"cup-soda":/creatine|vitamin|supplement|pill|tablet|omega|magnesium|zinc/.test(t)?"pill":/water|drink|hydrat/.test(t)?"droplet":/meal|eat|lunch|dinner|breakfast|snack/.test(t)?"utensils":/stretch|mobility|yoga/.test(t)?"wind":/sleep|bed/.test(t)?"bed":/walk|steps|run/.test(t)?"footprints":/coffee|caffeine/.test(t)?"coffee":"sparkles"}function Te({s:e}){let t=J(e);return a`<button class="nudge-btn ai-card" aria-label=${t?`Nudges, ${t} to tick off`:"Nudges"} onClick=${()=>{g(),fe()}}>
    <span class="nudge-btn-ic">${$.bell()}</span><span>Nudges</span>${t>0&&a`<span class="nudge-count">${t>9?"9+":t}</span>`}
  </button>`}function fe(){N(e=>a`<${he} close=${e} />`,{tall:!0})}function he({close:e}){let t=le(),n=t.fitness.nudges||[],s=n.filter(l=>O(l)),i=n.filter(l=>!O(l)),r=s.reduce((l,m)=>l+D(m)-P(m),0),u=J(t),d=K()&&!t.bot?.blocked&&!(E(t.profile)!=null&&E(t.profile)<18)&&!!t.bot?.agreedAt,y=(t.fitness.routines||[]).some(l=>l.days?.length);return a`
    <${x} title="Nudges" left=${n.length?a`<button class="link" onClick=${H}>Add</button>`:null} right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${n.length?a`
        <p class="muted center sheet-intro">${u&&u<r?`${u} due now · ${r} left today`:r?`${r} to tick off today`:s.length?"All done for today. Nice.":"Nothing for today."}</p>
        ${s.length>0&&a`<${h} header="Today">${s.map(l=>a`<${X} key=${l.id} n=${l} />`)}<//>`}
        ${i.length>0&&a`<${h} header="Other days">${i.map(l=>a`<${X} key=${l.id} n=${l} off />`)}<//>`}
        <button class="btn btn-tinted block" onClick=${H}>${$.plus()} Add a Nudge</button>`:a`<${B} icon=${$.bell()} color="#5AC8FA" title="Nothing to remember yet" text="Add the small things you want to keep on top of, like a protein shake twice a day. You'll get a notification at each time, and tick them off here." />
        <${ee} onPick=${l=>R(null,l)} />`}
      ${d&&a`<button class="card ai-card nudge-renu tap" onClick=${()=>{e(),be()}}>
        <span class="ai-k">${$.sparkle()} Set it up with Renu</span>
        <span class="nudge-renu-s">Say what you need, like “remind me to have a protein shake at 10 and 4”.</span>
      </button>`}
      <${h} header="Workouts" footer=${y?"On days you’ve planned a workout and haven’t trained yet.":"Plan workout days in This week to get these."}>
        <div class="row">
          <span class="row-ic tinted" style="--c:#30D158">${$.dumbbell()}</span>
          <span class="row-main"><span class="row-title">Planned days</span><span class="row-sub">${t.fitness.planAt?`Reminder at ${T(t.fitness.planAt)}`:"No reminder"}</span></span>
          ${t.fitness.planAt&&a`<input type="time" class="time-in" value=${t.fitness.planAt} onChange=${l=>l.target.value&&b(m=>{m.fitness.planAt=l.target.value})} />`}
          <${_} on=${!!t.fitness.planAt} label="Planned workout reminder" onChange=${l=>b(m=>{m.fitness.planAt=l?"08:00":""})} />
        </div>
      <//>
      <p class="tiny muted center">Nudges arrive as notifications when they're switched on in Profile → Notifications.</p>
    </div>`}function X({n:e,off:t}){let n=D(e),s=P(e),i=s>=n,r=pe(e),u=t?`${Q(e)}${e.times?.length?` · ${e.times.map(T).join(", ")}`:""}`:i?"Done for today":`${n>1?`${s} of ${n}`:"To do"}${r?` · next ${T(r)}`:e.times?.length?"":" · any time"}`;return a`<div class=${`row nudge-row ${i&&!t?"full":""}`}>
    <button class="nudge-main" onClick=${()=>R(e.id)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${A(e.icon)}</span>
      <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">${u}</span></span>
    </button>
    ${!t&&a`<button class=${`nudge-tick ${i?"on":""}`} aria-label=${i?`${e.name} done. Tap to undo one`:`Tick off ${e.name}`}
      onClick=${()=>$e(e.id,i?-1:1)}>
      ${n>1&&!i?a`<${ye} n=${n} d=${s} />`:$.check()}
    </button>`}
  </div>`}function ye({n:e,d:t}){let s=2*Math.PI*15,i=3,r=s/e-i;return a`<svg class="nudge-ring" viewBox="0 0 36 36" aria-hidden="true">${Array.from({length:e},(u,d)=>a`<circle key=${d} cx="18" cy="18" r=${15}
    class=${d<t?"on":""} stroke-dasharray=${`${r} ${s-r}`} stroke-dashoffset=${-(d*(s/e))+s/4} />`)}<text x="18" y="22.5">${t}/${e}</text></svg>`}function ee({onPick:e}){return a`<${h} header="Ideas">
    ${re.map(t=>a`<button class="row tap" key=${t.name} onClick=${()=>e(t)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${A(t.icon)}</span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${t.times.length===1?`Once a day · ${T(t.times[0])}`:`${t.times.length} times a day`}</span></span>
      <span class="row-chev">${$.chevron()}</span></button>`)}
    <button class="row tap" onClick=${()=>e(null)}>
      <span class="row-ic tinted" style="--c:#8E8E93">${$.plus()}</span>
      <span class="row-main"><span class="row-title">Your own</span><span class="row-sub">Anything you want reminding about</span></span>
      <span class="row-chev">${$.chevron()}</span></button>
  <//>`}function H(){N(e=>a`<${x} title="Add a nudge" left=${a`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body"><${ee} onPick=${t=>{e(),setTimeout(()=>R(null,t),350)}} /></div>`,{tall:!0})}function be(){try{sessionStorage.setItem("renuDraft","Remind me to ")}catch{}location.hash="#bot"}function R(e,t=null){N(n=>a`<${ke} id=${e} tpl=${t} close=${n} />`,{tall:!0})}function ke({id:e,tpl:t,close:n}){let s=(C().fitness.nudges||[]).find(o=>o.id===e),i=s||t||{name:"",icon:"sparkles",times:["09:00"],days:[]},[r,u]=k(i.name),[d,y]=k(i.icon||"sparkles"),[l,m]=k(i.times||[]),[f,te]=k(i.days?.length?i.days:[0,1,2,3,4,5,6]),j=r.trim()&&f.length,ne=()=>{if(!j)return;let o=f.length===7?[]:[...f].sort();if(s)b(c=>{let p=c.fitness.nudges.find(S=>S.id===e);p&&Object.assign(p,{name:r.trim().slice(0,40),icon:d,times:Z(l),days:o})});else if(!me({name:r,icon:d,times:l,days:o}))return;g(15),w(s?"Nudge saved":"Nudge added"),n()},se=()=>G({title:"Delete nudge",text:`Delete “${s.name}”? You won't be reminded any more.`,confirm:"Delete Nudge",onConfirm:()=>{n(),b(o=>{o.fitness.nudges=o.fitness.nudges.filter(c=>c.id!==e)}),w("Nudge deleted")}}),ae=(o,c)=>m(p=>p.map((S,M)=>M===o?c:S)),oe=()=>{g(),m(o=>{let c=o.length?I(o.slice().sort().pop()):360,p=Math.min(22*60,c+180);return[...o,`${String(Math.floor(p/60)).padStart(2,"0")}:${String(p%60).padStart(2,"0")}`]})},ie=o=>{g(6),te(c=>c.includes(o)?c.filter(p=>p!==o):[...c,o])};return a`
    <${x} title=${s?"Edit nudge":"New nudge"} left=${a`<button class="link" onClick=${n}>Cancel</button>`} right=${a`<button class="link b" disabled=${!j} onClick=${ne}>Save</button>`} />
    <div class="sheet-body">
      <div class="card rb-name"><input class="fx-name in-card" placeholder="e.g. Protein shake" maxlength="40" value=${r} onInput=${o=>u(o.target.value)} aria-label="Name" /></div>
      <${h} header="Icon">
        <div class="nudge-icons">${ce.map(o=>a`<button key=${o} class=${`nudge-icon ${o===d?"on":""}`} aria-label=${o} aria-pressed=${o===d} onClick=${()=>{g(6),y(o)}}>${A(o)}</button>`)}</div>
      <//>
      <${h} header=${l.length>1?`${l.length} times a day`:"When"} footer=${l.length?"A notification at each time. Each one is a tick.":"No set time: one tick a day, whenever suits you."}>
        ${l.map((o,c)=>a`<div class="row" key=${c}>
          <span class="row-main"><span class="row-title">${l.length>1?`Time ${c+1}`:"Time"}</span></span>
          <input type="time" class="time-in" value=${o} onChange=${p=>p.target.value&&ae(c,p.target.value)} aria-label=${`Time ${c+1}`} />
          <button class="icon-btn muted" aria-label="Remove this time" onClick=${()=>{g(6),m(p=>p.filter((S,M)=>M!==c))}}>${$.trash()}</button>
        </div>`)}
        ${l.length<U&&a`<button class="row tap" onClick=${oe}><span class="row-main"><span class="row-title nudge-add-t">${$.plus()} Add a Time</span></span></button>`}
      <//>
      <${h} header="Days" footer=${f.length?Q({days:f.length===7?[]:f}):"Pick at least one day."}>
        <div class="nudge-days">${V.map((o,c)=>a`<button key=${o} class=${`nudge-day ${f.includes(c)?"on":""}`} aria-pressed=${f.includes(c)} onClick=${()=>ie(c)}>${o[0]}</button>`)}</div>
      <//>
      ${s&&a`<button class="fx-discard" onClick=${se}>Delete Nudge</button>`}
    </div>`}export{z as a,re as b,T as c,O as d,D as e,P as f,ue as g,J as h,$e as i,Ae as j,me as k,ge as l,Te as m,fe as n,R as o};
