/*r1*/
import{a as Le,b as At,d as ge,e as ve}from"./c-FV74RV37.js";import{m as St,r as Ct,t as ye}from"./c-SL36EOFN.js";import{$ as Ie,E as ct,F as be,G as me,H as dt,I as H,K as ut,S as pt,T as $t,U as ht,V as Oe,W as bt,X as Pe,Y as mt,Z as ft,_ as Ye,aa as yt,c as q,ea as gt,f as j,fa as vt,t as lt}from"./c-T3QVEWKF.js";import{d as f,e as V}from"./c-NHFSODCF.js";import{$ as U,B as at,C as _,Ca as h,Da as je,Ea as D,Fa as G,G as qe,H as Z,Ia as A,L as nt,La as k,Na as ze,O as ot,Oa as P,Pa as S,Qa as fe,R as N,S as pe,Ua as wt,V as x,Va as $,Wa as te,Ya as kt,aa as $e,b as u,c as R,e as de,f as n,i as ue,ja as X,ka as ee,la as he,oa as it,y as W,za as rt}from"./c-ZR2N34PP.js";var Bt=864e5;function Nt({s:e}){let t=_(e.social?.status);return n`<button class="status-chip ${t?"set":""}" style=${t?`--c:${t.c}`:""} onClick=${Lt}>
    ${t?n`<span>${V(t.e)}</span>${t.l}`:n`<span>${D.plus()}</span>Set today’s status`}
  </button>`}function Lt(){h(),A(e=>n`<${Gt} close=${e} />`)}function Gt({close:e}){let t=_(N().social?.status),a=async s=>{h(12);let i=N().social?.status||null;x(r=>{r.social={...r.social,status:s?{kind:s,at:Date.now()}:null}}),e();try{await vt(s),$(s?"Your buddies can see it for 24 hours":"Status cleared")}catch(r){x(o=>{o.social={...o.social,status:i}}),$(r.offline?"You’re offline. Try again when you’re back.":r.message)}};return n`
    <${k} title="Today’s status" right=${n`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">How are you doing today? Your buddies see this for 24 hours, so they know when to send a cheer.</p>
      <div class="status-grid">
        ${at.map(s=>n`<button key=${s.kind} class="status-opt ${t?.kind===s.kind?"on":""}" style=${`--c:${s.c}`} onClick=${()=>a(s.kind)}>
          <span class="so-e">${V(s.e)}</span><b>${s.l}</b></button>`)}
      </div>
      ${t&&n`<button class="btn btn-plain block mt12" onClick=${()=>a(null)}>Clear My Status</button>`}
    </div>`}function oe({status:e,now:t}){let a=_(e,t);return a?n`<span class="status-tag" style=${`--c:${a.c}`}>${V(a.e)} ${a.l}</span>`:null}var we=(e,t)=>_(e,t)?.kind==="tough";function Ut(e,t,a=Date.now()){let s=e.quits.map(o=>U(o).getTime()).filter(o=>o<=a),i=(t?.card?.quits||[]).map(o=>o.startMs).filter(o=>o&&o<=a);if(!s.length||!i.length)return null;let r=Math.max(Math.max(...s),Math.max(...i),t.since||0);return Math.max(0,Math.floor((a-r)/Bt))}function ie({s:e,buddy:t,now:a,long:s}){let i=Ut(e,t,a);return i==null?null:n`<span class="together" title="Days you’ve both stayed quit">${f("flame")} ${s?`You and ${t.firstName}: ${i} day${i===1?"":"s"} quit together`:`${i}d together`}</span>`}var Ht=e=>`https://renuvia.app/#add=${encodeURIComponent(e)}`,se=null;function Vt({text:e,size:t=220}){let[,a]=u(!!se);if(R(()=>{se||import("./c-2FGPMY5N.js").then(o=>{se=o.default,a(!0)}).catch(()=>{})},[]),!se)return n`<div class="qr" style=${`width:${t}px;height:${t}px`}></div>`;let s=se(0,"M");s.addData(e),s.make();let i=s.getModuleCount(),r="";for(let o=0;o<i;o++)for(let d=0;d<i;d++)s.isDark(o,d)&&(r+=`M${d+4} ${o+4}h1v1h-1z`);return n`<svg class="qr" viewBox=${`0 0 ${i+8} ${i+8}`} width=${t} height=${t} role="img" aria-label="QR code to add you as a buddy" shape-rendering="crispEdges">
    <rect width="100%" height="100%" fill="#fff" /><path d=${r} fill="#0b0f19" />
  </svg>`}function Dt(){h(),A(e=>n`<${Jt} close=${e} />`,{tall:!0})}function Jt({close:e}){let t=q()?.user||{},a=Ht(t.username),s=`Quit with me on Renuvia. Tap to add me as a buddy: @${t.username}`,i=async()=>{h();try{if(navigator.share){await navigator.share({title:"Renuvia",text:s,url:a});return}}catch(o){if(o?.name==="AbortError")return}r()},r=async()=>{try{await navigator.clipboard.writeText(`${s}
${a}`),$("Link copied. Paste it to a friend")}catch{$(a)}};return n`
    <${k} title="Add me on Renuvia" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body share-me">
      <div class="qr-card">
        <${Vt} text=${a} />
        <b>@${t.username}</b>
        <span>${t.firstName} ${t.lastName||""}</span>
      </div>
      <p class="muted center">Ask a friend to scan this with their phone camera. It opens Renuvia and asks them to add you as a buddy.</p>
      <button class="btn btn-primary block" onClick=${i}>Share My Link</button>
      <button class="btn btn-plain block" onClick=${r}>Copy Link</button>
    </div>`}var Ge="renuvia.pendingAdd";function xs(){let e=location.hash.match(/^#add=([A-Za-z0-9_.]{3,20})$/);if(e){try{localStorage.setItem(Ge,JSON.stringify({u:e[1],at:Date.now()}))}catch{}history.replaceState(null,"",location.pathname+location.search)}}function Ts(){try{let e=JSON.parse(localStorage.getItem(Ge)||"null");return e&&Date.now()-e.at<7*Bt?e.u:null}catch{return null}}function Fs(){try{localStorage.removeItem(Ge)}catch{}}var ke=864e5,J=[{id:"d1",n:"1",u:"DAY",e:"🌱",t:"First day",d:"24 hours free",c:"#30D158",days:1},{id:"d7",n:"7",u:"DAYS",e:"📅",t:"One week",d:"7 days free",c:"#30D158",days:7},{id:"d30",n:"30",u:"DAYS",e:"🗓️",t:"One month",d:"30 days free",c:"#30D158",days:30},{id:"d100",n:"100",u:"DAYS",e:"💯",t:"100 days",d:"100 days free",c:"#FF453A",days:100},{id:"d182",n:"6",u:"MONTHS",e:"🌗",t:"Six months",d:"Half a year free",c:"#BF5AF2",days:182},{id:"d365",n:"1",u:"YEAR",e:"🏆",t:"One year",d:"A full year free",c:"#FFD60A",days:365},{id:"m50",n:"£50",u:"SAVED",e:"💷",t:"£50 saved",d:"Money you didn’t spend",c:"#FFD60A",money:50},{id:"m100",n:"£100",u:"SAVED",e:"🪙",t:"£100 saved",d:"Money you didn’t spend",c:"#FFD60A",money:100},{id:"m500",n:"£500",u:"SAVED",e:"💰",t:"£500 saved",d:"Money you didn’t spend",c:"#FF9F0A",money:500},{id:"m1000",n:"£1K",u:"SAVED",e:"💎",t:"£1,000 saved",d:"Money you didn’t spend",c:"#5AC8FA",money:1e3},{id:"sos1",n:"1",u:"BEATEN",e:"🫁",t:"Rode it out",d:"Beat a craving with SOS",c:"#5AC8FA",sos:1},{id:"sos10",n:"10",u:"BEATEN",e:"🌊",t:"Wave rider",d:"Beat 10 cravings with SOS",c:"#3B9BFF",sos:10},{id:"ci7",n:"7",u:"STREAK",e:"✍️",t:"Week of check-ins",d:"Check in 7 days in a row",c:"#30D158",ci:7},{id:"ci30",n:"30",u:"STREAK",e:"📓",t:"Month of check-ins",d:"Check in 30 days in a row",c:"#BF5AF2",ci:30},{id:"goal1",n:"1",u:"GOAL",e:"🎯",t:"Goal getter",d:"Complete a goal",c:"#FF375F",goal:1},{id:"why3",n:"3",u:"REASONS",e:"💙",t:"Know your why",d:"Write 3 reasons for quitting",c:"#3B9BFF",reasons:3}],xt=e=>J.find(t=>t.id===e);function Qt(e,t){let a=Object.keys(e.checkins).filter(r=>e.checkins[r]?.mood).sort(),s=0,i=null;for(let r of a)if(s=i&&nt(Z(i),Z(r))===1?s+1:1,i=r,s>=t)return Z(r).getTime();return null}function Ce(e,t=Date.now()){let a=[],s=Math.max(0,...e.quits.map(o=>ee(o,t))),i=e.quits.reduce((o,d)=>o+X(d,t),0),r=e.cravings.filter(o=>o.beaten).sort((o,d)=>o.t-d.t);for(let o of J){let d=!1,c=null;if(o.days){d=s>=o.days*ke;let b=e.quits.filter(C=>$e(C,t)>=o.days*ke).map(C=>U(C).getTime()+o.days*ke);b.length&&(c=Math.min(...b))}else if(o.money)d=i>=o.money;else if(o.sos)d=r.length>=o.sos,d&&(c=r[o.sos-1].t);else if(o.ci)c=Qt(e,o.ci),d=c!=null;else if(o.goal){let b=e.goals.filter(C=>rt(C,e));d=b.length>=o.goal,d&&b[0].doneDate&&(c=Z(b[0].doneDate).getTime())}else o.reasons&&(d=e.reasons.length>=o.reasons);d&&a.push({id:o.id,at:c&&c<=t?c:null})}return a}function Kt(e,t,a=Date.now()){if(e.days){let s=Math.max(0,...t.quits.map(i=>ee(i,a)))/ke;return`${Math.max(1,Math.ceil(e.days-s))} days to go`}if(e.money){let s=t.quits.reduce((i,r)=>i+X(r,a),0);return`${ot(Math.max(0,e.money-s),0)} to go`}return e.sos?`${e.sos-t.cravings.filter(s=>s.beaten).length} more to go`:e.ci?`Current streak ${he(t)} of ${e.ci}`:e.reasons?`${t.reasons.length} of ${e.reasons} written`:e.d}function Os(e=Date.now()){let t=N(),a=Ce(t,e).map(o=>o.id),s=t.badgesSeen;if(!Array.isArray(s)){x(o=>{o.badgesSeen=a});return}let i=a.filter(o=>!s.includes(o));if(!i.length)return;x(o=>{o.badgesSeen=[...new Set([...o.badgesSeen||[],...i])]});let r=xt(i[i.length-1]);h(20),$(`New badge: ${r.t}`)}var Tt=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),Mt={d:["#22D35E","#08702F"],m:["#FFC21A","#B05F00"],sos:["#22AAFF","#0F45C8"],ci:["#B04DFF","#5214A8"],goal:["#FF3D63","#A80B33"],why:["#4F7DFF","#2230B8"]},Wt=e=>Mt[e.replace(/\d+$/,"")]||Mt.d;function Se({b:e,size:t=52,locked:a}){let[s,i]=a?["#3A4050","#262B36"]:Wt(e.id),r=`bg-${e.id}${a?"-l":""}`,o=e.n.length<=2?34:e.n.length===3?28:23;return n`<svg class="medal ${a?"locked":""}" width=${t} height=${t} viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id=${r} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${s} /><stop offset="1" stop-color=${i} /></linearGradient></defs>
    <path d="M50 5 89 27.5v45L50 95 11 72.5v-45z" fill=${`url(#${r})`} stroke=${a?"rgba(255,255,255,.12)":"rgba(255,255,255,.28)"} stroke-width="2.5" stroke-linejoin="round" />
    <path d="M50 14 81 32v36L50 86 19 68V32z" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.5" stroke-linejoin="round" />
    ${!a&&n`<path d="M50 5 89 27.5V50H11V27.5z" fill="#fff" opacity=".07" />`}
    <text x="50" y=${54+o*.12} text-anchor="middle" class="medal-n" font-size=${o}>${e.n}</text>
    <text x="50" y="71" text-anchor="middle" class="medal-u" font-size=${e.u.length>=6?8.6:10.5}>${e.u}</text>
  </svg>`}function Ft({earned:e,mine:t,s:a,name:s}){let i=e.map(o=>({...o,b:xt(o.id)})).filter(o=>o.b);return!t&&!i.length?null:n`<button class="card badge-shelf tap" onClick=${()=>{h(),t?_t():A(o=>n`<${Xt} list=${i} name=${s} close=${o} />`,{tall:!0})}}>
    <div class="bs-top"><span class="bs-h">Badges</span><span class="bs-n">${i.length} of ${J.length} ›</span></div>
    ${i.length?n`<div class="bs-row">${i.slice(-4).reverse().map(o=>n`<span class="bs-item" key=${o.id}><${Se} b=${o.b} size=${46} /><small>${o.b.t}</small></span>`)}</div>`:n`<p class="bs-empty">Your first one is ${a&&a.quits.length?"only a day away":"waiting"}. Badges for days free, money saved, cravings beaten and check-ins.</p>`}
  </button>`}function _t(){A(e=>n`<${Zt} close=${e} />`,{tall:!0})}function Zt({close:e}){let t=N(),[a]=u(Date.now()),s=Object.fromEntries(Ce(t,a).map(o=>[o.id,o])),i=J.filter(o=>s[o.id]),r=J.filter(o=>!s[o.id]);return n`
    <${k} title="Badges" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">${i.length} of ${J.length} earned. Once you’ve earned one it stays, even after a slip.</p>
      ${i.length>0&&n`<h3 class="act-gh">Earned</h3><div class="badge-grid">
        ${i.map(o=>n`<div class="bg-item" key=${o.id}><${Se} b=${o} size=${60} /><b>${o.t}</b><small>${s[o.id].at?Tt(s[o.id].at):o.d}</small></div>`)}
      </div>`}
      ${r.length>0&&n`<h3 class="act-gh">Still to earn</h3><div class="badge-grid">
        ${r.map(o=>n`<div class="bg-item" key=${o.id}><${Se} b=${o} size=${60} locked /><b>${o.t}</b><small>${Kt(o,t,a)}</small></div>`)}
      </div>`}
    </div>`}function Xt({list:e,name:t,close:a}){return n`
    <${k} title=${`${t}’s badges`} right=${n`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><div class="badge-grid mt12">
      ${e.map(s=>n`<div class="bg-item" key=${s.id}><${Se} b=${s.b} size=${60} /><b>${s.b.t}</b><small>${s.at?Tt(s.at):s.b.d}</small></div>`)}
    </div></div>`}var Et=864e5;function He(e,t=Date.now()){let a=Math.max(0,...e.quits.map(r=>ee(r,t))),s=Math.max(0,...e.quits.map(r=>$e(r,t))),i=e.quits.reduce((r,o)=>r+X(o,t),0);return{days:Math.floor(s/Et),flowers:e.cravings.filter(r=>r.beaten).length,trees:ue.filter(r=>r.days>=7&&a>=r.days*Et).map(r=>r.days),pond:i>=100}}function es(e){let t=ue.find(i=>i.days>e),a=[...ue].reverse().find(i=>i.days<=e);if(!t)return{next:null,left:0,prog:1};let s=a?a.days:0;return{next:t,left:t.days-e,prog:Math.min(1,Math.max(.03,(e-s)/(t.days-s)))}}var Ue=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function Rt({g:e}){let{next:t,left:a,prog:s}=es(e.days);return n`<div class="jr">
    <div class="jr-top"><b>${t?`Next: ${t.label}`:"Every milestone reached"}</b><span>${t?`in ${Ue(a,"day")}`:`${e.days} days`}</span></div>
    <div class="jr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(s*100)}><i style=${`width:${(s*100).toFixed(1)}%`}></i></div>
    <div class="jr-sub">${Ue(e.flowers,"craving")} beaten · ${Ue(e.trees.length,"milestone")} reached${e.pond?" · £100+ saved":""}</div>
  </div>`}function zs({s:e}){let t=He(e),a=e.social?.showGarden!==!1;return n`<button class="card ai-card jr-card tap" onClick=${ts}>
    <div class="jr-head"><span class="row-ic ai-ic jr-ic">${D.medal()}</span><span class="jr-t"><b>Your journey</b>
      <small class="gc-vis"><span class="vis">${a?D.eye():D.lock()}${a?"On your profile":"Hidden"}</span></small></span><span class="row-chev">${D.chevron()}</span></div>
    <${Rt} g=${t} />
  </button>`}function ts(){h(),A(e=>n`
    <${k} title="Your journey" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted sheet-intro">Your next milestone and how close you are, with the cravings you’ve beaten and the milestones you’ve reached. A slip doesn’t take anything away.</p>
      <${ss} />
    </div>`,{tall:!0})}function ss(){let[e,t]=u(N().social?.showGarden!==!1),a=s=>{t(s),x(i=>{i.social={...i.social,showGarden:s}}),$(s?"Your journey is on your profile":"Journey hidden from your profile")};return n`<div class="card list"><div class="row">
    <span class="row-ic ai-ic">${D.eye()}</span>
    <span class="row-main"><span class="row-title">Show on my profile</span><span class="row-sub">Anyone who opens your profile can see it, even if it’s private: your next milestone, cravings beaten and milestones reached.</span></span>
    <${P} on=${e} label="Show my journey on my profile" onChange=${a} />
  </div></div>`}function qt({g:e,person:t}){let[a,s]=u(!1);if(!e)return null;let i=async()=>{if(!a){h(15),s(!0);try{await H(t.username,"keepgoing"),$(`You cheered ${t.firstName} on`)}catch(r){$(r.message),r.queued||s(!1)}}};return n`<section class="group">
    <h2 class="group-h">${t.firstName}’s journey</h2>
    <div class="card ai-card jr-card">
      <${Rt} g=${e} />
      ${t.relation?.buddy&&n`<button class="btn sm gc-water jr-cheer" disabled=${a} onClick=${i}>${D.heart()} ${a?"Cheered":"Cheer"}</button>`}
    </div>
  </section>`}function Ae({who:e,small:t,onSent:a,class:s=""}){let[i,r]=u(null),o=de();R(()=>()=>clearTimeout(o.current),[]);let d=async c=>{if(!i){h(12),r(c.kind);try{await H(e.username,c.kind),$(`Sent “${c.l}” to ${e.firstName}`),a?.(c)}catch(b){if($(b.message),!b.queued){r(null);return}a?.(c,!0)}clearTimeout(o.current),o.current=setTimeout(()=>r(null),2500)}};return n`<div class="cheer-bar ${t?"sm":""} ${s}" role="group" aria-label=${`Send ${e.firstName} a cheer`}>
    ${W.map(c=>n`<button key=${c.kind} class="cheer-pill ${i===c.kind?"sent":""}" style=${`--c:${c.c}`} disabled=${!!i&&i!==c.kind}
      aria-label=${`Send ${c.l}`} onClick=${()=>d(c)}>
      <span class="cp-e" aria-hidden="true">${i===c.kind?f("ui:check"):f(c.ic)}</span><span class="cp-l">${i===c.kind?"Sent":c.l}</span>
    </button>`)}
  </div>`}function Ve({card:e,now:t}){if(!e)return n`<span class="schips muted">Not sharing streaks</span>`;let s=e.quits||[];return s.length?n`<span class="schips">${s.map(i=>{let r=i.startMs>t?null:Math.floor((t-i.startMs)/864e5);return n`<span class="schip" key=${i.label} style="--c:${i.color||"#3B9BFF"}" title=${i.label}><span class="schip-ic"><${ye} q=${i} /></span> ${r==null?"soon":`${r}d`}</span>`})}</span>`:n`<span class="schips muted">${e.checkinStreak?`${e.checkinStreak}-day check-in streak`:"Nothing tracked yet"}</span>`}var as=864e5,z={buddies:[],incoming:[],outgoing:[],sharing:!1,loaded:!1},De=0,Je=new Set,Ot=()=>Je.forEach(e=>e(z));async function L(){try{z={...await ct(),loaded:!0,error:""},De=Date.now()}catch(e){z={...z,loaded:z.loaded,error:e.offline?"You’re offline.":"Couldn’t load buddies right now."}}return Ot(),z}function re(){let[e,t]=u(z);return R(()=>{Je.add(t),Date.now()-De>6e4&&L();let a=()=>{document.visibilityState==="visible"&&Date.now()-De>3e4&&L()};return document.addEventListener("visibilitychange",a),()=>{Je.delete(t),document.removeEventListener("visibilitychange",a)}},[]),e}function oa(){z={buddies:[],incoming:[],outgoing:[],sharing:!1,loaded:!1},De=0,Ot()}function ns(e){return{quits:e.quits.map(t=>({label:t.label,emoji:t.emoji,color:t.color,startMs:U(t).getTime(),bestMs:t.best||0})),checkinStreak:he(e),badges:Ce(e)}}var Be=null,Ne=null,Qe=null;function ia(){os();let e=async()=>{let t=N();if(!q()||!navigator.onLine)return;let a=t.shareStreaks?JSON.stringify(ns(t)):"off";if(a!==Qe)try{await ut(t.shareStreaks?JSON.parse(a):null),Qe=a}catch{}};Be=pe(()=>{clearTimeout(Ne),Ne=setTimeout(e,2e3)}),Ne=setTimeout(e,3e3)}function os(){Be&&Be(),Be=null,clearTimeout(Ne),Qe=null}async function is(e,t){h(12);let a=W.find(s=>s.kind===t)||W[0];try{await H(e.username,a.kind),$(`Sent “${a.l}” to ${e.firstName}`)}catch(s){$(s.message)}}async function Me(e,t){h();try{await me(e.username,t),$(t?`You and ${e.firstName} are buddies`:"Request declined")}catch(a){$(a.message)}L()}function ra(){let e=re(),t=je(6e4);if(!e.loaded)return null;let a=!e.buddies.length&&!e.incoming.length;return n`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Buddies</h2>${!a&&n`<button class="link sm" onClick=${xe}>See all</button>`}</div>
    ${e.incoming.map(s=>n`<div class="card buddy-req" key=${"in"+s.username}>
      <${T} a=${s.avatar} name=${s.firstName} size=${36} />
      <span class="row-main"><span class="row-title">${s.firstName} wants to be buddies</span><span class="row-sub">@${s.username}</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>Me(s,!0)}>Accept</button>
      <button class="icon-btn muted" aria-label="Decline" onClick=${()=>Me(s,!1)}>×</button>
    </div>`)}
    ${a?n`<button class="card buddy-empty tap" onClick=${xe}>
        <span class="buddy-e">${f("users")}</span>
        <span class="row-main"><span class="row-title">Quit with a mate</span><span class="row-sub">Add friends and cheer each other on</span></span>
        <span class="row-chev">${D.chevron()}</span>
      </button>`:e.buddies.length>0&&n`<div class="card list">
        ${e.buddies.slice(0,4).map(s=>n`<div class="row buddy-row" key=${s.username}>
          <button class="buddy-who" onClick=${()=>Te(s.username)}>
            <${T} a=${s.avatar} name=${s.firstName} size=${40} />
            <span class="row-main"><span class="row-title">${s.firstName} <${oe} status=${s.status} now=${t} /></span>
              <span class="row-sub"><span class="schips-row"><${Ve} card=${s.card} now=${t} /><${ie} s=${N()} buddy=${s} now=${t} /></span></span></span>
          </button>
          <button class="cheer-btn ${we(s.status,t)?"hot":""}" aria-label=${`Send ${s.firstName} a cheer`} onClick=${()=>is(s,we(s.status,t)?"heart":"keepgoing")}>${f(we(s.status,t)?"heart":"zap")}</button>
        </div>`)}
      </div>`}
  </section>`}function xe(){A(e=>n`<${rs} close=${e} />`,{tall:!0})}function rs({close:e}){let t=re(),a=je(6e4),s=N(),[i,r]=u(""),[o,d]=u(!1),[c,b]=u(""),[C,B]=u(s.shareStreaks),[y,M]=u(!!s.social?.shareMilestones),[F,p]=u(!!s.social?.shareMoney),m=l=>{p(l),x(w=>{w.social={...w.social,shareMoney:l}}),$(l?"Buddies will hear when you hit £50, £100, £250…":"Money milestones stay private")},Y=l=>{M(l),x(w=>{w.social={...w.social,shareMilestones:l}}),$(l?"Buddies will hear about your milestones":"Milestones stay private")},O=async()=>{let l=i.trim().replace(/^@/,"");if(!(!l||o)){d(!0),b("");try{let w=await be(l);h(15),r(""),$(w.status==="accepted"?"You’re buddies now":`Request sent to @${l}`),L()}catch(w){b(w.message)}d(!1)}},g=l=>{B(l),x(w=>{w.shareStreaks=l}),$(l?"Buddies can see your streaks":"Your streaks are hidden")},E=async(l,w)=>{h();try{await dt(l.username),$(w?"Request cancelled":`Removed ${l.firstName}`)}catch(K){$(K.message)}L()};return n`
    <${k} title="Buddies" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${S} footer="Buddies (and anyone who can see your profile) see each quit’s name, emoji and how long it’s been. Never your check-ins, notes or weight, and money only if you switch that on.">
        <div class="row">
          <span class="row-ic" style="background:#3B9BFF">${f("ui:eye")}</span>
          <span class="row-main"><span class="row-title">Share my streaks with buddies</span></span>
          <${P} on=${C} label="Share my streaks" onChange=${g} />
        </div>
        <div class="row">
          <span class="row-ic" style="background:#FFD60A">${f("sparkles")}</span>
          <span class="row-main"><span class="row-title">Tell buddies about my milestones</span><span class="row-sub">1 week, 1 month, 100 days… with a button to cheer</span></span>
          <${P} on=${y} label="Tell buddies about milestones" onChange=${Y} />
        </div>
        <div class="row">
          <span class="row-ic" style="background:#30D158">${f("piggy-bank")}</span>
          <span class="row-main"><span class="row-title">Tell buddies about money saved</span><span class="row-sub">Only the round numbers: £50, £100, £250, £500…</span></span>
          <${P} on=${F} label="Tell buddies about money saved" onChange=${m} />
        </div>
      <//>

      <${S} header="Add a buddy" footer=${c?n`<span class="err">${c}</span>`:`Ask your friend for their Renuvia username. Yours is @${q()?.user?.username||""}.`}>
        <div class="entry-add plain">
          <input placeholder="@username" autocapitalize="none" autocorrect="off" spellcheck="false" value=${i}
            onInput=${l=>{b(""),r(l.target.value)}} onKeyDown=${l=>l.key==="Enter"&&O()} />
          <button class="btn btn-primary sm" disabled=${!i.trim()||o} onClick=${O}>${o?"…":"Add"}</button>
        </div>
      <//>

      ${t.incoming.length>0&&n`<${S} header="Requests">
        ${t.incoming.map(l=>n`<div class="row" key=${l.username}>
          <${T} a=${l.avatar} name=${l.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${l.firstName}</span><span class="row-sub">@${l.username}</span></span>
          <button class="btn btn-tinted sm" onClick=${()=>Me(l,!0)}>Accept</button>
          <button class="icon-btn muted" aria-label="Decline" onClick=${()=>Me(l,!1)}>×</button>
        </div>`)}
      <//>`}

      ${t.buddies.length>0&&n`<${S} header="Your buddies" footer="Cheers arrive as a notification. You can send each buddy up to five a day.">
        ${t.buddies.map(l=>n`<div class="buddy-card" key=${l.username}>
          <div class="bc-top">
            <button class="buddy-who" onClick=${()=>Te(l.username)}>
              <${T} a=${l.avatar} name=${l.firstName} size=${44} />
              <span class="bc-main">
                <span class="bc-name">${l.firstName} <span class="bc-user">@${l.username}</span></span>
                <${oe} status=${l.status} now=${a} />
                <span class="schips-row"><${Ve} card=${l.card} now=${a} /><${ie} s=${s} buddy=${l} now=${a} /></span>
                ${l.card&&l.card.quits.some(w=>w.bestMs>0)&&n`<span class="bc-best">Best run ${l.card.quits.filter(w=>w.bestMs>0).map(w=>`${Math.floor(Math.max(w.bestMs,a-w.startMs)/as)} days`).join(" · ")}</span>`}
              </span>
            </button>
            <button class="icon-btn muted" aria-label=${`Remove ${l.firstName}`} onClick=${()=>E(l)}>${D.trash()}</button>
          </div>
          <${Ae} who=${l} class="bc-cheers" />
        </div>`)}
      <//>`}

      ${t.outgoing.length>0&&n`<${S} header="Waiting for them">
        ${t.outgoing.map(l=>n`<div class="row" key=${l.username}>
          <${T} a=${l.avatar} name=${l.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${l.firstName}</span><span class="row-sub">@${l.username} · request sent</span></span>
          <button class="link sm" onClick=${()=>E(l,!0)}>Cancel</button>
        </div>`)}
      <//>`}

      ${!t.loaded&&!t.error&&n`<${te} rows=${2} avatar />`}
      ${!t.loaded&&t.error&&n`<div class="act-empty"><b>${t.error}</b><button class="btn btn-tinted sm mt12" onClick=${()=>L()}>Try Again</button></div>`}
      ${t.loaded&&!t.buddies.length&&!t.incoming.length&&!t.outgoing.length&&n`<${wt} icon=${D.users()} color="#FF9F0A" title="No buddies yet" text="Quitting is easier with someone in your corner. Add a friend by their username above." />`}
    </div>`}var Q=null,Ke=null,We=new Set,ls=()=>We.forEach(e=>e(Q));function _e(){return q()?(Ke||(Ke=j("GET","/challenges").then(e=>(Q=e.challenges||[],ls(),Q)).catch(()=>Q).finally(()=>{Ke=null})),Ke):Promise.resolve(null)}function cs(){let[e,t]=u(Q);return R(()=>(We.add(t),Q===null&&_e(),()=>We.delete(t)),[]),e||[]}function $a(e){let t=qe();return e.some(a=>a.status==="pending"&&!a.startedByMe)?98:e.some(a=>a.status==="active"&&!a.myDays.includes(t))?95:e.length?55:0}var le=async(e,t)=>{try{await e(),t&&$(t)}catch(a){$(a.message||"Couldn’t do that. Try again.")}await _e()};function Yt(e){A(t=>n`<${ds} person=${e} close=${t} />`)}function ds({person:e,close:t}){let[a,s]=u(0),i=async r=>{if(!a){h(12),s(r);try{await j("POST","/challenges",{username:e.username,days:r}),$(`Challenge sent to ${e.firstName}`),t(),_e()}catch(o){$(o.message||"Couldn’t send it. Try again."),s(0)}}};return n`
    <${k} title="Stay quit together" right=${n`<button class="link b" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Challenge ${e.firstName} to stay quit with you. You each tick the days you make it, and the other gets a cheer.</p>
      <div class="ch-lengths">${[7,14,30].map(r=>n`<button key=${r} class="ch-len" disabled=${!!a} onClick=${()=>i(r)}>
        <b>${r}</b><span>days</span>${a===r&&n`<small>Sending…</small>`}</button>`)}</div>
    </div>`}function Pt({label:e,n:t,of:a}){return n`<div class="ch-bar"><span class="ch-who">${e}</span><span class="ch-track"><i style=${`width:${Math.min(100,t/a*100)}%`}></i></span><b>${t}/${a}</b></div>`}function ha(){let e=cs(),t=qe();return e.length?n`<section class="group">
    <h2 class="group-h">Challenges</h2>
    <div class="ch-list">${e.map(a=>{let s=a.them.firstName;if(a.status==="pending"&&!a.startedByMe)return n`<div class="card pad ch" key=${a.id}>
        <div class="ch-head">${f("star")}<b>${s} challenged you</b></div>
        <p class="ch-sub">Stay quit together for ${a.days} days. You each tick the days you make it.</p>
        <div class="ch-btns"><button class="btn sm ch-main" onClick=${()=>{h(12),le(()=>j("POST","/challenges/respond",{id:a.id,accept:!0}),"Challenge on. Day one starts now")}}>Accept</button>
          <button class="btn sm ch-quiet" onClick=${()=>le(()=>j("POST","/challenges/respond",{id:a.id,accept:!1}))}>Not Now</button></div>
      </div>`;if(a.status==="pending")return n`<div class="card pad ch" key=${a.id}>
        <div class="ch-head">${f("ui:clock")}<b>Waiting for ${s}</b></div>
        <p class="ch-sub">You challenged ${s} to ${a.days} days together.</p>
        <button class="fx-discard" onClick=${()=>le(()=>j("POST","/challenges/end",{id:a.id}))}>Cancel Challenge</button>
      </div>`;if(a.status==="done")return n`<div class="card pad ch done" key=${a.id}>
        <div class="ch-head">${f("trophy")}<b>You and ${s} did it</b></div>
        <p class="ch-sub">${a.days} days, stayed quit together.</p>
      </div>`;let i=a.myDays.includes(t),r=()=>St({title:"End this challenge?",text:`It stops for both of you. You can start a new one with ${s} any time.`,confirm:"End Challenge",onConfirm:()=>le(()=>j("POST","/challenges/end",{id:a.id}))});return n`<div class="card pad ch" key=${a.id}>
        <div class="ch-head">${f("users")}<b>You and ${s}</b><span>${a.days}-day challenge</span></div>
        <${Pt} label="You" n=${a.myDays.length} of=${a.days} />
        <${Pt} label=${s} n=${a.theirDays.length} of=${a.days} />
        ${i?n`<p class="ch-done">${f("ui:check")} You’ve ticked today</p>`:n`<button class="btn block ch-main" onClick=${()=>{h(20),le(()=>j("POST","/challenges/tick",{id:a.id,day:t}),`${s} will get a cheer`)}}>I Stayed Quit Today</button>`}
        <button class="fx-discard" onClick=${r}>End Challenge</button>
      </div>`})}</div>
  </section>`:null}var us=kt(()=>import("./c-6BBBRILZ.js"),"openCredits"),It=864e5,ps=[{id:"adventurer",l:"Adventurer"},{id:"avataaars",l:"Cartoon"},{id:"big-smile",l:"Big smile"},{id:"lorelei",l:"Lorelei"},{id:"notionists",l:"Sketch"},{id:"micah",l:"Micah"},{id:"open-peeps",l:"Peeps"},{id:"toon-head",l:"Toon"},{id:"personas",l:"Personas"},{id:"miniavs",l:"Mini"},{id:"big-ears",l:"Big ears"},{id:"dylan",l:"Dylan"},{id:"croodles",l:"Doodle"},{id:"pixel-art",l:"Pixel"},{id:"fun-emoji",l:"Emoji"},{id:"thumbs",l:"Thumbs"},{id:"bottts",l:"Robot"}],$s=["b6e3f4","c0aede","d1d4f9","ffd5dc","ffdfbf","c1f4c5","fde68a","a7f3d0","fbcfe8","fecaca","93c5fd","3b9bff","1e293b",""],Ze=()=>Math.random().toString(36).slice(2,10),hs={style:"owner",seed:"v1",bg:""},bs=e=>e&&(e.style==="owner"?"/icons/owner-v1.png":`https://api.dicebear.com/9.x/${e.style}/svg?seed=${encodeURIComponent(e.seed)}${e.bg?`&backgroundColor=${e.bg}`:""}&radius=50`);function T({a:e,name:t="?",size:a=36,className:s=""}){let[i,r]=u(!1),o=`width:${a}px;height:${a}px;font-size:${Math.round(a*.44)}px`;return e&&!i?n`<img class="av ${s}" style=${o} src=${bs(e)} alt="" loading="lazy" onError=${()=>r(!0)} />`:n`<span class="av av-txt ${s}" style=${o}>${(t||"?")[0].toUpperCase()}</span>`}function et(e,t){A(a=>n`<${ms} current=${e} onPick=${t} close=${a} />`,{tall:!0})}function ms({current:e,onPick:t,close:a}){let s=!!q()?.user?.isAdmin,[i,r]=u(s&&e?.style==="owner"),[o,d]=u(e?.style&&e.style!=="owner"?e.style:"adventurer"),[c,b]=u(e?.bg??"b6e3f4"),[C,B]=u(()=>[e?.seed||Ze(),...Array.from({length:11},Ze)]),[y,M]=u(e?.seed||C[0]),F=i?hs:{style:o,seed:y,bg:c},p=()=>{h();let m=Array.from({length:12},Ze);B(m),M(m[0])};return n`
    <${k} title="Choose your avatar" left=${n`<button class="link" onClick=${a}>Cancel</button>`}
      right=${n`<button class="link b" onClick=${()=>{h(12),t(F),a()}}>Done</button>`} />
    <div class="sheet-body">
      <div class="avp-hero"><${T} a=${F} size=${120} /></div>
      ${s&&n`<div class="avp-own"><button class=${`chip big ${i?"on":""}`} onClick=${()=>{h(),r(!0)}}>Your Photo</button><button class=${`chip big ${i?"":"on"}`} onClick=${()=>{h(),r(!1)}}>Drawn Avatar</button></div>`}
      <div class="chip-row avp-styles">${ps.map(m=>n`<button class="chip big ${o===m.id?"on":""}" onClick=${()=>{h(),d(m.id)}}>${m.l}</button>`)}</div>
      <div class="avp-grid">
        ${C.map(m=>n`<button key=${o+m} class="avp-opt ${y===m?"on":""}" aria-label="Avatar option" onClick=${()=>{h(6),r(!1),M(m)}}>
          <${T} a=${{style:o,seed:m,bg:c}} size=${64} /></button>`)}
      </div>
      <button class="btn btn-tinted block" onClick=${p}>${f("ui:refresh")} Shuffle</button>
      <${S} header="Background">
        <div class="swatches wrap">${$s.map(m=>n`<button class="sw ${c===m?"on":""} ${m?"":"none"}" style=${m?`--c:#${m}`:""} aria-label=${m?`#${m}`:"No background"} onClick=${()=>{h(),b(m)}}></button>`)}</div>
      <//>
      <p class="muted center tiny">Avatars drawn by DiceBear from artists’ styles (<button class="link tiny" onClick=${us}>credits</button>). Only a random code for your picture is stored, never a photo.</p>
    </div>`}function fs(e){return{avatar:e.social.avatar||null,banner:e.social.banner||null,bio:e.social.bio||"",visibility:e.social.visibility==="public"?"public":"buddies",stories:e.quits.filter(t=>t.storyShared&&(t.story||"").trim()).map(t=>({label:t.label,emoji:t.emoji,text:t.story.trim()}))}}var Fe=null,Ee=null,tt=null;function Na(){ys();let e=async()=>{if(!q()||!navigator.onLine)return;let t=JSON.stringify(fs(N()));if(t===tt)return;try{await pt(JSON.parse(t)),tt=t}catch{}let a=N(),s=JSON.stringify(a.social?.showGarden===!1?null:He(a));if(s!==st)try{await gt(JSON.parse(s)),st=s}catch{}};Fe=pe(()=>{clearTimeout(Ee),Ee=setTimeout(e,1500)}),Ee=setTimeout(e,2500)}var st=null;function ys(){Fe&&Fe(),Fe=null,clearTimeout(Ee),tt=null,st=null}function jt({text:e,banner:t,className:a=""}){let[,s,i]=Le[t?.palette]||Le[At.palette],r=String(e).split(/(#[\p{L}\p{N}_]+)/u);return n`<div class="bio-card ${a}" style=${`--b1:${s};--b2:${i}`}>
    <span class="bio-q" aria-hidden="true">“</span>
    <p class="bio-text">${r.map((o,d)=>d%2?n`<span class="bio-tag" key=${d}>${o}</span>`:o)}</p>
  </div>`}function Da({s:e}){let t=q()?.user||{},[a,s]=u(null),i=re();R(()=>{Oe().then(o=>s({followers:o.followers.length,following:o.following.length,requests:o.requests.length})).catch(()=>{})},[]);let r=o=>o??"·";return n`<div class="card ph">
    <button class="ph-banner" aria-label="Change banner" onClick=${()=>ve(e.social.banner,o=>x(d=>{d.social.banner=o}))}>
      <${ge} b=${e.social.banner} /><span class="ph-banner-edit">${D.pencil()}</span>
    </button>
    <div class="ph-top">
      <button class="ph-av" aria-label="Change avatar" onClick=${()=>et(e.social.avatar,o=>x(d=>{d.social.avatar=o}))}>
        <${T} a=${e.social.avatar} name=${t.firstName} size=${76} />
        <span class="ph-av-edit">${D.plus()}</span>
      </button>
      <div class="ph-main">
        <div class="pc-name">${t.firstName} ${t.lastName}</div>
        <div class="ph-handle">@${t.username} <span class="ph-vis"><${G} pub=${e.social.visibility==="public"} /></span>${t.isAdmin&&n`<span class="owner-badge inline" title="Renuvia’s owner">${f("trophy")} Owner</span>`}</div>
      </div>
    </div>
    <${Nt} s=${e} />
    ${e.social.bio&&n`<${jt} text=${e.social.bio} banner=${e.social.banner} className="ph-bio" />`}
    <div class="ph-nums">
      <button onClick=${()=>Xe("followers")}><b>${r(a?.followers)}</b><span>Followers</span></button>
      <button onClick=${()=>Xe("following")}><b>${r(a?.following)}</b><span>Following</span></button>
      <button onClick=${xe}><b>${i.loaded?i.buddies.length:"·"}</b><span>Buddies</span></button>
    </div>
    ${a?.requests>0&&n`<button class="ph-req" onClick=${()=>Xe("followers")}>${f("ui:person")} ${a.requests} follow request${a.requests===1?"":"s"} waiting</button>`}
    <div class="ph-actions">
      <button class="btn btn-plain sm" onClick=${gs}>Edit Profile</button>
      <button class="btn btn-plain sm" onClick=${Dt}>Share</button>
    </div>
  </div>`}function gs(){A(e=>n`<${vs} close=${e} />`,{tall:!0})}function vs({close:e}){let t=N(),a=q()?.user||{},[s,i]=u(t.social.avatar),[r,o]=u(t.social.banner||null),[d,c]=u(t.social.bio||""),b=a.adult!==!1,[C,B]=u(b&&t.social.visibility||"buddies"),[y,M]=u(t.shareStreaks),[F,p]=u(()=>Object.fromEntries(t.quits.map(v=>[v.id,{text:v.story||"",shared:!!v.storyShared}]))),m=(v,I)=>p({...F,[v]:{...F[v],...I}}),Y=a.dob||t.profile.dob||"",[O,g]=u(Y),[E,l]=u(!1),w=/^\d{4}-\d{2}-\d{2}$/.test(O),K=w?it({dob:O}):null,ce=O!==Y&&(w?K<16?"Renuvia is for people aged 16 and over.":"":"Pick a day, month and year."),zt=async()=>{if(!(E||ce)){if(O!==Y){l(!0);try{await lt({dob:O})}catch(v){l(!1),$(v.message);return}l(!1)}h(15),x(v=>{v.profile.dob=O||v.profile.dob,v.social={...v.social,avatar:s,banner:r,bio:d.trim().slice(0,150),visibility:K!=null&&K<18?"buddies":C},v.shareStreaks=y,v.quits.forEach(I=>{let Re=F[I.id];Re&&(I.story=Re.text.slice(0,1e3),I.storyShared=Re.shared)})}),$("Profile saved"),e()}};return n`
    <${k} title="Edit profile" left=${n`<button class="link" onClick=${e}>Cancel</button>`} right=${n`<button class="link b" disabled=${E||!!ce} onClick=${zt}>${E?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <div class="ep-top">
        <button class="ep-banner" aria-label="Change banner" onClick=${()=>ve(r,o)}><${ge} b=${r} /><span class="ph-banner-edit">${f("palette")}</span></button>
        <button class="ep-av" aria-label="Change avatar" onClick=${()=>et(s,i)}><${T} a=${s} name=${a.firstName} size=${92} /></button>
        <div class="ep-links"><button class="link sm" onClick=${()=>et(s,i)}>Change avatar</button><button class="link sm" onClick=${()=>ve(r,o)}>Change banner</button></div>
      </div>
      <${S} header="Bio" footer=${`${d.length}/150`}>
        <div class="note-wrap"><textarea class="note" rows="3" maxlength="150" placeholder="e.g. Quitting vapes for good. Gym 3× a week. Here for the long run." value=${d} onInput=${v=>c(v.target.value)}></textarea></div>
      <//>
      <${S} header="Birthday" footer=${ce?n`<span class="err">${ce}</span>`:"Only you see this. It sets your age, and under-18 profiles always stay private."}>
        <div class="pad ep-dob"><${Ct} value=${O} onChange=${g} /></div>
      <//>
      <${S} header="Who can see my profile" footer=${C==="public"?"Anyone on Renuvia can find you in Discover and follow you straight away.":"Only your buddies and people you’ve approved to follow you. Others just see your name and avatar."}>
        ${b?n`<div class="pad"><${ze} options=${[{value:"buddies",label:n`<${G} pub=${!1} />`},{value:"public",label:n`<${G} pub />`}]} value=${C} onChange=${B} /></div>`:n`<div class="row"><span class="row-main"><span class="row-title"><${G} pub=${!1} /></span><span class="row-sub">Under-18 profiles always stay private. Only your buddies can see them.</span></span></div>`}
        <div class="row">
          <span class="row-main"><span class="row-title">Show my streaks</span><span class="row-sub">How long you’ve been free of each thing</span></span>
          <${P} on=${y} label="Show my streaks" onChange=${M} />
        </div>
      <//>
      ${t.quits.length>0&&n`<${S} header="My story" footer="Your story is private until you switch on “Show on profile”. Share only what you’re comfortable with.">
        ${t.quits.map(v=>n`<div class="story-ed" key=${v.id}>
          <div class="story-h"><span class="row-ic tint-ic" style="--c:${v.color}"><${ye} q=${v} /></span><b>${v.label}</b>
            <span class="story-sw"><span>Show on profile</span><${P} on=${F[v.id]?.shared} label=${`Show ${v.label} story on profile`} onChange=${I=>m(v.id,{shared:I})} /></span></div>
          <textarea class="note" rows="3" maxlength="1000" placeholder=${`How did ${v.label.toLowerCase()} start for you, and why are you stopping?`}
            value=${F[v.id]?.text||""} onInput=${I=>m(v.id,{text:I.target.value})}></textarea>
        </div>`)}
      <//>`}
    </div>`}function Xe(e="discover"){A(t=>n`<${ws} tab0=${e} close=${t} />`,{tall:!0})}function ws({tab0:e,close:t}){let[a,s]=u(e),[i,r]=u(""),[o,d]=u(null),[c,b]=u(null),C=de(),B=()=>Oe().then(b).catch(()=>{});R(()=>{B()},[]),R(()=>{if(a==="discover")return clearTimeout(C.current),C.current=setTimeout(()=>{$t(i.trim()).then(p=>d(p.people)).catch(()=>d([]))},i?300:0),()=>clearTimeout(C.current)},[i,a]);let y=async(p,m)=>{h();try{await mt(p.username,m),$(m?`${p.firstName} can now see your profile`:"Request declined")}catch(Y){$(Y.message)}B()},M=a==="discover"?o:a==="following"?c?.following:c?.followers;return q()?.user?.adult===!1?n`
    <${k} title="People" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><div class="card pad pp-private"><b>Discover and following are for over-18s.</b><br />To keep you safe, strangers can’t find or follow you. Add friends as buddies with their @username instead.</div></div>`:n`
    <${k} title="People" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="pad-x"><${ze} options=${[{value:"discover",label:"Discover"},{value:"following",label:`Following${c?` ${c.following.length}`:""}`},{value:"followers",label:`Followers${c?` ${c.followers.length}`:""}`}]} value=${a} onChange=${s} /></div>
      ${a==="discover"&&n`<div class="card search"><span class="search-ic">${f("ui:search")}</span><input placeholder="Search by name or @username" autocapitalize="none" autocorrect="off" spellcheck="false" value=${i} onInput=${p=>r(p.target.value)} /></div>`}
      ${a==="followers"&&c?.requests.length>0&&n`<${S} header="Follow requests">
        ${c.requests.map(p=>n`<div class="row" key=${p.username}>
          <${T} a=${p.avatar} name=${p.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${p.firstName}</span><span class="row-sub">@${p.username}</span></span>
          <button class="btn btn-tinted sm" onClick=${()=>y(p,!0)}>Accept</button>
          <button class="icon-btn muted" aria-label="Decline" onClick=${()=>y(p,!1)}>×</button>
        </div>`)}
      <//>`}
      <${S} header=${a==="discover"?i.trim().length>=2?"Results":"Public profiles":""}
        footer=${a==="discover"&&!i?"Only people who’ve made their profile public show here. Search to find a friend.":""}>
        ${M==null?n`<${te} rows=${3} avatar />`:M.length===0?n`<div class="row"><span class="row-main"><span class="row-sub">${a==="discover"?i?"No one found.":"No public profiles yet.":a==="following"?"You’re not following anyone yet.":"No followers yet."}</span></span></div>`:M.map(p=>n`<button class="row tap" key=${p.username} onClick=${()=>Te(p.username,B)}>
              <${T} a=${p.avatar} name=${p.firstName} size=${40} />
              <span class="row-main"><span class="row-title">${p.firstName}${p.buddy?" · buddy":""}</span><span class="row-sub">@${p.username} · <${G} pub=${p.public} /></span></span>
              <span class="row-chev">${D.chevron()}</span>
            </button>`)}
      <//>
      ${c?.blocked.length>0&&a!=="discover"&&n`<${S} header="Blocked">
        ${c.blocked.map(p=>n`<div class="row" key=${p.username}>
          <${T} a=${p.avatar} name=${p.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${p.firstName}</span><span class="row-sub">@${p.username}</span></span>
          <button class="link sm" onClick=${async()=>{await Ie(p.username).catch(()=>{}),$(`Unblocked ${p.firstName}`),B()}}>Unblock</button>
        </div>`)}
      <//>`}
    </div>`}function Te(e,t){A(a=>n`<${ks} username=${e} close=${a} onChange=${t} />`,{tall:!0})}function ks({username:e,close:t,onChange:a}){let[s,i]=u(null),[r,o]=u(""),[d,c]=u(!1),b=re(),C=()=>ht(e).then(i).catch(g=>o(g.message));R(()=>{C()},[]);let B=async(g,E)=>{if(!d){c(!0),h(10);try{await g(),E&&$(E)}catch(l){$(l.message)}c(!1),C(),L(),a?.()}};if(r)return n`<${k} right=${n`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center sheet-intro">${r}</p></div>`;if(!s)return n`<${k} right=${n`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><div class="sk sk-banner"></div><div class="pp-top"><i class="sk sk-av big"></i><i class="sk sk-l" style="width:40%"></i><i class="sk sk-s" style="width:30%"></i></div><${te} rows=${2} /></div>`;let y=s.relation,M=Date.now(),F=N(),p=y.buddy?b.buddies.find(g=>g.username===s.username):null,m=y.following==="accepted"?n`<button class="btn btn-plain sm" disabled=${d} onClick=${()=>B(()=>Pe(s.username),`Unfollowed ${s.firstName}`)}>Following ✓</button>`:y.following==="pending"?n`<button class="btn btn-plain sm" disabled=${d} onClick=${()=>B(()=>Pe(s.username),"Request cancelled")}>Requested</button>`:n`<button class="btn btn-primary sm" disabled=${d} onClick=${()=>B(()=>bt(s.username),s.public?`Following ${s.firstName}`:"Follow request sent")}>Follow</button>`,Y=y.buddy?n`<span class="pill ok">${f("users")} Buddies</span>`:y.buddyRequest==="sent"?n`<span class="pill">Buddy request sent</span>`:y.buddyRequest==="received"?n`<button class="btn btn-tinted sm" disabled=${d} onClick=${()=>B(()=>me(s.username,!0),`You and ${s.firstName} are buddies`)}>Accept Buddy</button>`:n`<button class="btn btn-tinted sm" disabled=${d} onClick=${()=>B(()=>be(s.username),"Buddy request sent")}>Add Buddy</button>`;return n`
    <${k} left=${n`<button class="link" onClick=${()=>A(g=>n`
    <${k} title=${`@${s.username}`} right=${n`<button class="link b" onClick=${g}>Close</button>`} />
    <div class="sheet-body">
      <${S}>
        ${y.followsMe==="accepted"&&n`<${fe} icon=${f("ui:person")} iconBg="#8E8E93" title="Remove as follower" onClick=${()=>{g(),B(()=>ft(s.username),"Follower removed")}} />`}
        <${fe} icon=${f("ui:alert")} iconBg="#FF9F0A" title="Report" chevron onClick=${()=>{g(),setTimeout(()=>Cs(s),300)}} />
        <${fe} icon=${f("ui:alert")} iconBg="#FF453A" title=${y.blockedByMe?"Unblock":"Block"} danger onClick=${()=>{g(),B(()=>y.blockedByMe?Ie(s.username):Ye(s.username),y.blockedByMe?"Unblocked":`Blocked ${s.firstName}. They can’t find or follow you.`)}} />
      <//>
    </div>`)}>•••</button>`} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body person">
      <${ge} b=${s.banner} className="pp-banner" />
      <div class="pp-top">
        <div class="pp-av-wrap">
          <${T} a=${s.avatar} name=${s.firstName} size=${96} className="pp-av" />
          ${s.owner&&n`<span class="owner-badge" title="Renuvia’s owner">${f("trophy")} Owner</span>`}
        </div>
        <h2 class="auth-title center">${s.firstName}</h2>
        <div class="row-sub center">@${s.username} · <${G} pub=${s.public} />${y.followsMe==="accepted"?" · Follows you":""}</div>
        <div class="ph-counts center"><span><b>${s.counts.followers}</b> followers</span><span><b>${s.counts.following}</b> following</span></div>
        ${(s.status||p)&&n`<div class="pp-tags"><${oe} status=${s.status} now=${M} />${p&&n`<${ie} s=${F} buddy=${p} now=${M} long />`}</div>`}
        ${!y.blockedByMe&&n`<div class="pp-actions">${s.canFollow!==!1&&m}${Y}${y.buddy&&n`<button class="btn btn-tinted sm" onClick=${()=>{h(),Yt(s)}}>${f("star")} Start a Challenge</button>`}</div>`}
      </div>
      ${!y.blockedByMe&&!s.private&&s.bio&&n`<${jt} text=${s.bio} banner=${s.banner} className="pp-bio" />`}
      ${!y.blockedByMe&&s.garden&&n`<${qt} g=${s.garden} person=${s} />`}
      ${y.blockedByMe?n`<p class="muted center">You’ve blocked ${s.firstName}. Tap ••• to unblock.</p>`:s.private?n`<div class="card pad pp-private"><b>${s.firstName}’s profile is private.</b><br />Follow to send a request, or become buddies to see their streaks and story.</div>`:n`
        ${s.streaks?.quits?.length>0&&n`<${S} header="Streaks">
          ${s.streaks.quits.map(g=>{let E=g.startMs>M?null:Math.floor((M-g.startMs)/It);return n`<div class="row" key=${g.label}>
              <span class="row-ic tint-ic" style="--c:${g.color}">${V(g.emoji)}</span>
              <span class="row-main"><span class="row-title">${E==null?"Quit day coming up":`${E} day${E===1?"":"s"} ${g.label} free`}</span>
                ${g.bestMs>0&&n`<span class="row-sub">Best run ${Math.floor(Math.max(g.bestMs,M-g.startMs)/It)} days</span>`}</span>
            </div>`})}
        <//>`}
        ${s.streaks?.badges?.length>0&&n`<section class="group"><${Ft} earned=${s.streaks.badges} name=${s.firstName} /></section>`}
        ${s.stories?.length>0&&n`<${S} header="Their story">
          ${s.stories.map(g=>n`<div class="story" key=${g.label}><b>${g.label}</b><p>${g.text}</p></div>`)}
        <//>`}
        ${y.buddy&&n`<${S} header="Send a cheer" footer=${s.status?.kind==="tough"?`${s.firstName}’s having a tough day. A cheer now really helps.`:""}>
          <div class="pad-y"><${Ae} who=${s} class="pp-cheers" /></div>
        <//>`}
        ${!s.bio&&!s.streaks&&!s.stories?.length&&n`<p class="muted center">${s.firstName} hasn’t shared anything yet.</p>`}`}
    </div>`}var Ss=["Inappropriate profile","Harassment or bullying","Spam or fake account","Encouraging use","Something else"];function Cs(e){A(t=>n`<${As} p=${e} close=${t} />`)}function As({p:e,close:t}){let[a,s]=u(""),[i,r]=u(""),[o,d]=u(!0),c=async()=>{h(12);try{await yt(e.username,a,i.trim()),o&&await Ye(e.username),$("Thanks. The person who runs Renuvia will look at it."),t()}catch(b){$(b.message)}};return n`
    <${k} title=${`Report @${e.username}`} left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" disabled=${!a} onClick=${c}>Send</button>`} />
    <div class="sheet-body">
      <${S} header="What’s wrong?">
        ${Ss.map(b=>n`<button class="row tap" key=${b} onClick=${()=>{h(6),s(b)}}>
          <span class="row-main"><span class="row-title">${b}</span></span>${a===b&&n`<span class="row-detail accent">✓</span>`}</button>`)}
      <//>
      <${S} header="Anything to add? (optional)">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="500" value=${i} onInput=${b=>r(b.target.value)}></textarea></div>
      <//>
      <${S}><div class="row"><span class="row-main"><span class="row-title">Also block them</span></span><${P} on=${o} label="Also block" onChange=${d} /></div><//>
    </div>`}export{Ae as a,xs as b,Ts as c,Fs as d,Ce as e,Os as f,Ft as g,_e as h,cs as i,$a as j,ha as k,zs as l,T as m,et as n,Na as o,ys as p,Da as q,Xe as r,Te as s,L as t,re as u,oa as v,ia as w,os as x,ra as y,xe as z};
