/*r1*/
import{c as j}from"./c-XMI7YKR4.js";import{c as W,f as g,s as q}from"./c-T3QVEWKF.js";import{d as I}from"./c-HUXIUMHP.js";import{Aa as d,Ca as $,Ga as v,Ja as w,La as z,Na as x,Oa as u,R as N,Ta as k,b as p,c as S,e as H,f as a}from"./c-FJ3BFPOT.js";var b={base:{month:"£6.49",year:"£59.99",perMonth:"£5.00",save:"23%",saved:"£17.89"},plus:{month:"£9.99",year:"£99.99",perMonth:"£8.33",save:"17%",saved:"£19.89"}},B={base:{name:"Renuvia",renu:150},plus:{name:"Renuvia Plus",renu:400}},X=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],A=null,G=new Set,M=()=>{let e=W()?.user?.access;return!!e&&e!=="open"};async function D(){if(!M())return null;try{A=await g("GET","/billing/status")}catch{}return G.forEach(e=>e(A)),A}function O(){let[e,t]=p(A);return S(()=>(G.add(t),A||D(),()=>G.delete(t)),[]),e}var E=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),T=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function J(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:t.left===0&&t.freesAt?`All ${t.allowance} used · more from ${E(t.freesAt)}`:t.fullFrom?`${t.used} of ${t.allowance} · ${t.fullAllowance+(t.extra||0)} from ${E(t.fullFrom)}`:`${t.used} of ${t.allowance} ${e.interval==="year"?"in the last 30 days":"this month"}${t.extra?` (${t.extra} from top-ups)`:""}`}function ee({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return a`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${J(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function Se(){let e=await D();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,n=t>=.95?95:t>=.8?80:0,s=`renuvia.renuWarn:${e.state}:${new Date().toISOString().slice(0,7)}`,l=0;try{l=Number(localStorage.getItem(s)||0)}catch{}if(!(!n||l>=n)){try{localStorage.setItem(s,String(n))}catch{}k(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month`,{ms:6e3})}}function Y({title:e,sub:t,size:n=72,compact:s=!1}){return a`<div class=${`bill-hero ${s?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${j} look=${N().bot?.look} size=${n} alive /></span>
    ${e&&a`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&a`<p class="bill-hero-s">${t}</p>`}
  </div>`}function te({left:e,total:t=7,soon:n}){let l=2*Math.PI*19,o=Math.max(.02,Math.min(1,e/t));return a`<svg class=${`bill-ring ${n?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(l*o).toFixed(1)} ${l.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var _=e=>`${e} ${e===1?"day":"days"}`;async function xe(){if(!M())return;let e=A||await D();if(!e?.on||e.state==="active")return;let t=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==t&&(localStorage.setItem("renuOffer",t),F())}function F(){d(),v(e=>a`<${ne} close=${e} />`,{tall:!0})}function ne({close:e}){let t=O(),[n,s]=p("year"),[l,o]=p("base"),[i,h]=p(!1),f=async()=>{h(!0);try{await Q("/billing/checkout",{plan:l,interval:n},"billing=done"),h(!1)}catch(r){h(!1),r.data?.manage?(e(),C()):k(r.message||"Couldn’t open payment. Try again.")}},y=t?.state==="ended",P=t?.state==="trial"?`${_(T(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:y?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return a`
    <${w} title="" right=${a`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${Y} title=${y?"Pick up where you left off":"Keep going with Renu"} sub=${P} />
      <${z} value=${n} onChange=${r=>{d(6),s(r)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(r=>{let m=l===r,c=n==="year";return a`<button key=${r} class=${`card bill-plan ${m?"ai-card on":"glass"}`} aria-pressed=${m} onClick=${()=>{d(6),o(r)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${m&&$.check()}</span>
            <b>${B[r].name}</b>
          </span>
          <span class="bill-amount"><b>${c?b[r].perMonth:b[r].month}</b><small>/month</small></span>
          <span class="bill-sub">${c?`${b[r].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${c?a`<span class="bill-save">You save ${b[r].saved} a year</span>`:a`<span class="bill-save soft">Save ${b[r].saved} a year with yearly</span>`}
          <span class="bill-renu">${I("sparkles")}<span><b>${B[r].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${X.map(([r,m])=>a`<span key=${m}>${I(r)}${m}</span>`)}</div>
      </div>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. For the first 14 days, while you can cancel for a refund, Renu’s messages are half your plan’s; the full amount opens on day 15. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-GLUVQZBN.js").then(r=>r.openTerms())}>Terms of Sale</button></p>
    </div>
    <div class="bill-foot">
      <button class="btn bill-cta bill-cta-2 block big" disabled=${i} onClick=${f}>${i?a`<b>Opening Payment…</b>`:a`<b>Start ${B[l].name}${$.chevron()}</b>
        <small>${b[l][n]} a ${n==="year"?"year":"month"} · cancel any time</small>`}</button>
      <p class="tiny muted center bill-secure">${$.lock()} Secure payment by Stripe</p>
    </div>`}async function C(e){d();try{let t=await g("POST","/billing/portal",typeof e=="string"?{flow:e}:{});location.href=t.url}catch(t){k(t.message||"Couldn’t open your subscription. Try again.")}}var L=null;function ae(){return L||(L=new Promise((e,t)=>{if(window.Stripe){e(window.Stripe);return}let n=document.createElement("script");n.src="https://js.stripe.com/v3/",n.onload=()=>window.Stripe?e(window.Stripe):t(new Error("load")),n.onerror=()=>t(new Error("load")),document.head.appendChild(n)}).catch(e=>{throw L=null,e})),L}async function Q(e,t,n){let s=await g("POST",e,{...t,embedded:!0});if(s.url){location.href=s.url;return}v(l=>a`<${se} r=${s} close=${l} done=${n} />`,{tall:!0})}function se({r:e,close:t,done:n}){let s=H(null),[l,o]=p(""),[i,h]=p(!1);return S(()=>{let f=null,y=!1;return(async()=>{try{let P=await ae();if(y)return;if(f=await P(e.publishableKey).initEmbeddedCheckout({fetchClientSecret:async()=>e.clientSecret,onComplete:()=>{d(20),t(),setTimeout(()=>{location.hash=n},350)}}),y){f.destroy();return}f.mount(s.current),h(!0)}catch{y||o("Couldn’t load the payment form. Check your connection and try again.")}})(),()=>{y=!0;try{f?.destroy()}catch{}}},[]),a`
    <${w} title="Payment" right=${a`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-pay">
      ${l&&a`<p class="auth-err center">${l}</p>`}
      ${!i&&!l&&a`<p class="muted center bill-pay-wait">Loading secure payment…</p>`}
      <div class="bill-pay-form" ref=${s}></div>
      <p class="tiny muted center bill-secure">${$.lock()} Secure payment by Stripe. Renuvia never sees your card.</p>
    </div>`}var le="£2.49";async function oe(){d();try{await Q("/billing/topup",{},"billing=topup")}catch(e){e.data?.plans?F():k(e.message||"Couldn’t open payment. Try again.")}}function Re(){let e=O();if(!M())return null;let t=e?e.state==="trial"?`Trial · ${T(e.until)} ${T(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return a`<${u} icon=${$.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${re} />`}function re(){d(),v(e=>a`<${ie} close=${e} />`,{tall:!0})}function ie({close:e}){let t=O();S(()=>{D()},[]);let n=a`<${w} title="" right=${a`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return a`${n}<div class="sheet-body"><${Y} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let s=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",l=t.state==="trial"?`${_(T(t.until))} left · ends ${E(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?E(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return a`
    ${n}
    <div class="sheet-body bill-sub-sheet">
      <${Y} title=${s} sub=${l} compact size=${56} />
      ${t.pastDue&&a`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${()=>C("card")}>Update Card</button></div>`}
      ${t.yearlyOffer&&a`<${V} b=${t} />`}
      ${t.renu?.allowance>0&&a`<div class="card glass pad bill-meter-card"><${ee} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":t.renu.fullFrom?`Half your plan’s messages for the first 14 days, while you can still cancel for a refund. Your full ${t.renu.fullAllowance} opens on ${E(t.renu.fullFrom)}.`:`${t.interval==="year"?`Up to ${t.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${t.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${t.topup&&a`<button class="card glass bill-topup tap" onClick=${oe}>
        <span class="bill-topup-ic">${I("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${le}</b></button>`}
      ${t.state==="active"?a`<button class="btn block bill-glass-btn" onClick=${()=>C()}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan.</p>
            <button class="btn block bill-glass-btn" onClick=${ce}>Receipts</button>
            ${t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${pe}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!t.cancelAtPeriodEnd&&!t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${()=>C("cancel")}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${t.until?E(t.until):"the end of the period"}.</p>`}`:a`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(F,350)}}>Choose a Plan</button>`}
    </div>`}function ce(){d(),v(e=>a`<${ue} close=${e} />`,{tall:!0})}function ue({close:e}){let[t,n]=p(null),[s,l]=p("");S(()=>{g("GET","/billing/receipts").then(i=>n(i.receipts),i=>l(i.message||"Couldn’t load your receipts. Try again."))},[]);let o=i=>new Date(i).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});return a`
    <${w} title="Receipts" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&a`<p class="auth-err center">${s}</p>`}
      ${!t&&!s&&a`<p class="muted center">Loading…</p>`}
      ${t&&a`<${x} footer="Each opens Stripe’s receipt, which you can download as a PDF. Prices include VAT where it applies.">
        ${t.length?t.map((i,h)=>a`<${u} key=${h} title=${i.what} sub=${`${o(i.at)}${i.number?` · ${i.number}`:""}`}
          detail=${R(i.amount)} chevron=${!!i.url} onClick=${i.url?()=>{d(),window.open(i.url,"_blank","noopener")}:void 0} />`):a`<${u} sub="No payments yet." />`}
      <//>`}
    </div>`}var R=e=>`£${(e/100).toFixed(2)}`,U=e=>`${Math.round(e*100)}%`,de=[["too_expensive","Too expensive"],["unused","I didn’t use it enough"],["low_quality","Renu wasn’t helpful enough"],["missing_features","Missing something I need"],["switched_service","Using something else"],["other","Something else"]];function pe(){d(),v(e=>a`<${$e} close=${e} />`,{tall:!0})}function $e({close:e}){let[t,n]=p(null),[s,l]=p(""),[o,i]=p(!1),[h,f]=p(null),y=async()=>{l("");try{n(await g("GET","/billing/refund-quote"))}catch(c){l(c.message||"Couldn’t work out your refund. Try again.")}};S(()=>{y()},[]);let P=async()=>{i(!0);try{let c=await g("POST","/billing/refund",{confirm:!0,amount:t.refund,...h?{reason:h}:{}});d(20),e(),k(c.refunded?`Refunded ${R(c.refunded)}. It reaches your card in 5 to 10 days.`:"Your plan has been cancelled.",{ms:7e3}),await q().catch(()=>null),D()}catch(c){i(!1),c.data?.quote?(n(c.data.quote),k(c.message)):l(c.message)}},r=a`<${w} title="Cancel and refund" right=${a`<button class="link b" onClick=${e}>Close</button>`} />`;if(s)return a`${r}<div class="sheet-body"><p class="auth-err center">${s}</p></div>`;if(!t)return a`${r}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;if(!t.coolingOff)return a`${r}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${()=>{e(),C("cancel")}}>Cancel Plan</button></div>`;let m=Math.max(t.timeShare,t.renuShare);return a`
    ${r}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${R(t.refund)}</b>
        <span class="tile-u">of the ${R(t.paid)} you paid</span>
      </div>
      <${x} footer=${`We keep ${R(t.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${U(m)}), as the Terms of Sale say.`}>
        <${u} title="Time you’ve had" detail=${U(t.timeShare)} sub=${`${t.daysUsed} of ${t.periodDays} days`} />
        <${u} title="Renu messages used" detail=${U(t.renuShare)} sub=${`${t.used} of ${t.allowance}`} />
      <//>
      <${x} header="Why are you leaving? (optional)">
        ${de.map(([c,Z])=>a`<${u} key=${c} title=${Z} className="bill-reason" detail=${h===c?$.check():""} onClick=${()=>{d(6),f(h===c?null:c)}} />`)}
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${o} onClick=${P}>${o?"Refunding…":t.refund?`Cancel and Refund ${R(t.refund)}`:"Cancel Plan Now"}</button>
    </div>`}function V({b:e,onClose:t}){let n=b[e.plan]?.saved;return n?a`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${n}</span>
      <span class="row-sub">${e.planName} for ${b[e.plan].year} a year instead of ${b[e.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>C("yearly")}>Switch to Yearly</button>
      ${t&&a`<button class="link sm" onClick=${t}>Not Now</button>`}
    </div>
  </div>`:null}var K="renuvia.yearlyOffer";function Ee(){let e=O(),[t,n]=p(()=>{try{return!!localStorage.getItem(K)}catch{return!1}});if(!M()||!e)return null;if(e.state==="active"&&e.pastDue)return a`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>C("card")}>Update Card</button>
    </div>`;if(e.state==="active"&&e.yearlyOffer&&!t)return a`<${V} b=${e} onClose=${()=>{d(6);try{localStorage.setItem(K,"1")}catch{}n(!0)}} />`;if(e.state!=="trial")return null;let s=T(e.until),l=s<=2,o=s>=6,i=l?be(e)||"Choose a plan to keep everything going.":o?"Try asking Renu to build you a workout or talk you through a craving.":J(e);return a`<div class=${`card ai-card bill-trial ${l?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${o?()=>{d(),location.hash="#bot"}:F}>
      <${te} left=${s} soon=${l} />
      <span class="row-main"><span class="row-title">${s===0?"Free trial ends today":`${_(s)} left in your trial`}</span>
        <span class="row-sub">${i}</span></span>
      <span class="bill-trial-go">${o?"Try Renu":"Plans"} ${$.chevron()}</span>
    </button>
  </div>`}function he(e,t=N()){let n=e?.trialEnd||(e?.state==="trial"?e.until:null);if(!n)return null;let s=n-7*864e5,l=new Date(s).toISOString().slice(0,10);return{checkins:Object.keys(t.checkins||{}).filter(o=>o>=l).length,cravings:(t.cravings||[]).filter(o=>o.t>=s&&o.t<=n&&o.beaten).length,workouts:(t.fitness?.workouts||[]).filter(o=>(o.end||o.start)>=s&&(o.end||o.start)<=n).length,renu:e.state==="trial"&&e.renu?.used||0}}function be(e,t=N()){let n=he(e,t);if(!n)return"";let s=[n.checkins&&`${n.checkins} check-in${n.checkins===1?"":"s"}`,n.cravings&&`${n.cravings} craving${n.cravings===1?"":"s"} beaten`,n.workouts&&`${n.workouts} workout${n.workouts===1?"":"s"}`,n.renu&&`${n.renu} chat${n.renu===1?"":"s"} with Renu`].filter(Boolean);return s.length?`So far: ${s.join(", ")}.`:""}var ye=()=>import("./c-5BN6HEOG.js").then(e=>e.openSos());function Ae({user:e}){let t=O();return a`<div class="page bill-locked">
    <${Y} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${F}>Choose a Plan</button>
    <p class="tiny muted center">From ${b.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${x} header="Always free">
      <${u} icon=${$.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${ye} />
      <${u} icon=${$.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${fe} />
      <${u} icon=${$.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-DA76VC4T.js").then(n=>n.openData())} />
      <${u} icon=${$.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-DA76VC4T.js").then(n=>n.openDeleteAccount())} />
      <${u} icon=${$.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-DA76VC4T.js").then(n=>n.logOutEverywhereLocal())} />
    <//>
  </div>`}function fe(){v(e=>a`<${w} title="Need help now" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${x} footer="Free and confidential. In an emergency, always call 999.">
        <${u} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${u} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${u} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${u} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${u} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{b as a,M as b,D as c,O as d,T as e,J as f,ee as g,Se as h,xe as i,F as j,C as k,le as l,oe as m,Re as n,re as o,ce as p,pe as q,Ee as r,he as s,be as t,Ae as u,fe as v};
