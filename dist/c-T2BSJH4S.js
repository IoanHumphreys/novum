/*r1*/
import{c as O}from"./c-FANAICLH.js";import{c as D,f as b}from"./c-EIEP73QQ.js";import{d as I}from"./c-KDZGUY6L.js";import{Aa as c,Ca as o,Ga as y,Ja as m,La as B,Na as S,Oa as s,R as N,Ta as f,b as u,c as C,f as a}from"./c-JFW7XU6C.js";var g={base:{month:"£5.99",year:"£49.99",perMonth:"£4.17",save:"30%"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%"}},Y={base:{name:"Renuvia",renu:200,blurb:"Everything in Renuvia, with Renu for everyday support."},plus:{name:"Renuvia Plus",renu:500,blurb:"For people who talk to Renu most days."}},p=null,x=new Set,A=()=>{let e=D()?.user?.access;return!!e&&e!=="open"};async function R(){if(!A())return null;try{p=await b("GET","/billing/status")}catch{}return x.forEach(e=>e(p)),p}function h(){let[e,t]=u(p);return C(()=>(x.add(t),p||R(),()=>x.delete(t)),[]),e}var d=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),$=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function L(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:`${t.used} of ${t.allowance} this month${t.resetsAt?` · resets ${d(t.resetsAt)}`:""}`}function U({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return a`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${L(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function ne(){let e=await R();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,n=t>=.95?95:t>=.8?80:0,r=`renuvia.renuWarn:${e.state}:${e.renu.resetsAt||e.until||""}`,i=0;try{i=Number(localStorage.getItem(r)||0)}catch{}if(!(!n||i>=n)){try{localStorage.setItem(r,String(n))}catch{}f(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month${e.renu.resetsAt?` (resets ${d(e.renu.resetsAt)})`:""}`,{ms:6e3})}}function v({title:e,sub:t,size:n=72,compact:r=!1}){return a`<div class=${`bill-hero ${r?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${O} look=${N().bot?.look} size=${n} alive /></span>
    ${e&&a`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&a`<p class="bill-hero-s">${t}</p>`}
  </div>`}function W({left:e,total:t=7,soon:n}){let i=2*Math.PI*19,k=Math.max(.02,Math.min(1,e/t));return a`<svg class=${`bill-ring ${n?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(i*k).toFixed(1)} ${i.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var E=e=>`${e} ${e===1?"day":"days"}`;function P(){c(),y(e=>a`<${K} close=${e} />`,{tall:!0})}function K({close:e}){let t=h(),[n,r]=u("year"),[i,k]=u("base"),[F,M]=u(!1),H=async()=>{M(!0);try{let l=await b("POST","/billing/checkout",{plan:i,interval:n});location.href=l.url}catch(l){M(!1),l.data?.manage?(e(),G()):f(l.message||"Couldn’t open payment. Try again.")}},T=t?.state==="ended",z=t?.state==="trial"?`${E($(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:T?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return a`
    <${m} title="" right=${a`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${v} title=${T?"Pick up where you left off":"Keep going with Renu"} sub=${z} />
      <${B} value=${n} onChange=${l=>{c(6),r(l)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(l=>{let w=i===l;return a`<button key=${l} class=${`card bill-plan ${w?"ai-card on":"glass"}`} aria-pressed=${w} onClick=${()=>{c(6),k(l)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${w&&o.check()}</span>
            <b>${Y[l].name}</b>
            <span class="bill-price">${g[l][n]}<small>/${n==="year"?"year":"month"}</small></span>
          </span>
          <span class="bill-sub">${n==="year"?`${g[l].perMonth} a month, billed yearly · save ${g[l].save}`:"Billed monthly · cancel any time"}</span>
          <span class="bill-feat ai">${I("sparkles")} <span><b>${Y[l].renu} messages</b> a month with Renu</span></span>
          <span class="bill-feat">${o.check()} <span>Every feature: tracking, check-ins, SOS, Fitness, Nudges, buddies</span></span>
          ${l==="plus"&&a`<span class="bill-feat">${o.check()} <span>For people who talk to Renu most days</span></span>`}
        </button>`})}
      <button class="btn bill-cta block big" disabled=${F} onClick=${H}>${F?"Opening Payment…":"Continue to Payment"}</button>
      <p class="tiny muted center bill-fine">Payment is handled securely by Stripe. Your plan starts straight away and renews automatically. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-TFG7EFTC.js").then(l=>l.openTerms())}>Terms of Sale</button></p>
    </div>`}async function G(){c();try{let e=await b("POST","/billing/portal",{});location.href=e.url}catch(e){f(e.message||"Couldn’t open your subscription. Try again.")}}function ae(){let e=h();if(!A())return null;let t=e?e.state==="trial"?`Trial · ${$(e.until)} ${$(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return a`<${s} icon=${o.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${V} />`}function V(){c(),y(e=>a`<${_} close=${e} />`,{tall:!0})}function _({close:e}){let t=h();C(()=>{R()},[]);let n=a`<${m} title="" right=${a`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return a`${n}<div class="sheet-body"><${v} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let r=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",i=t.state==="trial"?`${E($(t.until))} left · ends ${d(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?d(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return a`
    ${n}
    <div class="sheet-body bill-sub-sheet">
      <${v} title=${r} sub=${i} compact size=${56} />
      ${t.pastDue&&a`<div class="card pad bill-alert">Your last payment didn’t go through. Update your card in Manage Subscription to keep your plan.</div>`}
      ${t.renu?.allowance>0&&a`<div class="card glass pad bill-meter-card"><${U} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":`Up to ${t.renu.dailyMax||40} a day. Builds and letters with Renu count as one each.`}</p></div>`}
      ${t.state==="active"?a`<button class="btn block bill-glass-btn" onClick=${G}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan, see receipts, or cancel. Cancelling keeps your plan until ${t.until?d(t.until):"the end of the period"}.</p>`:a`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(P,350)}}>Choose a Plan</button>`}
    </div>`}function le(){let e=h();if(!A()||e?.state!=="trial")return null;let t=$(e.until),n=t<=2;return a`<button class=${`card ai-card bill-trial tap ${n?"soon":""}`} onClick=${P}>
    <${W} left=${t} soon=${n} />
    <span class="row-main"><span class="row-title">${t===0?"Free trial ends today":`${E(t)} left in your trial`}</span>
      <span class="row-sub">${n?"Choose a plan to keep everything going.":L(e)}</span></span>
    <span class="bill-trial-go">Plans ${o.chevron()}</span>
  </button>`}var j=()=>import("./c-X6A3EB4M.js").then(e=>e.openSos());function se({user:e}){let t=h();return a`<div class="page bill-locked">
    <${v} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${P}>Choose a Plan</button>
    <p class="tiny muted center">From ${g.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${S} header="Always free">
      <${s} icon=${o.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${j} />
      <${s} icon=${o.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${q} />
      <${s} icon=${o.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-RUBSNN5O.js").then(n=>n.openData())} />
      <${s} icon=${o.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-RUBSNN5O.js").then(n=>n.openDeleteAccount())} />
      <${s} icon=${o.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-RUBSNN5O.js").then(n=>n.logOutEverywhereLocal())} />
    <//>
  </div>`}function q(){y(e=>a`<${m} title="Need help now" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${S} footer="Free and confidential. In an emergency, always call 999.">
        <${s} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${s} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${s} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${s} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${s} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{g as a,A as b,R as c,h as d,$ as e,L as f,U as g,ne as h,P as i,G as j,ae as k,V as l,le as m,se as n,q as o};
