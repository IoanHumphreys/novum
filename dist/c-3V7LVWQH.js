/*r1*/
import{t as ts}from"./c-QFLL4AAJ.js";import{d as Ft,i as Et}from"./c-NSTUDUWN.js";import{d as ns}from"./c-FYLARHWA.js";import{a as ee,i as nt,o as se,p as Mt,u as es}from"./c-QIFNCNGP.js";import{b as Xe,c as Ze}from"./c-UJSVMAZP.js";import{a as R,b as ct,c as He,d as J,e as Xt,f as Zt,g as qt,h as Tt,i as Ue,k as Ke,l as Je,m as Dt,n as te,t as dt,u as Ve}from"./c-6WH5LUXH.js";import{F as Ut,H as Ye,X as Kt,aa as We,ba as Qe,c as St,ca as _e,f as Ht,fa as Jt}from"./c-IJ7JMKLI.js";import{a as ss,d as as}from"./c-6WLXNHNZ.js";import{c as Vt,d as at,e as At}from"./c-F56EWHDE.js";import{$ as _,A as Ee,Aa as q,Ba as Y,Ca as p,E as _t,Ea as Ct,F as Z,G as tt,Ga as P,Ha as Ge,I as Gt,J as $t,Ja as M,K as mt,Ka as je,La as j,N as Me,Na as x,O as E,P as kt,Pa as et,R as L,S as lt,Ta as H,Ua as ze,V as Q,W as Ie,Wa as st,aa as D,b as g,ba as Ne,c as O,ca as jt,d as Ce,da as xe,e as Yt,ea as Re,f as s,fa as G,ga as zt,h as Ae,ha as Le,i as X,ia as Be,j as wt,ja as Oe,k as qe,l as Te,m as K,s as De,sa as Pe,v as Fe,w as Wt,y as Qt}from"./c-QGFDYB7A.js";var ie=t=>`novum.sync:${t}`,oe=new Set,bt={state:"idle",at:0,error:""},ot=null,xt=null,ae=!1,It=!1,Nt=null,re=()=>{try{return JSON.parse(localStorage.getItem(ie(ot)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},le=t=>{try{localStorage.setItem(ie(ot),JSON.stringify(t))}catch{}},ne=t=>{bt={...bt,...t},oe.forEach(e=>e(bt))},Da=()=>bt,Fa=t=>(oe.add(t),()=>oe.delete(t)),Ws=1e6,is=()=>`renuvia.dataSize:${ot}`,rs=()=>{try{return Number(localStorage.getItem(is()))||0}catch{return 0}};async function os(t){let e=L();try{localStorage.setItem(is(),String(JSON.stringify(e).length/Ws))}catch{}let i=await Ht("PUT","/data",{data:e,baseVersion:t.version});le({version:i.version,dirty:!1})}async function U(){if(!(!ot||!St())){if(ae){It=!0;return}ae=!0,ne({state:"syncing"});try{let t=re(),e=await Ht("GET","/data");if(e.version>t.version){let i=L();!t.dirty||(e.data?.savedAt||0)>=(i.savedAt||0)?(Ie(e.data,{remote:!0}),t={version:e.version,dirty:!1},le(t)):(t={version:e.version,dirty:!0},await os(t))}else(t.dirty||e.version===0)&&await os({...t,version:e.version});ne({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?It=!0:ne({state:t.offline?"offline":"error",error:t.message})}finally{ae=!1,It&&(It=!1,setTimeout(U,300))}}}var ls=()=>{document.visibilityState==="visible"&&U()};function Ea(t){return Qs(),ot=t,Nt=lt((e,i)=>{if(i.remote)return;let n=re();n.dirty||le({...n,dirty:!0}),clearTimeout(xt),xt=setTimeout(U,2e3)}),window.addEventListener("online",U),document.addEventListener("visibilitychange",ls),U()}function Qs(){Nt&&Nt(),Nt=null,clearTimeout(xt),window.removeEventListener("online",U),document.removeEventListener("visibilitychange",ls),ot=null,bt={state:"idle",at:0,error:""}}async function Ma(){clearTimeout(xt),ot&&re().dirty&&await U()}function Ia(t){try{localStorage.removeItem(ie(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var _s=()=>{try{sessionStorage.setItem("renuPage","history")}catch{}location.hash="#bot"};function cs({from:t=.7}){let e=rs();if(e<=t)return null;let i=e>=1;return s`<section class="group"><div class=${`card pad data-full ${i?"over":""}`}>
    <b>${i?"Your latest changes aren’t backed up":`Your saved data is ${Math.round(e*100)}% full`}</b>
    <p>${i?"Your saved data has reached its size limit, so new changes are only on this phone for now. Free up space and they’ll back up straight away.":"Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History. Nothing is lost until you choose."}</p>
    <button class="btn sm data-full-btn" onClick=${_s}>Free Up Space</button>
  </div></section>`}var pe=()=>{let t=St()?.user?.id;return t?`novum.activity.${t}`:""};function Gs(){try{let t=JSON.parse(localStorage.getItem(pe())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function hs(t){try{pe()&&localStorage.setItem(pe(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var $s=()=>{let t=Gs();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},T=$s(),vt=new Set,gt=0,ft=null,Lt=new Set,pt=()=>Lt.forEach(t=>t(T));function V(){return ft||(T={...T,refreshing:!0},pt(),ft=(async()=>{try{let t=await We(),e=t.items.filter(i=>!vt.has(i.id));T={...t,items:e,unread:e.filter(i=>!i.read).length,loaded:!0,error:""},gt=Date.now(),hs(T)}catch(t){T={...T,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return T={...T,refreshing:!1},ft=null,pt(),T})(),ft)}function za(){T={items:[],unread:0,loaded:!1},gt=0,ut=null,pt()}function Ha(){T=$s(),gt=0,ut=null,pt()}var ms=45e3,Ot=null,bs=()=>{document.visibilityState==="visible"&&Date.now()-gt>5e3&&V()};function js(){Ot||(Ot=setInterval(()=>{document.visibilityState==="visible"&&V()},ms),document.addEventListener("visibilitychange",bs))}function zs(){clearInterval(Ot),Ot=null,document.removeEventListener("visibilitychange",bs)}function $e(){let[t,e]=g(T);return O(()=>(Lt.add(e),js(),Date.now()-gt>ms&&V(),()=>{Lt.delete(e),Lt.size||zs()}),[]),t}var ut=null,he=!1;function Ua(){let t=$e(),[e,i]=g(null);if(O(()=>{if(!t.loaded||t.error)return;if(ut===null){ut=new Set(t.items.map(l=>l.id));return}let r=t.items.filter(l=>!ut.has(l.id)&&!l.read);t.items.forEach(l=>ut.add(l.id)),r.length&&!he&&(q(12),i({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),O(()=>{if(!e)return;let r=setTimeout(()=>i(null),6e3);return()=>clearTimeout(r)},[e]),!e)return null;let{x:n,more:a}=e;return s`<button class="act-pop" key=${e.at} role="status" onClick=${()=>{q(),i(null),Ss()}}>
    <${nt} a=${n.who.avatar} name=${n.who.firstName} size=${38} />
    <span class="act-pop-t">${ks(n)}${a>0&&s` <span class="muted">and ${a} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),i(null)}}>${p.plus()}</span>
  </button>`}function fs(){let t=$e();return s`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${Ss}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&s`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var ce=(t,e)=>{let i=Math.floor((e-t)/6e4);if(i<1)return"Just now";if(i<60)return`${i}m ago`;let n=Math.floor(i/60);if(n<24)return`${n}h ago`;let a=Math.floor(n/24);return a<7?`${a}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Hs={kind:"water",e:"💧",l:"Watered your garden"},vs=t=>t.data?.kind==="water"?Hs:Qt.find(e=>e.kind===t.data?.kind)||Qt[0],ys={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},gs=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function ws(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:gs(t)?{ic:"pound",c:"#30D158"}:ys[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Us=({x:t})=>{let e=ws(t);return s`<i class="act-kind" style=${`--c:${e.c}`} aria-hidden="true">${p[e.ic]()}</i>`};function ks(t){let e=s`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return s`${e} watered your garden`;let i=vs(t);return s`${e} sent you <i>${i.l.toLowerCase()}</i>`}case"buddy_request":return s`${e} wants to be buddies`;case"buddy_accepted":return s`You and ${e} are now buddies`;case"follow":return s`${e} started following you`;case"follow_request":return s`${e} wants to follow you`;case"follow_accepted":return s`${e} accepted your follow request`;case"sos":return s`${e} was having a craving and asked for support`;case"milestone":return s`${e} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return s`${e}`}}function Ks(t){let e=[...new Map(t.map(i=>[i.who.username,i.who.firstName])).values()];return e.length===1?s`<b>${e[0]}</b>`:e.length===2?s`<b>${e[0]}</b> and <b>${e[1]}</b>`:s`<b>${e[0]}</b>, <b>${e[1]}</b> and ${e.length-2} other${e.length===3?"":"s"}`}function Js(t,e){let i=new Date(e);i.setHours(0,0,0,0);let n=i.getTime();return t>=n?"Today":t>=n-864e5?"Yesterday":t>=n-6*864e5?"This week":"Earlier"}var Vs={cheer:1,follow:1};function Xs(t,e){let i=[];for(let n of t){let a=Js(n.at,e);(!i.length||i[i.length-1].b!==a)&&i.push({b:a,rows:[]}),i[i.length-1].rows.push(n)}for(let n of i){let a=[],r={};for(let l of n.rows)Vs[l.kind]&&n.rows.filter($=>$.kind===l.kind).length>=2?(r[l.kind]||(r[l.kind]={group:!0,kind:l.kind,id:`g:${n.b}:${l.kind}`,items:[],at:l.at},a.push(r[l.kind])),r[l.kind].items.push(l)):a.push(l);n.rows=a}return i}var Zs=t=>t.filter(e=>!e.read).length;function yt(t){T={...T,items:t,unread:Zs(t)},hs(T),pt()}var ds=4500;function Bt(t,e){let i=T.items.filter(l=>t.includes(l.id));if(!i.length)return;t.forEach(l=>vt.add(l)),yt(T.items.filter(l=>!t.includes(l.id)));let n=!1,a=!T.items.length&&t.length>1,r=Math.max(...i.map(l=>l.at));H(e,{ms:ds,action:{label:"Undo",onClick:()=>{n=!0,t.forEach(l=>vt.delete(l)),yt([...T.items,...i].sort((l,$)=>$.at-l.at))}}}),setTimeout(async()=>{if(!n){try{await(a?Jt(null,r):Promise.all(t.map(l=>Jt(l))))}catch(l){t.forEach($=>vt.delete($)),yt([...T.items,...i].sort(($,m)=>m.at-$.at)),H(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>vt.delete(l))}},ds+200)}function ta(){Dt({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{q(15),Bt(T.items.map(t=>t.id),"All cleared")}})}async function de(t){let e=T.items.filter(n=>t.includes(n.id));if(!e.length)return;let i=e.every(n=>n.read);q(10),yt(T.items.map(n=>t.includes(n.id)?{...n,read:!i}:n));try{await Promise.all(t.map(n=>_e(n,i)))}catch(n){yt(T.items.map(a=>t.includes(a.id)?{...a,read:i}:a)),H(n.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var us=88;function ue({onClear:t,onToggle:e,unread:i,children:n}){let[a,r]=g(0),[l,$]=g(!1),[m,d]=g(!1),c=Yt(null),f=Yt(0),y=u=>{f.current=u,r(u)},k=()=>{q(12),d(!0),setTimeout(t,260)},w=()=>{y(0),e()},F=u=>{let v=u.touches[0];c.current={x:v.clientX,y:v.clientY,base:f.current,dir:null}},S=u=>{let v=c.current;if(!v)return;let C=u.touches[0],b=C.clientX-v.x,W=C.clientY-v.y;v.dir||(Math.abs(b)>8&&Math.abs(b)>Math.abs(W)?(v.dir="h",$(!0)):Math.abs(W)>8&&(v.dir="v")),v.dir==="h"&&y(Math.max(-220,Math.min(140,v.base+b)))},o=()=>{let u=c.current;c.current=null,$(!1),!(!u||u.dir!=="h")&&(f.current>70?w():f.current<-160?k():y(f.current<-us/2?-us:0))};return s`<div class="act-swipe ${m?"gone":""} ${a<0||l?"open":""} ${a>0?"right":""}">
    <span class="act-mark ${a>70?"go":""}" aria-hidden="true">${i?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${a<0?0:-1} aria-hidden=${a<0?"false":"true"} onClick=${k}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${m?-420:a}px)`}
      onTouchStart=${F} onTouchMove=${S} onTouchEnd=${o} onTouchCancel=${o}
      onClickCapture=${u=>{f.current&&(u.stopPropagation(),u.preventDefault(),y(0))}}>
      ${n}
    </div>
  </div>`}var ps=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function Ss(){P(t=>s`<${ea} close=${t} />`,{tall:!0})}function ea({close:t}){let e=$e(),i=Y(6e4),[n,a]=g({}),[r,l]=g("all"),[$,m]=g({});O(()=>(he=!0,()=>{he=!1}),[]),O(()=>{V().then(o=>{o.unread&&Qe().then(()=>{T={...T,unread:0},pt()}).catch(()=>{})})},[]);let d=async(o,u,v)=>{q(10);try{await u(),a(C=>({...C,[o.id]:v})),H(v),Mt()}catch(C){H(C.message),C.queued&&a(b=>({...b,[o.id]:"Will send when you’re back online"}))}},c=e.items.filter(o=>r==="all"||ys[o.kind]?.f===r),f=Xs(c,i),y=o=>n[o.id]?s`<div class="act-done">✓ ${n[o.id]}</div>`:o.kind==="sos"&&o.who.buddy?s`<${ee} who=${o.who} small class="act-cheers"
        onSent=${(u,v)=>a(C=>({...C,[o.id]:v?"Will send when you’re back online":`Sent ${u.l.toLowerCase()}`}))} />`:o.kind==="cheer"&&o.who.buddy?s`<button class="act-chip" onClick=${()=>d(o,()=>Ye(o.who.username,"heart"),`Sent a cheer back to ${o.who.firstName}`)}>Send One Back</button>`:(o.kind==="buddy_request"||o.kind==="follow_request")&&o.state&&o.state!=="pending"?o.state==="accepted"?s`<div class="act-done">✓ Accepted</div>`:null:o.kind==="buddy_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(o,()=>Ut(o.who.username,!0),`You and ${o.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(o,()=>Ut(o.who.username,!1),"Declined")}>Decline</button></div>`:o.kind==="follow_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(o,()=>Kt(o.who.username,!0),`${o.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(o,()=>Kt(o.who.username,!1),"Declined")}>Decline</button></div>`:null,k=o=>s`<div class="act-item ${o.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>se(o.who.username)}>
      <${nt} a=${o.who.avatar} name=${o.who.firstName} size=${44} />
      <${Us} x=${o} />
    </button>
    <div class="act-main">
      <div class="act-t">${ks(o)}</div>
      ${y(o)}
    </div>
    <span class="act-side"><span class="act-when">${ce(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,w=o=>{let u=gs(o);return s`<div class="act-ms-card ${u?"money":""} ${o.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>se(o.who.username)}><${nt} a=${o.who.avatar} name=${o.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${o.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ce(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${ws(o).c}`} aria-hidden="true">${u?p.pound():p.medal()}</div>
      <div class="ms-big">${o.data.label}</div>
      <div class="ms-sub">${o.data.quit}</div>
      ${n[o.id]?s`<div class="act-done">✓ ${n[o.id]}</div>`:o.who.buddy&&s`<${ee} who=${o.who} small class="ms-cheers"
          onSent=${(v,C)=>a(b=>({...b,[o.id]:C?"Will send when you’re back online":`Sent ${v.l.toLowerCase()}`}))} />`}
    </div>`},F=o=>{let u=$[o.id],v=o.items.some(b=>!b.read),C=[...new Set(o.items.map(b=>o.kind==="cheer"?vs(b).e:"👤"))].slice(0,3).map(b=>s`<span class="stack-ic">${At(b)}</span>`);return s`<div class="act-group-row">
      <button class="act-item act-stack ${v?"new":""} ${u?"open":""}" aria-expanded=${!!u} onClick=${()=>{q(),m(b=>({...b,[o.id]:!b[o.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(o.items.map(b=>[b.who.username,b])).values()].slice(0,3).map((b,W)=>s`<span class="stack-av" key=${b.id} style=${`z-index:${3-W}`}><${nt} a=${b.who.avatar} name=${b.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Ks(o.items)} ${o.kind==="cheer"?s`sent you ${o.items.length} cheers ${C}`:s`started following you`}</span>
          <span class="act-more">${u?"Hide":`Show all ${o.items.length}`}${p.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ce(o.items[0].at,i)}</span>${v&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${u&&s`<div class="stack-list">${o.items.map(b=>s`<${ue} key=${b.id} unread=${!b.read} onClear=${()=>Bt([b.id],"Cleared")} onToggle=${()=>de([b.id])}>${k(b)}<//>`)}</div>`}
    </div>`},S=o=>o.rows.reduce((u,v)=>u+(v.group?v.items.filter(C=>!C.read).length:v.read?0:1),0);return s`
    <${M} title="Activity"
      left=${e.items.length>0?s`<button class="link act-clear-all" onClick=${ta}>Clear all</button>`:null}
      right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${e.items.length>0&&s`<div class="act-filter"><${j} small options=${ps} value=${r} onChange=${l} /></div>`}
      ${e.error&&e.items.length>0&&s`<div class="act-stale" role="status">
        <span class="act-stale-t">${p.wifiOff()} ${e.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${e.refreshing} onClick=${()=>{q(),V()}}>${e.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${e.loaded?e.error&&e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${p.wifiOff()}</div><b>${e.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${e.refreshing} onClick=${()=>{q(),V()}}>${e.refreshing?"Trying…":"Try Again"}</button></div>`:e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${p.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:c.length===0?s`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${ps.find(o=>o.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:f.map(o=>s`<section class="act-group" key=${o.b}>
          <h3 class="act-gh"><span>${o.b}</span>${S(o)>0&&s`<small>${S(o)} new</small>`}</h3>
          <div class="act-card">
            ${o.rows.map(u=>u.group?s`<${ue} key=${u.id} unread=${u.items.some(v=>!v.read)} onClear=${()=>Bt(u.items.map(v=>v.id),`Cleared ${u.items.length}`)} onToggle=${()=>de(u.items.map(v=>v.id))}>${F(u)}<//>`:s`<${ue} key=${u.id} unread=${!u.read} onClear=${()=>Bt([u.id],"Cleared")} onToggle=${()=>de([u.id])}>${u.kind==="milestone"?w(u):k(u)}<//>`)}
          </div>
        </section>`):s`<${ze} rows=${5} avatar />`}
      ${e.items.length>0&&s`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Pt=t=>{let e=t.trim();return e&&e[0].toUpperCase()+e.slice(1)},me=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],sa=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function Cs({emoji:t,color:e,onEmoji:i,onColor:n}){let a=me.includes(t)?me:[t,...me];return s`<div class="ql">
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${sa.map(r=>s`<button key=${r} role="radio" aria-checked=${r===e} aria-label=${r} class="ql-c ${r===e?"on":""}" style="--c:${r}" onClick=${()=>{q(6),n(r)}}></button>`)}
    </div>
  </div>`}function be(){P(t=>s`<${aa} close=${t} />`,{tall:!0})}function aa({close:t}){let e=L(),i=new Set(e.quits.map(b=>b.kind)),n=wt.filter(b=>b.custom||!i.has(b.kind)),[a,r]=g(null),[l,$]=g(""),[m,d]=g($t(new Date)),[c,f]=g(""),[y,k]=g("month"),[w,F]=g("✨"),[S,o]=g("#5AC8FA"),u=a?qe(a):null,v=a&&m&&(a!=="other"||l.trim()),C=()=>{q(15),Q(b=>b.quits.push({id:a==="other"&&i.has("other")?`other-${kt()}`:a,kind:a,label:a==="other"?Pt(l).slice(0,24):u.label,emoji:a==="other"?w:u.emoji,color:a==="other"?S:u.color,start:m,monthly:jt(parseFloat(c)||0,y),costPer:y,best:0,resets:[]})),t(),H(`${a==="other"?Pt(l):u.label} added`)};return s`
    <${M} title="Add something to quit" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!v} onClick=${C}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${n.map(b=>s`<button class="pick ${a===b.kind?"on":""}" style="--c:${b.color}" onClick=${()=>{q(),r(b.kind)}}>
          <span class="pick-e"><${dt} q=${b} /></span><span class="pick-l">${b.label}</span><span class="pick-tick">${p.check()}</span></button>`)}
      </div>
      ${a&&s`
        <${x} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${a==="other"&&s`<${et} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${b=>$(b.target.value)} /><//>`}
          <${et} label="Quit at"><input type="datetime-local" value=${m} onInput=${b=>d(b.target.value)} /><//>
          <${te} value=${c} per=${y} onValue=${f} onPer=${k} />
        <//>
        ${a==="other"&&s`<${x} header="Icon and colour" footer="You can change these later in Edit details.">
          <${Cs} emoji=${w} color=${S} onEmoji=${F} onColor=${o} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!v} onClick=${C}>Add</button>`}
    </div>`}function fe(t){P(e=>s`<${oa} id=${t} close=${e} />`,{tall:!0})}function na(t){P(e=>s`<${ia} id=${t} close=${e} />`,{tall:!0})}function oa({id:t,close:e}){let[i,n]=g(L());O(()=>lt(n),[]);let a=Y(3e4),r=i.quits.find(w=>w.id===t);if(!r)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let l=D(r,a),$=l/R,m=_(r).getTime()>a,d=qt($),c=Math.max(r.best||0,l),f=G(r,l),y=Math.floor(l%R/36e5),k=(w,F,S)=>s`<button class="qv-act" onClick=${S}><span style=${`--c:${r.color}`}>${w}</span><small>${F}</small></button>`;return s`
    <${M} title=${r.label} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${Ct} pct=${m?0:d.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${m?s`<b>${J(-$)}</b><span>until you start</span>`:s`<b>${Math.floor($)}</b><span>${Math.floor($)===1?"day":"days"} free</span><small>+ ${y} hr${y===1?"":"s"}</small>`}
          </div>
        <//>
        ${!m&&d.next&&s`<p class="qv-next">${J(d.next.days-$)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(c/R)}</b><span>best run</span></div>
        <div><b>${E(f,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&s`<p class="muted center tiny">Saved overall, slips included: <b>${E(Oe(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!m&&k(p.share(),"Share",()=>Et(Ft([r],$,f)))}
        ${K(r)&&k(p.pulse(),"Timeline",()=>ve(t))}
        ${!m&&k(p.undo(),"I slipped",()=>{e(),setTimeout(()=>ye(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>na(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${Me(_(r),{day:"numeric",month:"short"})} · ${Re(r)} · ${Z(r)} min a day</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>
    </div>`}function ia({id:t,close:e}){let n=L().quits.find(I=>I.id===t),[a,r]=g(n?.start||""),[l,$]=g(xe(n)),[m,d]=g(n?.costPer||"month"),[c,f]=g(String(n?Z(n):20)),[y,k]=g(n?.emoji||"✨"),[w,F]=g(n?.color||"#5AC8FA"),[S,o]=g(n?.label||"");if(!n)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let u=$t(mt(new Date,60)),v=n.kind==="other",C=a&&!Number.isNaN(Gt(a).getTime())&&a<=u&&!(parseFloat(l)<0)&&(!v||S.trim()),b=()=>{C&&(q(12),Q(I=>{let B=I.quits.find(rt=>rt.id===t);B.start=a,B.emoji=y,B.color=w,v&&(B.label=Pt(S).slice(0,24)),B.monthly=jt(parseFloat(l)||0,m),B.costPer=m;let A=parseFloat(c);Number.isFinite(A)&&A>=0&&(B.minutes=Math.min(1440,A))}),e())},W=()=>Dt({title:`Remove ${n.label}`,danger:!0,text:`This removes the ${n.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Ge(),Q(I=>{I.quits=I.quits.filter(B=>B.id!==t)}),H(`${n.label} removed`)}});return s`
    <${M} title="Edit details" left=${s`<button class="link" onClick=${e}>Cancel</button>`} right=${s`<button class="link b" disabled=${!C} onClick=${b}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${w}">${y}</span><b>${v&&Pt(S)||n.label}</b></div>
      ${v&&s`<${x} header="Name"><${et} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${S} onInput=${I=>o(I.target.value)} /><//><//>`}
      <${x} header="Icon and colour">
        <${Cs} emoji=${y} color=${w} onEmoji=${k} onColor=${F} />
      <//>
      <${x} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${et} label="Quit at"><input type="datetime-local" value=${a} max=${u} onInput=${I=>r(I.target.value)} /><//>
      <//>
      <${x} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${te} value=${l} per=${m} onValue=${$} onPer=${d} />
      <//>
      <${x} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${_t[n.kind]?` Usually ${_t[n.kind]} minutes for ${n.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${et} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${c} onInput=${I=>f(I.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${W}>Remove ${n.label} from Renuvia</button>
    </div>`}function ve(t){P(e=>s`<${ra} initial=${t} close=${e} />`,{tall:!0})}function ra({initial:t,close:e}){let n=L().quits.filter(c=>K(c)),[a,r]=g(t),l=n.find(c=>c.id===a)||n[0];if(!l)return s`<${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let $=D(l)/36e5,m=K(l)||[],d=c=>c===0?"Before you start":c<1?`${Math.round(c*60)} minutes`:c<48?`${c} hours`:c<336?`${Math.round(c/24)} days`:c<1440?`${Math.round(c/168)} weeks`:c<8760?`${Math.round(c/730)} months`:"1 year";return s`
    <${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${n.length>1&&s`<div class="pad-b"><${j} small=${n.length>3} options=${n.map(c=>({value:c.id,label:c.label}))} value=${l.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${m.map(c=>{let f=$>=c.h;return s`<li class=${f?"done":""}>
            <span class="tl-dot">${f?p.check():""}</span>
            <div class="tl-when">${d(c.h)} · ${c.area}${f?"":s` <em>in ${J((c.h-$)/24)}</em>`}</div>
            <div class="tl-title">${c.title}</div>
            <div class="tl-text">${c.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Te}</p>
    </div>`}function ye(t){P(e=>s`<${la} id=${t} close=${e} />`,{tall:!0})}function la({id:t,close:e}){let i=L(),n=i.quits.filter(A=>_(A)<=new Date),[a,r]=g(t&&n.some(A=>A.id===t)?t:n[0]?.id),[l,$]=g("now"),[m,d]=g($t(new Date)),[c,f]=g([]),[y,k]=g(""),[w,F]=g(null),S=i.quits.find(A=>A.id===a);if(!S)return s`<${M} title="Slipped up" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(w)return s`
    <${M} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">${at("sprout")}</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${S.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(w.best/R)}</b><span>best run (days)</span></div>
        <div><b>${E(w.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(ns,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${e}>I’m Okay</button>
    </div>`;let o=l==="now"?new Date:Gt(m),u=l==="now"||!Number.isNaN(o.getTime())&&o<=new Date&&o>=_(S),v=Math.max(0,(u?o:new Date)-_(S)),C=Math.max(S.best||0,v),b=Be(S)-D(S),W=G(S,b+v),I=A=>{q(6),f(c.includes(A)?c.filter(rt=>rt!==A):[...c,A])},B=()=>{u&&(Le(S.id,{at:o,triggers:c,note:y.trim()}),q(15),F({best:C,life:W}))};return s`
    <${M} title="Slipped up" left=${s`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">${at("heart")}</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${n.length>1&&s`<${x} header="Which one">
        <div class="pad"><${j} options=${n.map(A=>({value:A.id,label:A.label}))} value=${a} onChange=${r} /></div>
      <//>`}
      <${x} header="When" footer=${u?"":s`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${j} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${$} /></div>
        ${l==="earlier"&&s`<${et} label="At"><input type="datetime-local" value=${m} max=${$t(new Date)} onInput=${A=>d(A.target.value)} /><//>`}
      <//>
      <${x} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${De.map(A=>s`<button class="chip big ${c.includes(A)?"on":""}" aria-pressed=${c.includes(A)} onClick=${()=>I(A)}>${A}</button>`)}</div>
      <//>
      <${x} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${y} onInput=${A=>k(A.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>${at("ui:medal")}</span><span>Your best run of <b>${Math.floor(C/R)} day${Math.floor(C/R)===1?"":"s"}</b> stays on record.</span></div>
        ${S.monthly>0&&s`<div><span>${at("piggy-bank")}</span><span>You’ve still saved <b>${E(W,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!u} onClick=${B}>Restart My Counter</button>
    </div>`}var ht=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ge=new Set,we=!1;function ln(){we=!0,ge.forEach(t=>t(!0))}function cn({s:t,go:e}){let[i,n]=g(!t.tourDone||we),[a,r]=g(0),[l,$]=g(null);if(O(()=>{let y=k=>{r(0),n(k)};return ge.add(y),()=>ge.delete(y)},[]),O(()=>{i&&e(ht[a].tab,{quiet:!0})},[i,a]),Ce(()=>{if(!i){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let y=()=>{let k=document.querySelector(`.tabbar .tab[data-tab="${ht[a].tab}"]`);if(k){let w=k.getBoundingClientRect();$(w.left+w.width/2)}};return y(),window.addEventListener("resize",y),()=>{window.removeEventListener("resize",y),document.documentElement.classList.remove("touring")}},[i,a]),!i)return null;let m=ht[a],d=a===ht.length-1,c=()=>{q(15),we=!1,n(!1),e("home",{quiet:!0}),L().tourDone||Q(y=>{y.tourDone=!0})},f=()=>{q(),d?c():r(a+1)};return s`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${f}></div>
    <div class="tour-card" key=${a}>
      <div class="tour-top"><span class="tour-e">${At(m.e)}</span><span class="tour-step">${a+1} of ${ht.length}</span>
        ${!d&&s`<button class="link sm tour-skip" onClick=${c}>Skip</button>`}</div>
      <h3 class="tour-t">${m.t}</h3>
      <p class="tour-d">${m.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${ht.map((y,k)=>s`<i class=${k===a?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${a>0&&s`<button class="btn btn-plain sm" onClick=${()=>{q(),r(a-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${f}>${d?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&s`<i class="tour-arrow" key=${"a"+a} style=${`left:${l}px`}></i>`}
  </div>`}var it=864e5;function As({s:t}){let[e,i]=g(0),n=Ee(t.quits);if(!n.length)return null;let a=new Date,r=Math.floor(Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())/it),l=n[(r*7+e)%n.length];return s`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${e?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{q(),i(e+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${p.sparkle()}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var ca=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function da(t,e,i=Date.now()){let n=i+e*it,a=t.quits.reduce((c,f)=>c+G(f,D(f,i)),0),r=t.quits.reduce((c,f)=>c+G(f,D(f,n)),0),l=[],$=[];for(let c of t.quits){let f=D(c,i),y=D(c,n);for(let w of K(c)||[])w.h*36e5>f&&w.h*36e5<=y&&l.push({q:c,x:w});let k=X.filter(w=>w.days*it>f&&w.days*it<=y).pop();k&&$.push({q:c,m:k,days:Math.floor(y/it)})}let m=[...t.wishlist].sort((c,f)=>c.price-f.price).filter(c=>c.price>a&&c.price<=r),d=Math.max(0,...t.quits.map(c=>Math.floor(D(c,n)/it)));return{at:n,savedNow:a,savedThen:r,gain:r-a,unlocks:l,milestones:$,wishes:m,days:d}}function qs({s:t}){let e=Y(6e4),[i,n]=g(182);if(!t.quits.length)return null;let a=da(t,i,e),r=new Date(a.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=a.unlocks.slice(-4);return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${j} small options=${ca} value=${i} onChange=${n} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${r}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${a.savedThen>0&&s`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${p.pound()}</span>Saved</span><b>${E(a.savedThen,0)}</b><small>+${E(a.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${p.calendar()}</span>Free for</span><b>${a.days} days</b><small>${a.milestones.length?`${a.milestones[a.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&s`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:$,x:m})=>s`<div class="fy-row" key=${$.id+m.h}>
          <span class="fy-dot" style="--c:${$.color}"></span>
          <span class="fy-main"><b>${m.title}</b><span>${m.text}</span></span>
        </div>`)}
        ${a.unlocks.length>l.length&&s`<div class="fy-more">and ${a.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${a.wishes.length>0&&s`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${p.gift()}</span><span>Enough for <b>${a.wishes[a.wishes.length-1].name}</b>${a.wishes.length>1?` and ${a.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function Ts(t,e=Date.now()){let i=t.quits.reduce((a,r)=>a+D(r,e)/it*Z(r),0),n=t.quits.filter(a=>_(a).getTime()<=e).reduce((a,r)=>a+Z(r),0);return{hours:i/60,perDay:n}}var Ds=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Fs(){q(),P(t=>s`<${ua} close=${t} />`)}function ua({close:t}){let e=L(),[i,n]=g(Object.fromEntries(e.quits.map(r=>[r.id,String(Z(r))]))),a=()=>{q(12),Q(r=>{r.quits.forEach(l=>{let $=parseFloat(i[l.id]);Number.isFinite($)&&$>=0&&(l.minutes=Math.min(1440,$))})}),t()};return s`
    <${M} title="Time it took" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" onClick=${a}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${e.quits.map(r=>s`<label class="field" key=${r.id}><span class="field-l">${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${i[r.id]} onInput=${l=>n({...i,[r.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var pa=st(()=>import("./c-U5IX64EI.js"),"openProgress"),ha=st(()=>import("./c-2JVJQZPV.js"),"startWorkout"),$a=st(()=>import("./c-2JVJQZPV.js"),"openLogger"),ma=st(()=>import("./c-TID3XB7X.js"),"openNewYear"),ba=st(()=>import("./c-6J4243T3.js"),"openSos"),Es=st(()=>import("./c-6J4243T3.js"),"openReasons");function ke(t){let e=Date.now(),i=Math.min(...t.map(n=>D(n,e)/R));Et(Ft(t,i,t.reduce((n,a)=>n+G(a,D(a,e)),0)))}function fa(t){let e=Date.now(),i=a=>Math.floor(D(a,e)/R),n=Math.floor(Math.min(...t.map(a=>D(a,e)))/R);P(a=>s`<${M} title="Share a streak" right=${s`<button class="link b" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>s`<button class="row tap" key=${r.id} onClick=${()=>{a(),setTimeout(()=>ke([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${dt} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${i(r)} day${i(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${p.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{a(),setTimeout(()=>ke(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${p.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${n} day${n===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${p.chevron()}</span></button>
      </div>
    </div>`)}function Ms({s:t,go:e}){let i=t.fitness||{},n=i.active,a=f=>Math.max(0,...(i.workouts||[]).filter(y=>y.rid===f.id).map(y=>y.start)),r=[...i.routines||[]].sort((f,y)=>a(f)-a(y))[0],l=(i.workouts||[]).some(f=>tt(new Date(f.start))===tt()),[$,m,d,c]=n?[n.name,"Workout in progress","Resume",$a]:l?["Trained today",r?`Next up: ${r.name}`:"Nice work","Open",()=>e("fitness")]:r?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>ha(r)]:["Start training","Pick a starter plan or log a workout","Go",()=>e("fitness")];return s`<button class="card fx-home tap ${n?"live":""}" onClick=${c}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!n?p.check():p.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${$}</span><span class="row-sub">${m}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}var Is=new Set;function Rn({s:t,go:e}){let i=Y(6e4),n=tt(),a=t.checkins[n],r=t.quits.reduce((h,z)=>h+(z.monthly||0),0),l=new Date(i).getHours(),$=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",m=t.goals.filter(h=>h.type==="habit"),d=t.quits.length>0,c=d&&t.quits.every(h=>h.start===t.quits[0].start),[f,y]=g(null),k=t.quits.find(h=>h.id===f)||t.quits[0],w=k?D(k,i)/R:0,F=Math.ceil((He-i)/R),S=t.quits.filter(h=>K(h)),o=t.quits.filter(h=>D(h,i)>0),u=()=>{q(),o.length===1?ke(o):fa(o)},v=t.letters.some(h=>!h.openedAt&&h.unlock?.type!=="sos"&&Xe(h,t,i)),C=t.events.some(h=>!h.outcome&&h.date>=tt(mt(new Date(i),-3))&&h.date<=tt(mt(new Date(i),3))),b=d?X.find(h=>h.days>w):null,W=b&&b.days-w<=3,I=t.wishlist.some(h=>h.price<=Se(t,i)),B=[{k:"letter",score:v?100:0,show:v,render:()=>s`<${Ze} s=${t} />`},{k:"events",score:C?90:35,show:d&&t.events.some(h=>!h.outcome),render:()=>d&&s`<${as} s=${t} />`},{k:"milestones",score:W?80:20,show:d,render:()=>d&&s`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!c&&s`<${j} small options=${t.quits.map(h=>({value:h.id,label:h.label}))} value=${k.id} onChange=${y} />`}
      </div>
      <div class="badges">
        ${X.map((h,z)=>{let N=w>=h.days,Ys=!N&&(z===0||w>=X[z-1].days);return s`<div class="badge ${N?"got":""} ${Ys?"next":""}">
            <div class="badge-medal">${N?p.check():h.short}</div>
            <div class="badge-l">${h.label}</div>
            <div class="badge-s">${N?"Earned":`in ${J(h.days-w)}`}</div>
          </div>`})}
      </div>
      ${c&&t.quits.length>1&&s`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`},{k:"body",score:60,show:S.length>0,render:()=>s`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${S.map(h=>{let z=D(h,i)/36e5,N=Ue(h,z);return s`<button class="row tap body-row" onClick=${()=>ve(h.id)}>
            <span class="row-ic tinted" style="--c:${h.color}" title=${N.current?N.current.area:"Getting started"}><${Ve} area=${N.current?N.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${N.current?N.current.title:"Just getting started"}</span>
              <span class="row-sub">${N.current?N.current.text:"Your first changes start within hours."}</span>
              ${N.next&&s`<span class="row-next">Next: ${N.next.title.toLowerCase()} in ${J(N.next.h/24-z/24)}</span>`}
            </span>
            <span class="row-chev">${p.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`},{k:"wonback",score:I?75:50,show:d,render:()=>d&&s`<${va} s=${t} monthly=${r} now=${i} />`},{k:"buddies",score:40,show:!0,render:()=>s`<${es} />`},{k:"tip",score:30,show:d,render:()=>d&&s`<${As} s=${t} />`},{k:"future",score:25,show:d,render:()=>d&&s`<${qs} s=${t} />`},{k:"ny",score:F>0&&F<=31?45:10,show:!0,render:()=>F>0?s`
      <button class="card ny-card tap" onClick=${ma}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${F} day${F===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:s`<button class="card ny-card tap" onClick=${pa}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}].filter(h=>h.show),A=[...B].sort((h,z)=>z.score-h.score).slice(0,3),rt=B.filter(h=>!A.includes(h)),[Bs,Os]=g(!1),Ps=()=>Promise.all([Promise.resolve(U()).catch(()=>{}),Mt(),V()]);return s`<${je} title=${s`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(i).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Ae} titleRight=${s`<${fs} />`} onRefresh=${Ps}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>e("profile")}><${nt} a=${t.social?.avatar} name=${Tt()} size=${36} /></button><span>${$}${Tt()?`, ${Tt()}`:""}.</span></p>
    <${ts} />
    <${cs} from=${.999} />

    ${!d&&s`<section class="group first"><h2 class="group-h">Training</h2><${Ms} s=${t} go=${e} /></section>`}

    <section class="group ${d?"first":""}">
      ${o.length?s`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${u}>${p.share()} Share</button></div>`:s`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?s`<div class="stack">
        ${t.quits.map(h=>s`<${wa} key=${h.id} q=${h} />`)}
        ${t.quits.length<wt.length&&s`<${ga} />`}
      </div>`:s`<button class="card add-first tap" onClick=${be}>
        <span class="row-ic" style="background:#3B9BFF">${p.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>e("checkin")}>
        ${a&&a.mood?s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${Fe[a.mood-1].l}</b>
            <span>${t.quits.map(h=>`${h.label} craving ${a[h.id]??"–"}/10`).join(" · ")}</span></span>`:s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${p.chevron()}</span>
      </button>
      ${d&&s`<div class="mt8"><${Ms} s=${t} go=${e} /></div>`}
      ${m.map(h=>s`<div class="mt8" key=${h.id}><${ka} g=${h} /></div>`)}
    </section>

    ${d&&s`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ba}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${Vt} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>ye()}>
          <span class="row-ic tinted" style="--c:#30D158">${p.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ss}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${p.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        ${t.reasons.length>0?s`<button class="sup-why" onClick=${Es}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(i/864e5)%t.reasons.length].text}”</span>
            </button>`:s`<button class="sup-why add" onClick=${Es}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}
    ${A.length>0&&s`<section class="group for-you"><h2 class="group-h">For you today</h2></section>`}
    ${A.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`)}
    ${rt.length>0&&(Bs?rt.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`):s`<button class="see-all" onClick=${()=>{q(),Os(!0)}}>See everything ${p.chevron()}</button>`)}
  <//>`}function va({s:t,monthly:e,now:i}){let n=Ts(t,i);if(!(e>0)&&!n.perDay)return null;let a=n.hours>=10?Math.round(n.hours):n.hours.toFixed(1),r=t.quits.filter($=>$.monthly>0),l=r.length>0&&r.every($=>$.costPer==="week");return s`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${e>0&&s`<button class="wb-col tap" onClick=${Ls}>
          <span class="kicker">${p.pound()} Money</span>
          <${ya} quits=${t.quits} />
          <span class="mc-sub">${l?`${E(e/Ne,0)} a week`:`${E(e,0)} a month`} · ${E(e*12,0)} a year</span>
        </button>`}
        ${n.perDay>0&&s`<button class="wb-col tap" onClick=${Fs}>
          <span class="kicker">${p.clock()} Time</span>
          <div class="mc-big">${a}<small> hrs</small></div>
          <span class="mc-sub">About ${Ds(n.perDay)} a day</span>
        </button>`}
      </div>
      ${e>0&&s`<button class="wb-wish tap" onClick=${Ls}><${Aa} s=${t} /></button>`}
    </div>
  </section>`}function ya({quits:t}){let e=Y(1e3);return s`<div class="mc-big">${E(t.reduce((i,n)=>i+G(n,D(n,e)),0))}</div>`}function ga(){return s`<button class="card quit-card qc-add tap" onClick=${be} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${p.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${p.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function wa({q:t}){let e=Y(1e3),i=_(t).getTime();if(i>e){let{d:f,h:y,m:k}=zt(i-e);return s`<button class="card quit-card tap" onClick=${()=>fe(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${dt} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${f}</b><small>${f===1?"day":"days"}</small></span><span><b>${ct(y)}</b><small>hrs</small></span><span><b>${ct(k)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${_(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let n=D(t,e),{d:a,h:r,m:l,s:$}=zt(n),m=n/R,d=qt(m),c=!!d.prev&&m-d.prev.days<1&&!Is.has(`${t.id}:${d.prev.days}`);return c&&Is.add(`${t.id}:${d.prev.days}`),s`<button class="card quit-card tap" onClick=${()=>fe(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${dt} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&s`<span class="qc-saved">${E(G(t,n))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${a}</b><small>${a===1?"day":"days"}</small></span>
        <span><b>${ct(r)}</b><small>hrs</small></span>
        <span><b>${ct(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ct($)}</b><small>sec</small></span>
      </div>
      <${Ct} pct=${d.pct} size=${70} stroke=${8} color=${t.color} live className=${c?"ring-burst":""}>
        ${d.next?s`<span class="ring-txt" aria-label=${`Next milestone ${Xt[d.next.days]}, ${Zt(d.next.days-m)} to go`}><small>next</small><b>${Xt[d.next.days]}</b><small>in ${Zt(d.next.days-m)}</small></span>`:s`<span class="ring-txt">${at("trophy")}</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${J(d.next.days-m)}`:"Every milestone earned. Legend."}</div>
  </button>`}function ka({g:t}){let e=(t.ticks||[]).includes(tt()),i=Pe(t);return s`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${t.color}`}><${Vt} g=${t} /></span>
    <span class="cc-main"><b>${t.name}</b>
      <span>${i.value>0?`${i.value} ${i.unit} streak`:Ke(t)}</span></span>
    <button class="tick ${e?"on":""}" style="--c:${t.color}" aria-pressed=${e} aria-label=${`Mark ${t.name} done today`}
      onClick=${n=>{n.stopPropagation(),Je(t.id)}}>${p.check()}</button>
  </div>`}var Se=(t,e=Date.now())=>t.quits.reduce((i,n)=>i+G(n,D(n,e)),0),Sa=(t,e=Date.now())=>t.quits.filter(i=>D(i,e)>0).reduce((i,n)=>i+(n.monthly||0),0)*12/52;function Ns(t=""){let e=t.toLowerCase();return/game|console|laptop|computer|pc\b/.test(e)?p.laptop():/phone/.test(e)?p.phone():/earbud|headphone|audio|speaker/.test(e)?p.headphones():/gym|weights|bike|fitness/.test(e)?p.dumbbell():/takeaway|meal|dinner|food|restaurant/.test(e)?p.heart():/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(e)?p.compass():/trainer|shoe|clothes|jacket|outfit/.test(e)?p.person():/gig|festival|ticket|concert|show/.test(e)?p.star():/camera/.test(e)?p.camera():p.gift()}var xs=(t,e,i)=>e>0?new Date(i+t/e*7*R):null,Rs=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function Ca(t,e,i,n,a){let r=Math.max(0,...t.quits.map(m=>D(m,a)))/R,l=[...e].sort((m,d)=>m.price-d.price),$=[];for(let m of X.filter(d=>d.days>r&&d.days>=7).slice(0,5)){let d=i+n*(m.days-r)/7,c=l.findIndex(f=>f.price<=d);c>=0&&($.push({m,w:l[c]}),l.splice(c,1))}return $}function Aa({s:t}){let e=Y(6e4),i=Se(t,e),n=[...t.wishlist].sort((l,$)=>l.price-$.price);if(!n.length)return s`<div class="wish-line add"><span class="wish-ic">${p.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let a=n.filter(l=>l.price<=i),r=n.find(l=>l.price>i);return s`<div class="wish-line">
    ${a.length>0&&s`<div class="wl-got">${p.check()} That’s ${a[a.length-1].name}${a.length>1?` and ${a.length-1} more`:""}</div>`}
    ${r&&s`<div class="wl-next"><span>Next: ${r.name}</span><b>${Math.floor(i/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,i/r.price*100)}%"></i></div>`}
  </div>`}function Ls(){P(t=>s`<${qa} close=${t} />`,{tall:!0})}function qa({close:t}){let[e,i]=g(L());O(()=>lt(i),[]);let n=Y(1e3),a=Se(e,n),r=Sa(e,n),[l,$]=g(""),[m,d]=g(""),c=[...e.wishlist].sort((o,u)=>o.price-u.price),f=new Set(e.wishlist.map(o=>o.name.toLowerCase())),y=o=>{q(10),Q(u=>{u.wishlist.push({id:kt(),emoji:"",name:o.name.trim().slice(0,40),price:+o.price})})},k=l.trim()&&parseFloat(m)>0,w=Ca(e,c,a,r,n),F=c.find(o=>o.price>a),S=c.length?r?F?`At about ${E(r,0)} a week, you’ll have enough for ${F.name.charAt(0).toLowerCase()+F.name.slice(1)} by ${Rs(xs(F.price-a,r,n))}.${w[0]?` At ${w[0].m.label}, treat yourself to ${w[0].w.name.charAt(0).toLowerCase()+w[0].w.name.slice(1)}?`:""}`:"You could buy everything on your list already. Time to add something bigger, or treat yourself.":"Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.":"Add something you’d love, and Renu works out when your savings get you there.";return s`
    <${M} title="What it could buy" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${E(a)}</div>
        ${r>0&&s`<div class="wl-rate">About ${E(r,0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${p.sparkle()} Renu’s take</span><p>${S}</p></div>
      </div>

      ${c.length>0&&s`<${x} header="Saving for">
        ${c.map(o=>{let u=Math.min(1,a/o.price),v=u<1?xs(o.price-a,r,n):null;return s`<div class="row wish-row" key=${o.id}>
            <span class="row-ic ai-ic">${Ns(o.name)}</span>
            <span class="row-main"><span class="row-title">${o.name}</span>
              <span class="row-sub">${u>=1?"You could buy this now":`${E(o.price-a,0)} to go${v?` · ready around ${Rs(v)}`:""}`}</span>
              <span class="wl-bar"><i style="width:${u*100}%"></i></span></span>
            <span class="row-detail">${E(o.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${o.name}`} onClick=${()=>Q(C=>{C.wishlist=C.wishlist.filter(b=>b.id!==o.id)})}>${p.trash()}</button>
          </div>`})}
      <//>`}

      ${w.length>0&&s`<${x} header="Treat yourself at" footer="Renu matched your list to your next milestones, by what you’ll have saved by then.">
        ${w.map(({m:o,w:u})=>s`<div class="row wl-rw" key=${o.days}>
          <span class="row-ic ai-ic">${p.medal()}</span>
          <span class="row-main"><span class="row-title">${o.label}</span><span class="row-sub">${u.name}</span></span>
          <span class="row-detail">${E(u.price,0)}</span>
        </div>`)}
      <//>`}

      <${x} header="Add your own">
        <div class="wish-add">
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${o=>$(o.target.value)} aria-label="What you’d like" />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${m} onInput=${o=>d(o.target.value)} aria-label="Price" /></span>
          <button class="btn sm wl-add" disabled=${!k} onClick=${()=>{y({name:l,price:parseFloat(m)}),$(""),d("")}}>Add</button>
        </div>
      <//>
      ${Wt.some(o=>!f.has(o.name.toLowerCase()))&&s`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${Wt.filter(o=>!f.has(o.name.toLowerCase())).map(o=>s`<button key=${o.name} class="wl-idea" onClick=${()=>y(o)}>
          <span class="wl-idea-ic">${Ns(o.name)}</span><span>${o.name}</span><b>${E(o.price,0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`}export{Da as a,Fa as b,U as c,Ea as d,Qs as e,Ma as f,Ia as g,cs as h,V as i,za as j,Ha as k,$e as l,Ua as m,Ss as n,be as o,fe as p,ve as q,ln as r,cn as s,Rn as t,Se as u,Ls as v};
