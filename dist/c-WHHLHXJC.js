/*r1*/
import{c as j}from"./c-XMI7YKR4.js";import{c as _,f as w,s as q}from"./c-T3QVEWKF.js";import{d as N}from"./c-HUXIUMHP.js";import{Aa as u,Ca as d,Ga as k,Ja as S,La as z,Na as A,Oa as c,R as I,Ta as g,b as p,c as E,e as W,f as a}from"./c-FJ3BFPOT.js";var h={base:{month:"£6.49",year:"£54.99",perMonth:"£4.58",save:"29%",saved:"£22.89"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%",saved:"£29.89"}},B={base:{name:"Renuvia",renu:150},plus:{name:"Renuvia Plus",renu:400}},X=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],x=null,G=new Set,M=()=>{let e=_()?.user?.access;return!!e&&e!=="open"};async function O(){if(!M())return null;try{x=await w("GET","/billing/status")}catch{}return G.forEach(e=>e(x)),x}function F(){let[e,t]=p(x);return E(()=>(G.add(t),x||O(),()=>G.delete(t)),[]),e}var C=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),T=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function J(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:t.left===0&&t.freesAt?`All ${t.allowance} used · more from ${C(t.freesAt)}`:t.fullFrom?`${t.used} of ${t.allowance} · ${t.fullAllowance+(t.extra||0)} from ${C(t.fullFrom)}`:`${t.used} of ${t.allowance} ${e.interval==="year"?"in the last 30 days":"this month"}${t.extra?` (${t.extra} from top-ups)`:""}`}function ee({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return a`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${J(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function ke(){let e=await O();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,n=t>=.95?95:t>=.8?80:0,s=`renuvia.renuWarn:${e.state}:${new Date().toISOString().slice(0,7)}`,l=0;try{l=Number(localStorage.getItem(s)||0)}catch{}if(!(!n||l>=n)){try{localStorage.setItem(s,String(n))}catch{}g(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month`,{ms:6e3})}}function Y({title:e,sub:t,size:n=72,compact:s=!1}){return a`<div class=${`bill-hero ${s?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${j} look=${I().bot?.look} size=${n} alive /></span>
    ${e&&a`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&a`<p class="bill-hero-s">${t}</p>`}
  </div>`}function te({left:e,total:t=7,soon:n}){let l=2*Math.PI*19,r=Math.max(.02,Math.min(1,e/t));return a`<svg class=${`bill-ring ${n?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(l*r).toFixed(1)} ${l.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var H=e=>`${e} ${e===1?"day":"days"}`;async function Se(){if(!M())return;let e=x||await O();if(!e?.on||e.state==="active")return;let t=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==t&&(localStorage.setItem("renuOffer",t),D())}function D(){u(),k(e=>a`<${ne} close=${e} />`,{tall:!0})}function ne({close:e}){let t=F(),[n,s]=p("year"),[l,r]=p("base"),[y,$]=p(!1),b=async()=>{$(!0);try{await Q("/billing/checkout",{plan:l,interval:n},"billing=done"),$(!1)}catch(o){$(!1),o.data?.manage?(e(),v()):g(o.message||"Couldn’t open payment. Try again.")}},f=t?.state==="ended",R=t?.state==="trial"?`${H(T(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:f?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return a`
    <${S} title="" right=${a`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${Y} title=${f?"Pick up where you left off":"Keep going with Renu"} sub=${R} />
      <${z} value=${n} onChange=${o=>{u(6),s(o)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(o=>{let m=l===o,i=n==="year";return a`<button key=${o} class=${`card bill-plan ${m?"ai-card on":"glass"}`} aria-pressed=${m} onClick=${()=>{u(6),r(o)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${m&&d.check()}</span>
            <b>${B[o].name}</b>
          </span>
          <span class="bill-amount"><b>${i?h[o].perMonth:h[o].month}</b><small>/month</small></span>
          <span class="bill-sub">${i?`${h[o].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${i?a`<span class="bill-save">You save ${h[o].saved} a year</span>`:a`<span class="bill-save soft">Save ${h[o].saved} a year with yearly</span>`}
          <span class="bill-renu">${N("sparkles")}<span><b>${B[o].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${X.map(([o,m])=>a`<span key=${m}>${N(o)}${m}</span>`)}</div>
      </div>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. For the first 14 days, while you can cancel for a refund, Renu’s messages are half your plan’s; the full amount opens on day 15. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-UTGZ7GRB.js").then(o=>o.openTerms())}>Terms of Sale</button></p>
    </div>
    <div class="bill-foot">
      <button class="btn bill-cta bill-cta-2 block big" disabled=${y} onClick=${b}>${y?a`<b>Opening Payment…</b>`:a`<b>Start ${B[l].name}${d.chevron()}</b>
        <small>${h[l][n]} a ${n==="year"?"year":"month"} · cancel any time</small>`}</button>
      <p class="tiny muted center bill-secure">${d.lock()} Secure payment by Stripe</p>
    </div>`}async function v(e){u();try{let t=await w("POST","/billing/portal",typeof e=="string"?{flow:e}:{});location.href=t.url}catch(t){g(t.message||"Couldn’t open your subscription. Try again.")}}var L=null;function ae(){return L||(L=new Promise((e,t)=>{if(window.Stripe){e(window.Stripe);return}let n=document.createElement("script");n.src="https://js.stripe.com/v3/",n.onload=()=>window.Stripe?e(window.Stripe):t(new Error("load")),n.onerror=()=>t(new Error("load")),document.head.appendChild(n)}).catch(e=>{throw L=null,e})),L}async function Q(e,t,n){let s=await w("POST",e,{...t,embedded:!0});if(s.url){location.href=s.url;return}k(l=>a`<${se} r=${s} close=${l} done=${n} />`,{tall:!0})}function se({r:e,close:t,done:n}){let s=W(null),[l,r]=p(""),[y,$]=p(!1);return E(()=>{let b=null,f=!1;return(async()=>{try{let R=await ae();if(f)return;if(b=await R(e.publishableKey).initEmbeddedCheckout({fetchClientSecret:async()=>e.clientSecret,onComplete:()=>{u(20),t(),setTimeout(()=>{location.hash=n},350)}}),f){b.destroy();return}b.mount(s.current),$(!0)}catch{f||r("Couldn’t load the payment form. Check your connection and try again.")}})(),()=>{f=!0;try{b?.destroy()}catch{}}},[]),a`
    <${S} title="Payment" right=${a`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-pay">
      ${l&&a`<p class="auth-err center">${l}</p>`}
      ${!y&&!l&&a`<p class="muted center bill-pay-wait">Loading secure payment…</p>`}
      <div class="bill-pay-form" ref=${s}></div>
      <p class="tiny muted center bill-secure">${d.lock()} Secure payment by Stripe. Renuvia never sees your card.</p>
    </div>`}var le="£1.99";async function oe(){u();try{await Q("/billing/topup",{},"billing=topup")}catch(e){e.data?.plans?D():g(e.message||"Couldn’t open payment. Try again.")}}function Ce(){let e=F();if(!M())return null;let t=e?e.state==="trial"?`Trial · ${T(e.until)} ${T(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return a`<${c} icon=${d.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${re} />`}function re(){u(),k(e=>a`<${ie} close=${e} />`,{tall:!0})}function ie({close:e}){let t=F();E(()=>{O()},[]);let n=a`<${S} title="" right=${a`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return a`${n}<div class="sheet-body"><${Y} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let s=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",l=t.state==="trial"?`${H(T(t.until))} left · ends ${C(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?C(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return a`
    ${n}
    <div class="sheet-body bill-sub-sheet">
      <${Y} title=${s} sub=${l} compact size=${56} />
      ${t.pastDue&&a`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${()=>v("card")}>Update Card</button></div>`}
      ${t.yearlyOffer&&a`<${V} b=${t} />`}
      ${t.renu?.allowance>0&&a`<div class="card glass pad bill-meter-card"><${ee} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":t.renu.fullFrom?`Half your plan’s messages for the first 14 days, while you can still cancel for a refund. Your full ${t.renu.fullAllowance} opens on ${C(t.renu.fullFrom)}.`:`${t.interval==="year"?`Up to ${t.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${t.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${t.topup&&a`<button class="card glass bill-topup tap" onClick=${oe}>
        <span class="bill-topup-ic">${N("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${le}</b></button>`}
      ${t.state==="active"?a`<button class="btn block bill-glass-btn" onClick=${()=>v()}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan and see receipts.</p>
            ${t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${ue}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!t.cancelAtPeriodEnd&&!t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${()=>v("cancel")}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${t.until?C(t.until):"the end of the period"}.</p>`}`:a`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(D,350)}}>Choose a Plan</button>`}
    </div>`}var P=e=>`£${(e/100).toFixed(2)}`,U=e=>`${Math.round(e*100)}%`,ce=[["too_expensive","Too expensive"],["unused","I didn’t use it enough"],["low_quality","Renu wasn’t helpful enough"],["missing_features","Missing something I need"],["switched_service","Using something else"],["other","Something else"]];function ue(){u(),k(e=>a`<${de} close=${e} />`,{tall:!0})}function de({close:e}){let[t,n]=p(null),[s,l]=p(""),[r,y]=p(!1),[$,b]=p(null),f=async()=>{l("");try{n(await w("GET","/billing/refund-quote"))}catch(i){l(i.message||"Couldn’t work out your refund. Try again.")}};E(()=>{f()},[]);let R=async()=>{y(!0);try{let i=await w("POST","/billing/refund",{confirm:!0,amount:t.refund,...$?{reason:$}:{}});u(20),e(),g(i.refunded?`Refunded ${P(i.refunded)}. It reaches your card in 5 to 10 days.`:"Your plan has been cancelled.",{ms:7e3}),await q().catch(()=>null),O()}catch(i){y(!1),i.data?.quote?(n(i.data.quote),g(i.message)):l(i.message)}},o=a`<${S} title="Cancel and refund" right=${a`<button class="link b" onClick=${e}>Close</button>`} />`;if(s)return a`${o}<div class="sheet-body"><p class="auth-err center">${s}</p></div>`;if(!t)return a`${o}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;if(!t.coolingOff)return a`${o}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${()=>{e(),v("cancel")}}>Cancel Plan</button></div>`;let m=Math.max(t.timeShare,t.renuShare);return a`
    ${o}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${P(t.refund)}</b>
        <span class="tile-u">of the ${P(t.paid)} you paid</span>
      </div>
      <${A} footer=${`We keep ${P(t.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${U(m)}), as the Terms of Sale say.`}>
        <${c} title="Time you’ve had" detail=${U(t.timeShare)} sub=${`${t.daysUsed} of ${t.periodDays} days`} />
        <${c} title="Renu messages used" detail=${U(t.renuShare)} sub=${`${t.used} of ${t.allowance}`} />
      <//>
      <${A} header="Why are you leaving? (optional)">
        ${ce.map(([i,Z])=>a`<${c} key=${i} title=${Z} className="bill-reason" detail=${$===i?d.check():""} onClick=${()=>{u(6),b($===i?null:i)}} />`)}
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${r} onClick=${R}>${r?"Refunding…":t.refund?`Cancel and Refund ${P(t.refund)}`:"Cancel Plan Now"}</button>
    </div>`}function V({b:e,onClose:t}){let n=h[e.plan]?.saved;return n?a`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${n}</span>
      <span class="row-sub">${e.planName} for ${h[e.plan].year} a year instead of ${h[e.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>v("yearly")}>Switch to Yearly</button>
      ${t&&a`<button class="link sm" onClick=${t}>Not Now</button>`}
    </div>
  </div>`:null}var K="renuvia.yearlyOffer";function xe(){let e=F(),[t,n]=p(()=>{try{return!!localStorage.getItem(K)}catch{return!1}});if(!M()||!e)return null;if(e.state==="active"&&e.pastDue)return a`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>v("card")}>Update Card</button>
    </div>`;if(e.state==="active"&&e.yearlyOffer&&!t)return a`<${V} b=${e} onClose=${()=>{u(6);try{localStorage.setItem(K,"1")}catch{}n(!0)}} />`;if(e.state!=="trial")return null;let s=T(e.until),l=s<=2,r=s>=6,y=l?$e(e)||"Choose a plan to keep everything going.":r?"Try asking Renu to build you a workout or talk you through a craving.":J(e);return a`<div class=${`card ai-card bill-trial ${l?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${r?()=>{u(),location.hash="#bot"}:D}>
      <${te} left=${s} soon=${l} />
      <span class="row-main"><span class="row-title">${s===0?"Free trial ends today":`${H(s)} left in your trial`}</span>
        <span class="row-sub">${y}</span></span>
      <span class="bill-trial-go">${r?"Try Renu":"Plans"} ${d.chevron()}</span>
    </button>
  </div>`}function pe(e,t=I()){let n=e?.trialEnd||(e?.state==="trial"?e.until:null);if(!n)return null;let s=n-7*864e5,l=new Date(s).toISOString().slice(0,10);return{checkins:Object.keys(t.checkins||{}).filter(r=>r>=l).length,cravings:(t.cravings||[]).filter(r=>r.t>=s&&r.t<=n&&r.beaten).length,workouts:(t.fitness?.workouts||[]).filter(r=>(r.end||r.start)>=s&&(r.end||r.start)<=n).length,renu:e.state==="trial"&&e.renu?.used||0}}function $e(e,t=I()){let n=pe(e,t);if(!n)return"";let s=[n.checkins&&`${n.checkins} check-in${n.checkins===1?"":"s"}`,n.cravings&&`${n.cravings} craving${n.cravings===1?"":"s"} beaten`,n.workouts&&`${n.workouts} workout${n.workouts===1?"":"s"}`,n.renu&&`${n.renu} chat${n.renu===1?"":"s"} with Renu`].filter(Boolean);return s.length?`So far: ${s.join(", ")}.`:""}var he=()=>import("./c-5BN6HEOG.js").then(e=>e.openSos());function Re({user:e}){let t=F();return a`<div class="page bill-locked">
    <${Y} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${D}>Choose a Plan</button>
    <p class="tiny muted center">From ${h.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${A} header="Always free">
      <${c} icon=${d.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${he} />
      <${c} icon=${d.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${ye} />
      <${c} icon=${d.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-TYNQLG5B.js").then(n=>n.openData())} />
      <${c} icon=${d.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-TYNQLG5B.js").then(n=>n.openDeleteAccount())} />
      <${c} icon=${d.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-TYNQLG5B.js").then(n=>n.logOutEverywhereLocal())} />
    <//>
  </div>`}function ye(){k(e=>a`<${S} title="Need help now" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${A} footer="Free and confidential. In an emergency, always call 999.">
        <${c} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${c} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${c} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${c} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${c} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{h as a,M as b,O as c,F as d,T as e,J as f,ee as g,ke as h,Se as i,D as j,v as k,le as l,oe as m,Ce as n,re as o,ue as p,xe as q,pe as r,$e as s,Re as t,ye as u};
