import{a as fe,b as ve,c as Ne,d as Be,e as He,f as Fe,g as I,h as Ie,i as _,j as Re,k as Ke,l as R,m as Ue,p as We}from"./c-LJQI6IGK.js";import{c as H,l as ue,o as he,p as $e,z as be}from"./c-K4YT4OF2.js";import"./c-FAXRGB2S.js";import{b as Oe,c as xe}from"./c-JEPY6WTP.js";import{c as _e}from"./c-BBPTH26P.js";import{b as F,c as ke,d as Ce,f as Ae,k as De,l as Le,o as Te,r as Ee,s as Me,t as Pe}from"./c-RVYGWF2L.js";import{a as ge,b as Se,c as we}from"./c-FVAYAPZB.js";import"./c-XO2FV4ED.js";import{b as B,l as re,m as le,p as de,q as pe,r as me}from"./c-BT3WJYJV.js";import{b as ye}from"./c-JBLDUFEF.js";import{c as O,e as q,g as x,ka as oe,s as ee,t as te}from"./c-RF73FBG5.js";import{Ba as v,Da as f,H as S,Ha as se,I as M,Ja as ne,Ka as ae,L as P,La as ie,O as A,S as D,T as V,U as Y,Ua as ce,V as J,W as Z,Wa as T,X as G,Xa as N,Y as Q,Z as X,a as W,b,c as $,d as j,e as z,f as n,v as k,x as C}from"./c-6F62DJ77.js";var Ge=e=>e==null?"Not logged":e===0?"None":e<=3?"Mild":e<=6?"Noticeable":e<=8?"Strong":"Intense",Qe=()=>Oe({icon:"moon"})?.s();function je({s:e}){let i=S(),[s,c]=b(i),a=e.checkins[s]||{},m=o=>Z(t=>{t.checkins[s]={...t.checkins[s]||{},...o,t:Date.now()}}),d=o=>{let t=S(P(M(s),o));t<=i&&(v(),c(t))},l=s===i,u=e.goals.filter(o=>o.type==="habit"),h=a.mood,w=o=>{c(o),window.scrollTo({top:0,behavior:"smooth"})};return n`<${ie} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>d(-1)} aria-label="Previous day">${f.left()}</button>
      <div class="ci-day-t"><b>${l?"Today":A(s,{weekday:"long"})}</b><span>${A(s,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>d(1)} disabled=${l} aria-label="Next day">${f.chevron()}</button>
    </div>

    <div class="card ci-mood ${h?"set":""}" style=${h?`--mc:${C[h-1]}`:""}>
      <div class="ci-h"><span>${l?"How are you feeling?":"How were you feeling?"}</span>
        ${h&&n`<span class="ci-done">${f.check()} ${l?"Checked in":"Logged"}</span>`}</div>
      <div class="ci-moods">
        ${k.map((o,t)=>n`<button key=${o.v} class="ci-m ${h===o.v?"on":""}" style=${`--c:${C[t]}`} onClick=${()=>{v(10),m({mood:o.v})}} aria-pressed=${h===o.v}>
          <span class="ci-m-e">${o.e}</span><span class="ci-m-l">${o.l}</span></button>`)}
      </div>
    </div>

    ${e.quits.length>0&&n`<div class="ci-sos"><${Ke} compact /></div>`}

    ${e.quits.length>0&&n`<div class="card ci-card">
      <div class="ci-h"><span>Cravings</span><small>0 none · 10 strongest</small></div>
      ${e.quits.map(o=>n`<div class="slider-row ci-slider" key=${o.id}>
        <div class="slider-top"><span>${o.emoji} ${o.label}</span><span class="slider-v" style=${`--c:${o.color}`}><b>${a[o.id]??"–"}</b> ${Ge(a[o.id])}</span></div>
        <input type="range" min="0" max="10" step="1" value=${a[o.id]??0} style="--c:${o.color};--p:${(a[o.id]??0)/10*100}%"
          class=${a[o.id]==null?"unset":""} aria-label=${`${o.label} craving`}
          onInput=${t=>{let r=+t.target.value;r!==a[o.id]&&(v(4),m({[o.id]:r}))}} />
      </div>`)}
    </div>`}

    <div class="card ci-card">
      <div class="ci-h"><span>Sleep last night</span></div>
      <div class="ci-sleep">
        ${pe.map((o,t)=>n`<button key=${o} class="ci-s ${a.sleep===t+1?"on":""}" style=${`--c:${me[t]}`} aria-pressed=${a.sleep===t+1}
          onClick=${()=>{v(8),m({sleep:a.sleep===t+1?void 0:t+1})}}><span class="ci-s-ic"><${Qe} /></span><small>${o}</small></button>`)}
      </div>
    </div>

    <div class="card ci-card ci-notes">
      <div class="ci-h"><span>Notes</span><small>Optional</small></div>
      <${de} key=${s} value=${a.note||""} onSave=${o=>m({note:o})} />
    </div>

    ${u.length>0&&n`<div class="card list ci-habits">
      <div class="ci-h pad-h"><span>${l?"Habits today":"Habits that day"}</span></div>
      ${u.map(o=>{let t=(o.ticks||[]).includes(s);return n`<div class="row" key=${o.id}>
          <span class="row-ic tinted" style=${`--c:${o.color}`}><${xe} g=${o} /></span>
          <span class="row-main"><span class="row-title">${o.name}</span><span class="row-sub">${re(o)}</span></span>
          <button class="tick ${t?"on":""}" style="--c:${o.color}" aria-pressed=${t} onClick=${()=>le(o.id,s)}>${f.check()}</button>
        </div>`})}
    </div>`}

    <${Xe} s=${e} day=${s} onPick=${w} />
  <//>`}function Xe({s:e,day:i,onPick:s}){let c=new Date,a=Array.from({length:7},(d,l)=>S(P(c,l-6))),m=a.filter(d=>e.checkins[d]?.mood).length;return n`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>qe(e,i,s)}>See month ${f.chevron()}</button></div>
    <div class="card ci-week">
      ${a.map(d=>{let l=e.checkins[d]?.mood;return n`<button key=${d} class=${`ci-wd ${d===i?"sel":""} ${l?"has":""}`} style=${l?`--c:${C[l-1]}`:""}
          onClick=${()=>{v(),s(d)}} aria-label=${`${A(d,{weekday:"long",day:"numeric",month:"long"})}${l?`, ${k[l-1].l}`:", no check-in"}`}>
          <small>${A(d,{weekday:"short"}).slice(0,1)}</small>
          <i>${l?k[l-1].e:""}</i>
          <b>${M(d).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${m===7?"Every day this week. Brilliant.":`${m} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function qe(e,i,s){se(c=>n`<${ae} title="Your check-ins" right=${n`<button class="link b" onClick=${c}>Done</button>`} />
    <div class="sheet-body"><${tt} s=${D()} day=${i} onPick=${a=>{c(),s(a)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var et=["January","February","March","April","May","June","July","August","September","October","November","December"];function tt({s:e,day:i,onPick:s}){let c=S(),[a,m]=b(i.slice(0,7));$(()=>{m(i.slice(0,7))},[i.slice(0,7)]);let[d,l]=a.split("-").map(Number),u=(new Date(d,l-1,1).getDay()+6)%7,h=new Date(d,l,0).getDate(),w=t=>{let r=new Date(d,l-1+t,1),p=`${r.getFullYear()}-${B(r.getMonth()+1)}`;p<=c.slice(0,7)&&(v(),m(p))},o=Object.keys(e.checkins).filter(t=>t.startsWith(a)&&e.checkins[t].mood).length;return n`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>w(-1)} aria-label="Previous month">${f.left()}</button>
      <div class="cal-t"><b>${et[l-1]} ${d}</b><span>${o} check-in${o===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>w(1)} disabled=${a>=c.slice(0,7)} aria-label="Next month">${f.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((t,r)=>n`<span class="cal-wd" key=${"w"+r}>${t}</span>`)}
      ${Array.from({length:u},(t,r)=>n`<span key=${"b"+r}></span>`)}
      ${Array.from({length:h},(t,r)=>{let p=`${a}-${B(r+1)}`,y=e.checkins[p],g=y?.mood,L=p>c;return n`<button key=${p} class="cal-d ${g?"has":""} ${p===c?"today":""} ${p===i?"sel":""}" disabled=${L}
          style=${g?`--mc:${C[g-1]}`:""} aria-label=${`${A(p,{weekday:"long",day:"numeric",month:"long"})}${g?`, ${k[g-1].l}`:""}`}
          onClick=${()=>{v(),s(p)}}>${r+1}${y?.note?n`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${k.map((t,r)=>n`<span key=${t.v}><i style="background:${C[r]}"></i>${t.l}</span>`)}</div>
  </div>`}var ze=N(()=>import("./c-VTWV5SKB.js"),"openRecap");F();var Ve=()=>n`<div class="boot">NOVUM</div>`,ot=T(()=>import("./c-CQG3KAP4.js"),"AuthScreen",Ve),st=T(()=>import("./c-CQG3KAP4.js"),"DayZero",Ve),nt=T(()=>import("./c-U5YAV6GJ.js"),"Fitness",()=>n`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),at=N(()=>import("./c-W36MMW6N.js"),"openLogger"),it=T(()=>import("./c-QM2QGVSY.js"),"CardioBar",()=>null),E=[{id:"home",label:"Home",icon:f.home},{id:"checkin",label:"Check-in",icon:f.checkin},{id:"fitness",label:"Fitness",icon:f.dumbbell},{id:"progress",label:"Progress",icon:f.progress},{id:"profile",label:"Profile",icon:f.profile}];function ct({tab:e,go:i,dot:s,unread:c}){return n`<nav class="tabbar" aria-label="Main">
    ${E.map(a=>n`<button class="tab ${e===a.id?"on":""}" aria-current=${e===a.id?"page":void 0} onClick=${()=>i(a.id)}
      aria-label=${a.id==="home"&&c?`Home, ${c} new in Activity`:void 0}>
      <span class="tab-ic">${a.icon()}${a.id==="checkin"&&s&&n`<i class="tab-dot"></i>`}${a.id==="home"&&c>0&&n`<i class="tab-count">${c>9?"9+":c}</i>`}</span><span class="tab-l">${a.label}</span></button>`)}
  </nav>`}var K=document.documentElement;function Ye(){let e=window.scrollY;K.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),K.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),K.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",Ye,{passive:!0});var U=new Set;function Je(e,i,s){!i||U.size>=5||U.has(i)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(i)||/-extension:\/\//i.test(s||"")||(U.add(i),oe(e,i,s))}window.addEventListener("error",e=>Je(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>Je("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function rt({s:e}){let i=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash.slice(1),[s,c]=b(E.some(t=>t.id===i)?i:"home");$(()=>{i==="activity"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),i==="sos"&&(history.replaceState(null,"","#home"),setTimeout(R,400)),i==="plan"&&(history.replaceState(null,"","#home"),setTimeout(_,400)),i==="letters"&&(history.replaceState(null,"","#home"),setTimeout(H,400)),i==="recap"&&(history.replaceState(null,"","#home"),setTimeout(ze,400))},[]);let a=z({}),m=(t,{quiet:r}={})=>{if(t===s){r||window.scrollTo({top:0,behavior:"smooth"});return}if(a.current[s]=window.scrollY,r||v(),history.replaceState(null,"","#"+t),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){c(t);return}let p=E.map(L=>L.id);document.documentElement.dataset.tabDir=p.indexOf(t)>p.indexOf(s)?"fwd":"back";let y=document.startViewTransition(()=>(c(t),new Promise(L=>setTimeout(L,0)))),g=()=>{};y.ready.catch(g),y.finished.catch(g),y.updateCallbackDone.catch(g)};j(()=>{window.scrollTo(0,a.current[s]||0),Ye()},[s]),$(()=>{let t=()=>{let r=location.hash.slice(1);if(r==="activity"){c("home"),history.replaceState(null,"","#home"),I();return}if(r==="sos"){c("home"),history.replaceState(null,"","#home"),R();return}if(r==="plan"){c("home"),history.replaceState(null,"","#home"),_();return}if(r==="letters"){c("home"),history.replaceState(null,"","#home"),H();return}if(r==="recap"){c("home"),history.replaceState(null,"","#home"),ze();return}if(r==="goals"){c("fitness"),history.replaceState(null,"","#fitness");return}E.some(p=>p.id===r)&&c(r)};return window.addEventListener("hashchange",t),()=>window.removeEventListener("hashchange",t)},[]),$(()=>{let t=setTimeout(be,700);return()=>clearTimeout(t)},[]),$(()=>{let t=()=>{let y=ke();if(y){if(Ce(),y.toLowerCase()===(O()?.user?.username||"").toLowerCase()){ce("That’s your own code. Show it to a friend to scan");return}Te(y)}};if(!e.tourDone)return;let r=setTimeout(t,900),p=()=>{F(),t()};return window.addEventListener("hashchange",p),()=>{clearTimeout(r),window.removeEventListener("hashchange",p)}},[e.tourDone]);let d={home:We,checkin:je,fitness:nt,progress:Re,profile:Ue}[s],l=!e.checkins[S()]?.mood;$(()=>{let t=()=>{Se(ge()),Ae()},r=setTimeout(t,1200),p=setInterval(t,6e4);return()=>{clearTimeout(r),clearInterval(p)}},[]);let u=He(),h=(u.unread||0)+(l?1:0);$(()=>{try{"setAppBadge"in navigator&&(h?navigator.setAppBadge(h):navigator.clearAppBadge()).catch(()=>{})}catch{}},[h]);let[w,o]=b(()=>!!x());return $(()=>{let t=()=>o(!!x());return window.addEventListener("novum-cardio",t),()=>window.removeEventListener("novum-cardio",t)},[]),n`<div class="app">
    <main class="screen" key=${s}><${d} s=${e} go=${m} /></main>
    ${w&&!e.fitness?.active&&n`<${it} />`}
    ${e.fitness?.active&&n`<button class="fx-bar" onClick=${at}><span class="fx-live-dot"></span><span>${e.fitness.active.name}</span><b>Resume</b></button>`}
    <${ct} tab=${s} go=${m} dot=${l} unread=${u.unread||0} />
    <${Fe} />
    <${Ie} s=${e} go=${m} />
  </div>`}function lt(){let[e,i]=b(!!window.__novumUpdate);return $(()=>{let s=()=>i(!0);return window.addEventListener("novum-update",s),()=>window.removeEventListener("novum-update",s)},[]),e?n`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{v(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>i(!1)}>${f.plus()}</button>
  </div>`:null}function dt(){let[e,i]=b(O()),[s,c]=b(D()),[a,m]=b(!1);$(()=>q(i),[]),$(()=>V(u=>c(u)),[]),$(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let d=e?.user?.id;$(()=>{if(!d){ve(),$e(),Pe(),Le(),Ee(),Ne(),J({wipe:!1}),m(!0);return}if(Y(d),Be(),ye()){let u=Q();u&&(G({...u,setupDone:!1}),ue(u.notify),X())}m(D().setupDone),Promise.resolve(fe(d)).finally(()=>m(!0)),he(),Me(),De(),ee().then(u=>{let h=D().profile.dob;u&&!u.dob&&h&&te({dob:h}).catch(()=>{})}).catch(()=>{})},[d]);let l;return e?a?s.setupDone?l=n`<${rt} s=${s} />`:l=n`<${st} user=${e.user} />`:l=n`<div class="boot">NOVUM</div>`:l=n`<${ot} />`,n`${l}<${we} /><${_e} /><${ne} /><${lt} />`}W(n`<${dt} />`,document.getElementById("app"));window.__novumBooted=!0;
