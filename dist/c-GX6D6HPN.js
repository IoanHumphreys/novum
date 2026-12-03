/*r1*/
import{a as X,b as v,c as M,d as x,e as I,g as P,h as U,i as R}from"./c-YII7KIHD.js";import{m as z}from"./c-KWZD4ONF.js";import{d as K}from"./c-FANAICLH.js";import{d as T}from"./c-KDZGUY6L.js";import{Aa as g,Ca as $,G as E,Ga as A,Ja as N,K as L,Ma as G,Na as h,P as _,R as C,S as B,Sa as W,Ta as w,V as y,b as k,c as F,f as n,oa as O}from"./c-JFW7XU6C.js";function ie(){let[t,e]=k(C());return F(()=>B(e),[]),t}var V=20,J=6,le=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],re=[{name:"Protein shake",icon:"cup-soda",times:["10:00","16:00"]},{name:"Creatine",icon:"pill",times:["09:00"]},{name:"Drink water",icon:"droplet",times:["10:00","13:00","16:00","19:00"]},{name:"Vitamins",icon:"pill",times:["08:00"]},{name:"Stretch",icon:"wind",times:["20:00"]},{name:"Eat a proper meal",icon:"utensils",times:["13:00"]}],ce=["cup-soda","pill","droplet","utensils","apple","salad","coffee","zap","dumbbell","wind","bed","sun","moon","heart-pulse","sparkles"];var Q=t=>[...new Set((t||[]).filter(e=>/^\d{2}:\d{2}$/.test(e)))].sort().slice(0,J);function de(t,e=1){let l=E(),o=0,i=1,r="";return y(u=>{let d=(u.fitness.nudges||[]).find(b=>b.id===t);d&&(i=x(d),r=d.name,d.log=Object.fromEntries(Object.entries(d.log||{}).filter(([b])=>b>=E(L(new Date,-40)))),d.log[l]=Math.max(0,Math.min(i,(d.log[l]||0)+e)),o=d.log[l])}),e>0?(g(o>=i?[15,30,15]:12),o>=i&&i>1&&w(`${r}: all ${i} done today`)):g(8),{done:o,goal:i}}var Ne=(t,e)=>(t.fitness?.nudges||[]).find(l=>l.name.trim().toLowerCase()===String(e||"").trim().toLowerCase());function ue({name:t,icon:e,times:l,days:o}){if((C().fitness.nudges||[]).length>=V)return w(`You can have up to ${V} nudges`),null;let r={id:_(),name:String(t||"").trim().slice(0,40)||"Nudge",icon:e||pe(t),times:Q(l),days:(o||[]).filter(u=>u>=0&&u<=6),log:{}};return y(u=>{u.fitness.nudges=[...u.fitness.nudges||[],r]}),r}function pe(t){let e=String(t||"").toLowerCase();return/shake|protein|smoothie/.test(e)?"cup-soda":/creatine|vitamin|supplement|pill|tablet|omega|magnesium|zinc/.test(e)?"pill":/water|drink|hydrat/.test(e)?"droplet":/meal|eat|lunch|dinner|breakfast|snack/.test(e)?"utensils":/stretch|mobility|yoga/.test(e)?"wind":/sleep|bed/.test(e)?"bed":/walk|steps|run/.test(e)?"footprints":/coffee|caffeine/.test(e)?"coffee":"sparkles"}function Te({s:t}){let e=P(t);return n`<button class="nudge-btn ai-card" aria-label=${e?`Nudges, ${e} to tick off`:"Nudges"} onClick=${()=>{g(),$e()}}>
    <span class="nudge-btn-ic">${$.bell()}</span><span>Nudges</span>${e>0&&n`<span class="nudge-count">${e>9?"9+":e}</span>`}
  </button>`}function $e(){A(t=>n`<${me} close=${t} />`,{tall:!0})}function me({close:t}){let e=ie(),l=e.fitness.nudges||[],o=l.filter(a=>M(a)),i=l.filter(a=>!M(a)),r=o.reduce((a,m)=>a+x(m)-I(m),0),u=P(e),d=K()&&!e.bot?.blocked&&!(O(e.profile)!=null&&O(e.profile)<18)&&!!e.bot?.agreedAt,b=(e.fitness.routines||[]).some(a=>a.days?.length);return n`
    <${N} title="Nudges" left=${l.length?n`<button class="link" onClick=${H}>Add</button>`:null} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${l.length?n`
        <p class="muted center sheet-intro">${u&&u<r?`${u} due now · ${r} left today`:r?`${r} to tick off today`:o.length?"All done for today. Nice.":"Nothing for today."}</p>
        ${o.length>0&&n`<${h} header="Today">${o.map(a=>n`<${q} key=${a.id} n=${a} />`)}<//>`}
        ${i.length>0&&n`<${h} header="Other days">${i.map(a=>n`<${q} key=${a.id} n=${a} off />`)}<//>`}
        <button class="btn btn-tinted block" onClick=${H}>${$.plus()} Add a Nudge</button>`:n`<${W} icon=${$.bell()} color="#5AC8FA" title="Nothing to remember yet" text="Add the small things you want to keep on top of, like a protein shake twice a day. You'll get a notification at each time, and tick them off here." />
        <${Z} onPick=${a=>Y(null,a)} />`}
      ${d&&n`<button class="card ai-card nudge-renu tap" onClick=${()=>{t(),fe()}}>
        <span class="ai-k">${$.sparkle()} Set it up with Renu</span>
        <span class="nudge-renu-s">Say what you need, like “remind me to have a protein shake at 10 and 4”.</span>
      </button>`}
      <${h} header="Workouts" footer=${b?"On days you’ve planned a workout and haven’t trained yet.":"Plan workout days in This week to get these."}>
        <div class="row">
          <span class="row-ic tinted" style="--c:#30D158">${$.dumbbell()}</span>
          <span class="row-main"><span class="row-title">Planned days</span><span class="row-sub">${e.fitness.planAt?`Reminder at ${v(e.fitness.planAt)}`:"No reminder"}</span></span>
          ${e.fitness.planAt&&n`<input type="time" class="time-in" value=${e.fitness.planAt} onChange=${a=>a.target.value&&y(m=>{m.fitness.planAt=a.target.value})} />`}
          <${G} on=${!!e.fitness.planAt} label="Planned workout reminder" onChange=${a=>y(m=>{m.fitness.planAt=a?"08:00":""})} />
        </div>
      <//>
      <p class="tiny muted center">Nudges arrive as notifications when they're switched on in Profile → Notifications.</p>
    </div>`}function q({n:t,off:e}){let l=x(t),o=I(t),i=o>=l,r=U(t),u=e?`${R(t)}${t.times?.length?` · ${t.times.map(v).join(", ")}`:""}`:i?"Done for today":`${l>1?`${o} of ${l}`:"To do"}${r?` · next ${v(r)}`:t.times?.length?"":" · any time"}`;return n`<div class=${`row nudge-row ${i&&!e?"full":""}`}>
    <button class="nudge-main" onClick=${()=>Y(t.id)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${T(t.icon)}</span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${u}</span></span>
    </button>
    ${!e&&n`<button class=${`nudge-tick ${i?"on":""}`} aria-label=${i?`${t.name} done. Tap to undo one`:`Tick off ${t.name}`}
      onClick=${()=>de(t.id,i?-1:1)}>
      ${l>1&&!i?n`<${ge} n=${l} d=${o} />`:$.check()}
    </button>`}
  </div>`}function ge({n:t,d:e}){let o=2*Math.PI*15,i=3,r=o/t-i;return n`<svg class="nudge-ring" viewBox="0 0 36 36" aria-hidden="true">${Array.from({length:t},(u,d)=>n`<circle key=${d} cx="18" cy="18" r=${15}
    class=${d<e?"on":""} stroke-dasharray=${`${r} ${o-r}`} stroke-dashoffset=${-(d*(o/t))+o/4} />`)}<text x="18" y="22.5">${e}/${t}</text></svg>`}function Z({onPick:t}){return n`<${h} header="Ideas">
    ${re.map(e=>n`<button class="row tap" key=${e.name} onClick=${()=>t(e)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${T(e.icon)}</span>
      <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">${e.times.length===1?`Once a day · ${v(e.times[0])}`:`${e.times.length} times a day`}</span></span>
      <span class="row-chev">${$.chevron()}</span></button>`)}
    <button class="row tap" onClick=${()=>t(null)}>
      <span class="row-ic tinted" style="--c:#8E8E93">${$.plus()}</span>
      <span class="row-main"><span class="row-title">Your own</span><span class="row-sub">Anything you want reminding about</span></span>
      <span class="row-chev">${$.chevron()}</span></button>
  <//>`}function H(){A(t=>n`<${N} title="Add a nudge" left=${n`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body"><${Z} onPick=${e=>{t(),setTimeout(()=>Y(null,e),350)}} /></div>`,{tall:!0})}function fe(){try{sessionStorage.setItem("renuDraft","Remind me to ")}catch{}location.hash="#bot"}function Y(t,e=null){A(l=>n`<${he} id=${t} tpl=${e} close=${l} />`,{tall:!0})}function he({id:t,tpl:e,close:l}){let o=(C().fitness.nudges||[]).find(s=>s.id===t),i=o||e||{name:"",icon:"sparkles",times:["09:00"],days:[]},[r,u]=k(i.name),[d,b]=k(i.icon||"sparkles"),[a,m]=k(i.times||[]),[f,ee]=k(i.days?.length?i.days:[0,1,2,3,4,5,6]),j=r.trim()&&f.length,te=()=>{if(!j)return;let s=f.length===7?[]:[...f].sort();if(o)y(c=>{let p=c.fitness.nudges.find(S=>S.id===t);p&&Object.assign(p,{name:r.trim().slice(0,40),icon:d,times:Q(a),days:s})});else if(!ue({name:r,icon:d,times:a,days:s}))return;g(15),w(o?"Nudge saved":"Nudge added"),l()},ne=()=>z({title:"Delete nudge",text:`Delete “${o.name}”? You won't be reminded any more.`,confirm:"Delete Nudge",onConfirm:()=>{l(),y(s=>{s.fitness.nudges=s.fitness.nudges.filter(c=>c.id!==t)}),w("Nudge deleted")}}),se=(s,c)=>m(p=>p.map((S,D)=>D===s?c:S)),ae=()=>{g(),m(s=>{let c=s.length?X(s.slice().sort().pop()):360,p=Math.min(22*60,c+180);return[...s,`${String(Math.floor(p/60)).padStart(2,"0")}:${String(p%60).padStart(2,"0")}`]})},oe=s=>{g(6),ee(c=>c.includes(s)?c.filter(p=>p!==s):[...c,s])};return n`
    <${N} title=${o?"Edit nudge":"New nudge"} left=${n`<button class="link" onClick=${l}>Cancel</button>`} right=${n`<button class="link b" disabled=${!j} onClick=${te}>Save</button>`} />
    <div class="sheet-body">
      <div class="card rb-name"><input class="fx-name in-card" placeholder="e.g. Protein shake" maxlength="40" value=${r} onInput=${s=>u(s.target.value)} aria-label="Name" /></div>
      <${h} header="Icon">
        <div class="nudge-icons">${ce.map(s=>n`<button key=${s} class=${`nudge-icon ${s===d?"on":""}`} aria-label=${s} aria-pressed=${s===d} onClick=${()=>{g(6),b(s)}}>${T(s)}</button>`)}</div>
      <//>
      <${h} header=${a.length>1?`${a.length} times a day`:"When"} footer=${a.length?"A notification at each time. Each one is a tick.":"No set time: one tick a day, whenever suits you."}>
        ${a.map((s,c)=>n`<div class="row" key=${c}>
          <span class="row-main"><span class="row-title">${a.length>1?`Time ${c+1}`:"Time"}</span></span>
          <input type="time" class="time-in" value=${s} onChange=${p=>p.target.value&&se(c,p.target.value)} aria-label=${`Time ${c+1}`} />
          <button class="icon-btn muted" aria-label="Remove this time" onClick=${()=>{g(6),m(p=>p.filter((S,D)=>D!==c))}}>${$.trash()}</button>
        </div>`)}
        ${a.length<J&&n`<button class="row tap" onClick=${ae}><span class="row-main"><span class="row-title nudge-add-t">${$.plus()} Add a Time</span></span></button>`}
      <//>
      <${h} header="Days" footer=${f.length?R({days:f.length===7?[]:f}):"Pick at least one day."}>
        <div class="nudge-days">${le.map((s,c)=>n`<button key=${s} class=${`nudge-day ${f.includes(c)?"on":""}`} aria-pressed=${f.includes(c)} onClick=${()=>oe(c)}>${s[0]}</button>`)}</div>
      <//>
      ${o&&n`<button class="fx-discard" onClick=${ne}>Delete Nudge</button>`}
    </div>`}export{V as a,re as b,de as c,Ne as d,ue as e,pe as f,Te as g,$e as h,Y as i};
