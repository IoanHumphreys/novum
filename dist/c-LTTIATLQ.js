/*r1*/
import{a as ue,b as $e,c as W,d as me}from"./c-MFVXXYFL.js";import{d as ce,f as pe}from"./c-AB2BU65F.js";import{m as j}from"./c-SL36EOFN.js";import{L as se,M as ae,N as te,O as ne,P as oe,Q as re,c as x,f as R,s as ee}from"./c-T3QVEWKF.js";import{d as U}from"./c-NHFSODCF.js";import{Ca as P,Ea as T,Ia as ie,La as le,Oa as de,Pa as b,Qa as u,Va as w,Wa as N,b as $,c as L,f as t}from"./c-ZR2N34PP.js";import"./c-SANQD2RH.js";var Y=e=>{if(!e)return"never";let s=Math.floor((Date.now()-e)/6e4);if(s<2)return"just now";if(s<60)return`${s} min ago`;let a=Math.floor(s/60);if(a<24)return`${a} hr${a===1?"":"s"} ago`;let n=Math.floor(a/24);return`${n} day${n===1?"":"s"} ago`},C=e=>new Date(e).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),Ge={delivered:"Delivered",requests:"Sent",opened:"Opened",clicks:"Clicked",softBounces:"Soft bounce",hardBounces:"Bounced",blocked:"Blocked",spam:"Marked spam",error:"Error",deferred:"Delayed",invalid:"Invalid address"},V=e=>e==null?"–":`£${(e/100).toFixed(e>=1e5?0:2)}`;function fe(){j({title:"Start again?",text:"Your test plan is cancelled straight away in Stripe’s sandbox, your top-ups and offers are cleared, and a fresh 7-day trial with 25 Renu messages starts now. Only works for billing testers.",confirm:"Start Again",onConfirm:async()=>{try{await R("POST","/admin/reset-test",{});try{Object.keys(localStorage).filter(e=>e==="renuOffer"||e.startsWith("renuvia.renuWarn")||e==="renuvia.yearlyOffer").forEach(e=>localStorage.removeItem(e))}catch{}await ee().catch(()=>null),(await import("./c-6HZIOHZT.js")).loadBilling(),w("Fresh trial started")}catch(e){w(e.message)}}})}var O={base_month:"Renuvia monthly",base_year:"Renuvia yearly",plus_month:"Plus monthly",plus_year:"Plus yearly"};function ge({m:e}){if(!e)return t`<p class="muted center">Couldn’t load the money figures. Refresh Admin and try again.</p>`;let s=e.trials;return t`
    <div class="card admin-hero">
      <span class="tile-k">Coming in each month</span>
      <b>${V(e.mrr)}</b>
      <span class="tile-u">${e.paying} paying ${e.paying===1?"member":"members"} · yearly plans counted as a twelfth · VAT included</span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Trials to plans</span><b>${s?.rate==null?"–":G(s.rate)}</b><span class="tile-u">${s?`${s.converted} of ${s.ended} ended trials · ${s.running} running`:"from BILLING_START"}</span></div>
      <div class=${`tile ${e.churn>.1?"warn":""}`}><span class="tile-k">Left (30 days)</span><b>${e.left30}</b><span class="tile-u">${e.ending} more ending at renewal</span></div>
      <div class="tile"><span class="tile-k">Renu per member</span><b>${e.renu.perPayer==null?"–":E(e.renu.perPayer)}</b><span class="tile-u">30 days · ${e.renu.perMessage==null?"–":E(e.renu.perMessage)} a message</span></div>
      <div class="tile"><span class="tile-k">Top-ups (30 days)</span><b>${e.topups.n}</b><span class="tile-u">${V(e.topups.pence)}</span></div>
    </div>
    <${b} header="Plans" footer=${e.billingOn?"":`Paid plans are only on for billing testers (${e.testers.map(a=>`@${a}`).join(", ")||"none"}) until BILLING_ON is set.`}>
      ${Object.keys(O).map(a=>t`<${u} key=${a} title=${O[a]} detail=${e.plans[a]||0} />`)}
      ${e.pastDue>0&&t`<${u} title="Card problems" sub="Stripe is retrying their payment" detail=${e.pastDue} />`}
    <//>
    <${je} by=${e.byPlan||{}} />
    <${Ve} r=${e.refunds} />
    <${Ye} r=${e.reasons} />`}function je({by:e}){let s=Object.keys(O).filter(a=>e[a]);return t`<${b} header="Renu cost per member (30 days)" footer="What Renu actually cost for each plan’s members, against the hidden limit per member. If the average creeps towards the limit, the pricing needs a look.">
    ${s.length?s.map(a=>{let n=e[a];return t`<${u} key=${a} title=${O[a]}
      sub=${`${n.members} ${n.members===1?"member":"members"} · about ${Math.round(n.avgMessages)} of ${n.allowance} messages each · highest ${E(n.max)}`}
      detail=${`${E(n.avg)} of $${n.cap}`} />`}):t`<${u} sub="No paying members yet." />`}
  <//>`}var We={self:"In the app",admin:"From Admin",stripe:"In Stripe"};function Ve({r:e}){let s=e?.list||[];return t`<${b} header="Refunds (90 days)" footer=${s.length?`${e.n30} in the last 30 days, ${V(e.pence30)} in all.`:""}>
    ${s.length?s.map((a,n)=>t`<${u} key=${n} title=${`@${a.username||"(deleted)"}`}
      sub=${`${We[a.source]||a.source} · ${a.kind==="topup"?"Top-up":O[a.plan]||"Plan"} · ${C(a.at)}`} detail=${V(a.amount)} />`):t`<${u} sub="No refunds." />`}
  <//>`}var he={too_expensive:"Too expensive",unused:"Didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"Missing something",switched_service:"Using something else",other:"Something else",payment_failed:"Card kept failing",none:"Didn’t say"};function Ye({r:e}){let s=e?.counts||[],a=s.reduce((n,o)=>n+o.n,0);return t`<${b} header="Why people cancel (90 days)" footer="From Stripe’s cancel page and the app’s Cancel and Get a Refund. Each plan counts once.">
    ${s.length?s.map(n=>t`<${u} key=${n.reason} title=${he[n.reason]||n.reason} detail=${`${n.n} · ${G(n.n/a)}`} />`):t`<${u} sub="Nobody has cancelled." />`}
    ${(e?.comments||[]).map((n,o)=>t`<${u} key=${`c${o}`} title=${`“${n.comment}”`} sub=${`@${n.username||"(deleted)"} · ${he[n.reason]||n.reason} · ${C(n.at)}`} />`)}
  <//>`}function we(){let[e,s]=$(null),[a,n]=$(""),[o,l]=$("");L(()=>{R("GET","/admin/emails").then(s,r=>n(r.message))},[]);let p=async r=>{if(!o){P(),l(r.purpose);try{let i=await R("POST","/admin/emails/send",{purpose:r.purpose});w(`“${r.name}” sent to ${i.to}`)}catch(i){w(i.message)}l("")}};if(a)return t`<p class="auth-err center">${a}</p>`;if(!e)return t`<${N} rows=${6} />`;let c=[...new Set(e.emails.map(r=>r.group))];return t`${c.map((r,i)=>t`<${b} key=${r} header=${r} footer=${i===c.length-1?`Samples go to ${e.to}, marked [Preview], with made-up details (codes are always 123456). Check them in your phone’s mail app, in dark mode too.`:""}>
    ${e.emails.filter(m=>m.group===r).map(m=>t`<div class="row" key=${m.purpose}>
      <span class="row-main"><span class="row-title">${m.name}</span><span class="row-sub">${m.when}</span></span>
      <button class="btn btn-tinted sm" disabled=${!!o} onClick=${()=>p(m)}>${o===m.purpose?"Sending…":"Send Me"}</button>
    </div>`)}
  <//>`)}`}var ze={email_preview:"Sent an email preview",unlock:"Opened Admin",refund:"Refunded",reset_password:"Reset password",announce_plans:"Sent the paid plans email",announce_move:"Sent the move email",reset_test:"Restarted billing test",backup_made:"Made a backup",backup_downloaded:"Downloaded a backup"};function ve(){let[e,s]=$(null),[a,n]=$("");return L(()=>{R("GET","/admin/log").then(o=>s(o.log),o=>n(o.message))},[]),a?t`<p class="auth-err center">${a}</p>`:e?t`<${b} footer="Every admin action is recorded here and kept for a year. Anything you don’t recognise: change your password and look at Logged-in devices.">
    ${e.length?e.map((o,l)=>t`<${u} key=${l} title=${`${ze[o.action]||o.action}${o.target?` @${o.target}`:""}${o.action==="refund"&&o.detail?` · ${o.detail}`:""}`}
      sub=${`@${o.admin||"?"} · ${C(o.at)}${o.action==="unlock"&&o.detail?` · ${o.detail.replace(/^Mozilla\/5\.0 \(([^)]+)\).*/,"$1").slice(0,60)}`:""}`} />`):t`<${u} sub="Nothing yet." />`}
  <//>`:t`<${N} rows=${5} />`}var be={ok:["#34C759","check"],warn:["#FF9F0A","alert"],bad:["#FF453A","alert"]};function ke(){let[e,s]=$(null),[a,n]=$(""),o=async()=>{n(""),s(null);try{let r=await R("GET","/admin/launch-check"),{SELLER:i}=await import("./c-4OASL3DW.js"),m=!!(i.name&&i.address);s({...r,checks:[...r.checks,{group:"Terms of Sale",title:"Seller details",state:m?"ok":"bad",detail:m?`${i.name}, ${i.address}.`:"Fill in SELLER in js/terms.js (trading name and a postal address), and have the terms checked."}]})}catch(r){n(r.message)}};if(L(()=>{o()},[]),a)return t`<p class="auth-err center">${a}</p>`;if(!e)return t`<${N} rows=${6} />`;let l=e.checks.filter(r=>r.state==="bad").length,p=e.checks.filter(r=>r.state==="warn").length,c=[...new Set(e.checks.map(r=>r.group))];return t`
    <div class=${`card admin-status ${l?"warn":"ok"}`}><span class="admin-dot"></span>
      <span class="row-main"><span class="row-title">${l?`${l} to fix`:p?"Ready to test":"Ready to launch"}</span>
        <span class="row-sub">${l?"Red ones would break paying or the terms.":p?`${p} to change on launch day (amber): fine while testing.`:"Everything checks out."}</span></span></div>
    ${c.map(r=>t`<${b} key=${r} header=${r}>
      ${e.checks.filter(i=>i.group===r).map(i=>t`<${u} key=${i.title} icon=${T[be[i.state][1]]()} tint=${be[i.state][0]} title=${i.title} sub=${i.detail} />`)}
    <//>`)}
    <div class="center"><button class="link" onClick=${o}>Check Again</button></div>
    <p class="tiny muted center">Read-only: it changes nothing. Steps for each line are in LAUNCH.md (renuvia-server).</p>`}function Se({close:e}){let[s,a]=$(null),[n,o]=$(""),[l,p]=$(!1);if(L(()=>{R("GET","/admin/announce-plans").then(a,r=>o(r.message))},[]),n)return t`<p class="auth-err center">${n}</p>`;if(!s)return t`<${N} rows=${4} />`;let c=()=>j({title:"Send to everyone?",text:`This emails all ${s.people} people with an email address, once. It can’t be sent again or taken back.`,confirm:`Send to ${s.people}`,onConfirm:async()=>{p(!0);try{let r=await R("POST","/admin/announce-plans",{send:!0});w(`Sent to ${r.emailed} of ${r.people}`),e()}catch(r){w(r.message),p(!1)}}});return t`
    <${b} header="Who and when">
      <${u} title="Goes to" detail=${`${s.people} ${s.people===1?"person":"people"}`} />
      <${u} title="Paid plans start" detail=${s.startsOn||"Not set"} sub=${s.startsOn?"":"Set BILLING_START in wrangler.toml and deploy first: the email says the date."} />
      ${s.sentAt&&t`<${u} title="Already sent" detail=${C(s.sentAt)} />`}
    <//>
    <${b} header="The email">
      <div class="row"><span class="row-main"><span class="row-title">${s.email.subject}</span><span class="row-sub admin-email-text">${s.email.text}</span></span></div>
    <//>
    <button class="btn btn-tinted block" disabled=${l||!s.startsOn||!!s.sentAt} onClick=${c}>${s.sentAt?"Already Sent":l?"Sending…":`Send to ${s.people} People`}</button>
    <p class="tiny muted center">Send it a week or two before paid plans start. Email only, no notification.</p>`}function Ae({users:e}){return t`<${b} footer="Tap someone to reset their password if they’re locked out.">
    ${e.map(s=>t`<${u} key=${s.id} icon=${(s.name||"?")[0]} iconBg="#3B9BFF" title=${`${s.name} · @${s.username}`}
      sub=${`Seen ${Y(s.lastSeen)} · ${s.devices} notif. device${s.devices===1?"":"s"} · ${s.buddies} buddies`} chevron onClick=${()=>Je(s)} />`)}
  <//>`}function Re({list:e}){return e.length?t`<${b} footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
    ${e.map((s,a)=>t`<${u} key=${a} title=${`@${s.reported} · ${s.reason}`} sub=${`From @${s.reporter} · ${C(s.at)}${s.note?` · “${s.note}”`:""}`} />`)}
  <//>`:t`<p class="muted center">No reports. Good.</p>`}function Te({versions:e,errors:s}){return t`
    ${e.length>0&&t`<${b} header="By app version (7 days)" footer="Newest release first. Lots of errors from several people on a new version means that update broke something.">
      ${e.map((a,n)=>{let o=n===0&&(a.people>=3||a.startup>=2);return t`<${u} key=${a.version} title=${`${a.version.replace(/^renuvia-/,"")} · ${a.n} error${a.n===1?"":"s"}`}
          sub=${`${a.people||"No"} ${a.people===1?"person":"people"}${a.startup?` · ${a.startup} startup`:""}${a.top?` · ${a.top}`:""} · last ${Y(a.last)}`}
          detail=${o?"Check":""} />`})}
    <//>`}
    <${b} header="Latest (14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
      ${s.length?s.map((a,n)=>t`<${u} key=${n} title=${a.message} sub=${`${a.side==="server"?"Server":"App"} · ${a.place||"?"} · ${C(a.at)}`} />`):t`<${u} sub="No errors. Good." />`}
    <//>`}function Ee({mail:e}){return t`<${b} header="Last 7 days" footer="Codes are hidden. If someone says a code never came, look for their address here.">
    ${e.length?e.map((s,a)=>t`<${u} key=${a} title=${`${Ge[s.event]||s.event} · ${s.to}`} sub=${`${C(s.at)} · ${s.subject}`} />`):t`<${u} sub="No emails in the last week." />`}
  <//>`}var F=e=>`£${(e/100).toFixed(2)}`,q=e=>`${Math.round(e*100)}%`;function Ce(){let[e,s]=$(""),[a,n]=$(null),[o,l]=$(!1),p=async r=>{if(r?.preventDefault(),!(!e.trim()||o)){l(!0),n(null);try{n(await R("GET",`/admin/refund-quote?u=${encodeURIComponent(e.trim())}`))}catch(i){n({error:i.message})}l(!1)}},c=r=>j({title:"Refund and end plan?",text:`@${r.username} gets ${F(r.refund)} back on the card they paid with, and their plan ends now. This can’t be undone.`,confirm:r.refund?`Refund ${F(r.refund)}`:"End Plan",onConfirm:async()=>{l(!0);try{let i=await R("POST","/admin/refund",{u:r.username,amount:r.refund,confirm:!0});w(`Refunded ${F(i.refunded)} to @${i.username}`),n(null),s("")}catch(i){w(i.message),i.data?.quote&&n({...i.data.quote,username:r.username})}l(!1)}});return t`<${b} header="Refund calculator" footer="For someone who cancels within 14 days of first subscribing. Refund sends the amount back to their card through Stripe and ends their plan. Renewals have no 14-day right. Members can also do this themselves once, in Subscription.">
    <form class="row refund-form" onSubmit=${p}>
      <input class="refund-in" placeholder="Username or email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${e} onInput=${r=>s(r.target.value)} aria-label="Username or email" />
      <button class="btn btn-tinted sm" type="submit" disabled=${o||!e.trim()}>${o?"Working…":"Work It Out"}</button>
    </form>
    ${a?.error&&t`<div class="row"><span class="row-main"><span class="row-sub err">${a.error}</span></span></div>`}
    ${a?.none&&t`<div class="row"><span class="row-main"><span class="row-sub">${a.reason}</span></span></div>`}
    ${a&&!a.error&&!a.none&&t`
      <${u} title=${`@${a.username} · ${a.plan}, ${a.interval==="year"?"yearly":"monthly"}`} sub=${`Paid ${F(a.paid)} on ${C(a.paidAt)} · invoice ${a.invoice}`} />
      <${u} title="Within the 14 days?" detail=${a.coolingOff?"Yes":"No"} sub=${`Subscribed ${C(a.started)}`} />
      <${u} title="Time used" detail=${q(a.timeShare)} sub=${`${a.daysUsed} of ${a.periodDays} days`} />
      <${u} title="Renu used" detail=${q(a.renuShare)} sub=${`${a.used} of ${a.allowance} messages since paying`} />
      <div class="row refund-total ${a.coolingOff?"":"muted"}"><span class="row-main"><span class="row-title">${a.coolingOff?"Refund":"No refund owed"}</span>
        <span class="row-sub">${a.coolingOff?`Keeps ${F(a.keep)} for the larger share (${q(Math.max(a.timeShare,a.renuShare))})`:"Outside the 14 days: cancelling stops renewals only"}</span></span>
        <b>${a.coolingOff?F(a.refund):"–"}</b></div>
      ${a.coolingOff&&a.status!=="canceled"&&t`<div class="row"><button class="btn btn-danger block" disabled=${o} onClick=${()=>c(a)}>${a.refund?`Refund ${F(a.refund)} and End Their Plan`:"End Their Plan Now"}</button></div>`}`}
  <//>`}var E=e=>e>=1?`$${e.toFixed(2)}`:e>=.01?`${(e*100).toFixed(1)}¢`:e>0?`${(e*100).toFixed(2)}¢`:"$0",ye=e=>e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${Math.round(e/1e3)}k`:String(e),He={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function Me({r:e}){if(!e.tracked)return t`<${b} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let s=Math.max(...e.days.map(o=>o.cost),1e-6),a=e.votes,n=a.up+a.down;return t`<${b} header="Renu (7 days)" footer=${`Estimated at Claude’s list prices for the model that wrote each reply. “From cache” is chat Renu had already read, at a small fraction of the price. ${e.total.reused?`${e.total.reused} retr${e.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    ${e.today&&t`<div class=${`card pad ru-today ${e.today.spent>=e.today.cap*.8?"warn":""}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${E(e.today.spent)} of $${e.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100,e.today.spent/e.today.cap*100)}%`}></i></div>
      <span class="tile-u">${e.today.spent>=e.today.cap?"Limit reached: Renu is resting until midnight UTC.":`Renu rests for everyone at $${e.today.cap} (RENU_DAILY_USD). Each person can send ${e.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${E(e.total.cost)}</b><span class="tile-u">${E(e.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${e.total.replies}</b><span class="tile-u">from ${e.people} ${e.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${e.cacheShare==null?"–":G(e.cacheShare)}</b><span class="tile-u">of ${ye(e.total.input+e.total.cached+e.total.written)} tokens in · ${ye(e.total.output)} out</span></div>
      <div class="tile ${n&&a.down/n>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${n?G(a.up/n):"–"}</b><span class="tile-u">${n?`${a.up} up · ${a.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${e.days.map(o=>t`<div class="ru-bar" key=${o.day} title=${`${o.replies} replies, ${E(o.cost)}`}>
        <span class="ru-n">${o.replies||""}</span><span class="ru-col" style=${`height:${o.cost/s*100}%`}></span><span class="ru-d">${Oe(o.day)}</span></div>`)}</div>
      ${a.down>0&&t`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(a.reasons).filter(([,o])=>o).map(([o,l])=>t`<span key=${o}>${He[o]} <b>${l}</b></span>`)}
          ${a.down-Object.values(a.reasons).reduce((o,l)=>o+l,0)>0&&t`<span>No reason <b>${a.down-Object.values(a.reasons).reduce((o,l)=>o+l,0)}</b></span>`}</div>`}
    </div>
  <//>`}var G=e=>e==null?"–":`${Math.round(e*100)}%`,Oe=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function Pe({h:e}){let s=!e.issues.length,a=Math.max(1,...e.push.days.map(n=>n.ok+n.failed+n.gone));return t`<section class="group first">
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
    ${e.push.tracked&&t`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${e.push.days.map(n=>{let o=n.ok+n.failed+n.gone;return t`<div class="ah-bar" key=${n.day} title=${`${n.ok} delivered, ${n.failed} failed, ${n.gone} expired`}>
          <span class="ah-n">${o||""}</span>
          <span class="ah-col" style=${`height:${o/a*100}%`}>
            ${n.gone>0&&t`<i class="g" style=${`flex:${n.gone}`}></i>`}${n.failed>0&&t`<i class="f" style=${`flex:${n.failed}`}></i>`}${n.ok>0&&t`<i class="o" style=${`flex:${n.ok}`}></i>`}
          </span>
          <span class="ah-d">${Oe(n.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${e.startup.list.length>0&&t`<${b} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${e.startup.list.map((n,o)=>t`<div class="row" key=${o}>
        <span class="row-ic" style="background:#FF9F0A">${U("zap")}</span>
        <span class="row-main"><span class="row-title">${n.message}</span><span class="row-sub">${n.device} · ${C(n.at)}</span></span>
      </div>`)}
    <//>`}
    ${e.storage?.largest?.length>0&&t`<${b} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(e.storage.cap/1e3)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${e.storage.largest.map(n=>t`<div class="row" key=${n.username}>
        <span class="row-main"><span class="row-title">@${n.username}</span><span class="row-sub">${Math.round(n.chars/1e3)} KB</span></span>
        <span class=${`row-detail ${n.pct>=70?"ah-warn":""}`}>${n.pct}%</span>
      </div>`)}
    <//>`}
  </section>`}var Ke=e=>e>=1048576?`${(e/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`;function _e({list:e}){let[s,a]=$(e),[n,o]=$(""),l=async()=>{o("new");try{let i=await oe();a([i.backup,...s]),P(15),w("Backup made")}catch(i){w(i.message)}o("")},p=async i=>{o(i.id);try{let m=await re(i.id),h=Uint8Array.from(atob(m.data),S=>S.charCodeAt(0)),k=URL.createObjectURL(new Blob([h],{type:"application/gzip"})),A=document.createElement("a");A.href=k,A.download=`renuvia-backup-${i.id}.json.gz`,document.body.appendChild(A),A.click(),A.remove(),setTimeout(()=>URL.revokeObjectURL(k),5e3),w("Backup saved")}catch(m){w(m.message)}o("")},c=s[0],r=!c||Date.now()-c.at>8*864e5;return t`<${b} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${s.length?s.map(i=>t`<div class="row" key=${i.id}>
      <span class="row-ic" style="background:#30D158">${U("ui:download")}</span>
      <span class="row-main"><span class="row-title">${C(i.at)}</span><span class="row-sub">${Ke(i.bytes)} · ${i.rows} rows · ${Y(i.at)}</span></span>
      <button class="link sm" disabled=${!!n} onClick=${()=>p(i)}>${n===i.id?"Saving…":"Save"}</button>
    </div>`):t`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${r?"#FF9F0A":"#8E8E93"}`}>${U(r?"ui:alert":"ui:plus")}</span>
      <span class="row-main"><span class="row-title">${r&&s.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!n} onClick=${l}>${n==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function Le({onDone:e}){let[s,a]=$(""),[n,o]=$(""),[l,p]=$(!1),[c,r]=$(""),i=async()=>{p(!0),r("");try{let h=await te();a(h.emailHint),P(10)}catch(h){r(h.message)}p(!1)},m=async(h=n)=>{if(!(h.length!==6||l)){p(!0),r("");try{await ne(h),P(20),w("Admin unlocked for 30 minutes"),e()}catch(k){r(k.message),o("")}p(!1)}};return t`<div class="admin-lock">
    <div class="wiz-emoji">${U("ui:key")}</div>
    <h2 class="auth-title center">${s?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${s?t`We sent a 6-digit code to <b class="wiz-em">${s}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${s?t`<${pe} email=${s} /><${ce} value=${n} onChange=${h=>{r(""),o(h)}} onComplete=${m} />
      <button class="link center-link" disabled=${l} onClick=${i}>Send a new code</button>`:t`<button class="btn btn-primary block" disabled=${l} onClick=${i}>${l?"Sending…":"Email Me a Code"}</button>`}
    ${c&&t`<p class="auth-err center">${c}</p>`}
  </div>`}function Je(e){ie(s=>t`<${qe} u=${e} close=${s} />`)}function qe({u:e,close:s}){let[a,n]=$(""),[o,l]=$(!1),p=async()=>{l(!0);try{let r=await ae(e.id);n(r.password),P(15)}catch(r){w(r.data?.adminCode?"Admin locked again. Close Admin and unlock it.":r.message)}l(!1)},c=async()=>{try{await navigator.clipboard.writeText(a),w("Copied")}catch{w(a)}};return t`
    <${le} title=${e.name} right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <${b}>
        <${u} title="Username" detail=${`@${e.username}`} />
        <${u} title="Email" detail=${e.email} />
        <${u} title="Joined" detail=${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${u} title="Last seen" detail=${Y(e.lastSeen)} />
        <${u} title="Logged in on" detail=${`${e.sessions} device${e.sessions===1?"":"s"}`} />
      <//>
      ${a?t`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${e.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${a}</div>
          <button class="btn btn-tinted block" onClick=${c}>Copy</button>
        </div>`:t`<button class="btn btn-danger block" disabled=${o} onClick=${p}>${o?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}var z=["base_month","base_year","plus_month","plus_year"],H={base:{month:649,year:5999},plus:{month:999,year:9999}},Q=249,Fe=e=>e*.015+20,Qe={base_month:90,base_year:85,plus_month:200,plus_year:185},Xe={base_month:.45,base_year:.225,plus_month:.225,plus_year:.1},Ze={too_expensive:"too expensive",unused:"didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"missing something",switched_service:"using something else",other:"something else",payment_failed:"card kept failing",none:"didn’t say"},v=e=>e==null?"–":`£${(e/100).toFixed(2)}`,B=e=>e==null?"–":`£${Math.round(e/100).toLocaleString("en-GB")}`,Ne=e=>e==null||!isFinite(e)?"–":`${Math.round(e*100)}%`,xe=e=>{let s=Math.round((Date.now()-e)/6e4);return s<60?`${Math.max(1,s)} min ago`:s<1440?`${Math.round(s/60)} hr ago`:s<2880?"Yesterday":`${Math.round(s/1440)} days ago`},es=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),[K,Z]=[e=>e.split("_")[0],e=>e.split("_")[1]],X=[{id:"overview",label:"Overview",icon:T.home()},{id:"members",label:"Members",icon:T.users()},{id:"money",label:"Money",icon:T.pound()},{id:"renu",label:"Renu",icon:T.sparkle()},{id:"health",label:"App health",icon:T.pulse()},{id:"emails",label:"Emails",icon:T.mail()},{id:"log",label:"Action log",icon:T.shield()},{id:"launch",label:"Launch check",icon:T.checks()},{id:"tools",label:"Tools",icon:T.cloud()}];function ys(){$e("Owner hub · Renuvia");let e=x()?.user||{},s=X.some(g=>g.id===location.hash.slice(1))?location.hash.slice(1):"overview",[a,n]=$(s),[o,l]=$(null),[p,c]=$(null),[r,i]=$(null),[m,h]=$(!1),[k,A]=$(""),S=async()=>{A("");try{let[g,J,Ue]=await Promise.all([se(),R("GET","/admin/money"),R("GET","/admin/hub")]);l(g),c(J),i(Ue),h(!1)}catch(g){g.data?.adminCode?h(!0):A(g.message||"Couldn’t load the hub. Try again.")}},d=ue();L(()=>{e.isAdmin&&d&&S()},[]);let y=g=>{n(g),history.replaceState(null,"",`#${g}`),window.scrollTo(0,0)},f=[{label:"Your Account",href:"/account"},{label:"Open the App",href:"/"},{label:"Sign Out",onClick:me}];if(!e.isAdmin)return t`<${W} brand="Renuvia" items=${[]} links=${f}><header class="web-head"><h1>Owner hub</h1>
      <p>This page is for Renuvia’s owner. Your own account is at <a href="/account">renuvia.app/account</a>.</p></header><//>`;if(!d)return t`<${W} brand="Owner hub" items=${[]} links=${f}><header class="web-head"><h1>Open this on a computer</h1>
      <p>The owner hub is made for a laptop or computer, so it doesn’t open on phones or iPads. Go to <b>renuvia.app/admin</b> on your laptop.</p></header><//>`;let D=X.find(g=>g.id===a)?.label,M;return m?M=t`<div class="web-narrow card web-card"><${Le} onDone=${S} /></div>`:k?M=t`<div class="web-narrow"><p class="auth-err">${k}</p><button type="button" class="btn btn-primary web-btn" onClick=${S}>Try Again</button></div>`:!o||!p||!r?M=t`<div class="web-narrow"><${N} rows=${6} /></div>`:a==="overview"?M=t`<${as} d=${o} m=${p} h=${r} />`:M=(J=>t`<div class="web-narrow admin">${J}</div>`)({members:t`<${De} list=${r.nearLimit} full /><${Ae} users=${o.users} /><${Re} list=${o.reports||[]} />`,money:t`<${ge} m=${p} />`,renu:o.renu?t`<${Me} r=${o.renu} />`:t`<p class="web-muted">Nothing yet.</p>`,health:t`<${Pe} h=${o.health} /><${Te} versions=${o.versions||[]} errors=${o.errors||[]} />`,emails:t`<${Ee} mail=${o.mail} /><${we} />`,log:t`<${ve} />`,launch:t`<${ke} />`,tools:t`<${Se} close=${()=>{}} /><${Ce} /><${_e} list=${o.backups||[]} />
        ${o.tester&&t`<button type="button" class="btn web-btn web-btn-soft" onClick=${fe}>Start My Billing Test Again</button>`}`}[a]),t`<${W} brand="Owner hub" items=${X} current=${a} pick=${y} links=${f}>
    <header class="web-head spread">
      <div><h1>${D}</h1>${a==="overview"&&t`<p>Worked out from your real members, payments and Renu use. Estimates say so.</p>`}</div>
      ${!m&&t`<button type="button" class="btn web-btn web-btn-soft" onClick=${()=>{P(),l(null),S()}}>Refresh</button>`}
    </header>
    ${M}
  <//>`}function Be(e,{scale:s=1,vat:a=!1,renuUsd:n=null,rate:o=1.3,price:l=null}={}){let p=Z(e)==="year",c=l??H[K(e)][Z(e)],r=p?c/12:c,i=Fe(c)*s/(p?12:1),m=a?r/6:0,h=n==null?null:n*100/o;return{month:r,stripe:i,tax:m,renu:h,profit:r-i-m-(h||0)}}var ss=()=>{let[e,s]=$(()=>{try{return localStorage.getItem("renuvia.hub.vat")==="1"}catch{return!1}});return[e,a=>{s(a);try{localStorage.setItem("renuvia.hub.vat",a?"1":"0")}catch{}}]};function as({d:e,m:s,h:a}){let[n,o]=ss(),l=a.stripeFees?.payments?a.stripeFees.scale:1,p=s.renu?.perMessage,c=z.map(d=>{let y=s.plans[d]||0,f=Be(d,{scale:l,vat:n,renuUsd:s.byPlan?.[d]?s.byPlan[d].avg:null});return{k:d,n:y,...f,total:y*f.profit}}),r={month:Q,stripe:Fe(Q)*l,tax:n?Q/6:0,renu:p==null?null:p*100*100/1.3};r.profit=r.month-r.stripe-r.tax-(r.renu||0);let i=s.topups?.n||0,m=d=>c.reduce((y,f)=>y+f.n*(f[d]||0),0)+i*(r[d]||0),h=m("month"),k=h?[["Profit",m("profit"),"p"],["Renu",m("renu"),"r"],["Stripe",m("stripe"),"s"],["VAT",m("tax"),"v"]]:null,A=(s.plans.base_month||0)+(s.plans.base_year||0),S=s.trials;return t`<div class="web-stack">
    <div class="web-tiles">
      <${I} label="Monthly revenue" value=${B(s.mrr)} note="Yearly plans as a twelfth" />
      <${I} label="Members paying" value=${s.paying} note=${`${A} Renuvia · ${s.paying-A} Plus`} />
      <${I} label="In free trial" value=${S?S.running:"–"} note=${a.trials?`${a.trials.week} end this week`:"Once paid plans start"} />
      <${I} label="Trials that pay" value=${Ne(S?.rate)} note=${S?`${S.converted} of ${S.ended} ended trials`:"Once paid plans start"} />
      <${I} label="Left this month" value=${s.left30} note=${`${Ne(s.churn)} of members`} />
      <${I} label="Average per member" value=${s.paying?v(s.mrr/s.paying):"–"} note="A month" />
    </div>

    <section class="card web-card" aria-labelledby="h-profit">
      <div class="web-card-h spread"><h2 id="h-profit">Profit per plan</h2><span class="web-switch"><span class="web-muted" aria-hidden="true">Take off VAT</span><${de} on=${n} onChange=${o} label="Take off VAT" /></span></div>
      <p class="web-muted small">Per member, each month (yearly plans spread over 12). Stripe: ${a.stripeFees?.payments?`scaled to your real fees, ${v(a.stripeFees.fees)} on ${a.stripeFees.payments} payments in 30 days`:"the standard UK card fee, 1.5% + 20p, until there are real payments"}. Renu: what each plan’s members actually cost in the last 30 days, at $1.30 to £1.</p>
      <div class="web-table-box"><table class="web-table">
        <thead><tr><th>Plan</th><th class="num">Price</th><th class="num">VAT</th><th class="num">Stripe</th><th class="num">Renu</th><th class="num">Profit each</th><th class="num">Members</th><th class="num">Profit a month</th></tr></thead>
        <tbody>
          ${c.map(d=>t`<tr key=${d.k}><td>${O[d.k]}</td><td class="num">${v(d.month)}</td><td class="num">${v(d.tax)}</td><td class="num">${v(d.stripe)}</td>
            <td class="num">${d.renu==null?"–":v(d.renu)}</td><td class="num b">${v(d.profit)}</td><td class="num">${d.n}</td><td class="num b">${B(d.total)}</td></tr>`)}
          <tr><td>Top-up (100 messages)</td><td class="num">${v(r.month)}</td><td class="num">${v(r.tax)}</td><td class="num">${v(r.stripe)}</td><td class="num">${r.renu==null?"–":v(r.renu)}</td>
            <td class="num b">${v(r.profit)}</td><td class="num">${i} sold</td><td class="num b">${B(i*r.profit)}</td></tr>
        </tbody>
      </table></div>
      <p class="web-muted small">${n?"VAT is taken off as a sixth of each price (20% included).":"VAT is £0 while you aren’t VAT-registered. Switch on Take off VAT once you are."} “–” means no use to go on yet: the profit leaves Renu out.</p>
    </section>

    <div class="web-grid2">
      <section class="card web-card" aria-labelledby="h-pound">
        <h2 id="h-pound">Where each £1 goes</h2>
        ${k?t`
          <div class="web-split" role="img" aria-label=${`Of each pound: ${k.map(([d,y])=>`${Math.round(y/h*100)}p ${d}`).join(", ")}`}>
            ${k.filter(([,d])=>d>0).map(([d,y,f])=>t`<i key=${d} class=${f} style=${`flex:${y}`}></i>`)}</div>
          <dl class="web-split-l">${k.map(([d,y,f])=>t`<div key=${d}><dt><i class=${f}></i>${d}</dt><dd>${Math.round(y/h*100)}p</dd></div>`)}</dl>`:t`<p class="web-muted">Shows once someone’s paying.</p>`}
      </section>
      <${ns} m=${s} h=${a} />
    </div>

    <${os} m=${s} vat=${n} scale=${l} />

    <div class="web-grid2">
      <${rs} m=${s} h=${a} />
      <section class="card web-card" aria-labelledby="h-feed">
        <h2 id="h-feed">Activity</h2>
        ${a.feed.length?t`<ul class="web-feed">${a.feed.map((d,y)=>t`<li key=${y}><span>${ts(d)}</span><span class="web-muted">${xe(d.at)}</span></li>`)}</ul>`:t`<p class="web-muted">Nothing in the last two weeks.</p>`}
      </section>
    </div>
  </div>`}var I=({label:e,value:s,note:a})=>t`<div class="card web-tile"><span>${e}</span><b>${s}</b><small>${a}</small></div>`,_=e=>e?`@${e}`:"A deleted account";function ts(e){return e.kind==="joined"?`New sign-up: ${_(e.username)}`:e.kind==="started"?`${_(e.username)} started ${O[e.plan]||"a plan"}`:e.kind==="failed"?`${_(e.username)}’s payment failed`:e.kind==="cancelled"?`${_(e.username)} cancelled: ${Ze[e.reason]||e.reason}`:e.kind==="refund"?`${_(e.username)} was refunded ${v(e.pence)}`:e.kind==="topup"?`${_(e.username)} bought 100 more messages`:e.kind}function De({list:e,full:s=!1}){let a=s?e:e.slice(0,4);return s&&!e.length?t`<section class="card web-card"><h2>Near their Renu limit</h2><p class="web-muted">Nobody is close to their limit.</p></section>`:a.map((n,o)=>t`<div key=${`n${o}`} class="web-alert"><i class="warn"></i><div>
    <b>${_(n.username)} is near their hidden Renu limit</b>
    <span>${E(n.cost)} of $${n.cap.toFixed(2)} in 30 days on ${n.plan==="trial"?"the free trial":O[n.plan]}.${n.plan.startsWith("base")?" They may want Plus.":""}</span></div></div>`)}function ns({m:e,h:s}){let a=Object.entries(s.trend||{}).filter(([,o])=>o.before>0&&o.now>o.before*1.1),n=s.nearLimit.length||a.length||e.pastDue;return t`<section class="card web-card" aria-labelledby="h-look">
    <h2 id="h-look">Needs a look</h2>
    ${!n&&t`<p class="web-muted">Nothing needs a look.</p>`}
    ${e.pastDue>0&&t`<div class="web-alert"><i class="warn"></i><div><b>${e.pastDue} ${e.pastDue===1?"payment":"payments"} failed</b><span>Stripe is retrying. They got the card-problem notice.</span></div></div>`}
    <${De} list=${s.nearLimit} />
    ${s.nearLimit.length>4&&t`<p class="web-muted small">And ${s.nearLimit.length-4} more under Members.</p>`}
    ${a.map(([o,l])=>t`<div key=${o} class="web-alert"><i></i><div><b>Profit per ${O[o]} member is falling</b>
      <span>Renu cost per member went from ${E(l.before)} to ${E(l.now)} a month.</span></div></div>`)}
  </section>`}function os({m:e,vat:s,scale:a}){let n=e.paying>0,o={members:n?e.paying:100,base:649,plus:999,cents:e.renu?.perMessage?Math.round(e.renu.perMessage*1e4)/100:1.24,rate:1.3},[l,p]=$(o),c=Object.fromEntries(z.map(d=>[d,n?(e.plans[d]||0)/e.paying:Xe[d]])),r=Object.fromEntries(z.map(d=>[d,e.byPlan?.[d]?.avgMessages||Qe[d]])),i=d=>z.reduce((y,f)=>{let D=d.members*c[f],M=f==="base_month"?d.base:f==="plus_month"?d.plus:null,g=Be(f,{scale:a,vat:s,renuUsd:r[f]*d.cents/100,rate:d.rate,price:M});return{rev:y.rev+D*g.month,profit:y.profit+D*g.profit}},{rev:0,profit:0}),m=i(o),h=i(l),k=h.profit-m.profit,A=d=>y=>p({...l,[d]:Number(y.target.value)}),S=[["members","Members",10,3e3,10,String(Math.round(l.members))],["base","Renuvia monthly price",299,1499,50,v(l.base)],["plus","Plus monthly price",499,1999,50,v(l.plus)],["cents","Renu cost per message",.2,4,.02,`${l.cents.toFixed(2)}¢`],["rate","Dollars per £1",1.1,1.5,.01,`$${l.rate.toFixed(2)}`]];return t`<section class="card web-card" aria-labelledby="h-whatif">
    <div class="web-card-h spread"><h2 id="h-whatif">What if</h2><button type="button" class="link" onClick=${()=>{P(),p(o)}}>Reset</button></div>
    <p class="web-muted small">${n?"Starts from today: your members, their mix of plans and how much they use Renu.":"An estimate: 100 members in a typical mix of plans, until people are paying."} Yearly prices stay as they are.</p>
    <div class="web-sliders">${S.map(([d,y,f,D,M,g])=>t`<label key=${d}>
      <span><span class="web-muted">${y}</span><b>${g}</b></span>
      <input type="range" min=${f} max=${D} step=${M} value=${l[d]} onInput=${A(d)} /></label>`)}</div>
    <div class="web-results">
      <div><span>Revenue a month</span><b>${B(h.rev)}</b></div>
      <div><span>Profit a month</span><b>${B(h.profit)}</b></div>
      <div><span>Against today</span><b>${k>=0?"+":"−"}${B(Math.abs(k))}</b></div>
    </div>
  </section>`}function rs({m:e,h:s}){let a=c=>Z(c)==="year"?H[K(c)].year/12:H[K(c)].month,n=s.ending.reduce((c,r)=>c+(H[K(r.plan)]?a(r.plan):0),0),o=e.paying?e.mrr/e.paying:0,l=s.trials&&e.trials?.rate!=null?s.trials.month*e.trials.rate*o:0,p=s.renewals.reduce((c,r)=>c+r.pence,0);return t`<section class="card web-card" aria-labelledby="h-soon">
    <h2 id="h-soon">Coming up</h2>
    <dl class="web-dl wide">
      <dt>Expected next month</dt><dd>${B(e.mrr-n+l)}</dd>
      <dt>Trials ending this week</dt><dd>${s.trials?s.trials.week:"–"}</dd>
      <dt>Yearly renewals in 30 days</dt><dd>${s.renewals.length}${s.renewals.length?` · ${v(p)}`:""}</dd>
      <dt>Plans set to end</dt><dd>${s.ending.length}</dd>
    </dl>
    ${s.renewals.length>0&&t`<p class="web-muted small">Renewing: ${s.renewals.slice(0,6).map(c=>`${_(c.username)} on ${es(c.at)}`).join(", ")}${s.renewals.length>6?"…":""}</p>`}
    <p class="web-muted small">Forecast: this month’s members, less plans set to end, plus trials ending in 30 days at your trial-to-paid rate. An estimate.</p>
  </section>`}export{ys as Hub};
