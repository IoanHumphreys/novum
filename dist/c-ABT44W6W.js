/*r1*/
import{c as R,f as y}from"./c-EIEP73QQ.js";import{Aa as u,Ca as i,Ga as m,Ja as d,La as T,Na as f,Oa as o,Ta as g,b as p,c as k,f as n}from"./c-JFW7XU6C.js";var v={base:{month:"£5.99",year:"£49.99",perMonth:"£4.17",save:"30%"},plus:{month:"£9.99",year:"£89.99",perMonth:"£7.50",save:"25%"}},w={base:{name:"Renuvia",renu:200,blurb:"Everything in Renuvia, with Renu for everyday support."},plus:{name:"Renuvia Plus",renu:500,blurb:"For people who talk to Renu most days."}},$=null,C=new Set,S=()=>{let e=R()?.user?.access;return!!e&&e!=="open"};async function P(){if(!S())return null;try{$=await y("GET","/billing/status")}catch{}return C.forEach(e=>e($)),$}function b(){let[e,t]=p($);return k(()=>(C.add(t),$||P(),()=>C.delete(t)),[]),e}var h=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),c=e=>Math.max(0,Math.ceil((e-Date.now())/864e5));function F(e){if(!e?.renu)return"";let t=e.renu;return e.state==="trial"?`${t.used} of ${t.allowance} trial messages`:`${t.used} of ${t.allowance} this month${t.resetsAt?` · resets ${h(t.resetsAt)}`:""}`}function O({b:e}){if(!e?.renu?.allowance)return null;let t=Math.min(100,e.renu.used/e.renu.allowance*100);return n`<div class=${`bill-meter ${t>=95?"hi":t>=80?"warn":""}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${F(e)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${e.renu.allowance} aria-valuenow=${e.renu.used}><i style=${`width:${t}%`}></i></div>
  </div>`}async function K(){let e=await P();if(!e?.renu?.allowance)return;let t=e.renu.used/e.renu.allowance,a=t>=.95?95:t>=.8?80:0,r=`renuvia.renuWarn:${e.state}:${e.renu.resetsAt||e.until||""}`,s=0;try{s=Number(localStorage.getItem(r)||0)}catch{}if(!(!a||s>=a)){try{localStorage.setItem(r,String(a))}catch{}g(e.state==="trial"?`${e.renu.left} trial messages left with Renu`:`${e.renu.left} Renu messages left this month${e.renu.resetsAt?` (resets ${h(e.renu.resetsAt)})`:""}`,{ms:6e3})}}function A(){u(),m(e=>n`<${Y} close=${e} />`,{tall:!0})}function Y({close:e}){let t=b(),[a,r]=p("year"),[s,D]=p("base"),[x,E]=p(!1),M=async()=>{E(!0);try{let l=await y("POST","/billing/checkout",{plan:s,interval:a});location.href=l.url}catch(l){E(!1),l.data?.manage?(e(),N()):g(l.message||"Couldn’t open payment. Try again.")}};return n`
    <${d} title="Choose a plan" right=${n`<button class="link b" onClick=${e}>Close</button>`} />
    <div class="sheet-body bill-plans">
      ${t?.state==="trial"&&n`<p class="muted center sheet-intro">Your free trial has ${c(t.until)} ${c(t.until)===1?"day":"days"} left. Pick a plan now or when it ends: you won’t lose anything either way.</p>`}
      ${t?.state==="ended"&&n`<p class="muted center sheet-intro">Your free trial has ended. Everything you’ve tracked is still here, waiting for you.</p>`}
      <${T} value=${a} onChange=${l=>{u(6),r(l)}} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} />
      ${["base","plus"].map(l=>n`<button key=${l} class=${`card bill-plan ${s===l?"on":""}`} aria-pressed=${s===l} onClick=${()=>{u(6),D(l)}}>
        <span class="bill-plan-top"><b>${w[l].name}</b><span class="bill-price">${v[l][a]}<small>/${a==="year"?"year":"month"}</small></span></span>
        ${a==="year"&&n`<span class="bill-sub">${v[l].perMonth} a month, billed yearly · save ${v[l].save}</span>`}
        <span class="bill-blurb">${w[l].blurb}</span>
        <span class="bill-feat">${i.check()} Every feature: tracking, check-ins, SOS, Fitness, Nudges, buddies</span>
        <span class="bill-feat">${i.check()} Renu: ${w[l].renu} messages a month (up to 40 a day)</span>
      </button>`)}
      <button class="btn btn-primary block big" disabled=${x} onClick=${M}>${x?"Opening Payment…":"Continue to Payment"}</button>
      <p class="tiny muted center">Payment is handled by Stripe. Your plan starts straight away and renews automatically; cancel any time in Profile → Subscription, and you keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${()=>import("./c-TFG7EFTC.js").then(l=>l.openTerms())}>Terms of Sale</button></p>
    </div>`}async function N(){u();try{let e=await y("POST","/billing/portal",{});location.href=e.url}catch(e){g(e.message||"Couldn’t open your subscription. Try again.")}}function V(){let e=b();if(!S())return null;let t=e?e.state==="trial"?`Trial · ${c(e.until)} ${c(e.until)===1?"day":"days"} left`:e.state==="active"?`${e.planName}${e.pastDue?" · card problem":""}`:"Ended":"";return n`<${o} icon=${i.star()} tint="#5AC8FA" title="Subscription" detail=${t} chevron onClick=${I} />`}function I(){u(),m(e=>n`<${L} close=${e} />`,{tall:!0})}function L({close:e}){let t=b();if(k(()=>{P()},[]),!t)return n`<${d} title="Subscription" right=${n`<button class="link b" onClick=${e}>Done</button>`} /><div class="sheet-body"><p class="muted center">Loading…</p></div>`;let a=t.state==="trial"?[["Plan","Free trial"],["Ends",`${h(t.until)} (${c(t.until)} ${c(t.until)===1?"day":"days"} left)`]]:t.state==="active"?[["Plan",`${t.planName}, ${t.interval==="year"?"yearly":"monthly"}`],[t.cancelAtPeriodEnd?"Ends":"Renews",t.until?h(t.until):"–"]]:[["Plan","None (trial ended)"]];return n`
    <${d} title="Subscription" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${t.pastDue&&n`<div class="card pad bill-alert">Your last payment didn’t go through. Update your card in Manage Subscription to keep your plan.</div>`}
      <${f}>${a.map(([r,s])=>n`<${o} key=${r} title=${r} detail=${s} />`)}<//>
      <div class="card pad"><${O} b=${t} /></div>
      ${t.state==="active"?n`<button class="btn btn-tinted block" onClick=${N}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan, see receipts, or cancel. Cancelling keeps your plan until ${t.until?h(t.until):"the end of the period"}.</p>`:n`<button class="btn btn-primary block" onClick=${()=>{e(),setTimeout(A,350)}}>Choose a Plan</button>`}
    </div>`}function _(){let e=b();if(!S()||e?.state!=="trial")return null;let t=c(e.until),a=t<=2;return n`<button class=${`card bill-trial tap ${a?"soon":""}`} onClick=${A}>
    <span class="row-main"><span class="row-title">${t===0?"Free trial ends today":`Free trial · ${t} ${t===1?"day":"days"} left`}</span>
      <span class="row-sub">${a?"Pick a plan to keep everything going. Your data stays either way.":F(e)}</span></span>
    <span class="btn btn-tinted sm">See Plans</span>
  </button>`}var B=()=>import("./c-6YYA5FGP.js").then(e=>e.openSos());function j({user:e}){let t=b();return n`<div class="page bill-locked">
    <div class="bill-locked-top">
      <img src="icons/icon-192-v5.png" alt="" width="64" height="64" />
      <h1>${t?.state==="ended"&&t?.plan?"Your plan has ended":"Your free trial has ended"}</h1>
      <p class="muted">Everything you’ve tracked is safe. Choose a plan to pick up where you left off${e?.firstName?`, ${e.firstName}`:""}.</p>
      <button class="btn btn-primary block big" onClick=${A}>Choose a Plan</button>
      <p class="tiny muted">From ${v.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    </div>
    <${f} header="Always free">
      <${o} icon=${i.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${B} />
      <${o} icon=${i.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${H} />
      <${o} icon=${i.download()} tint="#8E8E93" title="Download my data" chevron onClick=${()=>import("./c-KWPG2MAK.js").then(a=>a.openData())} />
      <${o} icon=${i.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${()=>import("./c-KWPG2MAK.js").then(a=>a.openDeleteAccount())} />
      <${o} icon=${i.logout()} tint="#8E8E93" title="Log out" chevron onClick=${()=>import("./c-KWPG2MAK.js").then(a=>a.logOutEverywhereLocal())} />
    <//>
  </div>`}function H(){m(e=>n`<${d} title="Need help now" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${f} footer="Free and confidential. In an emergency, always call 999.">
        <${o} title="Emergency" detail="999" onClick=${()=>{location.href="tel:999"}} />
        <${o} title="Samaritans (24/7)" detail="116 123" onClick=${()=>{location.href="tel:116123"}} />
        <${o} title="NHS 111 (urgent advice)" detail="111" onClick=${()=>{location.href="tel:111"}} />
        <${o} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${()=>{location.href="tel:03001236600"}} />
        <${o} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${()=>{location.href="sms:85258?body=SHOUT"}} />
      <//>
    </div>`,{tall:!0})}export{v as a,S as b,P as c,b as d,c as e,F as f,O as g,K as h,A as i,N as j,V as k,I as l,_ as m,j as n,H as o};
