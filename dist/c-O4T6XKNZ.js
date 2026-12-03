/*r1*/
import{c as L}from"./c-FANAICLH.js";import{c as Y,f}from"./c-EIEP73QQ.js";import{d as C}from"./c-KDZGUY6L.js";import{Aa as d,Ca as u,Ga as w,Ja as S,La as B,Na as T,Oa as r,R as D,Ta as m,b as h,c as O,f as n}from"./c-JFW7XU6C.js";var p={base:{month:"£5.99",year:"£49.99",perMonth:"£4.17",save:"30%",saved:"£21.89"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%",saved:"£29.89"}},U={base:{name:"Renuvia",renu:200},plus:{name:"Renuvia Plus",renu:500}},j=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],b=null,I=new Set,P=()=>{let t=Y()?.user?.access;return!!t&&t!=="open"};async function R(){if(!P())return null;try{b=await f("GET","/billing/status")}catch{}return I.forEach(t=>t(b)),b}function v(){let[t,e]=h(b);return O(()=>(I.add(e),b||R(),()=>I.delete(e)),[]),t}var x=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),g=t=>Math.max(0,Math.ceil((t-Date.now())/864e5));function H(t){if(!t?.renu)return"";let e=t.renu;return t.state==="trial"?`${e.used} of ${e.allowance} trial messages`:e.left===0&&e.freesAt?`All ${e.allowance} used · more from ${x(e.freesAt)}`:`${e.used} of ${e.allowance} ${t.interval==="year"?"in the last 30 days":"this month"}${e.extra?` (${e.extra} from top-ups)`:""}`}function K({b:t}){if(!t?.renu?.allowance)return null;let e=Math.min(100,t.renu.used/t.renu.allowance*100);return n`<div class=${`bill-meter ${e>=95?"hi":e>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${H(t)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${t.renu.allowance} aria-valuenow=${t.renu.used}><i style=${`width:${e}%`}></i></div>
  </div>`}async function ct(){let t=await R();if(!t?.renu?.allowance)return;let e=t.renu.used/t.renu.allowance,a=e>=.95?95:e>=.8?80:0,o=`renuvia.renuWarn:${t.state}:${new Date().toISOString().slice(0,7)}`,s=0;try{s=Number(localStorage.getItem(o)||0)}catch{}if(!(!a||s>=a)){try{localStorage.setItem(o,String(a))}catch{}m(t.state==="trial"?`${t.renu.left} trial messages left with Renu`:`${t.renu.left} Renu messages left this month`,{ms:6e3})}}function A({title:t,sub:e,size:a=72,compact:o=!1}){return n`<div class=${`bill-hero ${o?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${L} look=${D().bot?.look} size=${a} alive /></span>
    ${t&&n`<h2 class="bill-hero-t">${t}</h2>`}
    ${e&&n`<p class="bill-hero-s">${e}</p>`}
  </div>`}function Q({left:t,total:e=7,soon:a}){let s=2*Math.PI*19,c=Math.max(.02,Math.min(1,t/e));return n`<svg class=${`bill-ring ${a?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(s*c).toFixed(1)} ${s.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${t}</text>
  </svg>`}var N=t=>`${t} ${t===1?"day":"days"}`;async function ut(){if(!P())return;let t=b||await R();if(!t?.on||t.state==="active")return;let e=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==e&&(localStorage.setItem("renuOffer",e),k())}function k(){d(),w(t=>n`<${V} close=${t} />`,{tall:!0})}function V({close:t}){let e=v(),[a,o]=h("year"),[s,c]=h("base"),[i,F]=h(!1),W=async()=>{F(!0);try{let l=await f("POST","/billing/checkout",{plan:s,interval:a});location.href=l.url}catch(l){F(!1),l.data?.manage?(t(),y()):m(l.message||"Couldn’t open payment. Try again.")}},M=e?.state==="ended",_=e?.state==="trial"?`${N(g(e.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:M?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return n`
    <${S} title="" right=${n`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${A} title=${M?"Pick up where you left off":"Keep going with Renu"} sub=${_} />
      <${B} value=${a} onChange=${l=>{d(6),o(l)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(l=>{let $=s===l,E=a==="year";return n`<button key=${l} class=${`card bill-plan ${$?"ai-card on":"glass"}`} aria-pressed=${$} onClick=${()=>{d(6),c(l)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${$&&u.check()}</span>
            <b>${U[l].name}</b>
          </span>
          <span class="bill-amount"><b>${E?p[l].perMonth:p[l].month}</b><small>/month</small></span>
          <span class="bill-sub">${E?`${p[l].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${E?n`<span class="bill-save">You save ${p[l].saved} a year</span>`:n`<span class="bill-save soft">Save ${p[l].saved} a year with yearly</span>`}
          <span class="bill-renu">${C("sparkles")}<span><b>${U[l].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${j.map(([l,$])=>n`<span key=${$}>${C(l)}${$}</span>`)}</div>
      </div>
      <button class="btn bill-cta block big" disabled=${i} onClick=${W}>${i?"Opening Payment…":`Continue · ${p[s][a]} a ${a==="year"?"year":"month"}`}</button>
      <p class="tiny muted center bill-secure">${u.lock()} Secure payment by Stripe</p>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-NCDRE5F7.js").then(l=>l.openTerms())}>Terms of Sale</button></p>
    </div>`}async function y(t){d();try{let e=await f("POST","/billing/portal",typeof t=="string"?{flow:t}:{});location.href=e.url}catch(e){m(e.message||"Couldn’t open your subscription. Try again.")}}var Z="£1.99";async function q(){d();try{let t=await f("POST","/billing/topup",{});location.href=t.url}catch(t){t.data?.plans?k():m(t.message||"Couldn’t open payment. Try again.")}}function pt(){let t=v();if(!P())return null;let e=t?t.state==="trial"?`Trial · ${g(t.until)} ${g(t.until)===1?"day":"days"} left`:t.state==="active"?`${t.planName}${t.pastDue?" · card problem":""}`:"Ended":"";return n`<${r} icon=${u.star()} tint="#5AC8FA" title="Subscription" detail=${e} chevron onClick=${J} />`}function J(){d(),w(t=>n`<${X} close=${t} />`,{tall:!0})}function X({close:t}){let e=v();O(()=>{R()},[]);let a=n`<${S} title="" right=${n`<button class="link b" onClick=${t}>Done</button>`} />`;if(!e)return n`${a}<div class="sheet-body"><${A} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let o=e.state==="trial"?"Free trial":e.state==="active"?e.planName:"No plan",s=e.state==="trial"?`${N(g(e.until))} left · ends ${x(e.until)}`:e.state==="active"?`${e.interval==="year"?"Yearly":"Monthly"} · ${e.cancelAtPeriodEnd?"ends":"renews"} ${e.until?x(e.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return n`
    ${a}
    <div class="sheet-body bill-sub-sheet">
      <${A} title=${o} sub=${s} compact size=${56} />
      ${e.pastDue&&n`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${()=>y("card")}>Update Card</button></div>`}
      ${e.yearlyOffer&&n`<${z} b=${e} />`}
      ${e.renu?.allowance>0&&n`<div class="card glass pad bill-meter-card"><${K} b=${e} />
        <p class="tiny muted">${e.state==="trial"?"Your trial includes 25 messages with Renu.":`${e.interval==="year"?`Up to ${e.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${e.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${e.topup&&n`<button class="card glass bill-topup tap" onClick=${q}>
        <span class="bill-topup-ic">${C("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${Z}</b></button>`}
      ${e.state==="active"?n`<button class="btn block bill-glass-btn" onClick=${()=>y()}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan and see receipts.</p>
            ${!e.cancelAtPeriodEnd&&n`<div class="bill-cancel"><button class="link sm" onClick=${()=>y("cancel")}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${e.until?x(e.until):"the end of the period"}.</p>`}`:n`<button class="btn bill-cta block big" onClick=${()=>{t(),setTimeout(k,350)}}>Choose a Plan</button>`}
    </div>`}function z({b:t,onClose:e}){let a=p[t.plan]?.saved;return a?n`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${a}</span>
      <span class="row-sub">${t.planName} for ${p[t.plan].year} a year instead of ${p[t.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>y("yearly")}>Switch to Yearly</button>
      ${e&&n`<button class="link sm" onClick=${e}>Not Now</button>`}
    </div>
  </div>`:null}var G="renuvia.yearlyOffer";function dt(){let t=v(),[e,a]=h(()=>{try{return!!localStorage.getItem(G)}catch{return!1}});if(!P()||!t)return null;if(t.state==="active"&&t.pastDue)return n`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>y("card")}>Update Card</button>
    </div>`;if(t.state==="active"&&t.yearlyOffer&&!e)return n`<${z} b=${t} onClose=${()=>{d(6);try{localStorage.setItem(G,"1")}catch{}a(!0)}} />`;if(t.state!=="trial")return null;let o=g(t.until),s=o<=2,c=o>=6,i=s?tt(t)||"Choose a plan to keep everything going.":c?"Try asking Renu to build you a workout or talk you through a craving.":H(t);return n`<div class=${`card ai-card bill-trial ${s?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${c?()=>{d(),location.hash="#bot"}:k}>
      <${Q} left=${o} soon=${s} />
      <span class="row-main"><span class="row-title">${o===0?"Free trial ends today":`${N(o)} left in your trial`}</span>
        <span class="row-sub">${i}</span></span>
      <span class="bill-trial-go">${c?"Try Renu":"Plans"} ${u.chevron()}</span>
    </button>
  </div>`}function tt(t,e=D()){let a=t.until-6048e5,o=new Date(a).toISOString().slice(0,10),s={checkins:Object.keys(e.checkins||{}).filter(i=>i>=o).length,cravings:(e.cravings||[]).filter(i=>i.t>=a&&i.beaten).length,workouts:(e.fitness?.workouts||[]).filter(i=>(i.end||i.start)>=a).length,renu:t.renu?.used||0},c=[s.checkins&&`${s.checkins} check-in${s.checkins===1?"":"s"}`,s.cravings&&`${s.cravings} craving${s.cravings===1?"":"s"} beaten`,s.workouts&&`${s.workouts} workout${s.workouts===1?"":"s"}`,s.renu&&`${s.renu} chat${s.renu===1?"":"s"} with Renu`].filter(Boolean);return c.length?`So far: ${c.join(", ")}.`:""}var et=()=>import("./c-X6A3EB4M.js").then(t=>t.openSos());function $t({user:t}){let e=v();return n`<div class="page bill-locked">
    <${A} size=${88} title=${e?.state==="ended"&&e?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${t?.firstName?`, ${t.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${k}>Choose a Plan</button>
    <p class="tiny muted center">From ${p.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${T} header="Always free">
      <${r} icon=${u.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${et} />
      <${r} icon=${u.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${nt} />
      <${r} icon=${u.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-GUE6436Q.js").then(a=>a.openData())} />
      <${r} icon=${u.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-GUE6436Q.js").then(a=>a.openDeleteAccount())} />
      <${r} icon=${u.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-GUE6436Q.js").then(a=>a.logOutEverywhereLocal())} />
    <//>
  </div>`}function nt(){w(t=>n`<${S} title="Need help now" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${T} footer="Free and confidential. In an emergency, always call 999.">
        <${r} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${r} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${r} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${r} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${r} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{p as a,P as b,R as c,v as d,g as e,H as f,K as g,ct as h,ut as i,k as j,y as k,Z as l,q as m,pt as n,J as o,dt as p,tt as q,$t as r,nt as s};
