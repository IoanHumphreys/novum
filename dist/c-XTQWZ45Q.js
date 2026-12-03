/*r1*/
import{d as N,f as O}from"./c-AGXPBGJC.js";import"./c-KWZD4ONF.js";import{L as R,M as E,N as D,O as M,P as L,Q as T}from"./c-EIEP73QQ.js";import{d as h}from"./c-KDZGUY6L.js";import{Aa as w,Ga as S,Ja as B,Na as c,Oa as y,Ta as m,Ua as U,b as d,c as F,f as n}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var A=s=>{if(!s)return"never";let a=Math.floor((Date.now()-s)/6e4);if(a<2)return"just now";if(a<60)return`${a} min ago`;let i=Math.floor(a/60);if(i<24)return`${i} hr${i===1?"":"s"} ago`;let t=Math.floor(i/24);return`${t} day${t===1?"":"s"} ago`},k=s=>new Date(s).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),P={delivered:"Delivered",requests:"Sent",opened:"Opened",clicks:"Clicked",softBounces:"Soft bounce",hardBounces:"Bounced",blocked:"Blocked",spam:"Marked spam",error:"Error",deferred:"Delayed",invalid:"Invalid address"};function ts(){S(s=>n`<${H} close=${s} />`,{tall:!0})}function H({close:s}){let[a,i]=d(null),[t,o]=d(""),[r,p]=d(!1),$=async()=>{o("");try{i(await R()),p(!1)}catch(e){e.data?.adminCode?p(!0):o(e.message)}};return F(()=>{$()},[]),n`
    <${B} title="Admin" left=${n`<button class="link" onClick=${$}>Refresh</button>`} right=${n`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      ${r&&n`<${Y} onDone=${$} />`}
      ${t&&n`<p class="auth-err center">${t}</p>`}
      ${!a&&!t&&!r&&n`<${U} rows=${4} avatar />`}
      ${a&&n`
        ${a.health&&n`<${K} h=${a.health} />`}
        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">Accounts</span><b>${a.users.length}/${a.maxUsers}</b><span class="tile-u">spaces used</span></div>
          <div class="tile"><span class="tile-k">Email codes</span><b>${a.emailCodes?"On":"Off"}</b><span class="tile-u">Brevo</span></div>
          <div class="tile"><span class="tile-k">Bot check</span><b>${a.turnstile?"On":"Off"}</b><span class="tile-u">Turnstile</span></div>
          <div class="tile ${a.errorsToday?"warn":""}"><span class="tile-k">Errors</span><b>${a.errorsToday??0}</b><span class="tile-u">in the last 24 hours</span></div>
          <div class="tile"><span class="tile-k">Reports</span><b>${a.reports?.length??0}</b><span class="tile-u">to look at</span></div>
        </div>

        <${c} header="People" footer="Tap someone to reset their password if they’re locked out.">
          ${a.users.map(e=>n`<${y} key=${e.id} icon=${(e.name||"?")[0]} iconBg="#3B9BFF" title=${`${e.name} · @${e.username}`}
            sub=${`Seen ${A(e.lastSeen)} · ${e.devices} notif. device${e.devices===1?"":"s"} · ${e.buddies} buddies`} chevron onClick=${()=>q(e)} />`)}
        <//>

        ${a.reports?.length>0&&n`<${c} header="Reports" footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
          ${a.reports.map((e,l)=>n`<div class="row" key=${l}>
            <span class="row-ic" style="background:#FF9F0A">${h("ui:alert")}</span>
            <span class="row-main"><span class="row-title">@${e.reported} · ${e.reason}</span><span class="row-sub">From @${e.reporter} · ${k(e.at)}${e.note?` · “${e.note}”`:""}</span></span>
          </div>`)}
        <//>`}

        ${a.versions?.length>0&&n`<${c} header="App errors by version (7 days)" footer="Newest release first. If a new version suddenly has lots of errors from several people, something in that update broke.">
          ${a.versions.map((e,l)=>{let v=l===0&&(e.people>=3||e.startup>=2);return n`<div class="row" key=${e.version}>
              <span class="row-ic" style=${`background:${v?"#FF453A":e.n?"#FF9F0A":"#30D158"}`}>${h(v?"flame":"target")}</span>
              <span class="row-main"><span class="row-title">${e.version.replace(/^(?:novum|renuvia)-/,"")} · ${e.n} error${e.n===1?"":"s"} from ${e.people||"no"} ${e.people===1?"person":"people"}${e.startup?` · ${e.startup} startup`:""}</span>
                <span class="row-sub">${e.top?`Most common: ${e.top}`:""}${e.top?" · ":""}last ${A(e.last)}</span></span>
            </div>`})}
        <//>`}

        ${a.renu&&n`<${W} r=${a.renu} />`}

        <${J} list=${a.backups||[]} />

        ${a.errors?.length>0&&n`<${c} header="Errors (last 14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
          ${a.errors.map((e,l)=>n`<div class="row" key=${l}>
            <span class="row-ic" style="background:${e.side==="server"?"#FF453A":"#FF9F0A"}">${h("ui:alert")}</span>
            <span class="row-main"><span class="row-title">${e.message}</span><span class="row-sub">${e.side==="server"?"Server":"App"} · ${e.place||"?"} · ${k(e.at)}</span></span>
          </div>`)}
        <//>`}

        <${c} header="Recent emails (7 days)" footer="Codes are hidden. If someone says a code never came, look for their address here.">
          ${a.mail.length?a.mail.map((e,l)=>n`<div class="row" key=${l}>
            <span class="row-main"><span class="row-title">${P[e.event]||e.event} · ${e.to}</span><span class="row-sub">${k(e.at)} · ${e.subject}</span></span>
          </div>`):n`<div class="row"><span class="row-main"><span class="row-sub">No emails in the last week.</span></span></div>`}
        <//>`}
    </div>`}var g=s=>s>=1?`$${s.toFixed(2)}`:s>=.01?`${(s*100).toFixed(1)}¢`:s>0?`${(s*100).toFixed(2)}¢`:"$0",j=s=>s>=1e6?`${(s/1e6).toFixed(1)}M`:s>=1e3?`${Math.round(s/1e3)}k`:String(s),G={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function W({r:s}){if(!s.tracked)return n`<${c} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let a=Math.max(...s.days.map(o=>o.cost),1e-6),i=s.votes,t=i.up+i.down;return n`<${c} header="Renu (7 days)" footer=${`Estimated at Claude Opus 5.5’s list prices. “From cache” is chat Renu had already read, at a small fraction of the price. ${s.total.reused?`${s.total.reused} retr${s.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    ${s.today&&n`<div class=${`card pad ru-today ${s.today.spent>=s.today.cap*.8?"warn":""}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${g(s.today.spent)} of $${s.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100,s.today.spent/s.today.cap*100)}%`}></i></div>
      <span class="tile-u">${s.today.spent>=s.today.cap?"Limit reached: Renu is resting until midnight UTC.":`Renu rests for everyone at $${s.today.cap} (RENU_DAILY_USD). Each person can send ${s.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${g(s.total.cost)}</b><span class="tile-u">${g(s.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${s.total.replies}</b><span class="tile-u">from ${s.people} ${s.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${s.cacheShare==null?"–":C(s.cacheShare)}</b><span class="tile-u">of ${j(s.total.input+s.total.cached+s.total.written)} tokens in · ${j(s.total.output)} out</span></div>
      <div class="tile ${t&&i.down/t>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${t?C(i.up/t):"–"}</b><span class="tile-u">${t?`${i.up} up · ${i.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${s.days.map(o=>n`<div class="ru-bar" key=${o.day} title=${`${o.replies} replies, ${g(o.cost)}`}>
        <span class="ru-n">${o.replies||""}</span><span class="ru-col" style=${`height:${o.cost/a*100}%`}></span><span class="ru-d">${z(o.day)}</span></div>`)}</div>
      ${i.down>0&&n`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(i.reasons).filter(([,o])=>o).map(([o,r])=>n`<span key=${o}>${G[o]} <b>${r}</b></span>`)}
          ${i.down-Object.values(i.reasons).reduce((o,r)=>o+r,0)>0&&n`<span>No reason <b>${i.down-Object.values(i.reasons).reduce((o,r)=>o+r,0)}</b></span>`}</div>`}
    </div>
  <//>`}var C=s=>s==null?"–":`${Math.round(s*100)}%`,z=s=>new Date(`${s}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function K({h:s}){let a=!s.issues.length,i=Math.max(1,...s.push.days.map(t=>t.ok+t.failed+t.gone));return n`<section class="group first">
    <div class="ah-status ${a?"ok":"warn"}">
      <span class="ah-ic">${h(a?"ui:check":"ui:alert")}</span>
      <span class="row-main"><b>${a?"All good":"Needs a look"}</b>
        <span>${a?"No startup problems today and notifications are getting through.":s.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Active</span><b>${s.active.day}</b><span class="tile-u">today · ${s.active.week} this week · ${s.active.month} this month</span></div>
      <div class="tile ${s.push.rate!=null&&s.push.rate<.9?"warn":""}"><span class="tile-k">Delivered</span><b>${C(s.push.rate)}</b><span class="tile-u">${s.push.tracked?`${s.push.ok} of ${s.push.ok+s.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${s.startup.day?"warn":""}"><span class="tile-k">Startup problems</span><b>${s.startup.day}</b><span class="tile-u">today · ${s.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">Phones</span><b>${s.devices.total}</b><span class="tile-u">with notifications, ${s.devices.people} people</span></div>
    </div>
    ${s.push.tracked&&n`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${s.push.days.map(t=>{let o=t.ok+t.failed+t.gone;return n`<div class="ah-bar" key=${t.day} title=${`${t.ok} delivered, ${t.failed} failed, ${t.gone} expired`}>
          <span class="ah-n">${o||""}</span>
          <span class="ah-col" style=${`height:${o/i*100}%`}>
            ${t.gone>0&&n`<i class="g" style=${`flex:${t.gone}`}></i>`}${t.failed>0&&n`<i class="f" style=${`flex:${t.failed}`}></i>`}${t.ok>0&&n`<i class="o" style=${`flex:${t.ok}`}></i>`}
          </span>
          <span class="ah-d">${z(t.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${s.startup.list.length>0&&n`<${c} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${s.startup.list.map((t,o)=>n`<div class="row" key=${o}>
        <span class="row-ic" style="background:#FF9F0A">${h("zap")}</span>
        <span class="row-main"><span class="row-title">${t.message}</span><span class="row-sub">${t.device} · ${k(t.at)}</span></span>
      </div>`)}
    <//>`}
    ${s.storage?.largest?.length>0&&n`<${c} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(s.storage.cap/1e3)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${s.storage.largest.map(t=>n`<div class="row" key=${t.username}>
        <span class="row-main"><span class="row-title">@${t.username}</span><span class="row-sub">${Math.round(t.chars/1e3)} KB</span></span>
        <span class=${`row-detail ${t.pct>=70?"ah-warn":""}`}>${t.pct}%</span>
      </div>`)}
    <//>`}
  </section>`}var _=s=>s>=1048576?`${(s/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(s/1024))} KB`;function J({list:s}){let[a,i]=d(s),[t,o]=d(""),r=async()=>{o("new");try{let l=await L();i([l.backup,...a]),w(15),m("Backup made")}catch(l){m(l.message)}o("")},p=async l=>{o(l.id);try{let v=await T(l.id),u=Uint8Array.from(atob(v.data),I=>I.charCodeAt(0)),f=URL.createObjectURL(new Blob([u],{type:"application/gzip"})),b=document.createElement("a");b.href=f,b.download=`renuvia-backup-${l.id}.json.gz`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(f),5e3),m("Backup saved")}catch(v){m(v.message)}o("")},$=a[0],e=!$||Date.now()-$.at>8*864e5;return n`<${c} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${a.length?a.map(l=>n`<div class="row" key=${l.id}>
      <span class="row-ic" style="background:#30D158">${h("ui:download")}</span>
      <span class="row-main"><span class="row-title">${k(l.at)}</span><span class="row-sub">${_(l.bytes)} · ${l.rows} rows · ${A(l.at)}</span></span>
      <button class="link sm" disabled=${!!t} onClick=${()=>p(l)}>${t===l.id?"Saving…":"Save"}</button>
    </div>`):n`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${e?"#FF9F0A":"#8E8E93"}`}>${h(e?"ui:alert":"ui:plus")}</span>
      <span class="row-main"><span class="row-title">${e&&a.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!t} onClick=${r}>${t==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function Y({onDone:s}){let[a,i]=d(""),[t,o]=d(""),[r,p]=d(!1),[$,e]=d(""),l=async()=>{p(!0),e("");try{let u=await D();i(u.emailHint),w(10)}catch(u){e(u.message)}p(!1)},v=async(u=t)=>{if(!(u.length!==6||r)){p(!0),e("");try{await M(u),w(20),m("Admin unlocked for 30 minutes"),s()}catch(f){e(f.message),o("")}p(!1)}};return n`<div class="admin-lock">
    <div class="wiz-emoji">${h("ui:key")}</div>
    <h2 class="auth-title center">${a?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${a?n`We sent a 6-digit code to <b class="wiz-em">${a}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${a?n`<${O} email=${a} /><${N} value=${t} onChange=${u=>{e(""),o(u)}} onComplete=${v} />
      <button class="link center-link" disabled=${r} onClick=${l}>Send a new code</button>`:n`<button class="btn btn-primary block" disabled=${r} onClick=${l}>${r?"Sending…":"Email Me a Code"}</button>`}
    ${$&&n`<p class="auth-err center">${$}</p>`}
  </div>`}function q(s){S(a=>n`<${V} u=${s} close=${a} />`)}function V({u:s,close:a}){let[i,t]=d(""),[o,r]=d(!1),p=async()=>{r(!0);try{let e=await E(s.id);t(e.password),w(15)}catch(e){m(e.data?.adminCode?"Admin locked again. Close Admin and unlock it.":e.message)}r(!1)},$=async()=>{try{await navigator.clipboard.writeText(i),m("Copied")}catch{m(i)}};return n`
    <${B} title=${s.name} right=${n`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <${c}>
        <${y} title="Username" detail=${`@${s.username}`} />
        <${y} title="Email" detail=${s.email} />
        <${y} title="Joined" detail=${new Date(s.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${y} title="Last seen" detail=${A(s.lastSeen)} />
        <${y} title="Logged in on" detail=${`${s.sessions} device${s.sessions===1?"":"s"}`} />
      <//>
      ${i?n`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${s.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${i}</div>
          <button class="btn btn-tinted block" onClick=${$}>Copy</button>
        </div>`:n`<button class="btn btn-danger block" disabled=${o} onClick=${p}>${o?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}export{W as RenuUsage,ts as openAdmin};
