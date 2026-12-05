/*r1*/
import{a as ce}from"./c-CT7QBYZW.js";import{b as vt}from"./c-YRDOU75T.js";import{a as Je,b as Qe,c as oe,e as se,f as Ve,g as ae,h as ut,i as pt,l as $t,o as ft,p as gt,q as yt,r as bt,u as Ct,v as At}from"./c-CODGRUT4.js";import{a as te,b as _e,c as ze,d as Ke,e as Ue,f as qe,g as W,i as Ge,j as K,l as ne,m as et,n as tt,r as nt}from"./c-GMZNHTSN.js";import{c as Ze,d as ie,e as re,f as Xe}from"./c-75DUK3RS.js";import{e as wt,p as kt,x as St}from"./c-PTENXEID.js";import{f as mt}from"./c-OU52X5GX.js";import{e as ot,g as st,l as at,q as it,r as rt,t as ct,u as lt,z as dt}from"./c-NICWTPVS.js";import{e as Ye}from"./c-E5RGEMTZ.js";import{m as F,t as je}from"./c-YONXVR6D.js";import{A as Pe,B as Ie,C as Me,D as Te,c as B,d as De,f as Oe,j as Ne,k as xe,r as Be,s as Ee,t as _,u as Re,v as V,w as Le}from"./c-T3QVEWKF.js";import{a as ht}from"./c-EVRY2JGA.js";import{d as He}from"./c-HD6RGJRL.js";import{$ as G,$a as We,G as P,Ga as Z,H as fe,Ha as D,Ia as z,Ja as d,K as ge,N as T,Na as O,O as ye,Oa as X,Q as be,Qa as x,R as H,Ra as Fe,S as ve,Ta as E,U as q,Ua as w,V as I,Va as g,W as we,Wa as N,Z as ke,_ as Se,_a as k,aa as Ce,b as m,bb as ee,c as L,e as U,f as t,h as ue,j as pe,la as Ae,m as $e,na as j,oa as J,pa as Y,qa as Q,v as he,x as me}from"./c-3EOO2NLC.js";var Et="renuvia-dayone",Dt=()=>B()?.user?.id||"local";async function le(){if(!(typeof indexedDB>"u"))try{let e=await new Promise((n,a)=>{let i=indexedDB.open(Et,1);i.onupgradeneeded=()=>{i.result.createObjectStore("full",{keyPath:"key"}),i.result.createObjectStore("thumbs",{keyPath:"key"})},i.onsuccess=()=>n(i.result),i.onerror=()=>a(i.error)}),o=IDBKeyRange.bound(`${Dt()}:`,`${Dt()}:￿`);await new Promise(n=>{let a=e.transaction(["full","thumbs"],"readwrite");a.objectStore("full").delete(o),a.objectStore("thumbs").delete(o),a.oncomplete=n,a.onerror=n,a.onabort=n}),e.close()}catch{}}var Rt=ee(()=>import("./c-WQPGQA4G.js"),"openPrivacy"),Lt=ee(()=>import("./c-2HQKCEUI.js"),"openCredits"),h={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function Pt(){let[e,o]=m(Je());L(()=>Qe(o),[]),z(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(u=>{let c=Math.round((Date.now()-u)/6e4);return c<1?"just now":c<60?`${c} min ago`:`${Math.round(c/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],i={syncing:d.refresh,synced:d.cloud,offline:d.wifiOff,error:d.alert,idle:d.cloud}[e.state]();return t`<${g} icon=${i} tint=${e.state==="error"?h.danger:h.settings} title="Account sync" sub=${a} onClick=${()=>{D(),oe()}} />`}function Nt(){let[e,o]=m(H());return L(()=>ve(n=>o(n)),[]),e}var It=(e,o)=>`${e} ${o}${e===1?"":"s"}`;function Mt({s:e}){let o=z(6e4),n=e.quits.filter(c=>G(c).getTime()<=o),a=n.length?Math.max(...n.map(c=>Math.floor(Ce(c,o)/864e5))):0,i=Ct(e,o),u=Ae(e);return t`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${ye(i,0)}</b><span>saved</span></div>
    <div><b>${u}</b><span>check-in streak</span></div>
  </div>`}function Tt({s:e}){let o=Array.from({length:7},(l,r)=>{let s=ge(new Date,r-6);return{d:s,mood:e.checkins[P(s)]?.mood||0}}),n=o.map(l=>l.mood).filter(Boolean),a=n.length?he[Math.round(n.reduce((l,r)=>l+r,0)/n.length)-1]:null,i=e.cravings.filter(l=>l.beaten&&l.t>Date.now()-7*864e5).length,u=[i&&`${i} ${i===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind",c=u.charAt(0).toUpperCase()+u.slice(1);return t`<button class="card prog-card tap" onClick=${vt} aria-label="Progress">
    <div class="pc-top"><span class="row-ic pc-ic">${d.pulse()}</span><span class="pc-t"><b>Progress</b><small>Your last 7 days</small></span><span class="row-chev">${d.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${o.map(({d:l,mood:r},s)=>t`<div key=${s} class="pc-day ${s===6?"today":""}">
      <small>${l.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${r?"has":""} style=${r?`--c:${me[r-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${c}</div>
  </button>`}function Fn({s:e}){let[o,n]=m(0),a=async()=>{await Promise.all([Promise.resolve(oe()).catch(()=>{}),Ee().catch(()=>{}),ct(),pt()]),n(b=>b+1)},i=e.profile,u=B()?.user||{},c=j(i),l=Y(c,i.heightCm),r=Q(l),s=e.quits.filter(b=>$e(b)),p=lt(),y=z(6e4),v=W(),f=$t(),$=[...new Set(f.items.filter(b=>b.kind==="cheer"&&b.data?.kind==="water"&&y-b.at<7*864e5).map(b=>b.who.firstName))],C=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Gt}>${d.gear()}</button>`;return t`<${Fe} title="Profile" titleRight=${C} onRefresh=${a}>
    <${it} key=${o} s=${e} />
    ${e.quits.length>0&&t`<${Mt} s=${e} />`}
    <section class="group"><${at} s=${e} waterers=${$} /></section>
    <${ut} />
    <section class="group"><${Tt} s=${e} /></section>
    <section class="group">
      <button class="card ai-card find-card tap" onClick=${()=>rt("discover")}>
        <span class="row-ic find-ic ai-ic">${d.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${d.chevron()}</span>
      </button>
    </section>
    <section class="group"><${st} earned=${ot(e,y)} mine s=${e} /></section>

    <${w} header="Your quits">
      ${e.quits.map(b=>{let R=G(b).getTime(),A=Math.floor((y-R)/864e5);return t`<${g} key=${b.id} icon=${t`<${je} q=${b} />`} tint=${b.color} title=${b.label}
          detail=${R>y?"Quit day soon":It(A,"day")} chevron onClick=${()=>gt(b.id)} />`})}
      ${e.quits.length<pe.length&&t`<${g} icon=${d.plus()} tint=${h.tools} title="Add something to quit" chevron onClick=${ft} />`}
    <//>

    <${w} header="Staying quit">
      <${g} icon=${d.heart()} tint=${h.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${mt} />
      <${g} icon=${d.mail()} tint=${h.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${Ye} />
      <${g} icon=${d.calendar()} tint=${h.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(b=>!b.outcome&&b.date>=P()).length||"Add"} chevron onClick=${ht} />
      ${e.quits.some(b=>b.monthly>0)&&t`<${g} icon=${d.gift()} tint=${h.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${At} />`}
    <//>

    <${w} header="Health">
      ${s.length>0&&t`<${g} icon=${d.pulse()} tint=${h.health} title="Recovery timeline" chevron onClick=${()=>yt(s[0].id)} />`}
      <${g} icon=${d.person()} tint=${h.health} title="Body" chevron onClick=${Wt}
        detail=${t`<span class="body-detail">${c?`${c.toFixed(1)} kg`:"Add weight"}${l&&t`<span class="pill sm ${r.tone}">BMI ${l.toFixed(1)}</span>`}</span>`} />
    <//>

    <${w} header="Friends">
      <${g} icon=${d.users()} tint=${h.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${dt} />    <//>


    <${w} header="Settings">
      <${kt} />
      <${g} icon=${d.bell()} tint=${h.settings} title="Notifications" detail=${te()?v.enabled?"On":"Off":"Not set up"} chevron onClick=${jt} />
      <${g} icon=${d.shield()} tint=${h.settings} title="Your data & privacy" chevron onClick=${_t} />
      <${g} icon=${d.compass()} tint=${h.settings} title="Show the tour again" chevron onClick=${bt} />
      ${ce()&&t`<${g} icon=${d.laptop()} tint=${h.settings} title="Your Account" detail="Website" chevron onClick=${()=>{D(),location.href="/account"}} />`}
      ${u.isAdmin&&(ce()?t`<${g} icon=${d.sliders()} tint=${h.settings} title="Owner Hub" detail="Website" chevron onClick=${()=>{D(),location.href="/admin"}} />`:t`<${g} icon=${d.sliders()} tint=${h.settings} title="Admin" detail="Computer only" onClick=${()=>{D(),k("Admin opens on a laptop or computer. Go to renuvia.app/admin there.")}} />`)}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${ue}</span>
      <${Ft} />
    </div>
  <//>`}var Ot=e=>/^\d+$/.test(e)?`v${Math.floor(e/100)}.${String(e%100).padStart(2,"0")}`:`Version ${e}`;function Ft(){let e=navigator.serviceWorker,[o,n]=m(!!e?.controller),[a,i]=m(""),[u,c]=m(!1);L(()=>{if(!e)return;let p=()=>{n(!!e.controller);try{e.controller?.postMessage("version")}catch{}},y=v=>{v.data?.swVersion&&i(String(v.data.swVersion).replace(/^renuvia-v/,""))};return e.addEventListener("message",y),e.addEventListener("controllerchange",p),p(),()=>{e.removeEventListener("message",y),e.removeEventListener("controllerchange",p)}},[]);let l="renuvia-v225".replace(/^renuvia-v/,""),r=async()=>{if(!(u||!window.__renuviaCheckUpdate)){D(),c(!0);try{await window.__renuviaCheckUpdate(),k(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{k("Couldn’t check. Are you online?")}finally{c(!1)}}},s=o?a&&a!==l?`Offline copy ${Ot(a)}`:"Offline copy ready":"Offline copy not running";return t`<button class="tiny app-status" onClick=${r}>${Ot(l)} · ${s}<br />${u?"Checking…":"Tap to check for updates"}</button>`}function Wt(){O(e=>t`<${Ht} close=${e} />`,{tall:!0})}function Ht({close:e}){let n=Nt().profile,a=j(n),i=Y(a,n.heightCm),u=Q(i),c=J(n),l=i?Math.max(0,Math.min(100,(i-15)/20*100)):0;return t`
    <${x} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${w}>
        <${g} icon=${d.ruler()} tint=${h.health} title="Age and height" detail=${`${c??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${Ut} />
        <${g} icon=${d.scale()} tint=${h.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${nn} />
      <//>
      <${w} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${i?i.toFixed(1):"–"}</div></div><span class="pill ${u.tone}">${u.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${i&&t`<b style="left:${l}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function jt(){O(e=>t`<${Yt} close=${e} />`,{tall:!0})}function Yt({close:e}){let o=Nt();return t`
    <${x} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${cn} s=${o} header=${null} /></div>`}function _t(){O(e=>t`<${zt} close=${e} />`,{tall:!0})}function zt({close:e}){let o=U(),n=async a=>{let i=a.target.files[0];if(a.target.value="",!i)return;let u=await i.text(),c="";try{let l=JSON.parse(u);c=l.exportedAt?` from ${T(new Date(l.exportedAt))}`:""}catch{k("That file isn’t valid JSON");return}F({title:"Restore backup",text:`Replace everything in your account with the backup${c}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{Se(u),k("Backup restored")}catch(l){k(l.message)}}})};return t`
    <${x} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${w} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${Pt} />
        <${g} icon=${d.doc()} tint=${h.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Rt} />
        <${g} icon=${d.star()} tint=${h.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${Lt} />
      <//>
      <${w} header="Backups">
        <${g} icon=${d.share()} tint=${h.tools} title="Download my data" sub="Everything: progress, Renu chats, buddies and account" chevron onClick=${Kt} />
        <${g} icon=${d.download()} tint=${h.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>o.current.click()} />
        <input type="file" accept="application/json,.json" ref=${o} onChange=${n} hidden />
      <//>
      <${w} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${g} icon=${d.undo()} tint=${h.danger} title="Start over" danger onClick=${()=>F({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{X(),le(),we(be()),k("Fresh start")}})} />
      <//>
    </div>`}async function Kt(){let e=B()?.user||{},o=null;try{o=await Oe("GET","/me/export")}catch{}let n=ke({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""},o),a=`renuvia-my-data-${P()}.json`,i=new File([n],a,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[i]})){await navigator.share({files:[i],title:"Renuvia backup"});return}}catch(c){if(c.name==="AbortError")return}let u=document.createElement("a");u.href=URL.createObjectURL(i),u.download=a,document.body.appendChild(u),u.click(),setTimeout(()=>{URL.revokeObjectURL(u.href),u.remove()},1e3),k("Backup saved")}function Ut(){O(e=>t`<${qt} close=${e} />`)}function qt({close:e}){let o=H().profile,[n,a]=m(o.dob||""),[i,u]=m(o.heightCm?String(o.heightCm):""),c=/^\d{4}-\d{2}-\d{2}$/.test(n)&&fe(n)<new Date,l=c&&+i>=100&&+i<=250,r=async()=>{if(n!==o.dob)try{await _({dob:n})}catch(s){k(s.message);return}I(s=>{s.profile.dob=n,s.profile.heightCm=Math.round(+i)}),D(12),e()};return t`
    <${x} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!l} onClick=${r}>Save</button>`} />
    <div class="sheet-body">
      <${w} footer=${c?`${J({dob:n})} years old`:""}>
        <${N} label="Date of birth"><input type="date" max=${P()} value=${n} onInput=${s=>a(s.target.value)} /><//>
        <${N} label="Height (cm)"><input type="number" inputmode="decimal" value=${i} onInput=${s=>u(s.target.value)} /><//>
      <//>
    </div>`}function Gt(){O(e=>t`<${Jt} close=${e} />`,{tall:!0})}function Jt({close:e}){let o=B()?.user||{},[n,a]=m({firstName:o.firstName||"",lastName:o.lastName||"",username:o.username||""}),[i,u]=m(null),[c,l]=m(!1),r=Object.keys(n).some(v=>n[v].trim()!==(o[v]||"")),s=v=>f=>a({...n,[v]:f.target.value}),p=async()=>{l(!0),u(null);let v=Object.fromEntries(Object.keys(n).filter(f=>n[f].trim()!==(o[f]||"")).map(f=>[f,n[f].trim()]));try{await _(v),D(15),k("Account updated"),u(null)}catch(f){u({err:f.message})}l(!1)},y=()=>F({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Qt()}});return t`
    <${x} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!r||c} onClick=${p}>${c?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${w} header="Your details" footer=${i?.err?t`<span class="err">${i.err}</span>`:`Member since ${o.createdAt?T(new Date(o.createdAt)):"–"}`}>
        <${N} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${v=>a({...n,firstName:Z(v.target.value)})} /><//>
        <${N} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${v=>a({...n,lastName:Z(v.target.value)})} /><//>
        <${N} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${s("username")} /><//>
        <${g} title="Email" detail=${o.email} chevron onClick=${Vt} />
      <//>
      <${w}>
        <${g} icon=${d.key()} tint=${h.settings} title="Change password" chevron onClick=${xt} />
        <${g} icon=${d.phone()} tint=${h.settings} title="Logged-in devices" chevron onClick=${an} />
        <${g} icon=${d.logout()} tint=${h.settings} title="Log out" chevron onClick=${y} />
      <//>
      <${w} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${g} icon=${d.trash()} tint=${h.danger} title="Delete account" danger onClick=${en} />
      <//>
    </div>`}async function Qt(){let e=B()?.user?.id;try{await Ve()}catch{}try{await K()}catch{}ne(),se(),await Be(),q({wipe:!0}),e&&ae(e)}function Vt(){O(e=>t`<${Zt} close=${e} />`)}function Zt({close:e}){let[o,n]=m(""),[a,i]=m("email"),[u,c]=m(""),[l,r]=m(0),[s,p]=m(""),[y,v]=m(!1),f=o.trim().toLowerCase(),$=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f)&&f!==(B()?.user?.email||"").toLowerCase(),C=async A=>{await _({email:f,emailToken:A}),D(20),k("Email updated"),e()},b=async()=>{v(!0),p("");try{(await Ne(f,B()?.user?.firstName)).skipped?await C():(r(Date.now()),i("code"))}catch(A){p(A.message)}v(!1)},R=async(A=u)=>{if(!(y||A.length!==6)){v(!0),p("");try{let M=await xe(f,A);await C(M.emailToken)}catch(M){p(M.message),c(""),v(!1)}}};return t`
    <${x} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?t`
        <${w} footer=${s?t`<span class="err">${s}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${N} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${o} onInput=${A=>{p(""),n(A.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!$||y} onClick=${b}>${y?"Sending…":"Send Code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${f}</b>.</p>
        <${ie} value=${u} onChange=${A=>{p(""),c(A)}} onComplete=${R} />
        ${s&&t`<p class="wiz-err">${s}</p>`}
        <button class="btn btn-primary block" disabled=${u.length!==6||y} onClick=${()=>R()}>${y?"Confirming…":"Confirm"}</button>
        <${re} sentAt=${l} onResend=${b} />`}
    </div>`}function xt(){O(e=>t`<${Xt} close=${e} />`)}function Wn(){O(e=>t`<div class="sheet-body breach">
    <span class="breach-ic">${d.shield()}</span>
    <h2>Your password was in a data breach</h2>
    <p class="muted">The email and password you just logged in with appear in a known data breach on another website. Renuvia wasn’t breached, but anyone with that list could try them here.</p>
    <p class="muted">Change your Renuvia password to one you don’t use anywhere else. If you use this one on other sites, change it there too.</p>
    <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(xt,350)}}>Change Password</button>
    <button class="btn btn-plain block" onClick=${e}>Later</button>
  </div>`)}function Xt({close:e}){let[o,n]=m(""),[a,i]=m(""),[u,c]=m(""),[l,r]=m(!1),s=o&&a.length>=8,p=async()=>{r(!0),c("");try{await Re(o,a),D(15),k("Password changed"),e()}catch(y){c(y.message)}r(!1)};return t`
    <${x} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!s||l} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${w} footer=${u?t`<span class="err">${u}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${N} label="Current"><input type="password" autocomplete="current-password" value=${o} onInput=${y=>n(y.target.value)} /><//>
        <${N} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${y=>i(y.target.value)} /><//>
      <//>
    </div>`}function en(){O(e=>t`<${tn} close=${e} />`)}function tn({close:e}){let o=wt(),[n,a]=m(""),[i,u]=m(!1),[c,l]=m(""),[r,s]=m(!1),[p,y]=m(null),[v,f]=m(""),[$,C]=m(0),b=U();L(()=>{p&&setTimeout(()=>b.current?.focus({preventScroll:!0}),350)},[p]);let R=async()=>{let S=B()?.user?.id;ne(),se(),X(),De(null),q({wipe:!0}),S&&(ae(S),Pe(S,null));try{localStorage.removeItem(`renuvia.push:${S}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),k("Account deleted")},A=async(S=v)=>{if(!r){s(!0),l("");try{try{await K()}catch{}await Le(n,S),await le(),D(20),await R()}catch(de){s(!1),f(""),l(de.message),de.data?.needsCode&&y(p||{emailHint:"your email"})}}},M=async()=>{if(!(r||!n)){s(!0),l("");try{let S=await V(n);if(S.skipped)return s(!1),A("");y({emailHint:S.emailHint}),C(Date.now()),f("")}catch(S){l(S.message)}s(!1)}};return t`
    <${x} title="Delete account" left=${t`<button class="link" onClick=${p?()=>{y(null),l(""),f("")}:e}>${p?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${p?t`
        <div class="del-code">
          <div class="wiz-emoji">${He("ui:mail")}</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${p.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Xe} email=${p.emailHint} />
          <${ie} inputRef=${b} value=${v} onChange=${S=>{l(""),f(S)}} />
          <${re} sentAt=${$} onResend=${async()=>{try{await V(n),C(Date.now()),f(""),k("New code sent")}catch(S){l(S.message)}}} />
          ${c&&t`<p class="auth-err center">${c}</p>`}
          <button class="btn btn-danger block" disabled=${v.length!==6||r} onClick=${()=>A()}>${r?"Deleting…":"Delete My Account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        ${o?.state==="active"&&t`<div class="card pad del-plan">
          <p><b>Your ${o.planName} plan ends too.</b> It’s cancelled straight away, so you won’t be charged again${o.refundable?"":", with no refund for the rest of this period"}.</p>
          ${o.refundable&&t`<p>You’re within 14 days of subscribing: cancel for a refund first, then delete your account.</p>
            <button class="btn btn-tinted sm" onClick=${()=>{e(),setTimeout(St,350)}}>Cancel and Get a Refund</button>`}
        </div>`}
        <${w} header="Step 1 of 2 · Your password" footer=${c?t`<span class="err">${c}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${N} label="Password"><div class="tf-row"><input type=${i?"text":"password"} autocomplete="current-password" value=${n}
            onInput=${S=>{l(""),a(S.target.value)}} onKeyDown=${S=>S.key==="Enter"&&M()} />
            <${Ze} on=${i} set=${u} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!n||r} onClick=${M}>${r?"Checking…":"Continue"}</button>`}
    </div>`}function nn(){O(e=>t`<${on} close=${e} />`,{tall:!0})}function on({close:e}){let o=H(),[n,a]=m(""),[i,u]=m(P()),c=[...o.profile.weights].sort((r,s)=>s.date.localeCompare(r.date)),l=()=>{let r=parseFloat(n);r>20&&r<400&&(D(12),I(s=>{s.profile.weights=s.profile.weights.filter(p=>p.date!==i),s.profile.weights.push({date:i,kg:r})}),a(""),k("Weight logged"))};return t`
    <${x} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${w}>
        <${N} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${j(o.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${r=>a(r.target.value)} onKeyDown=${r=>r.key==="Enter"&&l()} /><//>
        <${N} label="Date"><input type="date" value=${i} max=${P()} onInput=${r=>u(r.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${l}>Log Weight</button>
      <${w} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${c.map(r=>t`<div class="row" key=${r.date}>
          <span class="row-main"><span class="row-title">${r.kg.toFixed(1)} kg</span><span class="row-sub">${T(r.date)}</span></span>
          <span class="row-detail">BMI ${Y(r.kg,o.profile.heightCm).toFixed(1)}</span>
          ${c.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>I(s=>{s.profile.weights=s.profile.weights.filter(p=>p.date!==r.date)})}>${d.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var sn=e=>{let o=Math.floor((Date.now()-e)/6e4);if(o<2)return"active now";if(o<60)return`${o} min ago`;let n=Math.floor(o/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let a=Math.floor(n/24);return`${a} day${a===1?"":"s"} ago`};function an(){O(e=>t`<${rn} close=${e} />`,{tall:!0})}function rn({close:e}){let[o,n]=m(null),[a,i]=m(""),u=async()=>{i("");try{n(await Ie())}catch(s){i(s.message)}};L(()=>{u()},[]);let c=async s=>{D();try{await Me(s.id),k(`Logged out of ${s.device}`),u()}catch(p){k(p.message)}},l=()=>F({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await Te(),k("Other devices logged out"),u()}catch(s){k(s.message)}}}),r=o?o.sessions.filter(s=>!s.current).length:0;return t`
    <${x} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a&&t`<p class="auth-err center">${a}</p>`}
      ${!o&&!a&&t`<${We} rows=${2} avatar />`}
      ${o&&t`<${w} footer=${o.trusted?`${o.trusted} device${o.trusted===1?" is":"s are"} remembered, so ${o.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${o.sessions.map(s=>t`<div class="row" key=${s.id}>
          <span class="row-ic tinted" style="--c:${s.current?h.health:h.settings}">${/iPhone|Android|iPad/.test(s.device)?d.phone():d.laptop()}</span>
          <span class="row-main"><span class="row-title">${s.device}</span>
            <span class="row-sub">${s.current?"This device":`Last active ${sn(s.lastSeen)}`} · since ${T(new Date(s.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!s.current&&t`<button class="link sm danger" onClick=${()=>c(s)}>Log out</button>`}
        </div>`)}
      <//>
      ${r>0&&t`<button class="btn btn-plain danger block" onClick=${l}>Log Out All Other Devices</button>`}`}
    </div>`}function cn({s:e,header:o="Notifications"}){let n=e.notifyPrefs,[a,i]=m(W()),[u,c]=m(!1),[l,r]=m(""),s=$=>I(C=>{C.notifyPrefs={...C.notifyPrefs,...$}}),p=te(),[,y]=m(0);L(()=>{let $=()=>{document.visibilityState==="visible"&&(i(W()),y(C=>C+1))};return document.addEventListener("visibilitychange",$),()=>document.removeEventListener("visibilitychange",$)},[]);let v=async $=>{if(!u){r(""),c(!0);try{$?(await Ge(),k("Notifications on")):(await K(),k("Notifications off"))}catch(C){r(C.message)}i(W()),c(!1)}},f;return p?Ke()&&!ze()?f="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":_e()?Ue()==="denied"&&!a.enabled?f=qe("denied"):f="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":f="This browser doesn’t support push notifications.":f="Notifications aren’t set up on the server yet.",t`<${w} header=${o} footer=${l?t`<span class="err">${l}</span>`:f}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${u&&t`<span class="row-sub">Working…</span>`}</span>
      ${p?t`<${E} on=${a.enabled} label="Notifications" onChange=${v} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${tt()&&t`<${g} icon=${d.phone()} tint=${h.tools} title=${et().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${nt} />`}
    ${a.enabled&&p&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${E} on=${n.milestones} label="Milestones" onChange=${$=>s({milestones:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&t`<input type="time" class="time-in" value=${n.checkinAt} onChange=${$=>$.target.value&&s({checkinAt:$.target.value})} />`}
        <${E} on=${n.checkin} label="Check-in reminder" onChange=${$=>s({checkin:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.goals()}</span>
        <span class="row-main"><span class="row-title">Habit reminder</span><span class="row-sub">Habits not ticked yet today. A habit can have its own time in its settings</span></span>
        ${n.habits&&t`<input type="time" class="time-in" value=${n.habitsAt} onChange=${$=>$.target.value&&s({habitsAt:$.target.value})} />`}
        <${E} on=${n.habits} label="Habit reminder" onChange=${$=>s({habits:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.dumbbell()}</span>
        <span class="row-main"><span class="row-title">Workout days</span><span class="row-sub">On days you’ve planned a workout and haven’t trained yet</span></span>
        ${e.fitness.planAt&&t`<input type="time" class="time-in" value=${e.fitness.planAt} onChange=${$=>$.target.value&&I(C=>{C.fitness.planAt=$.target.value})} />`}
        <${E} on=${!!e.fitness.planAt} label="Workout days reminder" onChange=${$=>I(C=>{C.fitness.planAt=$?"08:00":""})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&t`<input type="time" class="time-in" value=${n.recapAt} onChange=${$=>$.target.value&&s({recapAt:$.target.value})} />`}
        <${E} on=${n.recap} label="Weekly recap" onChange=${$=>s({recap:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${E} on=${n.buddies} label="Buddy notifications" onChange=${$=>s({buddies:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${d.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${E} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${$=>s({nudges:$})} />
      </div>`}
  <//>`}export{Pt as a,Fn as b,Wt as c,jt as d,_t as e,Kt as f,Ut as g,qt as h,Gt as i,Jt as j,Qt as k,Vt as l,Zt as m,xt as n,Wn as o,Xt as p,en as q,tn as r,nn as s,on as t,sn as u,an as v,rn as w,cn as x};
