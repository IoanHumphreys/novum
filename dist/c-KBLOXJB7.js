/*r1*/
import{c as q}from"./c-FANAICLH.js";import{c as H,f as y,s as W}from"./c-EIEP73QQ.js";import{d as D}from"./c-KDZGUY6L.js";import{Aa as d,Ca as p,Ga as w,Ja as C,La as _,Na as S,Oa as c,R as M,Ta as m,b as $,c as O,f as n}from"./c-JFW7XU6C.js";var h={base:{month:"£6.49",year:"£54.99",perMonth:"£4.58",save:"29%",saved:"£22.89"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%",saved:"£29.89"}},B={base:{name:"Renuvia",renu:150},plus:{name:"Renuvia Plus",renu:400}},V=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],k=null,L=new Set,I=()=>{let t=H()?.user?.access;return!!t&&t!=="open"};async function A(){if(!I())return null;try{k=await y("GET","/billing/status")}catch{}return L.forEach(t=>t(k)),k}function E(){let[t,e]=$(k);return O(()=>(L.add(e),k||A(),()=>L.delete(e)),[]),t}var v=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),R=t=>Math.max(0,Math.ceil((t-Date.now())/864e5));function j(t){if(!t?.renu)return"";let e=t.renu;return t.state==="trial"?`${e.used} of ${e.allowance} trial messages`:e.left===0&&e.freesAt?`All ${e.allowance} used · more from ${v(e.freesAt)}`:e.fullFrom?`${e.used} of ${e.allowance} · ${e.fullAllowance+(e.extra||0)} from ${v(e.fullFrom)}`:`${e.used} of ${e.allowance} ${t.interval==="year"?"in the last 30 days":"this month"}${e.extra?` (${e.extra} from top-ups)`:""}`}function Z({b:t}){if(!t?.renu?.allowance)return null;let e=Math.min(100,t.renu.used/t.renu.allowance*100);return n`<div class=${`bill-meter ${e>=95?"hi":e>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${j(t)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${t.renu.allowance} aria-valuenow=${t.renu.used}><i style=${`width:${e}%`}></i></div>
  </div>`}async function be(){let t=await A();if(!t?.renu?.allowance)return;let e=t.renu.used/t.renu.allowance,a=e>=.95?95:e>=.8?80:0,o=`renuvia.renuWarn:${t.state}:${new Date().toISOString().slice(0,7)}`,s=0;try{s=Number(localStorage.getItem(o)||0)}catch{}if(!(!a||s>=a)){try{localStorage.setItem(o,String(a))}catch{}m(t.state==="trial"?`${t.renu.left} trial messages left with Renu`:`${t.renu.left} Renu messages left this month`,{ms:6e3})}}function F({title:t,sub:e,size:a=72,compact:o=!1}){return n`<div class=${`bill-hero ${o?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${q} look=${M().bot?.look} size=${a} alive /></span>
    ${t&&n`<h2 class="bill-hero-t">${t}</h2>`}
    ${e&&n`<p class="bill-hero-s">${e}</p>`}
  </div>`}function J({left:t,total:e=7,soon:a}){let s=2*Math.PI*19,u=Math.max(.02,Math.min(1,t/e));return n`<svg class=${`bill-ring ${a?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(s*u).toFixed(1)} ${s.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${t}</text>
  </svg>`}var G=t=>`${t} ${t===1?"day":"days"}`;async function ye(){if(!I())return;let t=k||await A();if(!t?.on||t.state==="active")return;let e=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==e&&(localStorage.setItem("renuOffer",e),P())}function P(){d(),w(t=>n`<${X} close=${t} />`,{tall:!0})}function X({close:t}){let e=E(),[a,o]=$("year"),[s,u]=$("base"),[i,b]=$(!1),N=async()=>{b(!0);try{let l=await y("POST","/billing/checkout",{plan:s,interval:a});location.href=l.url}catch(l){b(!1),l.data?.manage?(t(),g()):m(l.message||"Couldn’t open payment. Try again.")}},T=e?.state==="ended",Y=e?.state==="trial"?`${G(R(e.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:T?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return n`
    <${C} title="" right=${n`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${F} title=${T?"Pick up where you left off":"Keep going with Renu"} sub=${Y} />
      <${_} value=${a} onChange=${l=>{d(6),o(l)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(l=>{let f=s===l,r=a==="year";return n`<button key=${l} class=${`card bill-plan ${f?"ai-card on":"glass"}`} aria-pressed=${f} onClick=${()=>{d(6),u(l)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${f&&p.check()}</span>
            <b>${B[l].name}</b>
          </span>
          <span class="bill-amount"><b>${r?h[l].perMonth:h[l].month}</b><small>/month</small></span>
          <span class="bill-sub">${r?`${h[l].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${r?n`<span class="bill-save">You save ${h[l].saved} a year</span>`:n`<span class="bill-save soft">Save ${h[l].saved} a year with yearly</span>`}
          <span class="bill-renu">${D("sparkles")}<span><b>${B[l].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${V.map(([l,f])=>n`<span key=${f}>${D(l)}${f}</span>`)}</div>
      </div>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. For the first 14 days, while you can cancel for a refund, Renu’s messages are half your plan’s; the full amount opens on day 15. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-T5KVCOPJ.js").then(l=>l.openTerms())}>Terms of Sale</button></p>
    </div>
    <div class="bill-foot">
      <button class="btn bill-cta bill-cta-2 block big" disabled=${i} onClick=${N}>${i?n`<b>Opening Payment…</b>`:n`<b>Start ${B[s].name}${p.chevron()}</b>
        <small>${h[s][a]} a ${a==="year"?"year":"month"} · cancel any time</small>`}</button>
      <p class="tiny muted center bill-secure">${p.lock()} Secure payment by Stripe</p>
    </div>`}async function g(t){d();try{let e=await y("POST","/billing/portal",typeof t=="string"?{flow:t}:{});location.href=e.url}catch(e){m(e.message||"Couldn’t open your subscription. Try again.")}}var ee="£1.99";async function te(){d();try{let t=await y("POST","/billing/topup",{});location.href=t.url}catch(t){t.data?.plans?P():m(t.message||"Couldn’t open payment. Try again.")}}function me(){let t=E();if(!I())return null;let e=t?t.state==="trial"?`Trial · ${R(t.until)} ${R(t.until)===1?"day":"days"} left`:t.state==="active"?`${t.planName}${t.pastDue?" · card problem":""}`:"Ended":"";return n`<${c} icon=${p.star()} tint="#5AC8FA" title="Subscription" detail=${e} chevron onClick=${ne} />`}function ne(){d(),w(t=>n`<${ae} close=${t} />`,{tall:!0})}function ae({close:t}){let e=E();O(()=>{A()},[]);let a=n`<${C} title="" right=${n`<button class="link b" onClick=${t}>Done</button>`} />`;if(!e)return n`${a}<div class="sheet-body"><${F} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let o=e.state==="trial"?"Free trial":e.state==="active"?e.planName:"No plan",s=e.state==="trial"?`${G(R(e.until))} left · ends ${v(e.until)}`:e.state==="active"?`${e.interval==="year"?"Yearly":"Monthly"} · ${e.cancelAtPeriodEnd?"ends":"renews"} ${e.until?v(e.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return n`
    ${a}
    <div class="sheet-body bill-sub-sheet">
      <${F} title=${o} sub=${s} compact size=${56} />
      ${e.pastDue&&n`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${()=>g("card")}>Update Card</button></div>`}
      ${e.yearlyOffer&&n`<${K} b=${e} />`}
      ${e.renu?.allowance>0&&n`<div class="card glass pad bill-meter-card"><${Z} b=${e} />
        <p class="tiny muted">${e.state==="trial"?"Your trial includes 25 messages with Renu.":e.renu.fullFrom?`Half your plan’s messages for the first 14 days, while you can still cancel for a refund. Your full ${e.renu.fullAllowance} opens on ${v(e.renu.fullFrom)}.`:`${e.interval==="year"?`Up to ${e.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${e.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${e.topup&&n`<button class="card glass bill-topup tap" onClick=${te}>
        <span class="bill-topup-ic">${D("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${ee}</b></button>`}
      ${e.state==="active"?n`<button class="btn block bill-glass-btn" onClick=${()=>g()}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan and see receipts.</p>
            ${e.refundable&&n`<div class="bill-cancel"><button class="link sm" onClick=${le}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!e.cancelAtPeriodEnd&&!e.refundable&&n`<div class="bill-cancel"><button class="link sm" onClick=${()=>g("cancel")}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${e.until?v(e.until):"the end of the period"}.</p>`}`:n`<button class="btn bill-cta block big" onClick=${()=>{t(),setTimeout(P,350)}}>Choose a Plan</button>`}
    </div>`}var x=t=>`£${(t/100).toFixed(2)}`,U=t=>`${Math.round(t*100)}%`,se=[["too_expensive","Too expensive"],["unused","I didn’t use it enough"],["low_quality","Renu wasn’t helpful enough"],["missing_features","Missing something I need"],["switched_service","Using something else"],["other","Something else"]];function le(){d(),w(t=>n`<${oe} close=${t} />`,{tall:!0})}function oe({close:t}){let[e,a]=$(null),[o,s]=$(""),[u,i]=$(!1),[b,N]=$(null),T=async()=>{s("");try{a(await y("GET","/billing/refund-quote"))}catch(r){s(r.message||"Couldn’t work out your refund. Try again.")}};O(()=>{T()},[]);let Y=async()=>{i(!0);try{let r=await y("POST","/billing/refund",{confirm:!0,amount:e.refund,...b?{reason:b}:{}});d(20),t(),m(r.refunded?`Refunded ${x(r.refunded)}. It reaches your card in 5 to 10 days.`:"Your plan has been cancelled.",{ms:7e3}),await W().catch(()=>null),A()}catch(r){i(!1),r.data?.quote?(a(r.data.quote),m(r.message)):s(r.message)}},l=n`<${C} title="Cancel and refund" right=${n`<button class="link b" onClick=${t}>Close</button>`} />`;if(o)return n`${l}<div class="sheet-body"><p class="auth-err center">${o}</p></div>`;if(!e)return n`${l}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;if(!e.coolingOff)return n`${l}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${()=>{t(),g("cancel")}}>Cancel Plan</button></div>`;let f=Math.max(e.timeShare,e.renuShare);return n`
    ${l}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${x(e.refund)}</b>
        <span class="tile-u">of the ${x(e.paid)} you paid</span>
      </div>
      <${S} footer=${`We keep ${x(e.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${U(f)}), as the Terms of Sale say.`}>
        <${c} title="Time you’ve had" detail=${U(e.timeShare)} sub=${`${e.daysUsed} of ${e.periodDays} days`} />
        <${c} title="Renu messages used" detail=${U(e.renuShare)} sub=${`${e.used} of ${e.allowance}`} />
      <//>
      <${S} header="Why are you leaving? (optional)">
        ${se.map(([r,Q])=>n`<${c} key=${r} title=${Q} className="bill-reason" detail=${b===r?p.check():""} onClick=${()=>{d(6),N(b===r?null:r)}} />`)}
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${u} onClick=${Y}>${u?"Refunding…":e.refund?`Cancel and Refund ${x(e.refund)}`:"Cancel Plan Now"}</button>
    </div>`}function K({b:t,onClose:e}){let a=h[t.plan]?.saved;return a?n`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${a}</span>
      <span class="row-sub">${t.planName} for ${h[t.plan].year} a year instead of ${h[t.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>g("yearly")}>Switch to Yearly</button>
      ${e&&n`<button class="link sm" onClick=${e}>Not Now</button>`}
    </div>
  </div>`:null}var z="renuvia.yearlyOffer";function ge(){let t=E(),[e,a]=$(()=>{try{return!!localStorage.getItem(z)}catch{return!1}});if(!I()||!t)return null;if(t.state==="active"&&t.pastDue)return n`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>g("card")}>Update Card</button>
    </div>`;if(t.state==="active"&&t.yearlyOffer&&!e)return n`<${K} b=${t} onClose=${()=>{d(6);try{localStorage.setItem(z,"1")}catch{}a(!0)}} />`;if(t.state!=="trial")return null;let o=R(t.until),s=o<=2,u=o>=6,i=s?re(t)||"Choose a plan to keep everything going.":u?"Try asking Renu to build you a workout or talk you through a craving.":j(t);return n`<div class=${`card ai-card bill-trial ${s?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${u?()=>{d(),location.hash="#bot"}:P}>
      <${J} left=${o} soon=${s} />
      <span class="row-main"><span class="row-title">${o===0?"Free trial ends today":`${G(o)} left in your trial`}</span>
        <span class="row-sub">${i}</span></span>
      <span class="bill-trial-go">${u?"Try Renu":"Plans"} ${p.chevron()}</span>
    </button>
  </div>`}function re(t,e=M()){let a=t.until-6048e5,o=new Date(a).toISOString().slice(0,10),s={checkins:Object.keys(e.checkins||{}).filter(i=>i>=o).length,cravings:(e.cravings||[]).filter(i=>i.t>=a&&i.beaten).length,workouts:(e.fitness?.workouts||[]).filter(i=>(i.end||i.start)>=a).length,renu:t.renu?.used||0},u=[s.checkins&&`${s.checkins} check-in${s.checkins===1?"":"s"}`,s.cravings&&`${s.cravings} craving${s.cravings===1?"":"s"} beaten`,s.workouts&&`${s.workouts} workout${s.workouts===1?"":"s"}`,s.renu&&`${s.renu} chat${s.renu===1?"":"s"} with Renu`].filter(Boolean);return u.length?`So far: ${u.join(", ")}.`:""}var ie=()=>import("./c-X6A3EB4M.js").then(t=>t.openSos());function ve({user:t}){let e=E();return n`<div class="page bill-locked">
    <${F} size=${88} title=${e?.state==="ended"&&e?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${t?.firstName?`, ${t.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${P}>Choose a Plan</button>
    <p class="tiny muted center">From ${h.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${S} header="Always free">
      <${c} icon=${p.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${ie} />
      <${c} icon=${p.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${ce} />
      <${c} icon=${p.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-R2R73EKT.js").then(a=>a.openData())} />
      <${c} icon=${p.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-R2R73EKT.js").then(a=>a.openDeleteAccount())} />
      <${c} icon=${p.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-R2R73EKT.js").then(a=>a.logOutEverywhereLocal())} />
    <//>
  </div>`}function ce(){w(t=>n`<${C} title="Need help now" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${S} footer="Free and confidential. In an emergency, always call 999.">
        <${c} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${c} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${c} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${c} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${c} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{h as a,I as b,A as c,E as d,R as e,j as f,Z as g,be as h,ye as i,P as j,g as k,ee as l,te as m,me as n,ne as o,le as p,ge as q,re as r,ve as s,ce as t};
