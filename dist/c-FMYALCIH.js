/*r1*/
import{t as is}from"./c-SI3V23T7.js";import{c as $s,d as ae,e as ne,k as ms,l as fs}from"./c-ID6VLWBB.js";import{d as Dt,i as Et}from"./c-3EABIUI7.js";import{y as bs}from"./c-73RPX2YY.js";import{a as ee,h as rs,i as ls,j as cs,k as ds,m as ot,s as se,t as Mt,y as us}from"./c-OVLXEAGG.js";import{b as ns,c as os}from"./c-LPA3ULR5.js";import{a as R,b as ct,c as Ze,d as X,e as Xt,f as Zt,g as At,h as Tt,i as ts,k as es,l as ss,m as qt,n as te,t as Ft,u as as}from"./c-HE4WK7UW.js";import{G as Ut,I as ze,Y as Kt,ba as He,c as kt,ca as Ue,da as Ke,f as Ht,ga as Jt}from"./c-T3QVEWKF.js";import{a as ps,d as hs}from"./c-IGJ3AENZ.js";import{c as Vt,d as K,e as Ct}from"./c-UCHYTFER.js";import{$ as j,A as Re,Ca as S,Da as W,E as Qt,Ea as p,F as st,G as at,Ga as St,I as jt,Ia as P,J as ht,Ja as Je,K as $t,La as M,Ma as Ve,N as Le,Na as z,O as E,P as wt,Pa as B,R as L,Ra as nt,S as lt,V as _,Va as U,W as xe,Wa as Xe,Ya as Y,aa as F,b as y,ba as Oe,c as O,ca as Gt,d as De,da as Pe,e as Yt,ea as Ye,f as s,fa as G,ga as zt,h as Ee,ha as _e,i as et,ia as We,j as gt,ja as Qe,k as Me,l as Ne,m as V,s as Ie,sa as je,ua as Ge,v as Be,w as _t,y as Wt}from"./c-VZTQZ4NN.js";var le=t=>`renuvia.sync:${t}`,re=new Set,mt={state:"idle",at:0,error:""},it=null,Bt=null,oe=!1,Nt=!1,It=null,ce=()=>{try{return JSON.parse(localStorage.getItem(le(it)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},de=t=>{try{localStorage.setItem(le(it),JSON.stringify(t))}catch{}},ie=t=>{mt={...mt,...t},re.forEach(e=>e(mt))},za=()=>mt,Ha=t=>(re.add(t),()=>re.delete(t)),ta=1e6,ys=()=>`renuvia.dataSize:${it}`,gs=()=>{try{return Number(localStorage.getItem(ys()))||0}catch{return 0}};async function vs(t){let e=L();try{localStorage.setItem(ys(),String(JSON.stringify(e).length/ta))}catch{}let i=await Ht("PUT","/data",{data:e,baseVersion:t.version});de({version:i.version,dirty:!1})}async function J(){if(!(!it||!kt())){if(oe){Nt=!0;return}oe=!0,ie({state:"syncing"});try{let t=ce(),e=await Ht("GET","/data");if(e.version>t.version){let i=L();!t.dirty||(e.data?.savedAt||0)>=(i.savedAt||0)?(xe(e.data,{remote:!0}),t={version:e.version,dirty:!1},de(t)):(t={version:e.version,dirty:!0},await vs(t))}else(t.dirty||e.version===0)&&await vs({...t,version:e.version});ie({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Nt=!0:ie({state:t.offline?"offline":"error",error:t.message})}finally{oe=!1,Nt&&(Nt=!1,setTimeout(J,300))}}}var ws=()=>{document.visibilityState==="visible"&&J()};function Ua(t){return ea(),it=t,It=lt((e,i)=>{if(i.remote)return;let a=ce();a.dirty||de({...a,dirty:!0}),clearTimeout(Bt),Bt=setTimeout(J,2e3)}),window.addEventListener("online",J),document.addEventListener("visibilitychange",ws),J()}function ea(){It&&It(),It=null,clearTimeout(Bt),window.removeEventListener("online",J),document.removeEventListener("visibilitychange",ws),it=null,mt={state:"idle",at:0,error:""}}async function Ka(){clearTimeout(Bt),it&&ce().dirty&&await J()}function Ja(t){try{localStorage.removeItem(le(t)),localStorage.removeItem(`renuvia.activity.${t}`)}catch{}}var sa=()=>{try{sessionStorage.setItem("renuPage","history")}catch{}location.hash="#bot"};function ks({from:t=.7}){let e=gs();if(e<=t)return null;let i=e>=1;return s`<section class="group"><div class=${`card pad data-full ${i?"over":""}`}>
    <b>${i?"Your latest changes aren’t backed up":`Your saved data is ${Math.round(e*100)}% full`}</b>
    <p>${i?"Your saved data has reached its size limit, so new changes are only on this phone for now. Free up space and they’ll back up straight away.":"Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History. Nothing is lost until you choose."}</p>
    <button class="btn sm data-full-btn" onClick=${sa}>Free Up Space</button>
  </div></section>`}var $e=()=>{let t=kt()?.user?.id;return t?`renuvia.activity.${t}`:""};function aa(){try{let t=JSON.parse(localStorage.getItem($e())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function Ts(t){try{$e()&&localStorage.setItem($e(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var qs=()=>{let t=aa();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},q=qs(),bt=new Set,yt=0,ft=null,Lt=new Set,ut=()=>Lt.forEach(t=>t(q));function Z(){return ft||(q={...q,refreshing:!0},ut(),ft=(async()=>{try{let t=await He(),e=t.items.filter(i=>!bt.has(i.id));q={...t,items:e,unread:e.filter(i=>!i.read).length,loaded:!0,error:""},yt=Date.now(),Ts(q)}catch(t){q={...q,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return q={...q,refreshing:!1},ft=null,ut(),q})(),ft)}function un(){q={items:[],unread:0,loaded:!1},yt=0,dt=null,ut()}function pn(){q=qs(),yt=0,dt=null,ut()}var Fs=45e3,Ot=null,Ds=()=>{document.visibilityState==="visible"&&Date.now()-yt>5e3&&Z()};function na(){Ot||(Ot=setInterval(()=>{document.visibilityState==="visible"&&Z()},Fs),document.addEventListener("visibilitychange",Ds))}function oa(){clearInterval(Ot),Ot=null,document.removeEventListener("visibilitychange",Ds)}function fe(){let[t,e]=y(q);return O(()=>(Lt.add(e),na(),Date.now()-yt>Fs&&Z(),()=>{Lt.delete(e),Lt.size||oa()}),[]),t}var dt=null,me=!1;function hn(){let t=fe(),[e,i]=y(null);if(O(()=>{if(!t.loaded||t.error)return;if(dt===null){dt=new Set(t.items.map(l=>l.id));return}let r=t.items.filter(l=>!dt.has(l.id)&&!l.read);t.items.forEach(l=>dt.add(l.id)),r.length&&!me&&(S(12),i({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),O(()=>{if(!e)return;let r=setTimeout(()=>i(null),6e3);return()=>clearTimeout(r)},[e]),!e)return null;let{x:a,more:n}=e;return s`<button class="act-pop" key=${e.at} role="status" onClick=${()=>{S(),i(null),Ls()}}>
    <${ot} a=${a.who.avatar} name=${a.who.firstName} size=${38} />
    <span class="act-pop-t">${Rs(a)}${n>0&&s` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),i(null)}}>${p.plus()}</span>
  </button>`}function Es(){let t=fe();return s`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${Ls}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&s`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var ue=(t,e)=>{let i=Math.floor((e-t)/6e4);if(i<1)return"Just now";if(i<60)return`${i}m ago`;let a=Math.floor(i/60);if(a<24)return`${a}h ago`;let n=Math.floor(a/24);return n<7?`${n}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},ia={kind:"water",e:"💧",l:"Watered your garden"},Ms=t=>t.data?.kind==="water"?ia:Wt.find(e=>e.kind===t.data?.kind)||Wt[0],Ns={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"},challenge_invite:{ic:"star",c:"#A26BFF",f:"buddies"},challenge_accepted:{ic:"check",c:"#30D158",f:"buddies"},challenge_tick:{ic:"heart",c:"#5AC8FA",f:"buddies"},challenge_done:{ic:"medal",c:"#FFB340",f:"buddies"}},Is=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function Bs(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:Is(t)?{ic:"pound",c:"#30D158"}:Ns[t.kind]||{ic:"bell",c:"#3B9BFF"}}var ra=({x:t})=>{let e=Bs(t);return s`<i class="act-kind" style=${`--c:${e.c}`} aria-hidden="true">${p[e.ic]()}</i>`};function Rs(t){let e=s`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return s`${e} watered your garden`;let i=Ms(t);return s`${e} sent you <i>${i.l.toLowerCase()}</i>`}case"buddy_request":return s`${e} wants to be buddies`;case"buddy_accepted":return s`You and ${e} are now buddies`;case"follow":return s`${e} started following you`;case"follow_request":return s`${e} wants to follow you`;case"follow_accepted":return s`${e} accepted your follow request`;case"sos":return s`${e} was having a craving and asked for support`;case"milestone":return s`${e} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;case"challenge_invite":return s`${e} challenged you to stay quit together for <b class="act-hl">${t.data.days} days</b>`;case"challenge_accepted":return s`${e} accepted your <b class="act-hl">${t.data.days}-day</b> challenge`;case"challenge_tick":return s`${e} stayed quit today: day ${t.data.n} of ${t.data.days}`;case"challenge_done":return s`You and ${e} finished your <b class="act-hl">${t.data.days}-day</b> challenge`;default:return s`${e}`}}function la(t){let e=[...new Map(t.map(i=>[i.who.username,i.who.firstName])).values()];return e.length===1?s`<b>${e[0]}</b>`:e.length===2?s`<b>${e[0]}</b> and <b>${e[1]}</b>`:s`<b>${e[0]}</b>, <b>${e[1]}</b> and ${e.length-2} other${e.length===3?"":"s"}`}function ca(t,e){let i=new Date(e);i.setHours(0,0,0,0);let a=i.getTime();return t>=a?"Today":t>=a-864e5?"Yesterday":t>=a-6*864e5?"This week":"Earlier"}var da={cheer:1,follow:1};function ua(t,e){let i=[];for(let a of t){let n=ca(a.at,e);(!i.length||i[i.length-1].b!==n)&&i.push({b:n,rows:[]}),i[i.length-1].rows.push(a)}for(let a of i){let n=[],r={};for(let l of a.rows)da[l.kind]&&a.rows.filter($=>$.kind===l.kind).length>=2?(r[l.kind]||(r[l.kind]={group:!0,kind:l.kind,id:`g:${a.b}:${l.kind}`,items:[],at:l.at},n.push(r[l.kind])),r[l.kind].items.push(l)):n.push(l);a.rows=n}return i}var pa=t=>t.filter(e=>!e.read).length;function vt(t){q={...q,items:t,unread:pa(t)},Ts(q),ut()}var Ss=4500;function xt(t,e){let i=q.items.filter(l=>t.includes(l.id));if(!i.length)return;t.forEach(l=>bt.add(l)),vt(q.items.filter(l=>!t.includes(l.id)));let a=!1,n=!q.items.length&&t.length>1,r=Math.max(...i.map(l=>l.at));U(e,{ms:Ss,action:{label:"Undo",onClick:()=>{a=!0,t.forEach(l=>bt.delete(l)),vt([...q.items,...i].sort((l,$)=>$.at-l.at))}}}),setTimeout(async()=>{if(!a){try{await(n?Jt(null,r):Promise.all(t.map(l=>Jt(l))))}catch(l){t.forEach($=>bt.delete($)),vt([...q.items,...i].sort(($,m)=>m.at-$.at)),U(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>bt.delete(l))}},Ss+200)}function ha(){qt({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{S(15),xt(q.items.map(t=>t.id),"All cleared")}})}async function pe(t){let e=q.items.filter(a=>t.includes(a.id));if(!e.length)return;let i=e.every(a=>a.read);S(10),vt(q.items.map(a=>t.includes(a.id)?{...a,read:!i}:a));try{await Promise.all(t.map(a=>Ke(a,i)))}catch(a){vt(q.items.map(n=>t.includes(n.id)?{...n,read:i}:n)),U(a.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Cs=88;function he({onClear:t,onToggle:e,unread:i,children:a}){let[n,r]=y(0),[l,$]=y(!1),[m,d]=y(!1),c=Yt(null),v=Yt(0),g=u=>{v.current=u,r(u)},k=()=>{S(12),d(!0),setTimeout(t,260)},w=()=>{g(0),e()},D=u=>{let b=u.touches[0];c.current={x:b.clientX,y:b.clientY,base:v.current,dir:null}},C=u=>{let b=c.current;if(!b)return;let A=u.touches[0],f=A.clientX-b.x,Q=A.clientY-b.y;b.dir||(Math.abs(f)>8&&Math.abs(f)>Math.abs(Q)?(b.dir="h",$(!0)):Math.abs(Q)>8&&(b.dir="v")),b.dir==="h"&&g(Math.max(-220,Math.min(140,b.base+f)))},o=()=>{let u=c.current;c.current=null,$(!1),!(!u||u.dir!=="h")&&(v.current>70?w():v.current<-160?k():g(v.current<-Cs/2?-Cs:0))};return s`<div class="act-swipe ${m?"gone":""} ${n<0||l?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${i?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${k}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${m?-420:n}px)`}
      onTouchStart=${D} onTouchMove=${C} onTouchEnd=${o} onTouchCancel=${o}
      onClickCapture=${u=>{v.current&&(u.stopPropagation(),u.preventDefault(),g(0))}}>
      ${a}
    </div>
  </div>`}var As=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function Ls(){P(t=>s`<${$a} close=${t} />`,{tall:!0})}function $a({close:t}){let e=fe(),i=W(6e4),[a,n]=y({}),[r,l]=y("all"),[$,m]=y({});O(()=>(me=!0,()=>{me=!1}),[]),O(()=>{Z().then(o=>{o.unread&&Ue().then(()=>{q={...q,unread:0},ut()}).catch(()=>{})})},[]);let d=async(o,u,b)=>{S(10);try{await u(),n(A=>({...A,[o.id]:b})),U(b),Mt()}catch(A){U(A.message),A.queued&&n(f=>({...f,[o.id]:"Will send when you’re back online"}))}},c=e.items.filter(o=>r==="all"||Ns[o.kind]?.f===r),v=ua(c,i),g=o=>a[o.id]?s`<div class="act-done">✓ ${a[o.id]}</div>`:o.kind==="sos"&&o.who.buddy?s`<${ee} who=${o.who} small class="act-cheers"
        onSent=${(u,b)=>n(A=>({...A,[o.id]:b?"Will send when you’re back online":`Sent ${u.l.toLowerCase()}`}))} />`:o.kind==="cheer"&&o.who.buddy?s`<button class="act-chip" onClick=${()=>d(o,()=>ze(o.who.username,"heart"),`Sent a cheer back to ${o.who.firstName}`)}>Send One Back</button>`:(o.kind==="buddy_request"||o.kind==="follow_request")&&o.state&&o.state!=="pending"?o.state==="accepted"?s`<div class="act-done">✓ Accepted</div>`:null:o.kind==="buddy_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(o,()=>Ut(o.who.username,!0),`You and ${o.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(o,()=>Ut(o.who.username,!1),"Declined")}>Decline</button></div>`:o.kind==="follow_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(o,()=>Kt(o.who.username,!0),`${o.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(o,()=>Kt(o.who.username,!1),"Declined")}>Decline</button></div>`:null,k=o=>s`<div class="act-item ${o.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>se(o.who.username)}>
      <${ot} a=${o.who.avatar} name=${o.who.firstName} size=${44} />
      <${ra} x=${o} />
    </button>
    <div class="act-main">
      <div class="act-t">${Rs(o)}</div>
      ${g(o)}
    </div>
    <span class="act-side"><span class="act-when">${ue(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,w=o=>{let u=Is(o);return s`<div class="act-ms-card ${u?"money":""} ${o.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>se(o.who.username)}><${ot} a=${o.who.avatar} name=${o.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${o.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ue(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${Bs(o).c}`} aria-hidden="true">${u?p.pound():p.medal()}</div>
      <div class="ms-big">${o.data.label}</div>
      <div class="ms-sub">${o.data.quit}</div>
      ${a[o.id]?s`<div class="act-done">✓ ${a[o.id]}</div>`:o.who.buddy&&s`<${ee} who=${o.who} small class="ms-cheers"
          onSent=${(b,A)=>n(f=>({...f,[o.id]:A?"Will send when you’re back online":`Sent ${b.l.toLowerCase()}`}))} />`}
    </div>`},D=o=>{let u=$[o.id],b=o.items.some(f=>!f.read),A=[...new Set(o.items.map(f=>o.kind==="cheer"?Ms(f).e:"👤"))].slice(0,3).map(f=>s`<span class="stack-ic">${Ct(f)}</span>`);return s`<div class="act-group-row">
      <button class="act-item act-stack ${b?"new":""} ${u?"open":""}" aria-expanded=${!!u} onClick=${()=>{S(),m(f=>({...f,[o.id]:!f[o.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(o.items.map(f=>[f.who.username,f])).values()].slice(0,3).map((f,Q)=>s`<span class="stack-av" key=${f.id} style=${`z-index:${3-Q}`}><${ot} a=${f.who.avatar} name=${f.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${la(o.items)} ${o.kind==="cheer"?s`sent you ${o.items.length} cheers ${A}`:s`started following you`}</span>
          <span class="act-more">${u?"Hide":`Show all ${o.items.length}`}${p.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ue(o.items[0].at,i)}</span>${b&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${u&&s`<div class="stack-list">${o.items.map(f=>s`<${he} key=${f.id} unread=${!f.read} onClear=${()=>xt([f.id],"Cleared")} onToggle=${()=>pe([f.id])}>${k(f)}<//>`)}</div>`}
    </div>`},C=o=>o.rows.reduce((u,b)=>u+(b.group?b.items.filter(A=>!A.read).length:b.read?0:1),0);return s`
    <${M} title="Activity"
      left=${e.items.length>0?s`<button class="link act-clear-all" onClick=${ha}>Clear all</button>`:null}
      right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${e.items.length>0&&s`<div class="act-filter"><${z} small options=${As} value=${r} onChange=${l} /></div>`}
      ${e.error&&e.items.length>0&&s`<div class="act-stale" role="status">
        <span class="act-stale-t">${p.wifiOff()} ${e.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${e.refreshing} onClick=${()=>{S(),Z()}}>${e.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${e.loaded?e.error&&e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${p.wifiOff()}</div><b>${e.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${e.refreshing} onClick=${()=>{S(),Z()}}>${e.refreshing?"Trying…":"Try Again"}</button></div>`:e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${p.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:c.length===0?s`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${As.find(o=>o.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:v.map(o=>s`<section class="act-group" key=${o.b}>
          <h3 class="act-gh"><span>${o.b}</span>${C(o)>0&&s`<small>${C(o)} new</small>`}</h3>
          <div class="act-card">
            ${o.rows.map(u=>u.group?s`<${he} key=${u.id} unread=${u.items.some(b=>!b.read)} onClear=${()=>xt(u.items.map(b=>b.id),`Cleared ${u.items.length}`)} onToggle=${()=>pe(u.items.map(b=>b.id))}>${D(u)}<//>`:s`<${he} key=${u.id} unread=${!u.read} onClear=${()=>xt([u.id],"Cleared")} onToggle=${()=>pe([u.id])}>${u.kind==="milestone"?w(u):k(u)}<//>`)}
          </div>
        </section>`):s`<${Xe} rows=${5} avatar />`}
      ${e.items.length>0&&s`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var ma=Y(()=>import("./c-H7C2YGI2.js"),"openSos"),Pt=t=>{let e=t.trim();return e&&e[0].toUpperCase()+e.slice(1)},be=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],fa=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function xs({emoji:t,color:e,onEmoji:i,onColor:a}){let n=be.includes(t)?be:[t,...be];return s`<div class="ql">
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${fa.map(r=>s`<button key=${r} role="radio" aria-checked=${r===e} aria-label=${r} class="ql-c ${r===e?"on":""}" style="--c:${r}" onClick=${()=>{S(6),a(r)}}></button>`)}
    </div>
  </div>`}function ve(){P(t=>s`<${ba} close=${t} />`,{tall:!0})}function ba({close:t}){let e=L(),i=new Set(e.quits.map(f=>f.kind)),a=gt.filter(f=>f.custom||!i.has(f.kind)),[n,r]=y(null),[l,$]=y(""),[m,d]=y(ht(new Date)),[c,v]=y(""),[g,k]=y("month"),[w,D]=y("✨"),[C,o]=y("#5AC8FA"),u=n?Me(n):null,b=n&&m&&(n!=="other"||l.trim()),A=()=>{S(15),_(f=>f.quits.push({id:n==="other"&&i.has("other")?`other-${wt()}`:n,kind:n,label:n==="other"?Pt(l).slice(0,24):u.label,emoji:n==="other"?w:u.emoji,color:n==="other"?C:u.color,start:m,monthly:Gt(parseFloat(c)||0,g),costPer:g,best:0,resets:[]})),t(),U(`${n==="other"?Pt(l):u.label} added`)};return s`
    <${M} title="Add something to quit" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!b} onClick=${A}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${a.map(f=>s`<button class="pick ${n===f.kind?"on":""}" style="--c:${f.color}" onClick=${()=>{S(),r(f.kind)}}>
          <span class="pick-e" aria-hidden="true">${f.emoji}</span><span class="pick-l">${f.label}</span><span class="pick-tick">${p.check()}</span></button>`)}
      </div>
      ${n&&s`
        <${B} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${n==="other"&&s`<${nt} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${f=>$(f.target.value)} /><//>`}
          <${nt} label="Quit at"><input type="datetime-local" value=${m} onInput=${f=>d(f.target.value)} /><//>
          <${te} value=${c} per=${g} onValue=${v} onPer=${k} />
        <//>
        ${n==="other"&&s`<${B} header="Icon and colour" footer="You can change these later in Edit details.">
          <${xs} emoji=${w} color=${C} onEmoji=${D} onColor=${o} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!b} onClick=${A}>Add</button>`}
    </div>`}function ye(t){P(e=>s`<${ya} id=${t} close=${e} />`,{tall:!0})}function va(t){P(e=>s`<${ga} id=${t} close=${e} />`,{tall:!0})}function ya({id:t,close:e}){let[i,a]=y(L());O(()=>lt(a),[]);let n=W(3e4),r=i.quits.find(w=>w.id===t);if(!r)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let l=F(r,n),$=l/R,m=j(r).getTime()>n,d=At($),c=Math.max(r.best||0,l),v=G(r,l),g=Math.floor(l%R/36e5),k=(w,D,C)=>s`<button class="qv-act" onClick=${C}><span style=${`--c:${r.color}`}>${w}</span><small>${D}</small></button>`;return s`
    <${M} title=${r.label} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${St} pct=${m?0:d.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${m?s`<b>${X(-$)}</b><span>until you start</span>`:s`<b>${Math.floor($)}</b><span>${Math.floor($)===1?"day":"days"} free</span><small>+ ${g} hr${g===1?"":"s"}</small>`}
          </div>
        <//>
        ${!m&&d.next&&s`<p class="qv-next">${X(d.next.days-$)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(c/R)}</b><span>best run</span></div>
        <div><b>${E(v,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&s`<p class="muted center tiny">Saved overall, slips included: <b>${E(Qe(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!m&&k(p.share(),"Share",()=>Et(Dt([r],$,v)))}
        ${V(r)&&k(p.pulse(),"Timeline",()=>ge(t))}
        ${!m&&k(p.undo(),"I slipped",()=>{e(),setTimeout(()=>we(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>va(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${Le(j(r),{day:"numeric",month:"short"})} · ${Ye(r)} · ${st(r)} min a day</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>
    </div>`}function ga({id:t,close:e}){let a=L().quits.find(N=>N.id===t),[n,r]=y(a?.start||""),[l,$]=y(Pe(a)),[m,d]=y(a?.costPer||"month"),[c,v]=y(String(a?st(a):20)),[g,k]=y(a?.emoji||"✨"),[w,D]=y(a?.color||"#5AC8FA"),[C,o]=y(a?.label||"");if(!a)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let u=ht($t(new Date,60)),b=a.kind==="other",A=n&&!Number.isNaN(jt(n).getTime())&&n<=u&&!(parseFloat(l)<0)&&(!b||C.trim()),f=()=>{A&&(S(12),_(N=>{let x=N.quits.find(tt=>tt.id===t);x.start=n,x.emoji=g,x.color=w,b&&(x.label=Pt(C).slice(0,24)),x.monthly=Gt(parseFloat(l)||0,m),x.costPer=m;let T=parseFloat(c);Number.isFinite(T)&&T>=0&&(x.minutes=Math.min(1440,T))}),e())},Q=()=>qt({title:`Remove ${a.label}`,danger:!0,text:`This removes the ${a.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Je(),_(N=>{N.quits=N.quits.filter(x=>x.id!==t)}),U(`${a.label} removed`)}});return s`
    <${M} title="Edit details" left=${s`<button class="link" onClick=${e}>Cancel</button>`} right=${s`<button class="link b" disabled=${!A} onClick=${f}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${w}">${g}</span><b>${b&&Pt(C)||a.label}</b></div>
      ${b&&s`<${B} header="Name"><${nt} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${C} onInput=${N=>o(N.target.value)} /><//><//>`}
      <${B} header="Icon and colour">
        <${xs} emoji=${g} color=${w} onEmoji=${k} onColor=${D} />
      <//>
      <${B} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${nt} label="Quit at"><input type="datetime-local" value=${n} max=${u} onInput=${N=>r(N.target.value)} /><//>
      <//>
      <${B} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${te} value=${l} per=${m} onValue=${$} onPer=${d} />
      <//>
      <${B} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Qt[a.kind]?` Usually ${Qt[a.kind]} minutes for ${a.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${nt} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${c} onInput=${N=>v(N.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${Q}>Remove ${a.label} from Renuvia</button>
    </div>`}function ge(t){P(e=>s`<${wa} initial=${t} close=${e} />`,{tall:!0})}function wa({initial:t,close:e}){let a=L().quits.filter(c=>V(c)),[n,r]=y(t),l=a.find(c=>c.id===n)||a[0];if(!l)return s`<${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let $=F(l)/36e5,m=V(l)||[],d=c=>c===0?"Before you start":c<1?`${Math.round(c*60)} minutes`:c<48?`${c} hours`:c<336?`${Math.round(c/24)} days`:c<1440?`${Math.round(c/168)} weeks`:c<8760?`${Math.round(c/730)} months`:"1 year";return s`
    <${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a.length>1&&s`<div class="pad-b"><${z} small=${a.length>3} options=${a.map(c=>({value:c.id,label:c.label}))} value=${l.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${m.map(c=>{let v=$>=c.h;return s`<li class=${v?"done":""}>
            <span class="tl-dot">${v?p.check():""}</span>
            <div class="tl-when">${d(c.h)} · ${c.area}${v?"":s` <em>in ${X((c.h-$)/24)}</em>`}</div>
            <div class="tl-title">${c.title}</div>
            <div class="tl-text">${c.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ne}</p>
    </div>`}function we(t){P(e=>s`<${ka} id=${t} close=${e} />`,{tall:!0})}function ka({id:t,close:e}){let i=L(),a=i.quits.filter(T=>j(T)<=new Date),[n,r]=y(t&&a.some(T=>T.id===t)?t:a[0]?.id),[l,$]=y("now"),[m,d]=y(ht(new Date)),[c,v]=y([]),[g,k]=y(""),[w,D]=y(null),C=i.quits.find(T=>T.id===n);if(!C)return s`<${M} title="Slipped up" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(w)return s`
    <${M} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">${K("sprout")}</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${C.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(w.best/R)}</b><span>best run (days)</span></div>
        <div><b>${E(w.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(ma,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${e}>I’m Okay</button>
    </div>`;let o=l==="now"?new Date:jt(m),u=l==="now"||!Number.isNaN(o.getTime())&&o<=new Date&&o>=j(C),b=Math.max(0,(u?o:new Date)-j(C)),A=Math.max(C.best||0,b),f=We(C)-F(C),Q=G(C,f+b),N=T=>{S(6),v(c.includes(T)?c.filter(tt=>tt!==T):[...c,T])},x=()=>{u&&(_e(C.id,{at:o,triggers:c,note:g.trim()}),S(15),D({best:A,life:Q}))};return s`
    <${M} title="Slipped up" left=${s`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">${K("heart")}</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${a.length>1&&s`<${B} header="Which one">
        <div class="pad"><${z} options=${a.map(T=>({value:T.id,label:T.label}))} value=${n} onChange=${r} /></div>
      <//>`}
      <${B} header="When" footer=${u?"":s`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${z} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${$} /></div>
        ${l==="earlier"&&s`<${nt} label="At"><input type="datetime-local" value=${m} max=${ht(new Date)} onInput=${T=>d(T.target.value)} /><//>`}
      <//>
      <${B} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Ie.map(T=>s`<button class="chip big ${c.includes(T)?"on":""}" aria-pressed=${c.includes(T)} onClick=${()=>N(T)}>${T}</button>`)}</div>
      <//>
      <${B} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${g} onInput=${T=>k(T.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>${K("ui:medal")}</span><span>Your best run of <b>${Math.floor(A/R)} day${Math.floor(A/R)===1?"":"s"}</b> stays on record.</span></div>
        ${C.monthly>0&&s`<div><span>${K("piggy-bank")}</span><span>You’ve still saved <b>${E(Q,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!u} onClick=${x}>Restart My Counter</button>
    </div>`}var pt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ke=new Set,Se=!1;function An(){Se=!0,ke.forEach(t=>t(!0))}function Tn({s:t,go:e}){let[i,a]=y(!t.tourDone||Se),[n,r]=y(0),[l,$]=y(null);if(O(()=>{let g=k=>{r(0),a(k)};return ke.add(g),()=>ke.delete(g)},[]),O(()=>{i&&e(pt[n].tab,{quiet:!0})},[i,n]),De(()=>{if(!i){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let g=()=>{let k=document.querySelector(`.tabbar .tab[data-tab="${pt[n].tab}"]`);if(k){let w=k.getBoundingClientRect();$(w.left+w.width/2)}};return g(),window.addEventListener("resize",g),()=>{window.removeEventListener("resize",g),document.documentElement.classList.remove("touring")}},[i,n]),!i)return null;let m=pt[n],d=n===pt.length-1,c=()=>{S(15),Se=!1,a(!1),e("home",{quiet:!0}),L().tourDone||_(g=>{g.tourDone=!0})},v=()=>{S(),d?c():r(n+1)};return s`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${v}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${Ct(m.e)}</span><span class="tour-step">${n+1} of ${pt.length}</span>
        ${!d&&s`<button class="link sm tour-skip" onClick=${c}>Skip</button>`}</div>
      <h3 class="tour-t">${m.t}</h3>
      <p class="tour-d">${m.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${pt.map((g,k)=>s`<i class=${k===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&s`<button class="btn btn-plain sm" onClick=${()=>{S(),r(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${v}>${d?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&s`<i class="tour-arrow" key=${"a"+n} style=${`left:${l}px`}></i>`}
  </div>`}var rt=864e5;function Os({s:t}){let[e,i]=y(0),a=Re(t.quits);if(!a.length)return null;let n=new Date,r=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/rt),l=a[(r*7+e)%a.length];return s`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${e?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{S(),i(e+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${p.sparkle()}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var Sa=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Ca(t,e,i=Date.now()){let a=i+e*rt,n=t.quits.reduce((c,v)=>c+G(v,F(v,i)),0),r=t.quits.reduce((c,v)=>c+G(v,F(v,a)),0),l=[],$=[];for(let c of t.quits){let v=F(c,i),g=F(c,a);for(let w of V(c)||[])w.h*36e5>v&&w.h*36e5<=g&&l.push({q:c,x:w});let k=et.filter(w=>w.days*rt>v&&w.days*rt<=g).pop();k&&$.push({q:c,m:k,days:Math.floor(g/rt)})}let m=[...t.wishlist].sort((c,v)=>c.price-v.price).filter(c=>c.price>n&&c.price<=r),d=Math.max(0,...t.quits.map(c=>Math.floor(F(c,a)/rt)));return{at:a,savedNow:n,savedThen:r,gain:r-n,unlocks:l,milestones:$,wishes:m,days:d}}function Ps({s:t}){let e=W(6e4),[i,a]=y(182);if(!t.quits.length)return null;let n=Ca(t,i,e),r=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=n.unlocks.slice(-4);return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${z} small options=${Sa} value=${i} onChange=${a} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${r}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&s`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${p.pound()}</span>Saved</span><b>${E(n.savedThen,0)}</b><small>+${E(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${p.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&s`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:$,x:m})=>s`<div class="fy-row" key=${$.id+m.h}>
          <span class="fy-dot" style="--c:${$.color}"></span>
          <span class="fy-main"><b>${m.title}</b><span>${m.text}</span></span>
        </div>`)}
        ${n.unlocks.length>l.length&&s`<div class="fy-more">and ${n.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&s`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${p.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function Ys(t,e=Date.now()){let i=t.quits.reduce((n,r)=>n+F(r,e)/rt*st(r),0),a=t.quits.filter(n=>j(n).getTime()<=e).reduce((n,r)=>n+st(r),0);return{hours:i/60,perDay:a}}var _s=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Ws(){S(),P(t=>s`<${Aa} close=${t} />`)}function Aa({close:t}){let e=L(),[i,a]=y(Object.fromEntries(e.quits.map(r=>[r.id,String(st(r))]))),n=()=>{S(12),_(r=>{r.quits.forEach(l=>{let $=parseFloat(i[l.id]);Number.isFinite($)&&$>=0&&(l.minutes=Math.min(1440,$))})}),t()};return s`
    <${M} title="Time it took" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${e.quits.map(r=>s`<label class="field" key=${r.id}><span class="field-l">${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${i[r.id]} onInput=${l=>a({...i,[r.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Ta=Y(()=>import("./c-M2EL3YPK.js"),"openProgress"),qa=Y(()=>import("./c-MOAQ6QAU.js"),"startWorkout"),Fa=Y(()=>import("./c-MOAQ6QAU.js"),"openLogger"),Da=Y(()=>import("./c-KPF5UA5P.js"),"openNewYear"),Ea=Y(()=>import("./c-H7C2YGI2.js"),"openSos"),Ce=Y(()=>import("./c-H7C2YGI2.js"),"openReasons"),Ae=Y(()=>import("./c-CXWWQL54.js"),"openNudges"),Ma=Y(()=>import("./c-CXWWQL54.js"),"tick");function Te(t){let e=Date.now(),i=Math.min(...t.map(a=>F(a,e)/R));Et(Dt(t,i,t.reduce((a,n)=>a+G(n,F(n,e)),0)))}function Na(t){let e=Date.now(),i=n=>Math.floor(F(n,e)/R),a=Math.floor(Math.min(...t.map(n=>F(n,e)))/R);P(n=>s`<${M} title="Share a streak" right=${s`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>s`<button class="row tap" key=${r.id} onClick=${()=>{n(),setTimeout(()=>Te([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${Ft} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${i(r)} day${i(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${p.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>Te(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${p.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${a} day${a===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${p.chevron()}</span></button>
      </div>
    </div>`)}function Qs({s:t,go:e}){let i=t.fitness||{},a=i.active,n=ms(t),r=n?.r,l=n&&!n.today?fs(n.k,Date.now(),!0):"Up next",$=(i.workouts||[]).some(g=>at(new Date(g.start))===at()),[m,d,c,v]=a?[a.name,"Workout in progress","Resume",Fa]:$?["Trained today",r?`Next: ${r.name}${n.today?"":` · ${l}`}`:"Nice work","Open",()=>e("fitness")]:r&&n.today?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>qa(r)]:r?[r.name,`Rest day today · ${l}`,"Open",()=>e("fitness")]:["Start training","Pick a starter plan or log a workout","Go",()=>e("fitness")];return s`<button class="card fx-home tap ${a?"live":""}" onClick=${v}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${$&&!a?p.check():p.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${m}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${c}</span>
  </button>`}var js=new Set;function eo({s:t,go:e}){let i=W(6e4),a=at(),n=t.checkins[a],r=t.quits.reduce((h,H)=>h+(H.monthly||0),0),l=new Date(i).getHours(),$=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",m=t.goals.filter(h=>h.type==="habit"&&je(h,a)),d=t.quits.length>0,c=d&&t.quits.every(h=>h.start===t.quits[0].start),[v,g]=y(null),k=t.quits.find(h=>h.id===v)||t.quits[0],w=k?F(k,i)/R:0,D=Math.ceil((Ze-i)/R),C=t.quits.filter(h=>V(h)),o=t.quits.filter(h=>F(h,i)>0),u=()=>{S(),o.length===1?Te(o):Na(o)},b=t.letters.some(h=>!h.openedAt&&h.unlock?.type!=="sos"&&ns(h,t,i)),A=t.events.some(h=>!h.outcome&&h.date>=at($t(new Date(i),-3))&&h.date<=at($t(new Date(i),3))),f=d?et.find(h=>h.days>w):null,Q=f&&f.days-w<=3,N=t.wishlist.some(h=>h.price<=qe(t,i)),x=ls(),T=[{k:"challenges",score:cs(x),show:x.length>0,render:()=>s`<${ds} />`},{k:"letter",score:b?100:0,show:b,render:()=>s`<${os} s=${t} />`},{k:"events",score:A?90:35,show:d&&t.events.some(h=>!h.outcome),render:()=>d&&s`<${hs} s=${t} />`},{k:"milestones",score:Q?80:20,show:d,render:()=>d&&s`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!c&&s`<${z} small options=${t.quits.map(h=>({value:h.id,label:h.label}))} value=${k.id} onChange=${g} />`}
      </div>
      <div class="badges">
        ${et.map((h,H)=>{let I=w>=h.days,Zs=!I&&(H===0||w>=et[H-1].days);return s`<div class="badge ${I?"got":""} ${Zs?"next":""}">
            <div class="badge-medal">${I?p.check():h.short}</div>
            <div class="badge-l">${h.label}</div>
            <div class="badge-s">${I?"Earned":`in ${X(h.days-w)}`}</div>
          </div>`})}
      </div>
      ${c&&t.quits.length>1&&s`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`},{k:"body",score:60,show:C.length>0,render:()=>s`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${C.map(h=>{let H=F(h,i)/36e5,I=ts(h,H);return s`<button class="row tap body-row" onClick=${()=>ge(h.id)}>
            <span class="row-ic tinted" style="--c:${h.color}" title=${I.current?I.current.area:"Getting started"}><${as} area=${I.current?I.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${I.current?I.current.title:"Just getting started"}</span>
              <span class="row-sub">${I.current?I.current.text:"Your first changes start within hours."}</span>
              ${I.next&&s`<span class="row-next">Next: ${I.next.title.toLowerCase()} in ${X(I.next.h/24-H/24)}</span>`}
            </span>
            <span class="row-chev">${p.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`},{k:"wonback",score:N?75:50,show:d,render:()=>d&&s`<${Ia} s=${t} monthly=${r} now=${i} />`},{k:"buddies",score:40,show:!0,render:()=>s`<${us} />`},{k:"tip",score:30,show:d,render:()=>d&&s`<${Os} s=${t} />`},{k:"future",score:25,show:d,render:()=>d&&s`<${Ps} s=${t} />`},{k:"ny",score:D>0&&D<=31?45:10,show:!0,render:()=>D>0?s`
      <button class="card ny-card tap" onClick=${Da}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${D} day${D===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:s`<button class="card ny-card tap" onClick=${Ta}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}].filter(h=>h.show),tt=[...T].sort((h,H)=>H.score-h.score).slice(0,3),Fe=T.filter(h=>!tt.includes(h)),[Js,Vs]=y(!1),Xs=()=>Promise.all([Promise.resolve(J()).catch(()=>{}),Mt(),Z(),rs()]);return s`<${Ve} title=${s`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(i).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Ee} titleRight=${s`<${Es} />`} onRefresh=${Xs}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>e("profile")}><${ot} a=${t.social?.avatar} name=${Tt()} size=${36} /></button><span>${$}${Tt()?`, ${Tt()}`:""}.</span></p>
    <${is} />
    <${bs} />
    <${ks} from=${.999} />

    ${!d&&s`<section class="group first"><h2 class="group-h">Training</h2><${Qs} s=${t} go=${e} /><${Ks} s=${t} /></section>`}

    <section class="group ${d?"first":""}">
      ${o.length?s`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${u}>${p.share()} Share</button></div>`:s`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?s`<div class="stack">
        ${t.quits.map(h=>s`<${La} key=${h.id} q=${h} />`)}
        ${t.quits.length<gt.length&&s`<${Ra} />`}
      </div>`:s`<button class="card add-first tap" onClick=${ve}>
        <span class="row-ic" style="background:#3B9BFF">${p.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>`}
    </section>

    <${ja} s=${t} go=${e} />

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>e("checkin")}>
        ${n&&n.mood?s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${Be[n.mood-1].l}</b>
            <span>${t.quits.map(h=>`${h.label} craving ${n[h.id]??"–"}/10`).join(" · ")}</span></span>`:s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${p.chevron()}</span>
      </button>
      ${d&&s`<div class="mt8"><${Qs} s=${t} go=${e} /><${Ks} s=${t} /></div>`}
      ${m.map(h=>s`<div class="mt8" key=${h.id}><${xa} g=${h} /></div>`)}
    </section>

    ${d&&s`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${Ea}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${Vt} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>we()}>
          <span class="row-ic tinted" style="--c:#30D158">${p.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ps}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${p.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        ${t.reasons.length>0?s`<button class="sup-why" onClick=${Ce}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(i/864e5)%t.reasons.length].text}”</span>
            </button>`:s`<button class="sup-why add" onClick=${Ce}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}
    ${tt.length>0&&s`<section class="group for-you"><h2 class="group-h">For you today</h2></section>`}
    ${tt.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`)}
    ${Fe.length>0&&(Js?Fe.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`):s`<button class="see-all" onClick=${()=>{S(),Vs(!0)}}>See everything ${p.chevron()}</button>`)}
  <//>`}function Ia({s:t,monthly:e,now:i}){let a=Ys(t,i);if(!(e>0)&&!a.perDay)return null;let n=a.hours>=10?Math.round(a.hours):a.hours.toFixed(1),r=t.quits.filter($=>$.monthly>0),l=r.length>0&&r.every($=>$.costPer==="week");return s`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${e>0&&s`<button class="wb-col tap" onClick=${Us}>
          <span class="kicker">${p.pound()} Money</span>
          <${Ba} quits=${t.quits} />
          <span class="mc-sub">${l?`${E(e/Oe,0)} a week`:`${E(e,0)} a month`} · ${E(e*12,0)} a year</span>
        </button>`}
        ${a.perDay>0&&s`<button class="wb-col tap" onClick=${Ws}>
          <span class="kicker">${p.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${_s(a.perDay)} a day</span>
        </button>`}
      </div>
      ${e>0&&s`<button class="wb-wish tap" onClick=${Us}><${Ya} s=${t} /></button>`}
    </div>
  </section>`}function Ba({quits:t}){let e=W(1e3);return s`<div class="mc-big">${E(t.reduce((i,a)=>i+G(a,F(a,e)),0))}</div>`}function Ra(){return s`<button class="card quit-card qc-add tap" onClick=${ve} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${p.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${p.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function La({q:t}){let e=W(1e3),i=j(t).getTime();if(i>e){let{d:v,h:g,m:k}=zt(i-e);return s`<button class="card quit-card tap" onClick=${()=>ye(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Ft} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${v}</b><small>${v===1?"day":"days"}</small></span><span><b>${ct(g)}</b><small>hrs</small></span><span><b>${ct(k)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${j(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let a=F(t,e),{d:n,h:r,m:l,s:$}=zt(a),m=a/R,d=At(m),c=!!d.prev&&m-d.prev.days<1&&!js.has(`${t.id}:${d.prev.days}`);return c&&js.add(`${t.id}:${d.prev.days}`),s`<button class="card quit-card tap" onClick=${()=>ye(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Ft} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&s`<span class="qc-saved">${E(G(t,a))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ct(r)}</b><small>hrs</small></span>
        <span><b>${ct(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ct($)}</b><small>sec</small></span>
      </div>
      <${St} pct=${d.pct} size=${70} stroke=${8} color=${t.color} live className=${c?"ring-burst":""}>
        ${d.next?s`<span class="ring-txt" aria-label=${`Next milestone ${Xt[d.next.days]}, ${Zt(d.next.days-m)} to go`}><small>next</small><b>${Xt[d.next.days]}</b><small>in ${Zt(d.next.days-m)}</small></span>`:s`<span class="ring-txt">${K("trophy")}</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${X(d.next.days-m)}`:"Every milestone earned. Legend."}</div>
  </button>`}function xa({g:t}){let e=(t.ticks||[]).includes(at()),i=Ge(t);return s`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${t.color}`}><${Vt} g=${t} /></span>
    <span class="cc-main"><b>${t.name}</b>
      <span>${i.value>0?`${i.value} ${i.unit} streak`:es(t)}</span></span>
    <button class="tick ${e?"on":""}" style="--c:${t.color}" aria-pressed=${e} aria-label=${`Mark ${t.name} done today`}
      onClick=${a=>{a.stopPropagation(),ss(t.id)}}>${p.check()}</button>
  </div>`}var qe=(t,e=Date.now())=>t.quits.reduce((i,a)=>i+G(a,F(a,e)),0),Oa=(t,e=Date.now())=>t.quits.filter(i=>F(i,e)>0).reduce((i,a)=>i+(a.monthly||0),0)*12/52;function Gs(t=""){let e=t.toLowerCase();return/game|console|laptop|computer|pc\b/.test(e)?p.laptop():/phone/.test(e)?p.phone():/earbud|headphone|audio|speaker/.test(e)?p.headphones():/gym|weights|bike|fitness/.test(e)?p.dumbbell():/takeaway|meal|dinner|food|restaurant/.test(e)?p.heart():/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(e)?p.compass():/trainer|shoe|clothes|jacket|outfit/.test(e)?p.person():/gig|festival|ticket|concert|show/.test(e)?p.star():/camera/.test(e)?p.camera():p.gift()}var zs=(t,e,i)=>e>0?new Date(i+t/e*7*R):null,Hs=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function Pa(t,e,i,a,n){let r=Math.max(0,...t.quits.map(m=>F(m,n)))/R,l=[...e].sort((m,d)=>m.price-d.price),$=[];for(let m of et.filter(d=>d.days>r&&d.days>=7).slice(0,5)){let d=i+a*(m.days-r)/7,c=l.findIndex(v=>v.price<=d);c>=0&&($.push({m,w:l[c]}),l.splice(c,1))}return $}function Ya({s:t}){let e=W(6e4),i=qe(t,e),a=[...t.wishlist].sort((l,$)=>l.price-$.price);if(!a.length)return s`<div class="wish-line add"><span class="wish-ic">${p.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=a.filter(l=>l.price<=i),r=a.find(l=>l.price>i);return s`<div class="wish-line">
    ${n.length>0&&s`<div class="wl-got">${p.check()} That’s ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${r&&s`<div class="wl-next"><span>Next: ${r.name}</span><b>${Math.floor(i/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,i/r.price*100)}%"></i></div>`}
  </div>`}function Us(){P(t=>s`<${_a} close=${t} />`,{tall:!0})}function _a({close:t}){let[e,i]=y(L());O(()=>lt(i),[]);let a=W(1e3),n=qe(e,a),r=Oa(e,a),[l,$]=y(""),[m,d]=y(""),c=[...e.wishlist].sort((o,u)=>o.price-u.price),v=new Set(e.wishlist.map(o=>o.name.toLowerCase())),g=o=>{S(10),_(u=>{u.wishlist.push({id:wt(),emoji:"",name:o.name.trim().slice(0,40),price:+o.price})})},k=l.trim()&&parseFloat(m)>0,w=Pa(e,c,n,r,a),D=c.find(o=>o.price>n),C=c.length?r?D?`At about ${E(r,0)} a week, you’ll have enough for ${D.name.charAt(0).toLowerCase()+D.name.slice(1)} by ${Hs(zs(D.price-n,r,a))}.${w[0]?` At ${w[0].m.label}, treat yourself to ${w[0].w.name.charAt(0).toLowerCase()+w[0].w.name.slice(1)}?`:""}`:"You could buy everything on your list already. Time to add something bigger, or treat yourself.":"Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.":"Add something you’d love, and Renu works out when your savings get you there.";return s`
    <${M} title="What it could buy" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${E(n)}</div>
        ${r>0&&s`<div class="wl-rate">About ${E(r,0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${p.sparkle()} Renu’s take</span><p>${C}</p></div>
      </div>

      ${c.length>0&&s`<${B} header="Saving for">
        ${c.map(o=>{let u=Math.min(1,n/o.price),b=u<1?zs(o.price-n,r,a):null;return s`<div class="row wish-row" key=${o.id}>
            <span class="row-ic ai-ic">${Gs(o.name)}</span>
            <span class="row-main"><span class="row-title">${o.name}</span>
              <span class="row-sub">${u>=1?"You could buy this now":`${E(o.price-n,0)} to go${b?` · ready around ${Hs(b)}`:""}`}</span>
              <span class="wl-bar"><i style="width:${u*100}%"></i></span></span>
            <span class="row-detail">${E(o.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${o.name}`} onClick=${()=>_(A=>{A.wishlist=A.wishlist.filter(f=>f.id!==o.id)})}>${p.trash()}</button>
          </div>`})}
      <//>`}

      ${w.length>0&&s`<${B} header="Treat yourself at" footer="Renu matched your list to your next milestones, by what you’ll have saved by then.">
        ${w.map(({m:o,w:u})=>s`<div class="row wl-rw" key=${o.days}>
          <span class="row-ic ai-ic">${p.medal()}</span>
          <span class="row-main"><span class="row-title">${o.label}</span><span class="row-sub">${u.name}</span></span>
          <span class="row-detail">${E(u.price,0)}</span>
        </div>`)}
      <//>`}

      <${B} header="Add your own">
        <div class="wish-add">
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${o=>$(o.target.value)} aria-label="What you’d like" />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${m} onInput=${o=>d(o.target.value)} aria-label="Price" /></span>
          <button class="btn sm wl-add" disabled=${!k} onClick=${()=>{g({name:l,price:parseFloat(m)}),$(""),d("")}}>Add</button>
        </div>
      <//>
      ${_t.some(o=>!v.has(o.name.toLowerCase()))&&s`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${_t.filter(o=>!v.has(o.name.toLowerCase())).map(o=>s`<button key=${o.name} class="wl-idea" onClick=${()=>g(o)}>
          <span class="wl-idea-ic">${Gs(o.name)}</span><span>${o.name}</span><b>${E(o.price,0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`}function Ks({s:t}){let e=(t.fitness.nudges||[]).filter(a=>$s(a));if(!e.length)return null;let i=e.reduce((a,n)=>a+ae(n)-ne(n),0);return s`<div class="card list mt8 home-nudges">
    <div class="home-nudges-h"><span>${i?`Nudges · ${i} left today`:"Nudges · all done today"}</span><button class="link sm" onClick=${()=>{S(),Ae()}}>See All</button></div>
    ${e.slice(0,3).map(a=>{let n=ae(a),r=ne(a),l=r>=n;return s`<div class=${`row nudge-row ${l?"full":""}`} key=${a.id}>
        <button class="nudge-main" onClick=${()=>{S(),Ae()}}>
          <span class="row-ic tinted" style="--c:#5AC8FA">${K(a.icon)}</span>
          <span class="row-main"><span class="row-title">${a.name}</span><span class="row-sub">${l?"Done for today":n>1?`${r} of ${n}`:"To do"}</span></span>
        </button>
        <button class=${`nudge-tick ${l?"on":""}`} aria-label=${l?`${a.name} done. Tap to undo one`:`Tick off ${a.name}`} onClick=${()=>Ma(a.id,l?-1:1)}>
          ${l||n===1?p.check():s`<span class="nudge-frac">${r}/${n}</span>`}
        </button>
      </div>`})}
  </div>`}var Wa=Y(()=>import("./c-QLVDLUZP.js"),"openBodyEditor"),Qa=Y(()=>import("./c-XUNWJQWV.js"),"openProgrammes");function ja({s:t}){if(!t.setupShort||t.setupCardDone)return null;let e=[!t.reasons.length&&{k:"why",t:"Add your reasons",d:"Renuvia shows them when cravings hit",ic:"heart",go:Ce},!t.profile.heightCm&&{k:"body",t:"Add your height and weight",d:"For BMI and tracking changes",ic:"ui:scale",go:Wa},!t.fitness.routines.length&&!t.fitness.workouts.length&&{k:"train",t:"Pick a starter training plan",d:"It’ll be waiting in Fitness",ic:"dumbbell",go:Qa},!(t.fitness.nudges||[]).length&&{k:"nudge",t:"Add a nudge",d:"Like a protein shake twice a day",ic:"ui:bell",go:Ae}].filter(Boolean);return e.length?s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Finish setting up</h2><button class="link sm" onClick=${()=>{S(),_(a=>{a.setupCardDone=!0})}}>Not Now</button></div>
    <div class="card list">${e.map(a=>s`<button class="row tap" key=${a.k} onClick=${()=>{S(),a.go()}}>
      <span class="row-ic ai-ic">${K(a.ic)}</span>
      <span class="row-main"><span class="row-title">${a.t}</span><span class="row-sub">${a.d}</span></span>
      <span class="row-chev">${p.chevron()}</span></button>`)}</div>
  </section>`:null}export{za as a,Ha as b,J as c,Ua as d,ea as e,Ka as f,Ja as g,ks as h,Z as i,un as j,pn as k,fe as l,hn as m,Ls as n,ve as o,ye as p,ge as q,An as r,Tn as s,eo as t,qe as u,Us as v};
