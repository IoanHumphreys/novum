/* novum-v103 */
import{a as Ue,c as We}from"./c-BBCUPOBR.js";import{a as be,b as ye,c as H,d as Ne,e as Oe,f as Be,g as He,h as I,i as Ie,j as _e,m as Re}from"./c-Z5HB5JF7.js";import{a as _,d as L}from"./c-PVE5VIXY.js";import{h as $e,k as he,l as fe,v as ge}from"./c-UG27Z2WS.js";import{d as O}from"./c-B3KGIIPY.js";import"./c-5ASMKJYF.js";import{c as Fe}from"./c-WJZS435F.js";import{b as B,c as Ae,d as Ce,f as De,k as Te,l as Le,o as Ee,r as Me,s as Pe,t as xe}from"./c-YDH3VYNO.js";import{a as Se,b as ke,c as we}from"./c-EYLZWMQK.js";import"./c-OVBYD7IR.js";import{b as N,k as ce,l as le,o as de,p as pe,q as ue,s as me}from"./c-DVYATTLG.js";import{c as re}from"./c-UVROAWS6.js";import{b as ve}from"./c-MDLSBVY3.js";import{c as x,e as X,ja as te,r as q,s as ee}from"./c-2W4QR3YS.js";import{Ba as y,Da as h,H as k,Ha as oe,I as M,Ja as se,Ka as ae,L as P,La as ne,O as w,S as A,T as j,U as V,Ua as ie,V as Y,W as J,Wa as E,X as Z,Xa as F,Y as G,Z as Q,a as W,b as v,c as f,d as K,e as z,f as s,v as D,x as T}from"./c-4BVFBXAY.js";var Ke=e=>e==null?"Not logged":e===0?"None":e<=3?"Mild":e<=6?"Noticeable":e<=8?"Strong":"Intense",Qe=e=>e==null?"#8A93A6":e<=2?"#30D158":e<=4?"#A8D84A":e<=6?"#FFD60A":e<=8?"#FF9F0A":"#FF453A",Xe=0;function qe({level:e}){let[r]=v(()=>`mp${++Xe}`),a=e/5;return s`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${r}><rect width="24" height="24" fill="#fff" />${a<1&&s`<circle cx=${12-16*a} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${r})`} />
  </svg>`}function ze({s:e}){let r=k(),[a,c]=v(r),i=e.checkins[a]||{},u=t=>J(o=>{o.checkins[a]={...o.checkins[a]||{},...t,t:Date.now()}}),l=t=>{let o=k(P(M(a),t));o<=r&&(y(),c(o))},n=a===r,$=e.goals.filter(t=>t.type==="habit"),b=i.mood,S=t=>{c(t),window.scrollTo({top:0,behavior:"smooth"})},d=(t,o,p,g="")=>s`<section class="ci-sec ${g}"><div class="ci-t"><b>${t}</b>${o&&s`<small>${o}</small>`}</div>${p}</section>`;return s`<${ne} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${h.left()}</button>
      <div class="ci-day-t"><b>${n?"Today":w(a,{weekday:"long"})}</b><span>${w(a,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${n} aria-label="Next day">${h.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${d(n?"How are you feeling?":"How were you feeling?",b?s`<span class="ci-done">${h.check()} ${n?"Checked in":"Logged"}</span>`:"",s`
        <div class="ci-moods ${b?"picked":""}">
          ${D.map((t,o)=>s`<button key=${t.v} class="ci-m ${b===t.v?"on":""}" style=${`--c:${T[o]}`} onClick=${()=>{y(10),u({mood:t.v})}} aria-pressed=${b===t.v}>
            <${me} level=${t.v} /><span class="ci-m-l">${t.l}</span></button>`)}
        </div>`)}

      ${e.quits.length>0&&d("Cravings","0 none · 10 strongest",e.quits.map(t=>{let o=i[t.id],p=Qe(o);return s`<div class="ci-crave" key=${t.id} style=${`--c:${p}`}>
          <div class="ci-crave-top"><span>${t.label}</span><span class="ci-crave-v ${o==null?"unset":""}">${o==null?"Tap to log":s`<b>${o}</b> ${Ke(o)}`}</span></div>
          <div class="ci-bar" role="radiogroup" aria-label=${`${t.label} craving, 0 none to 10 strongest`}>
            ${Array.from({length:11},(g,m)=>s`<button key=${m} class="ci-seg ${o!=null&&m<=o?"on":""} ${o===m?"cur":""}"
              role="radio" aria-checked=${o===m} aria-label=${`${m}, ${Ke(m)}`}
              onClick=${()=>{y(6),u({[t.id]:m})}}><i></i><small>${m}</small></button>`)}
          </div>
        </div>`}))}

      ${d("Sleep last night","",s`<div class="ci-sleep">
        ${pe.map((t,o)=>s`<button key=${t} class="ci-s ${i.sleep===o+1?"on":""}" style=${`--c:${ue[o]}`} aria-pressed=${i.sleep===o+1}
          onClick=${()=>{y(8),u({sleep:i.sleep===o+1?void 0:o+1})}}><${qe} level=${o+1} /><small>${t}</small></button>`)}
      </div>`)}

      ${d("Notes","Optional",s`<div class="ci-note"><${de} key=${a} value=${i.note||""} onSave=${t=>u({note:t})} /></div>`)}

      ${$.length>0&&d(n?"Habits today":"Habits that day","",s`<div class="ci-habits">${$.map(t=>{let o=(t.ticks||[]).includes(a);return s`<div class="ci-habit" key=${t.id}>
          <span class="row-ic tinted" style=${`--c:${t.color}`}><${re} g=${t} /></span>
          <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${ce(t)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} onClick=${()=>le(t.id,a)}>${h.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${e.quits.length>0&&s`<button class="card ci-sos tap" onClick=${()=>{y(),L()}}>
      <span class="row-ic tinted" style="--c:#FF9F0A">${h.lifebuoy()}</span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${h.chevron()}</span>
    </button>`}

    <${et} s=${e} day=${a} onPick=${S} />
  <//>`}function et({s:e,day:r,onPick:a}){let c=new Date,i=Array.from({length:7},(l,n)=>k(P(c,n-6))),u=i.filter(l=>e.checkins[l]?.mood).length;return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>tt(e,r,a)}>See month ${h.chevron()}</button></div>
    <div class="card ci-week">
      ${i.map(l=>{let n=e.checkins[l]?.mood;return s`<button key=${l} class=${`ci-wd ${l===r?"sel":""} ${n?"has":""}`} style=${n?`--c:${T[n-1]}`:""}
          onClick=${()=>{y(),a(l)}} aria-label=${`${w(l,{weekday:"long",day:"numeric",month:"long"})}${n?`, ${D[n-1].l}`:", no check-in"}`}>
          <small>${w(l,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${M(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${u===7?"Every day this week. Brilliant.":`${u} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function tt(e,r,a){oe(c=>s`<${ae} title="Your check-ins" right=${s`<button class="link b" onClick=${c}>Done</button>`} />
    <div class="sheet-body"><${st} s=${A()} day=${r} onPick=${i=>{c(),a(i)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var ot=["January","February","March","April","May","June","July","August","September","October","November","December"];function st({s:e,day:r,onPick:a}){let c=k(),[i,u]=v(r.slice(0,7));f(()=>{u(r.slice(0,7))},[r.slice(0,7)]);let[l,n]=i.split("-").map(Number),$=(new Date(l,n-1,1).getDay()+6)%7,b=new Date(l,n,0).getDate(),S=t=>{let o=new Date(l,n-1+t,1),p=`${o.getFullYear()}-${N(o.getMonth()+1)}`;p<=c.slice(0,7)&&(y(),u(p))},d=Object.keys(e.checkins).filter(t=>t.startsWith(i)&&e.checkins[t].mood).length;return s`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>S(-1)} aria-label="Previous month">${h.left()}</button>
      <div class="cal-t"><b>${ot[n-1]} ${l}</b><span>${d} check-in${d===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>S(1)} disabled=${i>=c.slice(0,7)} aria-label="Next month">${h.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((t,o)=>s`<span class="cal-wd" key=${"w"+o}>${t}</span>`)}
      ${Array.from({length:$},(t,o)=>s`<span key=${"b"+o}></span>`)}
      ${Array.from({length:b},(t,o)=>{let p=`${i}-${N(o+1)}`,g=e.checkins[p],m=g?.mood,Ze=p>c;return s`<button key=${p} class="cal-d ${m?"has":""} ${p===c?"today":""} ${p===r?"sel":""}" disabled=${Ze}
          style=${m?`--mc:${T[m-1]}`:""} aria-label=${`${w(p,{weekday:"long",day:"numeric",month:"long"})}${m?`, ${D[m-1].l}`:""}`}
          onClick=${()=>{y(),a(p)}}>${o+1}${g?.note?s`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${D.map((t,o)=>s`<span key=${t.v}><i style="background:${T[o]}"></i>${t.l}</span>`)}</div>
  </div>`}var je=F(()=>import("./c-GM6N5S7Z.js"),"openRecap");B();var Ve=()=>s`<div class="boot">NOVUM</div>`,at=E(()=>import("./c-H4WIUA2Z.js"),"AuthScreen",Ve),nt=E(()=>import("./c-H4WIUA2Z.js"),"DayZero",Ve),it=E(()=>import("./c-ITF7JZBP.js"),"Fitness",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),rt=F(()=>import("./c-NZ4LTXZO.js"),"openLogger");try{Object.keys(localStorage).filter(e=>e.startsWith("novum.cardio.live.")).forEach(e=>localStorage.removeItem(e))}catch{}var C=[{id:"home",label:"Home",icon:h.home},{id:"checkin",label:"Check-in",icon:h.checkin},{id:"bot",label:"Nova",raised:!0},{id:"fitness",label:"Fitness",icon:h.dumbbell},{id:"profile",label:"Profile",icon:h.profile}];function ct({tab:e,go:r,dot:a,unread:c,bot:i}){let u=n=>s`<button data-tab=${n.id} class="tab ${e===n.id?"on":""}" aria-current=${e===n.id?"page":void 0} onClick=${()=>r(n.id)}
      aria-label=${n.id==="home"&&c?`Home, ${c} new in Activity`:void 0}>
      <span class="tab-ic">${n.icon()}${n.id==="checkin"&&a&&s`<i class="tab-dot"></i>`}${n.id==="home"&&c>0&&s`<i class="tab-count">${c>9?"9+":c}</i>`}</span><span class="tab-l">${n.label}</span></button>`,l=C.findIndex(n=>n.raised);return s`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${C.slice(0,l).map(u)}</div>
    <button data-tab="bot" class="tab tab-raised ${e==="bot"?"on":""}" aria-current=${e==="bot"?"page":void 0} onClick=${()=>r("bot")} aria-label=${i.name}>
      <span class="tab-orb"><${Ue} look=${i.look} size=${46} alive /></span><span class="tab-l">${i.name}</span></button>
    <div class="tab-side">${C.slice(l+1).map(u)}</div>
  </div></nav>`}var R=document.documentElement;function Ye(){let e=window.scrollY;R.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),R.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),R.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",Ye,{passive:!0});var U=new Set;function Je(e,r,a){!r||U.size>=5||U.has(r)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(r)||/-extension:\/\//i.test(a||"")||(U.add(r),te(e,r,a))}window.addEventListener("error",e=>Je(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>Je("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function lt({s:e}){let r=location.hash==="#progress",a=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[c,i]=v(C.some(d=>d.id===a)?a:"home");f(()=>{a==="activity"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),a==="sos"&&(history.replaceState(null,"","#home"),setTimeout(L,400)),a==="plan"&&(history.replaceState(null,"","#home"),setTimeout(_,400)),a==="letters"&&(history.replaceState(null,"","#home"),setTimeout(O,400)),r&&(history.replaceState(null,"","#profile"),setTimeout(H,400)),a==="recap"&&(history.replaceState(null,"","#home"),setTimeout(je,400))},[]);let u=z({}),l=(d,{quiet:t}={})=>{if(d===c){t||window.scrollTo({top:0,behavior:"smooth"});return}if(u.current[c]=window.scrollY,t||y(),history.replaceState(null,"","#"+d),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){i(d);return}let o=C.map(m=>m.id);document.documentElement.dataset.tabDir=o.indexOf(d)>o.indexOf(c)?"fwd":"back";let p=document.startViewTransition(()=>(i(d),new Promise(m=>setTimeout(m,0)))),g=()=>{};p.ready.catch(g),p.finished.catch(g),p.updateCallbackDone.catch(g)};K(()=>{window.scrollTo(0,u.current[c]||0),Ye()},[c]),f(()=>{let d=()=>{let t=location.hash.slice(1);if(t==="activity"){i("home"),history.replaceState(null,"","#home"),I();return}if(t==="sos"){i("home"),history.replaceState(null,"","#home"),L();return}if(t==="plan"){i("home"),history.replaceState(null,"","#home"),_();return}if(t==="letters"){i("home"),history.replaceState(null,"","#home"),O();return}if(t==="recap"){i("home"),history.replaceState(null,"","#home"),je();return}if(t==="progress"){i("profile"),history.replaceState(null,"","#profile"),H();return}if(t==="goals"){i("fitness"),history.replaceState(null,"","#fitness");return}C.some(o=>o.id===t)&&i(t)};return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]),f(()=>{let d=setTimeout(ge,700);return()=>clearTimeout(d)},[]),f(()=>{let d=()=>{let p=Ae();if(p){if(Ce(),p.toLowerCase()===(x()?.user?.username||"").toLowerCase()){ie("That’s your own code. Show it to a friend to scan");return}Ee(p)}};if(!e.tourDone)return;let t=setTimeout(d,900),o=()=>{B(),d()};return window.addEventListener("hashchange",o),()=>{clearTimeout(t),window.removeEventListener("hashchange",o)}},[e.tourDone]);let n={home:Re,checkin:ze,bot:We,fitness:it,profile:_e}[c],$=!e.checkins[k()]?.mood;f(()=>{let d=()=>{ke(Se()),De()},t=setTimeout(d,1200),o=setInterval(d,6e4);return()=>{clearTimeout(t),clearInterval(o)}},[]);let b=Be(),S=(b.unread||0)+($?1:0);return f(()=>{try{"setAppBadge"in navigator&&(S?navigator.setAppBadge(S):navigator.clearAppBadge()).catch(()=>{})}catch{}},[S]),s`<div class="app">
    <main class="screen ${c==="bot"?"screen-bot":""}" key=${c}><${n} s=${e} go=${l} /></main>
    ${e.fitness?.active&&s`<button class="fx-bar" onClick=${rt}><span class="fx-live-dot"></span><span>${e.fitness.active.name}</span><b>Resume</b></button>`}
    <${ct} tab=${c} go=${l} dot=${$} unread=${b.unread||0} bot=${e.bot} />
    <${He} />
    <${Ie} s=${e} go=${l} />
  </div>`}function dt(){let[e,r]=v(!!window.__novumUpdate);return f(()=>{let a=()=>r(!0);return window.addEventListener("novum-update",a),()=>window.removeEventListener("novum-update",a)},[]),e?s`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{y(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>r(!1)}>${h.plus()}</button>
  </div>`:null}function pt(){let[e,r]=v(x()),[a,c]=v(A()),[i,u]=v(!1);f(()=>X(r),[]),f(()=>j($=>c($)),[]),f(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=e?.user?.id;f(()=>{if(!l){ye(),fe(),xe(),Le(),Me(),Ne(),Y({wipe:!1}),u(!0);return}if(V(l),Oe(),ve()){let $=G();$&&(Z({...$,setupDone:!1}),$e($.notify),Q())}u(A().setupDone),Promise.resolve(be(l)).finally(()=>u(!0)),he(),Pe(),Te(),q().then($=>{let b=A().profile.dob;$&&!$.dob&&b&&ee({dob:b}).catch(()=>{})}).catch(()=>{})},[l]);let n;return e?i?a.setupDone?n=s`<${lt} s=${a} />`:n=s`<${nt} user=${e.user} />`:n=s`<div class="boot">NOVUM</div>`:n=s`<${at} />`,s`${n}<${we} /><${Fe} /><${se} /><${dt} />`}W(s`<${pt} />`,document.getElementById("app"));window.__novumBooted=!0;
