/*r1*/
import{d as Y,f as K}from"./c-AGXPBGJC.js";import{m as D}from"./c-KWZD4ONF.js";import{L as I,M as j,N as G,O as W,P as _,Q as z,f as B,s as U}from"./c-EIEP73QQ.js";import{d as A}from"./c-KDZGUY6L.js";import{Aa as R,Ca as f,Ga as T,Ja as M,Na as d,Oa as l,Ta as h,Ua as H,b as p,c as F,f as t}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var E=e=>{if(!e)return"never";let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"just now";if(a<60)return`${a} min ago`;let s=Math.floor(a/60);if(s<24)return`${s} hr${s===1?"":"s"} ago`;let n=Math.floor(s/24);return`${n} day${n===1?"":"s"} ago`},S=e=>new Date(e).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),Z={delivered:"Delivered",requests:"Sent",opened:"Opened",clicks:"Clicked",softBounces:"Soft bounce",hardBounces:"Bounced",blocked:"Blocked",spam:"Marked spam",error:"Error",deferred:"Delayed",invalid:"Invalid address"};function be(){T(e=>t`<${X} close=${e} />`,{tall:!0})}function b(e,a){R(),T(s=>t`<${M} title=${e} right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body admin-page">${a(s)}</div>`,{tall:!0})}var N=e=>e==null?"–":`£${(e/100).toFixed(e>=1e5?0:2)}`,g="#8E8E93";function X({close:e}){let[a,s]=p(null),[n,o]=p(null),[c,u]=p(""),[m,r]=p(!1),i=async()=>{u("");try{let[v,O]=await Promise.all([I(),B("GET","/admin/money").catch(()=>null)]);s(v),o(O),r(!1)}catch(v){v.data?.adminCode?r(!0):u(v.message)}};F(()=>{i()},[]);let y=a?.health,$=y&&!y.issues.length,k=a?.backups?.[0];return t`
    <${M} title="Admin" left=${t`<button class="link" onClick=${i}>Refresh</button>`} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body admin">
      ${m&&t`<${de} onDone=${i} />`}
      ${c&&t`<p class="auth-err center">${c}</p>`}
      ${!a&&!c&&!m&&t`<${H} rows=${4} avatar />`}
      ${a&&t`
        <button class=${`card admin-status tap ${$?"ok":"warn"}`} onClick=${()=>b("Health",()=>t`<${re} h=${y} />`)}>
          <span class="admin-dot"></span>
          <span class="row-main"><span class="row-title">${$?"All good":"Needs a look"}</span>
            <span class="row-sub">${$?"The app is starting for people and notifications are getting through.":y.issues.join(" · ")}</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>

        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">Active today</span><b>${y.active.day}</b><span class="tile-u">${y.active.week} this week</span></div>
          <div class="tile"><span class="tile-k">Accounts</span><b>${a.users.length}</b><span class="tile-u">of ${a.maxUsers} spaces</span></div>
          <div class="tile"><span class="tile-k">Paying</span><b>${n?n.paying:"–"}</b><span class="tile-u">${n?`${N(n.mrr)} a month`:"not set up"}</span></div>
          <div class=${`tile ${a.errorsToday?"warn":""}`}><span class="tile-k">Errors</span><b>${a.errorsToday??0}</b><span class="tile-u">last 24 hours</span></div>
        </div>

        <${d} header="Business">
          <${l} icon=${f.pound()} tint=${g} title="Money" detail=${n?`${N(n.mrr)}/mo`:""} chevron onClick=${()=>b("Money",()=>t`<${x} m=${n} />`)} />
          ${a.renu&&t`<${l} icon=${f.sparkle()} tint=${g} title="Renu" detail=${a.renu.today?`${C(a.renu.today.spent)} today`:""} chevron onClick=${()=>b("Renu",()=>t`<${ie} r=${a.renu} />`)} />`}
        <//>

        <${d} header="People">
          <${l} icon=${f.users()} tint=${g} title="Accounts" detail=${a.users.length} chevron onClick=${()=>b("Accounts",()=>t`<${ee} users=${a.users} />`)} />
          <${l} icon=${f.alert()} tint=${g} title="Reports" detail=${a.reports?.length||"None"} chevron onClick=${()=>b("Reports",()=>t`<${se} list=${a.reports||[]} />`)} />
        <//>

        <${d} header="App">
          <${l} icon=${f.pulse()} tint=${g} title="Errors" detail=${a.errorsToday?`${a.errorsToday} today`:"None today"} chevron onClick=${()=>b("Errors",()=>t`<${ae} versions=${a.versions||[]} errors=${a.errors||[]} />`)} />
          <${l} icon=${f.mail()} tint=${g} title="Emails" sub=${`Codes ${a.emailCodes?"on":"off"} · bot check ${a.turnstile?"on":"off"}`} chevron onClick=${()=>b("Emails",()=>t`<${te} mail=${a.mail} />`)} />
          <${l} icon=${f.cloud()} tint=${g} title="Backups" detail=${k?E(k.at):"None yet"} chevron onClick=${()=>b("Backups",()=>t`<${ce} list=${a.backups||[]} />`)} />
        <//>

        <${d} header="Tools">
          <${l} icon=${f.undo()} tint=${g} title="Refund calculator" chevron onClick=${()=>b("Refund calculator",()=>t`<${ne} />`)} />
          ${a.tester&&t`<${l} icon=${f.refresh()} tint=${g} title="Start my billing test again" sub="Cancels your test plan and starts a fresh trial" chevron onClick=${q} />`}
        <//>`}
    </div>`}function q(){D({title:"Start again?",text:"Your test plan is cancelled straight away in Stripe’s sandbox, your top-ups and offers are cleared, and a fresh 7-day trial with 25 Renu messages starts now. Only works for billing testers.",confirm:"Start Again",onConfirm:async()=>{try{await B("POST","/admin/reset-test",{});try{Object.keys(localStorage).filter(e=>e==="renuOffer"||e.startsWith("renuvia.renuWarn")||e==="renuvia.yearlyOffer").forEach(e=>localStorage.removeItem(e))}catch{}await U().catch(()=>null),(await import("./c-74SNA47E.js")).loadBilling(),h("Fresh trial started")}catch(e){h(e.message)}}})}var J={base_month:"Renuvia monthly",base_year:"Renuvia yearly",plus_month:"Plus monthly",plus_year:"Plus yearly"};function x({m:e}){if(!e)return t`<p class="muted center">Couldn’t load the money figures. Refresh Admin and try again.</p>`;let a=e.trials;return t`
    <div class="card admin-hero">
      <span class="tile-k">Coming in each month</span>
      <b>${N(e.mrr)}</b>
      <span class="tile-u">${e.paying} paying ${e.paying===1?"member":"members"} · yearly plans counted as a twelfth · VAT included</span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Trials to plans</span><b>${a?.rate==null?"–":L(a.rate)}</b><span class="tile-u">${a?`${a.converted} of ${a.ended} ended trials · ${a.running} running`:"from BILLING_START"}</span></div>
      <div class=${`tile ${e.churn>.1?"warn":""}`}><span class="tile-k">Left (30 days)</span><b>${e.left30}</b><span class="tile-u">${e.ending} more ending at renewal</span></div>
      <div class="tile"><span class="tile-k">Renu per member</span><b>${e.renu.perPayer==null?"–":C(e.renu.perPayer)}</b><span class="tile-u">30 days · ${e.renu.perMessage==null?"–":C(e.renu.perMessage)} a message</span></div>
      <div class="tile"><span class="tile-k">Top-ups (30 days)</span><b>${e.topups.n}</b><span class="tile-u">${N(e.topups.pence)}</span></div>
    </div>
    <${d} header="Plans" footer=${e.billingOn?"":`Paid plans are only on for billing testers (${e.testers.map(s=>`@${s}`).join(", ")||"none"}) until BILLING_ON is set.`}>
      ${Object.keys(J).map(s=>t`<${l} key=${s} title=${J[s]} detail=${e.plans[s]||0} />`)}
      ${e.pastDue>0&&t`<${l} title="Card problems" sub="Stripe is retrying their payment" detail=${e.pastDue} />`}
    <//>`}function ee({users:e}){return t`<${d} footer="Tap someone to reset their password if they’re locked out.">
    ${e.map(a=>t`<${l} key=${a.id} icon=${(a.name||"?")[0]} iconBg="#3B9BFF" title=${`${a.name} · @${a.username}`}
      sub=${`Seen ${E(a.lastSeen)} · ${a.devices} notif. device${a.devices===1?"":"s"} · ${a.buddies} buddies`} chevron onClick=${()=>pe(a)} />`)}
  <//>`}function se({list:e}){return e.length?t`<${d} footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
    ${e.map((a,s)=>t`<${l} key=${s} title=${`@${a.reported} · ${a.reason}`} sub=${`From @${a.reporter} · ${S(a.at)}${a.note?` · “${a.note}”`:""}`} />`)}
  <//>`:t`<p class="muted center">No reports. Good.</p>`}function ae({versions:e,errors:a}){return t`
    ${e.length>0&&t`<${d} header="By app version (7 days)" footer="Newest release first. Lots of errors from several people on a new version means that update broke something.">
      ${e.map((s,n)=>{let o=n===0&&(s.people>=3||s.startup>=2);return t`<${l} key=${s.version} title=${`${s.version.replace(/^(?:novum|renuvia)-/,"")} · ${s.n} error${s.n===1?"":"s"}`}
          sub=${`${s.people||"No"} ${s.people===1?"person":"people"}${s.startup?` · ${s.startup} startup`:""}${s.top?` · ${s.top}`:""} · last ${E(s.last)}`}
          detail=${o?"Check":""} />`})}
    <//>`}
    <${d} header="Latest (14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
      ${a.length?a.map((s,n)=>t`<${l} key=${n} title=${s.message} sub=${`${s.side==="server"?"Server":"App"} · ${s.place||"?"} · ${S(s.at)}`} />`):t`<${l} sub="No errors. Good." />`}
    <//>`}function te({mail:e}){return t`<${d} header="Last 7 days" footer="Codes are hidden. If someone says a code never came, look for their address here.">
    ${e.length?e.map((a,s)=>t`<${l} key=${s} title=${`${Z[a.event]||a.event} · ${a.to}`} sub=${`${S(a.at)} · ${a.subject}`} />`):t`<${l} sub="No emails in the last week." />`}
  <//>`}var w=e=>`£${(e/100).toFixed(2)}`,P=e=>`${Math.round(e*100)}%`;function ne(){let[e,a]=p(""),[s,n]=p(null),[o,c]=p(!1),u=async r=>{if(r?.preventDefault(),!(!e.trim()||o)){c(!0),n(null);try{n(await B("GET",`/admin/refund-quote?u=${encodeURIComponent(e.trim())}`))}catch(i){n({error:i.message})}c(!1)}},m=r=>D({title:"Refund and end plan?",text:`@${r.username} gets ${w(r.refund)} back on the card they paid with, and their plan ends now. This can’t be undone.`,confirm:r.refund?`Refund ${w(r.refund)}`:"End Plan",onConfirm:async()=>{c(!0);try{let i=await B("POST","/admin/refund",{u:r.username,amount:r.refund,confirm:!0});h(`Refunded ${w(i.refunded)} to @${i.username}`),n(null),a("")}catch(i){h(i.message),i.data?.quote&&n({...i.data.quote,username:r.username})}c(!1)}});return t`<${d} header="Refund calculator" footer="For someone who cancels within 14 days of first subscribing. Refund sends the amount back to their card through Stripe and ends their plan. Renewals have no 14-day right. Members can also do this themselves once, in Subscription.">
    <form class="row refund-form" onSubmit=${u}>
      <input class="refund-in" placeholder="Username or email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${e} onInput=${r=>a(r.target.value)} aria-label="Username or email" />
      <button class="btn btn-tinted sm" type="submit" disabled=${o||!e.trim()}>${o?"Working…":"Work It Out"}</button>
    </form>
    ${s?.error&&t`<div class="row"><span class="row-main"><span class="row-sub err">${s.error}</span></span></div>`}
    ${s?.none&&t`<div class="row"><span class="row-main"><span class="row-sub">${s.reason}</span></span></div>`}
    ${s&&!s.error&&!s.none&&t`
      <${l} title=${`@${s.username} · ${s.plan}, ${s.interval==="year"?"yearly":"monthly"}`} sub=${`Paid ${w(s.paid)} on ${S(s.paidAt)} · invoice ${s.invoice}`} />
      <${l} title="Within the 14 days?" detail=${s.coolingOff?"Yes":"No"} sub=${`Subscribed ${S(s.started)}`} />
      <${l} title="Time used" detail=${P(s.timeShare)} sub=${`${s.daysUsed} of ${s.periodDays} days`} />
      <${l} title="Renu used" detail=${P(s.renuShare)} sub=${`${s.used} of ${s.allowance} messages since paying`} />
      <div class="row refund-total ${s.coolingOff?"":"muted"}"><span class="row-main"><span class="row-title">${s.coolingOff?"Refund":"No refund owed"}</span>
        <span class="row-sub">${s.coolingOff?`Keeps ${w(s.keep)} for the larger share (${P(Math.max(s.timeShare,s.renuShare))})`:"Outside the 14 days: cancelling stops renewals only"}</span></span>
        <b>${s.coolingOff?w(s.refund):"–"}</b></div>
      ${s.coolingOff&&s.status!=="canceled"&&t`<div class="row"><button class="btn btn-danger block" disabled=${o} onClick=${()=>m(s)}>${s.refund?`Refund ${w(s.refund)} and End Their Plan`:"End Their Plan Now"}</button></div>`}`}
  <//>`}var C=e=>e>=1?`$${e.toFixed(2)}`:e>=.01?`${(e*100).toFixed(1)}¢`:e>0?`${(e*100).toFixed(2)}¢`:"$0",V=e=>e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${Math.round(e/1e3)}k`:String(e),oe={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function ie({r:e}){if(!e.tracked)return t`<${d} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let a=Math.max(...e.days.map(o=>o.cost),1e-6),s=e.votes,n=s.up+s.down;return t`<${d} header="Renu (7 days)" footer=${`Estimated at Claude’s list prices for the model that wrote each reply. “From cache” is chat Renu had already read, at a small fraction of the price. ${e.total.reused?`${e.total.reused} retr${e.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    ${e.today&&t`<div class=${`card pad ru-today ${e.today.spent>=e.today.cap*.8?"warn":""}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${C(e.today.spent)} of $${e.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100,e.today.spent/e.today.cap*100)}%`}></i></div>
      <span class="tile-u">${e.today.spent>=e.today.cap?"Limit reached: Renu is resting until midnight UTC.":`Renu rests for everyone at $${e.today.cap} (RENU_DAILY_USD). Each person can send ${e.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${C(e.total.cost)}</b><span class="tile-u">${C(e.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${e.total.replies}</b><span class="tile-u">from ${e.people} ${e.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${e.cacheShare==null?"–":L(e.cacheShare)}</b><span class="tile-u">of ${V(e.total.input+e.total.cached+e.total.written)} tokens in · ${V(e.total.output)} out</span></div>
      <div class="tile ${n&&s.down/n>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${n?L(s.up/n):"–"}</b><span class="tile-u">${n?`${s.up} up · ${s.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${e.days.map(o=>t`<div class="ru-bar" key=${o.day} title=${`${o.replies} replies, ${C(o.cost)}`}>
        <span class="ru-n">${o.replies||""}</span><span class="ru-col" style=${`height:${o.cost/a*100}%`}></span><span class="ru-d">${Q(o.day)}</span></div>`)}</div>
      ${s.down>0&&t`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(s.reasons).filter(([,o])=>o).map(([o,c])=>t`<span key=${o}>${oe[o]} <b>${c}</b></span>`)}
          ${s.down-Object.values(s.reasons).reduce((o,c)=>o+c,0)>0&&t`<span>No reason <b>${s.down-Object.values(s.reasons).reduce((o,c)=>o+c,0)}</b></span>`}</div>`}
    </div>
  <//>`}var L=e=>e==null?"–":`${Math.round(e*100)}%`,Q=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function re({h:e}){let a=!e.issues.length,s=Math.max(1,...e.push.days.map(n=>n.ok+n.failed+n.gone));return t`<section class="group first">
    <div class="ah-status ${a?"ok":"warn"}">
      <span class="ah-ic">${A(a?"ui:check":"ui:alert")}</span>
      <span class="row-main"><b>${a?"All good":"Needs a look"}</b>
        <span>${a?"No startup problems today and notifications are getting through.":e.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Active</span><b>${e.active.day}</b><span class="tile-u">today · ${e.active.week} this week · ${e.active.month} this month</span></div>
      <div class="tile ${e.push.rate!=null&&e.push.rate<.9?"warn":""}"><span class="tile-k">Delivered</span><b>${L(e.push.rate)}</b><span class="tile-u">${e.push.tracked?`${e.push.ok} of ${e.push.ok+e.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${e.startup.day?"warn":""}"><span class="tile-k">Startup problems</span><b>${e.startup.day}</b><span class="tile-u">today · ${e.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">Phones</span><b>${e.devices.total}</b><span class="tile-u">with notifications, ${e.devices.people} people</span></div>
    </div>
    ${e.push.tracked&&t`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${e.push.days.map(n=>{let o=n.ok+n.failed+n.gone;return t`<div class="ah-bar" key=${n.day} title=${`${n.ok} delivered, ${n.failed} failed, ${n.gone} expired`}>
          <span class="ah-n">${o||""}</span>
          <span class="ah-col" style=${`height:${o/s*100}%`}>
            ${n.gone>0&&t`<i class="g" style=${`flex:${n.gone}`}></i>`}${n.failed>0&&t`<i class="f" style=${`flex:${n.failed}`}></i>`}${n.ok>0&&t`<i class="o" style=${`flex:${n.ok}`}></i>`}
          </span>
          <span class="ah-d">${Q(n.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${e.startup.list.length>0&&t`<${d} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${e.startup.list.map((n,o)=>t`<div class="row" key=${o}>
        <span class="row-ic" style="background:#FF9F0A">${A("zap")}</span>
        <span class="row-main"><span class="row-title">${n.message}</span><span class="row-sub">${n.device} · ${S(n.at)}</span></span>
      </div>`)}
    <//>`}
    ${e.storage?.largest?.length>0&&t`<${d} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(e.storage.cap/1e3)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${e.storage.largest.map(n=>t`<div class="row" key=${n.username}>
        <span class="row-main"><span class="row-title">@${n.username}</span><span class="row-sub">${Math.round(n.chars/1e3)} KB</span></span>
        <span class=${`row-detail ${n.pct>=70?"ah-warn":""}`}>${n.pct}%</span>
      </div>`)}
    <//>`}
  </section>`}var le=e=>e>=1048576?`${(e/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`;function ce({list:e}){let[a,s]=p(e),[n,o]=p(""),c=async()=>{o("new");try{let i=await _();s([i.backup,...a]),R(15),h("Backup made")}catch(i){h(i.message)}o("")},u=async i=>{o(i.id);try{let y=await z(i.id),$=Uint8Array.from(atob(y.data),O=>O.charCodeAt(0)),k=URL.createObjectURL(new Blob([$],{type:"application/gzip"})),v=document.createElement("a");v.href=k,v.download=`renuvia-backup-${i.id}.json.gz`,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(k),5e3),h("Backup saved")}catch(y){h(y.message)}o("")},m=a[0],r=!m||Date.now()-m.at>8*864e5;return t`<${d} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${a.length?a.map(i=>t`<div class="row" key=${i.id}>
      <span class="row-ic" style="background:#30D158">${A("ui:download")}</span>
      <span class="row-main"><span class="row-title">${S(i.at)}</span><span class="row-sub">${le(i.bytes)} · ${i.rows} rows · ${E(i.at)}</span></span>
      <button class="link sm" disabled=${!!n} onClick=${()=>u(i)}>${n===i.id?"Saving…":"Save"}</button>
    </div>`):t`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${r?"#FF9F0A":"#8E8E93"}`}>${A(r?"ui:alert":"ui:plus")}</span>
      <span class="row-main"><span class="row-title">${r&&a.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!n} onClick=${c}>${n==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function de({onDone:e}){let[a,s]=p(""),[n,o]=p(""),[c,u]=p(!1),[m,r]=p(""),i=async()=>{u(!0),r("");try{let $=await G();s($.emailHint),R(10)}catch($){r($.message)}u(!1)},y=async($=n)=>{if(!($.length!==6||c)){u(!0),r("");try{await W($),R(20),h("Admin unlocked for 30 minutes"),e()}catch(k){r(k.message),o("")}u(!1)}};return t`<div class="admin-lock">
    <div class="wiz-emoji">${A("ui:key")}</div>
    <h2 class="auth-title center">${a?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${a?t`We sent a 6-digit code to <b class="wiz-em">${a}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${a?t`<${K} email=${a} /><${Y} value=${n} onChange=${$=>{r(""),o($)}} onComplete=${y} />
      <button class="link center-link" disabled=${c} onClick=${i}>Send a new code</button>`:t`<button class="btn btn-primary block" disabled=${c} onClick=${i}>${c?"Sending…":"Email Me a Code"}</button>`}
    ${m&&t`<p class="auth-err center">${m}</p>`}
  </div>`}function pe(e){T(a=>t`<${$e} u=${e} close=${a} />`)}function $e({u:e,close:a}){let[s,n]=p(""),[o,c]=p(!1),u=async()=>{c(!0);try{let r=await j(e.id);n(r.password),R(15)}catch(r){h(r.data?.adminCode?"Admin locked again. Close Admin and unlock it.":r.message)}c(!1)},m=async()=>{try{await navigator.clipboard.writeText(s),h("Copied")}catch{h(s)}};return t`
    <${M} title=${e.name} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <${d}>
        <${l} title="Username" detail=${`@${e.username}`} />
        <${l} title="Email" detail=${e.email} />
        <${l} title="Joined" detail=${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${l} title="Last seen" detail=${E(e.lastSeen)} />
        <${l} title="Logged in on" detail=${`${e.sessions} device${e.sessions===1?"":"s"}`} />
      <//>
      ${s?t`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${e.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${s}</div>
          <button class="btn btn-tinted block" onClick=${m}>Copy</button>
        </div>`:t`<button class="btn btn-danger block" disabled=${o} onClick=${u}>${o?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}export{ie as RenuUsage,be as openAdmin};
