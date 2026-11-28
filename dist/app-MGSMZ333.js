import{a as he,b as $e,c as Oe,d as xe,e as Ne,f as Be,g as H,h as He,i as I,j as Fe,k as _e,l as F,m as Re,p as Ue}from"./c-MN3BAKXU.js";import{c as N,l as pe,o as me,p as ue,z as ye}from"./c-ZIC6HEM2.js";import"./c-SXFVOXCF.js";import{b as Me,c as Pe}from"./c-K5WHGLRQ.js";import{c as Ie}from"./c-ZOS7S745.js";import{b as B,c as Se,d as ke,f as we,k as De,l as Ae,o as Ce,r as Te,s as Le,t as Ee}from"./c-2YYNJWC4.js";import{a as ve,b as be,c as ge}from"./c-7BQXAOSQ.js";import"./c-7J5BLFQR.js";import{b as x,l as ie,m as ce,p as re,q as le,r as de}from"./c-SDXQNI4O.js";import{b as fe}from"./c-QEBLP6XR.js";import{c as P,e as Q,ia as ee,q as X,r as q}from"./c-YJQ2UKYE.js";import{Ba as v,Da as $,H as g,Ha as te,I as E,Ja as oe,Ka as se,L as M,La as ne,O as D,S as A,T as j,U as z,Ua as ae,V,W as Y,Wa as T,X as J,Xa as O,Y as Z,Z as G,a as U,b,c as y,d as W,e as K,f as n,v as k,x as w}from"./c-ZL34QBAF.js";var Ze=t=>t==null?"Not logged":t===0?"None":t<=3?"Mild":t<=6?"Noticeable":t<=8?"Strong":"Intense",Ge=()=>Me({icon:"moon"})?.s();function We({s:t}){let i=g(),[s,c]=b(i),a=t.checkins[s]||{},m=e=>Y(o=>{o.checkins[s]={...o.checkins[s]||{},...e,t:Date.now()}}),l=e=>{let o=g(M(E(s),e));o<=i&&(v(),c(o))},r=s===i,u=t.goals.filter(e=>e.type==="habit"),h=a.mood,d=e=>{c(e),window.scrollTo({top:0,behavior:"smooth"})};return n`<${ne} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${$.left()}</button>
      <div class="ci-day-t"><b>${r?"Today":D(s,{weekday:"long"})}</b><span>${D(s,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${r} aria-label="Next day">${$.chevron()}</button>
    </div>

    <div class="card ci-mood ${h?"set":""}" style=${h?`--mc:${w[h-1]}`:""}>
      <div class="ci-h"><span>${r?"How are you feeling?":"How were you feeling?"}</span>
        ${h&&n`<span class="ci-done">${$.check()} ${r?"Checked in":"Logged"}</span>`}</div>
      <div class="ci-moods">
        ${k.map((e,o)=>n`<button key=${e.v} class="ci-m ${h===e.v?"on":""}" style=${`--c:${w[o]}`} onClick=${()=>{v(10),m({mood:e.v})}} aria-pressed=${h===e.v}>
          <span class="ci-m-e">${e.e}</span><span class="ci-m-l">${e.l}</span></button>`)}
      </div>
    </div>

    ${t.quits.length>0&&n`<div class="ci-sos"><${_e} compact /></div>`}

    ${t.quits.length>0&&n`<div class="card ci-card">
      <div class="ci-h"><span>Cravings</span><small>0 none · 10 strongest</small></div>
      ${t.quits.map(e=>n`<div class="slider-row ci-slider" key=${e.id}>
        <div class="slider-top"><span>${e.emoji} ${e.label}</span><span class="slider-v" style=${`--c:${e.color}`}><b>${a[e.id]??"–"}</b> ${Ze(a[e.id])}</span></div>
        <input type="range" min="0" max="10" step="1" value=${a[e.id]??0} style="--c:${e.color};--p:${(a[e.id]??0)/10*100}%"
          class=${a[e.id]==null?"unset":""} aria-label=${`${e.label} craving`}
          onInput=${o=>{let p=+o.target.value;p!==a[e.id]&&(v(4),m({[e.id]:p}))}} />
      </div>`)}
    </div>`}

    <div class="card ci-card">
      <div class="ci-h"><span>Sleep last night</span></div>
      <div class="ci-sleep">
        ${le.map((e,o)=>n`<button key=${e} class="ci-s ${a.sleep===o+1?"on":""}" style=${`--c:${de[o]}`} aria-pressed=${a.sleep===o+1}
          onClick=${()=>{v(8),m({sleep:a.sleep===o+1?void 0:o+1})}}><span class="ci-s-ic"><${Ge} /></span><small>${e}</small></button>`)}
      </div>
    </div>

    <div class="card ci-card ci-notes">
      <div class="ci-h"><span>Notes</span><small>Optional</small></div>
      <${re} key=${s} value=${a.note||""} onSave=${e=>m({note:e})} />
    </div>

    ${u.length>0&&n`<div class="card list ci-habits">
      <div class="ci-h pad-h"><span>${r?"Habits today":"Habits that day"}</span></div>
      ${u.map(e=>{let o=(e.ticks||[]).includes(s);return n`<div class="row" key=${e.id}>
          <span class="row-ic tinted" style=${`--c:${e.color}`}><${Pe} g=${e} /></span>
          <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">${ie(e)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} onClick=${()=>ce(e.id,s)}>${$.check()}</button>
        </div>`})}
    </div>`}

    <${Qe} s=${t} day=${s} onPick=${d} />
  <//>`}function Qe({s:t,day:i,onPick:s}){let c=new Date,a=Array.from({length:7},(l,r)=>g(M(c,r-6))),m=a.filter(l=>t.checkins[l]?.mood).length;return n`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>Xe(t,i,s)}>See month ${$.chevron()}</button></div>
    <div class="card ci-week">
      ${a.map(l=>{let r=t.checkins[l]?.mood;return n`<button key=${l} class=${`ci-wd ${l===i?"sel":""} ${r?"has":""}`} style=${r?`--c:${w[r-1]}`:""}
          onClick=${()=>{v(),s(l)}} aria-label=${`${D(l,{weekday:"long",day:"numeric",month:"long"})}${r?`, ${k[r-1].l}`:", no check-in"}`}>
          <small>${D(l,{weekday:"short"}).slice(0,1)}</small>
          <i>${r?k[r-1].e:""}</i>
          <b>${E(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${m===7?"Every day this week. Brilliant.":`${m} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function Xe(t,i,s){te(c=>n`<${se} title="Your check-ins" right=${n`<button class="link b" onClick=${c}>Done</button>`} />
    <div class="sheet-body"><${et} s=${A()} day=${i} onPick=${a=>{c(),s(a)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var qe=["January","February","March","April","May","June","July","August","September","October","November","December"];function et({s:t,day:i,onPick:s}){let c=g(),[a,m]=b(i.slice(0,7));y(()=>{m(i.slice(0,7))},[i.slice(0,7)]);let[l,r]=a.split("-").map(Number),u=(new Date(l,r-1,1).getDay()+6)%7,h=new Date(l,r,0).getDate(),d=o=>{let p=new Date(l,r-1+o,1),f=`${p.getFullYear()}-${x(p.getMonth()+1)}`;f<=c.slice(0,7)&&(v(),m(f))},e=Object.keys(t.checkins).filter(o=>o.startsWith(a)&&t.checkins[o].mood).length;return n`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>d(-1)} aria-label="Previous month">${$.left()}</button>
      <div class="cal-t"><b>${qe[r-1]} ${l}</b><span>${e} check-in${e===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>d(1)} disabled=${a>=c.slice(0,7)} aria-label="Next month">${$.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((o,p)=>n`<span class="cal-wd" key=${"w"+p}>${o}</span>`)}
      ${Array.from({length:u},(o,p)=>n`<span key=${"b"+p}></span>`)}
      ${Array.from({length:h},(o,p)=>{let f=`${a}-${x(p+1)}`,S=t.checkins[f],C=S?.mood,Ye=f>c;return n`<button key=${f} class="cal-d ${C?"has":""} ${f===c?"today":""} ${f===i?"sel":""}" disabled=${Ye}
          style=${C?`--mc:${w[C-1]}`:""} aria-label=${`${D(f,{weekday:"long",day:"numeric",month:"long"})}${C?`, ${k[C-1].l}`:""}`}
          onClick=${()=>{v(),s(f)}}>${p+1}${S?.note?n`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${k.map((o,p)=>n`<span key=${o.v}><i style="background:${w[p]}"></i>${o.l}</span>`)}</div>
  </div>`}var Ke=O(()=>import("./c-IWVXNPP5.js"),"openRecap");B();var je=()=>n`<div class="boot">NOVUM</div>`,tt=T(()=>import("./c-6MIBTLTL.js"),"AuthScreen",je),ot=T(()=>import("./c-6MIBTLTL.js"),"DayZero",je),st=T(()=>import("./c-Q4XNZPWA.js"),"Fitness",()=>n`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),nt=O(()=>import("./c-W4DX6RXV.js"),"openLogger");try{Object.keys(localStorage).filter(t=>t.startsWith("novum.cardio.live.")).forEach(t=>localStorage.removeItem(t))}catch{}var L=[{id:"home",label:"Home",icon:$.home},{id:"checkin",label:"Check-in",icon:$.checkin},{id:"fitness",label:"Fitness",icon:$.dumbbell},{id:"progress",label:"Progress",icon:$.progress},{id:"profile",label:"Profile",icon:$.profile}];function at({tab:t,go:i,dot:s,unread:c}){return n`<nav class="tabbar" aria-label="Main">
    ${L.map(a=>n`<button class="tab ${t===a.id?"on":""}" aria-current=${t===a.id?"page":void 0} onClick=${()=>i(a.id)}
      aria-label=${a.id==="home"&&c?`Home, ${c} new in Activity`:void 0}>
      <span class="tab-ic">${a.icon()}${a.id==="checkin"&&s&&n`<i class="tab-dot"></i>`}${a.id==="home"&&c>0&&n`<i class="tab-count">${c>9?"9+":c}</i>`}</span><span class="tab-l">${a.label}</span></button>`)}
  </nav>`}var _=document.documentElement;function ze(){let t=window.scrollY;_.style.setProperty("--st",Math.max(0,Math.min(1,(t-10)/30)).toFixed(3)),_.style.setProperty("--ov",(1+Math.max(0,-t)*.0016).toFixed(4)),_.classList.toggle("scrolled",t>30)}window.addEventListener("scroll",ze,{passive:!0});var R=new Set;function Ve(t,i,s){!i||R.size>=5||R.has(i)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(i)||/-extension:\/\//i.test(s||"")||(R.add(i),ee(t,i,s))}window.addEventListener("error",t=>Ve(`${(t.filename||"").split("/").slice(-2).join("/")}:${t.lineno||0}`,t.message,t.error?.stack));window.addEventListener("unhandledrejection",t=>Ve("promise",t.reason?.message||String(t.reason||""),t.reason?.stack));function it({s:t}){let i=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash.slice(1),[s,c]=b(L.some(d=>d.id===i)?i:"home");y(()=>{i==="activity"&&(history.replaceState(null,"","#home"),setTimeout(H,400)),i==="sos"&&(history.replaceState(null,"","#home"),setTimeout(F,400)),i==="plan"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),i==="letters"&&(history.replaceState(null,"","#home"),setTimeout(N,400)),i==="recap"&&(history.replaceState(null,"","#home"),setTimeout(Ke,400))},[]);let a=K({}),m=(d,{quiet:e}={})=>{if(d===s){e||window.scrollTo({top:0,behavior:"smooth"});return}if(a.current[s]=window.scrollY,e||v(),history.replaceState(null,"","#"+d),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){c(d);return}let o=L.map(S=>S.id);document.documentElement.dataset.tabDir=o.indexOf(d)>o.indexOf(s)?"fwd":"back";let p=document.startViewTransition(()=>(c(d),new Promise(S=>setTimeout(S,0)))),f=()=>{};p.ready.catch(f),p.finished.catch(f),p.updateCallbackDone.catch(f)};W(()=>{window.scrollTo(0,a.current[s]||0),ze()},[s]),y(()=>{let d=()=>{let e=location.hash.slice(1);if(e==="activity"){c("home"),history.replaceState(null,"","#home"),H();return}if(e==="sos"){c("home"),history.replaceState(null,"","#home"),F();return}if(e==="plan"){c("home"),history.replaceState(null,"","#home"),I();return}if(e==="letters"){c("home"),history.replaceState(null,"","#home"),N();return}if(e==="recap"){c("home"),history.replaceState(null,"","#home"),Ke();return}if(e==="goals"){c("fitness"),history.replaceState(null,"","#fitness");return}L.some(o=>o.id===e)&&c(e)};return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]),y(()=>{let d=setTimeout(ye,700);return()=>clearTimeout(d)},[]),y(()=>{let d=()=>{let p=Se();if(p){if(ke(),p.toLowerCase()===(P()?.user?.username||"").toLowerCase()){ae("That’s your own code. Show it to a friend to scan");return}Ce(p)}};if(!t.tourDone)return;let e=setTimeout(d,900),o=()=>{B(),d()};return window.addEventListener("hashchange",o),()=>{clearTimeout(e),window.removeEventListener("hashchange",o)}},[t.tourDone]);let l={home:Ue,checkin:We,fitness:st,progress:Fe,profile:Re}[s],r=!t.checkins[g()]?.mood;y(()=>{let d=()=>{be(ve()),we()},e=setTimeout(d,1200),o=setInterval(d,6e4);return()=>{clearTimeout(e),clearInterval(o)}},[]);let u=Ne(),h=(u.unread||0)+(r?1:0);return y(()=>{try{"setAppBadge"in navigator&&(h?navigator.setAppBadge(h):navigator.clearAppBadge()).catch(()=>{})}catch{}},[h]),n`<div class="app">
    <main class="screen" key=${s}><${l} s=${t} go=${m} /></main>
    ${t.fitness?.active&&n`<button class="fx-bar" onClick=${nt}><span class="fx-live-dot"></span><span>${t.fitness.active.name}</span><b>Resume</b></button>`}
    <${at} tab=${s} go=${m} dot=${r} unread=${u.unread||0} />
    <${Be} />
    <${He} s=${t} go=${m} />
  </div>`}function ct(){let[t,i]=b(!!window.__novumUpdate);return y(()=>{let s=()=>i(!0);return window.addEventListener("novum-update",s),()=>window.removeEventListener("novum-update",s)},[]),t?n`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{v(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>i(!1)}>${$.plus()}</button>
  </div>`:null}function rt(){let[t,i]=b(P()),[s,c]=b(A()),[a,m]=b(!1);y(()=>Q(i),[]),y(()=>j(u=>c(u)),[]),y(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=t?.user?.id;y(()=>{if(!l){$e(),ue(),Ee(),Ae(),Te(),Oe(),V({wipe:!1}),m(!0);return}if(z(l),xe(),fe()){let u=Z();u&&(J({...u,setupDone:!1}),pe(u.notify),G())}m(A().setupDone),Promise.resolve(he(l)).finally(()=>m(!0)),me(),Le(),De(),X().then(u=>{let h=A().profile.dob;u&&!u.dob&&h&&q({dob:h}).catch(()=>{})}).catch(()=>{})},[l]);let r;return t?a?s.setupDone?r=n`<${it} s=${s} />`:r=n`<${ot} user=${t.user} />`:r=n`<div class="boot">NOVUM</div>`:r=n`<${tt} />`,n`${r}<${ge} /><${Ie} /><${oe} /><${ct} />`}U(n`<${rt} />`,document.getElementById("app"));window.__novumBooted=!0;
