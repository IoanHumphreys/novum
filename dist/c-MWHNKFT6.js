import{d as U,f as N}from"./c-DYTUS3WK.js";import{m as L}from"./c-7HO2ZE62.js";import{K as C,L as F,M as E,N as D,O as R,P as T,f as A}from"./c-LJP6AXIJ.js";import"./c-IOUNGMTB.js";import{Ba as b,Ha as S,Ka as B,Oa as m,Pa as v,Ua as $,Va as M,b as r,c as g,f as t}from"./c-FKR2VS7F.js";var w=e=>{if(!e)return"never";let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"just now";if(a<60)return`${a} min ago`;let l=Math.floor(a/60);if(l<24)return`${l} hr${l===1?"":"s"} ago`;let n=Math.floor(l/24);return`${n} day${n===1?"":"s"} ago`},k=e=>new Date(e).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),j={delivered:"✅ Delivered",requests:"📤 Sent",opened:"👀 Opened",clicks:"👆 Clicked",softBounces:"⚠️ Soft bounce",hardBounces:"❌ Bounced",blocked:"⛔ Blocked",spam:"🚫 Marked spam",error:"❌ Error",deferred:"⏳ Delayed",invalid:"❌ Invalid address"};function _(){S(e=>t`<${z} close=${e} />`,{tall:!0})}function z({close:e}){let[a,l]=r(null),[n,i]=r(""),[c,d]=r(!1),p=async()=>{i("");try{l(await C()),d(!1)}catch(s){s.data?.adminCode?d(!0):i(s.message)}};return g(()=>{p()},[]),t`
    <${B} title="Admin" left=${t`<button class="link" onClick=${p}>Refresh</button>`} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${c&&t`<${K} onDone=${p} />`}
      ${n&&t`<p class="auth-err center">${n}</p>`}
      ${!a&&!n&&!c&&t`<${M} rows=${4} avatar />`}
      ${a&&t`
        <${P} />
        ${a.health&&t`<${H} h=${a.health} />`}
        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">👥 Accounts</span><b>${a.users.length}/${a.maxUsers}</b><span class="tile-u">spaces used</span></div>
          <div class="tile"><span class="tile-k">✉️ Email codes</span><b>${a.emailCodes?"On":"Off"}</b><span class="tile-u">Brevo</span></div>
          <div class="tile"><span class="tile-k">🤖 Bot check</span><b>${a.turnstile?"On":"Off"}</b><span class="tile-u">Turnstile</span></div>
          <div class="tile ${a.errorsToday?"warn":""}"><span class="tile-k">⚠️ Errors</span><b>${a.errorsToday??0}</b><span class="tile-u">in the last 24 hours</span></div>
          <div class="tile"><span class="tile-k">🚩 Reports</span><b>${a.reports?.length??0}</b><span class="tile-u">to look at</span></div>
        </div>

        <${m} header="People" footer="Tap someone to reset their password if they’re locked out.">
          ${a.users.map(s=>t`<${v} key=${s.id} icon=${(s.name||"?")[0]} iconBg="#3B9BFF" title=${`${s.name} · @${s.username}`}
            sub=${`Seen ${w(s.lastSeen)} · ${s.devices} notif. device${s.devices===1?"":"s"} · ${s.buddies} buddies`} chevron onClick=${()=>V(s)} />`)}
        <//>

        ${a.reports?.length>0&&t`<${m} header="Reports" footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
          ${a.reports.map((s,o)=>t`<div class="row" key=${o}>
            <span class="row-ic" style="background:#FF9F0A">🚩</span>
            <span class="row-main"><span class="row-title">@${s.reported} · ${s.reason}</span><span class="row-sub">From @${s.reporter} · ${k(s.at)}${s.note?` · “${s.note}”`:""}</span></span>
          </div>`)}
        <//>`}

        ${a.versions?.length>0&&t`<${m} header="App errors by version (7 days)" footer="Newest release first. If a new version suddenly has lots of errors from several people, something in that update broke.">
          ${a.versions.map((s,o)=>{let h=o===0&&(s.people>=3||s.startup>=2);return t`<div class="row" key=${s.version}>
              <span class="row-ic" style=${`background:${h?"#FF453A":s.n?"#FF9F0A":"#30D158"}`}>${h?"🔥":"🏷️"}</span>
              <span class="row-main"><span class="row-title">${s.version.replace(/^(?:novum|renuvia)-/,"")} · ${s.n} error${s.n===1?"":"s"} from ${s.people||"no"} ${s.people===1?"person":"people"}${s.startup?` · ${s.startup} startup`:""}</span>
                <span class="row-sub">${s.top?`Most common: ${s.top}`:""}${s.top?" · ":""}last ${w(s.last)}</span></span>
            </div>`})}
        <//>`}

        <${q} list=${a.backups||[]} />

        ${a.errors?.length>0&&t`<${m} header="Errors (last 14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
          ${a.errors.map((s,o)=>t`<div class="row" key=${o}>
            <span class="row-ic" style="background:${s.side==="server"?"#FF453A":"#FF9F0A"}">⚠️</span>
            <span class="row-main"><span class="row-title">${s.message}</span><span class="row-sub">${s.side==="server"?"Server":"App"} · ${s.place||"?"} · ${k(s.at)}</span></span>
          </div>`)}
        <//>`}

        <${m} header="Recent emails (7 days)" footer="Codes are hidden. If someone says a code never came, look for their address here.">
          ${a.mail.length?a.mail.map((s,o)=>t`<div class="row" key=${o}>
            <span class="row-main"><span class="row-title">${j[s.event]||s.event} · ${s.to}</span><span class="row-sub">${k(s.at)} · ${s.subject}</span></span>
          </div>`):t`<div class="row"><span class="row-main"><span class="row-sub">No emails in the last week.</span></span></div>`}
        <//>`}
    </div>`}var G=e=>e==null?"–":`${Math.round(e*100)}%`,I=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function P(){let[e,a]=r(null),[l,n]=r(!1),[i,c]=r(""),d=()=>A("GET","/admin/announce-move").then(a).catch(s=>c(s.message));if(g(()=>{d()},[]),!e)return i?t`<p class="auth-err center">${i}</p>`:null;let p=()=>L({title:"Send to everyone?",text:`An email to ${e.people} ${e.people===1?"person":"people"} and a notification to ${e.phones} ${e.phones===1?"phone":"phones"} with notifications on. This can only be sent once.`,confirm:"Send now",danger:!1,onConfirm:async()=>{n(!0);try{let s=await A("POST","/admin/announce-move",{send:!0});b(20),$(`Sent: ${s.emailed} emails, notification to ${s.phones} phones`),d()}catch(s){$(s.message)}finally{n(!1)}}});return t`<${m} header="Tell everyone about Renuvia" footer=${e.sentAt?`Sent ${new Date(e.sentAt).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. It can't be sent again.`:"A one-off email to every account, plus a notification to phones that still have notifications on. Tapping either opens renuvia.app."}>
    <div class="pad announce">
      <div class="announce-k">Email · ${e.people} ${e.people===1?"person":"people"}</div>
      <b>${e.email.subject}</b>
      <p class="announce-t">${e.email.text.split(`

—`)[0]}</p>
      <div class="announce-k">Notification · ${e.phones} ${e.phones===1?"phone":"phones"}</div>
      <b>${e.push.title}</b><p class="announce-t">${e.push.body}</p>
      ${e.sentAt?t`<p class="muted">Already sent.</p>`:t`<button class="btn btn-primary block" disabled=${l} onClick=${p}>${l?"Sending…":"Send to everyone"}</button>`}
    </div>
  <//>`}function H({h:e}){let a=!e.issues.length,l=Math.max(1,...e.push.days.map(n=>n.ok+n.failed+n.gone));return t`<section class="group first">
    <div class="ah-status ${a?"ok":"warn"}">
      <span class="ah-ic">${a?"✅":"⚠️"}</span>
      <span class="row-main"><b>${a?"All good":"Needs a look"}</b>
        <span>${a?"No startup problems today and notifications are getting through.":e.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">🟢 Active</span><b>${e.active.day}</b><span class="tile-u">today · ${e.active.week} this week · ${e.active.month} this month</span></div>
      <div class="tile ${e.push.rate!=null&&e.push.rate<.9?"warn":""}"><span class="tile-k">🔔 Delivered</span><b>${G(e.push.rate)}</b><span class="tile-u">${e.push.tracked?`${e.push.ok} of ${e.push.ok+e.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${e.startup.day?"warn":""}"><span class="tile-k">🚀 Startup problems</span><b>${e.startup.day}</b><span class="tile-u">today · ${e.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">📱 Phones</span><b>${e.devices.total}</b><span class="tile-u">with notifications, ${e.devices.people} people</span></div>
    </div>
    ${e.push.tracked&&t`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${e.push.days.map(n=>{let i=n.ok+n.failed+n.gone;return t`<div class="ah-bar" key=${n.day} title=${`${n.ok} delivered, ${n.failed} failed, ${n.gone} expired`}>
          <span class="ah-n">${i||""}</span>
          <span class="ah-col" style=${`height:${i/l*100}%`}>
            ${n.gone>0&&t`<i class="g" style=${`flex:${n.gone}`}></i>`}${n.failed>0&&t`<i class="f" style=${`flex:${n.failed}`}></i>`}${n.ok>0&&t`<i class="o" style=${`flex:${n.ok}`}></i>`}
          </span>
          <span class="ah-d">${I(n.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${e.startup.list.length>0&&t`<${m} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${e.startup.list.map((n,i)=>t`<div class="row" key=${i}>
        <span class="row-ic" style="background:#FF9F0A">🚀</span>
        <span class="row-main"><span class="row-title">${n.message}</span><span class="row-sub">${n.device} · ${k(n.at)}</span></span>
      </div>`)}
    <//>`}
  </section>`}var J=e=>e>=1048576?`${(e/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`;function q({list:e}){let[a,l]=r(e),[n,i]=r(""),c=async()=>{i("new");try{let o=await R();l([o.backup,...a]),b(15),$("Backup made")}catch(o){$(o.message)}i("")},d=async o=>{i(o.id);try{let h=await T(o.id),u=Uint8Array.from(atob(h.data),O=>O.charCodeAt(0)),y=URL.createObjectURL(new Blob([u],{type:"application/gzip"})),f=document.createElement("a");f.href=y,f.download=`renuvia-backup-${o.id}.json.gz`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(y),5e3),$("Backup saved")}catch(h){$(h.message)}i("")},p=a[0],s=!p||Date.now()-p.at>8*864e5;return t`<${m} header="Backups" footer="Every table in the database, made each Monday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${a.length?a.map(o=>t`<div class="row" key=${o.id}>
      <span class="row-ic" style="background:#30D158">💾</span>
      <span class="row-main"><span class="row-title">${k(o.at)}</span><span class="row-sub">${J(o.bytes)} · ${o.rows} rows · ${w(o.at)}</span></span>
      <button class="link sm" disabled=${!!n} onClick=${()=>d(o)}>${n===o.id?"Saving…":"Save"}</button>
    </div>`):t`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Monday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${s?"#FF9F0A":"#8E8E93"}`}>${s?"⚠️":"➕"}</span>
      <span class="row-main"><span class="row-title">${s&&a.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!n} onClick=${c}>${n==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function K({onDone:e}){let[a,l]=r(""),[n,i]=r(""),[c,d]=r(!1),[p,s]=r(""),o=async()=>{d(!0),s("");try{let u=await E();l(u.emailHint),b(10)}catch(u){s(u.message)}d(!1)},h=async(u=n)=>{if(!(u.length!==6||c)){d(!0),s("");try{await D(u),b(20),$("Admin unlocked for 30 minutes"),e()}catch(y){s(y.message),i("")}d(!1)}};return t`<div class="admin-lock">
    <div class="wiz-emoji">🔐</div>
    <h2 class="auth-title center">${a?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${a?t`We sent a 6-digit code to <b class="wiz-em">${a}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${a?t`<${N} email=${a} /><${U} value=${n} onChange=${u=>{s(""),i(u)}} onComplete=${h} />
      <button class="link center-link" disabled=${c} onClick=${o}>Send a new code</button>`:t`<button class="btn btn-primary block" disabled=${c} onClick=${o}>${c?"Sending…":"Email me a code"}</button>`}
    ${p&&t`<p class="auth-err center">${p}</p>`}
  </div>`}function V(e){S(a=>t`<${W} u=${e} close=${a} />`)}function W({u:e,close:a}){let[l,n]=r(""),[i,c]=r(!1),d=async()=>{c(!0);try{let s=await F(e.id);n(s.password),b(15)}catch(s){$(s.data?.adminCode?"Admin locked again. Close Admin and unlock it.":s.message)}c(!1)},p=async()=>{try{await navigator.clipboard.writeText(l),$("Copied")}catch{$(l)}};return t`
    <${B} title=${e.name} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <${m}>
        <${v} title="Username" detail=${`@${e.username}`} />
        <${v} title="Email" detail=${e.email} />
        <${v} title="Joined" detail=${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${v} title="Last seen" detail=${w(e.lastSeen)} />
        <${v} title="Logged in on" detail=${`${e.sessions} device${e.sessions===1?"":"s"}`} />
      <//>
      ${l?t`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${e.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${l}</div>
          <button class="btn btn-tinted block" onClick=${p}>Copy</button>
        </div>`:t`<button class="btn btn-danger block" disabled=${i} onClick=${d}>${i?"Resetting…":"Reset password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}export{_ as openAdmin};
