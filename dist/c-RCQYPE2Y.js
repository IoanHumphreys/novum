/*r1*/
import{c as q}from"./c-FANAICLH.js";import{c as H,f as y,s as W}from"./c-EIEP73QQ.js";import{d as F}from"./c-KDZGUY6L.js";import{Aa as u,Ca as d,Ga as w,Ja as S,La as _,Na as C,Oa as c,R as D,Ta as m,b as p,c as O,f as a}from"./c-JFW7XU6C.js";var $={base:{month:"£6.49",year:"£54.99",perMonth:"£4.58",save:"29%",saved:"£22.89"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%",saved:"£29.89"}},B={base:{name:"Renuvia",renu:150},plus:{name:"Renuvia Plus",renu:400}},V=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],k=null,L=new Set,N=()=>{let e=H()?.user?.access;return!!e&&e!=="open"};async function A(){if(!N())return null;try{k=await y("GET","/billing/status")}catch{}return L.forEach(e=>e(k)),k}function E(){let[e,t]=p(k);return O(()=>(L.add(t),k||A(),()=>L.delete(t)),[]),e}var v=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),R=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function j(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:t.left===0&&t.freesAt?`All ${t.allowance} used · more from ${v(t.freesAt)}`:t.fullFrom?`${t.used} of ${t.allowance} · ${t.fullAllowance+(t.extra||0)} from ${v(t.fullFrom)}`:`${t.used} of ${t.allowance} ${e.interval==="year"?"in the last 30 days":"this month"}${t.extra?` (${t.extra} from top-ups)`:""}`}function Z({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return a`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${j(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function ye(){let e=await A();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,n=t>=.95?95:t>=.8?80:0,l=`renuvia.renuWarn:${e.state}:${new Date().toISOString().slice(0,7)}`,o=0;try{o=Number(localStorage.getItem(l)||0)}catch{}if(!(!n||o>=n)){try{localStorage.setItem(l,String(n))}catch{}m(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month`,{ms:6e3})}}function I({title:e,sub:t,size:n=72,compact:l=!1}){return a`<div class=${`bill-hero ${l?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${q} look=${D().bot?.look} size=${n} alive /></span>
    ${e&&a`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&a`<p class="bill-hero-s">${t}</p>`}
  </div>`}function J({left:e,total:t=7,soon:n}){let o=2*Math.PI*19,r=Math.max(.02,Math.min(1,e/t));return a`<svg class=${`bill-ring ${n?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(o*r).toFixed(1)} ${o.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var G=e=>`${e} ${e===1?"day":"days"}`;async function me(){if(!N())return;let e=k||await A();if(!e?.on||e.state==="active")return;let t=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==t&&(localStorage.setItem("renuOffer",t),P())}function P(){u(),w(e=>a`<${X} close=${e} />`,{tall:!0})}function X({close:e}){let t=E(),[n,l]=p("year"),[o,r]=p("base"),[f,b]=p(!1),Y=async()=>{b(!0);try{let s=await y("POST","/billing/checkout",{plan:o,interval:n});location.href=s.url}catch(s){b(!1),s.data?.manage?(e(),g()):m(s.message||"Couldn’t open payment. Try again.")}},T=t?.state==="ended",M=t?.state==="trial"?`${G(R(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:T?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return a`
    <${S} title="" right=${a`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${I} title=${T?"Pick up where you left off":"Keep going with Renu"} sub=${M} />
      <${_} value=${n} onChange=${s=>{u(6),l(s)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(s=>{let h=o===s,i=n==="year";return a`<button key=${s} class=${`card bill-plan ${h?"ai-card on":"glass"}`} aria-pressed=${h} onClick=${()=>{u(6),r(s)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${h&&d.check()}</span>
            <b>${B[s].name}</b>
          </span>
          <span class="bill-amount"><b>${i?$[s].perMonth:$[s].month}</b><small>/month</small></span>
          <span class="bill-sub">${i?`${$[s].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${i?a`<span class="bill-save">You save ${$[s].saved} a year</span>`:a`<span class="bill-save soft">Save ${$[s].saved} a year with yearly</span>`}
          <span class="bill-renu">${F("sparkles")}<span><b>${B[s].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${V.map(([s,h])=>a`<span key=${h}>${F(s)}${h}</span>`)}</div>
      </div>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. For the first 14 days, while you can cancel for a refund, Renu’s messages are half your plan’s; the full amount opens on day 15. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-T5KVCOPJ.js").then(s=>s.openTerms())}>Terms of Sale</button></p>
    </div>
    <div class="bill-foot">
      <button class="btn bill-cta bill-cta-2 block big" disabled=${f} onClick=${Y}>${f?a`<b>Opening Payment…</b>`:a`<b>Start ${B[o].name}${d.chevron()}</b>
        <small>${$[o][n]} a ${n==="year"?"year":"month"} · cancel any time</small>`}</button>
      <p class="tiny muted center bill-secure">${d.lock()} Secure payment by Stripe</p>
    </div>`}async function g(e){u();try{let t=await y("POST","/billing/portal",typeof e=="string"?{flow:e}:{});location.href=t.url}catch(t){m(t.message||"Couldn’t open your subscription. Try again.")}}var ee="£1.99";async function te(){u();try{let e=await y("POST","/billing/topup",{});location.href=e.url}catch(e){e.data?.plans?P():m(e.message||"Couldn’t open payment. Try again.")}}function ge(){let e=E();if(!N())return null;let t=e?e.state==="trial"?`Trial · ${R(e.until)} ${R(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return a`<${c} icon=${d.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${ne} />`}function ne(){u(),w(e=>a`<${ae} close=${e} />`,{tall:!0})}function ae({close:e}){let t=E();O(()=>{A()},[]);let n=a`<${S} title="" right=${a`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return a`${n}<div class="sheet-body"><${I} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let l=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",o=t.state==="trial"?`${G(R(t.until))} left · ends ${v(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?v(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return a`
    ${n}
    <div class="sheet-body bill-sub-sheet">
      <${I} title=${l} sub=${o} compact size=${56} />
      ${t.pastDue&&a`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${()=>g("card")}>Update Card</button></div>`}
      ${t.yearlyOffer&&a`<${K} b=${t} />`}
      ${t.renu?.allowance>0&&a`<div class="card glass pad bill-meter-card"><${Z} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":t.renu.fullFrom?`Half your plan’s messages for the first 14 days, while you can still cancel for a refund. Your full ${t.renu.fullAllowance} opens on ${v(t.renu.fullFrom)}.`:`${t.interval==="year"?`Up to ${t.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${t.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${t.topup&&a`<button class="card glass bill-topup tap" onClick=${te}>
        <span class="bill-topup-ic">${F("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${ee}</b></button>`}
      ${t.state==="active"?a`<button class="btn block bill-glass-btn" onClick=${()=>g()}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan and see receipts.</p>
            ${t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${le}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!t.cancelAtPeriodEnd&&!t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${()=>g("cancel")}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${t.until?v(t.until):"the end of the period"}.</p>`}`:a`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(P,350)}}>Choose a Plan</button>`}
    </div>`}var x=e=>`£${(e/100).toFixed(2)}`,U=e=>`${Math.round(e*100)}%`,se=[["too_expensive","Too expensive"],["unused","I didn’t use it enough"],["low_quality","Renu wasn’t helpful enough"],["missing_features","Missing something I need"],["switched_service","Using something else"],["other","Something else"]];function le(){u(),w(e=>a`<${oe} close=${e} />`,{tall:!0})}function oe({close:e}){let[t,n]=p(null),[l,o]=p(""),[r,f]=p(!1),[b,Y]=p(null),T=async()=>{o("");try{n(await y("GET","/billing/refund-quote"))}catch(i){o(i.message||"Couldn’t work out your refund. Try again.")}};O(()=>{T()},[]);let M=async()=>{f(!0);try{let i=await y("POST","/billing/refund",{confirm:!0,amount:t.refund,...b?{reason:b}:{}});u(20),e(),m(i.refunded?`Refunded ${x(i.refunded)}. It reaches your card in 5 to 10 days.`:"Your plan has been cancelled.",{ms:7e3}),await W().catch(()=>null),A()}catch(i){f(!1),i.data?.quote?(n(i.data.quote),m(i.message)):o(i.message)}},s=a`<${S} title="Cancel and refund" right=${a`<button class="link b" onClick=${e}>Close</button>`} />`;if(l)return a`${s}<div class="sheet-body"><p class="auth-err center">${l}</p></div>`;if(!t)return a`${s}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;if(!t.coolingOff)return a`${s}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${()=>{e(),g("cancel")}}>Cancel Plan</button></div>`;let h=Math.max(t.timeShare,t.renuShare);return a`
    ${s}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${x(t.refund)}</b>
        <span class="tile-u">of the ${x(t.paid)} you paid</span>
      </div>
      <${C} footer=${`We keep ${x(t.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${U(h)}), as the Terms of Sale say.`}>
        <${c} title="Time you’ve had" detail=${U(t.timeShare)} sub=${`${t.daysUsed} of ${t.periodDays} days`} />
        <${c} title="Renu messages used" detail=${U(t.renuShare)} sub=${`${t.used} of ${t.allowance}`} />
      <//>
      <${C} header="Why are you leaving? (optional)">
        ${se.map(([i,Q])=>a`<${c} key=${i} title=${Q} className="bill-reason" detail=${b===i?d.check():""} onClick=${()=>{u(6),Y(b===i?null:i)}} />`)}
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${r} onClick=${M}>${r?"Refunding…":t.refund?`Cancel and Refund ${x(t.refund)}`:"Cancel Plan Now"}</button>
    </div>`}function K({b:e,onClose:t}){let n=$[e.plan]?.saved;return n?a`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${n}</span>
      <span class="row-sub">${e.planName} for ${$[e.plan].year} a year instead of ${$[e.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>g("yearly")}>Switch to Yearly</button>
      ${t&&a`<button class="link sm" onClick=${t}>Not Now</button>`}
    </div>
  </div>`:null}var z="renuvia.yearlyOffer";function ve(){let e=E(),[t,n]=p(()=>{try{return!!localStorage.getItem(z)}catch{return!1}});if(!N()||!e)return null;if(e.state==="active"&&e.pastDue)return a`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>g("card")}>Update Card</button>
    </div>`;if(e.state==="active"&&e.yearlyOffer&&!t)return a`<${K} b=${e} onClose=${()=>{u(6);try{localStorage.setItem(z,"1")}catch{}n(!0)}} />`;if(e.state!=="trial")return null;let l=R(e.until),o=l<=2,r=l>=6,f=o?ie(e)||"Choose a plan to keep everything going.":r?"Try asking Renu to build you a workout or talk you through a craving.":j(e);return a`<div class=${`card ai-card bill-trial ${o?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${r?()=>{u(),location.hash="#bot"}:P}>
      <${J} left=${l} soon=${o} />
      <span class="row-main"><span class="row-title">${l===0?"Free trial ends today":`${G(l)} left in your trial`}</span>
        <span class="row-sub">${f}</span></span>
      <span class="bill-trial-go">${r?"Try Renu":"Plans"} ${d.chevron()}</span>
    </button>
  </div>`}function re(e,t=D()){let n=e?.trialEnd||(e?.state==="trial"?e.until:null);if(!n)return null;let l=n-7*864e5,o=new Date(l).toISOString().slice(0,10);return{checkins:Object.keys(t.checkins||{}).filter(r=>r>=o).length,cravings:(t.cravings||[]).filter(r=>r.t>=l&&r.t<=n&&r.beaten).length,workouts:(t.fitness?.workouts||[]).filter(r=>(r.end||r.start)>=l&&(r.end||r.start)<=n).length,renu:e.state==="trial"&&e.renu?.used||0}}function ie(e,t=D()){let n=re(e,t);if(!n)return"";let l=[n.checkins&&`${n.checkins} check-in${n.checkins===1?"":"s"}`,n.cravings&&`${n.cravings} craving${n.cravings===1?"":"s"} beaten`,n.workouts&&`${n.workouts} workout${n.workouts===1?"":"s"}`,n.renu&&`${n.renu} chat${n.renu===1?"":"s"} with Renu`].filter(Boolean);return l.length?`So far: ${l.join(", ")}.`:""}var ce=()=>import("./c-X6A3EB4M.js").then(e=>e.openSos());function ke({user:e}){let t=E();return a`<div class="page bill-locked">
    <${I} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${P}>Choose a Plan</button>
    <p class="tiny muted center">From ${$.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${C} header="Always free">
      <${c} icon=${d.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${ce} />
      <${c} icon=${d.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${ue} />
      <${c} icon=${d.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-A7OFKBGT.js").then(n=>n.openData())} />
      <${c} icon=${d.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-A7OFKBGT.js").then(n=>n.openDeleteAccount())} />
      <${c} icon=${d.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-A7OFKBGT.js").then(n=>n.logOutEverywhereLocal())} />
    <//>
  </div>`}function ue(){w(e=>a`<${S} title="Need help now" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${C} footer="Free and confidential. In an emergency, always call 999.">
        <${c} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${c} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${c} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${c} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${c} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{$ as a,N as b,A as c,E as d,R as e,j as f,Z as g,ye as h,me as i,P as j,g as k,ee as l,te as m,ge as n,ne as o,le as p,ve as q,re as r,ie as s,ke as t,ue as u};
