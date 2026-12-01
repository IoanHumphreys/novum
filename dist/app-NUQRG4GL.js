import{a as Ue,c as Ke}from"./c-JWR2KOUX.js";import{a as ve,b as ye,c as H,d as Oe,e as Be,f as Ie,g as He,h as R,i as Re,j as _e,m as We}from"./c-6RRGQT24.js";import{a as _,d as L}from"./c-IC6YGU2N.js";import{h as he,k as fe,l as be,v as Se}from"./c-M4QKQSAZ.js";import{d as B}from"./c-HIXSOFMO.js";import"./c-LZOIEAM2.js";import{c as Ne}from"./c-JLP3OZUH.js";import{b as I,c as Ce,d as De,f as Te,k as Ee,l as Le,o as Pe,r as Me,s as xe,t as Fe}from"./c-PVHXHRJE.js";import{a as ke,b as we,c as Ae}from"./c-TWLMAA7C.js";import"./c-D62GAUCM.js";import{b as ge}from"./c-HM4Q5HPW.js";import{b as O,k as le,l as de,o as pe,p as ue,q as me,s as $e}from"./c-5YG3QPF5.js";import{c as F,e as q,ja as oe,r as ee,s as te}from"./c-LJP6AXIJ.js";import{c as re}from"./c-3KZZ4VWP.js";import{Ba as y,Da as $,H as k,Ha as se,I as M,Ja as ne,Ka as ae,L as x,La as ie,O as w,S as A,T as j,U as Y,Ua as ce,V as J,W as Z,Wa as P,X as G,Xa as N,Y as Q,Z as X,a as K,b as g,c as h,d as V,e as z,f as s,v as T,x as E}from"./c-MRJ3ZIKL.js";var Ve=e=>e==null?"#8A93A6":e<=2?"#30D158":e<=4?"#A8D84A":e<=6?"#FFD60A":e<=8?"#FF9F0A":"#FF453A",Qe=[{l:"None",v:0},{l:"Mild",v:2},{l:"Noticeable",v:5},{l:"Strong",v:7},{l:"Intense",v:10}],Xe=e=>e==null?-1:e===0?0:e<=3?1:e<=6?2:e<=8?3:4,qe=[0,1.6,3,4.4,5.8];function et({level:e}){let i=qe[e];return s`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-i} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`}var tt=0;function ot({level:e}){let[i]=g(()=>`mp${++tt}`),n=e/5;return s`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${i}><rect width="24" height="24" fill="#fff" />${n<1&&s`<circle cx=${12-16*n} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${i})`} />
  </svg>`}function ze({s:e}){let i=k(),[n,r]=g(i),c=e.checkins[n]||{},u=t=>Z(o=>{o.checkins[n]={...o.checkins[n]||{},...t,t:Date.now()}}),l=t=>{let o=k(x(M(n),t));o<=i&&(y(),r(o))},a=n===i,m=e.goals.filter(t=>t.type==="habit"),b=c.mood,S=t=>{r(t),window.scrollTo({top:0,behavior:"smooth"})},d=(t,o,p,f="")=>s`<section class="ci-sec ${f}"><div class="ci-t"><b>${t}</b>${o&&s`<small>${o}</small>`}</div>${p}</section>`;return s`<${ie} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${$.left()}</button>
      <div class="ci-day-t"><b>${a?"Today":w(n,{weekday:"long"})}</b><span>${w(n,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${a} aria-label="Next day">${$.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${d(a?"How are you feeling?":"How were you feeling?",b?s`<span class="ci-done">${$.check()} ${a?"Checked in":"Logged"}</span>`:"",s`
        <div class="ci-moods ${b?"picked":""}">
          ${T.map((t,o)=>s`<button key=${t.v} class="ci-m ${b===t.v?"on":""}" style=${`--c:${E[o]}`} onClick=${()=>{y(10),u({mood:t.v})}} aria-pressed=${b===t.v}>
            <${$e} level=${t.v} /><span class="ci-m-l">${t.l}</span></button>`)}
        </div>`)}

      ${e.quits.length>0&&d("Cravings","",e.quits.map(t=>{let o=c[t.id],p=Ve(o);return s`<div class="ci-crave" key=${t.id} style=${`--c:${p}`}>
          <div class="ci-crave-top"><span>${t.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${t.label} craving`}>
            ${Qe.map((f,v)=>{let D=Xe(o)===v;return s`<button key=${f.l} class="ci-s ${D?"on":""}" style=${`--c:${Ve(f.v)}`}
              role="radio" aria-checked=${D} onClick=${()=>{y(8),u({[t.id]:D?void 0:f.v})}}><${et} level=${v} /><small>${f.l}</small></button>`})}
          </div>
        </div>`}))}

      ${d("Sleep last night","",s`<div class="ci-sleep">
        ${ue.map((t,o)=>s`<button key=${t} class="ci-s ${c.sleep===o+1?"on":""}" style=${`--c:${me[o]}`} aria-pressed=${c.sleep===o+1}
          onClick=${()=>{y(8),u({sleep:c.sleep===o+1?void 0:o+1})}}><${ot} level=${o+1} /><small>${t}</small></button>`)}
      </div>`)}

      ${d("Notes","Optional",s`<div class="ci-note"><${pe} key=${n} value=${c.note||""} onSave=${t=>u({note:t})} /></div>`)}

      ${m.length>0&&d(a?"Habits today":"Habits that day","",s`<div class="ci-habits">${m.map(t=>{let o=(t.ticks||[]).includes(n);return s`<div class="ci-habit" key=${t.id}>
          <span class="row-ic tinted" style=${`--c:${t.color}`}><${re} g=${t} /></span>
          <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${le(t)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} onClick=${()=>de(t.id,n)}>${$.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${e.quits.length>0&&s`<button class="card ci-sos tap" onClick=${()=>{y(),L()}}>
      <span class="row-ic tinted" style="--c:#FF9F0A">${$.lifebuoy()}</span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${$.chevron()}</span>
    </button>`}

    <${st} s=${e} day=${n} onPick=${S} />
  <//>`}function st({s:e,day:i,onPick:n}){let r=new Date,c=Array.from({length:7},(l,a)=>k(x(r,a-6))),u=c.filter(l=>e.checkins[l]?.mood).length;return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>nt(e,i,n)}>See month ${$.chevron()}</button></div>
    <div class="card ci-week">
      ${c.map(l=>{let a=e.checkins[l]?.mood;return s`<button key=${l} class=${`ci-wd ${l===i?"sel":""} ${a?"has":""}`} style=${a?`--c:${E[a-1]}`:""}
          onClick=${()=>{y(),n(l)}} aria-label=${`${w(l,{weekday:"long",day:"numeric",month:"long"})}${a?`, ${T[a-1].l}`:", no check-in"}`}>
          <small>${w(l,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${M(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${u===7?"Every day this week. Brilliant.":`${u} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function nt(e,i,n){se(r=>s`<${ae} title="Your check-ins" right=${s`<button class="link b" onClick=${r}>Done</button>`} />
    <div class="sheet-body"><${it} s=${A()} day=${i} onPick=${c=>{r(),n(c)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var at=["January","February","March","April","May","June","July","August","September","October","November","December"];function it({s:e,day:i,onPick:n}){let r=k(),[c,u]=g(i.slice(0,7));h(()=>{u(i.slice(0,7))},[i.slice(0,7)]);let[l,a]=c.split("-").map(Number),m=(new Date(l,a-1,1).getDay()+6)%7,b=new Date(l,a,0).getDate(),S=t=>{let o=new Date(l,a-1+t,1),p=`${o.getFullYear()}-${O(o.getMonth()+1)}`;p<=r.slice(0,7)&&(y(),u(p))},d=Object.keys(e.checkins).filter(t=>t.startsWith(c)&&e.checkins[t].mood).length;return s`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>S(-1)} aria-label="Previous month">${$.left()}</button>
      <div class="cal-t"><b>${at[a-1]} ${l}</b><span>${d} check-in${d===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>S(1)} disabled=${c>=r.slice(0,7)} aria-label="Next month">${$.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((t,o)=>s`<span class="cal-wd" key=${"w"+o}>${t}</span>`)}
      ${Array.from({length:m},(t,o)=>s`<span key=${"b"+o}></span>`)}
      ${Array.from({length:b},(t,o)=>{let p=`${c}-${O(o+1)}`,f=e.checkins[p],v=f?.mood,D=p>r;return s`<button key=${p} class="cal-d ${v?"has":""} ${p===r?"today":""} ${p===i?"sel":""}" disabled=${D}
          style=${v?`--mc:${E[v-1]}`:""} aria-label=${`${w(p,{weekday:"long",day:"numeric",month:"long"})}${v?`, ${T[v-1].l}`:""}`}
          onClick=${()=>{y(),n(p)}}>${o+1}${f?.note?s`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${T.map((t,o)=>s`<span key=${t.v}><i style="background:${E[o]}"></i>${t.l}</span>`)}</div>
  </div>`}var je=N(()=>import("./c-IJQQL65R.js"),"openRecap");I();var Ye=()=>s`<div class="boot">RENUVIA</div>`,ct=P(()=>import("./c-6V2JUXRH.js"),"AuthScreen",Ye),rt=P(()=>import("./c-6V2JUXRH.js"),"DayZero",Ye),lt=P(()=>import("./c-5FRJ7TSN.js"),"Fitness",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),dt=N(()=>import("./c-XQ5XXSRQ.js"),"openLogger");try{Object.keys(localStorage).filter(e=>e.startsWith("novum.cardio.live.")).forEach(e=>localStorage.removeItem(e))}catch{}var C=[{id:"home",label:"Home",icon:$.home},{id:"checkin",label:"Check-in",icon:$.checkin},{id:"bot",label:"Nova",raised:!0},{id:"fitness",label:"Fitness",icon:$.dumbbell},{id:"profile",label:"Profile",icon:$.profile}];function pt({tab:e,go:i,dot:n,unread:r,bot:c}){let u=a=>s`<button data-tab=${a.id} class="tab ${e===a.id?"on":""}" aria-current=${e===a.id?"page":void 0} onClick=${()=>i(a.id)}
      aria-label=${a.id==="home"&&r?`Home, ${r} new in Activity`:void 0}>
      <span class="tab-ic">${a.icon()}${a.id==="checkin"&&n&&s`<i class="tab-dot"></i>`}${a.id==="home"&&r>0&&s`<i class="tab-count">${r>9?"9+":r}</i>`}</span><span class="tab-l">${a.label}</span></button>`,l=C.findIndex(a=>a.raised);return s`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${C.slice(0,l).map(u)}</div>
    <button data-tab="bot" class="tab tab-raised ${e==="bot"?"on":""}" aria-current=${e==="bot"?"page":void 0} onClick=${()=>i("bot")} aria-label=${c.name}>
      <span class="tab-orb"><${Ue} look=${c.look} size=${46} alive /></span><span class="tab-l">${c.name}</span></button>
    <div class="tab-side">${C.slice(l+1).map(u)}</div>
  </div></nav>`}var W=document.documentElement;function Je(){let e=window.scrollY;W.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),W.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),W.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",Je,{passive:!0});var U=new Set;function Ze(e,i,n){!i||U.size>=5||U.has(i)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(i)||/-extension:\/\//i.test(n||"")||(U.add(i),oe(e,i,n))}window.addEventListener("error",e=>Ze(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>Ze("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function ut({s:e}){let i=location.hash==="#progress",n=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[r,c]=g(C.some(d=>d.id===n)?n:"home");h(()=>{n==="activity"&&(history.replaceState(null,"","#home"),setTimeout(R,400)),n==="sos"&&(history.replaceState(null,"","#home"),setTimeout(L,400)),n==="plan"&&(history.replaceState(null,"","#home"),setTimeout(_,400)),n==="letters"&&(history.replaceState(null,"","#home"),setTimeout(B,400)),i&&(history.replaceState(null,"","#profile"),setTimeout(H,400)),n==="recap"&&(history.replaceState(null,"","#home"),setTimeout(je,400))},[]);let u=z({}),l=(d,{quiet:t}={})=>{if(d===r){t||window.scrollTo({top:0,behavior:"smooth"});return}if(u.current[r]=window.scrollY,t||y(),history.replaceState(null,"","#"+d),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){c(d);return}let o=C.map(v=>v.id);document.documentElement.dataset.tabDir=o.indexOf(d)>o.indexOf(r)?"fwd":"back";let p=document.startViewTransition(()=>(c(d),new Promise(v=>setTimeout(v,0)))),f=()=>{};p.ready.catch(f),p.finished.catch(f),p.updateCallbackDone.catch(f)};V(()=>{window.scrollTo(0,u.current[r]||0),Je()},[r]),h(()=>{let d=()=>{let t=location.hash.slice(1);if(t==="activity"){c("home"),history.replaceState(null,"","#home"),R();return}if(t==="sos"){c("home"),history.replaceState(null,"","#home"),L();return}if(t==="plan"){c("home"),history.replaceState(null,"","#home"),_();return}if(t==="letters"){c("home"),history.replaceState(null,"","#home"),B();return}if(t==="recap"){c("home"),history.replaceState(null,"","#home"),je();return}if(t==="progress"){c("profile"),history.replaceState(null,"","#profile"),H();return}if(t==="goals"){c("fitness"),history.replaceState(null,"","#fitness");return}C.some(o=>o.id===t)&&c(t)};return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]),h(()=>{let d=setTimeout(Se,700);return()=>clearTimeout(d)},[]),h(()=>{let d=()=>{let p=Ce();if(p){if(De(),p.toLowerCase()===(F()?.user?.username||"").toLowerCase()){ce("That’s your own code. Show it to a friend to scan");return}Pe(p)}};if(!e.tourDone)return;let t=setTimeout(d,900),o=()=>{I(),d()};return window.addEventListener("hashchange",o),()=>{clearTimeout(t),window.removeEventListener("hashchange",o)}},[e.tourDone]);let a={home:We,checkin:ze,bot:Ke,fitness:lt,profile:_e}[r],m=!e.checkins[k()]?.mood;h(()=>{let d=()=>{we(ke()),Te()},t=setTimeout(d,1200),o=setInterval(d,6e4);return()=>{clearTimeout(t),clearInterval(o)}},[]);let b=Ie(),S=(b.unread||0)+(m?1:0);return h(()=>{try{"setAppBadge"in navigator&&(S?navigator.setAppBadge(S):navigator.clearAppBadge()).catch(()=>{})}catch{}},[S]),s`<div class="app">
    <main class="screen ${r==="bot"?"screen-bot":""}" key=${r}><${a} s=${e} go=${l} /></main>
    ${e.fitness?.active&&s`<button class="fx-bar" onClick=${dt}><span class="fx-live-dot"></span><span>${e.fitness.active.name}</span><b>Resume</b></button>`}
    <${pt} tab=${r} go=${l} dot=${m} unread=${b.unread||0} bot=${e.bot} />
    <${He} />
    <${Re} s=${e} go=${l} />
  </div>`}function mt(){let[e,i]=g(!!window.__novumUpdate);return h(()=>{let n=()=>i(!0);return window.addEventListener("novum-update",n),()=>window.removeEventListener("novum-update",n)},[]),e?s`<div class="update-bar" role="status">
    <img src="icons/icon-192-v4.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Renuvia is waiting</small></span>
    <button class="ub-go" onClick=${()=>{y(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>i(!1)}>${$.plus()}</button>
  </div>`:null}function $t(){let[e,i]=g(F()),[n,r]=g(A()),[c,u]=g(!1);h(()=>q(i),[]),h(()=>j(m=>r(m)),[]),h(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=e?.user?.id;h(()=>{if(!l){ye(),be(),Fe(),Le(),Me(),Oe(),J({wipe:!1}),u(!0);return}if(Y(l),Be(),ge()){let m=Q();m&&(G({...m,setupDone:!1}),he(m.notify),X())}u(A().setupDone),Promise.resolve(ve(l)).finally(()=>u(!0)),fe(),xe(),Ee(),ee().then(m=>{let b=A().profile.dob;m&&!m.dob&&b&&te({dob:b}).catch(()=>{})}).catch(()=>{})},[l]);let a;return e?c?n.setupDone?a=s`<${ut} s=${n} />`:a=s`<${rt} user=${e.user} />`:a=s`<div class="boot">RENUVIA</div>`:a=s`<${ct} />`,s`${a}<${Ae} /><${Ne} /><${ne} /><${mt} />`}K(s`<${$t} />`,document.getElementById("app"));window.__novumBooted=!0;
