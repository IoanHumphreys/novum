/*r1*/
import{a as Ye,b as ft,d as he,e as be}from"./c-3F4IAIO5.js";import{r as mt,t as $e}from"./c-G7TYAF55.js";import{$ as ut,D as st,E as de,F as ue,G as at,H,J as nt,R as ot,S as it,T as rt,U as Te,V as lt,W as Re,X as ct,Y as dt,Z as Ee,_ as qe,c as O,da as pt,ea as $t,s as tt}from"./c-IJ7JMKLI.js";import{d as S,e as I}from"./c-J4PUPDJO.js";import{$ as U,Aa as b,B as We,Ba as Oe,C as K,Ca as x,Da as G,Ga as N,H as W,Ja as A,L as _e,La as Pe,Ma as P,Na as w,O as Ze,Oa as pe,R as B,S as re,Sa as ht,Ta as $,Ua as X,V as M,Wa as bt,aa as le,b as u,c as q,e as oe,f as a,i as ie,ja as _,ka as Z,la as ce,oa as Xe,xa as et,y as Q}from"./c-JOKUTVVZ.js";var yt=864e5;function gt({s:e}){let s=K(e.social?.status);return a`<button class="status-chip ${s?"set":""}" style=${s?`--c:${s.c}`:""} onClick=${Tt}>
    ${s?a`<span>${I(s.e)}</span>${s.l}`:a`<span>＋</span>Set today’s status`}
  </button>`}function Tt(){b(),N(e=>a`<${Rt} close=${e} />`)}function Rt({close:e}){let s=K(B().social?.status),n=async t=>{b(12);let i=B().social?.status||null;M(r=>{r.social={...r.social,status:t?{kind:t,at:Date.now()}:null}}),e();try{await $t(t),$(t?"Your buddies can see it for 24 hours":"Status cleared")}catch(r){M(o=>{o.social={...o.social,status:i}}),$(r.offline?"You’re offline. Try again when you’re back.":r.message)}};return a`
    <${A} title="Today’s status" right=${a`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">How are you doing today? Your buddies see this for 24 hours, so they know when to send a cheer.</p>
      <div class="status-grid">
        ${We.map(t=>a`<button key=${t.kind} class="status-opt ${s?.kind===t.kind?"on":""}" style=${`--c:${t.c}`} onClick=${()=>n(t.kind)}>
          <span class="so-e">${I(t.e)}</span><b>${t.l}</b></button>`)}
      </div>
      ${s&&a`<button class="btn btn-plain block mt12" onClick=${()=>n(null)}>Clear My Status</button>`}
    </div>`}function te({status:e,now:s}){let n=K(e,s);return n?a`<span class="status-tag" style=${`--c:${n.c}`}>${I(n.e)} ${n.l}</span>`:null}var ye=(e,s)=>K(e,s)?.kind==="tough";function Et(e,s,n=Date.now()){let t=e.quits.map(o=>U(o).getTime()).filter(o=>o<=n),i=(s?.card?.quits||[]).map(o=>o.startMs).filter(o=>o&&o<=n);if(!t.length||!i.length)return null;let r=Math.max(Math.max(...t),Math.max(...i),s.since||0);return Math.max(0,Math.floor((n-r)/yt))}function se({s:e,buddy:s,now:n,long:t}){let i=Et(e,s,n);return i==null?null:a`<span class="together" title="Days you’ve both stayed quit">${S("flame")} ${t?`You and ${s.firstName}: ${i} day${i===1?"":"s"} quit together`:`${i}d together`}</span>`}var qt=e=>`https://renuvia.app/#add=${encodeURIComponent(e)}`,ee=null;function Ot({text:e,size:s=220}){let[,n]=u(!!ee);if(q(()=>{ee||import("./c-2FGPMY5N.js").then(o=>{ee=o.default,n(!0)}).catch(()=>{})},[]),!ee)return a`<div class="qr" style=${`width:${s}px;height:${s}px`}></div>`;let t=ee(0,"M");t.addData(e),t.make();let i=t.getModuleCount(),r="";for(let o=0;o<i;o++)for(let d=0;d<i;d++)t.isDark(o,d)&&(r+=`M${d+4} ${o+4}h1v1h-1z`);return a`<svg class="qr" viewBox=${`0 0 ${i+8} ${i+8}`} width=${s} height=${s} role="img" aria-label="QR code to add you as a buddy" shape-rendering="crispEdges">
    <rect width="100%" height="100%" fill="#fff" /><path d=${r} fill="#0b0f19" />
  </svg>`}function vt(){b(),N(e=>a`<${Pt} close=${e} />`,{tall:!0})}function Pt({close:e}){let s=O()?.user||{},n=qt(s.username),t=`Quit with me on Renuvia. Tap to add me as a buddy: @${s.username}`,i=async()=>{b();try{if(navigator.share){await navigator.share({title:"Renuvia",text:t,url:n});return}}catch(o){if(o?.name==="AbortError")return}r()},r=async()=>{try{await navigator.clipboard.writeText(`${t}
${n}`),$("Link copied. Paste it to a friend")}catch{$(n)}};return a`
    <${A} title="Add me on Renuvia" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body share-me">
      <div class="qr-card">
        <${Ot} text=${n} />
        <b>@${s.username}</b>
        <span>${s.firstName} ${s.lastName||""}</span>
      </div>
      <p class="muted center">Ask a friend to scan this with their phone camera. It opens Renuvia and asks them to add you as a buddy.</p>
      <button class="btn btn-primary block" onClick=${i}>Share My Link</button>
      <button class="btn btn-plain block" onClick=${r}>Copy Link</button>
    </div>`}var je="novum.pendingAdd";function fs(){let e=location.hash.match(/^#add=([A-Za-z0-9_.]{3,20})$/);if(e){try{localStorage.setItem(je,JSON.stringify({u:e[1],at:Date.now()}))}catch{}history.replaceState(null,"",location.pathname+location.search)}}function ys(){try{let e=JSON.parse(localStorage.getItem(je)||"null");return e&&Date.now()-e.at<7*yt?e.u:null}catch{return null}}function gs(){try{localStorage.removeItem(je)}catch{}}var ge=864e5,V=[{id:"d1",n:"1",u:"DAY",e:"🌱",t:"First day",d:"24 hours free",c:"#30D158",days:1},{id:"d7",n:"7",u:"DAYS",e:"📅",t:"One week",d:"7 days free",c:"#30D158",days:7},{id:"d30",n:"30",u:"DAYS",e:"🗓️",t:"One month",d:"30 days free",c:"#30D158",days:30},{id:"d100",n:"100",u:"DAYS",e:"💯",t:"100 days",d:"100 days free",c:"#FF453A",days:100},{id:"d182",n:"6",u:"MONTHS",e:"🌗",t:"Six months",d:"Half a year free",c:"#BF5AF2",days:182},{id:"d365",n:"1",u:"YEAR",e:"🏆",t:"One year",d:"A full year free",c:"#FFD60A",days:365},{id:"m50",n:"£50",u:"SAVED",e:"💷",t:"£50 saved",d:"Money you didn’t spend",c:"#FFD60A",money:50},{id:"m100",n:"£100",u:"SAVED",e:"🪙",t:"£100 saved",d:"Money you didn’t spend",c:"#FFD60A",money:100},{id:"m500",n:"£500",u:"SAVED",e:"💰",t:"£500 saved",d:"Money you didn’t spend",c:"#FF9F0A",money:500},{id:"m1000",n:"£1K",u:"SAVED",e:"💎",t:"£1,000 saved",d:"Money you didn’t spend",c:"#5AC8FA",money:1e3},{id:"sos1",n:"1",u:"BEATEN",e:"🫁",t:"Rode it out",d:"Beat a craving with SOS",c:"#5AC8FA",sos:1},{id:"sos10",n:"10",u:"BEATEN",e:"🌊",t:"Wave rider",d:"Beat 10 cravings with SOS",c:"#3B9BFF",sos:10},{id:"ci7",n:"7",u:"STREAK",e:"✍️",t:"Week of check-ins",d:"Check in 7 days in a row",c:"#30D158",ci:7},{id:"ci30",n:"30",u:"STREAK",e:"📓",t:"Month of check-ins",d:"Check in 30 days in a row",c:"#BF5AF2",ci:30},{id:"goal1",n:"1",u:"GOAL",e:"🎯",t:"Goal getter",d:"Complete a goal",c:"#FF375F",goal:1},{id:"why3",n:"3",u:"REASONS",e:"💙",t:"Know your why",d:"Write 3 reasons for quitting",c:"#3B9BFF",reasons:3}],kt=e=>V.find(s=>s.id===e);function Yt(e,s){let n=Object.keys(e.checkins).filter(r=>e.checkins[r]?.mood).sort(),t=0,i=null;for(let r of n)if(t=i&&_e(W(i),W(r))===1?t+1:1,i=r,t>=s)return W(r).getTime();return null}function we(e,s=Date.now()){let n=[],t=Math.max(0,...e.quits.map(o=>Z(o,s))),i=e.quits.reduce((o,d)=>o+_(d,s),0),r=e.cravings.filter(o=>o.beaten).sort((o,d)=>o.t-d.t);for(let o of V){let d=!1,c=null;if(o.days){d=t>=o.days*ge;let h=e.quits.filter(k=>le(k,s)>=o.days*ge).map(k=>U(k).getTime()+o.days*ge);h.length&&(c=Math.min(...h))}else if(o.money)d=i>=o.money;else if(o.sos)d=r.length>=o.sos,d&&(c=r[o.sos-1].t);else if(o.ci)c=Yt(e,o.ci),d=c!=null;else if(o.goal){let h=e.goals.filter(k=>et(k,e));d=h.length>=o.goal,d&&h[0].doneDate&&(c=W(h[0].doneDate).getTime())}else o.reasons&&(d=e.reasons.length>=o.reasons);d&&n.push({id:o.id,at:c&&c<=s?c:null})}return n}function jt(e,s,n=Date.now()){if(e.days){let t=Math.max(0,...s.quits.map(i=>Z(i,n)))/ge;return`${Math.max(1,Math.ceil(e.days-t))} days to go`}if(e.money){let t=s.quits.reduce((i,r)=>i+_(r,n),0);return`${Ze(Math.max(0,e.money-t),0)} to go`}return e.sos?`${e.sos-s.cravings.filter(t=>t.beaten).length} more to go`:e.ci?`Current streak ${ce(s)} of ${e.ci}`:e.reasons?`${s.reasons.length} of ${e.reasons} written`:e.d}function Ss(e=Date.now()){let s=B(),n=we(s,e).map(o=>o.id),t=s.badgesSeen;if(!Array.isArray(t)){M(o=>{o.badgesSeen=n});return}let i=n.filter(o=>!t.includes(o));if(!i.length)return;M(o=>{o.badgesSeen=[...new Set([...o.badgesSeen||[],...i])]});let r=kt(i[i.length-1]);b(20),$(`New badge: ${r.t}`)}var St=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),wt={d:["#22D35E","#08702F"],m:["#FFC21A","#B05F00"],sos:["#22AAFF","#0F45C8"],ci:["#B04DFF","#5214A8"],goal:["#FF3D63","#A80B33"],why:["#4F7DFF","#2230B8"]},It=e=>wt[e.replace(/\d+$/,"")]||wt.d;function ve({b:e,size:s=52,locked:n}){let[t,i]=n?["#3A4050","#262B36"]:It(e.id),r=`bg-${e.id}${n?"-l":""}`,o=e.n.length<=2?34:e.n.length===3?28:23;return a`<svg class="medal ${n?"locked":""}" width=${s} height=${s} viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id=${r} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${t} /><stop offset="1" stop-color=${i} /></linearGradient></defs>
    <path d="M50 5 89 27.5v45L50 95 11 72.5v-45z" fill=${`url(#${r})`} stroke=${n?"rgba(255,255,255,.12)":"rgba(255,255,255,.28)"} stroke-width="2.5" stroke-linejoin="round" />
    <path d="M50 14 81 32v36L50 86 19 68V32z" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.5" stroke-linejoin="round" />
    ${!n&&a`<path d="M50 5 89 27.5V50H11V27.5z" fill="#fff" opacity=".07" />`}
    <text x="50" y=${54+o*.12} text-anchor="middle" class="medal-n" font-size=${o}>${e.n}</text>
    <text x="50" y="71" text-anchor="middle" class="medal-u" font-size=${e.u.length>=6?8.6:10.5}>${e.u}</text>
  </svg>`}function At({earned:e,mine:s,s:n,name:t}){let i=e.map(o=>({...o,b:kt(o.id)})).filter(o=>o.b);return!s&&!i.length?null:a`<button class="card badge-shelf tap" onClick=${()=>{b(),s?zt():N(o=>a`<${Gt} list=${i} name=${t} close=${o} />`,{tall:!0})}}>
    <div class="bs-top"><span class="bs-h">Badges</span><span class="bs-n">${i.length} of ${V.length} ›</span></div>
    ${i.length?a`<div class="bs-row">${i.slice(-4).reverse().map(o=>a`<span class="bs-item" key=${o.id}><${ve} b=${o.b} size=${46} /><small>${o.b.t}</small></span>`)}</div>`:a`<p class="bs-empty">Your first one is ${n&&n.quits.length?"only a day away":"waiting"}. Badges for days free, money saved, cravings beaten and check-ins.</p>`}
  </button>`}function zt(){N(e=>a`<${Lt} close=${e} />`,{tall:!0})}function Lt({close:e}){let s=B(),[n]=u(Date.now()),t=Object.fromEntries(we(s,n).map(o=>[o.id,o])),i=V.filter(o=>t[o.id]),r=V.filter(o=>!t[o.id]);return a`
    <${A} title="Badges" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">${i.length} of ${V.length} earned. Once you’ve earned one it stays, even after a slip.</p>
      ${i.length>0&&a`<h3 class="act-gh">Earned</h3><div class="badge-grid">
        ${i.map(o=>a`<div class="bg-item" key=${o.id}><${ve} b=${o} size=${60} /><b>${o.t}</b><small>${t[o.id].at?St(t[o.id].at):o.d}</small></div>`)}
      </div>`}
      ${r.length>0&&a`<h3 class="act-gh">Still to earn</h3><div class="badge-grid">
        ${r.map(o=>a`<div class="bg-item" key=${o.id}><${ve} b=${o} size=${60} locked /><b>${o.t}</b><small>${jt(o,s,n)}</small></div>`)}
      </div>`}
    </div>`}function Gt({list:e,name:s,close:n}){return a`
    <${A} title=${`${s}’s badges`} right=${a`<button class="link b" onClick=${n}>Done</button>`} />
    <div class="sheet-body"><div class="badge-grid mt12">
      ${e.map(t=>a`<div class="bg-item" key=${t.id}><${ve} b=${t.b} size=${60} /><b>${t.b.t}</b><small>${t.at?St(t.at):t.b.d}</small></div>`)}
    </div></div>`}var Ct=864e5;function ze(e,s=Date.now()){let n=Math.max(0,...e.quits.map(r=>Z(r,s))),t=Math.max(0,...e.quits.map(r=>le(r,s))),i=e.quits.reduce((r,o)=>r+_(o,s),0);return{days:Math.floor(t/Ct),flowers:e.cravings.filter(r=>r.beaten).length,trees:ie.filter(r=>r.days>=7&&n>=r.days*Ct).map(r=>r.days),pond:i>=100}}function Ut(e){let s=ie.find(i=>i.days>e),n=[...ie].reverse().find(i=>i.days<=e);if(!s)return{next:null,left:0,prog:1};let t=n?n.days:0;return{next:s,left:s.days-e,prog:Math.min(1,Math.max(.03,(e-t)/(s.days-t)))}}var Ie=(e,s)=>`${e} ${s}${e===1?"":"s"}`;function Bt({g:e}){let{next:s,left:n,prog:t}=Ut(e.days);return a`<div class="jr">
    <div class="jr-top"><b>${s?`Next: ${s.label}`:"Every milestone reached"}</b><span>${s?`in ${Ie(n,"day")}`:`${e.days} days`}</span></div>
    <div class="jr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(t*100)}><i style=${`width:${(t*100).toFixed(1)}%`}></i></div>
    <div class="jr-sub">${Ie(e.flowers,"craving")} beaten · ${Ie(e.trees.length,"milestone")} reached${e.pond?" · £100+ saved":""}</div>
  </div>`}function Ds({s:e}){let s=ze(e),n=e.social?.showGarden!==!1;return a`<button class="card ai-card jr-card tap" onClick=${Ht}>
    <div class="jr-head"><span class="row-ic ai-ic jr-ic">${x.medal()}</span><span class="jr-t"><b>Your journey</b>
      <small class="gc-vis"><span class="vis">${n?x.eye():x.lock()}${n?"On your profile":"Hidden"}</span></small></span><span class="row-chev">${x.chevron()}</span></div>
    <${Bt} g=${s} />
  </button>`}function Ht(){b(),N(e=>a`
    <${A} title="Your journey" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted sheet-intro">Your next milestone and how close you are, with the cravings you’ve beaten and the milestones you’ve reached. A slip doesn’t take anything away.</p>
      <${Vt} />
    </div>`,{tall:!0})}function Vt(){let[e,s]=u(B().social?.showGarden!==!1),n=t=>{s(t),M(i=>{i.social={...i.social,showGarden:t}}),$(t?"Your journey is on your profile":"Journey hidden from your profile")};return a`<div class="card list"><div class="row">
    <span class="row-ic ai-ic">${x.eye()}</span>
    <span class="row-main"><span class="row-title">Show on my profile</span><span class="row-sub">Anyone who opens your profile can see it, even if it’s private: your next milestone, cravings beaten and milestones reached.</span></span>
    <${P} on=${e} label="Show my journey on my profile" onChange=${n} />
  </div></div>`}function Nt({g:e,person:s}){let[n,t]=u(!1);if(!e)return null;let i=async()=>{if(!n){b(15),t(!0);try{await H(s.username,"keepgoing"),$(`You cheered ${s.firstName} on`)}catch(r){$(r.message),r.queued||t(!1)}}};return a`<section class="group">
    <h2 class="group-h">${s.firstName}’s journey</h2>
    <div class="card ai-card jr-card">
      <${Bt} g=${e} />
      ${s.relation?.buddy&&a`<button class="btn sm gc-water jr-cheer" disabled=${n} onClick=${i}>${x.heart()} ${n?"Cheered":"Cheer"}</button>`}
    </div>
  </section>`}function ke({who:e,small:s,onSent:n,class:t=""}){let[i,r]=u(null),o=oe();q(()=>()=>clearTimeout(o.current),[]);let d=async c=>{if(!i){b(12),r(c.kind);try{await H(e.username,c.kind),$(`Sent “${c.l}” to ${e.firstName}`),n?.(c)}catch(h){if($(h.message),!h.queued){r(null);return}n?.(c,!0)}clearTimeout(o.current),o.current=setTimeout(()=>r(null),2500)}};return a`<div class="cheer-bar ${s?"sm":""} ${t}" role="group" aria-label=${`Send ${e.firstName} a cheer`}>
    ${Q.map(c=>a`<button key=${c.kind} class="cheer-pill ${i===c.kind?"sent":""}" disabled=${!!i&&i!==c.kind}
      aria-label=${`Send ${c.l}`} onClick=${()=>d(c)}>
      <span class="cp-e" aria-hidden="true">${i===c.kind?S("ui:check"):I(c.e)}</span><span class="cp-l">${i===c.kind?"Sent":c.l}</span>
    </button>`)}
  </div>`}function Le({card:e,now:s}){if(!e)return a`<span class="schips muted">Not sharing streaks</span>`;let t=e.quits||[];return t.length?a`<span class="schips">${t.map(i=>{let r=i.startMs>s?null:Math.floor((s-i.startMs)/864e5);return a`<span class="schip" key=${i.label} style="--c:${i.color||"#3B9BFF"}" title=${i.label}><span class="schip-ic"><${$e} q=${i} /></span> ${r==null?"soon":`${r}d`}</span>`})}</span>`:a`<span class="schips muted">${e.checkinStreak?`${e.checkinStreak}-day check-in streak`:"Nothing tracked yet"}</span>`}var Jt=864e5,z={buddies:[],incoming:[],outgoing:[],sharing:!1,loaded:!1},Ce=0,Ge=new Set,Dt=()=>Ge.forEach(e=>e(z));async function L(){try{z={...await st(),loaded:!0,error:""},Ce=Date.now()}catch(e){z={...z,loaded:z.loaded,error:e.offline?"You’re offline.":"Couldn’t load buddies right now."}}return Dt(),z}function ae(){let[e,s]=u(z);return q(()=>{Ge.add(s),Date.now()-Ce>6e4&&L();let n=()=>{document.visibilityState==="visible"&&Date.now()-Ce>3e4&&L()};return document.addEventListener("visibilitychange",n),()=>{Ge.delete(s),document.removeEventListener("visibilitychange",n)}},[]),e}function Hs(){z={buddies:[],incoming:[],outgoing:[],sharing:!1,loaded:!1},Ce=0,Dt()}function Qt(e){return{quits:e.quits.map(s=>({label:s.label,emoji:s.emoji,color:s.color,startMs:U(s).getTime(),bestMs:s.best||0})),checkinStreak:ce(e),badges:we(e)}}var Se=null,Ae=null,Ue=null;function Vs(){Kt();let e=async()=>{let s=B();if(!O()||!navigator.onLine)return;let n=s.shareStreaks?JSON.stringify(Qt(s)):"off";if(n!==Ue)try{await nt(s.shareStreaks?JSON.parse(n):null),Ue=n}catch{}};Se=re(()=>{clearTimeout(Ae),Ae=setTimeout(e,2e3)}),Ae=setTimeout(e,3e3)}function Kt(){Se&&Se(),Se=null,clearTimeout(Ae),Ue=null}async function Wt(e,s){b(12);let n=Q.find(t=>t.kind===s)||Q[0];try{await H(e.username,n.kind),$(`Sent “${n.l}” to ${e.firstName}`)}catch(t){$(t.message)}}async function Be(e,s){b();try{await ue(e.username,s),$(s?`You and ${e.firstName} are buddies`:"Request declined")}catch(n){$(n.message)}L()}function Js(){let e=ae(),s=Oe(6e4);if(!e.loaded)return null;let n=!e.buddies.length&&!e.incoming.length;return a`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Buddies</h2>${!n&&a`<button class="link sm" onClick=${Ne}>See all</button>`}</div>
    ${e.incoming.map(t=>a`<div class="card buddy-req" key=${"in"+t.username}>
      <${F} a=${t.avatar} name=${t.firstName} size=${36} />
      <span class="row-main"><span class="row-title">${t.firstName} wants to be buddies</span><span class="row-sub">@${t.username}</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>Be(t,!0)}>Accept</button>
      <button class="icon-btn muted" aria-label="Decline" onClick=${()=>Be(t,!1)}>×</button>
    </div>`)}
    ${n?a`<button class="card buddy-empty tap" onClick=${Ne}>
        <span class="buddy-e">${S("users")}</span>
        <span class="row-main"><span class="row-title">Quit with a mate</span><span class="row-sub">Add friends and cheer each other on</span></span>
        <span class="row-chev">${x.chevron()}</span>
      </button>`:e.buddies.length>0&&a`<div class="card list">
        ${e.buddies.slice(0,4).map(t=>a`<div class="row buddy-row" key=${t.username}>
          <button class="buddy-who" onClick=${()=>De(t.username)}>
            <${F} a=${t.avatar} name=${t.firstName} size=${40} />
            <span class="row-main"><span class="row-title">${t.firstName} <${te} status=${t.status} now=${s} /></span>
              <span class="row-sub"><span class="schips-row"><${Le} card=${t.card} now=${s} /><${se} s=${B()} buddy=${t} now=${s} /></span></span></span>
          </button>
          <button class="cheer-btn ${ye(t.status,s)?"hot":""}" aria-label=${`Send ${t.firstName} a cheer`} onClick=${()=>Wt(t,ye(t.status,s)?"heart":"keepgoing")}>${S(ye(t.status,s)?"heart":"zap")}</button>
        </div>`)}
      </div>`}
  </section>`}function Ne(){N(e=>a`<${_t} close=${e} />`,{tall:!0})}function _t({close:e}){let s=ae(),n=Oe(6e4),t=B(),[i,r]=u(""),[o,d]=u(!1),[c,h]=u(""),[k,C]=u(t.shareStreaks),[g,D]=u(!!t.social?.shareMilestones),[T,p]=u(!!t.social?.shareMoney),m=l=>{p(l),M(v=>{v.social={...v.social,shareMoney:l}}),$(l?"Buddies will hear when you hit £50, £100, £250…":"Money milestones stay private")},Y=l=>{D(l),M(v=>{v.social={...v.social,shareMilestones:l}}),$(l?"Buddies will hear about your milestones":"Milestones stay private")},E=async()=>{let l=i.trim().replace(/^@/,"");if(!(!l||o)){d(!0),h("");try{let v=await de(l);b(15),r(""),$(v.status==="accepted"?"You’re buddies now":`Request sent to @${l}`),L()}catch(v){h(v.message)}d(!1)}},f=l=>{C(l),M(v=>{v.shareStreaks=l}),$(l?"Buddies can see your streaks":"Your streaks are hidden")},R=async(l,v)=>{b();try{await at(l.username),$(v?"Request cancelled":`Removed ${l.firstName}`)}catch(J){$(J.message)}L()};return a`
    <${A} title="Buddies" right=${a`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${w} footer="Buddies (and anyone who can see your profile) see each quit’s name, emoji and how long it’s been. Never your check-ins, notes or weight, and money only if you switch that on.">
        <div class="row">
          <span class="row-ic" style="background:#3B9BFF">${S("ui:eye")}</span>
          <span class="row-main"><span class="row-title">Share my streaks with buddies</span></span>
          <${P} on=${k} label="Share my streaks" onChange=${f} />
        </div>
        <div class="row">
          <span class="row-ic" style="background:#FFD60A">${S("sparkles")}</span>
          <span class="row-main"><span class="row-title">Tell buddies about my milestones</span><span class="row-sub">1 week, 1 month, 100 days… with a button to cheer</span></span>
          <${P} on=${g} label="Tell buddies about milestones" onChange=${Y} />
        </div>
        <div class="row">
          <span class="row-ic" style="background:#30D158">${S("piggy-bank")}</span>
          <span class="row-main"><span class="row-title">Tell buddies about money saved</span><span class="row-sub">Only the round numbers: £50, £100, £250, £500…</span></span>
          <${P} on=${T} label="Tell buddies about money saved" onChange=${m} />
        </div>
      <//>

      <${w} header="Add a buddy" footer=${c?a`<span class="err">${c}</span>`:`Ask your friend for their Renuvia username. Yours is @${O()?.user?.username||""}.`}>
        <div class="entry-add plain">
          <input placeholder="@username" autocapitalize="none" autocorrect="off" spellcheck="false" value=${i}
            onInput=${l=>{h(""),r(l.target.value)}} onKeyDown=${l=>l.key==="Enter"&&E()} />
          <button class="btn btn-primary sm" disabled=${!i.trim()||o} onClick=${E}>${o?"…":"Add"}</button>
        </div>
      <//>

      ${s.incoming.length>0&&a`<${w} header="Requests">
        ${s.incoming.map(l=>a`<div class="row" key=${l.username}>
          <${F} a=${l.avatar} name=${l.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${l.firstName}</span><span class="row-sub">@${l.username}</span></span>
          <button class="btn btn-tinted sm" onClick=${()=>Be(l,!0)}>Accept</button>
          <button class="icon-btn muted" aria-label="Decline" onClick=${()=>Be(l,!1)}>×</button>
        </div>`)}
      <//>`}

      ${s.buddies.length>0&&a`<${w} header="Your buddies" footer="Cheers arrive as a notification. You can send each buddy up to five a day.">
        ${s.buddies.map(l=>a`<div class="buddy-card" key=${l.username}>
          <div class="bc-top">
            <button class="buddy-who" onClick=${()=>De(l.username)}>
              <${F} a=${l.avatar} name=${l.firstName} size=${44} />
              <span class="bc-main">
                <span class="bc-name">${l.firstName} <span class="bc-user">@${l.username}</span></span>
                <${te} status=${l.status} now=${n} />
                <span class="schips-row"><${Le} card=${l.card} now=${n} /><${se} s=${t} buddy=${l} now=${n} /></span>
                ${l.card&&l.card.quits.some(v=>v.bestMs>0)&&a`<span class="bc-best">Best run ${l.card.quits.filter(v=>v.bestMs>0).map(v=>`${Math.floor(Math.max(v.bestMs,n-v.startMs)/Jt)} days`).join(" · ")}</span>`}
              </span>
            </button>
            <button class="icon-btn muted" aria-label=${`Remove ${l.firstName}`} onClick=${()=>R(l)}>${x.trash()}</button>
          </div>
          <${ke} who=${l} class="bc-cheers" />
        </div>`)}
      <//>`}

      ${s.outgoing.length>0&&a`<${w} header="Waiting for them">
        ${s.outgoing.map(l=>a`<div class="row" key=${l.username}>
          <${F} a=${l.avatar} name=${l.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${l.firstName}</span><span class="row-sub">@${l.username} · request sent</span></span>
          <button class="link sm" onClick=${()=>R(l,!0)}>Cancel</button>
        </div>`)}
      <//>`}

      ${!s.loaded&&!s.error&&a`<${X} rows=${2} avatar />`}
      ${!s.loaded&&s.error&&a`<div class="act-empty"><b>${s.error}</b><button class="btn btn-tinted sm mt12" onClick=${()=>L()}>Try Again</button></div>`}
      ${s.loaded&&!s.buddies.length&&!s.incoming.length&&!s.outgoing.length&&a`<${ht} icon=${x.users()} color="#FF9F0A" title="No buddies yet" text="Quitting is easier with someone in your corner. Add a friend by their username above." />`}
    </div>`}var Zt=bt(()=>import("./c-5NISA5KH.js"),"openCredits"),Mt=864e5,Xt=[{id:"adventurer",l:"Adventurer"},{id:"avataaars",l:"Cartoon"},{id:"big-smile",l:"Big smile"},{id:"lorelei",l:"Lorelei"},{id:"notionists",l:"Sketch"},{id:"micah",l:"Micah"},{id:"open-peeps",l:"Peeps"},{id:"toon-head",l:"Toon"},{id:"personas",l:"Personas"},{id:"miniavs",l:"Mini"},{id:"big-ears",l:"Big ears"},{id:"dylan",l:"Dylan"},{id:"croodles",l:"Doodle"},{id:"pixel-art",l:"Pixel"},{id:"fun-emoji",l:"Emoji"},{id:"thumbs",l:"Thumbs"},{id:"bottts",l:"Robot"}],es=["b6e3f4","c0aede","d1d4f9","ffd5dc","ffdfbf","c1f4c5","fde68a","a7f3d0","fbcfe8","fecaca","93c5fd","3b9bff","1e293b",""],He=()=>Math.random().toString(36).slice(2,10),ts={style:"owner",seed:"v1",bg:""},ss=e=>e&&(e.style==="owner"?"/icons/owner-v1.png":`https://api.dicebear.com/9.x/${e.style}/svg?seed=${encodeURIComponent(e.seed)}${e.bg?`&backgroundColor=${e.bg}`:""}&radius=50`);function F({a:e,name:s="?",size:n=36,className:t=""}){let[i,r]=u(!1),o=`width:${n}px;height:${n}px;font-size:${Math.round(n*.44)}px`;return e&&!i?a`<img class="av ${t}" style=${o} src=${ss(e)} alt="" loading="lazy" onError=${()=>r(!0)} />`:a`<span class="av av-txt ${t}" style=${o}>${(s||"?")[0].toUpperCase()}</span>`}function Je(e,s){N(n=>a`<${as} current=${e} onPick=${s} close=${n} />`,{tall:!0})}function as({current:e,onPick:s,close:n}){let t=!!O()?.user?.isAdmin,[i,r]=u(t&&e?.style==="owner"),[o,d]=u(e?.style&&e.style!=="owner"?e.style:"adventurer"),[c,h]=u(e?.bg??"b6e3f4"),[k,C]=u(()=>[e?.seed||He(),...Array.from({length:11},He)]),[g,D]=u(e?.seed||k[0]),T=i?ts:{style:o,seed:g,bg:c},p=()=>{b();let m=Array.from({length:12},He);C(m),D(m[0])};return a`
    <${A} title="Choose your avatar" left=${a`<button class="link" onClick=${n}>Cancel</button>`}
      right=${a`<button class="link b" onClick=${()=>{b(12),s(T),n()}}>Done</button>`} />
    <div class="sheet-body">
      <div class="avp-hero"><${F} a=${T} size=${120} /></div>
      ${t&&a`<div class="avp-own"><button class=${`chip big ${i?"on":""}`} onClick=${()=>{b(),r(!0)}}>Your Photo</button><button class=${`chip big ${i?"":"on"}`} onClick=${()=>{b(),r(!1)}}>Drawn Avatar</button></div>`}
      <div class="chip-row avp-styles">${Xt.map(m=>a`<button class="chip big ${o===m.id?"on":""}" onClick=${()=>{b(),d(m.id)}}>${m.l}</button>`)}</div>
      <div class="avp-grid">
        ${k.map(m=>a`<button key=${o+m} class="avp-opt ${g===m?"on":""}" aria-label="Avatar option" onClick=${()=>{b(6),r(!1),D(m)}}>
          <${F} a=${{style:o,seed:m,bg:c}} size=${64} /></button>`)}
      </div>
      <button class="btn btn-tinted block" onClick=${p}>${S("ui:refresh")} Shuffle</button>
      <${w} header="Background">
        <div class="swatches wrap">${es.map(m=>a`<button class="sw ${c===m?"on":""} ${m?"":"none"}" style=${m?`--c:#${m}`:""} aria-label=${m?`#${m}`:"No background"} onClick=${()=>{b(),h(m)}}></button>`)}</div>
      <//>
      <p class="muted center tiny">Avatars drawn by DiceBear from artists’ styles (<button class="link tiny" onClick=${Zt}>credits</button>). Only a random code for your picture is stored, never a photo.</p>
    </div>`}function ns(e){return{avatar:e.social.avatar||null,banner:e.social.banner||null,bio:e.social.bio||"",visibility:e.social.visibility==="public"?"public":"buddies",stories:e.quits.filter(s=>s.storyShared&&(s.story||"").trim()).map(s=>({label:s.label,emoji:s.emoji,text:s.story.trim()}))}}var Me=null,xe=null,Qe=null;function oa(){os();let e=async()=>{if(!O()||!navigator.onLine)return;let s=JSON.stringify(ns(B()));if(s===Qe)return;try{await ot(JSON.parse(s)),Qe=s}catch{}let n=B(),t=JSON.stringify(n.social?.showGarden===!1?null:ze(n));if(t!==Ke)try{await pt(JSON.parse(t)),Ke=t}catch{}};Me=re(()=>{clearTimeout(xe),xe=setTimeout(e,1500)}),xe=setTimeout(e,2500)}var Ke=null;function os(){Me&&Me(),Me=null,clearTimeout(xe),Qe=null,Ke=null}function xt({text:e,banner:s,className:n=""}){let[,t,i]=Ye[s?.palette]||Ye[ft.palette],r=String(e).split(/(#[\p{L}\p{N}_]+)/u);return a`<div class="bio-card ${n}" style=${`--b1:${t};--b2:${i}`}>
    <span class="bio-q" aria-hidden="true">“</span>
    <p class="bio-text">${r.map((o,d)=>d%2?a`<span class="bio-tag" key=${d}>${o}</span>`:o)}</p>
  </div>`}function ia({s:e}){let s=O()?.user||{},[n,t]=u(null),i=ae();q(()=>{Te().then(o=>t({followers:o.followers.length,following:o.following.length,requests:o.requests.length})).catch(()=>{})},[]);let r=o=>o??"·";return a`<div class="card ph">
    <button class="ph-banner" aria-label="Change banner" onClick=${()=>be(e.social.banner,o=>M(d=>{d.social.banner=o}))}>
      <${he} b=${e.social.banner} /><span class="ph-banner-edit">${x.pencil()}</span>
    </button>
    <div class="ph-top">
      <button class="ph-av" aria-label="Change avatar" onClick=${()=>Je(e.social.avatar,o=>M(d=>{d.social.avatar=o}))}>
        <${F} a=${e.social.avatar} name=${s.firstName} size=${76} />
        <span class="ph-av-edit">${x.plus()}</span>
      </button>
      <div class="ph-main">
        <div class="pc-name">${s.firstName} ${s.lastName}</div>
        <div class="ph-handle">@${s.username} <span class="ph-vis"><${G} pub=${e.social.visibility==="public"} /></span>${s.isAdmin&&a`<span class="owner-badge inline" title="Renuvia’s owner">${S("trophy")} Owner</span>`}</div>
      </div>
    </div>
    <${gt} s=${e} />
    ${e.social.bio&&a`<${xt} text=${e.social.bio} banner=${e.social.banner} className="ph-bio" />`}
    <div class="ph-nums">
      <button onClick=${()=>Ve("followers")}><b>${r(n?.followers)}</b><span>Followers</span></button>
      <button onClick=${()=>Ve("following")}><b>${r(n?.following)}</b><span>Following</span></button>
      <button onClick=${Ne}><b>${i.loaded?i.buddies.length:"·"}</b><span>Buddies</span></button>
    </div>
    ${n?.requests>0&&a`<button class="ph-req" onClick=${()=>Ve("followers")}>${S("ui:person")} ${n.requests} follow request${n.requests===1?"":"s"} waiting</button>`}
    <div class="ph-actions">
      <button class="btn btn-plain sm" onClick=${is}>Edit Profile</button>
      <button class="btn btn-plain sm" onClick=${vt}>Share</button>
    </div>
  </div>`}function is(){N(e=>a`<${rs} close=${e} />`,{tall:!0})}function rs({close:e}){let s=B(),n=O()?.user||{},[t,i]=u(s.social.avatar),[r,o]=u(s.social.banner||null),[d,c]=u(s.social.bio||""),h=n.adult!==!1,[k,C]=u(h&&s.social.visibility||"buddies"),[g,D]=u(s.shareStreaks),[T,p]=u(()=>Object.fromEntries(s.quits.map(y=>[y.id,{text:y.story||"",shared:!!y.storyShared}]))),m=(y,j)=>p({...T,[y]:{...T[y],...j}}),Y=n.dob||s.profile.dob||"",[E,f]=u(Y),[R,l]=u(!1),v=/^\d{4}-\d{2}-\d{2}$/.test(E),J=v?Xe({dob:E}):null,ne=E!==Y&&(v?J<16?"Renuvia is for people aged 16 and over.":"":"Pick a day, month and year."),Ft=async()=>{if(!(R||ne)){if(E!==Y){l(!0);try{await tt({dob:E})}catch(y){l(!1),$(y.message);return}l(!1)}b(15),M(y=>{y.profile.dob=E||y.profile.dob,y.social={...y.social,avatar:t,banner:r,bio:d.trim().slice(0,150),visibility:J!=null&&J<18?"buddies":k},y.shareStreaks=g,y.quits.forEach(j=>{let Fe=T[j.id];Fe&&(j.story=Fe.text.slice(0,1e3),j.storyShared=Fe.shared)})}),$("Profile saved"),e()}};return a`
    <${A} title="Edit profile" left=${a`<button class="link" onClick=${e}>Cancel</button>`} right=${a`<button class="link b" disabled=${R||!!ne} onClick=${Ft}>${R?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <div class="ep-top">
        <button class="ep-banner" aria-label="Change banner" onClick=${()=>be(r,o)}><${he} b=${r} /><span class="ph-banner-edit">${S("palette")}</span></button>
        <button class="ep-av" aria-label="Change avatar" onClick=${()=>Je(t,i)}><${F} a=${t} name=${n.firstName} size=${92} /></button>
        <div class="ep-links"><button class="link sm" onClick=${()=>Je(t,i)}>Change avatar</button><button class="link sm" onClick=${()=>be(r,o)}>Change banner</button></div>
      </div>
      <${w} header="Bio" footer=${`${d.length}/150`}>
        <div class="note-wrap"><textarea class="note" rows="3" maxlength="150" placeholder="e.g. Quitting vapes for good. Gym 3× a week. Here for the long run." value=${d} onInput=${y=>c(y.target.value)}></textarea></div>
      <//>
      <${w} header="Birthday" footer=${ne?a`<span class="err">${ne}</span>`:"Only you see this. It sets your age, and under-18 profiles always stay private."}>
        <div class="pad ep-dob"><${mt} value=${E} onChange=${f} /></div>
      <//>
      <${w} header="Who can see my profile" footer=${k==="public"?"Anyone on Renuvia can find you in Discover and follow you straight away.":"Only your buddies and people you’ve approved to follow you. Others just see your name and avatar."}>
        ${h?a`<div class="pad"><${Pe} options=${[{value:"buddies",label:a`<${G} pub=${!1} />`},{value:"public",label:a`<${G} pub />`}]} value=${k} onChange=${C} /></div>`:a`<div class="row"><span class="row-main"><span class="row-title"><${G} pub=${!1} /></span><span class="row-sub">Under-18 profiles always stay private. Only your buddies can see them.</span></span></div>`}
        <div class="row">
          <span class="row-main"><span class="row-title">Show my streaks</span><span class="row-sub">How long you’ve been free of each thing</span></span>
          <${P} on=${g} label="Show my streaks" onChange=${D} />
        </div>
      <//>
      ${s.quits.length>0&&a`<${w} header="My story" footer="Your story is private until you switch on “Show on profile”. Share only what you’re comfortable with.">
        ${s.quits.map(y=>a`<div class="story-ed" key=${y.id}>
          <div class="story-h"><span class="row-ic tint-ic" style="--c:${y.color}"><${$e} q=${y} /></span><b>${y.label}</b>
            <span class="story-sw"><span>Show on profile</span><${P} on=${T[y.id]?.shared} label=${`Show ${y.label} story on profile`} onChange=${j=>m(y.id,{shared:j})} /></span></div>
          <textarea class="note" rows="3" maxlength="1000" placeholder=${`How did ${y.label.toLowerCase()} start for you, and why are you stopping?`}
            value=${T[y.id]?.text||""} onInput=${j=>m(y.id,{text:j.target.value})}></textarea>
        </div>`)}
      <//>`}
    </div>`}function Ve(e="discover"){N(s=>a`<${ls} tab0=${e} close=${s} />`,{tall:!0})}function ls({tab0:e,close:s}){let[n,t]=u(e),[i,r]=u(""),[o,d]=u(null),[c,h]=u(null),k=oe(),C=()=>Te().then(h).catch(()=>{});q(()=>{C()},[]),q(()=>{if(n==="discover")return clearTimeout(k.current),k.current=setTimeout(()=>{it(i.trim()).then(p=>d(p.people)).catch(()=>d([]))},i?300:0),()=>clearTimeout(k.current)},[i,n]);let g=async(p,m)=>{b();try{await ct(p.username,m),$(m?`${p.firstName} can now see your profile`:"Request declined")}catch(Y){$(Y.message)}C()},D=n==="discover"?o:n==="following"?c?.following:c?.followers;return O()?.user?.adult===!1?a`
    <${A} title="People" right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body"><div class="card pad pp-private"><b>Discover and following are for over-18s.</b><br />To keep you safe, strangers can’t find or follow you. Add friends as buddies with their @username instead.</div></div>`:a`
    <${A} title="People" right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="pad-x"><${Pe} options=${[{value:"discover",label:"Discover"},{value:"following",label:`Following${c?` ${c.following.length}`:""}`},{value:"followers",label:`Followers${c?` ${c.followers.length}`:""}`}]} value=${n} onChange=${t} /></div>
      ${n==="discover"&&a`<div class="card search"><span class="search-ic">${S("ui:search")}</span><input placeholder="Search by name or @username" autocapitalize="none" autocorrect="off" spellcheck="false" value=${i} onInput=${p=>r(p.target.value)} /></div>`}
      ${n==="followers"&&c?.requests.length>0&&a`<${w} header="Follow requests">
        ${c.requests.map(p=>a`<div class="row" key=${p.username}>
          <${F} a=${p.avatar} name=${p.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${p.firstName}</span><span class="row-sub">@${p.username}</span></span>
          <button class="btn btn-tinted sm" onClick=${()=>g(p,!0)}>Accept</button>
          <button class="icon-btn muted" aria-label="Decline" onClick=${()=>g(p,!1)}>×</button>
        </div>`)}
      <//>`}
      <${w} header=${n==="discover"?i.trim().length>=2?"Results":"Public profiles":""}
        footer=${n==="discover"&&!i?"Only people who’ve made their profile public show here. Search to find a friend.":""}>
        ${D==null?a`<${X} rows=${3} avatar />`:D.length===0?a`<div class="row"><span class="row-main"><span class="row-sub">${n==="discover"?i?"No one found.":"No public profiles yet.":n==="following"?"You’re not following anyone yet.":"No followers yet."}</span></span></div>`:D.map(p=>a`<button class="row tap" key=${p.username} onClick=${()=>De(p.username,C)}>
              <${F} a=${p.avatar} name=${p.firstName} size=${40} />
              <span class="row-main"><span class="row-title">${p.firstName}${p.buddy?" · buddy":""}</span><span class="row-sub">@${p.username} · <${G} pub=${p.public} /></span></span>
              <span class="row-chev">${x.chevron()}</span>
            </button>`)}
      <//>
      ${c?.blocked.length>0&&n!=="discover"&&a`<${w} header="Blocked">
        ${c.blocked.map(p=>a`<div class="row" key=${p.username}>
          <${F} a=${p.avatar} name=${p.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${p.firstName}</span><span class="row-sub">@${p.username}</span></span>
          <button class="link sm" onClick=${async()=>{await qe(p.username).catch(()=>{}),$(`Unblocked ${p.firstName}`),C()}}>Unblock</button>
        </div>`)}
      <//>`}
    </div>`}function De(e,s){N(n=>a`<${cs} username=${e} close=${n} onChange=${s} />`,{tall:!0})}function cs({username:e,close:s,onChange:n}){let[t,i]=u(null),[r,o]=u(""),[d,c]=u(!1),h=ae(),k=()=>rt(e).then(i).catch(f=>o(f.message));q(()=>{k()},[]);let C=async(f,R)=>{if(!d){c(!0),b(10);try{await f(),R&&$(R)}catch(l){$(l.message)}c(!1),k(),L(),n?.()}};if(r)return a`<${A} right=${a`<button class="link b" onClick=${s}>Done</button>`} /><div class="sheet-body"><p class="muted center sheet-intro">${r}</p></div>`;if(!t)return a`<${A} right=${a`<button class="link b" onClick=${s}>Done</button>`} /><div class="sheet-body"><div class="sk sk-banner"></div><div class="pp-top"><i class="sk sk-av big"></i><i class="sk sk-l" style="width:40%"></i><i class="sk sk-s" style="width:30%"></i></div><${X} rows=${2} /></div>`;let g=t.relation,D=Date.now(),T=B(),p=g.buddy?h.buddies.find(f=>f.username===t.username):null,m=g.following==="accepted"?a`<button class="btn btn-plain sm" disabled=${d} onClick=${()=>C(()=>Re(t.username),`Unfollowed ${t.firstName}`)}>Following ✓</button>`:g.following==="pending"?a`<button class="btn btn-plain sm" disabled=${d} onClick=${()=>C(()=>Re(t.username),"Request cancelled")}>Requested</button>`:a`<button class="btn btn-primary sm" disabled=${d} onClick=${()=>C(()=>lt(t.username),t.public?`Following ${t.firstName}`:"Follow request sent")}>Follow</button>`,Y=g.buddy?a`<span class="pill ok">${S("users")} Buddies</span>`:g.buddyRequest==="sent"?a`<span class="pill">Buddy request sent</span>`:g.buddyRequest==="received"?a`<button class="btn btn-tinted sm" disabled=${d} onClick=${()=>C(()=>ue(t.username,!0),`You and ${t.firstName} are buddies`)}>Accept Buddy</button>`:a`<button class="btn btn-tinted sm" disabled=${d} onClick=${()=>C(()=>de(t.username),"Buddy request sent")}>Add Buddy</button>`;return a`
    <${A} left=${a`<button class="link" onClick=${()=>N(f=>a`
    <${A} title=${`@${t.username}`} right=${a`<button class="link b" onClick=${f}>Close</button>`} />
    <div class="sheet-body">
      <${w}>
        ${g.followsMe==="accepted"&&a`<${pe} icon=${S("ui:person")} iconBg="#8E8E93" title="Remove as follower" onClick=${()=>{f(),C(()=>dt(t.username),"Follower removed")}} />`}
        <${pe} icon=${S("ui:alert")} iconBg="#FF9F0A" title="Report" chevron onClick=${()=>{f(),setTimeout(()=>us(t),300)}} />
        <${pe} icon=${S("ui:alert")} iconBg="#FF453A" title=${g.blockedByMe?"Unblock":"Block"} danger onClick=${()=>{f(),C(()=>g.blockedByMe?qe(t.username):Ee(t.username),g.blockedByMe?"Unblocked":`Blocked ${t.firstName}. They can’t find or follow you.`)}} />
      <//>
    </div>`)}>•••</button>`} right=${a`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body person">
      <${he} b=${t.banner} className="pp-banner" />
      <div class="pp-top">
        <div class="pp-av-wrap">
          <${F} a=${t.avatar} name=${t.firstName} size=${96} className="pp-av" />
          ${t.owner&&a`<span class="owner-badge" title="Renuvia’s owner">${S("trophy")} Owner</span>`}
        </div>
        <h2 class="auth-title center">${t.firstName}</h2>
        <div class="row-sub center">@${t.username} · <${G} pub=${t.public} />${g.followsMe==="accepted"?" · Follows you":""}</div>
        <div class="ph-counts center"><span><b>${t.counts.followers}</b> followers</span><span><b>${t.counts.following}</b> following</span></div>
        ${(t.status||p)&&a`<div class="pp-tags"><${te} status=${t.status} now=${D} />${p&&a`<${se} s=${T} buddy=${p} now=${D} long />`}</div>`}
        ${!g.blockedByMe&&a`<div class="pp-actions">${t.canFollow!==!1&&m}${Y}</div>`}
      </div>
      ${!g.blockedByMe&&!t.private&&t.bio&&a`<${xt} text=${t.bio} banner=${t.banner} className="pp-bio" />`}
      ${!g.blockedByMe&&t.garden&&a`<${Nt} g=${t.garden} person=${t} />`}
      ${g.blockedByMe?a`<p class="muted center">You’ve blocked ${t.firstName}. Tap ••• to unblock.</p>`:t.private?a`<div class="card pad pp-private"><b>${t.firstName}’s profile is private.</b><br />Follow to send a request, or become buddies to see their streaks and story.</div>`:a`
        ${t.streaks?.quits?.length>0&&a`<${w} header="Streaks">
          ${t.streaks.quits.map(f=>{let R=f.startMs>D?null:Math.floor((D-f.startMs)/Mt);return a`<div class="row" key=${f.label}>
              <span class="row-ic tint-ic" style="--c:${f.color}">${I(f.emoji)}</span>
              <span class="row-main"><span class="row-title">${R==null?"Quit day coming up":`${R} day${R===1?"":"s"} ${f.label} free`}</span>
                ${f.bestMs>0&&a`<span class="row-sub">Best run ${Math.floor(Math.max(f.bestMs,D-f.startMs)/Mt)} days</span>`}</span>
            </div>`})}
        <//>`}
        ${t.streaks?.badges?.length>0&&a`<section class="group"><${At} earned=${t.streaks.badges} name=${t.firstName} /></section>`}
        ${t.stories?.length>0&&a`<${w} header="Their story">
          ${t.stories.map(f=>a`<div class="story" key=${f.label}><b>${f.label}</b><p>${f.text}</p></div>`)}
        <//>`}
        ${g.buddy&&a`<${w} header="Send a cheer" footer=${t.status?.kind==="tough"?`${t.firstName}’s having a tough day. A cheer now really helps.`:""}>
          <div class="pad-y"><${ke} who=${t} class="pp-cheers" /></div>
        <//>`}
        ${!t.bio&&!t.streaks&&!t.stories?.length&&a`<p class="muted center">${t.firstName} hasn’t shared anything yet.</p>`}`}
    </div>`}var ds=["Inappropriate profile","Harassment or bullying","Spam or fake account","Encouraging use","Something else"];function us(e){N(s=>a`<${ps} p=${e} close=${s} />`)}function ps({p:e,close:s}){let[n,t]=u(""),[i,r]=u(""),[o,d]=u(!0),c=async()=>{b(12);try{await ut(e.username,n,i.trim()),o&&await Ee(e.username),$("Thanks. The person who runs Renuvia will look at it."),s()}catch(h){$(h.message)}};return a`
    <${A} title=${`Report @${e.username}`} left=${a`<button class="link" onClick=${s}>Cancel</button>`} right=${a`<button class="link b" disabled=${!n} onClick=${c}>Send</button>`} />
    <div class="sheet-body">
      <${w} header="What’s wrong?">
        ${ds.map(h=>a`<button class="row tap" key=${h} onClick=${()=>{b(6),t(h)}}>
          <span class="row-main"><span class="row-title">${h}</span></span>${n===h&&a`<span class="row-detail accent">✓</span>`}</button>`)}
      <//>
      <${w} header="Anything to add? (optional)">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="500" value=${i} onInput=${h=>r(h.target.value)}></textarea></div>
      <//>
      <${w}><div class="row"><span class="row-main"><span class="row-title">Also block them</span></span><${P} on=${o} label="Also block" onChange=${d} /></div><//>
    </div>`}export{ke as a,fs as b,ys as c,gs as d,we as e,Ss as f,At as g,Ds as h,F as i,Je as j,oa as k,os as l,ia as m,Ve as n,De as o,L as p,ae as q,Hs as r,Vs as s,Kt as t,Js as u,Ne as v};
