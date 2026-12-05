/*r1*/
import{t as cs}from"./c-VZC7CJNS.js";import{y as Ss}from"./c-VIAVFUJH.js";import{e as Mt,j as Nt}from"./c-7UT2C2PS.js";import{c as gs,d as oe,e as ie,o as ws,p as ks}from"./c-2QLDTSGM.js";import{a as ms,b as ae,c as bs,d as fs,f as ne}from"./c-A42OVMQP.js";import{a as ee,h as ds,i as us,j as ps,k as hs,m as ot,s as se,t as It,y as $s}from"./c-UBOLS4GH.js";import{b as rs,c as ls}from"./c-6ZARIJDN.js";import{a as R,b as ct,c as ss,d as X,e as Xt,f as Zt,g as qt,h as Ft,i as as,k as ns,l as os,m as Dt,n as te,t as Et,u as is}from"./c-SL36EOFN.js";import{G as Kt,I as Ke,Y as Jt,ba as Je,c as St,ca as Ve,da as Xe,f as Ut,ga as Vt}from"./c-T3QVEWKF.js";import{a as vs,d as ys}from"./c-JRTPDJQR.js";import{c as At,d as j,e as Tt}from"./c-NHFSODCF.js";import{$ as G,A as Oe,Ca as k,Da as Q,E as jt,Ea as p,F as st,G as at,Ga as Ct,I as Gt,Ia as Y,J as ht,Ja as Ze,K as $t,La as N,Ma as ts,N as Pe,Na as H,O as E,P as kt,Pa as B,R as x,Ra as nt,S as lt,V as W,Va as K,W as Ye,Wa as es,Ya as _,aa as F,b as y,ba as _e,c as P,ca as zt,d as Ne,da as We,e as Wt,ea as Qe,f as s,fa as z,ga as Ht,h as Ie,ha as je,i as et,ia as Ge,j as gt,ja as ze,k as Be,l as Re,m as V,s as Le,sa as He,ua as Ue,v as xe,w as Qt,y as wt}from"./c-ZR2N34PP.js";var de=t=>`renuvia.sync:${t}`,ce=new Set,mt={state:"idle",at:0,error:""},it=null,Lt=null,re=!1,Bt=!1,Rt=null,ue=()=>{try{return JSON.parse(localStorage.getItem(de(it)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},pe=t=>{try{localStorage.setItem(de(it),JSON.stringify(t))}catch{}},le=t=>{mt={...mt,...t},ce.forEach(e=>e(mt))},Va=()=>mt,Xa=t=>(ce.add(t),()=>ce.delete(t)),oa=1e6,As=()=>`renuvia.dataSize:${it}`,Ts=()=>{try{return Number(localStorage.getItem(As()))||0}catch{return 0}};async function Cs(t){let e=x();try{localStorage.setItem(As(),String(JSON.stringify(e).length/oa))}catch{}let o=await Ut("PUT","/data",{data:e,baseVersion:t.version});pe({version:o.version,dirty:!1})}async function J(){if(!(!it||!St())){if(re){Bt=!0;return}re=!0,le({state:"syncing"});try{let t=ue(),e=await Ut("GET","/data");if(e.version>t.version){let o=x();!t.dirty||(e.data?.savedAt||0)>=(o.savedAt||0)?(Ye(e.data,{remote:!0}),t={version:e.version,dirty:!1},pe(t)):(t={version:e.version,dirty:!0},await Cs(t))}else(t.dirty||e.version===0)&&await Cs({...t,version:e.version});le({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Bt=!0:le({state:t.offline?"offline":"error",error:t.message})}finally{re=!1,Bt&&(Bt=!1,setTimeout(J,300))}}}var qs=()=>{document.visibilityState==="visible"&&J()};function Za(t){return ia(),it=t,Rt=lt((e,o)=>{if(o.remote)return;let a=ue();a.dirty||pe({...a,dirty:!0}),clearTimeout(Lt),Lt=setTimeout(J,2e3)}),window.addEventListener("online",J),document.addEventListener("visibilitychange",qs),J()}function ia(){Rt&&Rt(),Rt=null,clearTimeout(Lt),window.removeEventListener("online",J),document.removeEventListener("visibilitychange",qs),it=null,mt={state:"idle",at:0,error:""}}async function tn(){clearTimeout(Lt),it&&ue().dirty&&await J()}function en(t){try{localStorage.removeItem(de(t)),localStorage.removeItem(`renuvia.activity.${t}`)}catch{}}var ra=()=>{try{sessionStorage.setItem("renuPage","history")}catch{}location.hash="#bot"};function Fs({from:t=.7}){let e=Ts();if(e<=t)return null;let o=e>=1;return s`<section class="group"><div class=${`card pad data-full ${o?"over":""}`}>
    <b>${o?"Your latest changes aren’t backed up":`Your saved data is ${Math.round(e*100)}% full`}</b>
    <p>${o?"Your saved data has reached its size limit, so new changes are only on this phone for now. Free up space and they’ll back up straight away.":"Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History. Nothing is lost until you choose."}</p>
    <button class="btn sm data-full-btn" onClick=${ra}>Free Up Space</button>
  </div></section>`}var be=()=>{let t=St()?.user?.id;return t?`renuvia.activity.${t}`:""};function la(){try{let t=JSON.parse(localStorage.getItem(be())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function Ns(t){try{be()&&localStorage.setItem(be(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var Is=()=>{let t=la();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},q=Is(),ft=new Set,yt=0,bt=null,Ot=new Set,ut=()=>Ot.forEach(t=>t(q));function Z(){return bt||(q={...q,refreshing:!0},ut(),bt=(async()=>{try{let t=await Je(),e=t.items.filter(o=>!ft.has(o.id));q={...t,items:e,unread:e.filter(o=>!o.read).length,loaded:!0,error:""},yt=Date.now(),Ns(q)}catch(t){q={...q,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return q={...q,refreshing:!1},bt=null,ut(),q})(),bt)}function bn(){q={items:[],unread:0,loaded:!1},yt=0,dt=null,ut()}function fn(){q=Is(),yt=0,dt=null,ut()}var Bs=45e3,Yt=null,Rs=()=>{document.visibilityState==="visible"&&Date.now()-yt>5e3&&Z()};function ca(){Yt||(Yt=setInterval(()=>{document.visibilityState==="visible"&&Z()},Bs),document.addEventListener("visibilitychange",Rs))}function da(){clearInterval(Yt),Yt=null,document.removeEventListener("visibilitychange",Rs)}function ve(){let[t,e]=y(q);return P(()=>(Ot.add(e),ca(),Date.now()-yt>Bs&&Z(),()=>{Ot.delete(e),Ot.size||da()}),[]),t}var dt=null,fe=!1;function vn(){let t=ve(),[e,o]=y(null);if(P(()=>{if(!t.loaded||t.error)return;if(dt===null){dt=new Set(t.items.map(l=>l.id));return}let r=t.items.filter(l=>!dt.has(l.id)&&!l.read);t.items.forEach(l=>dt.add(l.id)),r.length&&!fe&&(k(12),o({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),P(()=>{if(!e)return;let r=setTimeout(()=>o(null),6e3);return()=>clearTimeout(r)},[e]),!e)return null;let{x:a,more:n}=e;return s`<button class="act-pop" key=${e.at} role="status" onClick=${()=>{k(),o(null),_s()}}>
    <${ot} a=${a.who.avatar} name=${a.who.firstName} size=${38} />
    <span class="act-pop-t">${Ys(a)}${n>0&&s` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),o(null)}}>${p.plus()}</span>
  </button>`}function Ls(){let t=ve();return s`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${_s}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&s`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var he=(t,e)=>{let o=Math.floor((e-t)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let a=Math.floor(o/60);if(a<24)return`${a}h ago`;let n=Math.floor(a/24);return n<7?`${n}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},ua={kind:"water",e:"💧",l:"Watered your garden"},ye=t=>t.data?.kind==="water"?ua:wt.find(e=>e.kind===t.data?.kind)||wt[0],xs={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"},challenge_invite:{ic:"star",c:"#A26BFF",f:"buddies"},challenge_accepted:{ic:"check",c:"#30D158",f:"buddies"},challenge_tick:{ic:"heart",c:"#5AC8FA",f:"buddies"},challenge_done:{ic:"medal",c:"#FFB340",f:"buddies"}},Os=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function Ps(t){if(t.kind==="cheer"&&t.data?.kind==="water")return{ic:"droplet",c:"#5AC8FA"};if(t.kind==="cheer"){let e=ye(t);return{line:e.ic,c:e.c,dark:!0}}return Os(t)?{ic:"pound",c:"#30D158"}:xs[t.kind]||{ic:"bell",c:"#3B9BFF"}}var pa=({x:t})=>{let e=Ps(t);return s`<i class=${`act-kind ${e.dark?"dark":""}`} style=${`--c:${e.c}`} aria-hidden="true">${e.line?j(e.line):p[e.ic]()}</i>`};function Ys(t){let e=s`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return s`${e} watered your garden`;let o=ye(t);return s`${e} sent you <i class="cheer-word" style=${`--c:${o.c}`}>${o.l.toLowerCase()}</i>`}case"buddy_request":return s`${e} wants to be buddies`;case"buddy_accepted":return s`You and ${e} are now buddies`;case"follow":return s`${e} started following you`;case"follow_request":return s`${e} wants to follow you`;case"follow_accepted":return s`${e} accepted your follow request`;case"sos":return s`${e} was having a craving and asked for support`;case"milestone":return s`${e} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;case"challenge_invite":return s`${e} challenged you to stay quit together for <b class="act-hl">${t.data.days} days</b>`;case"challenge_accepted":return s`${e} accepted your <b class="act-hl">${t.data.days}-day</b> challenge`;case"challenge_tick":return s`${e} stayed quit today: day ${t.data.n} of ${t.data.days}`;case"challenge_done":return s`You and ${e} finished your <b class="act-hl">${t.data.days}-day</b> challenge`;default:return s`${e}`}}function ha(t){let e=[...new Map(t.map(o=>[o.who.username,o.who.firstName])).values()];return e.length===1?s`<b>${e[0]}</b>`:e.length===2?s`<b>${e[0]}</b> and <b>${e[1]}</b>`:s`<b>${e[0]}</b>, <b>${e[1]}</b> and ${e.length-2} other${e.length===3?"":"s"}`}function $a(t,e){let o=new Date(e);o.setHours(0,0,0,0);let a=o.getTime();return t>=a?"Today":t>=a-864e5?"Yesterday":t>=a-6*864e5?"This week":"Earlier"}var ma={cheer:1,follow:1};function ba(t,e){let o=[];for(let a of t){let n=$a(a.at,e);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(a)}for(let a of o){let n=[],r={};for(let l of a.rows)ma[l.kind]&&a.rows.filter($=>$.kind===l.kind).length>=2?(r[l.kind]||(r[l.kind]={group:!0,kind:l.kind,id:`g:${a.b}:${l.kind}`,items:[],at:l.at},n.push(r[l.kind])),r[l.kind].items.push(l)):n.push(l);a.rows=n}return o}var fa=t=>t.filter(e=>!e.read).length;function vt(t){q={...q,items:t,unread:fa(t)},Ns(q),ut()}var Ds=4500;function Pt(t,e){let o=q.items.filter(l=>t.includes(l.id));if(!o.length)return;t.forEach(l=>ft.add(l)),vt(q.items.filter(l=>!t.includes(l.id)));let a=!1,n=!q.items.length&&t.length>1,r=Math.max(...o.map(l=>l.at));K(e,{ms:Ds,action:{label:"Undo",onClick:()=>{a=!0,t.forEach(l=>ft.delete(l)),vt([...q.items,...o].sort((l,$)=>$.at-l.at))}}}),setTimeout(async()=>{if(!a){try{await(n?Vt(null,r):Promise.all(t.map(l=>Vt(l))))}catch(l){t.forEach($=>ft.delete($)),vt([...q.items,...o].sort(($,b)=>b.at-$.at)),K(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>ft.delete(l))}},Ds+200)}function va(){Dt({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{k(15),Pt(q.items.map(t=>t.id),"All cleared")}})}async function $e(t){let e=q.items.filter(a=>t.includes(a.id));if(!e.length)return;let o=e.every(a=>a.read);k(10),vt(q.items.map(a=>t.includes(a.id)?{...a,read:!o}:a));try{await Promise.all(t.map(a=>Xe(a,o)))}catch(a){vt(q.items.map(n=>t.includes(n.id)?{...n,read:o}:n)),K(a.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Es=88;function me({onClear:t,onToggle:e,unread:o,children:a}){let[n,r]=y(0),[l,$]=y(!1),[b,d]=y(!1),c=Wt(null),v=Wt(0),g=u=>{v.current=u,r(u)},S=()=>{k(12),d(!0),setTimeout(t,260)},w=()=>{g(0),e()},D=u=>{let f=u.touches[0];c.current={x:f.clientX,y:f.clientY,base:v.current,dir:null}},C=u=>{let f=c.current;if(!f)return;let A=u.touches[0],m=A.clientX-f.x,L=A.clientY-f.y;f.dir||(Math.abs(m)>8&&Math.abs(m)>Math.abs(L)?(f.dir="h",$(!0)):Math.abs(L)>8&&(f.dir="v")),f.dir==="h"&&g(Math.max(-220,Math.min(140,f.base+m)))},i=()=>{let u=c.current;c.current=null,$(!1),!(!u||u.dir!=="h")&&(v.current>70?w():v.current<-160?S():g(v.current<-Es/2?-Es:0))};return s`<div class="act-swipe ${b?"gone":""} ${n<0||l?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${S}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${b?-420:n}px)`}
      onTouchStart=${D} onTouchMove=${C} onTouchEnd=${i} onTouchCancel=${i}
      onClickCapture=${u=>{v.current&&(u.stopPropagation(),u.preventDefault(),g(0))}}>
      ${a}
    </div>
  </div>`}var Ms=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function _s(){Y(t=>s`<${ya} close=${t} />`,{tall:!0})}function ya({close:t}){let e=ve(),o=Q(6e4),[a,n]=y({}),[r,l]=y("all"),[$,b]=y({});P(()=>(fe=!0,()=>{fe=!1}),[]),P(()=>{Z().then(i=>{i.unread&&Ve().then(()=>{q={...q,unread:0},ut()}).catch(()=>{})})},[]);let d=async(i,u,f)=>{k(10);try{await u(),n(A=>({...A,[i.id]:f})),K(f),It()}catch(A){K(A.message),A.queued&&n(m=>({...m,[i.id]:"Will send when you’re back online"}))}},c=e.items.filter(i=>r==="all"||xs[i.kind]?.f===r),v=ba(c,o),g=i=>a[i.id]?s`<div class="act-done">✓ ${a[i.id]}</div>`:i.kind==="sos"&&i.who.buddy?s`<${ee} who=${i.who} small class="act-cheers"
        onSent=${(u,f)=>n(A=>({...A,[i.id]:f?"Will send when you’re back online":`Sent ${u.l.toLowerCase()}`}))} />`:i.kind==="cheer"&&i.who.buddy?s`<button class="act-chip" onClick=${()=>d(i,()=>Ke(i.who.username,"heart"),`Sent a cheer back to ${i.who.firstName}`)}>Send One Back</button>`:(i.kind==="buddy_request"||i.kind==="follow_request")&&i.state&&i.state!=="pending"?i.state==="accepted"?s`<div class="act-done">✓ Accepted</div>`:null:i.kind==="buddy_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(i,()=>Kt(i.who.username,!0),`You and ${i.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(i,()=>Kt(i.who.username,!1),"Declined")}>Decline</button></div>`:i.kind==="follow_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(i,()=>Jt(i.who.username,!0),`${i.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(i,()=>Jt(i.who.username,!1),"Declined")}>Decline</button></div>`:null,S=i=>s`<div class="act-item ${i.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${i.who.firstName}’s profile`} onClick=${()=>se(i.who.username)}>
      <${ot} a=${i.who.avatar} name=${i.who.firstName} size=${44} />
      <${pa} x=${i} />
    </button>
    <div class="act-main">
      <div class="act-t">${Ys(i)}</div>
      ${g(i)}
    </div>
    <span class="act-side"><span class="act-when">${he(i.at,o)}</span>${!i.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,w=i=>{let u=Os(i);return s`<div class="act-ms-card ${u?"money":""} ${i.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${i.who.firstName}’s profile`} onClick=${()=>se(i.who.username)}><${ot} a=${i.who.avatar} name=${i.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${i.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${he(i.at,o)}</span>${!i.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${Ps(i).c}`} aria-hidden="true">${u?p.pound():p.medal()}</div>
      <div class="ms-big">${i.data.label}</div>
      <div class="ms-sub">${i.data.quit}</div>
      ${a[i.id]?s`<div class="act-done">✓ ${a[i.id]}</div>`:i.who.buddy&&s`<${ee} who=${i.who} small class="ms-cheers"
          onSent=${(f,A)=>n(m=>({...m,[i.id]:A?"Will send when you’re back online":`Sent ${f.l.toLowerCase()}`}))} />`}
    </div>`},D=i=>{let u=$[i.id],f=i.items.some(m=>!m.read),A=[...new Set(i.items.map(m=>i.kind==="cheer"?ye(m).kind:"👤"))].slice(0,3).map(m=>{let L=wt.find(M=>M.kind===m);return L?s`<span class="stack-ic" style=${`color:${L.c}`}>${j(L.ic)}</span>`:s`<span class="stack-ic">${Tt(m==="water"?"💧":m)}</span>`});return s`<div class="act-group-row">
      <button class="act-item act-stack ${f?"new":""} ${u?"open":""}" aria-expanded=${!!u} onClick=${()=>{k(),b(m=>({...m,[i.id]:!m[i.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(i.items.map(m=>[m.who.username,m])).values()].slice(0,3).map((m,L)=>s`<span class="stack-av" key=${m.id} style=${`z-index:${3-L}`}><${ot} a=${m.who.avatar} name=${m.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${ha(i.items)} ${i.kind==="cheer"?s`sent you ${i.items.length} cheers ${A}`:s`started following you`}</span>
          <span class="act-more">${u?"Hide":`Show all ${i.items.length}`}${p.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${he(i.items[0].at,o)}</span>${f&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${u&&s`<div class="stack-list">${i.items.map(m=>s`<${me} key=${m.id} unread=${!m.read} onClear=${()=>Pt([m.id],"Cleared")} onToggle=${()=>$e([m.id])}>${S(m)}<//>`)}</div>`}
    </div>`},C=i=>i.rows.reduce((u,f)=>u+(f.group?f.items.filter(A=>!A.read).length:f.read?0:1),0);return s`
    <${N} title="Activity"
      left=${e.items.length>0?s`<button class="link act-clear-all" onClick=${va}>Clear all</button>`:null}
      right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${e.items.length>0&&s`<div class="act-filter"><${H} small options=${Ms} value=${r} onChange=${l} /></div>`}
      ${e.error&&e.items.length>0&&s`<div class="act-stale" role="status">
        <span class="act-stale-t">${p.wifiOff()} ${e.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${e.refreshing} onClick=${()=>{k(),Z()}}>${e.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${e.loaded?e.error&&e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${p.wifiOff()}</div><b>${e.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${e.refreshing} onClick=${()=>{k(),Z()}}>${e.refreshing?"Trying…":"Try Again"}</button></div>`:e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${p.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:c.length===0?s`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${Ms.find(i=>i.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:v.map(i=>s`<section class="act-group" key=${i.b}>
          <h3 class="act-gh"><span>${i.b}</span>${C(i)>0&&s`<small>${C(i)} new</small>`}</h3>
          <div class="act-card">
            ${i.rows.map(u=>u.group?s`<${me} key=${u.id} unread=${u.items.some(f=>!f.read)} onClear=${()=>Pt(u.items.map(f=>f.id),`Cleared ${u.items.length}`)} onToggle=${()=>$e(u.items.map(f=>f.id))}>${D(u)}<//>`:s`<${me} key=${u.id} unread=${!u.read} onClear=${()=>Pt([u.id],"Cleared")} onToggle=${()=>$e([u.id])}>${u.kind==="milestone"?w(u):S(u)}<//>`)}
          </div>
        </section>`):s`<${es} rows=${5} avatar />`}
      ${e.items.length>0&&s`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var ga=_(()=>import("./c-NVGQRKH6.js"),"openSos"),_t=t=>{let e=t.trim();return e&&e[0].toUpperCase()+e.slice(1)},ge=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],wa=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function Ws({emoji:t,color:e,onEmoji:o,onColor:a}){let n=ge.includes(t)?ge:[t,...ge];return s`<div class="ql">
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${wa.map(r=>s`<button key=${r} role="radio" aria-checked=${r===e} aria-label=${r} class="ql-c ${r===e?"on":""}" style="--c:${r}" onClick=${()=>{k(6),a(r)}}></button>`)}
    </div>
  </div>`}function we(){Y(t=>s`<${ka} close=${t} />`,{tall:!0})}function ka({close:t}){let e=x(),o=new Set(e.quits.map(m=>m.kind)),a=gt.filter(m=>m.custom||!o.has(m.kind)),[n,r]=y(null),[l,$]=y(""),[b,d]=y(ht(new Date)),[c,v]=y(""),[g,S]=y("month"),[w,D]=y("✨"),[C,i]=y("#5AC8FA"),u=n?Be(n):null,f=n&&b&&(n!=="other"||l.trim()),A=()=>{k(15),W(m=>m.quits.push({id:n==="other"&&o.has("other")?`other-${kt()}`:n,kind:n,label:n==="other"?_t(l).slice(0,24):u.label,emoji:n==="other"?w:u.emoji,color:n==="other"?C:u.color,start:b,monthly:zt(parseFloat(c)||0,g),costPer:g,best:0,resets:[]})),t(),K(`${n==="other"?_t(l):u.label} added`)};return s`
    <${N} title="Add something to quit" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!f} onClick=${A}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${a.map(m=>s`<button class="pick ${n===m.kind?"on":""}" style="--c:${m.color}" onClick=${()=>{k(),r(m.kind)}}>
          <span class="pick-e" aria-hidden="true">${m.emoji}</span><span class="pick-l">${m.label}</span><span class="pick-tick">${p.check()}</span></button>`)}
      </div>
      ${n&&s`
        <${B} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${n==="other"&&s`<${nt} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${m=>$(m.target.value)} /><//>`}
          <${nt} label="Quit at"><input type="datetime-local" value=${b} onInput=${m=>d(m.target.value)} /><//>
          <${te} value=${c} per=${g} onValue=${v} onPer=${S} />
        <//>
        ${n==="other"&&s`<${B} header="Icon and colour" footer="You can change these later in Edit details.">
          <${Ws} emoji=${w} color=${C} onEmoji=${D} onColor=${i} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!f} onClick=${A}>Add</button>`}
    </div>`}function ke(t){Y(e=>s`<${Ca} id=${t} close=${e} />`,{tall:!0})}function Sa(t){Y(e=>s`<${Aa} id=${t} close=${e} />`,{tall:!0})}function Ca({id:t,close:e}){let[o,a]=y(x());P(()=>lt(a),[]);let n=Q(3e4),r=o.quits.find(w=>w.id===t);if(!r)return s`<${N} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let l=F(r,n),$=l/R,b=G(r).getTime()>n,d=qt($),c=Math.max(r.best||0,l),v=z(r,l),g=Math.floor(l%R/36e5),S=(w,D,C)=>s`<button class="qv-act" onClick=${C}><span style=${`--c:${r.color}`}>${w}</span><small>${D}</small></button>`;return s`
    <${N} title=${r.label} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${Ct} pct=${b?0:d.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${b?s`<b>${X(-$)}</b><span>until you start</span>`:s`<b>${Math.floor($)}</b><span>${Math.floor($)===1?"day":"days"} free</span><small>+ ${g} hr${g===1?"":"s"}</small>`}
          </div>
        <//>
        ${!b&&d.next&&s`<p class="qv-next">${X(d.next.days-$)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(c/R)}</b><span>best run</span></div>
        <div><b>${E(v,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&s`<p class="muted center tiny">Saved overall, slips included: <b>${E(ze(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!b&&S(p.share(),"Share",()=>Nt(Mt([r],$,v)))}
        ${V(r)&&S(p.pulse(),"Timeline",()=>Se(t))}
        ${!b&&S(p.undo(),"I slipped",()=>{e(),setTimeout(()=>Ce(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>Sa(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${Pe(G(r),{day:"numeric",month:"short"})} · ${Qe(r)} · ${st(r)} min a day</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>
    </div>`}function Aa({id:t,close:e}){let a=x().quits.find(M=>M.id===t),[n,r]=y(a?.start||""),[l,$]=y(We(a)),[b,d]=y(a?.costPer||"month"),[c,v]=y(String(a?st(a):20)),[g,S]=y(a?.emoji||"✨"),[w,D]=y(a?.color||"#5AC8FA"),[C,i]=y(a?.label||"");if(!a)return s`<${N} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let u=ht($t(new Date,60)),f=a.kind==="other",A=n&&!Number.isNaN(Gt(n).getTime())&&n<=u&&!(parseFloat(l)<0)&&(!f||C.trim()),m=()=>{A&&(k(12),W(M=>{let O=M.quits.find(tt=>tt.id===t);O.start=n,O.emoji=g,O.color=w,f&&(O.label=_t(C).slice(0,24)),O.monthly=zt(parseFloat(l)||0,b),O.costPer=b;let T=parseFloat(c);Number.isFinite(T)&&T>=0&&(O.minutes=Math.min(1440,T))}),e())},L=()=>Dt({title:`Remove ${a.label}`,danger:!0,text:`This removes the ${a.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Ze(),W(M=>{M.quits=M.quits.filter(O=>O.id!==t)}),K(`${a.label} removed`)}});return s`
    <${N} title="Edit details" left=${s`<button class="link" onClick=${e}>Cancel</button>`} right=${s`<button class="link b" disabled=${!A} onClick=${m}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${w}">${g}</span><b>${f&&_t(C)||a.label}</b></div>
      ${f&&s`<${B} header="Name"><${nt} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${C} onInput=${M=>i(M.target.value)} /><//><//>`}
      <${B} header="Icon and colour">
        <${Ws} emoji=${g} color=${w} onEmoji=${S} onColor=${D} />
      <//>
      <${B} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${nt} label="Quit at"><input type="datetime-local" value=${n} max=${u} onInput=${M=>r(M.target.value)} /><//>
      <//>
      <${B} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${te} value=${l} per=${b} onValue=${$} onPer=${d} />
      <//>
      <${B} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${jt[a.kind]?` Usually ${jt[a.kind]} minutes for ${a.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${nt} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${c} onInput=${M=>v(M.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${L}>Remove ${a.label} from Renuvia</button>
    </div>`}function Se(t){Y(e=>s`<${Ta} initial=${t} close=${e} />`,{tall:!0})}function Ta({initial:t,close:e}){let a=x().quits.filter(c=>V(c)),[n,r]=y(t),l=a.find(c=>c.id===n)||a[0];if(!l)return s`<${N} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let $=F(l)/36e5,b=V(l)||[],d=c=>c===0?"Before you start":c<1?`${Math.round(c*60)} minutes`:c<48?`${c} hours`:c<336?`${Math.round(c/24)} days`:c<1440?`${Math.round(c/168)} weeks`:c<8760?`${Math.round(c/730)} months`:"1 year";return s`
    <${N} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a.length>1&&s`<div class="pad-b"><${H} small=${a.length>3} options=${a.map(c=>({value:c.id,label:c.label}))} value=${l.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${b.map(c=>{let v=$>=c.h;return s`<li class=${v?"done":""}>
            <span class="tl-dot">${v?p.check():""}</span>
            <div class="tl-when">${d(c.h)} · ${c.area}${v?"":s` <em>in ${X((c.h-$)/24)}</em>`}</div>
            <div class="tl-title">${c.title}</div>
            <div class="tl-text">${c.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Re}</p>
    </div>`}function Ce(t){Y(e=>s`<${qa} id=${t} close=${e} />`,{tall:!0})}function qa({id:t,close:e}){let o=x(),a=o.quits.filter(T=>G(T)<=new Date),[n,r]=y(t&&a.some(T=>T.id===t)?t:a[0]?.id),[l,$]=y("now"),[b,d]=y(ht(new Date)),[c,v]=y([]),[g,S]=y(""),[w,D]=y(null),C=o.quits.find(T=>T.id===n);if(!C)return s`<${N} title="Slipped up" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(w)return s`
    <${N} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">${j("sprout")}</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${C.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(w.best/R)}</b><span>best run (days)</span></div>
        <div><b>${E(w.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(ga,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${e}>I’m Okay</button>
    </div>`;let i=l==="now"?new Date:Gt(b),u=l==="now"||!Number.isNaN(i.getTime())&&i<=new Date&&i>=G(C),f=Math.max(0,(u?i:new Date)-G(C)),A=Math.max(C.best||0,f),m=Ge(C)-F(C),L=z(C,m+f),M=T=>{k(6),v(c.includes(T)?c.filter(tt=>tt!==T):[...c,T])},O=()=>{u&&(je(C.id,{at:i,triggers:c,note:g.trim()}),k(15),D({best:A,life:L}))};return s`
    <${N} title="Slipped up" left=${s`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">${j("heart")}</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${a.length>1&&s`<${B} header="Which one">
        <div class="pad"><${H} options=${a.map(T=>({value:T.id,label:T.label}))} value=${n} onChange=${r} /></div>
      <//>`}
      <${B} header="When" footer=${u?"":s`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${$} /></div>
        ${l==="earlier"&&s`<${nt} label="At"><input type="datetime-local" value=${b} max=${ht(new Date)} onInput=${T=>d(T.target.value)} /><//>`}
      <//>
      <${B} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Le.map(T=>s`<button class="chip big ${c.includes(T)?"on":""}" aria-pressed=${c.includes(T)} onClick=${()=>M(T)}>${T}</button>`)}</div>
      <//>
      <${B} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${g} onInput=${T=>S(T.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>${j("ui:medal")}</span><span>Your best run of <b>${Math.floor(A/R)} day${Math.floor(A/R)===1?"":"s"}</b> stays on record.</span></div>
        ${C.monthly>0&&s`<div><span>${j("piggy-bank")}</span><span>You’ve still saved <b>${E(L,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!u} onClick=${O}>Restart My Counter</button>
    </div>`}var pt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],Ae=new Set,Te=!1;function En(){Te=!0,Ae.forEach(t=>t(!0))}function Mn({s:t,go:e}){let[o,a]=y(!t.tourDone||Te),[n,r]=y(0),[l,$]=y(null);if(P(()=>{let g=S=>{r(0),a(S)};return Ae.add(g),()=>Ae.delete(g)},[]),P(()=>{o&&e(pt[n].tab,{quiet:!0})},[o,n]),Ne(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let g=()=>{let S=document.querySelector(`.tabbar .tab[data-tab="${pt[n].tab}"]`);if(S){let w=S.getBoundingClientRect();$(w.left+w.width/2)}};return g(),window.addEventListener("resize",g),()=>{window.removeEventListener("resize",g),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let b=pt[n],d=n===pt.length-1,c=()=>{k(15),Te=!1,a(!1),e("home",{quiet:!0}),x().tourDone||W(g=>{g.tourDone=!0})},v=()=>{k(),d?c():r(n+1)};return s`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${v}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${Tt(b.e)}</span><span class="tour-step">${n+1} of ${pt.length}</span>
        ${!d&&s`<button class="link sm tour-skip" onClick=${c}>Skip</button>`}</div>
      <h3 class="tour-t">${b.t}</h3>
      <p class="tour-d">${b.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${pt.map((g,S)=>s`<i class=${S===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&s`<button class="btn btn-plain sm" onClick=${()=>{k(),r(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${v}>${d?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&s`<i class="tour-arrow" key=${"a"+n} style=${`left:${l}px`}></i>`}
  </div>`}var rt=864e5;function Qs({s:t}){let[e,o]=y(0),a=Oe(t.quits);if(!a.length)return null;let n=new Date,r=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/rt),l=a[(r*7+e)%a.length];return s`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${e?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{k(),o(e+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${p.sparkle()}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var Fa=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Da(t,e,o=Date.now()){let a=o+e*rt,n=t.quits.reduce((c,v)=>c+z(v,F(v,o)),0),r=t.quits.reduce((c,v)=>c+z(v,F(v,a)),0),l=[],$=[];for(let c of t.quits){let v=F(c,o),g=F(c,a);for(let w of V(c)||[])w.h*36e5>v&&w.h*36e5<=g&&l.push({q:c,x:w});let S=et.filter(w=>w.days*rt>v&&w.days*rt<=g).pop();S&&$.push({q:c,m:S,days:Math.floor(g/rt)})}let b=[...t.wishlist].sort((c,v)=>c.price-v.price).filter(c=>c.price>n&&c.price<=r),d=Math.max(0,...t.quits.map(c=>Math.floor(F(c,a)/rt)));return{at:a,savedNow:n,savedThen:r,gain:r-n,unlocks:l,milestones:$,wishes:b,days:d}}function js({s:t}){let e=Q(6e4),[o,a]=y(182);if(!t.quits.length)return null;let n=Da(t,o,e),r=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=n.unlocks.slice(-4);return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${Fa} value=${o} onChange=${a} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${r}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&s`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${p.pound()}</span>Saved</span><b>${E(n.savedThen,0)}</b><small>+${E(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${p.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&s`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:$,x:b})=>s`<div class="fy-row" key=${$.id+b.h}>
          <span class="fy-dot" style="--c:${$.color}"></span>
          <span class="fy-main"><b>${b.title}</b><span>${b.text}</span></span>
        </div>`)}
        ${n.unlocks.length>l.length&&s`<div class="fy-more">and ${n.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&s`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${p.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function Gs(t,e=Date.now()){let o=t.quits.reduce((n,r)=>n+F(r,e)/rt*st(r),0),a=t.quits.filter(n=>G(n).getTime()<=e).reduce((n,r)=>n+st(r),0);return{hours:o/60,perDay:a}}var zs=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Hs(){k(),Y(t=>s`<${Ea} close=${t} />`)}function Ea({close:t}){let e=x(),[o,a]=y(Object.fromEntries(e.quits.map(r=>[r.id,String(st(r))]))),n=()=>{k(12),W(r=>{r.quits.forEach(l=>{let $=parseFloat(o[l.id]);Number.isFinite($)&&$>=0&&(l.minutes=Math.min(1440,$))})}),t()};return s`
    <${N} title="Time it took" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${e.quits.map(r=>s`<label class="field" key=${r.id}><span class="field-l">${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[r.id]} onInput=${l=>a({...o,[r.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Ma=_(()=>import("./c-LJI6RFWM.js"),"openProgress"),Na=_(()=>import("./c-6GUSVSGY.js"),"startWorkout"),Ia=_(()=>import("./c-6GUSVSGY.js"),"openLogger"),Ba=_(()=>import("./c-HGYGOKTM.js"),"openNewYear"),Ra=_(()=>import("./c-NVGQRKH6.js"),"openSos"),qe=_(()=>import("./c-NVGQRKH6.js"),"openReasons"),Fe=_(()=>import("./c-YTUIJX5A.js"),"openNudges"),La=_(()=>import("./c-YTUIJX5A.js"),"tick");function De(t){let e=Date.now(),o=Math.min(...t.map(a=>F(a,e)/R));Nt(Mt(t,o,t.reduce((a,n)=>a+z(n,F(n,e)),0)))}function xa(t){let e=Date.now(),o=n=>Math.floor(F(n,e)/R),a=Math.floor(Math.min(...t.map(n=>F(n,e)))/R);Y(n=>s`<${N} title="Share a streak" right=${s`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>s`<button class="row tap" key=${r.id} onClick=${()=>{n(),setTimeout(()=>De([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${Et} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${o(r)} day${o(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${p.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>De(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${p.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${a} day${a===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${p.chevron()}</span></button>
      </div>
    </div>`)}function Us({s:t,go:e}){let o=t.fitness||{},a=o.active,n=ws(t),r=n?.r,l=n&&!n.today?ks(n.k,Date.now(),!0):"Up next",$=(o.workouts||[]).some(g=>at(new Date(g.start))===at()),[b,d,c,v]=a?[a.name,"Workout in progress","Resume",Ia]:$?["Trained today",r?`Next: ${r.name}${n.today?"":` · ${l}`}`:"Nice work","Open",()=>e("fitness")]:r&&n.today?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>Na(r)]:r?[r.name,`Rest day today · ${l}`,"Open",()=>e("fitness")]:["Start training","Pick a starter plan or log a workout","Go",()=>e("fitness")];return s`<button class="card fx-home tap ${a?"live":""}" onClick=${v}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${$&&!a?p.check():p.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${b}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${c}</span>
  </button>`}var Ks=new Set;function ro({s:t,go:e}){let o=Q(6e4),a=at(),n=t.checkins[a],r=t.quits.reduce((h,U)=>h+(U.monthly||0),0),l=new Date(o).getHours(),$=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",b=t.goals.filter(h=>h.type==="habit"&&He(h,a)),d=t.quits.length>0,c=d&&t.quits.every(h=>h.start===t.quits[0].start),[v,g]=y(null),S=t.quits.find(h=>h.id===v)||t.quits[0],w=S?F(S,o)/R:0,D=Math.ceil((ss-o)/R),C=t.quits.filter(h=>V(h)),i=t.quits.filter(h=>F(h,o)>0),u=()=>{k(),i.length===1?De(i):xa(i)},f=t.letters.some(h=>!h.openedAt&&h.unlock?.type!=="sos"&&rs(h,t,o)),A=t.events.some(h=>!h.outcome&&h.date>=at($t(new Date(o),-3))&&h.date<=at($t(new Date(o),3))),m=d?et.find(h=>h.days>w):null,L=m&&m.days-w<=3,M=t.wishlist.some(h=>h.price<=Ee(t,o)),O=us(),T=[{k:"challenges",score:ps(O),show:O.length>0,render:()=>s`<${hs} />`},{k:"letter",score:f?100:0,show:f,render:()=>s`<${ls} s=${t} />`},{k:"events",score:A?90:35,show:d&&t.events.some(h=>!h.outcome),render:()=>d&&s`<${ys} s=${t} />`},{k:"milestones",score:L?80:20,show:d,render:()=>d&&s`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!c&&s`<${H} small options=${t.quits.map(h=>({value:h.id,label:h.label}))} value=${S.id} onChange=${g} />`}
      </div>
      <div class="badges">
        ${et.map((h,U)=>{let I=w>=h.days,na=!I&&(U===0||w>=et[U-1].days);return s`<div class="badge ${I?"got":""} ${na?"next":""}">
            <div class="badge-medal">${I?p.check():h.short}</div>
            <div class="badge-l">${h.label}</div>
            <div class="badge-s">${I?"Earned":`in ${X(h.days-w)}`}</div>
          </div>`})}
      </div>
      ${c&&t.quits.length>1&&s`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`},{k:"body",score:60,show:C.length>0,render:()=>s`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${C.map(h=>{let U=F(h,o)/36e5,I=as(h,U);return s`<button class="row tap body-row" onClick=${()=>Se(h.id)}>
            <span class="row-ic tinted" style="--c:${h.color}" title=${I.current?I.current.area:"Getting started"}><${is} area=${I.current?I.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${I.current?I.current.title:"Just getting started"}</span>
              <span class="row-sub">${I.current?I.current.text:"Your first changes start within hours."}</span>
              ${I.next&&s`<span class="row-next">Next: ${I.next.title.toLowerCase()} in ${X(I.next.h/24-U/24)}</span>`}
            </span>
            <span class="row-chev">${p.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`},{k:"wonback",score:M?75:50,show:d,render:()=>d&&s`<${Oa} s=${t} monthly=${r} now=${o} />`},{k:"buddies",score:40,show:!0,render:()=>s`<${$s} />`},{k:"tip",score:30,show:d,render:()=>d&&s`<${Qs} s=${t} />`},{k:"future",score:25,show:d,render:()=>d&&s`<${js} s=${t} />`},{k:"ny",score:D>0&&D<=31?45:10,show:!0,render:()=>D>0?s`
      <button class="card ny-card tap" onClick=${Ba}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${D} day${D===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:s`<button class="card ny-card tap" onClick=${Ma}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}].filter(h=>h.show),tt=[...T].sort((h,U)=>U.score-h.score).slice(0,3),Me=T.filter(h=>!tt.includes(h)),[ea,sa]=y(!1),aa=()=>Promise.all([Promise.resolve(J()).catch(()=>{}),It(),Z(),ds()]);return s`<${ts} title=${s`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Ie} titleRight=${s`<${Ls} />`} onRefresh=${aa}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>e("profile")}><${ot} a=${t.social?.avatar} name=${Ft()} size=${36} /></button><span>${$}${Ft()?`, ${Ft()}`:""}.</span></p>
    <${cs} />
    <${Ss} />
    <${Fs} from=${.999} />

    ${!d&&s`<section class="group first"><h2 class="group-h">Training</h2><${Us} s=${t} go=${e} /><${ta} s=${t} /></section>`}

    <section class="group ${d?"first":""}">
      ${i.length?s`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${u}>${p.share()} Share</button></div>`:s`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?s`<div class="stack">
        ${t.quits.map(h=>s`<${_a} key=${h.id} q=${h} />`)}
        ${t.quits.length<gt.length&&s`<${Ya} />`}
      </div>`:s`<button class="card add-first tap" onClick=${we}>
        <span class="row-ic" style="background:#3B9BFF">${p.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>`}
    </section>

    <${Ka} s=${t} go=${e} />

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>e("checkin")}>
        ${n&&n.mood?s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${xe[n.mood-1].l}</b>
            <span>${t.quits.map(h=>`${h.label} craving ${n[h.id]??"–"}/10`).join(" · ")}</span></span>`:s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${p.chevron()}</span>
      </button>
      ${d&&s`<div class="mt8"><${Us} s=${t} go=${e} /><${ta} s=${t} /></div>`}
      ${b.map(h=>s`<div class="mt8" key=${h.id}><${Wa} g=${h} /></div>`)}
    </section>

    ${d&&s`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${Ra}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${At} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Ce()}>
          <span class="row-ic tinted" style="--c:#30D158">${p.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${vs}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${p.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        ${t.reasons.length>0?s`<button class="sup-why" onClick=${qe}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(o/864e5)%t.reasons.length].text}”</span>
            </button>`:s`<button class="sup-why add" onClick=${qe}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}
    ${tt.length>0&&s`<section class="group for-you"><h2 class="group-h">For you today</h2></section>`}
    ${tt.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`)}
    ${Me.length>0&&(ea?Me.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`):s`<button class="see-all" onClick=${()=>{k(),sa(!0)}}>See everything ${p.chevron()}</button>`)}
  <//>`}function Oa({s:t,monthly:e,now:o}){let a=Gs(t,o);if(!(e>0)&&!a.perDay)return null;let n=a.hours>=10?Math.round(a.hours):a.hours.toFixed(1),r=t.quits.filter($=>$.monthly>0),l=r.length>0&&r.every($=>$.costPer==="week");return s`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${e>0&&s`<button class="wb-col tap" onClick=${Zs}>
          <span class="kicker">${p.pound()} Money</span>
          <${Pa} quits=${t.quits} />
          <span class="mc-sub">${l?`${E(e/_e,0)} a week`:`${E(e,0)} a month`} · ${E(e*12,0)} a year</span>
        </button>`}
        ${a.perDay>0&&s`<button class="wb-col tap" onClick=${Hs}>
          <span class="kicker">${p.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${zs(a.perDay)} a day</span>
        </button>`}
      </div>
      ${e>0&&s`<button class="wb-wish tap" onClick=${Zs}><${Ga} s=${t} /></button>`}
    </div>
  </section>`}function Pa({quits:t}){let e=Q(1e3);return s`<div class="mc-big">${E(t.reduce((o,a)=>o+z(a,F(a,e)),0))}</div>`}function Ya(){return s`<button class="card quit-card qc-add tap" onClick=${we} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${p.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${p.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function _a({q:t}){let e=Q(1e3),o=G(t).getTime();if(o>e){let{d:v,h:g,m:S}=Ht(o-e);return s`<button class="card quit-card tap" onClick=${()=>ke(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Et} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${v}</b><small>${v===1?"day":"days"}</small></span><span><b>${ct(g)}</b><small>hrs</small></span><span><b>${ct(S)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${G(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let a=F(t,e),{d:n,h:r,m:l,s:$}=Ht(a),b=a/R,d=qt(b),c=!!d.prev&&b-d.prev.days<1&&!Ks.has(`${t.id}:${d.prev.days}`);return c&&Ks.add(`${t.id}:${d.prev.days}`),s`<button class="card quit-card tap" onClick=${()=>ke(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Et} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&s`<span class="qc-saved">${E(z(t,a))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ct(r)}</b><small>hrs</small></span>
        <span><b>${ct(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ct($)}</b><small>sec</small></span>
      </div>
      <${Ct} pct=${d.pct} size=${70} stroke=${8} color=${t.color} live className=${c?"ring-burst":""}>
        ${d.next?s`<span class="ring-txt" aria-label=${`Next milestone ${Xt[d.next.days]}, ${Zt(d.next.days-b)} to go`}><small>next</small><b>${Xt[d.next.days]}</b><small>in ${Zt(d.next.days-b)}</small></span>`:s`<span class="ring-txt">${j("trophy")}</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${X(d.next.days-b)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Wa({g:t}){let e=(t.ticks||[]).includes(at()),o=Ue(t);return ms(t)?s`<div class="card checkin-card habit-card tap" role="button" tabindex="0" onClick=${()=>{k(),ne(t.id)}}>
    <span class="row-ic tinted cc-ic" style=${`--c:${t.color}`}><${At} g=${t} /></span>
    <span class="cc-main"><b>${t.name}</b>
      <span>${e?`Done · ${ae(t)}`:ae(t)}</span><${fs} g=${t} /></span>
    ${e?s`<button class="tick on" style="--c:${t.color}" aria-label=${`${t.name} done today. Change the amount`} onClick=${a=>{a.stopPropagation(),ne(t.id)}}>${p.check()}</button>`:s`<${bs} g=${t} />`}
  </div>`:s`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${t.color}`}><${At} g=${t} /></span>
    <span class="cc-main"><b>${t.name}</b>
      <span>${o.value>0?`${o.value} ${o.unit} streak`:ns(t)}</span></span>
    <button class="tick ${e?"on":""}" style="--c:${t.color}" aria-pressed=${e} aria-label=${`Mark ${t.name} done today`}
      onClick=${a=>{a.stopPropagation(),os(t.id)}}>${p.check()}</button>
  </div>`}var Ee=(t,e=Date.now())=>t.quits.reduce((o,a)=>o+z(a,F(a,e)),0),Qa=(t,e=Date.now())=>t.quits.filter(o=>F(o,e)>0).reduce((o,a)=>o+(a.monthly||0),0)*12/52;function Js(t=""){let e=t.toLowerCase();return/game|console|laptop|computer|pc\b/.test(e)?p.laptop():/phone/.test(e)?p.phone():/earbud|headphone|audio|speaker/.test(e)?p.headphones():/gym|weights|bike|fitness/.test(e)?p.dumbbell():/takeaway|meal|dinner|food|restaurant/.test(e)?p.heart():/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(e)?p.compass():/trainer|shoe|clothes|jacket|outfit/.test(e)?p.person():/gig|festival|ticket|concert|show/.test(e)?p.star():/camera/.test(e)?p.camera():p.gift()}var Vs=(t,e,o)=>e>0?new Date(o+t/e*7*R):null,Xs=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function ja(t,e,o,a,n){let r=Math.max(0,...t.quits.map(b=>F(b,n)))/R,l=[...e].sort((b,d)=>b.price-d.price),$=[];for(let b of et.filter(d=>d.days>r&&d.days>=7).slice(0,5)){let d=o+a*(b.days-r)/7,c=l.findIndex(v=>v.price<=d);c>=0&&($.push({m:b,w:l[c]}),l.splice(c,1))}return $}function Ga({s:t}){let e=Q(6e4),o=Ee(t,e),a=[...t.wishlist].sort((l,$)=>l.price-$.price);if(!a.length)return s`<div class="wish-line add"><span class="wish-ic">${p.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=a.filter(l=>l.price<=o),r=a.find(l=>l.price>o);return s`<div class="wish-line">
    ${n.length>0&&s`<div class="wl-got">${p.check()} That’s ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${r&&s`<div class="wl-next"><span>Next: ${r.name}</span><b>${Math.floor(o/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/r.price*100)}%"></i></div>`}
  </div>`}function Zs(){Y(t=>s`<${za} close=${t} />`,{tall:!0})}function za({close:t}){let[e,o]=y(x());P(()=>lt(o),[]);let a=Q(1e3),n=Ee(e,a),r=Qa(e,a),[l,$]=y(""),[b,d]=y(""),c=[...e.wishlist].sort((i,u)=>i.price-u.price),v=new Set(e.wishlist.map(i=>i.name.toLowerCase())),g=i=>{k(10),W(u=>{u.wishlist.push({id:kt(),emoji:"",name:i.name.trim().slice(0,40),price:+i.price})})},S=l.trim()&&parseFloat(b)>0,w=ja(e,c,n,r,a),D=c.find(i=>i.price>n),C=c.length?r?D?`At about ${E(r,0)} a week, you’ll have enough for ${D.name.charAt(0).toLowerCase()+D.name.slice(1)} by ${Xs(Vs(D.price-n,r,a))}.${w[0]?` At ${w[0].m.label}, treat yourself to ${w[0].w.name.charAt(0).toLowerCase()+w[0].w.name.slice(1)}?`:""}`:"You could buy everything on your list already. Time to add something bigger, or treat yourself.":"Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.":"Add something you’d love, and Renu works out when your savings get you there.";return s`
    <${N} title="What it could buy" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${E(n)}</div>
        ${r>0&&s`<div class="wl-rate">About ${E(r,0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${p.sparkle()} Renu’s take</span><p>${C}</p></div>
      </div>

      ${c.length>0&&s`<${B} header="Saving for">
        ${c.map(i=>{let u=Math.min(1,n/i.price),f=u<1?Vs(i.price-n,r,a):null;return s`<div class="row wish-row" key=${i.id}>
            <span class="row-ic ai-ic">${Js(i.name)}</span>
            <span class="row-main"><span class="row-title">${i.name}</span>
              <span class="row-sub">${u>=1?"You could buy this now":`${E(i.price-n,0)} to go${f?` · ready around ${Xs(f)}`:""}`}</span>
              <span class="wl-bar"><i style="width:${u*100}%"></i></span></span>
            <span class="row-detail">${E(i.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${i.name}`} onClick=${()=>W(A=>{A.wishlist=A.wishlist.filter(m=>m.id!==i.id)})}>${p.trash()}</button>
          </div>`})}
      <//>`}

      ${w.length>0&&s`<${B} header="Treat yourself at" footer="Renu matched your list to your next milestones, by what you’ll have saved by then.">
        ${w.map(({m:i,w:u})=>s`<div class="row wl-rw" key=${i.days}>
          <span class="row-ic ai-ic">${p.medal()}</span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${u.name}</span></span>
          <span class="row-detail">${E(u.price,0)}</span>
        </div>`)}
      <//>`}

      <${B} header="Add your own">
        <div class="wish-add">
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${i=>$(i.target.value)} aria-label="What you’d like" />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${b} onInput=${i=>d(i.target.value)} aria-label="Price" /></span>
          <button class="btn sm wl-add" disabled=${!S} onClick=${()=>{g({name:l,price:parseFloat(b)}),$(""),d("")}}>Add</button>
        </div>
      <//>
      ${Qt.some(i=>!v.has(i.name.toLowerCase()))&&s`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${Qt.filter(i=>!v.has(i.name.toLowerCase())).map(i=>s`<button key=${i.name} class="wl-idea" onClick=${()=>g(i)}>
          <span class="wl-idea-ic">${Js(i.name)}</span><span>${i.name}</span><b>${E(i.price,0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`}function ta({s:t}){let e=(t.fitness.nudges||[]).filter(a=>gs(a));if(!e.length)return null;let o=e.reduce((a,n)=>a+oe(n)-ie(n),0);return s`<div class="card list mt8 home-nudges">
    <div class="home-nudges-h"><span>${o?`Nudges · ${o} left today`:"Nudges · all done today"}</span><button class="link sm" onClick=${()=>{k(),Fe()}}>See All</button></div>
    ${e.slice(0,3).map(a=>{let n=oe(a),r=ie(a),l=r>=n;return s`<div class=${`row nudge-row ${l?"full":""}`} key=${a.id}>
        <button class="nudge-main" onClick=${()=>{k(),Fe()}}>
          <span class="row-ic tinted" style="--c:#5AC8FA">${j(a.icon)}</span>
          <span class="row-main"><span class="row-title">${a.name}</span><span class="row-sub">${l?"Done for today":n>1?`${r} of ${n}`:"To do"}</span></span>
        </button>
        <button class=${`nudge-tick ${l?"on":""}`} aria-label=${l?`${a.name} done. Tap to undo one`:`Tick off ${a.name}`} onClick=${()=>La(a.id,l?-1:1)}>
          ${l||n===1?p.check():s`<span class="nudge-frac">${r}/${n}</span>`}
        </button>
      </div>`})}
  </div>`}var Ha=_(()=>import("./c-BF6TIBO2.js"),"openBodyEditor"),Ua=_(()=>import("./c-5J55KEJZ.js"),"openProgrammes");function Ka({s:t}){if(!t.setupShort||t.setupCardDone)return null;let e=[!t.reasons.length&&{k:"why",t:"Add your reasons",d:"Renuvia shows them when cravings hit",ic:"heart",go:qe},!t.profile.heightCm&&{k:"body",t:"Add your height and weight",d:"For BMI and tracking changes",ic:"ui:scale",go:Ha},!t.fitness.routines.length&&!t.fitness.workouts.length&&{k:"train",t:"Pick a starter training plan",d:"It’ll be waiting in Fitness",ic:"dumbbell",go:Ua},!(t.fitness.nudges||[]).length&&{k:"nudge",t:"Add a nudge",d:"Like a protein shake twice a day",ic:"ui:bell",go:Fe}].filter(Boolean);return e.length?s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Finish setting up</h2><button class="link sm" onClick=${()=>{k(),W(a=>{a.setupCardDone=!0})}}>Not Now</button></div>
    <div class="card list">${e.map(a=>s`<button class="row tap" key=${a.k} onClick=${()=>{k(),a.go()}}>
      <span class="row-ic ai-ic">${j(a.ic)}</span>
      <span class="row-main"><span class="row-title">${a.t}</span><span class="row-sub">${a.d}</span></span>
      <span class="row-chev">${p.chevron()}</span></button>`)}</div>
  </section>`:null}export{Va as a,Xa as b,J as c,Za as d,ia as e,tn as f,en as g,Fs as h,Z as i,bn as j,fn as k,ve as l,vn as m,_s as n,we as o,ke as p,Se as q,En as r,Mn as s,ro as t,Ee as u,Zs as v};
