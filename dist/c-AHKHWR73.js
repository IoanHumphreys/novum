/*r1*/
import{a as V}from"./c-V7B4MRMP.js";import{d as K,f as J}from"./c-SGCQ3UHU.js";import{m as F}from"./c-65DLM475.js";import{L as G,M as j,N as W,O as z,P as H,Q as Y,f as k,s as U}from"./c-T3QVEWKF.js";import{d as B}from"./c-HUXIUMHP.js";import{Aa as C,Ca as y,Ga as P,Ja as D,Na as p,Oa as l,Ta as h,Ua as T,b as d,c as E,f as t}from"./c-FJ3BFPOT.js";var M=e=>{if(!e)return"never";let s=Math.floor((Date.now()-e)/6e4);if(s<2)return"just now";if(s<60)return`${s} min ago`;let a=Math.floor(s/60);if(a<24)return`${a} hr${a===1?"":"s"} ago`;let n=Math.floor(a/24);return`${n} day${n===1?"":"s"} ago`},w=e=>new Date(e).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),x={delivered:"Delivered",requests:"Sent",opened:"Opened",clicks:"Clicked",softBounces:"Soft bounce",hardBounces:"Bounced",blocked:"Blocked",spam:"Marked spam",error:"Error",deferred:"Delayed",invalid:"Invalid address"},ee="Admin opens on a laptop or computer. Go to renuvia.app/admin there.";function Me(){if(!V()){h(ee);return}P(e=>t`<${se} close=${e} />`,{tall:!0})}function b(e,s){C(),P(a=>t`<${D} title=${e} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body admin-page">${s(a)}</div>`,{tall:!0})}var N=e=>e==null?"–":`£${(e/100).toFixed(e>=1e5?0:2)}`,v="#8E8E93";function se({close:e}){let[s,a]=d(null),[n,o]=d(null),[c,u]=d(""),[m,i]=d(!1),r=async()=>{u("");try{let[g,_]=await Promise.all([G(),k("GET","/admin/money").catch(()=>null)]);a(g),o(_),i(!1)}catch(g){g.data?.adminCode?i(!0):u(g.message)}};E(()=>{r()},[]);let $=s?.health,f=$&&!$.issues.length,A=s?.backups?.[0];return t`
    <${D} title="Admin" left=${t`<button class="link" onClick=${r}>Refresh</button>`} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body admin">
      ${m&&t`<${Se} onDone=${r} />`}
      ${c&&t`<p class="auth-err center">${c}</p>`}
      ${!s&&!c&&!m&&t`<${T} rows=${4} avatar />`}
      ${s&&t`
        <button class=${`card admin-status tap ${f?"ok":"warn"}`} onClick=${()=>b("Health",()=>t`<${ge} h=${$} />`)}>
          <span class="admin-dot"></span>
          <span class="row-main"><span class="row-title">${f?"All good":"Needs a look"}</span>
            <span class="row-sub">${f?"The app is starting for people and notifications are getting through.":$.issues.join(" · ")}</span></span>
          <span class="row-chev">${y.chevron()}</span>
        </button>

        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">Active today</span><b>${$.active.day}</b><span class="tile-u">${$.active.week} this week</span></div>
          <div class="tile"><span class="tile-k">Accounts</span><b>${s.users.length}</b><span class="tile-u">of ${s.maxUsers} spaces</span></div>
          <div class="tile"><span class="tile-k">Paying</span><b>${n?n.paying:"–"}</b><span class="tile-u">${n?`${N(n.mrr)} a month`:"not set up"}</span></div>
          <div class=${`tile ${s.errorsToday?"warn":""}`}><span class="tile-k">Errors</span><b>${s.errorsToday??0}</b><span class="tile-u">last 24 hours</span></div>
        </div>

        <${p} header="Business">
          <${l} icon=${y.pound()} tint=${v} title="Money" detail=${n?`${N(n.mrr)}/mo`:""} chevron onClick=${()=>b("Money",()=>t`<${te} m=${n} />`)} />
          ${s.renu&&t`<${l} icon=${y.sparkle()} tint=${v} title="Renu" detail=${s.renu.today?`${S(s.renu.today.spent)} today`:""} chevron onClick=${()=>b("Renu",()=>t`<${ve} r=${s.renu} />`)} />`}
        <//>

        <${p} header="People">
          <${l} icon=${y.users()} tint=${v} title="Accounts" detail=${s.users.length} chevron onClick=${()=>b("Accounts",()=>t`<${ue} users=${s.users} />`)} />
          <${l} icon=${y.alert()} tint=${v} title="Reports" detail=${s.reports?.length||"None"} chevron onClick=${()=>b("Reports",()=>t`<${me} list=${s.reports||[]} />`)} />
        <//>

        <${p} header="App">
          <${l} icon=${y.pulse()} tint=${v} title="Errors" detail=${s.errorsToday?`${s.errorsToday} today`:"None today"} chevron onClick=${()=>b("Errors",()=>t`<${he} versions=${s.versions||[]} errors=${s.errors||[]} />`)} />
          <${l} icon=${y.mail()} tint=${v} title="Emails" sub=${`Codes ${s.emailCodes?"on":"off"} · bot check ${s.turnstile?"on":"off"}`} chevron onClick=${()=>b("Emails",()=>t`<${ye} mail=${s.mail} />`)} />
          <${l} icon=${y.mail()} tint=${v} title="Email previews" sub="Every email Renuvia sends, sent to you" chevron onClick=${()=>b("Email previews",()=>t`<${le} />`)} />
          <${l} icon=${y.shield()} tint=${v} title="Admin activity" sub="Every admin action: who, what, when" chevron onClick=${()=>b("Admin activity",()=>t`<${de} />`)} />
          <${l} icon=${y.cloud()} tint=${v} title="Backups" detail=${A?M(A.at):"None yet"} chevron onClick=${()=>b("Backups",()=>t`<${we} list=${s.backups||[]} />`)} />
        <//>

        <${p} header="Tools">
          <${l} icon=${y.checks()} tint=${v} title="Launch check" sub="Everything paid plans need, checked live" chevron onClick=${()=>b("Launch check",()=>t`<${pe} />`)} />
          <${l} icon=${y.mail()} tint=${v} title="Announce paid plans" sub="One email to everyone, once" chevron onClick=${()=>b("Announce paid plans",g=>t`<${$e} close=${g} />`)} />
          <${l} icon=${y.undo()} tint=${v} title="Refund calculator" chevron onClick=${()=>b("Refund calculator",()=>t`<${fe} />`)} />
          ${s.tester&&t`<${l} icon=${y.refresh()} tint=${v} title="Start my billing test again" sub="Cancels your test plan and starts a fresh trial" chevron onClick=${ae} />`}
        <//>`}
    </div>`}function ae(){F({title:"Start again?",text:"Your test plan is cancelled straight away in Stripe’s sandbox, your top-ups and offers are cleared, and a fresh 7-day trial with 25 Renu messages starts now. Only works for billing testers.",confirm:"Start Again",onConfirm:async()=>{try{await k("POST","/admin/reset-test",{});try{Object.keys(localStorage).filter(e=>e==="renuOffer"||e.startsWith("renuvia.renuWarn")||e==="renuvia.yearlyOffer").forEach(e=>localStorage.removeItem(e))}catch{}await U().catch(()=>null),(await import("./c-DNREI3AB.js")).loadBilling(),h("Fresh trial started")}catch(e){h(e.message)}}})}var L={base_month:"Renuvia monthly",base_year:"Renuvia yearly",plus_month:"Plus monthly",plus_year:"Plus yearly"};function te({m:e}){if(!e)return t`<p class="muted center">Couldn’t load the money figures. Refresh Admin and try again.</p>`;let s=e.trials;return t`
    <div class="card admin-hero">
      <span class="tile-k">Coming in each month</span>
      <b>${N(e.mrr)}</b>
      <span class="tile-u">${e.paying} paying ${e.paying===1?"member":"members"} · yearly plans counted as a twelfth · VAT included</span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Trials to plans</span><b>${s?.rate==null?"–":O(s.rate)}</b><span class="tile-u">${s?`${s.converted} of ${s.ended} ended trials · ${s.running} running`:"from BILLING_START"}</span></div>
      <div class=${`tile ${e.churn>.1?"warn":""}`}><span class="tile-k">Left (30 days)</span><b>${e.left30}</b><span class="tile-u">${e.ending} more ending at renewal</span></div>
      <div class="tile"><span class="tile-k">Renu per member</span><b>${e.renu.perPayer==null?"–":S(e.renu.perPayer)}</b><span class="tile-u">30 days · ${e.renu.perMessage==null?"–":S(e.renu.perMessage)} a message</span></div>
      <div class="tile"><span class="tile-k">Top-ups (30 days)</span><b>${e.topups.n}</b><span class="tile-u">${N(e.topups.pence)}</span></div>
    </div>
    <${p} header="Plans" footer=${e.billingOn?"":`Paid plans are only on for billing testers (${e.testers.map(a=>`@${a}`).join(", ")||"none"}) until BILLING_ON is set.`}>
      ${Object.keys(L).map(a=>t`<${l} key=${a} title=${L[a]} detail=${e.plans[a]||0} />`)}
      ${e.pastDue>0&&t`<${l} title="Card problems" sub="Stripe is retrying their payment" detail=${e.pastDue} />`}
    <//>
    <${ne} by=${e.byPlan||{}} />
    <${ie} r=${e.refunds} />
    <${re} r=${e.reasons} />`}function ne({by:e}){let s=Object.keys(L).filter(a=>e[a]);return t`<${p} header="Renu cost per member (30 days)" footer="What Renu actually cost for each plan’s members, against the hidden limit per member. If the average creeps towards the limit, the pricing needs a look.">
    ${s.length?s.map(a=>{let n=e[a];return t`<${l} key=${a} title=${L[a]}
      sub=${`${n.members} ${n.members===1?"member":"members"} · about ${Math.round(n.avgMessages)} of ${n.allowance} messages each · highest ${S(n.max)}`}
      detail=${`${S(n.avg)} of $${n.cap}`} />`}):t`<${l} sub="No paying members yet." />`}
  <//>`}var oe={self:"In the app",admin:"From Admin",stripe:"In Stripe"};function ie({r:e}){let s=e?.list||[];return t`<${p} header="Refunds (90 days)" footer=${s.length?`${e.n30} in the last 30 days, ${N(e.pence30)} in all.`:""}>
    ${s.length?s.map((a,n)=>t`<${l} key=${n} title=${`@${a.username||"(deleted)"}`}
      sub=${`${oe[a.source]||a.source} · ${a.kind==="topup"?"Top-up":L[a.plan]||"Plan"} · ${w(a.at)}`} detail=${N(a.amount)} />`):t`<${l} sub="No refunds." />`}
  <//>`}var Q={too_expensive:"Too expensive",unused:"Didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"Missing something",switched_service:"Using something else",other:"Something else",payment_failed:"Card kept failing",none:"Didn’t say"};function re({r:e}){let s=e?.counts||[],a=s.reduce((n,o)=>n+o.n,0);return t`<${p} header="Why people cancel (90 days)" footer="From Stripe’s cancel page and the app’s Cancel and Get a Refund. Each plan counts once.">
    ${s.length?s.map(n=>t`<${l} key=${n.reason} title=${Q[n.reason]||n.reason} detail=${`${n.n} · ${O(n.n/a)}`} />`):t`<${l} sub="Nobody has cancelled." />`}
    ${(e?.comments||[]).map((n,o)=>t`<${l} key=${`c${o}`} title=${`“${n.comment}”`} sub=${`@${n.username||"(deleted)"} · ${Q[n.reason]||n.reason} · ${w(n.at)}`} />`)}
  <//>`}function le(){let[e,s]=d(null),[a,n]=d(""),[o,c]=d("");E(()=>{k("GET","/admin/emails").then(s,i=>n(i.message))},[]);let u=async i=>{if(!o){C(),c(i.purpose);try{let r=await k("POST","/admin/emails/send",{purpose:i.purpose});h(`“${i.name}” sent to ${r.to}`)}catch(r){h(r.message)}c("")}};if(a)return t`<p class="auth-err center">${a}</p>`;if(!e)return t`<${T} rows=${6} />`;let m=[...new Set(e.emails.map(i=>i.group))];return t`${m.map((i,r)=>t`<${p} key=${i} header=${i} footer=${r===m.length-1?`Samples go to ${e.to}, marked [Preview], with made-up details (codes are always 123456). Check them in your phone’s mail app, in dark mode too.`:""}>
    ${e.emails.filter($=>$.group===i).map($=>t`<div class="row" key=${$.purpose}>
      <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${$.when}</span></span>
      <button class="btn btn-tinted sm" disabled=${!!o} onClick=${()=>u($)}>${o===$.purpose?"Sending…":"Send Me"}</button>
    </div>`)}
  <//>`)}`}var ce={email_preview:"Sent an email preview",unlock:"Opened Admin",refund:"Refunded",reset_password:"Reset password",announce_plans:"Sent the paid plans email",announce_move:"Sent the move email",reset_test:"Restarted billing test",backup_made:"Made a backup",backup_downloaded:"Downloaded a backup"};function de(){let[e,s]=d(null),[a,n]=d("");return E(()=>{k("GET","/admin/log").then(o=>s(o.log),o=>n(o.message))},[]),a?t`<p class="auth-err center">${a}</p>`:e?t`<${p} footer="Every admin action is recorded here and kept for a year. Anything you don’t recognise: change your password and look at Logged-in devices.">
    ${e.length?e.map((o,c)=>t`<${l} key=${c} title=${`${ce[o.action]||o.action}${o.target?` @${o.target}`:""}${o.action==="refund"&&o.detail?` · ${o.detail}`:""}`}
      sub=${`@${o.admin||"?"} · ${w(o.at)}${o.action==="unlock"&&o.detail?` · ${o.detail.replace(/^Mozilla\/5\.0 \(([^)]+)\).*/,"$1").slice(0,60)}`:""}`} />`):t`<${l} sub="Nothing yet." />`}
  <//>`:t`<${T} rows=${5} />`}var Z={ok:["#34C759","check"],warn:["#FF9F0A","alert"],bad:["#FF453A","alert"]};function pe(){let[e,s]=d(null),[a,n]=d(""),o=async()=>{n(""),s(null);try{let i=await k("GET","/admin/launch-check"),{SELLER:r}=await import("./c-ATG5IKNV.js"),$=!!(r.name&&r.address);s({...i,checks:[...i.checks,{group:"Terms of Sale",title:"Seller details",state:$?"ok":"bad",detail:$?`${r.name}, ${r.address}.`:"Fill in SELLER in js/terms.js (trading name and a postal address), and have the terms checked."}]})}catch(i){n(i.message)}};if(E(()=>{o()},[]),a)return t`<p class="auth-err center">${a}</p>`;if(!e)return t`<${T} rows=${6} />`;let c=e.checks.filter(i=>i.state==="bad").length,u=e.checks.filter(i=>i.state==="warn").length,m=[...new Set(e.checks.map(i=>i.group))];return t`
    <div class=${`card admin-status ${c?"warn":"ok"}`}><span class="admin-dot"></span>
      <span class="row-main"><span class="row-title">${c?`${c} to fix`:u?"Ready to test":"Ready to launch"}</span>
        <span class="row-sub">${c?"Red ones would break paying or the terms.":u?`${u} to change on launch day (amber): fine while testing.`:"Everything checks out."}</span></span></div>
    ${m.map(i=>t`<${p} key=${i} header=${i}>
      ${e.checks.filter(r=>r.group===i).map(r=>t`<${l} key=${r.title} icon=${y[Z[r.state][1]]()} tint=${Z[r.state][0]} title=${r.title} sub=${r.detail} />`)}
    <//>`)}
    <div class="center"><button class="link" onClick=${o}>Check Again</button></div>
    <p class="tiny muted center">Read-only: it changes nothing. Steps for each line are in LAUNCH.md (renuvia-server).</p>`}function $e({close:e}){let[s,a]=d(null),[n,o]=d(""),[c,u]=d(!1);if(E(()=>{k("GET","/admin/announce-plans").then(a,i=>o(i.message))},[]),n)return t`<p class="auth-err center">${n}</p>`;if(!s)return t`<${T} rows=${4} />`;let m=()=>F({title:"Send to everyone?",text:`This emails all ${s.people} people with an email address, once. It can’t be sent again or taken back.`,confirm:`Send to ${s.people}`,onConfirm:async()=>{u(!0);try{let i=await k("POST","/admin/announce-plans",{send:!0});h(`Sent to ${i.emailed} of ${i.people}`),e()}catch(i){h(i.message),u(!1)}}});return t`
    <${p} header="Who and when">
      <${l} title="Goes to" detail=${`${s.people} ${s.people===1?"person":"people"}`} />
      <${l} title="Paid plans start" detail=${s.startsOn||"Not set"} sub=${s.startsOn?"":"Set BILLING_START in wrangler.toml and deploy first: the email says the date."} />
      ${s.sentAt&&t`<${l} title="Already sent" detail=${w(s.sentAt)} />`}
    <//>
    <${p} header="The email">
      <div class="row"><span class="row-main"><span class="row-title">${s.email.subject}</span><span class="row-sub admin-email-text">${s.email.text}</span></span></div>
    <//>
    <button class="btn btn-tinted block" disabled=${c||!s.startsOn||!!s.sentAt} onClick=${m}>${s.sentAt?"Already Sent":c?"Sending…":`Send to ${s.people} People`}</button>
    <p class="tiny muted center">Send it a week or two before paid plans start. Email only, no notification.</p>`}function ue({users:e}){return t`<${p} footer="Tap someone to reset their password if they’re locked out.">
    ${e.map(s=>t`<${l} key=${s.id} icon=${(s.name||"?")[0]} iconBg="#3B9BFF" title=${`${s.name} · @${s.username}`}
      sub=${`Seen ${M(s.lastSeen)} · ${s.devices} notif. device${s.devices===1?"":"s"} · ${s.buddies} buddies`} chevron onClick=${()=>Ae(s)} />`)}
  <//>`}function me({list:e}){return e.length?t`<${p} footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
    ${e.map((s,a)=>t`<${l} key=${a} title=${`@${s.reported} · ${s.reason}`} sub=${`From @${s.reporter} · ${w(s.at)}${s.note?` · “${s.note}”`:""}`} />`)}
  <//>`:t`<p class="muted center">No reports. Good.</p>`}function he({versions:e,errors:s}){return t`
    ${e.length>0&&t`<${p} header="By app version (7 days)" footer="Newest release first. Lots of errors from several people on a new version means that update broke something.">
      ${e.map((a,n)=>{let o=n===0&&(a.people>=3||a.startup>=2);return t`<${l} key=${a.version} title=${`${a.version.replace(/^renuvia-/,"")} · ${a.n} error${a.n===1?"":"s"}`}
          sub=${`${a.people||"No"} ${a.people===1?"person":"people"}${a.startup?` · ${a.startup} startup`:""}${a.top?` · ${a.top}`:""} · last ${M(a.last)}`}
          detail=${o?"Check":""} />`})}
    <//>`}
    <${p} header="Latest (14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
      ${s.length?s.map((a,n)=>t`<${l} key=${n} title=${a.message} sub=${`${a.side==="server"?"Server":"App"} · ${a.place||"?"} · ${w(a.at)}`} />`):t`<${l} sub="No errors. Good." />`}
    <//>`}function ye({mail:e}){return t`<${p} header="Last 7 days" footer="Codes are hidden. If someone says a code never came, look for their address here.">
    ${e.length?e.map((s,a)=>t`<${l} key=${a} title=${`${x[s.event]||s.event} · ${s.to}`} sub=${`${w(s.at)} · ${s.subject}`} />`):t`<${l} sub="No emails in the last week." />`}
  <//>`}var R=e=>`£${(e/100).toFixed(2)}`,I=e=>`${Math.round(e*100)}%`;function fe(){let[e,s]=d(""),[a,n]=d(null),[o,c]=d(!1),u=async i=>{if(i?.preventDefault(),!(!e.trim()||o)){c(!0),n(null);try{n(await k("GET",`/admin/refund-quote?u=${encodeURIComponent(e.trim())}`))}catch(r){n({error:r.message})}c(!1)}},m=i=>F({title:"Refund and end plan?",text:`@${i.username} gets ${R(i.refund)} back on the card they paid with, and their plan ends now. This can’t be undone.`,confirm:i.refund?`Refund ${R(i.refund)}`:"End Plan",onConfirm:async()=>{c(!0);try{let r=await k("POST","/admin/refund",{u:i.username,amount:i.refund,confirm:!0});h(`Refunded ${R(r.refunded)} to @${r.username}`),n(null),s("")}catch(r){h(r.message),r.data?.quote&&n({...r.data.quote,username:i.username})}c(!1)}});return t`<${p} header="Refund calculator" footer="For someone who cancels within 14 days of first subscribing. Refund sends the amount back to their card through Stripe and ends their plan. Renewals have no 14-day right. Members can also do this themselves once, in Subscription.">
    <form class="row refund-form" onSubmit=${u}>
      <input class="refund-in" placeholder="Username or email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${e} onInput=${i=>s(i.target.value)} aria-label="Username or email" />
      <button class="btn btn-tinted sm" type="submit" disabled=${o||!e.trim()}>${o?"Working…":"Work It Out"}</button>
    </form>
    ${a?.error&&t`<div class="row"><span class="row-main"><span class="row-sub err">${a.error}</span></span></div>`}
    ${a?.none&&t`<div class="row"><span class="row-main"><span class="row-sub">${a.reason}</span></span></div>`}
    ${a&&!a.error&&!a.none&&t`
      <${l} title=${`@${a.username} · ${a.plan}, ${a.interval==="year"?"yearly":"monthly"}`} sub=${`Paid ${R(a.paid)} on ${w(a.paidAt)} · invoice ${a.invoice}`} />
      <${l} title="Within the 14 days?" detail=${a.coolingOff?"Yes":"No"} sub=${`Subscribed ${w(a.started)}`} />
      <${l} title="Time used" detail=${I(a.timeShare)} sub=${`${a.daysUsed} of ${a.periodDays} days`} />
      <${l} title="Renu used" detail=${I(a.renuShare)} sub=${`${a.used} of ${a.allowance} messages since paying`} />
      <div class="row refund-total ${a.coolingOff?"":"muted"}"><span class="row-main"><span class="row-title">${a.coolingOff?"Refund":"No refund owed"}</span>
        <span class="row-sub">${a.coolingOff?`Keeps ${R(a.keep)} for the larger share (${I(Math.max(a.timeShare,a.renuShare))})`:"Outside the 14 days: cancelling stops renewals only"}</span></span>
        <b>${a.coolingOff?R(a.refund):"–"}</b></div>
      ${a.coolingOff&&a.status!=="canceled"&&t`<div class="row"><button class="btn btn-danger block" disabled=${o} onClick=${()=>m(a)}>${a.refund?`Refund ${R(a.refund)} and End Their Plan`:"End Their Plan Now"}</button></div>`}`}
  <//>`}var S=e=>e>=1?`$${e.toFixed(2)}`:e>=.01?`${(e*100).toFixed(1)}¢`:e>0?`${(e*100).toFixed(2)}¢`:"$0",q=e=>e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${Math.round(e/1e3)}k`:String(e),be={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function ve({r:e}){if(!e.tracked)return t`<${p} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let s=Math.max(...e.days.map(o=>o.cost),1e-6),a=e.votes,n=a.up+a.down;return t`<${p} header="Renu (7 days)" footer=${`Estimated at Claude’s list prices for the model that wrote each reply. “From cache” is chat Renu had already read, at a small fraction of the price. ${e.total.reused?`${e.total.reused} retr${e.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    ${e.today&&t`<div class=${`card pad ru-today ${e.today.spent>=e.today.cap*.8?"warn":""}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${S(e.today.spent)} of $${e.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100,e.today.spent/e.today.cap*100)}%`}></i></div>
      <span class="tile-u">${e.today.spent>=e.today.cap?"Limit reached: Renu is resting until midnight UTC.":`Renu rests for everyone at $${e.today.cap} (RENU_DAILY_USD). Each person can send ${e.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${S(e.total.cost)}</b><span class="tile-u">${S(e.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${e.total.replies}</b><span class="tile-u">from ${e.people} ${e.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${e.cacheShare==null?"–":O(e.cacheShare)}</b><span class="tile-u">of ${q(e.total.input+e.total.cached+e.total.written)} tokens in · ${q(e.total.output)} out</span></div>
      <div class="tile ${n&&a.down/n>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${n?O(a.up/n):"–"}</b><span class="tile-u">${n?`${a.up} up · ${a.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${e.days.map(o=>t`<div class="ru-bar" key=${o.day} title=${`${o.replies} replies, ${S(o.cost)}`}>
        <span class="ru-n">${o.replies||""}</span><span class="ru-col" style=${`height:${o.cost/s*100}%`}></span><span class="ru-d">${X(o.day)}</span></div>`)}</div>
      ${a.down>0&&t`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(a.reasons).filter(([,o])=>o).map(([o,c])=>t`<span key=${o}>${be[o]} <b>${c}</b></span>`)}
          ${a.down-Object.values(a.reasons).reduce((o,c)=>o+c,0)>0&&t`<span>No reason <b>${a.down-Object.values(a.reasons).reduce((o,c)=>o+c,0)}</b></span>`}</div>`}
    </div>
  <//>`}var O=e=>e==null?"–":`${Math.round(e*100)}%`,X=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function ge({h:e}){let s=!e.issues.length,a=Math.max(1,...e.push.days.map(n=>n.ok+n.failed+n.gone));return t`<section class="group first">
    <div class="ah-status ${s?"ok":"warn"}">
      <span class="ah-ic">${B(s?"ui:check":"ui:alert")}</span>
      <span class="row-main"><b>${s?"All good":"Needs a look"}</b>
        <span>${s?"No startup problems today and notifications are getting through.":e.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Active</span><b>${e.active.day}</b><span class="tile-u">today · ${e.active.week} this week · ${e.active.month} this month</span></div>
      <div class="tile ${e.push.rate!=null&&e.push.rate<.9?"warn":""}"><span class="tile-k">Delivered</span><b>${O(e.push.rate)}</b><span class="tile-u">${e.push.tracked?`${e.push.ok} of ${e.push.ok+e.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${e.startup.day?"warn":""}"><span class="tile-k">Startup problems</span><b>${e.startup.day}</b><span class="tile-u">today · ${e.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">Phones</span><b>${e.devices.total}</b><span class="tile-u">with notifications, ${e.devices.people} people</span></div>
    </div>
    ${e.push.tracked&&t`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${e.push.days.map(n=>{let o=n.ok+n.failed+n.gone;return t`<div class="ah-bar" key=${n.day} title=${`${n.ok} delivered, ${n.failed} failed, ${n.gone} expired`}>
          <span class="ah-n">${o||""}</span>
          <span class="ah-col" style=${`height:${o/a*100}%`}>
            ${n.gone>0&&t`<i class="g" style=${`flex:${n.gone}`}></i>`}${n.failed>0&&t`<i class="f" style=${`flex:${n.failed}`}></i>`}${n.ok>0&&t`<i class="o" style=${`flex:${n.ok}`}></i>`}
          </span>
          <span class="ah-d">${X(n.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${e.startup.list.length>0&&t`<${p} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${e.startup.list.map((n,o)=>t`<div class="row" key=${o}>
        <span class="row-ic" style="background:#FF9F0A">${B("zap")}</span>
        <span class="row-main"><span class="row-title">${n.message}</span><span class="row-sub">${n.device} · ${w(n.at)}</span></span>
      </div>`)}
    <//>`}
    ${e.storage?.largest?.length>0&&t`<${p} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(e.storage.cap/1e3)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${e.storage.largest.map(n=>t`<div class="row" key=${n.username}>
        <span class="row-main"><span class="row-title">@${n.username}</span><span class="row-sub">${Math.round(n.chars/1e3)} KB</span></span>
        <span class=${`row-detail ${n.pct>=70?"ah-warn":""}`}>${n.pct}%</span>
      </div>`)}
    <//>`}
  </section>`}var ke=e=>e>=1048576?`${(e/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`;function we({list:e}){let[s,a]=d(e),[n,o]=d(""),c=async()=>{o("new");try{let r=await H();a([r.backup,...s]),C(15),h("Backup made")}catch(r){h(r.message)}o("")},u=async r=>{o(r.id);try{let $=await Y(r.id),f=Uint8Array.from(atob($.data),_=>_.charCodeAt(0)),A=URL.createObjectURL(new Blob([f],{type:"application/gzip"})),g=document.createElement("a");g.href=A,g.download=`renuvia-backup-${r.id}.json.gz`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(A),5e3),h("Backup saved")}catch($){h($.message)}o("")},m=s[0],i=!m||Date.now()-m.at>8*864e5;return t`<${p} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${s.length?s.map(r=>t`<div class="row" key=${r.id}>
      <span class="row-ic" style="background:#30D158">${B("ui:download")}</span>
      <span class="row-main"><span class="row-title">${w(r.at)}</span><span class="row-sub">${ke(r.bytes)} · ${r.rows} rows · ${M(r.at)}</span></span>
      <button class="link sm" disabled=${!!n} onClick=${()=>u(r)}>${n===r.id?"Saving…":"Save"}</button>
    </div>`):t`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${i?"#FF9F0A":"#8E8E93"}`}>${B(i?"ui:alert":"ui:plus")}</span>
      <span class="row-main"><span class="row-title">${i&&s.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!n} onClick=${c}>${n==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function Se({onDone:e}){let[s,a]=d(""),[n,o]=d(""),[c,u]=d(!1),[m,i]=d(""),r=async()=>{u(!0),i("");try{let f=await W();a(f.emailHint),C(10)}catch(f){i(f.message)}u(!1)},$=async(f=n)=>{if(!(f.length!==6||c)){u(!0),i("");try{await z(f),C(20),h("Admin unlocked for 30 minutes"),e()}catch(A){i(A.message),o("")}u(!1)}};return t`<div class="admin-lock">
    <div class="wiz-emoji">${B("ui:key")}</div>
    <h2 class="auth-title center">${s?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${s?t`We sent a 6-digit code to <b class="wiz-em">${s}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${s?t`<${J} email=${s} /><${K} value=${n} onChange=${f=>{i(""),o(f)}} onComplete=${$} />
      <button class="link center-link" disabled=${c} onClick=${r}>Send a new code</button>`:t`<button class="btn btn-primary block" disabled=${c} onClick=${r}>${c?"Sending…":"Email Me a Code"}</button>`}
    ${m&&t`<p class="auth-err center">${m}</p>`}
  </div>`}function Ae(e){P(s=>t`<${Ce} u=${e} close=${s} />`)}function Ce({u:e,close:s}){let[a,n]=d(""),[o,c]=d(!1),u=async()=>{c(!0);try{let i=await j(e.id);n(i.password),C(15)}catch(i){h(i.data?.adminCode?"Admin locked again. Close Admin and unlock it.":i.message)}c(!1)},m=async()=>{try{await navigator.clipboard.writeText(a),h("Copied")}catch{h(a)}};return t`
    <${D} title=${e.name} right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <${p}>
        <${l} title="Username" detail=${`@${e.username}`} />
        <${l} title="Email" detail=${e.email} />
        <${l} title="Joined" detail=${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${l} title="Last seen" detail=${M(e.lastSeen)} />
        <${l} title="Logged in on" detail=${`${e.sessions} device${e.sessions===1?"":"s"}`} />
      <//>
      ${a?t`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${e.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${a}</div>
          <button class="btn btn-tinted block" onClick=${m}>Copy</button>
        </div>`:t`<button class="btn btn-danger block" disabled=${o} onClick=${u}>${o?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}export{Me as a,ae as b,L as c,te as d,le as e,de as f,pe as g,$e as h,ue as i,me as j,he as k,ye as l,fe as m,S as n,ve as o,ge as p,we as q,Se as r};
