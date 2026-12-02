/*r1*/
import{b as gt}from"./c-PGI2JTBC.js";import{a as qe,b as Ge,c as ne,e as oe,f as Je,g as se,h as lt,i as dt,l as ut,o as ht,p as mt,q as ft,r as yt,u as vt,v as bt}from"./c-HWVNDG7K.js";import{a as ee,b as je,c as _e,d as ze,e as Ke,f as Ye,g as T,i as Ue,j as Y,l as te,m as Ze,n as Xe,r as et}from"./c-RQ2JPKWQ.js";import{c as Qe,d as ae,e as ie,f as Ve}from"./c-NSA44YYS.js";import{f as $t}from"./c-Q7G5PGDP.js";import{e as tt,g as nt,l as ot,q as st,r as at,t as it,u as rt,z as ct}from"./c-DSN2KHFT.js";import{e as He}from"./c-QKD4S5WD.js";import{m as F,t as We}from"./c-2L2JJBZR.js";import{A as Le,B as Pe,C as Me,c as x,d as Ce,f as Ae,j as De,k as Oe,q as Ne,r as xe,s as _,t as Ee,u as V,v as Be,z as Re}from"./c-IJ7JMKLI.js";import{a as pt}from"./c-KVQXZRWG.js";import{d as Te}from"./c-VH5NJZBE.js";import{$ as G,Aa as E,Ba as z,Ca as u,G as P,Ga as O,H as he,Ha as X,Ja as N,K as me,Ka as Ie,Ma as R,N as M,Na as k,O as fe,Oa as g,Pa as D,Q as ge,R as W,S as ye,Ta as S,U as q,Ua as Fe,V as I,W as ve,Wa as K,Z as be,_ as we,aa as ke,b as p,c as L,e as U,f as n,h as le,j as de,la as Se,m as ue,na as H,oa as J,pa as j,qa as Q,v as pe,x as $e,za as Z}from"./c-QGFDYB7A.js";var At="renuvia-dayone",wt=()=>x()?.user?.id||"local";async function re(){if(!(typeof indexedDB>"u"))try{let e=await new Promise((t,a)=>{let i=indexedDB.open(At,1);i.onupgradeneeded=()=>{i.result.createObjectStore("full",{keyPath:"key"}),i.result.createObjectStore("thumbs",{keyPath:"key"})},i.onsuccess=()=>t(i.result),i.onerror=()=>a(i.error)}),o=IDBKeyRange.bound(`${wt()}:`,`${wt()}:￿`);await new Promise(t=>{let a=e.transaction(["full","thumbs"],"readwrite");a.objectStore("full").delete(o),a.objectStore("thumbs").delete(o),a.oncomplete=t,a.onerror=t,a.onabort=t}),e.close()}catch{}}var Dt=K(()=>import("./c-P7SWKD5I.js"),"openAdmin"),Ot=K(()=>import("./c-6RIDUE2Z.js"),"openPrivacy"),Nt=K(()=>import("./c-WZQ76GTQ.js"),"openCredits"),$={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function xt(){let[e,o]=p(qe());L(()=>Ge(o),[]),z(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(c=>{let r=Math.round((Date.now()-c)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],i={syncing:u.refresh,synced:u.cloud,offline:u.wifiOff,error:u.alert,idle:u.cloud}[e.state]();return n`<${g} icon=${i} tint=${e.state==="error"?$.danger:$.settings} title="Account sync" sub=${a} onClick=${()=>{E(),ne()}} />`}function St(){let[e,o]=p(W());return L(()=>ye(t=>o(t)),[]),e}var Et=(e,o)=>`${e} ${o}${e===1?"":"s"}`;function Bt({s:e}){let o=z(6e4),t=e.quits.filter(r=>G(r).getTime()<=o),a=t.length?Math.max(...t.map(r=>Math.floor(ke(r,o)/864e5))):0,i=vt(e,o),c=Se(e);return n`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${fe(i,0)}</b><span>saved</span></div>
    <div><b>${c}</b><span>check-in streak</span></div>
  </div>`}function Rt({s:e}){let o=Array.from({length:7},(d,l)=>{let s=me(new Date,l-6);return{d:s,mood:e.checkins[P(s)]?.mood||0}}),t=o.map(d=>d.mood).filter(Boolean),a=t.length?pe[Math.round(t.reduce((d,l)=>d+l,0)/t.length)-1]:null,i=e.cravings.filter(d=>d.beaten&&d.t>Date.now()-7*864e5).length,c=[i&&`${i} ${i===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind",r=c.charAt(0).toUpperCase()+c.slice(1);return n`<button class="card prog-card tap" onClick=${gt} aria-label="Progress">
    <div class="pc-top"><span class="row-ic pc-ic">${u.pulse()}</span><span class="pc-t"><b>Progress</b><small>Your last 7 days</small></span><span class="row-chev">${u.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${o.map(({d,mood:l},s)=>n`<div key=${s} class="pc-day ${s===6?"today":""}">
      <small>${d.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${l?"has":""} style=${l?`--c:${$e[l-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function Rn({s:e}){let[o,t]=p(0),a=async()=>{await Promise.all([Promise.resolve(ne()).catch(()=>{}),xe().catch(()=>{}),it(),dt()]),t(b=>b+1)},i=e.profile,c=x()?.user||{},r=H(i),d=j(r,i.heightCm),l=Q(d),s=e.quits.filter(b=>ue(b)),m=rt(),y=z(6e4),f=T(),v=ut(),h=[...new Set(v.items.filter(b=>b.kind==="cheer"&&b.data?.kind==="water"&&y-b.at<7*864e5).map(b=>b.who.firstName))],A=n`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${zt}>${u.gear()}</button>`;return n`<${Ie} title="Profile" titleRight=${A} onRefresh=${a}>
    <${st} key=${o} s=${e} />
    ${e.quits.length>0&&n`<${Bt} s=${e} />`}
    <section class="group"><${ot} s=${e} waterers=${h} /></section>
    <${lt} />
    <section class="group"><${Rt} s=${e} /></section>
    <section class="group">
      <button class="card ai-card find-card tap" onClick=${()=>at("discover")}>
        <span class="row-ic find-ic ai-ic">${u.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${u.chevron()}</span>
      </button>
    </section>
    <section class="group"><${nt} earned=${tt(e,y)} mine s=${e} /></section>

    <${k} header="Your quits">
      ${e.quits.map(b=>{let B=G(b).getTime(),C=Math.floor((y-B)/864e5);return n`<${g} key=${b.id} icon=${n`<${We} q=${b} />`} tint=${b.color} title=${b.label}
          detail=${B>y?"Quit day soon":Et(C,"day")} chevron onClick=${()=>mt(b.id)} />`})}
      ${e.quits.length<de.length&&n`<${g} icon=${u.plus()} tint=${$.tools} title="Add something to quit" chevron onClick=${ht} />`}
    <//>

    <${k} header="Staying quit">
      <${g} icon=${u.heart()} tint=${$.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${$t} />
      <${g} icon=${u.mail()} tint=${$.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${He} />
      <${g} icon=${u.calendar()} tint=${$.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(b=>!b.outcome&&b.date>=P()).length||"Add"} chevron onClick=${pt} />
      ${e.quits.some(b=>b.monthly>0)&&n`<${g} icon=${u.gift()} tint=${$.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${bt} />`}
    <//>

    <${k} header="Health">
      ${s.length>0&&n`<${g} icon=${u.pulse()} tint=${$.health} title="Recovery timeline" chevron onClick=${()=>ft(s[0].id)} />`}
      <${g} icon=${u.person()} tint=${$.health} title="Body" chevron onClick=${Pt}
        detail=${n`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${d&&n`<span class="pill sm ${l.tone}">BMI ${d.toFixed(1)}</span>`}</span>`} />
    <//>

    <${k} header="Friends">
      <${g} icon=${u.users()} tint=${$.social} title="Buddies" detail=${m.loaded?m.incoming.length?`${m.incoming.length} new`:m.buddies.length||"Add":""} chevron onClick=${ct} />    <//>


    <${k} header="Settings">
      <${g} icon=${u.bell()} tint=${$.settings} title="Notifications" detail=${ee()?f.enabled?"On":"Off":"Not set up"} chevron onClick=${It} />
      <${g} icon=${u.shield()} tint=${$.settings} title="Your data & privacy" chevron onClick=${Tt} />
      <${g} icon=${u.compass()} tint=${$.settings} title="Show the tour again" chevron onClick=${yt} />
      ${c.isAdmin&&n`<${g} icon=${u.sliders()} tint=${$.settings} title="Admin" chevron onClick=${Dt} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${le}</span>
      <${Lt} />
    </div>
  <//>`}var kt=e=>/^\d+$/.test(e)?`v${Math.floor(e/100)}.${String(e%100).padStart(2,"0")}`:`Version ${e}`;function Lt(){let e=navigator.serviceWorker,[o,t]=p(!!e?.controller),[a,i]=p(""),[c,r]=p(!1);L(()=>{if(!e)return;let m=()=>{t(!!e.controller);try{e.controller?.postMessage("version")}catch{}},y=f=>{f.data?.swVersion&&i(String(f.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return e.addEventListener("message",y),e.addEventListener("controllerchange",m),m(),()=>{e.removeEventListener("message",y),e.removeEventListener("controllerchange",m)}},[]);let d="renuvia-v159".replace(/^(?:novum|renuvia)-v/,""),l=async()=>{if(!(c||!window.__novumCheckUpdate)){E(),r(!0);try{await window.__novumCheckUpdate(),S(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{S("Couldn’t check. Are you online?")}finally{r(!1)}}},s=o?a&&a!==d?`Offline copy ${kt(a)}`:"Offline copy ready":"Offline copy not running";return n`<button class="tiny app-status" onClick=${l}>${kt(d)} · ${s}<br />${c?"Checking…":"Tap to check for updates"}</button>`}function Pt(){O(e=>n`<${Mt} close=${e} />`,{tall:!0})}function Mt({close:e}){let t=St().profile,a=H(t),i=j(a,t.heightCm),c=Q(i),r=J(t),d=i?Math.max(0,Math.min(100,(i-15)/20*100)):0;return n`
    <${N} title="Body" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${k}>
        <${g} icon=${u.ruler()} tint=${$.health} title="Age and height" detail=${`${r??"–"} · ${t.heightCm?`${t.heightCm} cm`:"–"}`} chevron onClick=${jt} />
        <${g} icon=${u.scale()} tint=${$.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${Zt} />
      <//>
      <${k} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${i?i.toFixed(1):"–"}</div></div><span class="pill ${c.tone}">${c.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${i&&n`<b style="left:${d}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function It(){O(e=>n`<${Ft} close=${e} />`,{tall:!0})}function Ft({close:e}){let o=St();return n`
    <${N} title="Notifications" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${on} s=${o} header=${null} /></div>`}function Tt(){O(e=>n`<${Wt} close=${e} />`,{tall:!0})}function Wt({close:e}){let o=U(),t=async a=>{let i=a.target.files[0];if(a.target.value="",!i)return;let c=await i.text(),r="";try{let d=JSON.parse(c);r=d.exportedAt?` from ${M(new Date(d.exportedAt))}`:""}catch{S("That file isn’t valid JSON");return}F({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{we(c),S("Backup restored")}catch(d){S(d.message)}}})};return n`
    <${N} title="Your data & privacy" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${k} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${xt} />
        <${g} icon=${u.doc()} tint=${$.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Ot} />
        <${g} icon=${u.star()} tint=${$.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${Nt} />
      <//>
      <${k} header="Backups">
        <${g} icon=${u.share()} tint=${$.tools} title="Download my data" sub="Everything: progress, Renu chats, buddies and account" chevron onClick=${Ht} />
        <${g} icon=${u.download()} tint=${$.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>o.current.click()} />
        <input type="file" accept="application/json,.json" ref=${o} onChange=${t} hidden />
      <//>
      <${k} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${g} icon=${u.undo()} tint=${$.danger} title="Start over" danger onClick=${()=>F({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{X(),re(),ve(ge()),S("Fresh start")}})} />
      <//>
    </div>`}async function Ht(){let e=x()?.user||{},o=null;try{o=await Ae("GET","/me/export")}catch{}let t=be({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""},o),a=`renuvia-my-data-${P()}.json`,i=new File([t],a,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[i]})){await navigator.share({files:[i],title:"Renuvia backup"});return}}catch(r){if(r.name==="AbortError")return}let c=document.createElement("a");c.href=URL.createObjectURL(i),c.download=a,document.body.appendChild(c),c.click(),setTimeout(()=>{URL.revokeObjectURL(c.href),c.remove()},1e3),S("Backup saved")}function jt(){O(e=>n`<${_t} close=${e} />`)}function _t({close:e}){let o=W().profile,[t,a]=p(o.dob||""),[i,c]=p(o.heightCm?String(o.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(t)&&he(t)<new Date,d=r&&+i>=100&&+i<=250,l=async()=>{if(t!==o.dob)try{await _({dob:t})}catch(s){S(s.message);return}I(s=>{s.profile.dob=t,s.profile.heightCm=Math.round(+i)}),E(12),e()};return n`
    <${N} title="Age and height" left=${n`<button class="link" onClick=${e}>Cancel</button>`} right=${n`<button class="link b" disabled=${!d} onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${k} footer=${r?`${J({dob:t})} years old`:""}>
        <${D} label="Date of birth"><input type="date" max=${P()} value=${t} onInput=${s=>a(s.target.value)} /><//>
        <${D} label="Height (cm)"><input type="number" inputmode="decimal" value=${i} onInput=${s=>c(s.target.value)} /><//>
      <//>
    </div>`}function zt(){O(e=>n`<${Kt} close=${e} />`,{tall:!0})}function Kt({close:e}){let o=x()?.user||{},[t,a]=p({firstName:o.firstName||"",lastName:o.lastName||"",username:o.username||""}),[i,c]=p(null),[r,d]=p(!1),l=Object.keys(t).some(f=>t[f].trim()!==(o[f]||"")),s=f=>v=>a({...t,[f]:v.target.value}),m=async()=>{d(!0),c(null);let f=Object.fromEntries(Object.keys(t).filter(v=>t[v].trim()!==(o[v]||"")).map(v=>[v,t[v].trim()]));try{await _(f),E(15),S("Account updated"),c(null)}catch(v){c({err:v.message})}d(!1)},y=()=>F({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Yt()}});return n`
    <${N} title="Account" left=${n`<button class="link" onClick=${e}>Close</button>`} right=${n`<button class="link b" disabled=${!l||r} onClick=${m}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${k} header="Your details" footer=${i?.err?n`<span class="err">${i.err}</span>`:`Member since ${o.createdAt?M(new Date(o.createdAt)):"–"}`}>
        <${D} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${t.firstName} onInput=${f=>a({...t,firstName:Z(f.target.value)})} /><//>
        <${D} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${t.lastName} onInput=${f=>a({...t,lastName:Z(f.target.value)})} /><//>
        <${D} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${t.username} onInput=${s("username")} /><//>
        <${g} title="Email" detail=${o.email} chevron onClick=${Ut} />
      <//>
      <${k}>
        <${g} icon=${u.key()} tint=${$.settings} title="Change password" chevron onClick=${Gt} />
        <${g} icon=${u.phone()} tint=${$.settings} title="Logged-in devices" chevron onClick=${tn} />
        <${g} icon=${u.logout()} tint=${$.settings} title="Log out" chevron onClick=${y} />
      <//>
      <${k} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${g} icon=${u.trash()} tint=${$.danger} title="Delete account" danger onClick=${Qt} />
      <//>
    </div>`}async function Yt(){let e=x()?.user?.id;try{await Je()}catch{}try{await Y()}catch{}te(),oe(),await Ne(),q({wipe:!0}),e&&se(e)}function Ut(){O(e=>n`<${qt} close=${e} />`)}function qt({close:e}){let[o,t]=p(""),[a,i]=p("email"),[c,r]=p(""),[d,l]=p(0),[s,m]=p(""),[y,f]=p(!1),v=o.trim().toLowerCase(),h=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)&&v!==(x()?.user?.email||"").toLowerCase(),A=async C=>{await _({email:v,emailToken:C}),E(20),S("Email updated"),e()},b=async()=>{f(!0),m("");try{(await De(v,x()?.user?.firstName)).skipped?await A():(l(Date.now()),i("code"))}catch(C){m(C.message)}f(!1)},B=async(C=c)=>{if(!(y||C.length!==6)){f(!0),m("");try{let w=await Oe(v,C);await A(w.emailToken)}catch(w){m(w.message),r(""),f(!1)}}};return n`
    <${N} title="Change email" left=${n`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?n`
        <${k} footer=${s?n`<span class="err">${s}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${D} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${o} onInput=${C=>{m(""),t(C.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!h||y} onClick=${b}>${y?"Sending…":"Send Code"}</button>`:n`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${v}</b>.</p>
        <${ae} value=${c} onChange=${C=>{m(""),r(C)}} onComplete=${B} />
        ${s&&n`<p class="wiz-err">${s}</p>`}
        <button class="btn btn-primary block" disabled=${c.length!==6||y} onClick=${()=>B()}>${y?"Confirming…":"Confirm"}</button>
        <${ie} sentAt=${d} onResend=${b} />`}
    </div>`}function Gt(){O(e=>n`<${Jt} close=${e} />`)}function Jt({close:e}){let[o,t]=p(""),[a,i]=p(""),[c,r]=p(""),[d,l]=p(!1),s=o&&a.length>=8,m=async()=>{l(!0),r("");try{await Ee(o,a),E(15),S("Password changed"),e()}catch(y){r(y.message)}l(!1)};return n`
    <${N} title="Change password" left=${n`<button class="link" onClick=${e}>Cancel</button>`} right=${n`<button class="link b" disabled=${!s||d} onClick=${m}>Save</button>`} />
    <div class="sheet-body">
      <${k} footer=${c?n`<span class="err">${c}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${D} label="Current"><input type="password" autocomplete="current-password" value=${o} onInput=${y=>t(y.target.value)} /><//>
        <${D} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${y=>i(y.target.value)} /><//>
      <//>
    </div>`}function Qt(){O(e=>n`<${Vt} close=${e} />`)}function Vt({close:e}){let[o,t]=p(""),[a,i]=p(!1),[c,r]=p(""),[d,l]=p(!1),[s,m]=p(null),[y,f]=p(""),[v,h]=p(0),A=U();L(()=>{s&&setTimeout(()=>A.current?.focus({preventScroll:!0}),350)},[s]);let b=async()=>{let w=x()?.user?.id;te(),oe(),X(),Ce(null),q({wipe:!0}),w&&(se(w),Re(w,null));try{localStorage.removeItem(`novum.push:${w}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),S("Account deleted")},B=async(w=y)=>{if(!d){l(!0),r("");try{try{await Y()}catch{}await Be(o,w),await re(),E(20),await b()}catch(ce){l(!1),f(""),r(ce.message),ce.data?.needsCode&&m(s||{emailHint:"your email"})}}},C=async()=>{if(!(d||!o)){l(!0),r("");try{let w=await V(o);if(w.skipped)return l(!1),B("");m({emailHint:w.emailHint}),h(Date.now()),f("")}catch(w){r(w.message)}l(!1)}};return n`
    <${N} title="Delete account" left=${n`<button class="link" onClick=${s?()=>{m(null),r(""),f("")}:e}>${s?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${s?n`
        <div class="del-code">
          <div class="wiz-emoji">${Te("ui:mail")}</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${s.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ve} email=${s.emailHint} />
          <${ae} inputRef=${A} value=${y} onChange=${w=>{r(""),f(w)}} />
          <${ie} sentAt=${v} onResend=${async()=>{try{await V(o),h(Date.now()),f(""),S("New code sent")}catch(w){r(w.message)}}} />
          ${c&&n`<p class="auth-err center">${c}</p>`}
          <button class="btn btn-danger block" disabled=${y.length!==6||d} onClick=${()=>B()}>${d?"Deleting…":"Delete My Account"}</button>
        </div>`:n`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${k} header="Step 1 of 2 · Your password" footer=${c?n`<span class="err">${c}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${D} label="Password"><div class="tf-row"><input type=${a?"text":"password"} autocomplete="current-password" value=${o}
            onInput=${w=>{r(""),t(w.target.value)}} onKeyDown=${w=>w.key==="Enter"&&C()} />
            <${Qe} on=${a} set=${i} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!o||d} onClick=${C}>${d?"Checking…":"Continue"}</button>`}
    </div>`}function Zt(){O(e=>n`<${Xt} close=${e} />`,{tall:!0})}function Xt({close:e}){let o=W(),[t,a]=p(""),[i,c]=p(P()),r=[...o.profile.weights].sort((l,s)=>s.date.localeCompare(l.date)),d=()=>{let l=parseFloat(t);l>20&&l<400&&(E(12),I(s=>{s.profile.weights=s.profile.weights.filter(m=>m.date!==i),s.profile.weights.push({date:i,kg:l})}),a(""),S("Weight logged"))};return n`
    <${N} title="Weight" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${k}>
        <${D} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${H(o.profile)?.toFixed(1)??"70.0"} value=${t}
          onInput=${l=>a(l.target.value)} onKeyDown=${l=>l.key==="Enter"&&d()} /><//>
        <${D} label="Date"><input type="date" value=${i} max=${P()} onInput=${l=>c(l.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(t)>20)} onClick=${d}>Log Weight</button>
      <${k} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(l=>n`<div class="row" key=${l.date}>
          <span class="row-main"><span class="row-title">${l.kg.toFixed(1)} kg</span><span class="row-sub">${M(l.date)}</span></span>
          <span class="row-detail">BMI ${j(l.kg,o.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&n`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>I(s=>{s.profile.weights=s.profile.weights.filter(m=>m.date!==l.date)})}>${u.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var en=e=>{let o=Math.floor((Date.now()-e)/6e4);if(o<2)return"active now";if(o<60)return`${o} min ago`;let t=Math.floor(o/60);if(t<24)return`${t} hr${t===1?"":"s"} ago`;let a=Math.floor(t/24);return`${a} day${a===1?"":"s"} ago`};function tn(){O(e=>n`<${nn} close=${e} />`,{tall:!0})}function nn({close:e}){let[o,t]=p(null),[a,i]=p(""),c=async()=>{i("");try{t(await Le())}catch(s){i(s.message)}};L(()=>{c()},[]);let r=async s=>{E();try{await Pe(s.id),S(`Logged out of ${s.device}`),c()}catch(m){S(m.message)}},d=()=>F({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await Me(),S("Other devices logged out"),c()}catch(s){S(s.message)}}}),l=o?o.sessions.filter(s=>!s.current).length:0;return n`
    <${N} title="Logged-in devices" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a&&n`<p class="auth-err center">${a}</p>`}
      ${!o&&!a&&n`<${Fe} rows=${2} avatar />`}
      ${o&&n`<${k} footer=${o.trusted?`${o.trusted} device${o.trusted===1?" is":"s are"} remembered, so ${o.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${o.sessions.map(s=>n`<div class="row" key=${s.id}>
          <span class="row-ic tinted" style="--c:${s.current?$.health:$.settings}">${/iPhone|Android|iPad/.test(s.device)?u.phone():u.laptop()}</span>
          <span class="row-main"><span class="row-title">${s.device}</span>
            <span class="row-sub">${s.current?"This device":`Last active ${en(s.lastSeen)}`} · since ${M(new Date(s.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!s.current&&n`<button class="link sm danger" onClick=${()=>r(s)}>Log out</button>`}
        </div>`)}
      <//>
      ${l>0&&n`<button class="btn btn-plain danger block" onClick=${d}>Log Out All Other Devices</button>`}`}
    </div>`}function on({s:e,header:o="Notifications"}){let t=e.notifyPrefs,[a,i]=p(T()),[c,r]=p(!1),[d,l]=p(""),s=h=>I(A=>{A.notifyPrefs={...A.notifyPrefs,...h}}),m=ee(),[,y]=p(0);L(()=>{let h=()=>{document.visibilityState==="visible"&&(i(T()),y(A=>A+1))};return document.addEventListener("visibilitychange",h),()=>document.removeEventListener("visibilitychange",h)},[]);let f=async h=>{if(!c){l(""),r(!0);try{h?(await Ue(),S("Notifications on")):(await Y(),S("Notifications off"))}catch(A){l(A.message)}i(T()),r(!1)}},v;return m?ze()&&!_e()?v="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":je()?Ke()==="denied"&&!a.enabled?v=Ye("denied"):v="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":v="This browser doesn’t support push notifications.":v="Notifications aren’t set up on the server yet.",n`<${k} header=${o} footer=${d?n`<span class="err">${d}</span>`:v}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${c&&n`<span class="row-sub">Working…</span>`}</span>
      ${m?n`<${R} on=${a.enabled} label="Notifications" onChange=${f} />`:n`<span class="row-detail">Not set up</span>`}
    </div>
    ${Xe()&&n`<${g} icon=${u.phone()} tint=${$.tools} title=${Ze().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${et} />`}
    ${a.enabled&&m&&n`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${R} on=${t.milestones} label="Milestones" onChange=${h=>s({milestones:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${t.checkin&&n`<input type="time" class="time-in" value=${t.checkinAt} onChange=${h=>h.target.value&&s({checkinAt:h.target.value})} />`}
        <${R} on=${t.checkin} label="Check-in reminder" onChange=${h=>s({checkin:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${t.habits&&n`<input type="time" class="time-in" value=${t.habitsAt} onChange=${h=>h.target.value&&s({habitsAt:h.target.value})} />`}
        <${R} on=${t.habits} label="Habit nudges" onChange=${h=>s({habits:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${t.recap&&n`<input type="time" class="time-in" value=${t.recapAt} onChange=${h=>h.target.value&&s({recapAt:h.target.value})} />`}
        <${R} on=${t.recap} label="Weekly recap" onChange=${h=>s({recap:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${R} on=${t.buddies} label="Buddy notifications" onChange=${h=>s({buddies:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${R} on=${t.nudges!==!1} label="Heads-up before tough times" onChange=${h=>s({nudges:h})} />
      </div>`}
  <//>`}export{xt as a,Rn as b,Pt as c,It as d,Tt as e,Ht as f,jt as g,_t as h,zt as i,Kt as j,Yt as k,Ut as l,qt as m,Gt as n,Jt as o,Qt as p,Vt as q,Zt as r,Xt as s,en as t,tn as u,nn as v,on as w};
