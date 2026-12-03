/*r1*/
import{d as I,f as z}from"./c-AGXPBGJC.js";import"./c-KWZD4ONF.js";import{L as M,M as O,N as U,O as T,P as L,Q as N,f as D}from"./c-EIEP73QQ.js";import{d as v}from"./c-KDZGUY6L.js";import{Aa as w,Ga as A,Ja as R,Na as p,Oa as u,Ta as h,Ua as j,b as c,c as E,f as n}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var S=s=>{if(!s)return"never";let o=Math.floor((Date.now()-s)/6e4);if(o<2)return"just now";if(o<60)return`${o} min ago`;let a=Math.floor(o/60);if(a<24)return`${a} hr${a===1?"":"s"} ago`;let t=Math.floor(a/24);return`${t} day${t===1?"":"s"} ago`},f=s=>new Date(s).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),H={delivered:"Delivered",requests:"Sent",opened:"Opened",clicks:"Clicked",softBounces:"Soft bounce",hardBounces:"Bounced",blocked:"Blocked",spam:"Marked spam",error:"Error",deferred:"Delayed",invalid:"Invalid address"};function rs(){A(s=>n`<${K} close=${s} />`,{tall:!0})}function K({close:s}){let[o,a]=c(null),[t,i]=c(""),[l,$]=c(!1),d=async()=>{i("");try{a(await M()),$(!1)}catch(e){e.data?.adminCode?$(!0):i(e.message)}};return E(()=>{d()},[]),n`
    <${R} title="Admin" left=${n`<button class="link" onClick=${d}>Refresh</button>`} right=${n`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      ${l&&n`<${Z} onDone=${d} />`}
      ${t&&n`<p class="auth-err center">${t}</p>`}
      ${!o&&!t&&!l&&n`<${j} rows=${4} avatar />`}
      ${o&&n`
        ${o.health&&n`<${J} h=${o.health} />`}
        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">Accounts</span><b>${o.users.length}/${o.maxUsers}</b><span class="tile-u">spaces used</span></div>
          <div class="tile"><span class="tile-k">Email codes</span><b>${o.emailCodes?"On":"Off"}</b><span class="tile-u">Brevo</span></div>
          <div class="tile"><span class="tile-k">Bot check</span><b>${o.turnstile?"On":"Off"}</b><span class="tile-u">Turnstile</span></div>
          <div class="tile ${o.errorsToday?"warn":""}"><span class="tile-k">Errors</span><b>${o.errorsToday??0}</b><span class="tile-u">in the last 24 hours</span></div>
          <div class="tile"><span class="tile-k">Reports</span><b>${o.reports?.length??0}</b><span class="tile-u">to look at</span></div>
        </div>

        <${p} header="People" footer="Tap someone to reset their password if they’re locked out.">
          ${o.users.map(e=>n`<${u} key=${e.id} icon=${(e.name||"?")[0]} iconBg="#3B9BFF" title=${`${e.name} · @${e.username}`}
            sub=${`Seen ${S(e.lastSeen)} · ${e.devices} notif. device${e.devices===1?"":"s"} · ${e.buddies} buddies`} chevron onClick=${()=>X(e)} />`)}
        <//>

        ${o.reports?.length>0&&n`<${p} header="Reports" footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
          ${o.reports.map((e,r)=>n`<div class="row" key=${r}>
            <span class="row-ic" style="background:#FF9F0A">${v("ui:alert")}</span>
            <span class="row-main"><span class="row-title">@${e.reported} · ${e.reason}</span><span class="row-sub">From @${e.reporter} · ${f(e.at)}${e.note?` · “${e.note}”`:""}</span></span>
          </div>`)}
        <//>`}

        ${o.versions?.length>0&&n`<${p} header="App errors by version (7 days)" footer="Newest release first. If a new version suddenly has lots of errors from several people, something in that update broke.">
          ${o.versions.map((e,r)=>{let y=r===0&&(e.people>=3||e.startup>=2);return n`<div class="row" key=${e.version}>
              <span class="row-ic" style=${`background:${y?"#FF453A":e.n?"#FF9F0A":"#30D158"}`}>${v(y?"flame":"target")}</span>
              <span class="row-main"><span class="row-title">${e.version.replace(/^(?:novum|renuvia)-/,"")} · ${e.n} error${e.n===1?"":"s"} from ${e.people||"no"} ${e.people===1?"person":"people"}${e.startup?` · ${e.startup} startup`:""}</span>
                <span class="row-sub">${e.top?`Most common: ${e.top}`:""}${e.top?" · ":""}last ${S(e.last)}</span></span>
            </div>`})}
        <//>`}

        ${o.renu&&n`<${_} r=${o.renu} />`}

        <${q} />

        <${V} list=${o.backups||[]} />

        ${o.errors?.length>0&&n`<${p} header="Errors (last 14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
          ${o.errors.map((e,r)=>n`<div class="row" key=${r}>
            <span class="row-ic" style="background:${e.side==="server"?"#FF453A":"#FF9F0A"}">${v("ui:alert")}</span>
            <span class="row-main"><span class="row-title">${e.message}</span><span class="row-sub">${e.side==="server"?"Server":"App"} · ${e.place||"?"} · ${f(e.at)}</span></span>
          </div>`)}
        <//>`}

        <${p} header="Recent emails (7 days)" footer="Codes are hidden. If someone says a code never came, look for their address here.">
          ${o.mail.length?o.mail.map((e,r)=>n`<div class="row" key=${r}>
            <span class="row-main"><span class="row-title">${H[e.event]||e.event} · ${e.to}</span><span class="row-sub">${f(e.at)} · ${e.subject}</span></span>
          </div>`):n`<div class="row"><span class="row-main"><span class="row-sub">No emails in the last week.</span></span></div>`}
        <//>`}
    </div>`}var C=s=>`£${(s/100).toFixed(2)}`,B=s=>`${Math.round(s*100)}%`;function q(){let[s,o]=c(""),[a,t]=c(null),[i,l]=c(!1);return n`<${p} header="Refund calculator" footer="For someone who cancels within 14 days of first subscribing. Refund the amount shown in Stripe: Payments, find their payment, Refund. Renewals have no 14-day right.">
    <form class="row refund-form" onSubmit=${async d=>{if(d?.preventDefault(),!(!s.trim()||i)){l(!0),t(null);try{t(await D("GET",`/admin/refund-quote?u=${encodeURIComponent(s.trim())}`))}catch(e){t({error:e.message})}l(!1)}}}>
      <input class="refund-in" placeholder="Username or email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${s} onInput=${d=>o(d.target.value)} aria-label="Username or email" />
      <button class="btn btn-tinted sm" type="submit" disabled=${i||!s.trim()}>${i?"Working…":"Work It Out"}</button>
    </form>
    ${a?.error&&n`<div class="row"><span class="row-main"><span class="row-sub err">${a.error}</span></span></div>`}
    ${a?.none&&n`<div class="row"><span class="row-main"><span class="row-sub">${a.reason}</span></span></div>`}
    ${a&&!a.error&&!a.none&&n`
      <${u} title=${`@${a.username} · ${a.plan}, ${a.interval==="year"?"yearly":"monthly"}`} sub=${`Paid ${C(a.paid)} on ${f(a.paidAt)} · invoice ${a.invoice}`} />
      <${u} title="Within the 14 days?" detail=${a.coolingOff?"Yes":"No"} sub=${`Subscribed ${f(a.started)}`} />
      <${u} title="Time used" detail=${B(a.timeShare)} sub=${`${a.daysUsed} of ${a.periodDays} days`} />
      <${u} title="Renu used" detail=${B(a.renuShare)} sub=${`${a.used} of ${a.allowance} messages since paying`} />
      <div class="row refund-total ${a.coolingOff?"":"muted"}"><span class="row-main"><span class="row-title">${a.coolingOff?"Refund":"No refund owed"}</span>
        <span class="row-sub">${a.coolingOff?`Keeps ${C(a.keep)} for the larger share (${B(Math.max(a.timeShare,a.renuShare))})`:"Outside the 14 days: cancelling stops renewals only"}</span></span>
        <b>${a.coolingOff?C(a.refund):"–"}</b></div>`}
  <//>`}var g=s=>s>=1?`$${s.toFixed(2)}`:s>=.01?`${(s*100).toFixed(1)}¢`:s>0?`${(s*100).toFixed(2)}¢`:"$0",P=s=>s>=1e6?`${(s/1e6).toFixed(1)}M`:s>=1e3?`${Math.round(s/1e3)}k`:String(s),Y={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function _({r:s}){if(!s.tracked)return n`<${p} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let o=Math.max(...s.days.map(i=>i.cost),1e-6),a=s.votes,t=a.up+a.down;return n`<${p} header="Renu (7 days)" footer=${`Estimated at Claude Opus 5.5’s list prices. “From cache” is chat Renu had already read, at a small fraction of the price. ${s.total.reused?`${s.total.reused} retr${s.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    ${s.today&&n`<div class=${`card pad ru-today ${s.today.spent>=s.today.cap*.8?"warn":""}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${g(s.today.spent)} of $${s.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100,s.today.spent/s.today.cap*100)}%`}></i></div>
      <span class="tile-u">${s.today.spent>=s.today.cap?"Limit reached: Renu is resting until midnight UTC.":`Renu rests for everyone at $${s.today.cap} (RENU_DAILY_USD). Each person can send ${s.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${g(s.total.cost)}</b><span class="tile-u">${g(s.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${s.total.replies}</b><span class="tile-u">from ${s.people} ${s.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${s.cacheShare==null?"–":F(s.cacheShare)}</b><span class="tile-u">of ${P(s.total.input+s.total.cached+s.total.written)} tokens in · ${P(s.total.output)} out</span></div>
      <div class="tile ${t&&a.down/t>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${t?F(a.up/t):"–"}</b><span class="tile-u">${t?`${a.up} up · ${a.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${s.days.map(i=>n`<div class="ru-bar" key=${i.day} title=${`${i.replies} replies, ${g(i.cost)}`}>
        <span class="ru-n">${i.replies||""}</span><span class="ru-col" style=${`height:${i.cost/o*100}%`}></span><span class="ru-d">${W(i.day)}</span></div>`)}</div>
      ${a.down>0&&n`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(a.reasons).filter(([,i])=>i).map(([i,l])=>n`<span key=${i}>${Y[i]} <b>${l}</b></span>`)}
          ${a.down-Object.values(a.reasons).reduce((i,l)=>i+l,0)>0&&n`<span>No reason <b>${a.down-Object.values(a.reasons).reduce((i,l)=>i+l,0)}</b></span>`}</div>`}
    </div>
  <//>`}var F=s=>s==null?"–":`${Math.round(s*100)}%`,W=s=>new Date(`${s}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function J({h:s}){let o=!s.issues.length,a=Math.max(1,...s.push.days.map(t=>t.ok+t.failed+t.gone));return n`<section class="group first">
    <div class="ah-status ${o?"ok":"warn"}">
      <span class="ah-ic">${v(o?"ui:check":"ui:alert")}</span>
      <span class="row-main"><b>${o?"All good":"Needs a look"}</b>
        <span>${o?"No startup problems today and notifications are getting through.":s.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Active</span><b>${s.active.day}</b><span class="tile-u">today · ${s.active.week} this week · ${s.active.month} this month</span></div>
      <div class="tile ${s.push.rate!=null&&s.push.rate<.9?"warn":""}"><span class="tile-k">Delivered</span><b>${F(s.push.rate)}</b><span class="tile-u">${s.push.tracked?`${s.push.ok} of ${s.push.ok+s.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${s.startup.day?"warn":""}"><span class="tile-k">Startup problems</span><b>${s.startup.day}</b><span class="tile-u">today · ${s.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">Phones</span><b>${s.devices.total}</b><span class="tile-u">with notifications, ${s.devices.people} people</span></div>
    </div>
    ${s.push.tracked&&n`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${s.push.days.map(t=>{let i=t.ok+t.failed+t.gone;return n`<div class="ah-bar" key=${t.day} title=${`${t.ok} delivered, ${t.failed} failed, ${t.gone} expired`}>
          <span class="ah-n">${i||""}</span>
          <span class="ah-col" style=${`height:${i/a*100}%`}>
            ${t.gone>0&&n`<i class="g" style=${`flex:${t.gone}`}></i>`}${t.failed>0&&n`<i class="f" style=${`flex:${t.failed}`}></i>`}${t.ok>0&&n`<i class="o" style=${`flex:${t.ok}`}></i>`}
          </span>
          <span class="ah-d">${W(t.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${s.startup.list.length>0&&n`<${p} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${s.startup.list.map((t,i)=>n`<div class="row" key=${i}>
        <span class="row-ic" style="background:#FF9F0A">${v("zap")}</span>
        <span class="row-main"><span class="row-title">${t.message}</span><span class="row-sub">${t.device} · ${f(t.at)}</span></span>
      </div>`)}
    <//>`}
    ${s.storage?.largest?.length>0&&n`<${p} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(s.storage.cap/1e3)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${s.storage.largest.map(t=>n`<div class="row" key=${t.username}>
        <span class="row-main"><span class="row-title">@${t.username}</span><span class="row-sub">${Math.round(t.chars/1e3)} KB</span></span>
        <span class=${`row-detail ${t.pct>=70?"ah-warn":""}`}>${t.pct}%</span>
      </div>`)}
    <//>`}
  </section>`}var Q=s=>s>=1048576?`${(s/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(s/1024))} KB`;function V({list:s}){let[o,a]=c(s),[t,i]=c(""),l=async()=>{i("new");try{let r=await L();a([r.backup,...o]),w(15),h("Backup made")}catch(r){h(r.message)}i("")},$=async r=>{i(r.id);try{let y=await N(r.id),m=Uint8Array.from(atob(y.data),G=>G.charCodeAt(0)),k=URL.createObjectURL(new Blob([m],{type:"application/gzip"})),b=document.createElement("a");b.href=k,b.download=`renuvia-backup-${r.id}.json.gz`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(k),5e3),h("Backup saved")}catch(y){h(y.message)}i("")},d=o[0],e=!d||Date.now()-d.at>8*864e5;return n`<${p} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${o.length?o.map(r=>n`<div class="row" key=${r.id}>
      <span class="row-ic" style="background:#30D158">${v("ui:download")}</span>
      <span class="row-main"><span class="row-title">${f(r.at)}</span><span class="row-sub">${Q(r.bytes)} · ${r.rows} rows · ${S(r.at)}</span></span>
      <button class="link sm" disabled=${!!t} onClick=${()=>$(r)}>${t===r.id?"Saving…":"Save"}</button>
    </div>`):n`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${e?"#FF9F0A":"#8E8E93"}`}>${v(e?"ui:alert":"ui:plus")}</span>
      <span class="row-main"><span class="row-title">${e&&o.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!t} onClick=${l}>${t==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function Z({onDone:s}){let[o,a]=c(""),[t,i]=c(""),[l,$]=c(!1),[d,e]=c(""),r=async()=>{$(!0),e("");try{let m=await U();a(m.emailHint),w(10)}catch(m){e(m.message)}$(!1)},y=async(m=t)=>{if(!(m.length!==6||l)){$(!0),e("");try{await T(m),w(20),h("Admin unlocked for 30 minutes"),s()}catch(k){e(k.message),i("")}$(!1)}};return n`<div class="admin-lock">
    <div class="wiz-emoji">${v("ui:key")}</div>
    <h2 class="auth-title center">${o?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${o?n`We sent a 6-digit code to <b class="wiz-em">${o}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${o?n`<${z} email=${o} /><${I} value=${t} onChange=${m=>{e(""),i(m)}} onComplete=${y} />
      <button class="link center-link" disabled=${l} onClick=${r}>Send a new code</button>`:n`<button class="btn btn-primary block" disabled=${l} onClick=${r}>${l?"Sending…":"Email Me a Code"}</button>`}
    ${d&&n`<p class="auth-err center">${d}</p>`}
  </div>`}function X(s){A(o=>n`<${x} u=${s} close=${o} />`)}function x({u:s,close:o}){let[a,t]=c(""),[i,l]=c(!1),$=async()=>{l(!0);try{let e=await O(s.id);t(e.password),w(15)}catch(e){h(e.data?.adminCode?"Admin locked again. Close Admin and unlock it.":e.message)}l(!1)},d=async()=>{try{await navigator.clipboard.writeText(a),h("Copied")}catch{h(a)}};return n`
    <${R} title=${s.name} right=${n`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <${p}>
        <${u} title="Username" detail=${`@${s.username}`} />
        <${u} title="Email" detail=${s.email} />
        <${u} title="Joined" detail=${new Date(s.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${u} title="Last seen" detail=${S(s.lastSeen)} />
        <${u} title="Logged in on" detail=${`${s.sessions} device${s.sessions===1?"":"s"}`} />
      <//>
      ${a?n`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${s.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${a}</div>
          <button class="btn btn-tinted block" onClick=${d}>Copy</button>
        </div>`:n`<button class="btn btn-danger block" disabled=${i} onClick=${$}>${i?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}export{_ as RenuUsage,rs as openAdmin};
