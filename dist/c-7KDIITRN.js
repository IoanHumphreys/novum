/*r1*/
import{c as X}from"./c-XMI7YKR4.js";import{c as V,f,s as _}from"./c-T3QVEWKF.js";import{d as L}from"./c-HUXIUMHP.js";import{Aa as d,Ca as y,Ga as x,Ja as P,La as Z,Na as A,Oa as p,R as B,Ta as g,b as h,c as T,e as J,f as a}from"./c-FJ3BFPOT.js";var C={base:{month:"£6.49",year:"£59.99",perMonth:"£5.00",save:"23%",saved:"£17.89"},plus:{month:"£9.99",year:"£99.99",perMonth:"£8.33",save:"17%",saved:"£19.89"}},O={base:{name:"Renuvia",renu:150},plus:{name:"Renuvia Plus",renu:400}},re=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],E=null,K=new Set,q=()=>{let e=V()?.user?.access;return!!e&&e!=="open"};async function Y(){if(!q())return null;try{E=await f("GET","/billing/status")}catch{}return K.forEach(e=>e(E)),E}function I(){let[e,t]=h(E);return T(()=>(K.add(t),E||Y(),()=>K.delete(t)),[]),e}var v=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),F=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function te(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:t.left===0&&t.freesAt?`All ${t.allowance} used · more from ${v(t.freesAt)}`:t.fullFrom?`${t.used} of ${t.allowance} · ${t.fullAllowance+(t.extra||0)} from ${v(t.fullFrom)}`:`${t.used} of ${t.allowance} ${e.interval==="year"?"in the last 30 days":"this month"}${t.extra?` (${t.extra} from top-ups)`:""}`}function ce({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return a`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${te(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function Ne(){let e=await Y();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,n=t>=.95?95:t>=.8?80:0,s=`renuvia.renuWarn:${e.state}:${new Date().toISOString().slice(0,7)}`,o=0;try{o=Number(localStorage.getItem(s)||0)}catch{}if(!(!n||o>=n)){try{localStorage.setItem(s,String(n))}catch{}g(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month`,{ms:6e3})}}function G({title:e,sub:t,size:n=72,compact:s=!1}){return a`<div class=${`bill-hero ${s?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${X} look=${B().bot?.look} size=${n} alive /></span>
    ${e&&a`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&a`<p class="bill-hero-s">${t}</p>`}
  </div>`}function ue({left:e,total:t=7,soon:n}){let o=2*Math.PI*19,i=Math.max(.02,Math.min(1,e/t));return a`<svg class=${`bill-ring ${n?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(o*i).toFixed(1)} ${o.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var Q=e=>`${e} ${e===1?"day":"days"}`;async function Me(){if(!q())return;let e=E||await Y();if(!e?.on||e.state==="active")return;let t=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==t&&(localStorage.setItem("renuOffer",t),N())}function N(){d(),x(e=>a`<${de} close=${e} />`,{tall:!0})}function de({close:e}){let t=I(),[n,s]=h("year"),[o,i]=h("base"),[l,u]=h(!1),m=async()=>{u(!0);try{await ne("/billing/checkout",{plan:o,interval:n},"billing=done"),u(!1)}catch(r){u(!1),r.data?.manage?(e(),W()):g(r.message||"Couldn’t open payment. Try again.")}},b=t?.state==="ended",k=t?.state==="trial"?`${Q(F(t.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:b?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return a`
    <${P} title="" right=${a`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${G} title=${b?"Pick up where you left off":"Keep going with Renu"} sub=${k} />
      <${Z} value=${n} onChange=${r=>{d(6),s(r)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(r=>{let w=o===r,$=n==="year";return a`<button key=${r} class=${`card bill-plan ${w?"ai-card on":"glass"}`} aria-pressed=${w} onClick=${()=>{d(6),i(r)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${w&&y.check()}</span>
            <b>${O[r].name}</b>
          </span>
          <span class="bill-amount"><b>${$?C[r].perMonth:C[r].month}</b><small>/month</small></span>
          <span class="bill-sub">${$?`${C[r].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${$?a`<span class="bill-save">You save ${C[r].saved} a year</span>`:a`<span class="bill-save soft">Save ${C[r].saved} a year with yearly</span>`}
          <span class="bill-renu">${L("sparkles")}<span><b>${O[r].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${re.map(([r,w])=>a`<span key=${w}>${L(r)}${w}</span>`)}</div>
      </div>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. For the first 14 days, while you can cancel for a refund, Renu’s messages are half your plan’s; the full amount opens on day 15. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-GLUVQZBN.js").then(r=>r.openTerms())}>Terms of Sale</button></p>
    </div>
    <div class="bill-foot">
      <button class="btn bill-cta bill-cta-2 block big" disabled=${l} onClick=${m}>${l?a`<b>Opening Payment…</b>`:a`<b>Start ${O[o].name}${y.chevron()}</b>
        <small>${C[o][n]} a ${n==="year"?"year":"month"} · cancel any time</small>`}</button>
      <p class="tiny muted center bill-secure">${y.lock()} Secure payment by Stripe</p>
    </div>`}async function W(e){d();try{let t=await f("POST","/billing/portal",typeof e=="string"?{flow:e}:{});location.href=t.url}catch(t){g(t.message||"Couldn’t open your subscription. Try again.")}}var H=null;function pe(){return H||(H=new Promise((e,t)=>{if(window.Stripe){e(window.Stripe);return}let n=document.createElement("script");n.src="https://js.stripe.com/v3/",n.onload=()=>window.Stripe?e(window.Stripe):t(new Error("load")),n.onerror=()=>t(new Error("load")),document.head.appendChild(n)}).catch(e=>{throw H=null,e})),H}async function ne(e,t,n){let s=await f("POST",e,{...t,embedded:!0});if(s.url){location.href=s.url;return}x(o=>a`<${ae} r=${s} close=${o} done=${n} />`,{tall:!0})}function ae({r:e,close:t,done:n,after:s}){let o=J(null),[i,l]=h(""),[u,m]=h(!1);return T(()=>{let b=null,k=!1;return(async()=>{try{let r=await pe();if(k)return;if(b=await r(e.publishableKey).initEmbeddedCheckout({fetchClientSecret:async()=>e.clientSecret,onComplete:async()=>{d(20),t(),s&&await s(),n&&setTimeout(()=>{location.hash=n},350)}}),k){b.destroy();return}b.mount(o.current),m(!0)}catch{k||l("Couldn’t load the payment form. Check your connection and try again.")}})(),()=>{k=!0;try{b?.destroy()}catch{}}},[]),a`
    <${P} title="Payment" right=${a`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-pay">
      ${i&&a`<p class="auth-err center">${i}</p>`}
      ${!u&&!i&&a`<p class="muted center bill-pay-wait">Loading secure payment…</p>`}
      <div class="bill-pay-form" ref=${o}></div>
      <p class="tiny muted center bill-secure">${y.lock()} Secure payment by Stripe. Renuvia never sees your card.</p>
    </div>`}var $e="£2.49";async function he(){d();try{await ne("/billing/topup",{},"billing=topup")}catch(e){e.data?.plans?N():g(e.message||"Couldn’t open payment. Try again.")}}function Be(){let e=I();if(!q())return null;let t=e?e.state==="trial"?`Trial · ${F(e.until)} ${F(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return a`<${p} icon=${y.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${ye} />`}function ye(){d(),x(e=>a`<${be} close=${e} />`,{tall:!0})}function be({close:e}){let t=I();T(()=>{Y()},[]);let n=a`<${P} title="" right=${a`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return a`${n}<div class="sheet-body"><${G} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let s=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",o=t.state==="trial"?`${Q(F(t.until))} left · ends ${v(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?v(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return a`
    ${n}
    <div class="sheet-body bill-sub-sheet">
      <${G} title=${s} sub=${o} compact size=${56} />
      ${t.pastDue&&a`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${j}>Update Card</button></div>`}
      ${t.pending&&a`<div class="card pad bill-pending"><p>Switches to <b>${D(t.pending.plan,t.pending.interval)}</b> on ${v(t.pending.at)}. You keep ${t.planName} until then.</p>
        <button class="link sm" onClick=${me}>Keep Current Plan</button></div>`}
      ${t.yearlyOffer&&a`<${oe} b=${t} />`}
      ${t.renu?.allowance>0&&a`<div class="card glass pad bill-meter-card"><${ce} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":t.renu.fullFrom?`Half your plan’s messages for the first 14 days, while you can still cancel for a refund. Your full ${t.renu.fullAllowance} opens on ${v(t.renu.fullFrom)}.`:`${t.interval==="year"?`Up to ${t.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${t.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${t.topup&&a`<button class="card glass bill-topup tap" onClick=${he}>
        <span class="bill-topup-ic">${L("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${$e}</b></button>`}
      ${t.state==="active"?a`${t.cancelAtPeriodEnd&&a`<div class="card pad bill-ending"><p>Your plan ends on <b>${t.until?v(t.until):"the end of this period"}</b> and won’t renew.</p>
              <button class="btn bill-cta block" onClick=${fe}>Resume Plan</button></div>`}
            <${A}>
              <${p} icon=${y.star()} tint="#5AC8FA" title="Change Plan" sub=${t.pending?"A switch is waiting for renewal":"Renuvia or Plus, monthly or yearly"} chevron onClick=${()=>le(t)} />
              <${p} icon=${y.lock()} tint="#5AC8FA" title="Update Card" sub="Change the card your plan uses" chevron onClick=${j} />
              <${p} icon=${y.doc()} tint="#5AC8FA" title="Receipts" chevron onClick=${ke} />
            <//>
            ${t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${Se}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!t.cancelAtPeriodEnd&&!t.refundable&&a`<div class="bill-cancel"><button class="link sm" onClick=${()=>ve(t)}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${t.until?v(t.until):"the end of the period"}.</p>`}
            <p class="tiny muted center"><button class="link sm" onClick=${()=>W()}>More options on Stripe</button></p>`:a`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(N,350)}}>Choose a Plan</button>`}
    </div>`}var D=(e,t)=>`${O[e]?.name||e} ${t==="year"?"yearly":"monthly"}`,U=(e,t)=>`${C[e]?.[t]} a ${t==="year"?"year":"month"}`,M=async e=>{g(e,{ms:6e3}),await _().catch(()=>null),Y()};async function j(){d();try{let e=await f("POST","/billing/card",{embedded:!0});if(e.url){location.href=e.url;return}x(t=>a`<${ae} r=${e} close=${t} after=${async()=>{try{let n=await f("POST","/billing/card/apply",{sessionId:e.sessionId});await M(n.paid?"Card updated, and your payment went through.":"Card updated.")}catch(n){g(n.message||"Card saved. It can take a minute to show.")}}} />`,{tall:!0})}catch(e){g(e.message||"Couldn’t open the card form. Try again.")}}async function fe(){d();try{await f("POST","/billing/resume",{}),await M("Your plan will renew as normal.")}catch(e){g(e.message)}}async function me(){d();try{await f("POST","/billing/change/keep",{}),await M("You’re staying on your current plan.")}catch(e){g(e.message)}}function le(e,t=null){d(),x(n=>a`<${ge} b=${e} pick=${t} close=${n} />`,{tall:!0})}function ge({b:e,pick:t,close:n}){let s=[["base","month"],["base","year"],["plus","month"],["plus","year"]].filter(([c,S])=>!(c===e.plan&&S===e.interval)),[o,i]=h(t),[l,u]=h(null),[m,b]=h(""),[k,r]=h(!1),w=async(c,S)=>{d(6),i({plan:c,interval:S}),u(null),b("");try{u(await f("GET",`/billing/change-quote?plan=${c}&interval=${S}`))}catch(ie){b(ie.message)}};T(()=>{t&&w(t.plan,t.interval)},[]);let $=async()=>{r(!0),b("");try{let c=await f("POST","/billing/change",{plan:l.plan,interval:l.interval,expect:l.amountDue??null,prorationDate:l.prorationDate??null,confirm:!0});n(),await M(c.now?`You’re on ${c.name} now.`:`You’ll switch to ${c.name} on ${v(c.at)}.`)}catch(c){r(!1),c.data?.quote?(u(c.data.quote),b(c.message)):(c.data?.card,b(c.message))}};return a`
    <${P} title="Change plan" right=${a`<button class="link b" onClick=${n}>Close</button>`} />
    <div class="sheet-body">
      <${A} header=${`You’re on ${D(e.plan,e.interval)}`}>
        ${s.map(([c,S])=>a`<${p} key=${c+S} title=${D(c,S)} sub=${`${U(c,S)} · ${O[c].renu} Renu messages a month`}
          detail=${o?.plan===c&&o?.interval===S?y.check():""} onClick=${()=>w(c,S)} />`)}
      <//>
      ${o&&!l&&!m&&a`<p class="muted center">Working out the price…</p>`}
      ${l&&a`<div class="card glass pad bill-quote">
        ${l.now?a`<span class="tile-k">Pay today</span><b>${R(l.amountDue)}</b>
              <span class="tile-u">${D(l.plan,l.interval)} starts now. That’s ${U(l.plan,l.interval)}, less what’s left of your current plan. Then ${U(l.plan,l.interval)} from your next renewal.</span>`:a`<span class="tile-k">Starts on</span><b>${v(l.at)}</b>
              <span class="tile-u">Nothing to pay now. You keep ${D(e.plan,e.interval)} until then, then it’s ${U(l.plan,l.interval)}.</span>`}
      </div>`}
      ${m&&a`<p class="auth-err center">${m}</p>`}
      ${m&&/card/i.test(m)&&a`<button class="btn block bill-glass-btn" onClick=${()=>{n(),setTimeout(j,350)}}>Update Card</button>`}
      ${l&&a`<button class="btn bill-cta block big" disabled=${k} onClick=${$}>${k?"Switching…":l.now?`Switch and Pay ${R(l.amountDue)}`:`Switch on ${v(l.at)}`}</button>
        <p class="tiny muted center">${l.now?"Paid with the card on your plan. A receipt goes to your email.":"You can change your mind any time before then."}</p>`}
    </div>`}function ve(e){d(),x(t=>a`<${we} b=${e} close=${t} />`,{tall:!0})}function we({b:e,close:t}){let[n,s]=h(null),[o,i]=h(!1),l=async()=>{i(!0);try{await f("POST","/billing/cancel",{confirm:!0,...n?{reason:n}:{}}),t(),await M(`Cancelled. You keep your plan until ${e.until?v(e.until):"the end of the period"}.`)}catch(u){i(!1),g(u.message)}};return a`
    <${P} title="Cancel plan" right=${a`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-refund">
      <p class="confirm-text">Your plan stops renewing. You keep everything, Renu included, until <b>${e.until?v(e.until):"the end of the period"}</b>, and you can resume any time before then.</p>
      <${A} header="Why are you leaving? (optional)">
        ${se.map(([u,m])=>a`<${p} key=${u} title=${m} detail=${n===u?y.check():""} onClick=${()=>{d(6),s(n===u?null:u)}} />`)}
      <//>
      <button class="btn btn-danger block" disabled=${o} onClick=${l}>${o?"Cancelling…":"Cancel Plan"}</button>
    </div>`}function ke(){d(),x(e=>a`<${Ce} close=${e} />`,{tall:!0})}function Ce({close:e}){let[t,n]=h(null),[s,o]=h("");T(()=>{f("GET","/billing/receipts").then(l=>n(l.receipts),l=>o(l.message||"Couldn’t load your receipts. Try again."))},[]);let i=l=>new Date(l).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});return a`
    <${P} title="Receipts" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&a`<p class="auth-err center">${s}</p>`}
      ${!t&&!s&&a`<p class="muted center">Loading…</p>`}
      ${t&&a`<${A} footer="Each opens Stripe’s receipt, which you can download as a PDF. Prices include VAT where it applies.">
        ${t.length?t.map((l,u)=>a`<${p} key=${u} title=${l.what} sub=${`${i(l.at)}${l.number?` · ${l.number}`:""}`}
          detail=${R(l.amount)} chevron=${!!l.url} onClick=${l.url?()=>{d(),window.open(l.url,"_blank","noopener")}:void 0} />`):a`<${p} sub="No payments yet." />`}
      <//>`}
    </div>`}var R=e=>`£${(e/100).toFixed(2)}`,z=e=>`${Math.round(e*100)}%`,se=[["too_expensive","Too expensive"],["unused","I didn’t use it enough"],["low_quality","Renu wasn’t helpful enough"],["missing_features","Missing something I need"],["switched_service","Using something else"],["other","Something else"]];function Se(){d(),x(e=>a`<${xe} close=${e} />`,{tall:!0})}function xe({close:e}){let[t,n]=h(null),[s,o]=h(""),[i,l]=h(!1),[u,m]=h(null),b=async()=>{o("");try{n(await f("GET","/billing/refund-quote"))}catch($){o($.message||"Couldn’t work out your refund. Try again.")}};T(()=>{b()},[]);let k=async()=>{l(!0);try{let $=await f("POST","/billing/refund",{confirm:!0,amount:t.refund,...u?{reason:u}:{}});d(20),e(),g($.refunded?`Refunded ${R($.refunded)}. It reaches your card in 5 to 10 days.`:"Your plan has been cancelled.",{ms:7e3}),await _().catch(()=>null),Y()}catch($){l(!1),$.data?.quote?(n($.data.quote),g($.message)):o($.message)}},r=a`<${P} title="Cancel and refund" right=${a`<button class="link b" onClick=${e}>Close</button>`} />`;if(s)return a`${r}<div class="sheet-body"><p class="auth-err center">${s}</p></div>`;if(!t)return a`${r}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;if(!t.coolingOff)return a`${r}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${()=>{e(),W("cancel")}}>Cancel Plan</button></div>`;let w=Math.max(t.timeShare,t.renuShare);return a`
    ${r}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${R(t.refund)}</b>
        <span class="tile-u">of the ${R(t.paid)} you paid</span>
      </div>
      <${A} footer=${`We keep ${R(t.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${z(w)}), as the Terms of Sale say.`}>
        <${p} title="Time you’ve had" detail=${z(t.timeShare)} sub=${`${t.daysUsed} of ${t.periodDays} days`} />
        <${p} title="Renu messages used" detail=${z(t.renuShare)} sub=${`${t.used} of ${t.allowance}`} />
      <//>
      <${A} header="Why are you leaving? (optional)">
        ${se.map(([$,c])=>a`<${p} key=${$} title=${c} className="bill-reason" detail=${u===$?y.check():""} onClick=${()=>{d(6),m(u===$?null:$)}} />`)}
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${i} onClick=${k}>${i?"Refunding…":t.refund?`Cancel and Refund ${R(t.refund)}`:"Cancel Plan Now"}</button>
    </div>`}function oe({b:e,onClose:t}){let n=C[e.plan]?.saved;return n?a`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${n}</span>
      <span class="row-sub">${e.planName} for ${C[e.plan].year} a year instead of ${C[e.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>le(e,{plan:e.plan,interval:"year"})}>Switch to Yearly</button>
      ${t&&a`<button class="link sm" onClick=${t}>Not Now</button>`}
    </div>
  </div>`:null}var ee="renuvia.yearlyOffer";function Le(){let e=I(),[t,n]=h(()=>{try{return!!localStorage.getItem(ee)}catch{return!1}});if(!q()||!e)return null;if(e.state==="active"&&e.pastDue)return a`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>W("card")}>Update Card</button>
    </div>`;if(e.state==="active"&&e.yearlyOffer&&!t)return a`<${oe} b=${e} onClose=${()=>{d(6);try{localStorage.setItem(ee,"1")}catch{}n(!0)}} />`;if(e.state!=="trial")return null;let s=F(e.until),o=s<=2,i=s>=6,l=o?Ae(e)||"Choose a plan to keep everything going.":i?"Try asking Renu to build you a workout or talk you through a craving.":te(e);return a`<div class=${`card ai-card bill-trial ${o?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${i?()=>{d(),location.hash="#bot"}:N}>
      <${ue} left=${s} soon=${o} />
      <span class="row-main"><span class="row-title">${s===0?"Free trial ends today":`${Q(s)} left in your trial`}</span>
        <span class="row-sub">${l}</span></span>
      <span class="bill-trial-go">${i?"Try Renu":"Plans"} ${y.chevron()}</span>
    </button>
  </div>`}function Pe(e,t=B()){let n=e?.trialEnd||(e?.state==="trial"?e.until:null);if(!n)return null;let s=n-7*864e5,o=new Date(s).toISOString().slice(0,10);return{checkins:Object.keys(t.checkins||{}).filter(i=>i>=o).length,cravings:(t.cravings||[]).filter(i=>i.t>=s&&i.t<=n&&i.beaten).length,workouts:(t.fitness?.workouts||[]).filter(i=>(i.end||i.start)>=s&&(i.end||i.start)<=n).length,renu:e.state==="trial"&&e.renu?.used||0}}function Ae(e,t=B()){let n=Pe(e,t);if(!n)return"";let s=[n.checkins&&`${n.checkins} check-in${n.checkins===1?"":"s"}`,n.cravings&&`${n.cravings} craving${n.cravings===1?"":"s"} beaten`,n.workouts&&`${n.workouts} workout${n.workouts===1?"":"s"}`,n.renu&&`${n.renu} chat${n.renu===1?"":"s"} with Renu`].filter(Boolean);return s.length?`So far: ${s.join(", ")}.`:""}var Re=()=>import("./c-5BN6HEOG.js").then(e=>e.openSos());function Ue({user:e}){let t=I();return a`<div class="page bill-locked">
    <${G} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${N}>Choose a Plan</button>
    <p class="tiny muted center">From ${C.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${A} header="Always free">
      <${p} icon=${y.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${Re} />
      <${p} icon=${y.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${Te} />
      <${p} icon=${y.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-ZD5JIT6N.js").then(n=>n.openData())} />
      <${p} icon=${y.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-ZD5JIT6N.js").then(n=>n.openDeleteAccount())} />
      <${p} icon=${y.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-ZD5JIT6N.js").then(n=>n.logOutEverywhereLocal())} />
    <//>
  </div>`}function Te(){x(e=>a`<${P} title="Need help now" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${A} footer="Free and confidential. In an emergency, always call 999.">
        <${p} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${p} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${p} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${p} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${p} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{C as a,q as b,Y as c,I as d,F as e,te as f,ce as g,Ne as h,Me as i,N as j,W as k,$e as l,he as m,Be as n,ye as o,j as p,le as q,ve as r,ke as s,Se as t,Le as u,Pe as v,Ae as w,Ue as x,Te as y};
