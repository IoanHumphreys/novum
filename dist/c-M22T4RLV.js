/*r1*/
import{c as L}from"./c-FANAICLH.js";import{c as O,f as m}from"./c-EIEP73QQ.js";import{d as A}from"./c-KDZGUY6L.js";import{Aa as d,Ca as o,Ga as f,Ja as g,La as Y,Na as x,Oa as s,R as I,Ta as v,b as p,c as S,f as n}from"./c-JFW7XU6C.js";var c={base:{month:"£5.99",year:"£49.99",perMonth:"£4.17",save:"30%",saved:"£21.89"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%",saved:"£29.89"}},R={base:{name:"Renuvia",renu:200,perDay:6},plus:{name:"Renuvia Plus",renu:500,perDay:16}},W=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],$=null,D=new Set,E=()=>{let e=O()?.user?.access;return!!e&&e!=="open"};async function M(){if(!E())return null;try{$=await m("GET","/billing/status")}catch{}return D.forEach(e=>e($)),$}function y(){let[e,t]=p($);return S(()=>(D.add(t),$||M(),()=>D.delete(t)),[]),e}var h=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),b=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function G(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:`${t.used} of ${t.allowance} this month${t.resetsAt?` · resets ${h(t.resetsAt)}`:""}`}function K({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return n`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${G(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function le(){let e=await M();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,a=t>=.95?95:t>=.8?80:0,r=`renuvia.renuWarn:${e.state}:${e.renu.resetsAt||e.until||""}`,i=0;try{i=Number(localStorage.getItem(r)||0)}catch{}if(!(!a||i>=a)){try{localStorage.setItem(r,String(a))}catch{}v(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month${e.renu.resetsAt?` (resets ${h(e.renu.resetsAt)})`:""}`,{ms:6e3})}}function k({title:e,sub:t,size:a=72,compact:r=!1}){return n`<div class=${`bill-hero ${r?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${L} look=${I().bot?.look} size=${a} alive /></span>
    ${e&&n`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&n`<p class="bill-hero-s">${t}</p>`}
  </div>`}function Q({left:e,total:t=7,soon:a}){let i=2*Math.PI*19,w=Math.max(.02,Math.min(1,e/t));return n`<svg class=${`bill-ring ${a?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(i*w).toFixed(1)} ${i.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var P=e=>`${e} ${e===1?"day":"days"}`;function F(){d(),f(e=>n`<${V} close=${e} />`,{tall:!0})}function V({close:e}){let t=y(),[a,r]=p("year"),[i,w]=p("base"),[T,N]=p(!1),U=async()=>{N(!0);try{let l=await m("POST","/billing/checkout",{plan:i,interval:a});location.href=l.url}catch(l){N(!1),l.data?.manage?(e(),H()):v(l.message||"Couldn’t open payment. Try again.")}},B=t?.state==="ended",z=t?.state==="trial"?`${P(b(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:B?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return n`
    <${g} title="" right=${n`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${k} title=${B?"Pick up where you left off":"Keep going with Renu"} sub=${z} />
      <${Y} value=${a} onChange=${l=>{d(6),r(l)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(l=>{let u=i===l,C=a==="year";return n`<button key=${l} class=${`card bill-plan ${u?"ai-card on":"glass"}`} aria-pressed=${u} onClick=${()=>{d(6),w(l)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${u&&o.check()}</span>
            <b>${R[l].name}</b>
          </span>
          <span class="bill-amount"><b>${C?c[l].perMonth:c[l].month}</b><small>/month</small></span>
          <span class="bill-sub">${C?`${c[l].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${C?n`<span class="bill-save">You save ${c[l].saved} a year</span>`:n`<span class="bill-save soft">Save ${c[l].saved} a year with yearly</span>`}
          <span class="bill-renu">${A("sparkles")}<span><b>${R[l].renu} Renu messages</b> a month<small>about ${R[l].perDay} a day</small></span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${W.map(([l,u])=>n`<span key=${u}>${A(l)}${u}</span>`)}</div>
      </div>
      <button class="btn bill-cta block big" disabled=${T} onClick=${U}>${T?"Opening Payment…":`Continue · ${c[i][a]} a ${a==="year"?"year":"month"}`}</button>
      <p class="tiny muted center bill-secure">${o.lock()} Secure payment by Stripe</p>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-TFG7EFTC.js").then(l=>l.openTerms())}>Terms of Sale</button></p>
    </div>`}async function H(){d();try{let e=await m("POST","/billing/portal",{});location.href=e.url}catch(e){v(e.message||"Couldn’t open your subscription. Try again.")}}function se(){let e=y();if(!E())return null;let t=e?e.state==="trial"?`Trial · ${b(e.until)} ${b(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return n`<${s} icon=${o.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${_} />`}function _(){d(),f(e=>n`<${j} close=${e} />`,{tall:!0})}function j({close:e}){let t=y();S(()=>{M()},[]);let a=n`<${g} title="" right=${n`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return n`${a}<div class="sheet-body"><${k} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let r=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",i=t.state==="trial"?`${P(b(t.until))} left · ends ${h(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?h(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return n`
    ${a}
    <div class="sheet-body bill-sub-sheet">
      <${k} title=${r} sub=${i} compact size=${56} />
      ${t.pastDue&&n`<div class="card pad bill-alert">Your last payment didn’t go through. Update your card in Manage Subscription to keep your plan.</div>`}
      ${t.renu?.allowance>0&&n`<div class="card glass pad bill-meter-card"><${K} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":`Up to ${t.renu.dailyMax||40} a day. Builds and letters with Renu count as one each.`}</p></div>`}
      ${t.state==="active"?n`<button class="btn block bill-glass-btn" onClick=${H}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan, see receipts, or cancel. Cancelling keeps your plan until ${t.until?h(t.until):"the end of the period"}.</p>`:n`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(F,350)}}>Choose a Plan</button>`}
    </div>`}function ie(){let e=y();if(!E()||e?.state!=="trial")return null;let t=b(e.until),a=t<=2;return n`<button class=${`card ai-card bill-trial tap ${a?"soon":""}`} onClick=${F}>
    <${Q} left=${t} soon=${a} />
    <span class="row-main"><span class="row-title">${t===0?"Free trial ends today":`${P(t)} left in your trial`}</span>
      <span class="row-sub">${a?"Choose a plan to keep everything going.":G(e)}</span></span>
    <span class="bill-trial-go">Plans ${o.chevron()}</span>
  </button>`}var q=()=>import("./c-X6A3EB4M.js").then(e=>e.openSos());function oe({user:e}){let t=y();return n`<div class="page bill-locked">
    <${k} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${F}>Choose a Plan</button>
    <p class="tiny muted center">From ${c.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${x} header="Always free">
      <${s} icon=${o.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${q} />
      <${s} icon=${o.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${J} />
      <${s} icon=${o.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-4PP4X726.js").then(a=>a.openData())} />
      <${s} icon=${o.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-4PP4X726.js").then(a=>a.openDeleteAccount())} />
      <${s} icon=${o.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-4PP4X726.js").then(a=>a.logOutEverywhereLocal())} />
    <//>
  </div>`}function J(){f(e=>n`<${g} title="Need help now" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${x} footer="Free and confidential. In an emergency, always call 999.">
        <${s} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${s} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${s} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${s} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${s} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{c as a,E as b,M as c,y as d,b as e,G as f,K as g,le as h,F as i,H as j,se as k,_ as l,ie as m,oe as n,J as o};
