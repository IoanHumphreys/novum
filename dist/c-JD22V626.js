/*r1*/
import{c as q}from"./c-FANAICLH.js";import{c as G,f as b,s as H}from"./c-EIEP73QQ.js";import{d as T}from"./c-KDZGUY6L.js";import{Aa as u,Ca as d,Ga as v,Ja as k,La as W,Na as E,Oa as i,R as F,Ta as y,b as $,c as P,f as n}from"./c-JFW7XU6C.js";var p={base:{month:"£6.49",year:"£54.99",perMonth:"£4.58",save:"29%",saved:"£22.89"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%",saved:"£29.89"}},z={base:{name:"Renuvia",renu:150},plus:{name:"Renuvia Plus",renu:400}},Q=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],g=null,L=new Set,Y=()=>{let e=G()?.user?.access;return!!e&&e!=="open"};async function S(){if(!Y())return null;try{g=await b("GET","/billing/status")}catch{}return L.forEach(e=>e(g)),g}function x(){let[e,t]=$(g);return P(()=>(L.add(t),g||S(),()=>L.delete(t)),[]),e}var O=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),C=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function j(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:t.left===0&&t.freesAt?`All ${t.allowance} used · more from ${O(t.freesAt)}`:`${t.used} of ${t.allowance} ${e.interval==="year"?"in the last 30 days":"this month"}${t.extra?` (${t.extra} from top-ups)`:""}`}function V({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return n`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${j(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function he(){let e=await S();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,a=t>=.95?95:t>=.8?80:0,o=`renuvia.renuWarn:${e.state}:${new Date().toISOString().slice(0,7)}`,s=0;try{s=Number(localStorage.getItem(o)||0)}catch{}if(!(!a||s>=a)){try{localStorage.setItem(o,String(a))}catch{}y(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month`,{ms:6e3})}}function D({title:e,sub:t,size:a=72,compact:o=!1}){return n`<div class=${`bill-hero ${o?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${q} look=${F().bot?.look} size=${a} alive /></span>
    ${e&&n`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&n`<p class="bill-hero-s">${t}</p>`}
  </div>`}function Z({left:e,total:t=7,soon:a}){let s=2*Math.PI*19,c=Math.max(.02,Math.min(1,e/t));return n`<svg class=${`bill-ring ${a?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(s*c).toFixed(1)} ${s.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var U=e=>`${e} ${e===1?"day":"days"}`;async function be(){if(!Y())return;let e=g||await S();if(!e?.on||e.state==="active")return;let t=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==t&&(localStorage.setItem("renuOffer",t),R())}function R(){u(),v(e=>n`<${J} close=${e} />`,{tall:!0})}function J({close:e}){let t=x(),[a,o]=$("year"),[s,c]=$("base"),[r,A]=$(!1),I=async()=>{A(!0);try{let l=await b("POST","/billing/checkout",{plan:s,interval:a});location.href=l.url}catch(l){A(!1),l.data?.manage?(e(),f()):y(l.message||"Couldn’t open payment. Try again.")}},h=t?.state==="ended",M=t?.state==="trial"?`${U(C(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:h?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return n`
    <${k} title="" right=${n`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${D} title=${h?"Pick up where you left off":"Keep going with Renu"} sub=${M} />
      <${W} value=${a} onChange=${l=>{u(6),o(l)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(l=>{let m=s===l,N=a==="year";return n`<button key=${l} class=${`card bill-plan ${m?"ai-card on":"glass"}`} aria-pressed=${m} onClick=${()=>{u(6),c(l)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${m&&d.check()}</span>
            <b>${z[l].name}</b>
          </span>
          <span class="bill-amount"><b>${N?p[l].perMonth:p[l].month}</b><small>/month</small></span>
          <span class="bill-sub">${N?`${p[l].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${N?n`<span class="bill-save">You save ${p[l].saved} a year</span>`:n`<span class="bill-save soft">Save ${p[l].saved} a year with yearly</span>`}
          <span class="bill-renu">${T("sparkles")}<span><b>${z[l].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${Q.map(([l,m])=>n`<span key=${m}>${T(l)}${m}</span>`)}</div>
      </div>
      <button class="btn bill-cta block big" disabled=${r} onClick=${I}>${r?"Opening Payment…":`Continue · ${p[s][a]} a ${a==="year"?"year":"month"}`}</button>
      <p class="tiny muted center bill-secure">${d.lock()} Secure payment by Stripe</p>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-673N743K.js").then(l=>l.openTerms())}>Terms of Sale</button></p>
    </div>`}async function f(e){u();try{let t=await b("POST","/billing/portal",typeof e=="string"?{flow:e}:{});location.href=t.url}catch(t){y(t.message||"Couldn’t open your subscription. Try again.")}}var X="£1.99";async function ee(){u();try{let e=await b("POST","/billing/topup",{});location.href=e.url}catch(e){e.data?.plans?R():y(e.message||"Couldn’t open payment. Try again.")}}function ye(){let e=x();if(!Y())return null;let t=e?e.state==="trial"?`Trial · ${C(e.until)} ${C(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return n`<${i} icon=${d.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${te} />`}function te(){u(),v(e=>n`<${ne} close=${e} />`,{tall:!0})}function ne({close:e}){let t=x();P(()=>{S()},[]);let a=n`<${k} title="" right=${n`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return n`${a}<div class="sheet-body"><${D} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let o=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",s=t.state==="trial"?`${U(C(t.until))} left · ends ${O(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?O(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return n`
    ${a}
    <div class="sheet-body bill-sub-sheet">
      <${D} title=${o} sub=${s} compact size=${56} />
      ${t.pastDue&&n`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${()=>f("card")}>Update Card</button></div>`}
      ${t.yearlyOffer&&n`<${K} b=${t} />`}
      ${t.renu?.allowance>0&&n`<div class="card glass pad bill-meter-card"><${V} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":`${t.interval==="year"?`Up to ${t.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${t.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${t.topup&&n`<button class="card glass bill-topup tap" onClick=${ee}>
        <span class="bill-topup-ic">${T("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${X}</b></button>`}
      ${t.state==="active"?n`<button class="btn block bill-glass-btn" onClick=${()=>f()}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan and see receipts.</p>
            ${t.refundable&&n`<div class="bill-cancel"><button class="link sm" onClick=${ae}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!t.cancelAtPeriodEnd&&!t.refundable&&n`<div class="bill-cancel"><button class="link sm" onClick=${()=>f("cancel")}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${t.until?O(t.until):"the end of the period"}.</p>`}`:n`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(R,350)}}>Choose a Plan</button>`}
    </div>`}var w=e=>`£${(e/100).toFixed(2)}`,B=e=>`${Math.round(e*100)}%`;function ae(){u(),v(e=>n`<${se} close=${e} />`,{tall:!0})}function se({close:e}){let[t,a]=$(null),[o,s]=$(""),[c,r]=$(!1),A=async()=>{s("");try{a(await b("GET","/billing/refund-quote"))}catch(l){s(l.message||"Couldn’t work out your refund. Try again.")}};P(()=>{A()},[]);let I=async()=>{r(!0);try{let l=await b("POST","/billing/refund",{confirm:!0,amount:t.refund});u(20),e(),y(l.refunded?`Refunded ${w(l.refunded)}. It reaches your card in 5 to 10 days.`:"Your plan has been cancelled.",{ms:7e3}),await H().catch(()=>null),S()}catch(l){r(!1),l.data?.quote?(a(l.data.quote),y(l.message)):s(l.message)}},h=n`<${k} title="Cancel and refund" right=${n`<button class="link b" onClick=${e}>Close</button>`} />`;if(o)return n`${h}<div class="sheet-body"><p class="auth-err center">${o}</p></div>`;if(!t)return n`${h}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;if(!t.coolingOff)return n`${h}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${()=>{e(),f("cancel")}}>Cancel Plan</button></div>`;let M=Math.max(t.timeShare,t.renuShare);return n`
    ${h}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${w(t.refund)}</b>
        <span class="tile-u">of the ${w(t.paid)} you paid</span>
      </div>
      <${E} footer=${`We keep ${w(t.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${B(M)}), as the Terms of Sale say.`}>
        <${i} title="Time you’ve had" detail=${B(t.timeShare)} sub=${`${t.daysUsed} of ${t.periodDays} days`} />
        <${i} title="Renu messages used" detail=${B(t.renuShare)} sub=${`${t.used} of ${t.allowance}`} />
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${c} onClick=${I}>${c?"Refunding…":t.refund?`Cancel and Refund ${w(t.refund)}`:"Cancel Plan Now"}</button>
    </div>`}function K({b:e,onClose:t}){let a=p[e.plan]?.saved;return a?n`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${a}</span>
      <span class="row-sub">${e.planName} for ${p[e.plan].year} a year instead of ${p[e.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>f("yearly")}>Switch to Yearly</button>
      ${t&&n`<button class="link sm" onClick=${t}>Not Now</button>`}
    </div>
  </div>`:null}var _="renuvia.yearlyOffer";function fe(){let e=x(),[t,a]=$(()=>{try{return!!localStorage.getItem(_)}catch{return!1}});if(!Y()||!e)return null;if(e.state==="active"&&e.pastDue)return n`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>f("card")}>Update Card</button>
    </div>`;if(e.state==="active"&&e.yearlyOffer&&!t)return n`<${K} b=${e} onClose=${()=>{u(6);try{localStorage.setItem(_,"1")}catch{}a(!0)}} />`;if(e.state!=="trial")return null;let o=C(e.until),s=o<=2,c=o>=6,r=s?le(e)||"Choose a plan to keep everything going.":c?"Try asking Renu to build you a workout or talk you through a craving.":j(e);return n`<div class=${`card ai-card bill-trial ${s?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${c?()=>{u(),location.hash="#bot"}:R}>
      <${Z} left=${o} soon=${s} />
      <span class="row-main"><span class="row-title">${o===0?"Free trial ends today":`${U(o)} left in your trial`}</span>
        <span class="row-sub">${r}</span></span>
      <span class="bill-trial-go">${c?"Try Renu":"Plans"} ${d.chevron()}</span>
    </button>
  </div>`}function le(e,t=F()){let a=e.until-6048e5,o=new Date(a).toISOString().slice(0,10),s={checkins:Object.keys(t.checkins||{}).filter(r=>r>=o).length,cravings:(t.cravings||[]).filter(r=>r.t>=a&&r.beaten).length,workouts:(t.fitness?.workouts||[]).filter(r=>(r.end||r.start)>=a).length,renu:e.renu?.used||0},c=[s.checkins&&`${s.checkins} check-in${s.checkins===1?"":"s"}`,s.cravings&&`${s.cravings} craving${s.cravings===1?"":"s"} beaten`,s.workouts&&`${s.workouts} workout${s.workouts===1?"":"s"}`,s.renu&&`${s.renu} chat${s.renu===1?"":"s"} with Renu`].filter(Boolean);return c.length?`So far: ${c.join(", ")}.`:""}var oe=()=>import("./c-X6A3EB4M.js").then(e=>e.openSos());function me({user:e}){let t=x();return n`<div class="page bill-locked">
    <${D} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${R}>Choose a Plan</button>
    <p class="tiny muted center">From ${p.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${E} header="Always free">
      <${i} icon=${d.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${oe} />
      <${i} icon=${d.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${re} />
      <${i} icon=${d.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-NYNSSPVP.js").then(a=>a.openData())} />
      <${i} icon=${d.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-NYNSSPVP.js").then(a=>a.openDeleteAccount())} />
      <${i} icon=${d.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-NYNSSPVP.js").then(a=>a.logOutEverywhereLocal())} />
    <//>
  </div>`}function re(){v(e=>n`<${k} title="Need help now" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Free and confidential. In an emergency, always call 999.">
        <${i} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${i} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${i} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${i} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${i} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{p as a,Y as b,S as c,x as d,C as e,j as f,V as g,he as h,be as i,R as j,f as k,X as l,ee as m,ye as n,te as o,ae as p,fe as q,le as r,me as s,re as t};
