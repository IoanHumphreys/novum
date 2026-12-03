/*r1*/
import{b as yt}from"./c-2TGGBMTW.js";import{a as qe,b as Ge,c as ne,e as oe,f as Je,g as se,h as lt,i as dt,l as ut,o as ht,p as mt,q as gt,r as ft,u as vt,v as wt}from"./c-5UWRCNIN.js";import{a as ee,b as je,c as _e,d as ze,e as Ye,f as Ke,g as F,i as Ue,j as K,l as te,m as Ze,n as Xe,r as et}from"./c-55HQS7HX.js";import{c as Qe,d as ae,e as ie,f as Ve}from"./c-AGXPBGJC.js";import{n as bt}from"./c-NIQQEB3N.js";import{f as $t}from"./c-BYH3ZVTN.js";import{e as tt,g as nt,l as ot,q as st,r as at,t as it,u as rt,z as ct}from"./c-7X5U3L5F.js";import{e as He}from"./c-IECVPX5X.js";import{m as T,t as We}from"./c-KWZD4ONF.js";import{A as Re,B as Le,C as Pe,D as Ie,c as x,d as Ce,f as Ae,j as De,k as Oe,r as Ne,s as xe,t as _,u as Ee,v as V,w as Be}from"./c-EIEP73QQ.js";import{a as pt}from"./c-K5UP67BU.js";import{d as Fe}from"./c-KDZGUY6L.js";import{$ as G,Aa as E,Ba as z,Ca as u,G as P,Ga as D,H as he,Ha as X,Ja as N,K as me,Ka as Me,Ma as R,N as I,Na as k,O as ge,Oa as f,Pa as O,Q as fe,R as W,S as ye,Ta as S,U as q,Ua as Te,V as M,W as be,Wa as Y,Z as ve,_ as we,aa as ke,b as p,c as L,e as U,f as t,h as le,j as de,la as Se,m as ue,na as H,oa as J,pa as j,qa as Q,v as pe,x as $e,za as Z}from"./c-JFW7XU6C.js";var Ot="renuvia-dayone",kt=()=>x()?.user?.id||"local";async function re(){if(!(typeof indexedDB>"u"))try{let e=await new Promise((n,a)=>{let i=indexedDB.open(Ot,1);i.onupgradeneeded=()=>{i.result.createObjectStore("full",{keyPath:"key"}),i.result.createObjectStore("thumbs",{keyPath:"key"})},i.onsuccess=()=>n(i.result),i.onerror=()=>a(i.error)}),o=IDBKeyRange.bound(`${kt()}:`,`${kt()}:￿`);await new Promise(n=>{let a=e.transaction(["full","thumbs"],"readwrite");a.objectStore("full").delete(o),a.objectStore("thumbs").delete(o),a.oncomplete=n,a.onerror=n,a.onabort=n}),e.close()}catch{}}var Nt=Y(()=>import("./c-B5FSGDEQ.js"),"openAdmin"),xt=Y(()=>import("./c-GWEV3VMN.js"),"openPrivacy"),Et=Y(()=>import("./c-JVMVMDYF.js"),"openCredits"),$={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function Bt(){let[e,o]=p(qe());L(()=>Ge(o),[]),z(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(c=>{let r=Math.round((Date.now()-c)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],i={syncing:u.refresh,synced:u.cloud,offline:u.wifiOff,error:u.alert,idle:u.cloud}[e.state]();return t`<${f} icon=${i} tint=${e.state==="error"?$.danger:$.settings} title="Account sync" sub=${a} onClick=${()=>{E(),ne()}} />`}function Ct(){let[e,o]=p(W());return L(()=>ye(n=>o(n)),[]),e}var Rt=(e,o)=>`${e} ${o}${e===1?"":"s"}`;function Lt({s:e}){let o=z(6e4),n=e.quits.filter(r=>G(r).getTime()<=o),a=n.length?Math.max(...n.map(r=>Math.floor(ke(r,o)/864e5))):0,i=vt(e,o),c=Se(e);return t`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${ge(i,0)}</b><span>saved</span></div>
    <div><b>${c}</b><span>check-in streak</span></div>
  </div>`}function Pt({s:e}){let o=Array.from({length:7},(d,l)=>{let s=me(new Date,l-6);return{d:s,mood:e.checkins[P(s)]?.mood||0}}),n=o.map(d=>d.mood).filter(Boolean),a=n.length?pe[Math.round(n.reduce((d,l)=>d+l,0)/n.length)-1]:null,i=e.cravings.filter(d=>d.beaten&&d.t>Date.now()-7*864e5).length,c=[i&&`${i} ${i===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind",r=c.charAt(0).toUpperCase()+c.slice(1);return t`<button class="card prog-card tap" onClick=${yt} aria-label="Progress">
    <div class="pc-top"><span class="row-ic pc-ic">${u.pulse()}</span><span class="pc-t"><b>Progress</b><small>Your last 7 days</small></span><span class="row-chev">${u.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${o.map(({d,mood:l},s)=>t`<div key=${s} class="pc-day ${s===6?"today":""}">
      <small>${d.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${l?"has":""} style=${l?`--c:${$e[l-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function Pn({s:e}){let[o,n]=p(0),a=async()=>{await Promise.all([Promise.resolve(ne()).catch(()=>{}),xe().catch(()=>{}),it(),dt()]),n(v=>v+1)},i=e.profile,c=x()?.user||{},r=H(i),d=j(r,i.heightCm),l=Q(d),s=e.quits.filter(v=>ue(v)),m=rt(),y=z(6e4),g=F(),b=ut(),h=[...new Set(b.items.filter(v=>v.kind==="cheer"&&v.data?.kind==="water"&&y-v.at<7*864e5).map(v=>v.who.firstName))],A=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Kt}>${u.gear()}</button>`;return t`<${Me} title="Profile" titleRight=${A} onRefresh=${a}>
    <${st} key=${o} s=${e} />
    ${e.quits.length>0&&t`<${Lt} s=${e} />`}
    <section class="group"><${ot} s=${e} waterers=${h} /></section>
    <${lt} />
    <section class="group"><${Pt} s=${e} /></section>
    <section class="group">
      <button class="card ai-card find-card tap" onClick=${()=>at("discover")}>
        <span class="row-ic find-ic ai-ic">${u.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${u.chevron()}</span>
      </button>
    </section>
    <section class="group"><${nt} earned=${tt(e,y)} mine s=${e} /></section>

    <${k} header="Your quits">
      ${e.quits.map(v=>{let B=G(v).getTime(),C=Math.floor((y-B)/864e5);return t`<${f} key=${v.id} icon=${t`<${We} q=${v} />`} tint=${v.color} title=${v.label}
          detail=${B>y?"Quit day soon":Rt(C,"day")} chevron onClick=${()=>mt(v.id)} />`})}
      ${e.quits.length<de.length&&t`<${f} icon=${u.plus()} tint=${$.tools} title="Add something to quit" chevron onClick=${ht} />`}
    <//>

    <${k} header="Staying quit">
      <${f} icon=${u.heart()} tint=${$.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${$t} />
      <${f} icon=${u.mail()} tint=${$.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${He} />
      <${f} icon=${u.calendar()} tint=${$.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(v=>!v.outcome&&v.date>=P()).length||"Add"} chevron onClick=${pt} />
      ${e.quits.some(v=>v.monthly>0)&&t`<${f} icon=${u.gift()} tint=${$.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${wt} />`}
    <//>

    <${k} header="Health">
      ${s.length>0&&t`<${f} icon=${u.pulse()} tint=${$.health} title="Recovery timeline" chevron onClick=${()=>gt(s[0].id)} />`}
      <${f} icon=${u.person()} tint=${$.health} title="Body" chevron onClick=${Mt}
        detail=${t`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${d&&t`<span class="pill sm ${l.tone}">BMI ${d.toFixed(1)}</span>`}</span>`} />
    <//>

    <${k} header="Friends">
      <${f} icon=${u.users()} tint=${$.social} title="Buddies" detail=${m.loaded?m.incoming.length?`${m.incoming.length} new`:m.buddies.length||"Add":""} chevron onClick=${ct} />    <//>


    <${k} header="Settings">
      <${bt} />
      <${f} icon=${u.bell()} tint=${$.settings} title="Notifications" detail=${ee()?g.enabled?"On":"Off":"Not set up"} chevron onClick=${Ft} />
      <${f} icon=${u.shield()} tint=${$.settings} title="Your data & privacy" chevron onClick=${Ht} />
      <${f} icon=${u.compass()} tint=${$.settings} title="Show the tour again" chevron onClick=${ft} />
      ${c.isAdmin&&t`<${f} icon=${u.sliders()} tint=${$.settings} title="Admin" chevron onClick=${Nt} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${le}</span>
      <${It} />
    </div>
  <//>`}var St=e=>/^\d+$/.test(e)?`v${Math.floor(e/100)}.${String(e%100).padStart(2,"0")}`:`Version ${e}`;function It(){let e=navigator.serviceWorker,[o,n]=p(!!e?.controller),[a,i]=p(""),[c,r]=p(!1);L(()=>{if(!e)return;let m=()=>{n(!!e.controller);try{e.controller?.postMessage("version")}catch{}},y=g=>{g.data?.swVersion&&i(String(g.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return e.addEventListener("message",y),e.addEventListener("controllerchange",m),m(),()=>{e.removeEventListener("message",y),e.removeEventListener("controllerchange",m)}},[]);let d="renuvia-v181".replace(/^(?:novum|renuvia)-v/,""),l=async()=>{if(!(c||!window.__novumCheckUpdate)){E(),r(!0);try{await window.__novumCheckUpdate(),S(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{S("Couldn’t check. Are you online?")}finally{r(!1)}}},s=o?a&&a!==d?`Offline copy ${St(a)}`:"Offline copy ready":"Offline copy not running";return t`<button class="tiny app-status" onClick=${l}>${St(d)} · ${s}<br />${c?"Checking…":"Tap to check for updates"}</button>`}function Mt(){D(e=>t`<${Tt} close=${e} />`,{tall:!0})}function Tt({close:e}){let n=Ct().profile,a=H(n),i=j(a,n.heightCm),c=Q(i),r=J(n),d=i?Math.max(0,Math.min(100,(i-15)/20*100)):0;return t`
    <${N} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${k}>
        <${f} icon=${u.ruler()} tint=${$.health} title="Age and height" detail=${`${r??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${zt} />
        <${f} icon=${u.scale()} tint=${$.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${Xt} />
      <//>
      <${k} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${i?i.toFixed(1):"–"}</div></div><span class="pill ${c.tone}">${c.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${i&&t`<b style="left:${d}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Ft(){D(e=>t`<${Wt} close=${e} />`,{tall:!0})}function Wt({close:e}){let o=Ct();return t`
    <${N} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${sn} s=${o} header=${null} /></div>`}function Ht(){D(e=>t`<${jt} close=${e} />`,{tall:!0})}function jt({close:e}){let o=U(),n=async a=>{let i=a.target.files[0];if(a.target.value="",!i)return;let c=await i.text(),r="";try{let d=JSON.parse(c);r=d.exportedAt?` from ${I(new Date(d.exportedAt))}`:""}catch{S("That file isn’t valid JSON");return}T({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{we(c),S("Backup restored")}catch(d){S(d.message)}}})};return t`
    <${N} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${k} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${Bt} />
        <${f} icon=${u.doc()} tint=${$.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${xt} />
        <${f} icon=${u.star()} tint=${$.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${Et} />
      <//>
      <${k} header="Backups">
        <${f} icon=${u.share()} tint=${$.tools} title="Download my data" sub="Everything: progress, Renu chats, buddies and account" chevron onClick=${_t} />
        <${f} icon=${u.download()} tint=${$.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>o.current.click()} />
        <input type="file" accept="application/json,.json" ref=${o} onChange=${n} hidden />
      <//>
      <${k} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${f} icon=${u.undo()} tint=${$.danger} title="Start over" danger onClick=${()=>T({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{X(),re(),be(fe()),S("Fresh start")}})} />
      <//>
    </div>`}async function _t(){let e=x()?.user||{},o=null;try{o=await Ae("GET","/me/export")}catch{}let n=ve({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""},o),a=`renuvia-my-data-${P()}.json`,i=new File([n],a,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[i]})){await navigator.share({files:[i],title:"Renuvia backup"});return}}catch(r){if(r.name==="AbortError")return}let c=document.createElement("a");c.href=URL.createObjectURL(i),c.download=a,document.body.appendChild(c),c.click(),setTimeout(()=>{URL.revokeObjectURL(c.href),c.remove()},1e3),S("Backup saved")}function zt(){D(e=>t`<${Yt} close=${e} />`)}function Yt({close:e}){let o=W().profile,[n,a]=p(o.dob||""),[i,c]=p(o.heightCm?String(o.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(n)&&he(n)<new Date,d=r&&+i>=100&&+i<=250,l=async()=>{if(n!==o.dob)try{await _({dob:n})}catch(s){S(s.message);return}M(s=>{s.profile.dob=n,s.profile.heightCm=Math.round(+i)}),E(12),e()};return t`
    <${N} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!d} onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${k} footer=${r?`${J({dob:n})} years old`:""}>
        <${O} label="Date of birth"><input type="date" max=${P()} value=${n} onInput=${s=>a(s.target.value)} /><//>
        <${O} label="Height (cm)"><input type="number" inputmode="decimal" value=${i} onInput=${s=>c(s.target.value)} /><//>
      <//>
    </div>`}function Kt(){D(e=>t`<${Ut} close=${e} />`,{tall:!0})}function Ut({close:e}){let o=x()?.user||{},[n,a]=p({firstName:o.firstName||"",lastName:o.lastName||"",username:o.username||""}),[i,c]=p(null),[r,d]=p(!1),l=Object.keys(n).some(g=>n[g].trim()!==(o[g]||"")),s=g=>b=>a({...n,[g]:b.target.value}),m=async()=>{d(!0),c(null);let g=Object.fromEntries(Object.keys(n).filter(b=>n[b].trim()!==(o[b]||"")).map(b=>[b,n[b].trim()]));try{await _(g),E(15),S("Account updated"),c(null)}catch(b){c({err:b.message})}d(!1)},y=()=>T({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await qt()}});return t`
    <${N} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!l||r} onClick=${m}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${k} header="Your details" footer=${i?.err?t`<span class="err">${i.err}</span>`:`Member since ${o.createdAt?I(new Date(o.createdAt)):"–"}`}>
        <${O} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${g=>a({...n,firstName:Z(g.target.value)})} /><//>
        <${O} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${g=>a({...n,lastName:Z(g.target.value)})} /><//>
        <${O} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${s("username")} /><//>
        <${f} title="Email" detail=${o.email} chevron onClick=${Gt} />
      <//>
      <${k}>
        <${f} icon=${u.key()} tint=${$.settings} title="Change password" chevron onClick=${At} />
        <${f} icon=${u.phone()} tint=${$.settings} title="Logged-in devices" chevron onClick=${nn} />
        <${f} icon=${u.logout()} tint=${$.settings} title="Log out" chevron onClick=${y} />
      <//>
      <${k} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${f} icon=${u.trash()} tint=${$.danger} title="Delete account" danger onClick=${Vt} />
      <//>
    </div>`}async function qt(){let e=x()?.user?.id;try{await Je()}catch{}try{await K()}catch{}te(),oe(),await Ne(),q({wipe:!0}),e&&se(e)}function Gt(){D(e=>t`<${Jt} close=${e} />`)}function Jt({close:e}){let[o,n]=p(""),[a,i]=p("email"),[c,r]=p(""),[d,l]=p(0),[s,m]=p(""),[y,g]=p(!1),b=o.trim().toLowerCase(),h=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b)&&b!==(x()?.user?.email||"").toLowerCase(),A=async C=>{await _({email:b,emailToken:C}),E(20),S("Email updated"),e()},v=async()=>{g(!0),m("");try{(await De(b,x()?.user?.firstName)).skipped?await A():(l(Date.now()),i("code"))}catch(C){m(C.message)}g(!1)},B=async(C=c)=>{if(!(y||C.length!==6)){g(!0),m("");try{let w=await Oe(b,C);await A(w.emailToken)}catch(w){m(w.message),r(""),g(!1)}}};return t`
    <${N} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?t`
        <${k} footer=${s?t`<span class="err">${s}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${O} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${o} onInput=${C=>{m(""),n(C.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!h||y} onClick=${v}>${y?"Sending…":"Send Code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${b}</b>.</p>
        <${ae} value=${c} onChange=${C=>{m(""),r(C)}} onComplete=${B} />
        ${s&&t`<p class="wiz-err">${s}</p>`}
        <button class="btn btn-primary block" disabled=${c.length!==6||y} onClick=${()=>B()}>${y?"Confirming…":"Confirm"}</button>
        <${ie} sentAt=${d} onResend=${v} />`}
    </div>`}function At(){D(e=>t`<${Qt} close=${e} />`)}function In(){D(e=>t`<div class="sheet-body breach">
    <span class="breach-ic">${u.shield()}</span>
    <h2>Your password was in a data breach</h2>
    <p class="muted">The email and password you just logged in with appear in a known data breach on another website. Renuvia wasn’t breached, but anyone with that list could try them here.</p>
    <p class="muted">Change your Renuvia password to one you don’t use anywhere else. If you use this one on other sites, change it there too.</p>
    <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(At,350)}}>Change Password</button>
    <button class="btn btn-plain block" onClick=${e}>Later</button>
  </div>`)}function Qt({close:e}){let[o,n]=p(""),[a,i]=p(""),[c,r]=p(""),[d,l]=p(!1),s=o&&a.length>=8,m=async()=>{l(!0),r("");try{await Ee(o,a),E(15),S("Password changed"),e()}catch(y){r(y.message)}l(!1)};return t`
    <${N} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!s||d} onClick=${m}>Save</button>`} />
    <div class="sheet-body">
      <${k} footer=${c?t`<span class="err">${c}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${O} label="Current"><input type="password" autocomplete="current-password" value=${o} onInput=${y=>n(y.target.value)} /><//>
        <${O} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${y=>i(y.target.value)} /><//>
      <//>
    </div>`}function Vt(){D(e=>t`<${Zt} close=${e} />`)}function Zt({close:e}){let[o,n]=p(""),[a,i]=p(!1),[c,r]=p(""),[d,l]=p(!1),[s,m]=p(null),[y,g]=p(""),[b,h]=p(0),A=U();L(()=>{s&&setTimeout(()=>A.current?.focus({preventScroll:!0}),350)},[s]);let v=async()=>{let w=x()?.user?.id;te(),oe(),X(),Ce(null),q({wipe:!0}),w&&(se(w),Re(w,null));try{localStorage.removeItem(`novum.push:${w}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),S("Account deleted")},B=async(w=y)=>{if(!d){l(!0),r("");try{try{await K()}catch{}await Be(o,w),await re(),E(20),await v()}catch(ce){l(!1),g(""),r(ce.message),ce.data?.needsCode&&m(s||{emailHint:"your email"})}}},C=async()=>{if(!(d||!o)){l(!0),r("");try{let w=await V(o);if(w.skipped)return l(!1),B("");m({emailHint:w.emailHint}),h(Date.now()),g("")}catch(w){r(w.message)}l(!1)}};return t`
    <${N} title="Delete account" left=${t`<button class="link" onClick=${s?()=>{m(null),r(""),g("")}:e}>${s?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${s?t`
        <div class="del-code">
          <div class="wiz-emoji">${Fe("ui:mail")}</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${s.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ve} email=${s.emailHint} />
          <${ae} inputRef=${A} value=${y} onChange=${w=>{r(""),g(w)}} />
          <${ie} sentAt=${b} onResend=${async()=>{try{await V(o),h(Date.now()),g(""),S("New code sent")}catch(w){r(w.message)}}} />
          ${c&&t`<p class="auth-err center">${c}</p>`}
          <button class="btn btn-danger block" disabled=${y.length!==6||d} onClick=${()=>B()}>${d?"Deleting…":"Delete My Account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${k} header="Step 1 of 2 · Your password" footer=${c?t`<span class="err">${c}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${O} label="Password"><div class="tf-row"><input type=${a?"text":"password"} autocomplete="current-password" value=${o}
            onInput=${w=>{r(""),n(w.target.value)}} onKeyDown=${w=>w.key==="Enter"&&C()} />
            <${Qe} on=${a} set=${i} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!o||d} onClick=${C}>${d?"Checking…":"Continue"}</button>`}
    </div>`}function Xt(){D(e=>t`<${en} close=${e} />`,{tall:!0})}function en({close:e}){let o=W(),[n,a]=p(""),[i,c]=p(P()),r=[...o.profile.weights].sort((l,s)=>s.date.localeCompare(l.date)),d=()=>{let l=parseFloat(n);l>20&&l<400&&(E(12),M(s=>{s.profile.weights=s.profile.weights.filter(m=>m.date!==i),s.profile.weights.push({date:i,kg:l})}),a(""),S("Weight logged"))};return t`
    <${N} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${k}>
        <${O} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${H(o.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${l=>a(l.target.value)} onKeyDown=${l=>l.key==="Enter"&&d()} /><//>
        <${O} label="Date"><input type="date" value=${i} max=${P()} onInput=${l=>c(l.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${d}>Log Weight</button>
      <${k} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(l=>t`<div class="row" key=${l.date}>
          <span class="row-main"><span class="row-title">${l.kg.toFixed(1)} kg</span><span class="row-sub">${I(l.date)}</span></span>
          <span class="row-detail">BMI ${j(l.kg,o.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>M(s=>{s.profile.weights=s.profile.weights.filter(m=>m.date!==l.date)})}>${u.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var tn=e=>{let o=Math.floor((Date.now()-e)/6e4);if(o<2)return"active now";if(o<60)return`${o} min ago`;let n=Math.floor(o/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let a=Math.floor(n/24);return`${a} day${a===1?"":"s"} ago`};function nn(){D(e=>t`<${on} close=${e} />`,{tall:!0})}function on({close:e}){let[o,n]=p(null),[a,i]=p(""),c=async()=>{i("");try{n(await Le())}catch(s){i(s.message)}};L(()=>{c()},[]);let r=async s=>{E();try{await Pe(s.id),S(`Logged out of ${s.device}`),c()}catch(m){S(m.message)}},d=()=>T({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await Ie(),S("Other devices logged out"),c()}catch(s){S(s.message)}}}),l=o?o.sessions.filter(s=>!s.current).length:0;return t`
    <${N} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a&&t`<p class="auth-err center">${a}</p>`}
      ${!o&&!a&&t`<${Te} rows=${2} avatar />`}
      ${o&&t`<${k} footer=${o.trusted?`${o.trusted} device${o.trusted===1?" is":"s are"} remembered, so ${o.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${o.sessions.map(s=>t`<div class="row" key=${s.id}>
          <span class="row-ic tinted" style="--c:${s.current?$.health:$.settings}">${/iPhone|Android|iPad/.test(s.device)?u.phone():u.laptop()}</span>
          <span class="row-main"><span class="row-title">${s.device}</span>
            <span class="row-sub">${s.current?"This device":`Last active ${tn(s.lastSeen)}`} · since ${I(new Date(s.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!s.current&&t`<button class="link sm danger" onClick=${()=>r(s)}>Log out</button>`}
        </div>`)}
      <//>
      ${l>0&&t`<button class="btn btn-plain danger block" onClick=${d}>Log Out All Other Devices</button>`}`}
    </div>`}function sn({s:e,header:o="Notifications"}){let n=e.notifyPrefs,[a,i]=p(F()),[c,r]=p(!1),[d,l]=p(""),s=h=>M(A=>{A.notifyPrefs={...A.notifyPrefs,...h}}),m=ee(),[,y]=p(0);L(()=>{let h=()=>{document.visibilityState==="visible"&&(i(F()),y(A=>A+1))};return document.addEventListener("visibilitychange",h),()=>document.removeEventListener("visibilitychange",h)},[]);let g=async h=>{if(!c){l(""),r(!0);try{h?(await Ue(),S("Notifications on")):(await K(),S("Notifications off"))}catch(A){l(A.message)}i(F()),r(!1)}},b;return m?ze()&&!_e()?b="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":je()?Ye()==="denied"&&!a.enabled?b=Ke("denied"):b="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":b="This browser doesn’t support push notifications.":b="Notifications aren’t set up on the server yet.",t`<${k} header=${o} footer=${d?t`<span class="err">${d}</span>`:b}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${c&&t`<span class="row-sub">Working…</span>`}</span>
      ${m?t`<${R} on=${a.enabled} label="Notifications" onChange=${g} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${Xe()&&t`<${f} icon=${u.phone()} tint=${$.tools} title=${Ze().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${et} />`}
    ${a.enabled&&m&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${R} on=${n.milestones} label="Milestones" onChange=${h=>s({milestones:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&t`<input type="time" class="time-in" value=${n.checkinAt} onChange=${h=>h.target.value&&s({checkinAt:h.target.value})} />`}
        <${R} on=${n.checkin} label="Check-in reminder" onChange=${h=>s({checkin:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&t`<input type="time" class="time-in" value=${n.habitsAt} onChange=${h=>h.target.value&&s({habitsAt:h.target.value})} />`}
        <${R} on=${n.habits} label="Habit nudges" onChange=${h=>s({habits:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&t`<input type="time" class="time-in" value=${n.recapAt} onChange=${h=>h.target.value&&s({recapAt:h.target.value})} />`}
        <${R} on=${n.recap} label="Weekly recap" onChange=${h=>s({recap:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${R} on=${n.buddies} label="Buddy notifications" onChange=${h=>s({buddies:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${$.tools}`}>${u.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${R} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${h=>s({nudges:h})} />
      </div>`}
  <//>`}export{Bt as a,Pn as b,Mt as c,Ft as d,Ht as e,_t as f,zt as g,Yt as h,Kt as i,Ut as j,qt as k,Gt as l,Jt as m,At as n,In as o,Qt as p,Vt as q,Zt as r,Xt as s,en as t,tn as u,nn as v,on as w,sn as x};
