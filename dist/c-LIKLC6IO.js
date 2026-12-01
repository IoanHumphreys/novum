import{d as U,f as j}from"./c-3J2B3QGR.js";import{m as O}from"./c-QCCIST7R.js";import{K as R,L as E,M,N as T,O as D,P as L,f as A}from"./c-HMICKZE2.js";import"./c-XUE77RUI.js";import{Ba as b,Ha as S,Ka as C,Oa as $,Pa as v,Ua as u,Va as N,b as c,c as g,f as t}from"./c-P3O3F2EQ.js";import"./c-VHNSBD2M.js";var w=e=>{if(!e)return"never";let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"just now";if(a<60)return`${a} min ago`;let i=Math.floor(a/60);if(i<24)return`${i} hr${i===1?"":"s"} ago`;let n=Math.floor(i/24);return`${n} day${n===1?"":"s"} ago`},f=e=>new Date(e).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),P={delivered:"✅ Delivered",requests:"📤 Sent",opened:"👀 Opened",clicks:"👆 Clicked",softBounces:"⚠️ Soft bounce",hardBounces:"❌ Bounced",blocked:"⛔ Blocked",spam:"🚫 Marked spam",error:"❌ Error",deferred:"⏳ Delayed",invalid:"❌ Invalid address"};function te(){S(e=>t`<${H} close=${e} />`,{tall:!0})}function H({close:e}){let[a,i]=c(null),[n,o]=c(""),[r,d]=c(!1),p=async()=>{o("");try{i(await R()),d(!1)}catch(s){s.data?.adminCode?d(!0):o(s.message)}};return g(()=>{p()},[]),t`
    <${C} title="Admin" left=${t`<button class="link" onClick=${p}>Refresh</button>`} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${r&&t`<${Y} onDone=${p} />`}
      ${n&&t`<p class="auth-err center">${n}</p>`}
      ${!a&&!n&&!r&&t`<${N} rows=${4} avatar />`}
      ${a&&t`
        <${J} />
        ${a.health&&t`<${q} h=${a.health} />`}
        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">👥 Accounts</span><b>${a.users.length}/${a.maxUsers}</b><span class="tile-u">spaces used</span></div>
          <div class="tile"><span class="tile-k">✉️ Email codes</span><b>${a.emailCodes?"On":"Off"}</b><span class="tile-u">Brevo</span></div>
          <div class="tile"><span class="tile-k">🤖 Bot check</span><b>${a.turnstile?"On":"Off"}</b><span class="tile-u">Turnstile</span></div>
          <div class="tile ${a.errorsToday?"warn":""}"><span class="tile-k">⚠️ Errors</span><b>${a.errorsToday??0}</b><span class="tile-u">in the last 24 hours</span></div>
          <div class="tile"><span class="tile-k">🚩 Reports</span><b>${a.reports?.length??0}</b><span class="tile-u">to look at</span></div>
        </div>

        <${$} header="People" footer="Tap someone to reset their password if they’re locked out.">
          ${a.users.map(s=>t`<${v} key=${s.id} icon=${(s.name||"?")[0]} iconBg="#3B9BFF" title=${`${s.name} · @${s.username}`}
            sub=${`Seen ${w(s.lastSeen)} · ${s.devices} notif. device${s.devices===1?"":"s"} · ${s.buddies} buddies`} chevron onClick=${()=>Z(s)} />`)}
        <//>

        ${a.reports?.length>0&&t`<${$} header="Reports" footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
          ${a.reports.map((s,l)=>t`<div class="row" key=${l}>
            <span class="row-ic" style="background:#FF9F0A">🚩</span>
            <span class="row-main"><span class="row-title">@${s.reported} · ${s.reason}</span><span class="row-sub">From @${s.reporter} · ${f(s.at)}${s.note?` · “${s.note}”`:""}</span></span>
          </div>`)}
        <//>`}

        ${a.versions?.length>0&&t`<${$} header="App errors by version (7 days)" footer="Newest release first. If a new version suddenly has lots of errors from several people, something in that update broke.">
          ${a.versions.map((s,l)=>{let h=l===0&&(s.people>=3||s.startup>=2);return t`<div class="row" key=${s.version}>
              <span class="row-ic" style=${`background:${h?"#FF453A":s.n?"#FF9F0A":"#30D158"}`}>${h?"🔥":"🏷️"}</span>
              <span class="row-main"><span class="row-title">${s.version.replace(/^(?:novum|renuvia)-/,"")} · ${s.n} error${s.n===1?"":"s"} from ${s.people||"no"} ${s.people===1?"person":"people"}${s.startup?` · ${s.startup} startup`:""}</span>
                <span class="row-sub">${s.top?`Most common: ${s.top}`:""}${s.top?" · ":""}last ${w(s.last)}</span></span>
            </div>`})}
        <//>`}

        ${a.renu&&t`<${x} r=${a.renu} />`}

        <${V} list=${a.backups||[]} />

        ${a.errors?.length>0&&t`<${$} header="Errors (last 14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
          ${a.errors.map((s,l)=>t`<div class="row" key=${l}>
            <span class="row-ic" style="background:${s.side==="server"?"#FF453A":"#FF9F0A"}">⚠️</span>
            <span class="row-main"><span class="row-title">${s.message}</span><span class="row-sub">${s.side==="server"?"Server":"App"} · ${s.place||"?"} · ${f(s.at)}</span></span>
          </div>`)}
        <//>`}

        <${$} header="Recent emails (7 days)" footer="Codes are hidden. If someone says a code never came, look for their address here.">
          ${a.mail.length?a.mail.map((s,l)=>t`<div class="row" key=${l}>
            <span class="row-main"><span class="row-title">${P[s.event]||s.event} · ${s.to}</span><span class="row-sub">${f(s.at)} · ${s.subject}</span></span>
          </div>`):t`<div class="row"><span class="row-main"><span class="row-sub">No emails in the last week.</span></span></div>`}
        <//>`}
    </div>`}var B=e=>e>=1?`$${e.toFixed(2)}`:e>=.01?`${(e*100).toFixed(1)}¢`:e>0?`${(e*100).toFixed(2)}¢`:"$0",z=e=>e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${Math.round(e/1e3)}k`:String(e),W={unhelpful:"Not helpful",wrong:"Wrong",long:"Too long",style:"Not my style"};function x({r:e}){if(!e.tracked)return t`<${$} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;let a=Math.max(...e.days.map(o=>o.cost),1e-6),i=e.votes,n=i.up+i.down;return t`<${$} header="Renu (7 days)" footer=${`Estimated at Claude Opus 5.5’s list prices. “From cache” is chat Renu had already read, at a small fraction of the price. ${e.total.reused?`${e.total.reused} retr${e.total.reused===1?"y":"ies"} after a dropped connection got the saved reply for free.`:""}`}>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${B(e.total.cost)}</b><span class="tile-u">${B(e.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${e.total.replies}</b><span class="tile-u">from ${e.people} ${e.people===1?"person":"people"}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${e.cacheShare==null?"–":F(e.cacheShare)}</b><span class="tile-u">of ${z(e.total.input+e.total.cached+e.total.written)} tokens in · ${z(e.total.output)} out</span></div>
      <div class="tile ${n&&i.down/n>.3?"warn":""}"><span class="tile-k">Thumbs (30 days)</span><b>${n?F(i.up/n):"–"}</b><span class="tile-u">${n?`${i.up} up · ${i.down} down`:"no votes yet"}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${e.days.map(o=>t`<div class="ru-bar" key=${o.day} title=${`${o.replies} replies, ${B(o.cost)}`}>
        <span class="ru-n">${o.replies||""}</span><span class="ru-col" style=${`height:${o.cost/a*100}%`}></span><span class="ru-d">${G(o.day)}</span></div>`)}</div>
      ${i.down>0&&t`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(i.reasons).filter(([,o])=>o).map(([o,r])=>t`<span key=${o}>${W[o]} <b>${r}</b></span>`)}
          ${i.down-Object.values(i.reasons).reduce((o,r)=>o+r,0)>0&&t`<span>No reason <b>${i.down-Object.values(i.reasons).reduce((o,r)=>o+r,0)}</b></span>`}</div>`}
    </div>
  <//>`}var F=e=>e==null?"–":`${Math.round(e*100)}%`,G=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{weekday:"short"});function J(){let[e,a]=c(null),[i,n]=c(!1),[o,r]=c(""),d=()=>A("GET","/admin/announce-move").then(a).catch(s=>r(s.message));if(g(()=>{d()},[]),!e)return o?t`<p class="auth-err center">${o}</p>`:null;let p=()=>O({title:"Send to everyone?",text:`An email to ${e.people} ${e.people===1?"person":"people"} and a notification to ${e.phones} ${e.phones===1?"phone":"phones"} with notifications on. This can only be sent once.`,confirm:"Send Now",danger:!1,onConfirm:async()=>{n(!0);try{let s=await A("POST","/admin/announce-move",{send:!0});b(20),u(`Sent: ${s.emailed} emails, notification to ${s.phones} phones`),d()}catch(s){u(s.message)}finally{n(!1)}}});return t`<${$} header="Tell everyone about Renuvia" footer=${e.sentAt?`Sent ${new Date(e.sentAt).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. It can't be sent again.`:"A one-off email to every account, plus a notification to phones that still have notifications on. Tapping either opens renuvia.app."}>
    <div class="pad announce">
      <div class="announce-k">Email · ${e.people} ${e.people===1?"person":"people"}</div>
      <b>${e.email.subject}</b>
      <p class="announce-t">${e.email.text.split(`

—`)[0]}</p>
      <div class="announce-k">Notification · ${e.phones} ${e.phones===1?"phone":"phones"}</div>
      <b>${e.push.title}</b><p class="announce-t">${e.push.body}</p>
      ${e.sentAt?t`<p class="muted">Already sent.</p>`:t`<button class="btn btn-primary block" disabled=${i} onClick=${p}>${i?"Sending…":"Send to Everyone"}</button>`}
    </div>
  <//>`}function q({h:e}){let a=!e.issues.length,i=Math.max(1,...e.push.days.map(n=>n.ok+n.failed+n.gone));return t`<section class="group first">
    <div class="ah-status ${a?"ok":"warn"}">
      <span class="ah-ic">${a?"✅":"⚠️"}</span>
      <span class="row-main"><b>${a?"All good":"Needs a look"}</b>
        <span>${a?"No startup problems today and notifications are getting through.":e.issues.join(" · ")}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">🟢 Active</span><b>${e.active.day}</b><span class="tile-u">today · ${e.active.week} this week · ${e.active.month} this month</span></div>
      <div class="tile ${e.push.rate!=null&&e.push.rate<.9?"warn":""}"><span class="tile-k">🔔 Delivered</span><b>${F(e.push.rate)}</b><span class="tile-u">${e.push.tracked?`${e.push.ok} of ${e.push.ok+e.push.failed} notifications, 7 days`:"starts after the server update"}</span></div>
      <div class="tile ${e.startup.day?"warn":""}"><span class="tile-k">🚀 Startup problems</span><b>${e.startup.day}</b><span class="tile-u">today · ${e.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">📱 Phones</span><b>${e.devices.total}</b><span class="tile-u">with notifications, ${e.devices.people} people</span></div>
    </div>
    ${e.push.tracked&&t`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${e.push.days.map(n=>{let o=n.ok+n.failed+n.gone;return t`<div class="ah-bar" key=${n.day} title=${`${n.ok} delivered, ${n.failed} failed, ${n.gone} expired`}>
          <span class="ah-n">${o||""}</span>
          <span class="ah-col" style=${`height:${o/i*100}%`}>
            ${n.gone>0&&t`<i class="g" style=${`flex:${n.gone}`}></i>`}${n.failed>0&&t`<i class="f" style=${`flex:${n.failed}`}></i>`}${n.ok>0&&t`<i class="o" style=${`flex:${n.ok}`}></i>`}
          </span>
          <span class="ah-d">${G(n.day)}</span>
        </div>`})}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${e.startup.list.length>0&&t`<${$} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${e.startup.list.map((n,o)=>t`<div class="row" key=${o}>
        <span class="row-ic" style="background:#FF9F0A">🚀</span>
        <span class="row-main"><span class="row-title">${n.message}</span><span class="row-sub">${n.device} · ${f(n.at)}</span></span>
      </div>`)}
    <//>`}
  </section>`}var K=e=>e>=1048576?`${(e/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(e/1024))} KB`;function V({list:e}){let[a,i]=c(e),[n,o]=c(""),r=async()=>{o("new");try{let l=await D();i([l.backup,...a]),b(15),u("Backup made")}catch(l){u(l.message)}o("")},d=async l=>{o(l.id);try{let h=await L(l.id),m=Uint8Array.from(atob(h.data),I=>I.charCodeAt(0)),k=URL.createObjectURL(new Blob([m],{type:"application/gzip"})),y=document.createElement("a");y.href=k,y.download=`renuvia-backup-${l.id}.json.gz`,document.body.appendChild(y),y.click(),y.remove(),setTimeout(()=>URL.revokeObjectURL(k),5e3),u("Backup saved")}catch(h){u(h.message)}o("")},p=a[0],s=!p||Date.now()-p.at>8*864e5;return t`<${$} header="Backups" footer="Every table in the database, made each Monday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${a.length?a.map(l=>t`<div class="row" key=${l.id}>
      <span class="row-ic" style="background:#30D158">💾</span>
      <span class="row-main"><span class="row-title">${f(l.at)}</span><span class="row-sub">${K(l.bytes)} · ${l.rows} rows · ${w(l.at)}</span></span>
      <button class="link sm" disabled=${!!n} onClick=${()=>d(l)}>${n===l.id?"Saving…":"Save"}</button>
    </div>`):t`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Monday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${s?"#FF9F0A":"#8E8E93"}`}>${s?"⚠️":"➕"}</span>
      <span class="row-main"><span class="row-title">${s&&a.length?"Last backup is over a week old":"Back up now"}</span></span>
      <button class="link sm b" disabled=${!!n} onClick=${r}>${n==="new"?"Backing up…":"Back up"}</button>
    </div>
  <//>`}function Y({onDone:e}){let[a,i]=c(""),[n,o]=c(""),[r,d]=c(!1),[p,s]=c(""),l=async()=>{d(!0),s("");try{let m=await M();i(m.emailHint),b(10)}catch(m){s(m.message)}d(!1)},h=async(m=n)=>{if(!(m.length!==6||r)){d(!0),s("");try{await T(m),b(20),u("Admin unlocked for 30 minutes"),e()}catch(k){s(k.message),o("")}d(!1)}};return t`<div class="admin-lock">
    <div class="wiz-emoji">🔐</div>
    <h2 class="auth-title center">${a?"Check your email":"Admin is locked"}</h2>
    <p class="wiz-sub center">${a?t`We sent a 6-digit code to <b class="wiz-em">${a}</b>.`:"To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes."}</p>
    ${a?t`<${j} email=${a} /><${U} value=${n} onChange=${m=>{s(""),o(m)}} onComplete=${h} />
      <button class="link center-link" disabled=${r} onClick=${l}>Send a new code</button>`:t`<button class="btn btn-primary block" disabled=${r} onClick=${l}>${r?"Sending…":"Email Me a Code"}</button>`}
    ${p&&t`<p class="auth-err center">${p}</p>`}
  </div>`}function Z(e){S(a=>t`<${_} u=${e} close=${a} />`)}function _({u:e,close:a}){let[i,n]=c(""),[o,r]=c(!1),d=async()=>{r(!0);try{let s=await E(e.id);n(s.password),b(15)}catch(s){u(s.data?.adminCode?"Admin locked again. Close Admin and unlock it.":s.message)}r(!1)},p=async()=>{try{await navigator.clipboard.writeText(i),u("Copied")}catch{u(i)}};return t`
    <${C} title=${e.name} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <${$}>
        <${v} title="Username" detail=${`@${e.username}`} />
        <${v} title="Email" detail=${e.email} />
        <${v} title="Joined" detail=${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})} />
        <${v} title="Last seen" detail=${w(e.lastSeen)} />
        <${v} title="Logged in on" detail=${`${e.sessions} device${e.sessions===1?"":"s"}`} />
      <//>
      ${i?t`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${e.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${i}</div>
          <button class="btn btn-tinted block" onClick=${p}>Copy</button>
        </div>`:t`<button class="btn btn-danger block" disabled=${o} onClick=${d}>${o?"Resetting…":"Reset Password"}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`}export{x as RenuUsage,te as openAdmin};
