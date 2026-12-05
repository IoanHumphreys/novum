/*r1*/
import{a as Q,b as $e,c as W,d as me}from"./c-STYZ32QI.js";import{d as pe,f as ue}from"./c-YLGX7IUT.js";import{m as j}from"./c-HE4WK7UW.js";import{L as q,M as ae,N as ne,O as oe,P as ie,Q as re,c as se,f as R,s as te}from"./c-T3QVEWKF.js";import{d as U}from"./c-UCHYTFER.js";import{Ca as O,Ea as E,Ia as le,La as ce,Oa as de,Pa as b,Qa as u,Va as g,Wa as _,b as $,c as L,f as a}from"./c-VZTQZ4NN.js";import"./c-SANQD2RH.js";var Y=e=>{if(!e)return"never";let s=Math.floor((Date.now()-e)/6e4);if(s<2)return"just now";if(s<60)return`${s} min ago`;let t=Math.floor(s/60);if(t<24)return`${t} hr${t===1?"":"s"} ago`;let n=Math.floor(t/24);return`${n} day${n===1?"":"s"} ago`},T=e=>new Date(e).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),Ge={delivered:"Delivered",requests:"Sent",opened:"Opened",clicks:"Clicked",softBounces:"Soft bounce",hardBounces:"Bounced",blocked:"Blocked",spam:"Marked spam",error:"Error",deferred:"Delayed",invalid:"Invalid address"};var V=e=>e==null?"–":`£${(e/100).toFixed(e>=1e5?0:2)}`;function fe(){j({title:"Start again?",text:"Your test plan is cancelled straight away in Stripe’s sandbox, your top-ups and offers are cleared, and a fresh 7-day trial with 25 Renu messages starts now. Only works for billing testers.",confirm:"Start Again",onConfirm:async()=>{try{await R("POST","/admin/reset-test",{});try{Object.keys(localStorage).filter(e=>e==="renuOffer"||e.startsWith("renuvia.renuWarn")||e==="renuvia.yearlyOffer").forEach(e=>localStorage.removeItem(e))}catch{}await te().catch(()=>null),(await import("./c-M4XXW3F6.js")).loadBilling(),g("Fresh trial started")}catch(e){g(e.message)}}})}var P={base_month:"Renuvia monthly",base_year:"Renuvia yearly",plus_month:"Plus monthly",plus_year:"Plus yearly"};function ve({m:e}){if(!e)return a`<p class="muted center">Couldn’t load the money figures. Refresh Admin and try again.</p>`;let s=e.trials;return a`
    <div class="card admin-hero">
      <span class="tile-k">Coming in each month</span>
      <b>${V(e.mrr)}</b>
      <span class="tile-u">${e.paying} paying ${e.paying===1?"member":"members"} · yearly plans counted as a twelfth · VAT included</span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Trials to plans</span><b>${s?.rate==null?"–":G(s.rate)}</b><span class="tile-u">${s?`${s.converted} of ${s.ended} ended trials · ${s.running} running`:"from BILLING_START"}</span></div>
      <div class=${`tile ${e.churn>.1?"warn":""}`}><span class="tile-k">Left (30 days)</span><b>${e.left30}</b><span class="tile-u">${e.ending} more ending at renewal</span></div>
      <div class="tile"><span class="tile-k">Renu per member</span><b>${e.renu.perPayer==null?"–":C(e.renu.perPayer)}</b><span class="tile-u">30 days · ${e.renu.perMessage==null?"–":C(e.renu.perMessage)} a message</span></div>
      <div class="tile"><span class="tile-k">Top-ups (30 days)</span><b>${e.topups.n}</b><span class="tile-u">${V(e.topups.pence)}</span></div>
    </div>
    <${b} header="Plans" footer=${e.billingOn?"":`Paid plans are only on for billing testers (${e.testers.map(t=>`@${t}`).join(", ")||"none"}) until BILLING_ON is set.`}>
      ${Object.keys(P).map(t=>a`<${u} key=${t} title=${P[t]} detail=${e.plans[t]||0} />`)}
      ${e.pastDue>0&&a`<${u} title="Card problems" sub="Stripe is retrying their payment" detail=${e.pastDue} />`}
    <//>
    <${je} by=${e.byPlan||{}} />
    <${Ve} r=${e.refunds} />
    <${Ye} r=${e.reasons} />`}function je({by:e}){let s=Object.keys(P).filter(t=>e[t]);return a`<${b} header="Renu cost per member (30 days)" footer="What Renu actually cost for each plan’s members, against the hidden limit per member. If the average creeps towards the limit, the pricing needs a look.">
    ${s.length?s.map(t=>{let n=e[t];return a`<${u} key=${t} title=${P[t]}
      sub=${`${n.members} ${n.members===1?"member":"members"} · about ${Math.round(n.avgMessages)} of ${n.allowance} messages each · highest ${C(n.max)}`}
      detail=${`${C(n.avg)} of $${n.cap}`} />`}):a`<${u} sub="No paying members yet." />`}
  <//>`}var We={self:"In the app",admin:"From Admin",stripe:"In Stripe"};function Ve({r:e}){let s=e?.list||[];return a`<${b} header="Refunds (90 days)" footer=${s.length?`${e.n30} in the last 30 days, ${V(e.pence30)} in all.`:""}>
    ${s.length?s.map((t,n)=>a`<${u} key=${n} title=${`@${t.username||"(deleted)"}`}
      sub=${`${We[t.source]||t.source} · ${t.kind==="topup"?"Top-up":P[t.plan]||"Plan"} · ${T(t.at)}`} detail=${V(t.amount)} />`):a`<${u} sub="No refunds." />`}
  <//>`}var he={too_expensive:"Too expensive",unused:"Didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"Missing something",switched_service:"Using something else",other:"Something else",payment_failed:"Card kept failing",none:"Didn’t say"};function Ye({r:e}){let s=e?.counts||[],t=s.reduce((n,o)=>n+o.n,0);return a`<${b} header="Why people cancel (90 days)" footer="From Stripe’s cancel page and the app’s Cancel and Get a Refund. Each plan counts once.">
    ${s.length?s.map(n=>a`<${u} key=${n.reason} title=${he[n.reason]||n.reason} detail=${`${n.n} · ${G(n.n/t)}`} />`):a`<${u} sub="Nobody has cancelled." />`}
    ${(e?.comments||[]).map((n,o)=>a`<${u} key=${`c${o}`} title=${`“${n.comment}”`} sub=${`@${n.username||"(deleted)"} · ${he[n.reason]||n.reason} · ${T(n.at)}`} />`)}
  <//>`}function ge(){let[e,s]=$(null),[t,n]=$(""),[o,l]=$("");L(()=>{R("GET","/admin/emails").then(s,i=>n(i.message))},[]);let p=async i=>{if(!o){O(),l(i.purpose);try{let r=await R("POST","/admin/emails/send",{purpose:i.purpose});g(`“${i.name}” sent to ${r.to}`)}catch(r){g(r.message)}l("")}};if(t)return a`<p class="auth-err center">${t}</p>`;if(!e)return a`<${_} rows=${6} />`;let d=[...new Set(e.emails.map(i=>i.group))];return a`${d.map((i,r)=>a`<${b} key=${i} header=${i} footer=${r===d.length-1?`Samples go to ${e.to}, marked [Preview], with made-up details (codes are always 123456). Check them in your phone’s mail app, in dark mode too.`:""}>
    ${e.emails.filter(m=>m.group===i).map(m=>a`<div class="row" key=${m.purpose}>
      <span class="row-main"><span class="row-title">${m.name}</span><span class="row-sub">${m.when}</span></span>
      <button class="btn btn-tinted sm" disabled=${!!o} onClick=${()=>p(m)}>${o===m.purpose?"Sending…":"Send Me"}</button>
    </div>`)}
  <//>`)}`}var He={email_preview:"Sent an email preview",unlock:"Opened Admin",refund:"Refunded",reset_password:"Reset password",announce_plans:"Sent the paid plans email",announce_move:"Sent the move email",reset_test:"Restarted billing test",backup_made:"Made a backup",backup_downloaded:"Downloaded a backup"};function we(){let[e,s]=$(null),[t,n]=$("");return L(()=>{R("GET","/admin/log").then(o=>s(o.log),o=>n(o.message))},[]),t?a`<p class="auth-err center">${t}</p>`:e?a`<${b} footer="Every admin action is recorded here and kept for a year. Anything you don’t recognise: change your password and look at Logged-in devices.">
    ${e.length?e.map((o,l)=>a`<${u} key=${l} title=${`${He[o.action]||o.action}${o.target?` @${o.target}`:""}${o.action==="refund"&&o.detail?` · ${o.detail}`:""}`}
      sub=${`@${o.admin||"?"} · ${T(o.at)}${o.action==="unlock"&&o.detail?` · ${o.detail.replace(/^Mozilla\/5\.0 \(([^)]+)\).*/,"$1").slice(0,60)}`:""}`} />`):a`<${u} sub="Nothing yet." />`}
  <//>`:a`<${_} rows=${5} />`}var be={ok:["#34C759","check"],warn:["#FF9F0A","alert"],bad:["#FF453A","alert"]};function ke(){let[e,s]=$(null),[t,n]=$(""),o=async()=>{n(""),s(null);try{let i=await R("GET","/admin/launch-check"),{SELLER:r}=await import("./c-UACZEEYK.js"),m=!!(r.name&&r.address);s({...i,checks:[...i.checks,{group:"Terms of Sale",title:"Seller details",state:m?"ok":"bad",detail:m?`${r.name}, ${r.address}.`:"Fill in SELLER in js/terms.js (trading name and a postal address), and have the terms checked."}]})}catch(i){n(i.message)}};if(L(()=>{o()},[]),t)return a`<p class="auth-err center">${t}</p>`;if(!e)return a`<${_} rows=${6} />`;let l=e.checks.filter(i=>i.state==="bad").length,p=e.checks.filter(i=>i.state==="warn").length,d=[...new Set(e.checks.map(i=>i.group))];return a`
    <div class=${`card admin-status ${l?"warn":"ok"}`}><span class="admin-dot"></span>
      <span class="row-main"><span class="row-title">${l?`${l} to fix`:p?"Ready to test":"Ready to launch"}</span>
        <span class="row-sub">${l?"Red ones would break paying or the terms.":p?`${p} to change on launch day (amber): fine while testing.`:"Everything checks out."}</span></span></div>
    ${d.map(i=>a`<${b} key=${i} header=${i}>
      ${e.checks.filter(r=>r.group===i).map(r=>a`<${u} key=${r.title} icon=${E[be[r.state][1]]()} tint=${be[r.state][0]} title=${r.title} sub=${r.detail} />`)}
    <//>`)}
    <div class="center"><button class="link" onClick=${o}>Check Again</button></div>
    <p class="tiny muted center">Read-only: it changes nothing. Steps for each line are in LAUNCH.md (renuvia-server).</p>`}function Ae({close:e}){let[s,t]=$(null),[n,o]=$(""),[l,p]=$(!1);if(L(()=>{R("GET","/admin/announce-plans").then(t,i=>o(i.message))},[]),n)return a`<p class="auth-err center">${n}</p>`;if(!s)return a`<${_} rows=${4} />`;let d=()=>j({title:"Send to everyone?",text:`This emails all ${s.people} people with an email address, once. It can’t be sent again or taken back.`,confirm:`Send to ${s.people}`,onConfirm:async()=>{p(!0);try{let i=await R("POST","/admin/announce-plans",{send:!0});g(`Sent to ${i.emailed} of ${i.people}`),e()}catch(i){g(i.message),p(!1)}}});return a`
    <${b} header="Who and when">
      <${u} title="Goes to" detail=${`${s.people} ${s.people===1?"person":"people"}`} />
      <${u} title="Paid plans start" detail=${s.startsOn||"Not set"} sub=${s.startsOn?"":"Set BILLING_START in wrangler.toml and deploy first: the email says the date."} />
      ${s.sentAt&&a`<${u} title="Already sent" detail=${T(s.sentAt)} />`}
    <//>
    <${b} header="The email">
      <div class="row"><span class="row-main"><span class="row-title">${s.email.subject}</span><span class="row-sub admin-email-text">${s.email.text}</span></span></div>
    <//>
    <button class="btn btn-tinted block" disabled=${l||!s.startsOn||!!s.sentAt} onClick=${d}>${s.sentAt?"Already Sent":l?"Sending…":`Send to ${s.people} People`}</button>
    <p class="tiny muted center">Send it a week or two before paid plans start. Email only, no notification.</p>`}function Se({users:e}){return a`<${b} footer="Tap someone to reset their password if they’re locked out.">
    ${e.map(s=>a`<${u} key=${s.id} icon=${(s.name||"?")[0]} iconBg="#3B9BFF" title=${`${s.name} · @${s.username}`}
      sub=${`Seen ${Y(s.lastSeen)} · ${s.devices} notif. device${s.devices===1?"":"s"} · ${s.buddies} buddies`} chevron onClick=${()=>Je(s)} />`)}
  <//>`}function Re({list:e}){return e.length?a`<${b} footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
    ${e.map((s,t)=>a`<${u} key=${t} title=${`@${s.reported} · ${s.reason}`} sub=${`From @${s.reporter} · ${T(s.at)}${s.note?` · “${s.note}”`:""}`} />`)}
  <//>`:a`<p class="muted center">No reports. Good.</p>`}function Ee({versions:e,errors:s}){return a`
    ${e.length>0&&a`<${b} header="By app version (7 days)" footer="Newest release first. Lots of errors from several people on a new version means that update broke something.">
      ${e.map((t,n)=>{let o=n===0&&(t.people>=3||t.startup>=2);return a`<${u} key=${t.version} title=${`${t.version.replace(/^renuvia-/,"")} · ${t.n} error${t.n===1?"":"s"}`}
          sub=${`${t.people||"No"} ${t.people===1?"person":"people"}${t.startup?` · ${t.startup} startup`:""}${t.top?` · ${t.top}`:""} · last ${Y(t.last)}`}
          detail=${o?"Check":""} />`})}
    <//>`}
    <${b} header="Latest (14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
      ${s.length?s.map((t,n)=>a`<${u} key=${n} title=${t.message} sub=${`${t.side==="server"?"Server":"App"} · ${t.place||"?"} · ${T(t.at)}`} />`):a`<${u} sub="No errors. Good." />`}
    <//>`}function Ce({mail:e}){return a`<${b} header="Last 7 days" footer="Codes are hidden. If someone says a code never came, look for their address here.">
    ${e.length?e.map((s,t)=>a`<${u} key=${t} title=${`${Ge[s.event]||s.event} · ${s.to}`} sub=${`${T(s.at)} · ${s.subject}`} />`):a`<${u} sub="No emails in the last week." />`}
  <//>`}var B=e=>`£${(e/100).toFixed(2)}`,X=e=>`${Math.round(e*100)}%`;function Te(){let[e,s]=$(""),[t,n]=$(null),[o,l]=$(!1),p=async i=>{if(i?.preventDefault(),!(!e.trim()||o)){l(!0),n(null);try{n(await R("GET",`/admin/refund-quote?u=${encodeURIComponent(e.trim())}`))}catch(r){n({error:r.message})}l(!1)}},d=i=>j({title:"Refund and end plan?",text:`@${i.username} gets ${B(i.refund)} back on the card they paid with, and their plan ends now. This can’t be undone.`,confirm:i.refund?`Refund ${B(i.refund)}`:"End Plan",onConfirm:async()=>{l(!0);try{let r=await R("POST","/admin/refund",{u:i.username,amount:i.refund,confirm:!0});g(`Refunded ${B(r.refunded)} to @${r.username}`),n(null),s("")}catch(r){g(r.message),r.data?.quote&&n({...r.data.quote,username:i.username})}l(!1)}});return a`<${b} header="Refund calculator" footer="For someone who cancels within 14 days of first subscribing. Refund sends the amount back to their card through Stripe and ends their plan. Renewals have no 14-day right. Members can also do this themselves once, in Subscription.">
    <form class="row refund-form" onSubmit=${p}>
      <input class="refund-in" placeholder="Username or email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${e} onInput=${i=>s(i.target.value)} aria-label="Username or email" />
      <button class="btn btn-tinted sm" type="submit" disabled=${o||!e.trim()}>${o?"Working…":"Work It Out"}</button>
    </form>
    ${t?.error&&a`<div class="row"><span class="row-main"><span class="row-sub err">${t.error}</span></span></div>`}
    ${t?.none&&a`<div class="row"><span class="row-main"><span class="row-sub">${t.reason}</span></span></div>`}
    ${t&&!t.error&&!t.none&&a`
      <${u} title=${`@${t.username} · ${t.plan}, ${t.interval==="year"?"yearly":"monthly"}`} sub=${`Paid ${B(t.paid)} on ${T(t.paidAt)} · invoice ${t.invoice}`} />
      <${u} title="Within the 14 days?" detail=${t.coolingOff?"Yes":"No"} sub=${`Subscribed ${T(t.started)}`} />
      <${u} title="Time used" detail=${X(t.timeShare)} sub=${`${t.daysUsed} of ${t.periodDays} days`} />
      <${u} title="Renu used" detail=${X(t.renuShare)} sub=${`${t.used} of ${t.allowance} messages since paying`} />
      <div class="row refund-total ${t.coolingOff?"":"muted"}"><span class="row-main"><span class="row-title">${t.coolingOff?"Refund":"No refund owed"}</span>
        <span class="row-sub">${t.coolingOff?`Keeps ${B(t.keep)} for the larger share (${X(Math.max(t.timeShare,t.renuShare))})`:"Outside the 14 days: cancelling stops renewals only"}</span></span>
        <b>${t.coolingOff?B(t.refund):"–"}</b></div>
      ${t.coolingOff&&t.status!=="canceled"&&a`<div class="row"><button class="btn btn-danger block" disabled=${o} onClick=${()=>d(t)}>${t.refund?`Refund ${B(t.refund)} and End Their Plan`:"End Their Plan Now"}</button></div>`}`}
  <//>`}var C=e=>e>=1?`$${e.toFixed(2)}`:e>=.01?`${(e*100).toFixed(1)}¢`:e>0?`${(e*100).toFixed(2)}¢`:"$0",ye=e=>e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${Math.round(e/1e3)}k`:String(e),ze={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function Me({r:e}){if(!e.tracked)return a`<${b} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let s=Math.max(...e.days.map(o=>o.cost),1e-6),t=e.votes,n=t.up+t.down;return a`<${b} header="Renu (7 days)" footer=${`Estimated at Claude’s list prices for the model that wrote each reply. “From cache” is chat Renu had already read, at a small fraction of the price. ${e.total.reused?`${e.total.reused} retr${e.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    ${e.today&&a`<div class=${`card pad ru-today ${e.today.spent>=e.today.cap*.8?"warn":""}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${C(e.today.spent)} of $${e.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100,e.today.spent/e.today.cap*100)}%`}></i></div>
      <span class="tile-u">${e.today.spent>=e.today.cap?"Limit reached: Renu is resting until midnight UTC.":`Renu rests for everyone at $${e.today.cap} (RENU_DAILY_USD). Each person can send ${e.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${C(e.total.cost)}</b><span class="tile-u">${C(e.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${e.total.replies}</b><span class="tile-u">from ${e.people} ${e.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${e.cacheShare==null?"–":G(e.cacheShare)}</b><span class="tile-u">of ${ye(e.total.input+e.total.cached+e.total.written)} tokens in · ${ye(e.total.output)} out</span></div>
      <div class="tile ${n&&t.down/n>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${n?G(t.up/n):"–"}</b><span class="tile-u">${n?`${t.up} up · ${t.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${e.days.map(o=>a`<div class="ru-bar" key=${o.day} title=${`${o.replies} replies, ${C(o.cost)}`}>
        <span class="ru-n">${o.replies||""}</span><span class="ru-col" style=${`height:${o.cost/s*100}%`}></span><span class="ru-d">${Pe(o.day)}</span></div>`)}</div>
      ${t.down>0&&a`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(t.reasons).filter(([,o])=>o).map(([o,l])=>a`<span key=${o}>${ze[o]} <b>${l}</b></span>`)}
          ${t.down-Object.values(t.reasons).reduce((o,l)=>o+l,0)>0&&a`<span>No reason <b>${t.down-Object.values(t.reasons).reduce((o,l)=>o+l,0)}</b></span>`}</div>`}
    </div>
  <//>`}var G=e=>e==null?"–":`${Math.round(e*100)}%`,Pe=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function Oe({h:e}){let s=!e.issues.length,t=Math.max(1,...e.push.days.map(n=>n.ok+n.failed+n.gone));return a`<section class="group first">
    <div class="ah-status ${s?"ok":"warn"}">
      <span class="ah-ic">${U(s?"ui:check":"ui:alert")}</span>
      <span class="row-main"><b>${s?"All good":"Needs a look"}</b>
        <span>${s?"No startup problems today and notifications are getting through.":e.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Active</span><b>${e.active.day}</b><span class="tile-u">today · ${e.active.week} this week · ${e.active.month} this month</span></div>
      <div class="tile ${e.push.rate!=null&&e.push.rate<.9?"warn":""}"><span class="tile-k">Delivered</span><b>${G(e.push.rate)}</b><span class="tile-u">${e.push.tracked?`${e.push.ok} of ${e.push.ok+e.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${e.startup.day?"warn":""}"><span class="tile-k">Startup problems</span><b>${e.startup.day}</b><span class="tile-u">today · ${e.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">Phones</span><b>${e.devices.total}</b><span class="tile-u">with notifications, ${e.devices.people} people</span></div>
    </div>
    ${e.push.tracked&&a`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${e.push.days.map(n=>{let o=n.ok+n.failed+n.gone;return a`<div class="ah-bar" key=${n.day} title=${`${n.ok} delivered, ${n.failed} failed, ${n.gone} expired`}>
          <span class="ah-n">${o||""}</span>
          <span class="ah-col" style=${`height:${o/t*100}%`}>
            ${n.gone>0&&a`<i class="g" style=${`flex:${n.gone}`}></i>`}${n.failed>0&&a`<i class="f" style=${`flex:${n.failed}`}></i>`}${n.ok>0&&a`<i class="o" style=${`flex:${n.ok}`}></i>`}
          </span>
          <span class="ah-d">${Pe(n.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${e.startup.list.length>0&&a`<${b} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${e.startup.list.map((n,o)=>a`<div class="row" key=${o}>
        <span class="row-ic" style="background:#FF9F0A">${U("zap")}</span>
        <span class="row-main"><span class="row-title">${n.message}</span><span class="row-sub">${n.device} · ${T(n.at)}</span></span>
      </div>`)}
    <//>`}
    ${e.storage?.largest?.length>0&&a`<${b} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(e.storage.cap/1e3)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${e.storage.largest.map(n=>a`<div class="row" key=${n.username}>
        <span class="row-main"><span class="row-title">@${n.username}</span><span class="row-sub">${Math.round(n.chars/1e3)} KB</span></span>
        <span class=${`row-detail ${n.pct>=70?"ah-warn":""}`}>${n.pct}%</span>
      </div>`)}
    <//>`}
  </section>`}var Ke=e=>e>=1048576?`${(e/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`;function Ne({list:e}){let[s,t]=$(e),[n,o]=$(""),l=async()=>{o("new");try{let r=await ie();t([r.backup,...s]),O(15),g("Backup made")}catch(r){g(r.message)}o("")},p=async r=>{o(r.id);try{let m=await re(r.id),h=Uint8Array.from(atob(m.data),A=>A.charCodeAt(0)),k=URL.createObjectURL(new Blob([h],{type:"application/gzip"})),S=document.createElement("a");S.href=k,S.download=`renuvia-backup-${r.id}.json.gz`,document.body.appendChild(S),S.click(),S.remove(),setTimeout(()=>URL.revokeObjectURL(k),5e3),g("Backup saved")}catch(m){g(m.message)}o("")},d=s[0],i=!d||Date.now()-d.at>8*864e5;return a`<${b} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${s.length?s.map(r=>a`<div class="row" key=${r.id}>
      <span class="row-ic" style="background:#30D158">${U("ui:download")}</span>
      <span class="row-main"><span class="row-title">${T(r.at)}</span><span class="row-sub">${Ke(r.bytes)} · ${r.rows} rows · ${Y(r.at)}</span></span>
      <button class="link sm" disabled=${!!n} onClick=${()=>p(r)}>${n===r.id?"Saving…":"Save"}</button>
    </div>`):a`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${i?"#FF9F0A":"#8E8E93"}`}>${U(i?"ui:alert":"ui:plus")}</span>
      <span class="row-main"><span class="row-title">${i&&s.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!n} onClick=${l}>${n==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function Le({onDone:e}){let[s,t]=$(""),[n,o]=$(""),[l,p]=$(!1),[d,i]=$(""),r=async()=>{p(!0),i("");try{let h=await ne();t(h.emailHint),O(10)}catch(h){i(h.message)}p(!1)},m=async(h=n)=>{if(!(h.length!==6||l)){p(!0),i("");try{await oe(h),O(20),g("Admin unlocked for 30 minutes"),e()}catch(k){i(k.message),o("")}p(!1)}};return a`<div class="admin-lock">
    <div class="wiz-emoji">${U("ui:key")}</div>
    <h2 class="auth-title center">${s?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${s?a`We sent a 6-digit code to <b class="wiz-em">${s}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${s?a`<${ue} email=${s} /><${pe} value=${n} onChange=${h=>{i(""),o(h)}} onComplete=${m} />
      <button class="link center-link" disabled=${l} onClick=${r}>Send a new code</button>`:a`<button class="btn btn-primary block" disabled=${l} onClick=${r}>${l?"Sending…":"Email Me a Code"}</button>`}
    ${d&&a`<p class="auth-err center">${d}</p>`}
  </div>`}function Je(e){le(s=>a`<${qe} u=${e} close=${s} />`)}function qe({u:e,close:s}){let[t,n]=$(""),[o,l]=$(!1),p=async()=>{l(!0);try{let i=await ae(e.id);n(i.password),O(15)}catch(i){g(i.data?.adminCode?"Admin locked again. Close Admin and unlock it.":i.message)}l(!1)},d=async()=>{try{await navigator.clipboard.writeText(t),g("Copied")}catch{g(t)}};return a`
    <${ce} title=${e.name} right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <${b}>
        <${u} title="Username" detail=${`@${e.username}`} />
        <${u} title="Email" detail=${e.email} />
        <${u} title="Joined" detail=${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${u} title="Last seen" detail=${Y(e.lastSeen)} />
        <${u} title="Logged in on" detail=${`${e.sessions} device${e.sessions===1?"":"s"}`} />
      <//>
      ${t?a`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${e.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${t}</div>
          <button class="btn btn-tinted block" onClick=${d}>Copy</button>
        </div>`:a`<button class="btn btn-danger block" disabled=${o} onClick=${p}>${o?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}var H=["base_month","base_year","plus_month","plus_year"],z={base:{month:649,year:5999},plus:{month:999,year:9999}},Z=249,Be=e=>e*.015+20,Qe={base_month:90,base_year:85,plus_month:200,plus_year:185},Xe={base_month:.45,base_year:.225,plus_month:.225,plus_year:.1},Ze={too_expensive:"too expensive",unused:"didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"missing something",switched_service:"using something else",other:"something else",payment_failed:"card kept failing",none:"didn’t say"},w=e=>e==null?"–":`£${(e/100).toFixed(2)}`,D=e=>e==null?"–":`£${Math.round(e/100).toLocaleString("en-GB")}`,_e=e=>e==null||!isFinite(e)?"–":`${Math.round(e*100)}%`,xe=e=>{let s=Math.round((Date.now()-e)/6e4);return s<60?`${Math.max(1,s)} min ago`:s<1440?`${Math.round(s/60)} hr ago`:s<2880?"Yesterday":`${Math.round(s/1440)} days ago`},es=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),[K,ee]=[e=>e.split("_")[0],e=>e.split("_")[1]],x=[{id:"overview",label:"Overview",icon:E.home()},{id:"members",label:"Members",icon:E.users()},{id:"money",label:"Money",icon:E.pound()},{id:"renu",label:"Renu",icon:E.sparkle()},{id:"health",label:"App health",icon:E.pulse()},{id:"emails",label:"Emails",icon:E.mail()},{id:"log",label:"Action log",icon:E.shield()},{id:"launch",label:"Launch check",icon:E.checks()},{id:"tools",label:"Tools",icon:E.cloud()}];function fs(){$e("Owner hub · Renuvia");let e=se()?.user||{},s=x.some(v=>v.id===location.hash.slice(1))?location.hash.slice(1):"overview",[t,n]=$(s),[o,l]=$(null),[p,d]=$(null),[i,r]=$(null),[m,h]=$(!1),[k,S]=$(""),A=async()=>{S("");try{let[v,J,Ue]=await Promise.all([q(),R("GET","/admin/money"),R("GET","/admin/hub")]);l(v),d(J),r(Ue),h(!1)}catch(v){v.data?.adminCode?h(!0):S(v.message||"Couldn’t load the hub. Try again.")}},c=Q();L(()=>{e.isAdmin&&c&&A()},[]);let y=v=>{n(v),history.replaceState(null,"",`#${v}`),window.scrollTo(0,0)},f=[{label:"Your Account",href:"/account"},{label:"Open the App",href:"/"},{label:"Sign Out",onClick:me}];if(!e.isAdmin)return a`<${W} brand="Renuvia" items=${[]} links=${f}><header class="web-head"><h1>Owner hub</h1>
      <p>This page is for Renuvia’s owner. Your own account is at <a href="/account">renuvia.app/account</a>.</p></header><//>`;if(!c)return a`<${W} brand="Owner hub" items=${[]} links=${f}><header class="web-head"><h1>Open this on a computer</h1>
      <p>The owner hub is made for a laptop or computer, so it doesn’t open on phones or iPads. Go to <b>renuvia.app/admin</b> on your laptop.</p></header><//>`;let F=x.find(v=>v.id===t)?.label,M;return m?M=a`<div class="web-narrow card web-card"><${Le} onDone=${A} /></div>`:k?M=a`<div class="web-narrow"><p class="auth-err">${k}</p><button type="button" class="btn btn-primary web-btn" onClick=${A}>Try Again</button></div>`:!o||!p||!i?M=a`<div class="web-narrow"><${_} rows=${6} /></div>`:t==="overview"?M=a`<${ts} d=${o} m=${p} h=${i} />`:M=(J=>a`<div class="web-narrow admin">${J}</div>`)({members:a`<${Fe} list=${i.nearLimit} full /><${Se} users=${o.users} /><${Re} list=${o.reports||[]} />`,money:a`<${ve} m=${p} />`,renu:o.renu?a`<${Me} r=${o.renu} />`:a`<p class="web-muted">Nothing yet.</p>`,health:a`<${Oe} h=${o.health} /><${Ee} versions=${o.versions||[]} errors=${o.errors||[]} />`,emails:a`<${Ce} mail=${o.mail} /><${ge} />`,log:a`<${we} />`,launch:a`<${ke} />`,tools:a`<${Ae} close=${()=>{}} /><${Te} /><${Ne} list=${o.backups||[]} />
        ${o.tester&&a`<button type="button" class="btn web-btn web-btn-soft" onClick=${fe}>Start My Billing Test Again</button>`}`}[t]),a`<${W} brand="Owner hub" items=${x} current=${t} pick=${y} links=${f}>
    <header class="web-head spread">
      <div><h1>${F}</h1>${t==="overview"&&a`<p>Worked out from your real members, payments and Renu use. Estimates say so.</p>`}</div>
      ${!m&&a`<button type="button" class="btn web-btn web-btn-soft" onClick=${()=>{O(),l(null),A()}}>Refresh</button>`}
    </header>
    ${M}
  <//>`}function De(e,{scale:s=1,vat:t=!1,renuUsd:n=null,rate:o=1.3,price:l=null}={}){let p=ee(e)==="year",d=l??z[K(e)][ee(e)],i=p?d/12:d,r=Be(d)*s/(p?12:1),m=t?i/6:0,h=n==null?null:n*100/o;return{month:i,stripe:r,tax:m,renu:h,profit:i-r-m-(h||0)}}var ss=()=>{let[e,s]=$(()=>{try{return localStorage.getItem("renuvia.hub.vat")==="1"}catch{return!1}});return[e,t=>{s(t);try{localStorage.setItem("renuvia.hub.vat",t?"1":"0")}catch{}}]};function ts({d:e,m:s,h:t}){let[n,o]=ss(),l=t.stripeFees?.payments?t.stripeFees.scale:1,p=s.renu?.perMessage,d=H.map(c=>{let y=s.plans[c]||0,f=De(c,{scale:l,vat:n,renuUsd:s.byPlan?.[c]?s.byPlan[c].avg:null});return{k:c,n:y,...f,total:y*f.profit}}),i={month:Z,stripe:Be(Z)*l,tax:n?Z/6:0,renu:p==null?null:p*100*100/1.3};i.profit=i.month-i.stripe-i.tax-(i.renu||0);let r=s.topups?.n||0,m=c=>d.reduce((y,f)=>y+f.n*(f[c]||0),0)+r*(i[c]||0),h=m("month"),k=h?[["Profit",m("profit"),"p"],["Renu",m("renu"),"r"],["Stripe",m("stripe"),"s"],["VAT",m("tax"),"v"]]:null,S=(s.plans.base_month||0)+(s.plans.base_year||0),A=s.trials;return a`<div class="web-stack">
    <div class="web-tiles">
      <${I} label="Monthly revenue" value=${D(s.mrr)} note="Yearly plans as a twelfth" />
      <${I} label="Members paying" value=${s.paying} note=${`${S} Renuvia · ${s.paying-S} Plus`} />
      <${I} label="In free trial" value=${A?A.running:"–"} note=${t.trials?`${t.trials.week} end this week`:"Once paid plans start"} />
      <${I} label="Trials that pay" value=${_e(A?.rate)} note=${A?`${A.converted} of ${A.ended} ended trials`:"Once paid plans start"} />
      <${I} label="Left this month" value=${s.left30} note=${`${_e(s.churn)} of members`} />
      <${I} label="Average per member" value=${s.paying?w(s.mrr/s.paying):"–"} note="A month" />
    </div>

    <section class="card web-card" aria-labelledby="h-profit">
      <div class="web-card-h spread"><h2 id="h-profit">Profit per plan</h2><span class="web-switch"><span class="web-muted" aria-hidden="true">Take off VAT</span><${de} on=${n} onChange=${o} label="Take off VAT" /></span></div>
      <p class="web-muted small">Per member, each month (yearly plans spread over 12). Stripe: ${t.stripeFees?.payments?`scaled to your real fees, ${w(t.stripeFees.fees)} on ${t.stripeFees.payments} payments in 30 days`:"the standard UK card fee, 1.5% + 20p, until there are real payments"}. Renu: what each plan’s members actually cost in the last 30 days, at $1.30 to £1.</p>
      <div class="web-table-box"><table class="web-table">
        <thead><tr><th>Plan</th><th class="num">Price</th><th class="num">VAT</th><th class="num">Stripe</th><th class="num">Renu</th><th class="num">Profit each</th><th class="num">Members</th><th class="num">Profit a month</th></tr></thead>
        <tbody>
          ${d.map(c=>a`<tr key=${c.k}><td>${P[c.k]}</td><td class="num">${w(c.month)}</td><td class="num">${w(c.tax)}</td><td class="num">${w(c.stripe)}</td>
            <td class="num">${c.renu==null?"–":w(c.renu)}</td><td class="num b">${w(c.profit)}</td><td class="num">${c.n}</td><td class="num b">${D(c.total)}</td></tr>`)}
          <tr><td>Top-up (100 messages)</td><td class="num">${w(i.month)}</td><td class="num">${w(i.tax)}</td><td class="num">${w(i.stripe)}</td><td class="num">${i.renu==null?"–":w(i.renu)}</td>
            <td class="num b">${w(i.profit)}</td><td class="num">${r} sold</td><td class="num b">${D(r*i.profit)}</td></tr>
        </tbody>
      </table></div>
      <p class="web-muted small">${n?"VAT is taken off as a sixth of each price (20% included).":"VAT is £0 while you aren’t VAT-registered. Switch on Take off VAT once you are."} “–” means no use to go on yet: the profit leaves Renu out.</p>
    </section>

    <div class="web-grid2">
      <section class="card web-card" aria-labelledby="h-pound">
        <h2 id="h-pound">Where each £1 goes</h2>
        ${k?a`
          <div class="web-split" role="img" aria-label=${`Of each pound: ${k.map(([c,y])=>`${Math.round(y/h*100)}p ${c}`).join(", ")}`}>
            ${k.filter(([,c])=>c>0).map(([c,y,f])=>a`<i key=${c} class=${f} style=${`flex:${y}`}></i>`)}</div>
          <dl class="web-split-l">${k.map(([c,y,f])=>a`<div key=${c}><dt><i class=${f}></i>${c}</dt><dd>${Math.round(y/h*100)}p</dd></div>`)}</dl>`:a`<p class="web-muted">Shows once someone’s paying.</p>`}
      </section>
      <${ns} m=${s} h=${t} />
    </div>

    <${os} m=${s} vat=${n} scale=${l} />

    <div class="web-grid2">
      <${is} m=${s} h=${t} />
      <section class="card web-card" aria-labelledby="h-feed">
        <h2 id="h-feed">Activity</h2>
        ${t.feed.length?a`<ul class="web-feed">${t.feed.map((c,y)=>a`<li key=${y}><span>${as(c)}</span><span class="web-muted">${xe(c.at)}</span></li>`)}</ul>`:a`<p class="web-muted">Nothing in the last two weeks.</p>`}
      </section>
    </div>
  </div>`}var I=({label:e,value:s,note:t})=>a`<div class="card web-tile"><span>${e}</span><b>${s}</b><small>${t}</small></div>`,N=e=>e?`@${e}`:"A deleted account";function as(e){return e.kind==="joined"?`New sign-up: ${N(e.username)}`:e.kind==="started"?`${N(e.username)} started ${P[e.plan]||"a plan"}`:e.kind==="failed"?`${N(e.username)}’s payment failed`:e.kind==="cancelled"?`${N(e.username)} cancelled: ${Ze[e.reason]||e.reason}`:e.kind==="refund"?`${N(e.username)} was refunded ${w(e.pence)}`:e.kind==="topup"?`${N(e.username)} bought 100 more messages`:e.kind}function Fe({list:e,full:s=!1}){let t=s?e:e.slice(0,4);return s&&!e.length?a`<section class="card web-card"><h2>Near their Renu limit</h2><p class="web-muted">Nobody is close to their limit.</p></section>`:t.map((n,o)=>a`<div key=${`n${o}`} class="web-alert"><i class="warn"></i><div>
    <b>${N(n.username)} is near their hidden Renu limit</b>
    <span>${C(n.cost)} of $${n.cap.toFixed(2)} in 30 days on ${n.plan==="trial"?"the free trial":P[n.plan]}.${n.plan.startsWith("base")?" They may want Plus.":""}</span></div></div>`)}function ns({m:e,h:s}){let t=Object.entries(s.trend||{}).filter(([,o])=>o.before>0&&o.now>o.before*1.1),n=s.nearLimit.length||t.length||e.pastDue;return a`<section class="card web-card" aria-labelledby="h-look">
    <h2 id="h-look">Needs a look</h2>
    ${!n&&a`<p class="web-muted">Nothing needs a look.</p>`}
    ${e.pastDue>0&&a`<div class="web-alert"><i class="warn"></i><div><b>${e.pastDue} ${e.pastDue===1?"payment":"payments"} failed</b><span>Stripe is retrying. They got the card-problem notice.</span></div></div>`}
    <${Fe} list=${s.nearLimit} />
    ${s.nearLimit.length>4&&a`<p class="web-muted small">And ${s.nearLimit.length-4} more under Members.</p>`}
    ${t.map(([o,l])=>a`<div key=${o} class="web-alert"><i></i><div><b>Profit per ${P[o]} member is falling</b>
      <span>Renu cost per member went from ${C(l.before)} to ${C(l.now)} a month.</span></div></div>`)}
  </section>`}function os({m:e,vat:s,scale:t}){let n=e.paying>0,o={members:n?e.paying:100,base:649,plus:999,cents:e.renu?.perMessage?Math.round(e.renu.perMessage*1e4)/100:1.24,rate:1.3},[l,p]=$(o),d=Object.fromEntries(H.map(c=>[c,n?(e.plans[c]||0)/e.paying:Xe[c]])),i=Object.fromEntries(H.map(c=>[c,e.byPlan?.[c]?.avgMessages||Qe[c]])),r=c=>H.reduce((y,f)=>{let F=c.members*d[f],M=f==="base_month"?c.base:f==="plus_month"?c.plus:null,v=De(f,{scale:t,vat:s,renuUsd:i[f]*c.cents/100,rate:c.rate,price:M});return{rev:y.rev+F*v.month,profit:y.profit+F*v.profit}},{rev:0,profit:0}),m=r(o),h=r(l),k=h.profit-m.profit,S=c=>y=>p({...l,[c]:Number(y.target.value)}),A=[["members","Members",10,3e3,10,String(Math.round(l.members))],["base","Renuvia monthly price",299,1499,50,w(l.base)],["plus","Plus monthly price",499,1999,50,w(l.plus)],["cents","Renu cost per message",.2,4,.02,`${l.cents.toFixed(2)}¢`],["rate","Dollars per £1",1.1,1.5,.01,`$${l.rate.toFixed(2)}`]];return a`<section class="card web-card" aria-labelledby="h-whatif">
    <div class="web-card-h spread"><h2 id="h-whatif">What if</h2><button type="button" class="link" onClick=${()=>{O(),p(o)}}>Reset</button></div>
    <p class="web-muted small">${n?"Starts from today: your members, their mix of plans and how much they use Renu.":"An estimate: 100 members in a typical mix of plans, until people are paying."} Yearly prices stay as they are.</p>
    <div class="web-sliders">${A.map(([c,y,f,F,M,v])=>a`<label key=${c}>
      <span><span class="web-muted">${y}</span><b>${v}</b></span>
      <input type="range" min=${f} max=${F} step=${M} value=${l[c]} onInput=${S(c)} /></label>`)}</div>
    <div class="web-results">
      <div><span>Revenue a month</span><b>${D(h.rev)}</b></div>
      <div><span>Profit a month</span><b>${D(h.profit)}</b></div>
      <div><span>Against today</span><b>${k>=0?"+":"−"}${D(Math.abs(k))}</b></div>
    </div>
  </section>`}function is({m:e,h:s}){let t=d=>ee(d)==="year"?z[K(d)].year/12:z[K(d)].month,n=s.ending.reduce((d,i)=>d+(z[K(i.plan)]?t(i.plan):0),0),o=e.paying?e.mrr/e.paying:0,l=s.trials&&e.trials?.rate!=null?s.trials.month*e.trials.rate*o:0,p=s.renewals.reduce((d,i)=>d+i.pence,0);return a`<section class="card web-card" aria-labelledby="h-soon">
    <h2 id="h-soon">Coming up</h2>
    <dl class="web-dl wide">
      <dt>Expected next month</dt><dd>${D(e.mrr-n+l)}</dd>
      <dt>Trials ending this week</dt><dd>${s.trials?s.trials.week:"–"}</dd>
      <dt>Yearly renewals in 30 days</dt><dd>${s.renewals.length}${s.renewals.length?` · ${w(p)}`:""}</dd>
      <dt>Plans set to end</dt><dd>${s.ending.length}</dd>
    </dl>
    ${s.renewals.length>0&&a`<p class="web-muted small">Renewing: ${s.renewals.slice(0,6).map(d=>`${N(d.username)} on ${es(d.at)}`).join(", ")}${s.renewals.length>6?"…":""}</p>`}
    <p class="web-muted small">Forecast: this month’s members, less plans set to end, plus trials ending in 30 days at your trial-to-paid rate. An estimate.</p>
  </section>`}export{fs as Hub};
