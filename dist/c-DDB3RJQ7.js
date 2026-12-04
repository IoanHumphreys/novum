/*r1*/
import{b as vt}from"./c-4RLW3JOX.js";import{a as yt}from"./c-V7B4MRMP.js";import{a as Ge,b as Je,c as oe,e as se,f as Qe,g as ae,h as dt,i as ut,l as pt,o as mt,p as ft,q as gt,r as bt,u as Ct,v as At}from"./c-FJNWOQQM.js";import{a as te,b as Ye,c as _e,d as ze,e as Ke,f as Ue,g as W,i as qe,j as U,l as ne,m as Xe,n as et,r as tt}from"./c-ZDOEM7PA.js";import{c as Ve,d as ie,e as re,f as Ze}from"./c-SGCQ3UHU.js";import{e as wt,p as kt,x as St}from"./c-V4UDZGQS.js";import{f as ht}from"./c-7MCG2OFW.js";import{e as nt,g as ot,l as st,q as at,r as it,t as rt,u as ct,z as lt}from"./c-IBBONJV4.js";import{e as je}from"./c-IUZDRVQ7.js";import{m as F,t as He}from"./c-65DLM475.js";import{A as Le,B as Pe,C as Ie,D as Me,c as B,d as Ae,f as De,j as Oe,k as Ne,r as xe,s as Be,t as _,u as Ee,v as Z,w as Re}from"./c-T3QVEWKF.js";import{a as $t}from"./c-AKEHWRIX.js";import{d as We}from"./c-HUXIUMHP.js";import{$ as J,Aa as N,Ba as z,Ca as u,G as P,Ga as D,H as me,Ha as ee,Ja as x,K as fe,Ka as Te,Ma as E,N as M,Na as w,O as ge,Oa as g,Pa as O,Q as ye,R as H,S as be,Ta as k,U as G,Ua as Fe,V as T,W as ve,Wa as K,Z as we,_ as ke,aa as Se,b as $,c as L,e as q,f as n,h as de,j as ue,la as Ce,m as pe,na as j,oa as Q,pa as Y,qa as V,v as $e,x as he,za as X}from"./c-FJ3BFPOT.js";var Et="renuvia-dayone",Dt=()=>B()?.user?.id||"local";async function ce(){if(!(typeof indexedDB>"u"))try{let e=await new Promise((t,a)=>{let i=indexedDB.open(Et,1);i.onupgradeneeded=()=>{i.result.createObjectStore("full",{keyPath:"key"}),i.result.createObjectStore("thumbs",{keyPath:"key"})},i.onsuccess=()=>t(i.result),i.onerror=()=>a(i.error)}),o=IDBKeyRange.bound(`${Dt()}:`,`${Dt()}:￿`);await new Promise(t=>{let a=e.transaction(["full","thumbs"],"readwrite");a.objectStore("full").delete(o),a.objectStore("thumbs").delete(o),a.oncomplete=t,a.onerror=t,a.onabort=t}),e.close()}catch{}}var Rt=K(()=>import("./c-XJVMCXYM.js"),"openAdmin"),Lt=K(()=>import("./c-2CU2522G.js"),"openPrivacy"),Pt=K(()=>import("./c-GMD7EK7G.js"),"openCredits"),h={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function It(){let[e,o]=$(Ge());L(()=>Je(o),[]),z(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(d=>{let c=Math.round((Date.now()-d)/6e4);return c<1?"just now":c<60?`${c} min ago`:`${Math.round(c/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],i={syncing:u.refresh,synced:u.cloud,offline:u.wifiOff,error:u.alert,idle:u.cloud}[e.state]();return n`<${g} icon=${i} tint=${e.state==="error"?h.danger:h.settings} title="Account sync" sub=${a} onClick=${()=>{N(),oe()}} />`}function Nt(){let[e,o]=$(H());return L(()=>be(t=>o(t)),[]),e}var Mt=(e,o)=>`${e} ${o}${e===1?"":"s"}`;function Tt({s:e}){let o=z(6e4),t=e.quits.filter(c=>J(c).getTime()<=o),a=t.length?Math.max(...t.map(c=>Math.floor(Se(c,o)/864e5))):0,i=Ct(e,o),d=Ce(e);return n`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${ge(i,0)}</b><span>saved</span></div>
    <div><b>${d}</b><span>check-in streak</span></div>
  </div>`}function Ft({s:e}){let o=Array.from({length:7},(l,r)=>{let s=fe(new Date,r-6);return{d:s,mood:e.checkins[P(s)]?.mood||0}}),t=o.map(l=>l.mood).filter(Boolean),a=t.length?$e[Math.round(t.reduce((l,r)=>l+r,0)/t.length)-1]:null,i=e.cravings.filter(l=>l.beaten&&l.t>Date.now()-7*864e5).length,d=[i&&`${i} ${i===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind",c=d.charAt(0).toUpperCase()+d.slice(1);return n`<button class="card prog-card tap" onClick=${vt} aria-label="Progress">
    <div class="pc-top"><span class="row-ic pc-ic">${u.pulse()}</span><span class="pc-t"><b>Progress</b><small>Your last 7 days</small></span><span class="row-chev">${u.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${o.map(({d:l,mood:r},s)=>n`<div key=${s} class="pc-day ${s===6?"today":""}">
      <small>${l.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${r?"has":""} style=${r?`--c:${he[r-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${c}</div>
  </button>`}function Wn({s:e}){let[o,t]=$(0),a=async()=>{await Promise.all([Promise.resolve(oe()).catch(()=>{}),Be().catch(()=>{}),rt(),ut()]),t(b=>b+1)},i=e.profile,d=B()?.user||{},c=j(i),l=Y(c,i.heightCm),r=V(l),s=e.quits.filter(b=>pe(b)),p=ct(),y=z(6e4),v=W(),f=pt(),m=[...new Set(f.items.filter(b=>b.kind==="cheer"&&b.data?.kind==="water"&&y-b.at<7*864e5).map(b=>b.who.firstName))],A=n`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Jt}>${u.gear()}</button>`;return n`<${Te} title="Profile" titleRight=${A} onRefresh=${a}>
    <${at} key=${o} s=${e} />
    ${e.quits.length>0&&n`<${Tt} s=${e} />`}
    <section class="group"><${st} s=${e} waterers=${m} /></section>
    <${dt} />
    <section class="group"><${Ft} s=${e} /></section>
    <section class="group">
      <button class="card ai-card find-card tap" onClick=${()=>it("discover")}>
        <span class="row-ic find-ic ai-ic">${u.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${u.chevron()}</span>
      </button>
    </section>
    <section class="group"><${ot} earned=${nt(e,y)} mine s=${e} /></section>

    <${w} header="Your quits">
      ${e.quits.map(b=>{let R=J(b).getTime(),C=Math.floor((y-R)/864e5);return n`<${g} key=${b.id} icon=${n`<${He} q=${b} />`} tint=${b.color} title=${b.label}
          detail=${R>y?"Quit day soon":Mt(C,"day")} chevron onClick=${()=>ft(b.id)} />`})}
      ${e.quits.length<ue.length&&n`<${g} icon=${u.plus()} tint=${h.tools} title="Add something to quit" chevron onClick=${mt} />`}
    <//>

    <${w} header="Staying quit">
      <${g} icon=${u.heart()} tint=${h.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${ht} />
      <${g} icon=${u.mail()} tint=${h.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${je} />
      <${g} icon=${u.calendar()} tint=${h.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(b=>!b.outcome&&b.date>=P()).length||"Add"} chevron onClick=${$t} />
      ${e.quits.some(b=>b.monthly>0)&&n`<${g} icon=${u.gift()} tint=${h.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${At} />`}
    <//>

    <${w} header="Health">
      ${s.length>0&&n`<${g} icon=${u.pulse()} tint=${h.health} title="Recovery timeline" chevron onClick=${()=>gt(s[0].id)} />`}
      <${g} icon=${u.person()} tint=${h.health} title="Body" chevron onClick=${Ht}
        detail=${n`<span class="body-detail">${c?`${c.toFixed(1)} kg`:"Add weight"}${l&&n`<span class="pill sm ${r.tone}">BMI ${l.toFixed(1)}</span>`}</span>`} />
    <//>

    <${w} header="Friends">
      <${g} icon=${u.users()} tint=${h.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${lt} />    <//>


    <${w} header="Settings">
      <${kt} />
      <${g} icon=${u.bell()} tint=${h.settings} title="Notifications" detail=${te()?v.enabled?"On":"Off":"Not set up"} chevron onClick=${Yt} />
      <${g} icon=${u.shield()} tint=${h.settings} title="Your data & privacy" chevron onClick=${zt} />
      <${g} icon=${u.compass()} tint=${h.settings} title="Show the tour again" chevron onClick=${bt} />
      ${d.isAdmin&&(yt()?n`<${g} icon=${u.sliders()} tint=${h.settings} title="Admin" chevron onClick=${Rt} />`:n`<${g} icon=${u.sliders()} tint=${h.settings} title="Admin" detail="Computer only" onClick=${()=>{N(),k("Admin opens on a laptop or computer. Go to renuvia.app/admin there.")}} />`)}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${de}</span>
      <${Wt} />
    </div>
  <//>`}var Ot=e=>/^\d+$/.test(e)?`v${Math.floor(e/100)}.${String(e%100).padStart(2,"0")}`:`Version ${e}`;function Wt(){let e=navigator.serviceWorker,[o,t]=$(!!e?.controller),[a,i]=$(""),[d,c]=$(!1);L(()=>{if(!e)return;let p=()=>{t(!!e.controller);try{e.controller?.postMessage("version")}catch{}},y=v=>{v.data?.swVersion&&i(String(v.data.swVersion).replace(/^renuvia-v/,""))};return e.addEventListener("message",y),e.addEventListener("controllerchange",p),p(),()=>{e.removeEventListener("message",y),e.removeEventListener("controllerchange",p)}},[]);let l="renuvia-v202".replace(/^renuvia-v/,""),r=async()=>{if(!(d||!window.__renuviaCheckUpdate)){N(),c(!0);try{await window.__renuviaCheckUpdate(),k(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{k("Couldn’t check. Are you online?")}finally{c(!1)}}},s=o?a&&a!==l?`Offline copy ${Ot(a)}`:"Offline copy ready":"Offline copy not running";return n`<button class="tiny app-status" onClick=${r}>${Ot(l)} · ${s}<br />${d?"Checking…":"Tap to check for updates"}</button>`}function Ht(){D(e=>n`<${jt} close=${e} />`,{tall:!0})}function jt({close:e}){let t=Nt().profile,a=j(t),i=Y(a,t.heightCm),d=V(i),c=Q(t),l=i?Math.max(0,Math.min(100,(i-15)/20*100)):0;return n`
    <${x} title="Body" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${w}>
        <${g} icon=${u.ruler()} tint=${h.health} title="Age and height" detail=${`${c??"–"} · ${t.heightCm?`${t.heightCm} cm`:"–"}`} chevron onClick=${qt} />
        <${g} icon=${u.scale()} tint=${h.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${on} />
      <//>
      <${w} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${i?i.toFixed(1):"–"}</div></div><span class="pill ${d.tone}">${d.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${i&&n`<b style="left:${l}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Yt(){D(e=>n`<${_t} close=${e} />`,{tall:!0})}function _t({close:e}){let o=Nt();return n`
    <${x} title="Notifications" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${ln} s=${o} header=${null} /></div>`}function zt(){D(e=>n`<${Kt} close=${e} />`,{tall:!0})}function Kt({close:e}){let o=q(),t=async a=>{let i=a.target.files[0];if(a.target.value="",!i)return;let d=await i.text(),c="";try{let l=JSON.parse(d);c=l.exportedAt?` from ${M(new Date(l.exportedAt))}`:""}catch{k("That file isn’t valid JSON");return}F({title:"Restore backup",text:`Replace everything in your account with the backup${c}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{ke(d),k("Backup restored")}catch(l){k(l.message)}}})};return n`
    <${x} title="Your data & privacy" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${w} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${It} />
        <${g} icon=${u.doc()} tint=${h.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Lt} />
        <${g} icon=${u.star()} tint=${h.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${Pt} />
      <//>
      <${w} header="Backups">
        <${g} icon=${u.share()} tint=${h.tools} title="Download my data" sub="Everything: progress, Renu chats, buddies and account" chevron onClick=${Ut} />
        <${g} icon=${u.download()} tint=${h.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>o.current.click()} />
        <input type="file" accept="application/json,.json" ref=${o} onChange=${t} hidden />
      <//>
      <${w} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${g} icon=${u.undo()} tint=${h.danger} title="Start over" danger onClick=${()=>F({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{ee(),ce(),ve(ye()),k("Fresh start")}})} />
      <//>
    </div>`}async function Ut(){let e=B()?.user||{},o=null;try{o=await De("GET","/me/export")}catch{}let t=we({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""},o),a=`renuvia-my-data-${P()}.json`,i=new File([t],a,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[i]})){await navigator.share({files:[i],title:"Renuvia backup"});return}}catch(c){if(c.name==="AbortError")return}let d=document.createElement("a");d.href=URL.createObjectURL(i),d.download=a,document.body.appendChild(d),d.click(),setTimeout(()=>{URL.revokeObjectURL(d.href),d.remove()},1e3),k("Backup saved")}function qt(){D(e=>n`<${Gt} close=${e} />`)}function Gt({close:e}){let o=H().profile,[t,a]=$(o.dob||""),[i,d]=$(o.heightCm?String(o.heightCm):""),c=/^\d{4}-\d{2}-\d{2}$/.test(t)&&me(t)<new Date,l=c&&+i>=100&&+i<=250,r=async()=>{if(t!==o.dob)try{await _({dob:t})}catch(s){k(s.message);return}T(s=>{s.profile.dob=t,s.profile.heightCm=Math.round(+i)}),N(12),e()};return n`
    <${x} title="Age and height" left=${n`<button class="link" onClick=${e}>Cancel</button>`} right=${n`<button class="link b" disabled=${!l} onClick=${r}>Save</button>`} />
    <div class="sheet-body">
      <${w} footer=${c?`${Q({dob:t})} years old`:""}>
        <${O} label="Date of birth"><input type="date" max=${P()} value=${t} onInput=${s=>a(s.target.value)} /><//>
        <${O} label="Height (cm)"><input type="number" inputmode="decimal" value=${i} onInput=${s=>d(s.target.value)} /><//>
      <//>
    </div>`}function Jt(){D(e=>n`<${Qt} close=${e} />`,{tall:!0})}function Qt({close:e}){let o=B()?.user||{},[t,a]=$({firstName:o.firstName||"",lastName:o.lastName||"",username:o.username||""}),[i,d]=$(null),[c,l]=$(!1),r=Object.keys(t).some(v=>t[v].trim()!==(o[v]||"")),s=v=>f=>a({...t,[v]:f.target.value}),p=async()=>{l(!0),d(null);let v=Object.fromEntries(Object.keys(t).filter(f=>t[f].trim()!==(o[f]||"")).map(f=>[f,t[f].trim()]));try{await _(v),N(15),k("Account updated"),d(null)}catch(f){d({err:f.message})}l(!1)},y=()=>F({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Vt()}});return n`
    <${x} title="Account" left=${n`<button class="link" onClick=${e}>Close</button>`} right=${n`<button class="link b" disabled=${!r||c} onClick=${p}>${c?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${w} header="Your details" footer=${i?.err?n`<span class="err">${i.err}</span>`:`Member since ${o.createdAt?M(new Date(o.createdAt)):"–"}`}>
        <${O} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${t.firstName} onInput=${v=>a({...t,firstName:X(v.target.value)})} /><//>
        <${O} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${t.lastName} onInput=${v=>a({...t,lastName:X(v.target.value)})} /><//>
        <${O} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${t.username} onInput=${s("username")} /><//>
        <${g} title="Email" detail=${o.email} chevron onClick=${Zt} />
      <//>
      <${w}>
        <${g} icon=${u.key()} tint=${h.settings} title="Change password" chevron onClick=${xt} />
        <${g} icon=${u.phone()} tint=${h.settings} title="Logged-in devices" chevron onClick=${rn} />
        <${g} icon=${u.logout()} tint=${h.settings} title="Log out" chevron onClick=${y} />
      <//>
      <${w} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${g} icon=${u.trash()} tint=${h.danger} title="Delete account" danger onClick=${tn} />
      <//>
    </div>`}async function Vt(){let e=B()?.user?.id;try{await Qe()}catch{}try{await U()}catch{}ne(),se(),await xe(),G({wipe:!0}),e&&ae(e)}function Zt(){D(e=>n`<${Xt} close=${e} />`)}function Xt({close:e}){let[o,t]=$(""),[a,i]=$("email"),[d,c]=$(""),[l,r]=$(0),[s,p]=$(""),[y,v]=$(!1),f=o.trim().toLowerCase(),m=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f)&&f!==(B()?.user?.email||"").toLowerCase(),A=async C=>{await _({email:f,emailToken:C}),N(20),k("Email updated"),e()},b=async()=>{v(!0),p("");try{(await Oe(f,B()?.user?.firstName)).skipped?await A():(r(Date.now()),i("code"))}catch(C){p(C.message)}v(!1)},R=async(C=d)=>{if(!(y||C.length!==6)){v(!0),p("");try{let I=await Ne(f,C);await A(I.emailToken)}catch(I){p(I.message),c(""),v(!1)}}};return n`
    <${x} title="Change email" left=${n`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?n`
        <${w} footer=${s?n`<span class="err">${s}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${O} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${o} onInput=${C=>{p(""),t(C.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!m||y} onClick=${b}>${y?"Sending…":"Send Code"}</button>`:n`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${f}</b>.</p>
        <${ie} value=${d} onChange=${C=>{p(""),c(C)}} onComplete=${R} />
        ${s&&n`<p class="wiz-err">${s}</p>`}
        <button class="btn btn-primary block" disabled=${d.length!==6||y} onClick=${()=>R()}>${y?"Confirming…":"Confirm"}</button>
        <${re} sentAt=${l} onResend=${b} />`}
    </div>`}function xt(){D(e=>n`<${en} close=${e} />`)}function Hn(){D(e=>n`<div class="sheet-body breach">
    <span class="breach-ic">${u.shield()}</span>
    <h2>Your password was in a data breach</h2>
    <p class="muted">The email and password you just logged in with appear in a known data breach on another website. Renuvia wasn’t breached, but anyone with that list could try them here.</p>
    <p class="muted">Change your Renuvia password to one you don’t use anywhere else. If you use this one on other sites, change it there too.</p>
    <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(xt,350)}}>Change Password</button>
    <button class="btn btn-plain block" onClick=${e}>Later</button>
  </div>`)}function en({close:e}){let[o,t]=$(""),[a,i]=$(""),[d,c]=$(""),[l,r]=$(!1),s=o&&a.length>=8,p=async()=>{r(!0),c("");try{await Ee(o,a),N(15),k("Password changed"),e()}catch(y){c(y.message)}r(!1)};return n`
    <${x} title="Change password" left=${n`<button class="link" onClick=${e}>Cancel</button>`} right=${n`<button class="link b" disabled=${!s||l} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${w} footer=${d?n`<span class="err">${d}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${O} label="Current"><input type="password" autocomplete="current-password" value=${o} onInput=${y=>t(y.target.value)} /><//>
        <${O} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${y=>i(y.target.value)} /><//>
      <//>
    </div>`}function tn(){D(e=>n`<${nn} close=${e} />`)}function nn({close:e}){let o=wt(),[t,a]=$(""),[i,d]=$(!1),[c,l]=$(""),[r,s]=$(!1),[p,y]=$(null),[v,f]=$(""),[m,A]=$(0),b=q();L(()=>{p&&setTimeout(()=>b.current?.focus({preventScroll:!0}),350)},[p]);let R=async()=>{let S=B()?.user?.id;ne(),se(),ee(),Ae(null),G({wipe:!0}),S&&(ae(S),Le(S,null));try{localStorage.removeItem(`renuvia.push:${S}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),k("Account deleted")},C=async(S=v)=>{if(!r){s(!0),l("");try{try{await U()}catch{}await Re(t,S),await ce(),N(20),await R()}catch(le){s(!1),f(""),l(le.message),le.data?.needsCode&&y(p||{emailHint:"your email"})}}},I=async()=>{if(!(r||!t)){s(!0),l("");try{let S=await Z(t);if(S.skipped)return s(!1),C("");y({emailHint:S.emailHint}),A(Date.now()),f("")}catch(S){l(S.message)}s(!1)}};return n`
    <${x} title="Delete account" left=${n`<button class="link" onClick=${p?()=>{y(null),l(""),f("")}:e}>${p?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${p?n`
        <div class="del-code">
          <div class="wiz-emoji">${We("ui:mail")}</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${p.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ze} email=${p.emailHint} />
          <${ie} inputRef=${b} value=${v} onChange=${S=>{l(""),f(S)}} />
          <${re} sentAt=${m} onResend=${async()=>{try{await Z(t),A(Date.now()),f(""),k("New code sent")}catch(S){l(S.message)}}} />
          ${c&&n`<p class="auth-err center">${c}</p>`}
          <button class="btn btn-danger block" disabled=${v.length!==6||r} onClick=${()=>C()}>${r?"Deleting…":"Delete My Account"}</button>
        </div>`:n`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        ${o?.state==="active"&&n`<div class="card pad del-plan">
          <p><b>Your ${o.planName} plan ends too.</b> It’s cancelled straight away, so you won’t be charged again${o.refundable?"":", with no refund for the rest of this period"}.</p>
          ${o.refundable&&n`<p>You’re within 14 days of subscribing: cancel for a refund first, then delete your account.</p>
            <button class="btn btn-tinted sm" onClick=${()=>{e(),setTimeout(St,350)}}>Cancel and Get a Refund</button>`}
        </div>`}
        <${w} header="Step 1 of 2 · Your password" footer=${c?n`<span class="err">${c}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${O} label="Password"><div class="tf-row"><input type=${i?"text":"password"} autocomplete="current-password" value=${t}
            onInput=${S=>{l(""),a(S.target.value)}} onKeyDown=${S=>S.key==="Enter"&&I()} />
            <${Ve} on=${i} set=${d} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!t||r} onClick=${I}>${r?"Checking…":"Continue"}</button>`}
    </div>`}function on(){D(e=>n`<${sn} close=${e} />`,{tall:!0})}function sn({close:e}){let o=H(),[t,a]=$(""),[i,d]=$(P()),c=[...o.profile.weights].sort((r,s)=>s.date.localeCompare(r.date)),l=()=>{let r=parseFloat(t);r>20&&r<400&&(N(12),T(s=>{s.profile.weights=s.profile.weights.filter(p=>p.date!==i),s.profile.weights.push({date:i,kg:r})}),a(""),k("Weight logged"))};return n`
    <${x} title="Weight" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${w}>
        <${O} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${j(o.profile)?.toFixed(1)??"70.0"} value=${t}
          onInput=${r=>a(r.target.value)} onKeyDown=${r=>r.key==="Enter"&&l()} /><//>
        <${O} label="Date"><input type="date" value=${i} max=${P()} onInput=${r=>d(r.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(t)>20)} onClick=${l}>Log Weight</button>
      <${w} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${c.map(r=>n`<div class="row" key=${r.date}>
          <span class="row-main"><span class="row-title">${r.kg.toFixed(1)} kg</span><span class="row-sub">${M(r.date)}</span></span>
          <span class="row-detail">BMI ${Y(r.kg,o.profile.heightCm).toFixed(1)}</span>
          ${c.length>1&&n`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>T(s=>{s.profile.weights=s.profile.weights.filter(p=>p.date!==r.date)})}>${u.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var an=e=>{let o=Math.floor((Date.now()-e)/6e4);if(o<2)return"active now";if(o<60)return`${o} min ago`;let t=Math.floor(o/60);if(t<24)return`${t} hr${t===1?"":"s"} ago`;let a=Math.floor(t/24);return`${a} day${a===1?"":"s"} ago`};function rn(){D(e=>n`<${cn} close=${e} />`,{tall:!0})}function cn({close:e}){let[o,t]=$(null),[a,i]=$(""),d=async()=>{i("");try{t(await Pe())}catch(s){i(s.message)}};L(()=>{d()},[]);let c=async s=>{N();try{await Ie(s.id),k(`Logged out of ${s.device}`),d()}catch(p){k(p.message)}},l=()=>F({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await Me(),k("Other devices logged out"),d()}catch(s){k(s.message)}}}),r=o?o.sessions.filter(s=>!s.current).length:0;return n`
    <${x} title="Logged-in devices" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a&&n`<p class="auth-err center">${a}</p>`}
      ${!o&&!a&&n`<${Fe} rows=${2} avatar />`}
      ${o&&n`<${w} footer=${o.trusted?`${o.trusted} device${o.trusted===1?" is":"s are"} remembered, so ${o.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${o.sessions.map(s=>n`<div class="row" key=${s.id}>
          <span class="row-ic tinted" style="--c:${s.current?h.health:h.settings}">${/iPhone|Android|iPad/.test(s.device)?u.phone():u.laptop()}</span>
          <span class="row-main"><span class="row-title">${s.device}</span>
            <span class="row-sub">${s.current?"This device":`Last active ${an(s.lastSeen)}`} · since ${M(new Date(s.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!s.current&&n`<button class="link sm danger" onClick=${()=>c(s)}>Log out</button>`}
        </div>`)}
      <//>
      ${r>0&&n`<button class="btn btn-plain danger block" onClick=${l}>Log Out All Other Devices</button>`}`}
    </div>`}function ln({s:e,header:o="Notifications"}){let t=e.notifyPrefs,[a,i]=$(W()),[d,c]=$(!1),[l,r]=$(""),s=m=>T(A=>{A.notifyPrefs={...A.notifyPrefs,...m}}),p=te(),[,y]=$(0);L(()=>{let m=()=>{document.visibilityState==="visible"&&(i(W()),y(A=>A+1))};return document.addEventListener("visibilitychange",m),()=>document.removeEventListener("visibilitychange",m)},[]);let v=async m=>{if(!d){r(""),c(!0);try{m?(await qe(),k("Notifications on")):(await U(),k("Notifications off"))}catch(A){r(A.message)}i(W()),c(!1)}},f;return p?ze()&&!_e()?f="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":Ye()?Ke()==="denied"&&!a.enabled?f=Ue("denied"):f="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":f="This browser doesn’t support push notifications.":f="Notifications aren’t set up on the server yet.",n`<${w} header=${o} footer=${l?n`<span class="err">${l}</span>`:f}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${h.tools}`}>${u.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${d&&n`<span class="row-sub">Working…</span>`}</span>
      ${p?n`<${E} on=${a.enabled} label="Notifications" onChange=${v} />`:n`<span class="row-detail">Not set up</span>`}
    </div>
    ${et()&&n`<${g} icon=${u.phone()} tint=${h.tools} title=${Xe().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${tt} />`}
    ${a.enabled&&p&&n`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${u.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${E} on=${t.milestones} label="Milestones" onChange=${m=>s({milestones:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${u.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${t.checkin&&n`<input type="time" class="time-in" value=${t.checkinAt} onChange=${m=>m.target.value&&s({checkinAt:m.target.value})} />`}
        <${E} on=${t.checkin} label="Check-in reminder" onChange=${m=>s({checkin:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${u.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${t.habits&&n`<input type="time" class="time-in" value=${t.habitsAt} onChange=${m=>m.target.value&&s({habitsAt:m.target.value})} />`}
        <${E} on=${t.habits} label="Habit nudges" onChange=${m=>s({habits:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${u.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${t.recap&&n`<input type="time" class="time-in" value=${t.recapAt} onChange=${m=>m.target.value&&s({recapAt:m.target.value})} />`}
        <${E} on=${t.recap} label="Weekly recap" onChange=${m=>s({recap:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${u.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${E} on=${t.buddies} label="Buddy notifications" onChange=${m=>s({buddies:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${h.tools}`}>${u.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${E} on=${t.nudges!==!1} label="Heads-up before tough times" onChange=${m=>s({nudges:m})} />
      </div>`}
  <//>`}export{It as a,Wn as b,Ht as c,Yt as d,zt as e,Ut as f,qt as g,Gt as h,Jt as i,Qt as j,Vt as k,Zt as l,Xt as m,xt as n,Hn as o,en as p,tn as q,nn as r,on as s,sn as t,an as u,rn as v,cn as w,ln as x};
