/*r1*/
import{d as K,f as J}from"./c-AGXPBGJC.js";import{m as D}from"./c-KWZD4ONF.js";import{L as G,M as _,N as W,O as z,P as H,Q as Y,f as S,s as j}from"./c-EIEP73QQ.js";import{d as E}from"./c-KDZGUY6L.js";import{Aa as R,Ca as f,Ga as M,Ja as F,Na as d,Oa as l,Ta as m,Ua as P,b as p,c as O,f as n}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var N=e=>{if(!e)return"never";let s=Math.floor((Date.now()-e)/6e4);if(s<2)return"just now";if(s<60)return`${s} min ago`;let a=Math.floor(s/60);if(a<24)return`${a} hr${a===1?"":"s"} ago`;let t=Math.floor(a/24);return`${t} day${t===1?"":"s"} ago`},k=e=>new Date(e).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),X={delivered:"Delivered",requests:"Sent",opened:"Opened",clicks:"Clicked",softBounces:"Soft bounce",hardBounces:"Bounced",blocked:"Blocked",spam:"Marked spam",error:"Error",deferred:"Delayed",invalid:"Invalid address"};function Ee(){M(e=>n`<${x} close=${e} />`,{tall:!0})}function v(e,s){R(),M(a=>n`<${F} title=${e} right=${n`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body admin-page">${s(a)}</div>`,{tall:!0})}var T=e=>e==null?"–":`£${(e/100).toFixed(e>=1e5?0:2)}`,g="#8E8E93";function x({close:e}){let[s,a]=p(null),[t,o]=p(null),[c,$]=p(""),[u,i]=p(!1),r=async()=>{$("");try{let[b,U]=await Promise.all([G(),S("GET","/admin/money").catch(()=>null)]);a(b),o(U),i(!1)}catch(b){b.data?.adminCode?i(!0):$(b.message)}};O(()=>{r()},[]);let h=s?.health,y=h&&!h.issues.length,A=s?.backups?.[0];return n`
    <${F} title="Admin" left=${n`<button class="link" onClick=${r}>Refresh</button>`} right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body admin">
      ${u&&n`<${be} onDone=${r} />`}
      ${c&&n`<p class="auth-err center">${c}</p>`}
      ${!s&&!c&&!u&&n`<${P} rows=${4} avatar />`}
      ${s&&n`
        <button class=${`card admin-status tap ${y?"ok":"warn"}`} onClick=${()=>v("Health",()=>n`<${me} h=${h} />`)}>
          <span class="admin-dot"></span>
          <span class="row-main"><span class="row-title">${y?"All good":"Needs a look"}</span>
            <span class="row-sub">${y?"The app is starting for people and notifications are getting through.":h.issues.join(" · ")}</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>

        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">Active today</span><b>${h.active.day}</b><span class="tile-u">${h.active.week} this week</span></div>
          <div class="tile"><span class="tile-k">Accounts</span><b>${s.users.length}</b><span class="tile-u">of ${s.maxUsers} spaces</span></div>
          <div class="tile"><span class="tile-k">Paying</span><b>${t?t.paying:"–"}</b><span class="tile-u">${t?`${T(t.mrr)} a month`:"not set up"}</span></div>
          <div class=${`tile ${s.errorsToday?"warn":""}`}><span class="tile-k">Errors</span><b>${s.errorsToday??0}</b><span class="tile-u">last 24 hours</span></div>
        </div>

        <${d} header="Business">
          <${l} icon=${f.pound()} tint=${g} title="Money" detail=${t?`${T(t.mrr)}/mo`:""} chevron onClick=${()=>v("Money",()=>n`<${se} m=${t} />`)} />
          ${s.renu&&n`<${l} icon=${f.sparkle()} tint=${g} title="Renu" detail=${s.renu.today?`${w(s.renu.today.spent)} today`:""} chevron onClick=${()=>v("Renu",()=>n`<${he} r=${s.renu} />`)} />`}
        <//>

        <${d} header="People">
          <${l} icon=${f.users()} tint=${g} title="Accounts" detail=${s.users.length} chevron onClick=${()=>v("Accounts",()=>n`<${le} users=${s.users} />`)} />
          <${l} icon=${f.alert()} tint=${g} title="Reports" detail=${s.reports?.length||"None"} chevron onClick=${()=>v("Reports",()=>n`<${ce} list=${s.reports||[]} />`)} />
        <//>

        <${d} header="App">
          <${l} icon=${f.pulse()} tint=${g} title="Errors" detail=${s.errorsToday?`${s.errorsToday} today`:"None today"} chevron onClick=${()=>v("Errors",()=>n`<${de} versions=${s.versions||[]} errors=${s.errors||[]} />`)} />
          <${l} icon=${f.mail()} tint=${g} title="Emails" sub=${`Codes ${s.emailCodes?"on":"off"} · bot check ${s.turnstile?"on":"off"}`} chevron onClick=${()=>v("Emails",()=>n`<${pe} mail=${s.mail} />`)} />
          <${l} icon=${f.cloud()} tint=${g} title="Backups" detail=${A?N(A.at):"None yet"} chevron onClick=${()=>v("Backups",()=>n`<${fe} list=${s.backups||[]} />`)} />
        <//>

        <${d} header="Tools">
          <${l} icon=${f.checks()} tint=${g} title="Launch check" sub="Everything paid plans need, checked live" chevron onClick=${()=>v("Launch check",()=>n`<${ie} />`)} />
          <${l} icon=${f.mail()} tint=${g} title="Announce paid plans" sub="One email to everyone, once" chevron onClick=${()=>v("Announce paid plans",b=>n`<${re} close=${b} />`)} />
          <${l} icon=${f.undo()} tint=${g} title="Refund calculator" chevron onClick=${()=>v("Refund calculator",()=>n`<${$e} />`)} />
          ${s.tester&&n`<${l} icon=${f.refresh()} tint=${g} title="Start my billing test again" sub="Cancels your test plan and starts a fresh trial" chevron onClick=${ee} />`}
        <//>`}
    </div>`}function ee(){D({title:"Start again?",text:"Your test plan is cancelled straight away in Stripe’s sandbox, your top-ups and offers are cleared, and a fresh 7-day trial with 25 Renu messages starts now. Only works for billing testers.",confirm:"Start Again",onConfirm:async()=>{try{await S("POST","/admin/reset-test",{});try{Object.keys(localStorage).filter(e=>e==="renuOffer"||e.startsWith("renuvia.renuWarn")||e==="renuvia.yearlyOffer").forEach(e=>localStorage.removeItem(e))}catch{}await j().catch(()=>null),(await import("./c-57MPQY2E.js")).loadBilling(),m("Fresh trial started")}catch(e){m(e.message)}}})}var B={base_month:"Renuvia monthly",base_year:"Renuvia yearly",plus_month:"Plus monthly",plus_year:"Plus yearly"};function se({m:e}){if(!e)return n`<p class="muted center">Couldn’t load the money figures. Refresh Admin and try again.</p>`;let s=e.trials;return n`
    <div class="card admin-hero">
      <span class="tile-k">Coming in each month</span>
      <b>${T(e.mrr)}</b>
      <span class="tile-u">${e.paying} paying ${e.paying===1?"member":"members"} · yearly plans counted as a twelfth · VAT included</span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Trials to plans</span><b>${s?.rate==null?"–":L(s.rate)}</b><span class="tile-u">${s?`${s.converted} of ${s.ended} ended trials · ${s.running} running`:"from BILLING_START"}</span></div>
      <div class=${`tile ${e.churn>.1?"warn":""}`}><span class="tile-k">Left (30 days)</span><b>${e.left30}</b><span class="tile-u">${e.ending} more ending at renewal</span></div>
      <div class="tile"><span class="tile-k">Renu per member</span><b>${e.renu.perPayer==null?"–":w(e.renu.perPayer)}</b><span class="tile-u">30 days · ${e.renu.perMessage==null?"–":w(e.renu.perMessage)} a message</span></div>
      <div class="tile"><span class="tile-k">Top-ups (30 days)</span><b>${e.topups.n}</b><span class="tile-u">${T(e.topups.pence)}</span></div>
    </div>
    <${d} header="Plans" footer=${e.billingOn?"":`Paid plans are only on for billing testers (${e.testers.map(a=>`@${a}`).join(", ")||"none"}) until BILLING_ON is set.`}>
      ${Object.keys(B).map(a=>n`<${l} key=${a} title=${B[a]} detail=${e.plans[a]||0} />`)}
      ${e.pastDue>0&&n`<${l} title="Card problems" sub="Stripe is retrying their payment" detail=${e.pastDue} />`}
    <//>
    <${ae} by=${e.byPlan||{}} />
    <${ne} r=${e.refunds} />
    <${oe} r=${e.reasons} />`}function ae({by:e}){let s=Object.keys(B).filter(a=>e[a]);return n`<${d} header="Renu cost per member (30 days)" footer="What Renu actually cost for each plan’s members, against the hidden limit per member. If the average creeps towards the limit, the pricing needs a look.">
    ${s.length?s.map(a=>{let t=e[a];return n`<${l} key=${a} title=${B[a]}
      sub=${`${t.members} ${t.members===1?"member":"members"} · about ${Math.round(t.avgMessages)} of ${t.allowance} messages each · highest ${w(t.max)}`}
      detail=${`${w(t.avg)} of $${t.cap}`} />`}):n`<${l} sub="No paying members yet." />`}
  <//>`}var te={self:"In the app",admin:"From Admin",stripe:"In Stripe"};function ne({r:e}){let s=e?.list||[];return n`<${d} header="Refunds (90 days)" footer=${s.length?`${e.n30} in the last 30 days, ${T(e.pence30)} in all.`:""}>
    ${s.length?s.map((a,t)=>n`<${l} key=${t} title=${`@${a.username||"(deleted)"}`}
      sub=${`${te[a.source]||a.source} · ${a.kind==="topup"?"Top-up":B[a.plan]||"Plan"} · ${k(a.at)}`} detail=${T(a.amount)} />`):n`<${l} sub="No refunds." />`}
  <//>`}var V={too_expensive:"Too expensive",unused:"Didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"Missing something",switched_service:"Using something else",other:"Something else",payment_failed:"Card kept failing",none:"Didn’t say"};function oe({r:e}){let s=e?.counts||[],a=s.reduce((t,o)=>t+o.n,0);return n`<${d} header="Why people cancel (90 days)" footer="From Stripe’s cancel page and the app’s Cancel and Get a Refund. Each plan counts once.">
    ${s.length?s.map(t=>n`<${l} key=${t.reason} title=${V[t.reason]||t.reason} detail=${`${t.n} · ${L(t.n/a)}`} />`):n`<${l} sub="Nobody has cancelled." />`}
    ${(e?.comments||[]).map((t,o)=>n`<${l} key=${`c${o}`} title=${`“${t.comment}”`} sub=${`@${t.username||"(deleted)"} · ${V[t.reason]||t.reason} · ${k(t.at)}`} />`)}
  <//>`}var Q={ok:["#34C759","check"],warn:["#FF9F0A","alert"],bad:["#FF453A","alert"]};function ie(){let[e,s]=p(null),[a,t]=p(""),o=async()=>{t(""),s(null);try{let i=await S("GET","/admin/launch-check"),{SELLER:r}=await import("./c-T5KVCOPJ.js"),h=!!(r.name&&r.address);s({...i,checks:[...i.checks,{group:"Terms of Sale",title:"Seller details",state:h?"ok":"bad",detail:h?`${r.name}, ${r.address}.`:"Fill in SELLER in js/terms.js (trading name and a postal address), and have the terms checked."}]})}catch(i){t(i.message)}};if(O(()=>{o()},[]),a)return n`<p class="auth-err center">${a}</p>`;if(!e)return n`<${P} rows=${6} />`;let c=e.checks.filter(i=>i.state==="bad").length,$=e.checks.filter(i=>i.state==="warn").length,u=[...new Set(e.checks.map(i=>i.group))];return n`
    <div class=${`card admin-status ${c?"warn":"ok"}`}><span class="admin-dot"></span>
      <span class="row-main"><span class="row-title">${c?`${c} to fix`:$?"Ready to test":"Ready to launch"}</span>
        <span class="row-sub">${c?"Red ones would break paying or the terms.":$?`${$} to change on launch day (amber): fine while testing.`:"Everything checks out."}</span></span></div>
    ${u.map(i=>n`<${d} key=${i} header=${i}>
      ${e.checks.filter(r=>r.group===i).map(r=>n`<${l} key=${r.title} icon=${f[Q[r.state][1]]()} tint=${Q[r.state][0]} title=${r.title} sub=${r.detail} />`)}
    <//>`)}
    <div class="center"><button class="link" onClick=${o}>Check Again</button></div>
    <p class="tiny muted center">Read-only: it changes nothing. Steps for each line are in LAUNCH.md (renuvia-server).</p>`}function re({close:e}){let[s,a]=p(null),[t,o]=p(""),[c,$]=p(!1);if(O(()=>{S("GET","/admin/announce-plans").then(a,i=>o(i.message))},[]),t)return n`<p class="auth-err center">${t}</p>`;if(!s)return n`<${P} rows=${4} />`;let u=()=>D({title:"Send to everyone?",text:`This emails all ${s.people} people with an email address, once. It can’t be sent again or taken back.`,confirm:`Send to ${s.people}`,onConfirm:async()=>{$(!0);try{let i=await S("POST","/admin/announce-plans",{send:!0});m(`Sent to ${i.emailed} of ${i.people}`),e()}catch(i){m(i.message),$(!1)}}});return n`
    <${d} header="Who and when">
      <${l} title="Goes to" detail=${`${s.people} ${s.people===1?"person":"people"}`} />
      <${l} title="Paid plans start" detail=${s.startsOn||"Not set"} sub=${s.startsOn?"":"Set BILLING_START in wrangler.toml and deploy first: the email says the date."} />
      ${s.sentAt&&n`<${l} title="Already sent" detail=${k(s.sentAt)} />`}
    <//>
    <${d} header="The email">
      <div class="row"><span class="row-main"><span class="row-title">${s.email.subject}</span><span class="row-sub admin-email-text">${s.email.text}</span></span></div>
    <//>
    <button class="btn btn-tinted block" disabled=${c||!s.startsOn||!!s.sentAt} onClick=${u}>${s.sentAt?"Already Sent":c?"Sending…":`Send to ${s.people} People`}</button>
    <p class="tiny muted center">Send it a week or two before paid plans start. Email only, no notification.</p>`}function le({users:e}){return n`<${d} footer="Tap someone to reset their password if they’re locked out.">
    ${e.map(s=>n`<${l} key=${s.id} icon=${(s.name||"?")[0]} iconBg="#3B9BFF" title=${`${s.name} · @${s.username}`}
      sub=${`Seen ${N(s.lastSeen)} · ${s.devices} notif. device${s.devices===1?"":"s"} · ${s.buddies} buddies`} chevron onClick=${()=>ve(s)} />`)}
  <//>`}function ce({list:e}){return e.length?n`<${d} footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
    ${e.map((s,a)=>n`<${l} key=${a} title=${`@${s.reported} · ${s.reason}`} sub=${`From @${s.reporter} · ${k(s.at)}${s.note?` · “${s.note}”`:""}`} />`)}
  <//>`:n`<p class="muted center">No reports. Good.</p>`}function de({versions:e,errors:s}){return n`
    ${e.length>0&&n`<${d} header="By app version (7 days)" footer="Newest release first. Lots of errors from several people on a new version means that update broke something.">
      ${e.map((a,t)=>{let o=t===0&&(a.people>=3||a.startup>=2);return n`<${l} key=${a.version} title=${`${a.version.replace(/^(?:novum|renuvia)-/,"")} · ${a.n} error${a.n===1?"":"s"}`}
          sub=${`${a.people||"No"} ${a.people===1?"person":"people"}${a.startup?` · ${a.startup} startup`:""}${a.top?` · ${a.top}`:""} · last ${N(a.last)}`}
          detail=${o?"Check":""} />`})}
    <//>`}
    <${d} header="Latest (14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
      ${s.length?s.map((a,t)=>n`<${l} key=${t} title=${a.message} sub=${`${a.side==="server"?"Server":"App"} · ${a.place||"?"} · ${k(a.at)}`} />`):n`<${l} sub="No errors. Good." />`}
    <//>`}function pe({mail:e}){return n`<${d} header="Last 7 days" footer="Codes are hidden. If someone says a code never came, look for their address here.">
    ${e.length?e.map((s,a)=>n`<${l} key=${a} title=${`${X[s.event]||s.event} · ${s.to}`} sub=${`${k(s.at)} · ${s.subject}`} />`):n`<${l} sub="No emails in the last week." />`}
  <//>`}var C=e=>`£${(e/100).toFixed(2)}`,I=e=>`${Math.round(e*100)}%`;function $e(){let[e,s]=p(""),[a,t]=p(null),[o,c]=p(!1),$=async i=>{if(i?.preventDefault(),!(!e.trim()||o)){c(!0),t(null);try{t(await S("GET",`/admin/refund-quote?u=${encodeURIComponent(e.trim())}`))}catch(r){t({error:r.message})}c(!1)}},u=i=>D({title:"Refund and end plan?",text:`@${i.username} gets ${C(i.refund)} back on the card they paid with, and their plan ends now. This can’t be undone.`,confirm:i.refund?`Refund ${C(i.refund)}`:"End Plan",onConfirm:async()=>{c(!0);try{let r=await S("POST","/admin/refund",{u:i.username,amount:i.refund,confirm:!0});m(`Refunded ${C(r.refunded)} to @${r.username}`),t(null),s("")}catch(r){m(r.message),r.data?.quote&&t({...r.data.quote,username:i.username})}c(!1)}});return n`<${d} header="Refund calculator" footer="For someone who cancels within 14 days of first subscribing. Refund sends the amount back to their card through Stripe and ends their plan. Renewals have no 14-day right. Members can also do this themselves once, in Subscription.">
    <form class="row refund-form" onSubmit=${$}>
      <input class="refund-in" placeholder="Username or email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${e} onInput=${i=>s(i.target.value)} aria-label="Username or email" />
      <button class="btn btn-tinted sm" type="submit" disabled=${o||!e.trim()}>${o?"Working…":"Work It Out"}</button>
    </form>
    ${a?.error&&n`<div class="row"><span class="row-main"><span class="row-sub err">${a.error}</span></span></div>`}
    ${a?.none&&n`<div class="row"><span class="row-main"><span class="row-sub">${a.reason}</span></span></div>`}
    ${a&&!a.error&&!a.none&&n`
      <${l} title=${`@${a.username} · ${a.plan}, ${a.interval==="year"?"yearly":"monthly"}`} sub=${`Paid ${C(a.paid)} on ${k(a.paidAt)} · invoice ${a.invoice}`} />
      <${l} title="Within the 14 days?" detail=${a.coolingOff?"Yes":"No"} sub=${`Subscribed ${k(a.started)}`} />
      <${l} title="Time used" detail=${I(a.timeShare)} sub=${`${a.daysUsed} of ${a.periodDays} days`} />
      <${l} title="Renu used" detail=${I(a.renuShare)} sub=${`${a.used} of ${a.allowance} messages since paying`} />
      <div class="row refund-total ${a.coolingOff?"":"muted"}"><span class="row-main"><span class="row-title">${a.coolingOff?"Refund":"No refund owed"}</span>
        <span class="row-sub">${a.coolingOff?`Keeps ${C(a.keep)} for the larger share (${I(Math.max(a.timeShare,a.renuShare))})`:"Outside the 14 days: cancelling stops renewals only"}</span></span>
        <b>${a.coolingOff?C(a.refund):"–"}</b></div>
      ${a.coolingOff&&a.status!=="canceled"&&n`<div class="row"><button class="btn btn-danger block" disabled=${o} onClick=${()=>u(a)}>${a.refund?`Refund ${C(a.refund)} and End Their Plan`:"End Their Plan Now"}</button></div>`}`}
  <//>`}var w=e=>e>=1?`$${e.toFixed(2)}`:e>=.01?`${(e*100).toFixed(1)}¢`:e>0?`${(e*100).toFixed(2)}¢`:"$0",Z=e=>e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${Math.round(e/1e3)}k`:String(e),ue={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function he({r:e}){if(!e.tracked)return n`<${d} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let s=Math.max(...e.days.map(o=>o.cost),1e-6),a=e.votes,t=a.up+a.down;return n`<${d} header="Renu (7 days)" footer=${`Estimated at Claude’s list prices for the model that wrote each reply. “From cache” is chat Renu had already read, at a small fraction of the price. ${e.total.reused?`${e.total.reused} retr${e.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    ${e.today&&n`<div class=${`card pad ru-today ${e.today.spent>=e.today.cap*.8?"warn":""}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${w(e.today.spent)} of $${e.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100,e.today.spent/e.today.cap*100)}%`}></i></div>
      <span class="tile-u">${e.today.spent>=e.today.cap?"Limit reached: Renu is resting until midnight UTC.":`Renu rests for everyone at $${e.today.cap} (RENU_DAILY_USD). Each person can send ${e.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${w(e.total.cost)}</b><span class="tile-u">${w(e.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${e.total.replies}</b><span class="tile-u">from ${e.people} ${e.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${e.cacheShare==null?"–":L(e.cacheShare)}</b><span class="tile-u">of ${Z(e.total.input+e.total.cached+e.total.written)} tokens in · ${Z(e.total.output)} out</span></div>
      <div class="tile ${t&&a.down/t>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${t?L(a.up/t):"–"}</b><span class="tile-u">${t?`${a.up} up · ${a.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${e.days.map(o=>n`<div class="ru-bar" key=${o.day} title=${`${o.replies} replies, ${w(o.cost)}`}>
        <span class="ru-n">${o.replies||""}</span><span class="ru-col" style=${`height:${o.cost/s*100}%`}></span><span class="ru-d">${q(o.day)}</span></div>`)}</div>
      ${a.down>0&&n`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(a.reasons).filter(([,o])=>o).map(([o,c])=>n`<span key=${o}>${ue[o]} <b>${c}</b></span>`)}
          ${a.down-Object.values(a.reasons).reduce((o,c)=>o+c,0)>0&&n`<span>No reason <b>${a.down-Object.values(a.reasons).reduce((o,c)=>o+c,0)}</b></span>`}</div>`}
    </div>
  <//>`}var L=e=>e==null?"–":`${Math.round(e*100)}%`,q=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function me({h:e}){let s=!e.issues.length,a=Math.max(1,...e.push.days.map(t=>t.ok+t.failed+t.gone));return n`<section class="group first">
    <div class="ah-status ${s?"ok":"warn"}">
      <span class="ah-ic">${E(s?"ui:check":"ui:alert")}</span>
      <span class="row-main"><b>${s?"All good":"Needs a look"}</b>
        <span>${s?"No startup problems today and notifications are getting through.":e.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Active</span><b>${e.active.day}</b><span class="tile-u">today · ${e.active.week} this week · ${e.active.month} this month</span></div>
      <div class="tile ${e.push.rate!=null&&e.push.rate<.9?"warn":""}"><span class="tile-k">Delivered</span><b>${L(e.push.rate)}</b><span class="tile-u">${e.push.tracked?`${e.push.ok} of ${e.push.ok+e.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${e.startup.day?"warn":""}"><span class="tile-k">Startup problems</span><b>${e.startup.day}</b><span class="tile-u">today · ${e.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">Phones</span><b>${e.devices.total}</b><span class="tile-u">with notifications, ${e.devices.people} people</span></div>
    </div>
    ${e.push.tracked&&n`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${e.push.days.map(t=>{let o=t.ok+t.failed+t.gone;return n`<div class="ah-bar" key=${t.day} title=${`${t.ok} delivered, ${t.failed} failed, ${t.gone} expired`}>
          <span class="ah-n">${o||""}</span>
          <span class="ah-col" style=${`height:${o/a*100}%`}>
            ${t.gone>0&&n`<i class="g" style=${`flex:${t.gone}`}></i>`}${t.failed>0&&n`<i class="f" style=${`flex:${t.failed}`}></i>`}${t.ok>0&&n`<i class="o" style=${`flex:${t.ok}`}></i>`}
          </span>
          <span class="ah-d">${q(t.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${e.startup.list.length>0&&n`<${d} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${e.startup.list.map((t,o)=>n`<div class="row" key=${o}>
        <span class="row-ic" style="background:#FF9F0A">${E("zap")}</span>
        <span class="row-main"><span class="row-title">${t.message}</span><span class="row-sub">${t.device} · ${k(t.at)}</span></span>
      </div>`)}
    <//>`}
    ${e.storage?.largest?.length>0&&n`<${d} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(e.storage.cap/1e3)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${e.storage.largest.map(t=>n`<div class="row" key=${t.username}>
        <span class="row-main"><span class="row-title">@${t.username}</span><span class="row-sub">${Math.round(t.chars/1e3)} KB</span></span>
        <span class=${`row-detail ${t.pct>=70?"ah-warn":""}`}>${t.pct}%</span>
      </div>`)}
    <//>`}
  </section>`}var ye=e=>e>=1048576?`${(e/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`;function fe({list:e}){let[s,a]=p(e),[t,o]=p(""),c=async()=>{o("new");try{let r=await H();a([r.backup,...s]),R(15),m("Backup made")}catch(r){m(r.message)}o("")},$=async r=>{o(r.id);try{let h=await Y(r.id),y=Uint8Array.from(atob(h.data),U=>U.charCodeAt(0)),A=URL.createObjectURL(new Blob([y],{type:"application/gzip"})),b=document.createElement("a");b.href=A,b.download=`renuvia-backup-${r.id}.json.gz`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(A),5e3),m("Backup saved")}catch(h){m(h.message)}o("")},u=s[0],i=!u||Date.now()-u.at>8*864e5;return n`<${d} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${s.length?s.map(r=>n`<div class="row" key=${r.id}>
      <span class="row-ic" style="background:#30D158">${E("ui:download")}</span>
      <span class="row-main"><span class="row-title">${k(r.at)}</span><span class="row-sub">${ye(r.bytes)} · ${r.rows} rows · ${N(r.at)}</span></span>
      <button class="link sm" disabled=${!!t} onClick=${()=>$(r)}>${t===r.id?"Saving…":"Save"}</button>
    </div>`):n`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${i?"#FF9F0A":"#8E8E93"}`}>${E(i?"ui:alert":"ui:plus")}</span>
      <span class="row-main"><span class="row-title">${i&&s.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!t} onClick=${c}>${t==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function be({onDone:e}){let[s,a]=p(""),[t,o]=p(""),[c,$]=p(!1),[u,i]=p(""),r=async()=>{$(!0),i("");try{let y=await W();a(y.emailHint),R(10)}catch(y){i(y.message)}$(!1)},h=async(y=t)=>{if(!(y.length!==6||c)){$(!0),i("");try{await z(y),R(20),m("Admin unlocked for 30 minutes"),e()}catch(A){i(A.message),o("")}$(!1)}};return n`<div class="admin-lock">
    <div class="wiz-emoji">${E("ui:key")}</div>
    <h2 class="auth-title center">${s?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${s?n`We sent a 6-digit code to <b class="wiz-em">${s}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${s?n`<${J} email=${s} /><${K} value=${t} onChange=${y=>{i(""),o(y)}} onComplete=${h} />
      <button class="link center-link" disabled=${c} onClick=${r}>Send a new code</button>`:n`<button class="btn btn-primary block" disabled=${c} onClick=${r}>${c?"Sending…":"Email Me a Code"}</button>`}
    ${u&&n`<p class="auth-err center">${u}</p>`}
  </div>`}function ve(e){M(s=>n`<${ge} u=${e} close=${s} />`)}function ge({u:e,close:s}){let[a,t]=p(""),[o,c]=p(!1),$=async()=>{c(!0);try{let i=await _(e.id);t(i.password),R(15)}catch(i){m(i.data?.adminCode?"Admin locked again. Close Admin and unlock it.":i.message)}c(!1)},u=async()=>{try{await navigator.clipboard.writeText(a),m("Copied")}catch{m(a)}};return n`
    <${F} title=${e.name} right=${n`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <${d}>
        <${l} title="Username" detail=${`@${e.username}`} />
        <${l} title="Email" detail=${e.email} />
        <${l} title="Joined" detail=${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${l} title="Last seen" detail=${N(e.lastSeen)} />
        <${l} title="Logged in on" detail=${`${e.sessions} device${e.sessions===1?"":"s"}`} />
      <//>
      ${a?n`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${e.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${a}</div>
          <button class="btn btn-tinted block" onClick=${u}>Copy</button>
        </div>`:n`<button class="btn btn-danger block" disabled=${o} onClick=${$}>${o?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}export{he as RenuUsage,Ee as openAdmin};
