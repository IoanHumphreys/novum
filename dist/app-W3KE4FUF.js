import{a as he,b as $e,c as Ne,d as Oe,e as xe,f as Be,g as H,h as He,i as F,j as Ie,k as _e,l as I,m as Re,p as Ke}from"./c-ZJJZF5H5.js";import{A as Me,B as Pe,c as x,k as pe,n as me,o as ue,y as ye}from"./c-2AOMYA4Z.js";import"./c-WBA475PG.js";import{c as Fe}from"./c-I572ARG4.js";import{b as B,c as Se,d as ke,f as we,k as De,l as Te,o as Ae,r as Ce,s as Le,t as Ee}from"./c-B3FXC4OP.js";import{b as O,l as ie,m as ce,o as re,p as le,q as de}from"./c-75ITGAOK.js";import{a as ve,b as be,c as ge}from"./c-SJUV5H3X.js";import"./c-EJOEN275.js";import{b as fe}from"./c-AAJF4QMY.js";import{c as P,e as Q,ia as ee,q as X,r as q}from"./c-YJQ2UKYE.js";import{Da as te,Fa as oe,Ga as se,H as g,Ha as ne,I as E,L as M,O as w,Qa as ae,S as D,Sa as C,T as j,Ta as N,U as z,V,W as Y,X as J,Y as Z,Z as G,a as K,b,c as f,d as U,e as W,f as a,v as S,x as k,xa as v,za as y}from"./c-NX6V23XD.js";var Ze=t=>t==null?"Not logged":t===0?"None":t<=3?"Mild":t<=6?"Noticeable":t<=8?"Strong":"Intense",Ge=()=>Me({icon:"moon"})?.s();function Ue({s:t}){let i=g(),[s,c]=b(i),n=t.checkins[s]||{},m=e=>Y(o=>{o.checkins[s]={...o.checkins[s]||{},...e,t:Date.now()}}),l=e=>{let o=g(M(E(s),e));o<=i&&(v(),c(o))},r=s===i,u=t.goals.filter(e=>e.type==="habit"),h=n.mood,d=e=>{c(e),window.scrollTo({top:0,behavior:"smooth"})};return a`<${ne} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${y.left()}</button>
      <div class="ci-day-t"><b>${r?"Today":w(s,{weekday:"long"})}</b><span>${w(s,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${r} aria-label="Next day">${y.chevron()}</button>
    </div>

    <div class="card ci-mood ${h?"set":""}" style=${h?`--mc:${k[h-1]}`:""}>
      <div class="ci-h"><span>${r?"How are you feeling?":"How were you feeling?"}</span>
        ${h&&a`<span class="ci-done">${y.check()} ${r?"Checked in":"Logged"}</span>`}</div>
      <div class="ci-moods">
        ${S.map((e,o)=>a`<button key=${e.v} class="ci-m ${h===e.v?"on":""}" style=${`--c:${k[o]}`} onClick=${()=>{v(10),m({mood:e.v})}} aria-pressed=${h===e.v}>
          <span class="ci-m-e">${e.e}</span><span class="ci-m-l">${e.l}</span></button>`)}
      </div>
    </div>

    ${t.quits.length>0&&a`<div class="ci-sos"><${_e} compact /></div>`}

    ${t.quits.length>0&&a`<div class="card ci-card">
      <div class="ci-h"><span>Cravings</span><small>0 none · 10 strongest</small></div>
      ${t.quits.map(e=>a`<div class="slider-row ci-slider" key=${e.id}>
        <div class="slider-top"><span>${e.emoji} ${e.label}</span><span class="slider-v" style=${`--c:${e.color}`}><b>${n[e.id]??"–"}</b> ${Ze(n[e.id])}</span></div>
        <input type="range" min="0" max="10" step="1" value=${n[e.id]??0} style="--c:${e.color};--p:${(n[e.id]??0)/10*100}%"
          class=${n[e.id]==null?"unset":""} aria-label=${`${e.label} craving`}
          onInput=${o=>{let p=+o.target.value;p!==n[e.id]&&(v(4),m({[e.id]:p}))}} />
      </div>`)}
    </div>`}

    <div class="card ci-card">
      <div class="ci-h"><span>Sleep last night</span></div>
      <div class="ci-sleep">
        ${le.map((e,o)=>a`<button key=${e} class="ci-s ${n.sleep===o+1?"on":""}" style=${`--c:${de[o]}`} aria-pressed=${n.sleep===o+1}
          onClick=${()=>{v(8),m({sleep:n.sleep===o+1?void 0:o+1})}}><span class="ci-s-ic"><${Ge} /></span><small>${e}</small></button>`)}
      </div>
    </div>

    <div class="card ci-card ci-notes">
      <div class="ci-h"><span>Notes</span><small>Optional</small></div>
      <${re} key=${s} value=${n.note||""} onSave=${e=>m({note:e})} />
    </div>

    ${u.length>0&&a`<div class="card list ci-habits">
      <div class="ci-h pad-h"><span>${r?"Habits today":"Habits that day"}</span></div>
      ${u.map(e=>{let o=(e.ticks||[]).includes(s);return a`<div class="row" key=${e.id}>
          <span class="row-ic tinted" style=${`--c:${e.color}`}><${Pe} g=${e} /></span>
          <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">${ie(e)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} onClick=${()=>ce(e.id,s)}>${y.check()}</button>
        </div>`})}
    </div>`}

    <${Qe} s=${t} day=${s} onPick=${d} />
  <//>`}function Qe({s:t,day:i,onPick:s}){let c=new Date,n=Array.from({length:7},(l,r)=>g(M(c,r-6))),m=n.filter(l=>t.checkins[l]?.mood).length;return a`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>Xe(t,i,s)}>See month ${y.chevron()}</button></div>
    <div class="card ci-week">
      ${n.map(l=>{let r=t.checkins[l]?.mood;return a`<button key=${l} class=${`ci-wd ${l===i?"sel":""} ${r?"has":""}`} style=${r?`--c:${k[r-1]}`:""}
          onClick=${()=>{v(),s(l)}} aria-label=${`${w(l,{weekday:"long",day:"numeric",month:"long"})}${r?`, ${S[r-1].l}`:", no check-in"}`}>
          <small>${w(l,{weekday:"short"}).slice(0,1)}</small>
          <i>${r?S[r-1].e:""}</i>
          <b>${E(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${m===7?"Every day this week. Brilliant.":`${m} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function Xe(t,i,s){te(c=>a`<${se} title="Your check-ins" right=${a`<button class="link b" onClick=${c}>Done</button>`} />
    <div class="sheet-body"><${et} s=${D()} day=${i} onPick=${n=>{c(),s(n)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var qe=["January","February","March","April","May","June","July","August","September","October","November","December"];function et({s:t,day:i,onPick:s}){let c=g(),[n,m]=b(i.slice(0,7));f(()=>{m(i.slice(0,7))},[i.slice(0,7)]);let[l,r]=n.split("-").map(Number),u=(new Date(l,r-1,1).getDay()+6)%7,h=new Date(l,r,0).getDate(),d=o=>{let p=new Date(l,r-1+o,1),$=`${p.getFullYear()}-${O(p.getMonth()+1)}`;$<=c.slice(0,7)&&(v(),m($))},e=Object.keys(t.checkins).filter(o=>o.startsWith(n)&&t.checkins[o].mood).length;return a`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>d(-1)} aria-label="Previous month">${y.left()}</button>
      <div class="cal-t"><b>${qe[r-1]} ${l}</b><span>${e} check-in${e===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>d(1)} disabled=${n>=c.slice(0,7)} aria-label="Next month">${y.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((o,p)=>a`<span class="cal-wd" key=${"w"+p}>${o}</span>`)}
      ${Array.from({length:u},(o,p)=>a`<span key=${"b"+p}></span>`)}
      ${Array.from({length:h},(o,p)=>{let $=`${n}-${O(p+1)}`,T=t.checkins[$]?.mood,Ye=$>c;return a`<button key=${$} class="cal-d ${T?"has":""} ${$===c?"today":""} ${$===i?"sel":""}" disabled=${Ye}
          style=${T?`--mc:${k[T-1]}`:""} aria-label=${`${w($,{weekday:"long",day:"numeric",month:"long"})}${T?`, ${S[T-1].l}`:""}`}
          onClick=${()=>{v(),s($)}}>${p+1}<i class="cal-dot"></i></button>`})}
    </div>
    <div class="cal-key">${S.map((o,p)=>a`<span key=${o.v}><i style="background:${k[p]}"></i>${o.l}</span>`)}</div>
  </div>`}var We=N(()=>import("./c-DIQGDCIP.js"),"openRecap");B();var je=()=>a`<div class="boot">NOVUM</div>`,tt=C(()=>import("./c-QOVMGBSK.js"),"AuthScreen",je),ot=C(()=>import("./c-QOVMGBSK.js"),"DayZero",je),st=C(()=>import("./c-IIIAPJIM.js"),"Fitness",()=>a`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),nt=N(()=>import("./c-23BHPF44.js"),"openLogger"),L=[{id:"home",label:"Home",icon:y.home},{id:"checkin",label:"Check-in",icon:y.checkin},{id:"fitness",label:"Fitness",icon:y.dumbbell},{id:"progress",label:"Progress",icon:y.progress},{id:"profile",label:"Profile",icon:y.profile}];function at({tab:t,go:i,dot:s,unread:c}){return a`<nav class="tabbar" aria-label="Main">
    ${L.map(n=>a`<button class="tab ${t===n.id?"on":""}" aria-current=${t===n.id?"page":void 0} onClick=${()=>i(n.id)}
      aria-label=${n.id==="home"&&c?`Home, ${c} new in Activity`:void 0}>
      <span class="tab-ic">${n.icon()}${n.id==="checkin"&&s&&a`<i class="tab-dot"></i>`}${n.id==="home"&&c>0&&a`<i class="tab-count">${c>9?"9+":c}</i>`}</span><span class="tab-l">${n.label}</span></button>`)}
  </nav>`}var _=document.documentElement;function ze(){let t=window.scrollY;_.style.setProperty("--st",Math.max(0,Math.min(1,(t-10)/30)).toFixed(3)),_.style.setProperty("--ov",(1+Math.max(0,-t)*.0016).toFixed(4)),_.classList.toggle("scrolled",t>30)}window.addEventListener("scroll",ze,{passive:!0});var R=new Set;function Ve(t,i,s){!i||R.size>=5||R.has(i)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(i)||/-extension:\/\//i.test(s||"")||(R.add(i),ee(t,i,s))}window.addEventListener("error",t=>Ve(`${(t.filename||"").split("/").slice(-2).join("/")}:${t.lineno||0}`,t.message,t.error?.stack));window.addEventListener("unhandledrejection",t=>Ve("promise",t.reason?.message||String(t.reason||""),t.reason?.stack));function it({s:t}){let i=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash.slice(1),[s,c]=b(L.some(d=>d.id===i)?i:"home");f(()=>{i==="activity"&&(history.replaceState(null,"","#home"),setTimeout(H,400)),i==="sos"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),i==="plan"&&(history.replaceState(null,"","#home"),setTimeout(F,400)),i==="letters"&&(history.replaceState(null,"","#home"),setTimeout(x,400)),i==="recap"&&(history.replaceState(null,"","#home"),setTimeout(We,400))},[]);let n=W({}),m=(d,{quiet:e}={})=>{if(d===s){e||window.scrollTo({top:0,behavior:"smooth"});return}if(n.current[s]=window.scrollY,e||v(),history.replaceState(null,"","#"+d),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){c(d);return}let o=L.map(A=>A.id);document.documentElement.dataset.tabDir=o.indexOf(d)>o.indexOf(s)?"fwd":"back";let p=document.startViewTransition(()=>(c(d),new Promise(A=>setTimeout(A,0)))),$=()=>{};p.ready.catch($),p.finished.catch($),p.updateCallbackDone.catch($)};U(()=>{window.scrollTo(0,n.current[s]||0),ze()},[s]),f(()=>{let d=()=>{let e=location.hash.slice(1);if(e==="activity"){c("home"),history.replaceState(null,"","#home"),H();return}if(e==="sos"){c("home"),history.replaceState(null,"","#home"),I();return}if(e==="plan"){c("home"),history.replaceState(null,"","#home"),F();return}if(e==="letters"){c("home"),history.replaceState(null,"","#home"),x();return}if(e==="recap"){c("home"),history.replaceState(null,"","#home"),We();return}if(e==="goals"){c("fitness"),history.replaceState(null,"","#fitness");return}L.some(o=>o.id===e)&&c(e)};return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]),f(()=>{let d=setTimeout(ye,700);return()=>clearTimeout(d)},[]),f(()=>{let d=()=>{let p=Se();if(p){if(ke(),p.toLowerCase()===(P()?.user?.username||"").toLowerCase()){ae("That’s your own code. Show it to a friend to scan");return}Ae(p)}};if(!t.tourDone)return;let e=setTimeout(d,900),o=()=>{B(),d()};return window.addEventListener("hashchange",o),()=>{clearTimeout(e),window.removeEventListener("hashchange",o)}},[t.tourDone]);let l={home:Ke,checkin:Ue,fitness:st,progress:Ie,profile:Re}[s],r=!t.checkins[g()]?.mood;f(()=>{let d=()=>{be(ve()),we()},e=setTimeout(d,1200),o=setInterval(d,6e4);return()=>{clearTimeout(e),clearInterval(o)}},[]);let u=xe(),h=(u.unread||0)+(r?1:0);return f(()=>{try{"setAppBadge"in navigator&&(h?navigator.setAppBadge(h):navigator.clearAppBadge()).catch(()=>{})}catch{}},[h]),a`<div class="app">
    <main class="screen" key=${s}><${l} s=${t} go=${m} /></main>
    ${t.fitness?.active&&a`<button class="fx-bar" onClick=${nt}><span class="fx-live-dot"></span><span>${t.fitness.active.name}</span><b>Resume</b></button>`}
    <${at} tab=${s} go=${m} dot=${r} unread=${u.unread||0} />
    <${Be} />
    <${He} s=${t} go=${m} />
  </div>`}function ct(){let[t,i]=b(!!window.__novumUpdate);return f(()=>{let s=()=>i(!0);return window.addEventListener("novum-update",s),()=>window.removeEventListener("novum-update",s)},[]),t?a`<button class="update-bar" onClick=${()=>location.reload()}>✨ A new version of Novum is ready. <b>Tap to update</b></button>`:null}function rt(){let[t,i]=b(P()),[s,c]=b(D()),[n,m]=b(!1);f(()=>Q(i),[]),f(()=>j(u=>c(u)),[]),f(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=t?.user?.id;f(()=>{if(!l){$e(),ue(),Ee(),Te(),Ce(),Ne(),V({wipe:!1}),m(!0);return}if(z(l),Oe(),fe()){let u=Z();u&&(J({...u,setupDone:!1}),pe(u.notify),G())}m(D().setupDone),Promise.resolve(he(l)).finally(()=>m(!0)),me(),Le(),De(),X().then(u=>{let h=D().profile.dob;u&&!u.dob&&h&&q({dob:h}).catch(()=>{})}).catch(()=>{})},[l]);let r;return t?n?s.setupDone?r=a`<${it} s=${s} />`:r=a`<${ot} user=${t.user} />`:r=a`<div class="boot">NOVUM</div>`:r=a`<${tt} />`,a`${r}<${ge} /><${Fe} /><${oe} /><${ct} />`}K(a`<${rt} />`,document.getElementById("app"));window.__novumBooted=!0;
