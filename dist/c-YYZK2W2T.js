/*r1*/
import{c as X}from"./c-XMI7YKR4.js";import{c as V,f as m,s as _}from"./c-T3QVEWKF.js";import{d as U}from"./c-HUXIUMHP.js";import{Aa as p,Ca as y,Ga as x,Ja as P,La as Z,Na as A,Oa as $,R as L,Ta as g,b as h,c as T,e as Q,f as n}from"./c-FJ3BFPOT.js";var C={base:{month:"£6.49",year:"£59.99",perMonth:"£5.00",save:"23%",saved:"£17.89"},plus:{month:"£9.99",year:"£99.99",perMonth:"£8.33",save:"17%",saved:"£19.89"}},F={base:{name:"Renuvia",renu:150},plus:{name:"Renuvia Plus",renu:400}},ie=[["ui:shield","Quit tracking & SOS"],["ui:checkin","Daily check-ins"],["dumbbell","Fitness & Nudges"],["ui:users","Buddies & challenges"]],E=null,K=new Set,N=()=>{let e=V()?.user?.access;return!!e&&e!=="open"};async function Y(){if(!N())return null;try{E=await m("GET","/billing/status")}catch{}return K.forEach(e=>e(E)),E}function M(){let[e,t]=h(E);return T(()=>(K.add(t),E||Y(),()=>K.delete(t)),[]),e}var v=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),I=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function te(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:t.left===0&&t.freesAt?`All ${t.allowance} used · more from ${v(t.freesAt)}`:t.fullFrom?`${t.used} of ${t.allowance} · ${t.fullAllowance+(t.extra||0)} from ${v(t.fullFrom)}`:`${t.used} of ${t.allowance} ${e.interval==="year"?"in the last 30 days":"this month"}${t.extra?` (${t.extra} from top-ups)`:""}`}function ce({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return n`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${te(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function Ne(){let e=await Y();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,a=t>=.95?95:t>=.8?80:0,s=`renuvia.renuWarn:${e.state}:${new Date().toISOString().slice(0,7)}`,r=0;try{r=Number(localStorage.getItem(s)||0)}catch{}if(!(!a||r>=a)){try{localStorage.setItem(s,String(a))}catch{}g(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month`,{ms:6e3})}}function q({title:e,sub:t,size:a=72,compact:s=!1}){return n`<div class=${`bill-hero ${s?"compact":""}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${X} look=${L().bot?.look} size=${a} alive /></span>
    ${e&&n`<h2 class="bill-hero-t">${e}</h2>`}
    ${t&&n`<p class="bill-hero-s">${t}</p>`}
  </div>`}function ue({left:e,total:t=7,soon:a}){let r=2*Math.PI*19,o=Math.max(.02,Math.min(1,e/t));return n`<svg class=${`bill-ring ${a?"soon":""}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${19} class="bg" />
    <circle cx="22" cy="22" r=${19} class="fg" stroke-dasharray=${`${(r*o).toFixed(1)} ${r.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${e}</text>
  </svg>`}var J=e=>`${e} ${e===1?"day":"days"}`;async function Me(){if(!N())return;let e=E||await Y();if(!e?.on||e.state==="active")return;let t=new Date().toLocaleDateString("en-GB",{timeZone:"Europe/London"});localStorage.getItem("renuOffer")!==t&&(localStorage.setItem("renuOffer",t),O())}function O(e=null){p(),x(t=>n`<${de} close=${t} preset=${e} />`,{tall:!0})}async function Be(){let e=null;try{e=JSON.parse(localStorage.getItem("renuvia.wantPlan")||"null"),localStorage.removeItem("renuvia.wantPlan")}catch{}if(!e||!["base","plus"].includes(e.plan)||!N())return;let t=E||await Y();!t?.on||t.state==="active"||O({plan:e.plan,interval:e.interval==="year"?"year":"month"})}function de({close:e,preset:t}){let a=M(),[s,r]=h(t?.interval||"year"),[o,l]=h(t?.plan||"base"),[d,b]=h(!1),f=async()=>{b(!0);try{await ne("/billing/checkout",{plan:o,interval:s},"billing=done"),b(!1)}catch(c){b(!1),c.data?.manage?(e(),W()):g(c.message||"Couldn’t open payment. Try again.")}},w=a?.state==="ended",k=a?.state==="trial"?`${J(I(a.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`:w?"Everything you’ve tracked is safe and waiting for you.":"Everything in Renuvia, with Renu by your side.";return n`
    <${P} title="" right=${n`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${q} title=${w?"Pick up where you left off":"Keep going with Renu"} sub=${k} />
      <${Z} value=${s} onChange=${c=>{p(6),r(c)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(c=>{let u=o===c,i=s==="year";return n`<button key=${c} class=${`card bill-plan ${u?"ai-card on":"glass"}`} aria-pressed=${u} onClick=${()=>{p(6),l(c)}}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${u&&y.check()}</span>
            <b>${F[c].name}</b>
          </span>
          <span class="bill-amount"><b>${i?C[c].perMonth:C[c].month}</b><small>/month</small></span>
          <span class="bill-sub">${i?`${C[c].year} billed once a year`:"Billed monthly · cancel any time"}</span>
          ${i?n`<span class="bill-save">You save ${C[c].saved} a year</span>`:n`<span class="bill-save soft">Save ${C[c].saved} a year with yearly</span>`}
          <span class="bill-renu">${U("sparkles")}<span><b>${F[c].renu} Renu messages</b> a month</span></span>
        </button>`})}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${ie.map(([c,u])=>n`<span key=${u}>${U(c)}${u}</span>`)}</div>
      </div>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. For the first 14 days, while you can cancel for a refund, Renu’s messages are half your plan’s; the full amount opens on day 15. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-ATG5IKNV.js").then(c=>c.openTerms())}>Terms of Sale</button></p>
    </div>
    <div class="bill-foot">
      <button class="btn bill-cta bill-cta-2 block big" disabled=${d} onClick=${f}>${d?n`<b>Opening Payment…</b>`:n`<b>Start ${F[o].name}${y.chevron()}</b>
        <small>${C[o][s]} a ${s==="year"?"year":"month"} · cancel any time</small>`}</button>
      <p class="tiny muted center bill-secure">${y.lock()} Secure payment by Stripe</p>
    </div>`}async function W(e){p();try{let t=await m("POST","/billing/portal",typeof e=="string"?{flow:e}:{});location.href=t.url}catch(t){g(t.message||"Couldn’t open your subscription. Try again.")}}var H=null;function pe(){return H||(H=new Promise((e,t)=>{if(window.Stripe){e(window.Stripe);return}let a=document.createElement("script");a.src="https://js.stripe.com/v3/",a.onload=()=>window.Stripe?e(window.Stripe):t(new Error("load")),a.onerror=()=>t(new Error("load")),document.head.appendChild(a)}).catch(e=>{throw H=null,e})),H}async function ne(e,t,a){let s=await m("POST",e,{...t,embedded:!0});if(s.url){location.href=s.url;return}x(r=>n`<${ae} r=${s} close=${r} done=${a} />`,{tall:!0})}function ae({r:e,close:t,done:a,after:s}){let r=Q(null),[o,l]=h(""),[d,b]=h(!1);return T(()=>{let f=null,w=!1;return(async()=>{try{let k=await pe();if(w)return;if(f=await k(e.publishableKey).initEmbeddedCheckout({fetchClientSecret:async()=>e.clientSecret,onComplete:async()=>{p(20),t(),s&&await s(),a&&setTimeout(()=>{location.hash=a},350)}}),w){f.destroy();return}f.mount(r.current),b(!0)}catch{w||l("Couldn’t load the payment form. Check your connection and try again.")}})(),()=>{w=!0;try{f?.destroy()}catch{}}},[]),n`
    <${P} title="Payment" right=${n`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-pay">
      ${o&&n`<p class="auth-err center">${o}</p>`}
      ${!d&&!o&&n`<p class="muted center bill-pay-wait">Loading secure payment…</p>`}
      <div class="bill-pay-form" ref=${r}></div>
      <p class="tiny muted center bill-secure">${y.lock()} Secure payment by Stripe. Renuvia never sees your card.</p>
    </div>`}var $e="£2.49";async function he(){p();try{await ne("/billing/topup",{},"billing=topup")}catch(e){e.data?.plans?O():g(e.message||"Couldn’t open payment. Try again.")}}function Le(){let e=M();if(!N())return null;let t=e?e.state==="trial"?`Trial · ${I(e.until)} ${I(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return n`<${$} icon=${y.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${ye} />`}function ye(){p(),x(e=>n`<${be} close=${e} />`,{tall:!0})}function be({close:e}){let t=M();T(()=>{Y()},[]);let a=n`<${P} title="" right=${n`<button class="link b" onClick=${e}>Done</button>`} />`;if(!t)return n`${a}<div class="sheet-body"><${q} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;let s=t.state==="trial"?"Free trial":t.state==="active"?t.planName:"No plan",r=t.state==="trial"?`${J(I(t.until))} left · ends ${v(t.until)}`:t.state==="active"?`${t.interval==="year"?"Yearly":"Monthly"} · ${t.cancelAtPeriodEnd?"ends":"renews"} ${t.until?v(t.until):"–"}`:"Your trial has ended. Choose a plan to pick up where you left off.";return n`
    ${a}
    <div class="sheet-body bill-sub-sheet">
      <${q} title=${s} sub=${r} compact size=${56} />
      ${t.pastDue&&n`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${j}>Update Card</button></div>`}
      ${t.pending&&n`<div class="card pad bill-pending"><p>Switches to <b>${D(t.pending.plan,t.pending.interval)}</b> on ${v(t.pending.at)}. You keep ${t.planName} until then.</p>
        <button class="link sm" onClick=${me}>Keep Current Plan</button></div>`}
      ${t.yearlyOffer&&n`<${oe} b=${t} />`}
      ${t.renu?.allowance>0&&n`<div class="card glass pad bill-meter-card"><${ce} b=${t} />
        <p class="tiny muted">${t.state==="trial"?"Your trial includes 25 messages with Renu.":t.renu.fullFrom?`Half your plan’s messages for the first 14 days, while you can still cancel for a refund. Your full ${t.renu.fullAllowance} opens on ${v(t.renu.fullFrom)}.`:`${t.interval==="year"?`Up to ${t.renu.allowance} in any 30 days on yearly`:"A fresh allowance each time your plan renews"}. Up to ${t.renu.dailyMax||40} a day; builds and letters count as one each.`}</p></div>`}
      ${t.topup&&n`<button class="card glass bill-topup tap" onClick=${he}>
        <span class="bill-topup-ic">${U("sparkles")}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${$e}</b></button>`}
      ${t.state==="active"?n`${t.cancelAtPeriodEnd&&n`<div class="card pad bill-ending"><p>Your plan ends on <b>${t.until?v(t.until):"the end of this period"}</b> and won’t renew.</p>
              <button class="btn bill-cta block" onClick=${fe}>Resume Plan</button></div>`}
            <${A}>
              <${$} icon=${y.star()} tint="#5AC8FA" title="Change Plan" sub=${t.pending?"A switch is waiting for renewal":"Renuvia or Plus, monthly or yearly"} chevron onClick=${()=>le(t)} />
              <${$} icon=${y.lock()} tint="#5AC8FA" title="Update Card" sub="Change the card your plan uses" chevron onClick=${j} />
              <${$} icon=${y.doc()} tint="#5AC8FA" title="Receipts" chevron onClick=${ke} />
            <//>
            ${t.refundable&&n`<div class="bill-cancel"><button class="link sm" onClick=${Se}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!t.cancelAtPeriodEnd&&!t.refundable&&n`<div class="bill-cancel"><button class="link sm" onClick=${()=>ve(t)}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${t.until?v(t.until):"the end of the period"}.</p>`}
            <p class="tiny muted center"><button class="link sm" onClick=${()=>W()}>More options on Stripe</button></p>`:n`<button class="btn bill-cta block big" onClick=${()=>{e(),setTimeout(O,350)}}>Choose a Plan</button>`}
    </div>`}var D=(e,t)=>`${F[e]?.name||e} ${t==="year"?"yearly":"monthly"}`,G=(e,t)=>`${C[e]?.[t]} a ${t==="year"?"year":"month"}`,B=async e=>{g(e,{ms:6e3}),await _().catch(()=>null),Y()};async function j(){p();try{let e=await m("POST","/billing/card",{embedded:!0});if(e.url){location.href=e.url;return}x(t=>n`<${ae} r=${e} close=${t} after=${async()=>{try{let a=await m("POST","/billing/card/apply",{sessionId:e.sessionId});await B(a.paid?"Card updated, and your payment went through.":"Card updated.")}catch(a){g(a.message||"Card saved. It can take a minute to show.")}}} />`,{tall:!0})}catch(e){g(e.message||"Couldn’t open the card form. Try again.")}}async function fe(){p();try{await m("POST","/billing/resume",{}),await B("Your plan will renew as normal.")}catch(e){g(e.message)}}async function me(){p();try{await m("POST","/billing/change/keep",{}),await B("You’re staying on your current plan.")}catch(e){g(e.message)}}function le(e,t=null){p(),x(a=>n`<${ge} b=${e} pick=${t} close=${a} />`,{tall:!0})}function ge({b:e,pick:t,close:a}){let s=[["base","month"],["base","year"],["plus","month"],["plus","year"]].filter(([i,S])=>!(i===e.plan&&S===e.interval)),[r,o]=h(t),[l,d]=h(null),[b,f]=h(""),[w,k]=h(!1),c=async(i,S)=>{p(6),o({plan:i,interval:S}),d(null),f("");try{d(await m("GET",`/billing/change-quote?plan=${i}&interval=${S}`))}catch(re){f(re.message)}};T(()=>{t&&c(t.plan,t.interval)},[]);let u=async()=>{k(!0),f("");try{let i=await m("POST","/billing/change",{plan:l.plan,interval:l.interval,expect:l.amountDue??null,prorationDate:l.prorationDate??null,confirm:!0});a(),await B(i.now?`You’re on ${i.name} now.`:`You’ll switch to ${i.name} on ${v(i.at)}.`)}catch(i){k(!1),i.data?.quote?(d(i.data.quote),f(i.message)):(i.data?.card,f(i.message))}};return n`
    <${P} title="Change plan" right=${n`<button class="link b" onClick=${a}>Close</button>`} />
    <div class="sheet-body">
      <${A} header=${`You’re on ${D(e.plan,e.interval)}`}>
        ${s.map(([i,S])=>n`<${$} key=${i+S} title=${D(i,S)} sub=${`${G(i,S)} · ${F[i].renu} Renu messages a month`}
          detail=${r?.plan===i&&r?.interval===S?y.check():""} onClick=${()=>c(i,S)} />`)}
      <//>
      ${r&&!l&&!b&&n`<p class="muted center">Working out the price…</p>`}
      ${l&&n`<div class="card glass pad bill-quote">
        ${l.now?n`<span class="tile-k">Pay today</span><b>${R(l.amountDue)}</b>
              <span class="tile-u">${D(l.plan,l.interval)} starts now. That’s ${G(l.plan,l.interval)}, less what’s left of your current plan. Then ${G(l.plan,l.interval)} from your next renewal.</span>`:n`<span class="tile-k">Starts on</span><b>${v(l.at)}</b>
              <span class="tile-u">Nothing to pay now. You keep ${D(e.plan,e.interval)} until then, then it’s ${G(l.plan,l.interval)}.</span>`}
      </div>`}
      ${b&&n`<p class="auth-err center">${b}</p>`}
      ${b&&/card/i.test(b)&&n`<button class="btn block bill-glass-btn" onClick=${()=>{a(),setTimeout(j,350)}}>Update Card</button>`}
      ${l&&n`<button class="btn bill-cta block big" disabled=${w} onClick=${u}>${w?"Switching…":l.now?`Switch and Pay ${R(l.amountDue)}`:`Switch on ${v(l.at)}`}</button>
        <p class="tiny muted center">${l.now?"Paid with the card on your plan. A receipt goes to your email.":"You can change your mind any time before then."}</p>`}
    </div>`}function ve(e){p(),x(t=>n`<${we} b=${e} close=${t} />`,{tall:!0})}function we({b:e,close:t}){let[a,s]=h(null),[r,o]=h(!1),l=async()=>{o(!0);try{await m("POST","/billing/cancel",{confirm:!0,...a?{reason:a}:{}}),t(),await B(`Cancelled. You keep your plan until ${e.until?v(e.until):"the end of the period"}.`)}catch(d){o(!1),g(d.message)}};return n`
    <${P} title="Cancel plan" right=${n`<button class="link b" onClick=${t}>Close</button>`} />
    <div class="sheet-body bill-refund">
      <p class="confirm-text">Your plan stops renewing. You keep everything, Renu included, until <b>${e.until?v(e.until):"the end of the period"}</b>, and you can resume any time before then.</p>
      <${A} header="Why are you leaving? (optional)">
        ${se.map(([d,b])=>n`<${$} key=${d} title=${b} detail=${a===d?y.check():""} onClick=${()=>{p(6),s(a===d?null:d)}} />`)}
      <//>
      <button class="btn btn-danger block" disabled=${r} onClick=${l}>${r?"Cancelling…":"Cancel Plan"}</button>
    </div>`}function ke(){p(),x(e=>n`<${Ce} close=${e} />`,{tall:!0})}function Ce({close:e}){let[t,a]=h(null),[s,r]=h("");T(()=>{m("GET","/billing/receipts").then(l=>a(l.receipts),l=>r(l.message||"Couldn’t load your receipts. Try again."))},[]);let o=l=>new Date(l).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});return n`
    <${P} title="Receipts" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&n`<p class="auth-err center">${s}</p>`}
      ${!t&&!s&&n`<p class="muted center">Loading…</p>`}
      ${t&&n`<${A} footer="Each opens Stripe’s receipt, which you can download as a PDF. Prices include VAT where it applies.">
        ${t.length?t.map((l,d)=>n`<${$} key=${d} title=${l.what} sub=${`${o(l.at)}${l.number?` · ${l.number}`:""}`}
          detail=${R(l.amount)} chevron=${!!l.url} onClick=${l.url?()=>{p(),window.open(l.url,"_blank","noopener")}:void 0} />`):n`<${$} sub="No payments yet." />`}
      <//>`}
    </div>`}var R=e=>`£${(e/100).toFixed(2)}`,z=e=>`${Math.round(e*100)}%`,se=[["too_expensive","Too expensive"],["unused","I didn’t use it enough"],["low_quality","Renu wasn’t helpful enough"],["missing_features","Missing something I need"],["switched_service","Using something else"],["other","Something else"]];function Se(){p(),x(e=>n`<${xe} close=${e} />`,{tall:!0})}function xe({close:e}){let[t,a]=h(null),[s,r]=h(""),[o,l]=h(!1),[d,b]=h(null),f=async()=>{r("");try{a(await m("GET","/billing/refund-quote"))}catch(u){r(u.message||"Couldn’t work out your refund. Try again.")}};T(()=>{f()},[]);let w=async()=>{l(!0);try{let u=await m("POST","/billing/refund",{confirm:!0,amount:t.refund,...d?{reason:d}:{}});p(20),e(),g(u.refunded?`Refunded ${R(u.refunded)}. It reaches your card in 5 to 10 days.`:"Your plan has been cancelled.",{ms:7e3}),await _().catch(()=>null),Y()}catch(u){l(!1),u.data?.quote?(a(u.data.quote),g(u.message)):r(u.message)}},k=n`<${P} title="Cancel and refund" right=${n`<button class="link b" onClick=${e}>Close</button>`} />`;if(s)return n`${k}<div class="sheet-body"><p class="auth-err center">${s}</p></div>`;if(!t)return n`${k}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;if(!t.coolingOff)return n`${k}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${()=>{e(),W("cancel")}}>Cancel Plan</button></div>`;let c=Math.max(t.timeShare,t.renuShare);return n`
    ${k}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${R(t.refund)}</b>
        <span class="tile-u">of the ${R(t.paid)} you paid</span>
      </div>
      <${A} footer=${`We keep ${R(t.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${z(c)}), as the Terms of Sale say.`}>
        <${$} title="Time you’ve had" detail=${z(t.timeShare)} sub=${`${t.daysUsed} of ${t.periodDays} days`} />
        <${$} title="Renu messages used" detail=${z(t.renuShare)} sub=${`${t.used} of ${t.allowance}`} />
      <//>
      <${A} header="Why are you leaving? (optional)">
        ${se.map(([u,i])=>n`<${$} key=${u} title=${i} className="bill-reason" detail=${d===u?y.check():""} onClick=${()=>{p(6),b(d===u?null:u)}} />`)}
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${o} onClick=${w}>${o?"Refunding…":t.refund?`Cancel and Refund ${R(t.refund)}`:"Cancel Plan Now"}</button>
    </div>`}function oe({b:e,onClose:t}){let a=C[e.plan]?.saved;return a?n`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${a}</span>
      <span class="row-sub">${e.planName} for ${C[e.plan].year} a year instead of ${C[e.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${()=>le(e,{plan:e.plan,interval:"year"})}>Switch to Yearly</button>
      ${t&&n`<button class="link sm" onClick=${t}>Not Now</button>`}
    </div>
  </div>`:null}var ee="renuvia.yearlyOffer";function Ue(){let e=M(),[t,a]=h(()=>{try{return!!localStorage.getItem(ee)}catch{return!1}});if(!N()||!e)return null;if(e.state==="active"&&e.pastDue)return n`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>W("card")}>Update Card</button>
    </div>`;if(e.state==="active"&&e.yearlyOffer&&!t)return n`<${oe} b=${e} onClose=${()=>{p(6);try{localStorage.setItem(ee,"1")}catch{}a(!0)}} />`;if(e.state!=="trial")return null;let s=I(e.until),r=s<=2,o=s>=6,l=r?Ae(e)||"Choose a plan to keep everything going.":o?"Try asking Renu to build you a workout or talk you through a craving.":te(e);return n`<div class=${`card ai-card bill-trial ${r?"soon":""}`}>
    <button class="bill-trial-main tap" onClick=${o?()=>{p(),location.hash="#bot"}:O}>
      <${ue} left=${s} soon=${r} />
      <span class="row-main"><span class="row-title">${s===0?"Free trial ends today":`${J(s)} left in your trial`}</span>
        <span class="row-sub">${l}</span></span>
      <span class="bill-trial-go">${o?"Try Renu":"Plans"} ${y.chevron()}</span>
    </button>
  </div>`}function Pe(e,t=L()){let a=e?.trialEnd||(e?.state==="trial"?e.until:null);if(!a)return null;let s=a-7*864e5,r=new Date(s).toISOString().slice(0,10);return{checkins:Object.keys(t.checkins||{}).filter(o=>o>=r).length,cravings:(t.cravings||[]).filter(o=>o.t>=s&&o.t<=a&&o.beaten).length,workouts:(t.fitness?.workouts||[]).filter(o=>(o.end||o.start)>=s&&(o.end||o.start)<=a).length,renu:e.state==="trial"&&e.renu?.used||0}}function Ae(e,t=L()){let a=Pe(e,t);if(!a)return"";let s=[a.checkins&&`${a.checkins} check-in${a.checkins===1?"":"s"}`,a.cravings&&`${a.cravings} craving${a.cravings===1?"":"s"} beaten`,a.workouts&&`${a.workouts} workout${a.workouts===1?"":"s"}`,a.renu&&`${a.renu} chat${a.renu===1?"":"s"} with Renu`].filter(Boolean);return s.length?`So far: ${s.join(", ")}.`:""}var Re=()=>import("./c-5BN6HEOG.js").then(e=>e.openSos());function Ge({user:e}){let t=M();return n`<div class="page bill-locked">
    <${q} size=${88} title=${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${e?.firstName?`, ${e.firstName}`:""}.`} />
    <button class="btn bill-cta block big" onClick=${O}>Choose a Plan</button>
    <p class="tiny muted center">From ${C.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${A} header="Always free">
      <${$} icon=${y.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${Re} />
      <${$} icon=${y.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${Te} />
      <${$} icon=${y.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-EPXL3FQF.js").then(a=>a.openData())} />
      <${$} icon=${y.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-EPXL3FQF.js").then(a=>a.openDeleteAccount())} />
      <${$} icon=${y.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-EPXL3FQF.js").then(a=>a.logOutEverywhereLocal())} />
    <//>
  </div>`}function Te(){x(e=>n`<${P} title="Need help now" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${A} footer="Free and confidential. In an emergency, always call 999.">
        <${$} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${$} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${$} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${$} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${$} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{C as a,F as b,N as c,Y as d,M as e,I as f,te as g,ce as h,Ne as i,Me as j,O as k,Be as l,W as m,$e as n,he as o,Le as p,ye as q,j as r,fe as s,me as t,le as u,ve as v,ke as w,Se as x,Ue as y,Pe as z,Ae as A,Ge as B,Te as C};
