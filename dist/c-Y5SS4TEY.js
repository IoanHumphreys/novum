/*r1*/
import{l as D,n as M,q as N,v as T}from"./c-RSJDQX5U.js";import{a as E,b as Y,c as S,d as I}from"./c-MFVXXYFL.js";import"./c-6GMNSNCN.js";import"./c-6FYOREYG.js";import"./c-TC6U2SZD.js";import"./c-VZC7CJNS.js";import"./c-AB2BU65F.js";import{a as g,b as f,c as v,d as L,e as O,f as k,k as x,n as C,o as B,r as F,s as W,t as G,u as H,v as Q,x as P}from"./c-VIAVFUJH.js";import"./c-7UT2C2PS.js";import"./c-X6S4S5FH.js";import"./c-2QLDTSGM.js";import"./c-A42OVMQP.js";import"./c-UT5JBVZX.js";import"./c-UBOLS4GH.js";import"./c-FV74RV37.js";import"./c-6ZARIJDN.js";import{c as $}from"./c-EEVTOINR.js";import"./c-SL36EOFN.js";import{c as m,f as A,s as R}from"./c-T3QVEWKF.js";import"./c-JRTPDJQR.js";import"./c-NHFSODCF.js";import{Ca as d,Ea as p,b as c,c as y,f as t}from"./c-ZR2N34PP.js";import"./c-SANQD2RH.js";var r=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),b=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"long"}),z=e=>`£${(e/100).toFixed(2)}`,U=[{id:"messages",label:"Messages with Renu",icon:p.sparkle()},{id:"plan",label:"Plan and billing",icon:p.star()},{id:"receipts",label:"Receipts",icon:p.doc()},{id:"account",label:"Sign-in and privacy",icon:p.shield()}];function se(){let e=m()?.user||{};Y("Your account · Renuvia");let n=O(),[l,s]=c("messages"),[o,a]=c(!1);y(()=>{R().catch(()=>null).then(()=>L())},[]);let u=h=>{s(h),document.getElementById(`ac-${h}`)?.scrollIntoView({behavior:"smooth",block:"start"})},w=[...e.isAdmin&&E()?[{label:"Owner Hub",href:"/admin"}]:[],{label:"Open the App",href:"/"},{label:"Sign Out",onClick:I}],i=v();return t`<${S} brand="Renuvia" items=${i?U:U.filter(h=>h.id==="account")} current=${l} pick=${u} links=${w}>
    <header class="web-head">
      <h1>Your account</h1>
      <p>Signed in as @${e.username}${e.email?` · ${e.email}`:""}</p>
    </header>
    ${!i&&t`<section class="card web-card"><h2>Messages and plans</h2>
      <p class="web-muted">Paid plans haven’t started yet, so there’s nothing to pay for. Everything in Renuvia is yours to use.</p></section>`}
    ${i&&!n&&t`<section class="card web-card"><p class="web-muted">Loading your plan…</p></section>`}
    ${i&&n&&t`<div class="web-grid2">
      <${_} b=${n} />
      <${q} b=${n} />
    </div>
    <${V} b=${n} />`}
    <${j} />
    ${i&&n&&(o?t`<${K} b=${n} onClose=${()=>a(!1)} />`:t`<button type="button" class="lp-renu-btn" aria-label="Questions about your account" onClick=${()=>{d(),a(!0)}}><${$} size=${56} alive /></button>`)}
  <//>`}function _({b:e}){let n=e.renu||{used:0,allowance:0,left:0},l=n.allowance>0&&n.left/n.allowance<.2,s=n.allowance?Math.min(100,n.used/n.allowance*100):0,o=e.state==="trial"?`Your trial’s ${n.allowance} messages last until ${b(e.until)}.`:e.state!=="active"?"Choose a plan to talk to Renu again.":n.left===0&&n.freesAt?`More from ${b(n.freesAt)}.`:n.fullFrom?`Your full ${n.fullAllowance} open on ${b(n.fullFrom)}, after the first 14 days.`:e.interval==="year"?"Up to your allowance in any 30 days.":e.until?`Resets on ${b(e.until)}, when your plan renews.`:"";return t`<section id="ac-messages" class="card web-card" aria-labelledby="h-messages">
    <div class="web-card-h"><${$} size=${40} alive /><h2 id="h-messages">Messages with Renu</h2></div>
    <p class="web-big">${n.used} <span>of ${n.allowance} used</span></p>
    <div class=${`web-meter ${l?"low":""}`} role="meter" aria-label="Messages used" aria-valuemin="0" aria-valuemax=${n.allowance} aria-valuenow=${n.used}><i style=${`width:${s}%`}></i></div>
    <p class="web-muted">${n.left} left${n.extra?` (${n.extra} from top-ups)`:""}. ${o}</p>
    ${e.topup&&t`<button type="button" class=${`btn web-btn ${l?"btn-primary":"web-btn-line"}`} onClick=${B}>Buy 100 More Messages · ${C}</button>`}
  </section>`}function q({b:e}){if(e.state!=="active")return t`<section id="ac-plan" class="card web-card" aria-labelledby="h-plan">
      <h2 id="h-plan">Your plan</h2>
      <p class="web-big">${e.state==="trial"?"Free trial":"No plan"}</p>
      <p class="web-muted">${e.state==="trial"?`${k(e.until)} ${k(e.until)===1?"day":"days"} left, until ${r(e.until)}. No card needed until you choose a plan.`:"Your trial has ended. Everything you tracked is safe and waiting for you."}</p>
      <div class="web-btns"><button type="button" class="btn btn-primary web-btn" onClick=${()=>x()}>Choose a Plan</button></div>
    </section>`;let n=e.interval==="year";return t`<section id="ac-plan" class="card web-card" aria-labelledby="h-plan">
    <h2 id="h-plan">Your plan</h2>
    <div class="web-plan-line"><p class="web-big">${e.planName}</p><p class="web-big">${g[e.plan]?.[e.interval]} <span>a ${n?"year":"month"}</span></p></div>
    <dl class="web-dl">
      <dt>${e.cancelAtPeriodEnd?"Ends":"Renews"}</dt><dd>${e.until?r(e.until):"–"}</dd>
      <dt>Each month</dt><dd>${f[e.plan]?.renu||e.renu?.allowance} messages with Renu</dd>
    </dl>
    ${e.pastDue&&t`<p class="web-note warn">Your last payment didn’t go through. Update your card to keep your plan.</p>`}
    ${e.pending&&t`<p class="web-note">Switches to <b>${f[e.pending.plan]?.name} ${e.pending.interval==="year"?"yearly":"monthly"}</b> on ${r(e.pending.at)}. <button type="button" class="link" onClick=${G}>Keep Current Plan</button></p>`}
    ${e.cancelAtPeriodEnd&&t`<p class="web-note">Your plan ends on <b>${e.until?r(e.until):"the end of this period"}</b> and won’t renew.</p>`}
    <div class="web-btns">
      ${e.cancelAtPeriodEnd?t`<button type="button" class="btn btn-primary web-btn" onClick=${W}>Resume Plan</button>`:t`<button type="button" class="btn btn-primary web-btn" onClick=${()=>H(e)}>Change Plan</button>`}
      <button type="button" class=${`btn web-btn ${e.pastDue?"btn-primary":"web-btn-soft"}`} onClick=${F}>Update Card</button>
      ${!e.cancelAtPeriodEnd&&(e.refundable?t`<button type="button" class="btn web-btn web-btn-danger" onClick=${P}>Cancel and Get a Refund</button>`:t`<button type="button" class="btn web-btn web-btn-danger" onClick=${()=>Q(e)}>Cancel Plan</button>`)}
    </div>
    ${e.refundable&&t`<p class="web-muted small">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
  </section>`}function V({b:e}){let[n,l]=c(null),[s,o]=c("");return y(()=>{A("GET","/billing/receipts").then(a=>l(a.receipts),a=>o(a.message||"Couldn’t load your receipts. Try again."))},[e.state,e.plan,e.interval]),t`<section id="ac-receipts" class="card web-card" aria-labelledby="h-receipts">
    <div class="web-card-h spread"><h2 id="h-receipts">Receipts</h2>${e.refundable&&t`<button type="button" class="link" onClick=${P}>Ask for a Refund</button>`}</div>
    ${s&&t`<p class="auth-err">${s}</p>`}
    ${!n&&!s&&t`<p class="web-muted">Loading…</p>`}
    ${n&&!n.length&&t`<p class="web-muted">No payments yet.</p>`}
    ${n&&n.length>0&&t`<div class="web-table-box"><table class="web-table">
      <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th><th class="num">Receipt</th></tr></thead>
      <tbody>${n.map((a,u)=>t`<tr key=${u}><td>${r(a.at)}</td><td>${a.what}</td><td class="num">${z(a.amount)}</td>
        <td class="num">${a.url?t`<a href=${a.url} target="_blank" rel="noopener">View</a>`:"–"}</td></tr>`)}</tbody>
    </table></div>`}
  </section>`}function j(){let n=[["Email",(m()?.user||{}).email||"",D],["Password","Change",M],["Logged-in devices","Sign out everywhere",T]];return t`<section id="ac-account" class="card web-card web-rows" aria-labelledby="h-account">
    <h2 id="h-account">Sign-in and privacy</h2>
    ${n.map(([l,s,o])=>t`<button key=${l} type="button" class="web-row" onClick=${()=>{d(),o()}}><span>${l}</span><span class="web-muted">${s} ›</span></button>`)}
    <button type="button" class="web-row danger" onClick=${()=>{d(),N()}}><span>Delete account</span><span class="web-muted">${v()?"Ends your plan first":"Everything, for good"} ›</span></button>
  </section>`}function K({b:e,onClose:n}){let l=e.renu||{},s=e.state==="active",o=[["How many messages have I got left?",e.state==="ended"?"Your trial has ended, so there are none right now. Choose a plan to talk to Renu again.":`You’ve ${l.left} of ${l.allowance} left.${s&&e.interval==="month"&&e.until?` They reset on ${b(e.until)}.`:""}${e.topup?` Need more now? 100 extra are ${C}.`:""}`],[s?"When do I renew?":"When does my trial end?",s?e.cancelAtPeriodEnd?`Your plan ends on ${r(e.until)} and won’t renew.`:`Your ${e.planName} plan renews on ${r(e.until)} for ${g[e.plan]?.[e.interval]}.`:e.state==="trial"?`Your free week ends on ${r(e.until)}. Nothing is charged: there’s no card on file.`:"Your trial has ended. Choose a plan whenever you’re ready."],["How do I cancel?",s?e.cancelAtPeriodEnd?"It’s already cancelled. Tap Resume Plan if you change your mind.":`Tap Cancel Plan under Your plan. You keep everything until ${r(e.until)}, then you won’t be charged again.`:"There’s nothing to cancel: a free trial just ends, and nothing is charged."],["Can I get a refund?",e.refundable?"Yes. You’re within 14 days of subscribing, so Cancel and Get a Refund gives back what you paid, less what you’ve used.":"Refunds in the app are for the first 14 days of a plan. For anything else, email hello@renuvia.app and a person will reply."]],[a,u]=c(-1);return t`<aside class="card lp-ask web-help" aria-label="Questions about your account">
    <div class="lp-ask-head"><${$} size=${32} alive /><b>Your account</b><button type="button" class="link" onClick=${n}>Close</button></div>
    <div class="web-help-qs">${o.map(([w],i)=>t`<button key=${i} type="button" class=${`web-chip ${a===i?"on":""}`} onClick=${()=>{d(),u(i)}}>${w}</button>`)}</div>
    ${a>=0&&t`<p class="web-help-a" aria-live="polite">${o[a][1]}</p>`}
    <p class="web-muted small">Can’t find it? <a href="mailto:hello@renuvia.app">Email us</a> and a person will reply.</p>
  </aside>`}export{se as Portal};
