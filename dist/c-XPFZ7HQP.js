/*r1*/
import{c as L}from"./c-FANAICLH.js";import{c as O,f as y}from"./c-EIEP73QQ.js";import{d as P}from"./c-KDZGUY6L.js";import{Aa as d,Ca as i,Ga as f,Ja as m,La as B,Na as D,Oa as o,R as N,Ta as g,b as $,c as E,f as n}from"./c-JFW7XU6C.js";var c={base:{month:"£5.99",year:"£49.99",perMonth:"£4.17",save:"30%",saved:"£21.89"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%",saved:"£29.89"}},Y={base:{name:"Renuvia",renu:200},plus:{name:"Renuvia Plus",renu:500}},W=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],p=null,R=new Set,w=()=>{let e=O()?.user?.access;return!!e&&e!=="open"};async function C(){if(!w())return null;try{p=await y("GET","/billing/status")}catch{}return R.forEach(e=>e(p)),p}function b(){let[e,t]=$(p);return E(()=>(R.add(t),p||C(),()=>R.delete(t)),[]),e}var v=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),h=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function G(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:t.left===0&&t.freesAt?`All ${t.allowance} used · more from ${v(t.freesAt)}`:`${t.used} of ${t.allowance} ${e.interval==="year"?"in the last 30 days":"this month"}`}function K({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return n`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${G(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function le(){let e=await C();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,a=t>=.95?95:t>=.8?80:0,r=`renuvia.renuWarn:${e.state}:${new Date().toISOString().slice(0,7)}`,s=0;try{s=Number(localStorage.getItem(r)||0)}catch{}if(!(!a||s>=a)){try{localStorage.setItem(r,String(a))}catch{}g(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month`,{ms:6e3})}}function k({title:e,sub:t,size:a=72,compact:r=!1}){return n`<div class=${`bill-hero ${r?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${L} look=${N().bot?.look} size=${a} alive /></span>
    ${e&&n`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&n`<p class="bill-hero-s">${t}</p>`}
  </div>`}function Q({left:e,total:t=7,soon:a}){let s=2*Math.PI*19,x=Math.max(.02,Math.min(1,e/t));return n`<svg class=${`bill-ring ${a?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(s*x).toFixed(1)} ${s.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var M=e=>`${e} ${e===1?"day":"days"}`;async function oe(){if(!w())return;let e=p||await C();if(!e?.on||e.state==="active")return;let t=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==t&&(localStorage.setItem("renuOffer",t),S())}function S(){d(),f(e=>n`<${V} close=${e} />`,{tall:!0})}function V({close:e}){let t=b(),[a,r]=$("year"),[s,x]=$("base"),[F,T]=$(!1),H=async()=>{T(!0);try{let l=await y("POST","/billing/checkout",{plan:s,interval:a});location.href=l.url}catch(l){T(!1),l.data?.manage?(e(),U()):g(l.message||"Couldn’t open payment. Try again.")}},I=t?.state==="ended",z=t?.state==="trial"?`${M(h(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:I?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return n`
    <${m} title="" right=${n`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${k} title=${I?"Pick up where you left off":"Keep going with Renu"} sub=${z} />
      <${B} value=${a} onChange=${l=>{d(6),r(l)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(l=>{let u=s===l,A=a==="year";return n`<button key=${l} class=${`card bill-plan ${u?"ai-card on":"glass"}`} aria-pressed=${u} onClick=${()=>{d(6),x(l)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${u&&i.check()}</span>
            <b>${Y[l].name}</b>
          </span>
          <span class="bill-amount"><b>${A?c[l].perMonth:c[l].month}</b><small>/month</small></span>
          <span class="bill-sub">${A?`${c[l].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${A?n`<span class="bill-save">You save ${c[l].saved} a year</span>`:n`<span class="bill-save soft">Save ${c[l].saved} a year with yearly</span>`}
          <span class="bill-renu">${P("sparkles")}<span><b>${Y[l].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${W.map(([l,u])=>n`<span key=${u}>${P(l)}${u}</span>`)}</div>
      </div>
      <button class="btn bill-cta block big" disabled=${F} onClick=${H}>${F?"Opening Payment…":`Continue · ${c[s][a]} a ${a==="year"?"year":"month"}`}</button>
      <p class="tiny muted center bill-secure">${i.lock()} Secure payment by Stripe</p>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-ZAC7DLNR.js").then(l=>l.openTerms())}>Terms of Sale</button></p>
    </div>`}async function U(){d();try{let e=await y("POST","/billing/portal",{});location.href=e.url}catch(e){g(e.message||"Couldn’t open your subscription. Try again.")}}function se(){let e=b();if(!w())return null;let t=e?e.state==="trial"?`Trial · ${h(e.until)} ${h(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return n`<${o} icon=${i.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${Z} />`}function Z(){d(),f(e=>n`<${_} close=${e} />`,{tall:!0})}function _({close:e}){let t=b();E(()=>{C()},[]);let a=n`<${m} title="" right=${n`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return n`${a}<div class="sheet-body"><${k} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let r=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",s=t.state==="trial"?`${M(h(t.until))} left · ends ${v(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?v(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return n`
    ${a}
    <div class="sheet-body bill-sub-sheet">
      <${k} title=${r} sub=${s} compact size=${56} />
      ${t.pastDue&&n`<div class="card pad bill-alert">Your last payment didn’t go through. Update your card in Manage Subscription to keep your plan.</div>`}
      ${t.renu?.allowance>0&&n`<div class="card glass pad bill-meter-card"><${K} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":`${t.interval==="year"?`Up to ${t.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${t.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${t.state==="active"?n`<button class="btn block bill-glass-btn" onClick=${U}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan, see receipts, or cancel. Cancelling keeps your plan until ${t.until?v(t.until):"the end of the period"}.</p>`:n`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(S,350)}}>Choose a Plan</button>`}
    </div>`}function ie(){let e=b();if(!w()||e?.state!=="trial")return null;let t=h(e.until),a=t<=2;return n`<button class=${`card ai-card bill-trial tap ${a?"soon":""}`} onClick=${S}>
    <${Q} left=${t} soon=${a} />
    <span class="row-main"><span class="row-title">${t===0?"Free trial ends today":`${M(t)} left in your trial`}</span>
      <span class="row-sub">${a?"Choose a plan to keep everything going.":G(e)}</span></span>
    <span class="bill-trial-go">Plans ${i.chevron()}</span>
  </button>`}var j=()=>import("./c-X6A3EB4M.js").then(e=>e.openSos());function re({user:e}){let t=b();return n`<div class="page bill-locked">
    <${k} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${S}>Choose a Plan</button>
    <p class="tiny muted center">From ${c.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${D} header="Always free">
      <${o} icon=${i.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${j} />
      <${o} icon=${i.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${q} />
      <${o} icon=${i.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-ZWSO6WWU.js").then(a=>a.openData())} />
      <${o} icon=${i.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-ZWSO6WWU.js").then(a=>a.openDeleteAccount())} />
      <${o} icon=${i.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-ZWSO6WWU.js").then(a=>a.logOutEverywhereLocal())} />
    <//>
  </div>`}function q(){f(e=>n`<${m} title="Need help now" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${D} footer="Free and confidential. In an emergency, always call 999.">
        <${o} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${o} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${o} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${o} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${o} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{c as a,w as b,C as c,b as d,h as e,G as f,K as g,le as h,oe as i,S as j,U as k,se as l,Z as m,ie as n,re as o,q as p};
