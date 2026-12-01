/* novum-v100 */
import{a as Ue,c as We}from"./c-PM6T2J54.js";import{a as fe,b as be,c as H,d as Ne,e as Oe,f as Be,g as He,h as I,i as Ie,j as _e,m as Re}from"./c-A7M3FCKT.js";import{a as _,d as L}from"./c-5VFSOXP7.js";import{h as me,k as $e,l as he,v as ve}from"./c-MSHIBNCG.js";import{d as O}from"./c-ZD3WJLLG.js";import"./c-6WFMKBHM.js";import{c as Pe}from"./c-XN3L4X7W.js";import{c as Fe}from"./c-C636FQPP.js";import{b as B,c as we,d as Ae,f as De,k as Ce,l as Te,o as Le,r as Ee,s as xe,t as Me}from"./c-KSANO3VJ.js";import{a as ge,b as Se,c as ke}from"./c-LCSGO76J.js";import"./c-PBVOXKC4.js";import{b as N,l as ce,m as re,p as le,q as de,r as pe,t as ue}from"./c-ZOWE5YQR.js";import{b as ye}from"./c-7ALKTPY6.js";import{c as P,e as X,ja as te,r as q,s as ee}from"./c-7WVGBOCX.js";import{Ba as y,Da as $,H as k,Ha as oe,I as x,Ja as se,Ka as ne,L as M,La as ae,O as w,S as A,T as j,U as V,Ua as ie,V as Y,W as J,Wa as E,X as Z,Xa as F,Y as G,Z as Q,a as W,b as g,c as h,d as K,e as z,f as s,v as C,x as T}from"./c-EVZ4OUSL.js";var Ge=e=>e==null?"Not logged":e===0?"None":e<=3?"Mild":e<=6?"Noticeable":e<=8?"Strong":"Intense",Qe=e=>e==null?"#8A93A6":e<=2?"#30D158":e<=4?"#A8D84A":e<=6?"#FFD60A":e<=8?"#FF9F0A":"#FF453A",Xe=0;function qe({level:e}){let[c]=g(()=>`mp${++Xe}`),n=e/5;return s`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${c}><rect width="24" height="24" fill="#fff" />${n<1&&s`<circle cx=${12-16*n} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${c})`} />
  </svg>`}function Ke({s:e}){let c=k(),[n,r]=g(c),i=e.checkins[n]||{},u=t=>J(o=>{o.checkins[n]={...o.checkins[n]||{},...t,t:Date.now()}}),l=t=>{let o=k(M(x(n),t));o<=c&&(y(),r(o))},a=n===c,m=e.goals.filter(t=>t.type==="habit"),f=i.mood,S=t=>{r(t),window.scrollTo({top:0,behavior:"smooth"})},d=(t,o,p,v="")=>s`<section class="ci-sec ${v}"><div class="ci-t"><b>${t}</b>${o&&s`<small>${o}</small>`}</div>${p}</section>`;return s`<${ae} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${$.left()}</button>
      <div class="ci-day-t"><b>${a?"Today":w(n,{weekday:"long"})}</b><span>${w(n,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${a} aria-label="Next day">${$.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${d(a?"How are you feeling?":"How were you feeling?",f?s`<span class="ci-done">${$.check()} ${a?"Checked in":"Logged"}</span>`:"",s`
        <div class="ci-moods ${f?"picked":""}">
          ${C.map((t,o)=>s`<button key=${t.v} class="ci-m ${f===t.v?"on":""}" style=${`--c:${T[o]}`} onClick=${()=>{y(10),u({mood:t.v})}} aria-pressed=${f===t.v}>
            <${ue} level=${t.v} /><span class="ci-m-l">${t.l}</span></button>`)}
        </div>`)}

      ${e.quits.length>0&&d("Cravings","0 none · 10 strongest",e.quits.map(t=>{let o=i[t.id],p=Qe(o);return s`<div class="ci-crave" key=${t.id} style=${`--c:${p}`}>
          <div class="ci-crave-top"><span>${t.label}</span><span class="ci-crave-v ${o==null?"unset":""}">${o==null?"Slide to log":s`<b>${o}</b> ${Ge(o)}`}</span></div>
          <input type="range" min="0" max="10" step="1" value=${o??0} style=${`--c:${p};--p:${(o??0)/10*100}%`}
            class="ci-range ${o==null?"unset":""}" aria-label=${`${t.label} craving`}
            onInput=${v=>{let b=+v.target.value;b!==o&&(y(4),u({[t.id]:b}))}} />
        </div>`}))}

      ${d("Sleep last night","",s`<div class="ci-sleep">
        ${de.map((t,o)=>s`<button key=${t} class="ci-s ${i.sleep===o+1?"on":""}" style=${`--c:${pe[o]}`} aria-pressed=${i.sleep===o+1}
          onClick=${()=>{y(8),u({sleep:i.sleep===o+1?void 0:o+1})}}><${qe} level=${o+1} /><small>${t}</small></button>`)}
      </div>`)}

      ${d("Notes","Optional",s`<div class="ci-note"><${le} key=${n} value=${i.note||""} onSave=${t=>u({note:t})} /></div>`)}

      ${m.length>0&&d(a?"Habits today":"Habits that day","",s`<div class="ci-habits">${m.map(t=>{let o=(t.ticks||[]).includes(n);return s`<div class="ci-habit" key=${t.id}>
          <span class="row-ic tinted" style=${`--c:${t.color}`}><${Pe} g=${t} /></span>
          <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${ce(t)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} onClick=${()=>re(t.id,n)}>${$.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${e.quits.length>0&&s`<button class="card ci-sos tap" onClick=${()=>{y(),L()}}>
      <span class="row-ic tinted" style="--c:#FF9F0A">${$.lifebuoy()}</span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${$.chevron()}</span>
    </button>`}

    <${et} s=${e} day=${n} onPick=${S} />
  <//>`}function et({s:e,day:c,onPick:n}){let r=new Date,i=Array.from({length:7},(l,a)=>k(M(r,a-6))),u=i.filter(l=>e.checkins[l]?.mood).length;return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>tt(e,c,n)}>See month ${$.chevron()}</button></div>
    <div class="card ci-week">
      ${i.map(l=>{let a=e.checkins[l]?.mood;return s`<button key=${l} class=${`ci-wd ${l===c?"sel":""} ${a?"has":""}`} style=${a?`--c:${T[a-1]}`:""}
          onClick=${()=>{y(),n(l)}} aria-label=${`${w(l,{weekday:"long",day:"numeric",month:"long"})}${a?`, ${C[a-1].l}`:", no check-in"}`}>
          <small>${w(l,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${x(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${u===7?"Every day this week. Brilliant.":`${u} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function tt(e,c,n){oe(r=>s`<${ne} title="Your check-ins" right=${s`<button class="link b" onClick=${r}>Done</button>`} />
    <div class="sheet-body"><${st} s=${A()} day=${c} onPick=${i=>{r(),n(i)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var ot=["January","February","March","April","May","June","July","August","September","October","November","December"];function st({s:e,day:c,onPick:n}){let r=k(),[i,u]=g(c.slice(0,7));h(()=>{u(c.slice(0,7))},[c.slice(0,7)]);let[l,a]=i.split("-").map(Number),m=(new Date(l,a-1,1).getDay()+6)%7,f=new Date(l,a,0).getDate(),S=t=>{let o=new Date(l,a-1+t,1),p=`${o.getFullYear()}-${N(o.getMonth()+1)}`;p<=r.slice(0,7)&&(y(),u(p))},d=Object.keys(e.checkins).filter(t=>t.startsWith(i)&&e.checkins[t].mood).length;return s`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>S(-1)} aria-label="Previous month">${$.left()}</button>
      <div class="cal-t"><b>${ot[a-1]} ${l}</b><span>${d} check-in${d===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>S(1)} disabled=${i>=r.slice(0,7)} aria-label="Next month">${$.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((t,o)=>s`<span class="cal-wd" key=${"w"+o}>${t}</span>`)}
      ${Array.from({length:m},(t,o)=>s`<span key=${"b"+o}></span>`)}
      ${Array.from({length:f},(t,o)=>{let p=`${i}-${N(o+1)}`,v=e.checkins[p],b=v?.mood,Je=p>r;return s`<button key=${p} class="cal-d ${b?"has":""} ${p===r?"today":""} ${p===c?"sel":""}" disabled=${Je}
          style=${b?`--mc:${T[b-1]}`:""} aria-label=${`${w(p,{weekday:"long",day:"numeric",month:"long"})}${b?`, ${C[b-1].l}`:""}`}
          onClick=${()=>{y(),n(p)}}>${o+1}${v?.note?s`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${C.map((t,o)=>s`<span key=${t.v}><i style="background:${T[o]}"></i>${t.l}</span>`)}</div>
  </div>`}var ze=F(()=>import("./c-6D64LWRP.js"),"openRecap");B();var je=()=>s`<div class="boot">NOVUM</div>`,nt=E(()=>import("./c-HSPQCF5J.js"),"AuthScreen",je),at=E(()=>import("./c-HSPQCF5J.js"),"DayZero",je),it=E(()=>import("./c-VOATSKBD.js"),"Fitness",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),ct=F(()=>import("./c-WEQBOCMJ.js"),"openLogger");try{Object.keys(localStorage).filter(e=>e.startsWith("novum.cardio.live.")).forEach(e=>localStorage.removeItem(e))}catch{}var D=[{id:"home",label:"Home",icon:$.home},{id:"checkin",label:"Check-in",icon:$.checkin},{id:"bot",label:"Nova",raised:!0},{id:"fitness",label:"Fitness",icon:$.dumbbell},{id:"profile",label:"Profile",icon:$.profile}];function rt({tab:e,go:c,dot:n,unread:r,bot:i}){let u=a=>s`<button data-tab=${a.id} class="tab ${e===a.id?"on":""}" aria-current=${e===a.id?"page":void 0} onClick=${()=>c(a.id)}
      aria-label=${a.id==="home"&&r?`Home, ${r} new in Activity`:void 0}>
      <span class="tab-ic">${a.icon()}${a.id==="checkin"&&n&&s`<i class="tab-dot"></i>`}${a.id==="home"&&r>0&&s`<i class="tab-count">${r>9?"9+":r}</i>`}</span><span class="tab-l">${a.label}</span></button>`,l=D.findIndex(a=>a.raised);return s`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${D.slice(0,l).map(u)}</div>
    <button data-tab="bot" class="tab tab-raised ${e==="bot"?"on":""}" aria-current=${e==="bot"?"page":void 0} onClick=${()=>c("bot")} aria-label=${i.name}>
      <span class="tab-orb"><${Ue} look=${i.look} size=${46} alive /></span><span class="tab-l">${i.name}</span></button>
    <div class="tab-side">${D.slice(l+1).map(u)}</div>
  </div></nav>`}var R=document.documentElement;function Ve(){let e=window.scrollY;R.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),R.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),R.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",Ve,{passive:!0});var U=new Set;function Ye(e,c,n){!c||U.size>=5||U.has(c)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(c)||/-extension:\/\//i.test(n||"")||(U.add(c),te(e,c,n))}window.addEventListener("error",e=>Ye(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>Ye("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function lt({s:e}){let c=location.hash==="#progress",n=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[r,i]=g(D.some(d=>d.id===n)?n:"home");h(()=>{n==="activity"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),n==="sos"&&(history.replaceState(null,"","#home"),setTimeout(L,400)),n==="plan"&&(history.replaceState(null,"","#home"),setTimeout(_,400)),n==="letters"&&(history.replaceState(null,"","#home"),setTimeout(O,400)),c&&(history.replaceState(null,"","#profile"),setTimeout(H,400)),n==="recap"&&(history.replaceState(null,"","#home"),setTimeout(ze,400))},[]);let u=z({}),l=(d,{quiet:t}={})=>{if(d===r){t||window.scrollTo({top:0,behavior:"smooth"});return}if(u.current[r]=window.scrollY,t||y(),history.replaceState(null,"","#"+d),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){i(d);return}let o=D.map(b=>b.id);document.documentElement.dataset.tabDir=o.indexOf(d)>o.indexOf(r)?"fwd":"back";let p=document.startViewTransition(()=>(i(d),new Promise(b=>setTimeout(b,0)))),v=()=>{};p.ready.catch(v),p.finished.catch(v),p.updateCallbackDone.catch(v)};K(()=>{window.scrollTo(0,u.current[r]||0),Ve()},[r]),h(()=>{let d=()=>{let t=location.hash.slice(1);if(t==="activity"){i("home"),history.replaceState(null,"","#home"),I();return}if(t==="sos"){i("home"),history.replaceState(null,"","#home"),L();return}if(t==="plan"){i("home"),history.replaceState(null,"","#home"),_();return}if(t==="letters"){i("home"),history.replaceState(null,"","#home"),O();return}if(t==="recap"){i("home"),history.replaceState(null,"","#home"),ze();return}if(t==="progress"){i("profile"),history.replaceState(null,"","#profile"),H();return}if(t==="goals"){i("fitness"),history.replaceState(null,"","#fitness");return}D.some(o=>o.id===t)&&i(t)};return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]),h(()=>{let d=setTimeout(ve,700);return()=>clearTimeout(d)},[]),h(()=>{let d=()=>{let p=we();if(p){if(Ae(),p.toLowerCase()===(P()?.user?.username||"").toLowerCase()){ie("That’s your own code. Show it to a friend to scan");return}Le(p)}};if(!e.tourDone)return;let t=setTimeout(d,900),o=()=>{B(),d()};return window.addEventListener("hashchange",o),()=>{clearTimeout(t),window.removeEventListener("hashchange",o)}},[e.tourDone]);let a={home:Re,checkin:Ke,bot:We,fitness:it,profile:_e}[r],m=!e.checkins[k()]?.mood;h(()=>{let d=()=>{Se(ge()),De()},t=setTimeout(d,1200),o=setInterval(d,6e4);return()=>{clearTimeout(t),clearInterval(o)}},[]);let f=Be(),S=(f.unread||0)+(m?1:0);return h(()=>{try{"setAppBadge"in navigator&&(S?navigator.setAppBadge(S):navigator.clearAppBadge()).catch(()=>{})}catch{}},[S]),s`<div class="app">
    <main class="screen ${r==="bot"?"screen-bot":""}" key=${r}><${a} s=${e} go=${l} /></main>
    ${e.fitness?.active&&s`<button class="fx-bar" onClick=${ct}><span class="fx-live-dot"></span><span>${e.fitness.active.name}</span><b>Resume</b></button>`}
    <${rt} tab=${r} go=${l} dot=${m} unread=${f.unread||0} bot=${e.bot} />
    <${He} />
    <${Ie} s=${e} go=${l} />
  </div>`}function dt(){let[e,c]=g(!!window.__novumUpdate);return h(()=>{let n=()=>c(!0);return window.addEventListener("novum-update",n),()=>window.removeEventListener("novum-update",n)},[]),e?s`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{y(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>c(!1)}>${$.plus()}</button>
  </div>`:null}function pt(){let[e,c]=g(P()),[n,r]=g(A()),[i,u]=g(!1);h(()=>X(c),[]),h(()=>j(m=>r(m)),[]),h(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=e?.user?.id;h(()=>{if(!l){be(),he(),Me(),Te(),Ee(),Ne(),Y({wipe:!1}),u(!0);return}if(V(l),Oe(),ye()){let m=G();m&&(Z({...m,setupDone:!1}),me(m.notify),Q())}u(A().setupDone),Promise.resolve(fe(l)).finally(()=>u(!0)),$e(),xe(),Ce(),q().then(m=>{let f=A().profile.dob;m&&!m.dob&&f&&ee({dob:f}).catch(()=>{})}).catch(()=>{})},[l]);let a;return e?i?n.setupDone?a=s`<${lt} s=${n} />`:a=s`<${at} user=${e.user} />`:a=s`<div class="boot">NOVUM</div>`:a=s`<${nt} />`,s`${a}<${ke} /><${Fe} /><${se} /><${dt} />`}W(s`<${pt} />`,document.getElementById("app"));window.__novumBooted=!0;
