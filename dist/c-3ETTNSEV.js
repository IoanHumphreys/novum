/*r1*/
import{t as ss}from"./c-ID2X5AML.js";import{d as Dt,i as Et}from"./c-5YJLIH4T.js";import{d as ds}from"./c-QD3UMN7X.js";import{a as ee,h as as,i as ns,j as os,k as is,m as ot,s as se,t as Mt,y as rs}from"./c-AAZZYFL5.js";import{b as ts,c as es}from"./c-UB2E4KFU.js";import{a as R,b as ct,c as Ke,d as X,e as Xt,f as Zt,g as qt,h as Ft,i as Je,k as Ve,l as Xe,m as Tt,n as te,t as dt,u as Ze}from"./c-MWIL5OKP.js";import{F as Ut,H as We,X as Kt,aa as Qe,ba as Ge,c as St,ca as je,f as Ht,fa as Jt}from"./c-IJ7JMKLI.js";import{a as ls,d as cs}from"./c-UXT45HOQ.js";import{c as Vt,d as V,e as At}from"./c-KBJUBNKJ.js";import{$ as Q,A as Ie,Aa as S,Ba as _,Ca as p,E as Qt,Ea as Ct,F as st,G as at,Ga as O,Ha as ze,I as Gt,J as $t,Ja as M,K as mt,Ka as He,La as j,N as Ne,Na as B,O as E,P as kt,Pa as nt,R as L,S as lt,Ta as H,Ua as Ue,V as Y,W as Be,Wa as U,aa as T,b as g,ba as Re,c as P,ca as jt,d as qe,da as Le,e as Yt,ea as xe,f as s,fa as G,ga as zt,h as Fe,ha as Pe,i as et,ia as Oe,j as wt,ja as Ye,k as Te,l as De,m as J,s as Ee,sa as _e,v as Me,w as _t,y as Wt}from"./c-HIKTREUN.js";var ie=t=>`novum.sync:${t}`,oe=new Set,bt={state:"idle",at:0,error:""},it=null,Bt=null,ae=!1,It=!1,Nt=null,re=()=>{try{return JSON.parse(localStorage.getItem(ie(it)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},le=t=>{try{localStorage.setItem(ie(it),JSON.stringify(t))}catch{}},ne=t=>{bt={...bt,...t},oe.forEach(e=>e(bt))},La=()=>bt,xa=t=>(oe.add(t),()=>oe.delete(t)),zs=1e6,ps=()=>`renuvia.dataSize:${it}`,hs=()=>{try{return Number(localStorage.getItem(ps()))||0}catch{return 0}};async function us(t){let e=L();try{localStorage.setItem(ps(),String(JSON.stringify(e).length/zs))}catch{}let i=await Ht("PUT","/data",{data:e,baseVersion:t.version});le({version:i.version,dirty:!1})}async function K(){if(!(!it||!St())){if(ae){It=!0;return}ae=!0,ne({state:"syncing"});try{let t=re(),e=await Ht("GET","/data");if(e.version>t.version){let i=L();!t.dirty||(e.data?.savedAt||0)>=(i.savedAt||0)?(Be(e.data,{remote:!0}),t={version:e.version,dirty:!1},le(t)):(t={version:e.version,dirty:!0},await us(t))}else(t.dirty||e.version===0)&&await us({...t,version:e.version});ne({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?It=!0:ne({state:t.offline?"offline":"error",error:t.message})}finally{ae=!1,It&&(It=!1,setTimeout(K,300))}}}var $s=()=>{document.visibilityState==="visible"&&K()};function Pa(t){return Hs(),it=t,Nt=lt((e,i)=>{if(i.remote)return;let a=re();a.dirty||le({...a,dirty:!0}),clearTimeout(Bt),Bt=setTimeout(K,2e3)}),window.addEventListener("online",K),document.addEventListener("visibilitychange",$s),K()}function Hs(){Nt&&Nt(),Nt=null,clearTimeout(Bt),window.removeEventListener("online",K),document.removeEventListener("visibilitychange",$s),it=null,bt={state:"idle",at:0,error:""}}async function Oa(){clearTimeout(Bt),it&&re().dirty&&await K()}function Ya(t){try{localStorage.removeItem(ie(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var Us=()=>{try{sessionStorage.setItem("renuPage","history")}catch{}location.hash="#bot"};function ms({from:t=.7}){let e=hs();if(e<=t)return null;let i=e>=1;return s`<section class="group"><div class=${`card pad data-full ${i?"over":""}`}>
    <b>${i?"Your latest changes aren’t backed up":`Your saved data is ${Math.round(e*100)}% full`}</b>
    <p>${i?"Your saved data has reached its size limit, so new changes are only on this phone for now. Free up space and they’ll back up straight away.":"Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History. Nothing is lost until you choose."}</p>
    <button class="btn sm data-full-btn" onClick=${Us}>Free Up Space</button>
  </div></section>`}var pe=()=>{let t=St()?.user?.id;return t?`novum.activity.${t}`:""};function Ks(){try{let t=JSON.parse(localStorage.getItem(pe())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function ys(t){try{pe()&&localStorage.setItem(pe(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var gs=()=>{let t=Ks();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},F=gs(),vt=new Set,gt=0,ft=null,Lt=new Set,pt=()=>Lt.forEach(t=>t(F));function Z(){return ft||(F={...F,refreshing:!0},pt(),ft=(async()=>{try{let t=await Qe(),e=t.items.filter(i=>!vt.has(i.id));F={...t,items:e,unread:e.filter(i=>!i.read).length,loaded:!0,error:""},gt=Date.now(),ys(F)}catch(t){F={...F,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return F={...F,refreshing:!1},ft=null,pt(),F})(),ft)}function tn(){F={items:[],unread:0,loaded:!1},gt=0,ut=null,pt()}function en(){F=gs(),gt=0,ut=null,pt()}var ws=45e3,Pt=null,ks=()=>{document.visibilityState==="visible"&&Date.now()-gt>5e3&&Z()};function Js(){Pt||(Pt=setInterval(()=>{document.visibilityState==="visible"&&Z()},ws),document.addEventListener("visibilitychange",ks))}function Vs(){clearInterval(Pt),Pt=null,document.removeEventListener("visibilitychange",ks)}function $e(){let[t,e]=g(F);return P(()=>(Lt.add(e),Js(),Date.now()-gt>ws&&Z(),()=>{Lt.delete(e),Lt.size||Vs()}),[]),t}var ut=null,he=!1;function sn(){let t=$e(),[e,i]=g(null);if(P(()=>{if(!t.loaded||t.error)return;if(ut===null){ut=new Set(t.items.map(l=>l.id));return}let r=t.items.filter(l=>!ut.has(l.id)&&!l.read);t.items.forEach(l=>ut.add(l.id)),r.length&&!he&&(S(12),i({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),P(()=>{if(!e)return;let r=setTimeout(()=>i(null),6e3);return()=>clearTimeout(r)},[e]),!e)return null;let{x:a,more:n}=e;return s`<button class="act-pop" key=${e.at} role="status" onClick=${()=>{S(),i(null),Ds()}}>
    <${ot} a=${a.who.avatar} name=${a.who.firstName} size=${38} />
    <span class="act-pop-t">${Ts(a)}${n>0&&s` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),i(null)}}>${p.plus()}</span>
  </button>`}function Ss(){let t=$e();return s`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${Ds}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&s`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var ce=(t,e)=>{let i=Math.floor((e-t)/6e4);if(i<1)return"Just now";if(i<60)return`${i}m ago`;let a=Math.floor(i/60);if(a<24)return`${a}h ago`;let n=Math.floor(a/24);return n<7?`${n}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Xs={kind:"water",e:"💧",l:"Watered your garden"},Cs=t=>t.data?.kind==="water"?Xs:Wt.find(e=>e.kind===t.data?.kind)||Wt[0],As={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"},challenge_invite:{ic:"star",c:"#A26BFF",f:"buddies"},challenge_accepted:{ic:"check",c:"#30D158",f:"buddies"},challenge_tick:{ic:"heart",c:"#5AC8FA",f:"buddies"},challenge_done:{ic:"medal",c:"#FFB340",f:"buddies"}},qs=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function Fs(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:qs(t)?{ic:"pound",c:"#30D158"}:As[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Zs=({x:t})=>{let e=Fs(t);return s`<i class="act-kind" style=${`--c:${e.c}`} aria-hidden="true">${p[e.ic]()}</i>`};function Ts(t){let e=s`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return s`${e} watered your garden`;let i=Cs(t);return s`${e} sent you <i>${i.l.toLowerCase()}</i>`}case"buddy_request":return s`${e} wants to be buddies`;case"buddy_accepted":return s`You and ${e} are now buddies`;case"follow":return s`${e} started following you`;case"follow_request":return s`${e} wants to follow you`;case"follow_accepted":return s`${e} accepted your follow request`;case"sos":return s`${e} was having a craving and asked for support`;case"milestone":return s`${e} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;case"challenge_invite":return s`${e} challenged you to stay quit together for <b class="act-hl">${t.data.days} days</b>`;case"challenge_accepted":return s`${e} accepted your <b class="act-hl">${t.data.days}-day</b> challenge`;case"challenge_tick":return s`${e} stayed quit today: day ${t.data.n} of ${t.data.days}`;case"challenge_done":return s`You and ${e} finished your <b class="act-hl">${t.data.days}-day</b> challenge`;default:return s`${e}`}}function ta(t){let e=[...new Map(t.map(i=>[i.who.username,i.who.firstName])).values()];return e.length===1?s`<b>${e[0]}</b>`:e.length===2?s`<b>${e[0]}</b> and <b>${e[1]}</b>`:s`<b>${e[0]}</b>, <b>${e[1]}</b> and ${e.length-2} other${e.length===3?"":"s"}`}function ea(t,e){let i=new Date(e);i.setHours(0,0,0,0);let a=i.getTime();return t>=a?"Today":t>=a-864e5?"Yesterday":t>=a-6*864e5?"This week":"Earlier"}var sa={cheer:1,follow:1};function aa(t,e){let i=[];for(let a of t){let n=ea(a.at,e);(!i.length||i[i.length-1].b!==n)&&i.push({b:n,rows:[]}),i[i.length-1].rows.push(a)}for(let a of i){let n=[],r={};for(let l of a.rows)sa[l.kind]&&a.rows.filter($=>$.kind===l.kind).length>=2?(r[l.kind]||(r[l.kind]={group:!0,kind:l.kind,id:`g:${a.b}:${l.kind}`,items:[],at:l.at},n.push(r[l.kind])),r[l.kind].items.push(l)):n.push(l);a.rows=n}return i}var na=t=>t.filter(e=>!e.read).length;function yt(t){F={...F,items:t,unread:na(t)},ys(F),pt()}var bs=4500;function xt(t,e){let i=F.items.filter(l=>t.includes(l.id));if(!i.length)return;t.forEach(l=>vt.add(l)),yt(F.items.filter(l=>!t.includes(l.id)));let a=!1,n=!F.items.length&&t.length>1,r=Math.max(...i.map(l=>l.at));H(e,{ms:bs,action:{label:"Undo",onClick:()=>{a=!0,t.forEach(l=>vt.delete(l)),yt([...F.items,...i].sort((l,$)=>$.at-l.at))}}}),setTimeout(async()=>{if(!a){try{await(n?Jt(null,r):Promise.all(t.map(l=>Jt(l))))}catch(l){t.forEach($=>vt.delete($)),yt([...F.items,...i].sort(($,m)=>m.at-$.at)),H(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>vt.delete(l))}},bs+200)}function oa(){Tt({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{S(15),xt(F.items.map(t=>t.id),"All cleared")}})}async function de(t){let e=F.items.filter(a=>t.includes(a.id));if(!e.length)return;let i=e.every(a=>a.read);S(10),yt(F.items.map(a=>t.includes(a.id)?{...a,read:!i}:a));try{await Promise.all(t.map(a=>je(a,i)))}catch(a){yt(F.items.map(n=>t.includes(n.id)?{...n,read:i}:n)),H(a.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var fs=88;function ue({onClear:t,onToggle:e,unread:i,children:a}){let[n,r]=g(0),[l,$]=g(!1),[m,d]=g(!1),c=Yt(null),f=Yt(0),y=u=>{f.current=u,r(u)},k=()=>{S(12),d(!0),setTimeout(t,260)},w=()=>{y(0),e()},D=u=>{let v=u.touches[0];c.current={x:v.clientX,y:v.clientY,base:f.current,dir:null}},C=u=>{let v=c.current;if(!v)return;let A=u.touches[0],b=A.clientX-v.x,W=A.clientY-v.y;v.dir||(Math.abs(b)>8&&Math.abs(b)>Math.abs(W)?(v.dir="h",$(!0)):Math.abs(W)>8&&(v.dir="v")),v.dir==="h"&&y(Math.max(-220,Math.min(140,v.base+b)))},o=()=>{let u=c.current;c.current=null,$(!1),!(!u||u.dir!=="h")&&(f.current>70?w():f.current<-160?k():y(f.current<-fs/2?-fs:0))};return s`<div class="act-swipe ${m?"gone":""} ${n<0||l?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${i?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${k}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${m?-420:n}px)`}
      onTouchStart=${D} onTouchMove=${C} onTouchEnd=${o} onTouchCancel=${o}
      onClickCapture=${u=>{f.current&&(u.stopPropagation(),u.preventDefault(),y(0))}}>
      ${a}
    </div>
  </div>`}var vs=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function Ds(){O(t=>s`<${ia} close=${t} />`,{tall:!0})}function ia({close:t}){let e=$e(),i=_(6e4),[a,n]=g({}),[r,l]=g("all"),[$,m]=g({});P(()=>(he=!0,()=>{he=!1}),[]),P(()=>{Z().then(o=>{o.unread&&Ge().then(()=>{F={...F,unread:0},pt()}).catch(()=>{})})},[]);let d=async(o,u,v)=>{S(10);try{await u(),n(A=>({...A,[o.id]:v})),H(v),Mt()}catch(A){H(A.message),A.queued&&n(b=>({...b,[o.id]:"Will send when you’re back online"}))}},c=e.items.filter(o=>r==="all"||As[o.kind]?.f===r),f=aa(c,i),y=o=>a[o.id]?s`<div class="act-done">✓ ${a[o.id]}</div>`:o.kind==="sos"&&o.who.buddy?s`<${ee} who=${o.who} small class="act-cheers"
        onSent=${(u,v)=>n(A=>({...A,[o.id]:v?"Will send when you’re back online":`Sent ${u.l.toLowerCase()}`}))} />`:o.kind==="cheer"&&o.who.buddy?s`<button class="act-chip" onClick=${()=>d(o,()=>We(o.who.username,"heart"),`Sent a cheer back to ${o.who.firstName}`)}>Send One Back</button>`:(o.kind==="buddy_request"||o.kind==="follow_request")&&o.state&&o.state!=="pending"?o.state==="accepted"?s`<div class="act-done">✓ Accepted</div>`:null:o.kind==="buddy_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(o,()=>Ut(o.who.username,!0),`You and ${o.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(o,()=>Ut(o.who.username,!1),"Declined")}>Decline</button></div>`:o.kind==="follow_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(o,()=>Kt(o.who.username,!0),`${o.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(o,()=>Kt(o.who.username,!1),"Declined")}>Decline</button></div>`:null,k=o=>s`<div class="act-item ${o.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>se(o.who.username)}>
      <${ot} a=${o.who.avatar} name=${o.who.firstName} size=${44} />
      <${Zs} x=${o} />
    </button>
    <div class="act-main">
      <div class="act-t">${Ts(o)}</div>
      ${y(o)}
    </div>
    <span class="act-side"><span class="act-when">${ce(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,w=o=>{let u=qs(o);return s`<div class="act-ms-card ${u?"money":""} ${o.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>se(o.who.username)}><${ot} a=${o.who.avatar} name=${o.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${o.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ce(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${Fs(o).c}`} aria-hidden="true">${u?p.pound():p.medal()}</div>
      <div class="ms-big">${o.data.label}</div>
      <div class="ms-sub">${o.data.quit}</div>
      ${a[o.id]?s`<div class="act-done">✓ ${a[o.id]}</div>`:o.who.buddy&&s`<${ee} who=${o.who} small class="ms-cheers"
          onSent=${(v,A)=>n(b=>({...b,[o.id]:A?"Will send when you’re back online":`Sent ${v.l.toLowerCase()}`}))} />`}
    </div>`},D=o=>{let u=$[o.id],v=o.items.some(b=>!b.read),A=[...new Set(o.items.map(b=>o.kind==="cheer"?Cs(b).e:"👤"))].slice(0,3).map(b=>s`<span class="stack-ic">${At(b)}</span>`);return s`<div class="act-group-row">
      <button class="act-item act-stack ${v?"new":""} ${u?"open":""}" aria-expanded=${!!u} onClick=${()=>{S(),m(b=>({...b,[o.id]:!b[o.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(o.items.map(b=>[b.who.username,b])).values()].slice(0,3).map((b,W)=>s`<span class="stack-av" key=${b.id} style=${`z-index:${3-W}`}><${ot} a=${b.who.avatar} name=${b.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${ta(o.items)} ${o.kind==="cheer"?s`sent you ${o.items.length} cheers ${A}`:s`started following you`}</span>
          <span class="act-more">${u?"Hide":`Show all ${o.items.length}`}${p.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ce(o.items[0].at,i)}</span>${v&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${u&&s`<div class="stack-list">${o.items.map(b=>s`<${ue} key=${b.id} unread=${!b.read} onClear=${()=>xt([b.id],"Cleared")} onToggle=${()=>de([b.id])}>${k(b)}<//>`)}</div>`}
    </div>`},C=o=>o.rows.reduce((u,v)=>u+(v.group?v.items.filter(A=>!A.read).length:v.read?0:1),0);return s`
    <${M} title="Activity"
      left=${e.items.length>0?s`<button class="link act-clear-all" onClick=${oa}>Clear all</button>`:null}
      right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${e.items.length>0&&s`<div class="act-filter"><${j} small options=${vs} value=${r} onChange=${l} /></div>`}
      ${e.error&&e.items.length>0&&s`<div class="act-stale" role="status">
        <span class="act-stale-t">${p.wifiOff()} ${e.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${e.refreshing} onClick=${()=>{S(),Z()}}>${e.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${e.loaded?e.error&&e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${p.wifiOff()}</div><b>${e.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${e.refreshing} onClick=${()=>{S(),Z()}}>${e.refreshing?"Trying…":"Try Again"}</button></div>`:e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${p.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:c.length===0?s`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${vs.find(o=>o.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:f.map(o=>s`<section class="act-group" key=${o.b}>
          <h3 class="act-gh"><span>${o.b}</span>${C(o)>0&&s`<small>${C(o)} new</small>`}</h3>
          <div class="act-card">
            ${o.rows.map(u=>u.group?s`<${ue} key=${u.id} unread=${u.items.some(v=>!v.read)} onClear=${()=>xt(u.items.map(v=>v.id),`Cleared ${u.items.length}`)} onToggle=${()=>de(u.items.map(v=>v.id))}>${D(u)}<//>`:s`<${ue} key=${u.id} unread=${!u.read} onClear=${()=>xt([u.id],"Cleared")} onToggle=${()=>de([u.id])}>${u.kind==="milestone"?w(u):k(u)}<//>`)}
          </div>
        </section>`):s`<${Ue} rows=${5} avatar />`}
      ${e.items.length>0&&s`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Ot=t=>{let e=t.trim();return e&&e[0].toUpperCase()+e.slice(1)},me=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],ra=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function Es({emoji:t,color:e,onEmoji:i,onColor:a}){let n=me.includes(t)?me:[t,...me];return s`<div class="ql">
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${ra.map(r=>s`<button key=${r} role="radio" aria-checked=${r===e} aria-label=${r} class="ql-c ${r===e?"on":""}" style="--c:${r}" onClick=${()=>{S(6),a(r)}}></button>`)}
    </div>
  </div>`}function be(){O(t=>s`<${la} close=${t} />`,{tall:!0})}function la({close:t}){let e=L(),i=new Set(e.quits.map(b=>b.kind)),a=wt.filter(b=>b.custom||!i.has(b.kind)),[n,r]=g(null),[l,$]=g(""),[m,d]=g($t(new Date)),[c,f]=g(""),[y,k]=g("month"),[w,D]=g("✨"),[C,o]=g("#5AC8FA"),u=n?Te(n):null,v=n&&m&&(n!=="other"||l.trim()),A=()=>{S(15),Y(b=>b.quits.push({id:n==="other"&&i.has("other")?`other-${kt()}`:n,kind:n,label:n==="other"?Ot(l).slice(0,24):u.label,emoji:n==="other"?w:u.emoji,color:n==="other"?C:u.color,start:m,monthly:jt(parseFloat(c)||0,y),costPer:y,best:0,resets:[]})),t(),H(`${n==="other"?Ot(l):u.label} added`)};return s`
    <${M} title="Add something to quit" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!v} onClick=${A}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${a.map(b=>s`<button class="pick ${n===b.kind?"on":""}" style="--c:${b.color}" onClick=${()=>{S(),r(b.kind)}}>
          <span class="pick-e"><${dt} q=${b} /></span><span class="pick-l">${b.label}</span><span class="pick-tick">${p.check()}</span></button>`)}
      </div>
      ${n&&s`
        <${B} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${n==="other"&&s`<${nt} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${b=>$(b.target.value)} /><//>`}
          <${nt} label="Quit at"><input type="datetime-local" value=${m} onInput=${b=>d(b.target.value)} /><//>
          <${te} value=${c} per=${y} onValue=${f} onPer=${k} />
        <//>
        ${n==="other"&&s`<${B} header="Icon and colour" footer="You can change these later in Edit details.">
          <${Es} emoji=${w} color=${C} onEmoji=${D} onColor=${o} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!v} onClick=${A}>Add</button>`}
    </div>`}function fe(t){O(e=>s`<${da} id=${t} close=${e} />`,{tall:!0})}function ca(t){O(e=>s`<${ua} id=${t} close=${e} />`,{tall:!0})}function da({id:t,close:e}){let[i,a]=g(L());P(()=>lt(a),[]);let n=_(3e4),r=i.quits.find(w=>w.id===t);if(!r)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let l=T(r,n),$=l/R,m=Q(r).getTime()>n,d=qt($),c=Math.max(r.best||0,l),f=G(r,l),y=Math.floor(l%R/36e5),k=(w,D,C)=>s`<button class="qv-act" onClick=${C}><span style=${`--c:${r.color}`}>${w}</span><small>${D}</small></button>`;return s`
    <${M} title=${r.label} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${Ct} pct=${m?0:d.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${m?s`<b>${X(-$)}</b><span>until you start</span>`:s`<b>${Math.floor($)}</b><span>${Math.floor($)===1?"day":"days"} free</span><small>+ ${y} hr${y===1?"":"s"}</small>`}
          </div>
        <//>
        ${!m&&d.next&&s`<p class="qv-next">${X(d.next.days-$)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(c/R)}</b><span>best run</span></div>
        <div><b>${E(f,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&s`<p class="muted center tiny">Saved overall, slips included: <b>${E(Ye(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!m&&k(p.share(),"Share",()=>Et(Dt([r],$,f)))}
        ${J(r)&&k(p.pulse(),"Timeline",()=>ve(t))}
        ${!m&&k(p.undo(),"I slipped",()=>{e(),setTimeout(()=>ye(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>ca(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${Ne(Q(r),{day:"numeric",month:"short"})} · ${xe(r)} · ${st(r)} min a day</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>
    </div>`}function ua({id:t,close:e}){let a=L().quits.find(I=>I.id===t),[n,r]=g(a?.start||""),[l,$]=g(Le(a)),[m,d]=g(a?.costPer||"month"),[c,f]=g(String(a?st(a):20)),[y,k]=g(a?.emoji||"✨"),[w,D]=g(a?.color||"#5AC8FA"),[C,o]=g(a?.label||"");if(!a)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let u=$t(mt(new Date,60)),v=a.kind==="other",A=n&&!Number.isNaN(Gt(n).getTime())&&n<=u&&!(parseFloat(l)<0)&&(!v||C.trim()),b=()=>{A&&(S(12),Y(I=>{let x=I.quits.find(tt=>tt.id===t);x.start=n,x.emoji=y,x.color=w,v&&(x.label=Ot(C).slice(0,24)),x.monthly=jt(parseFloat(l)||0,m),x.costPer=m;let q=parseFloat(c);Number.isFinite(q)&&q>=0&&(x.minutes=Math.min(1440,q))}),e())},W=()=>Tt({title:`Remove ${a.label}`,danger:!0,text:`This removes the ${a.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{ze(),Y(I=>{I.quits=I.quits.filter(x=>x.id!==t)}),H(`${a.label} removed`)}});return s`
    <${M} title="Edit details" left=${s`<button class="link" onClick=${e}>Cancel</button>`} right=${s`<button class="link b" disabled=${!A} onClick=${b}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${w}">${y}</span><b>${v&&Ot(C)||a.label}</b></div>
      ${v&&s`<${B} header="Name"><${nt} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${C} onInput=${I=>o(I.target.value)} /><//><//>`}
      <${B} header="Icon and colour">
        <${Es} emoji=${y} color=${w} onEmoji=${k} onColor=${D} />
      <//>
      <${B} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${nt} label="Quit at"><input type="datetime-local" value=${n} max=${u} onInput=${I=>r(I.target.value)} /><//>
      <//>
      <${B} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${te} value=${l} per=${m} onValue=${$} onPer=${d} />
      <//>
      <${B} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Qt[a.kind]?` Usually ${Qt[a.kind]} minutes for ${a.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${nt} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${c} onInput=${I=>f(I.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${W}>Remove ${a.label} from Renuvia</button>
    </div>`}function ve(t){O(e=>s`<${pa} initial=${t} close=${e} />`,{tall:!0})}function pa({initial:t,close:e}){let a=L().quits.filter(c=>J(c)),[n,r]=g(t),l=a.find(c=>c.id===n)||a[0];if(!l)return s`<${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let $=T(l)/36e5,m=J(l)||[],d=c=>c===0?"Before you start":c<1?`${Math.round(c*60)} minutes`:c<48?`${c} hours`:c<336?`${Math.round(c/24)} days`:c<1440?`${Math.round(c/168)} weeks`:c<8760?`${Math.round(c/730)} months`:"1 year";return s`
    <${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a.length>1&&s`<div class="pad-b"><${j} small=${a.length>3} options=${a.map(c=>({value:c.id,label:c.label}))} value=${l.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${m.map(c=>{let f=$>=c.h;return s`<li class=${f?"done":""}>
            <span class="tl-dot">${f?p.check():""}</span>
            <div class="tl-when">${d(c.h)} · ${c.area}${f?"":s` <em>in ${X((c.h-$)/24)}</em>`}</div>
            <div class="tl-title">${c.title}</div>
            <div class="tl-text">${c.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${De}</p>
    </div>`}function ye(t){O(e=>s`<${ha} id=${t} close=${e} />`,{tall:!0})}function ha({id:t,close:e}){let i=L(),a=i.quits.filter(q=>Q(q)<=new Date),[n,r]=g(t&&a.some(q=>q.id===t)?t:a[0]?.id),[l,$]=g("now"),[m,d]=g($t(new Date)),[c,f]=g([]),[y,k]=g(""),[w,D]=g(null),C=i.quits.find(q=>q.id===n);if(!C)return s`<${M} title="Slipped up" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(w)return s`
    <${M} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">${V("sprout")}</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${C.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(w.best/R)}</b><span>best run (days)</span></div>
        <div><b>${E(w.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(ds,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${e}>I’m Okay</button>
    </div>`;let o=l==="now"?new Date:Gt(m),u=l==="now"||!Number.isNaN(o.getTime())&&o<=new Date&&o>=Q(C),v=Math.max(0,(u?o:new Date)-Q(C)),A=Math.max(C.best||0,v),b=Oe(C)-T(C),W=G(C,b+v),I=q=>{S(6),f(c.includes(q)?c.filter(tt=>tt!==q):[...c,q])},x=()=>{u&&(Pe(C.id,{at:o,triggers:c,note:y.trim()}),S(15),D({best:A,life:W}))};return s`
    <${M} title="Slipped up" left=${s`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">${V("heart")}</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${a.length>1&&s`<${B} header="Which one">
        <div class="pad"><${j} options=${a.map(q=>({value:q.id,label:q.label}))} value=${n} onChange=${r} /></div>
      <//>`}
      <${B} header="When" footer=${u?"":s`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${j} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${$} /></div>
        ${l==="earlier"&&s`<${nt} label="At"><input type="datetime-local" value=${m} max=${$t(new Date)} onInput=${q=>d(q.target.value)} /><//>`}
      <//>
      <${B} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Ee.map(q=>s`<button class="chip big ${c.includes(q)?"on":""}" aria-pressed=${c.includes(q)} onClick=${()=>I(q)}>${q}</button>`)}</div>
      <//>
      <${B} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${y} onInput=${q=>k(q.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>${V("ui:medal")}</span><span>Your best run of <b>${Math.floor(A/R)} day${Math.floor(A/R)===1?"":"s"}</b> stays on record.</span></div>
        ${C.monthly>0&&s`<div><span>${V("piggy-bank")}</span><span>You’ve still saved <b>${E(W,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!u} onClick=${x}>Restart My Counter</button>
    </div>`}var ht=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ge=new Set,we=!1;function bn(){we=!0,ge.forEach(t=>t(!0))}function fn({s:t,go:e}){let[i,a]=g(!t.tourDone||we),[n,r]=g(0),[l,$]=g(null);if(P(()=>{let y=k=>{r(0),a(k)};return ge.add(y),()=>ge.delete(y)},[]),P(()=>{i&&e(ht[n].tab,{quiet:!0})},[i,n]),qe(()=>{if(!i){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let y=()=>{let k=document.querySelector(`.tabbar .tab[data-tab="${ht[n].tab}"]`);if(k){let w=k.getBoundingClientRect();$(w.left+w.width/2)}};return y(),window.addEventListener("resize",y),()=>{window.removeEventListener("resize",y),document.documentElement.classList.remove("touring")}},[i,n]),!i)return null;let m=ht[n],d=n===ht.length-1,c=()=>{S(15),we=!1,a(!1),e("home",{quiet:!0}),L().tourDone||Y(y=>{y.tourDone=!0})},f=()=>{S(),d?c():r(n+1)};return s`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${f}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${At(m.e)}</span><span class="tour-step">${n+1} of ${ht.length}</span>
        ${!d&&s`<button class="link sm tour-skip" onClick=${c}>Skip</button>`}</div>
      <h3 class="tour-t">${m.t}</h3>
      <p class="tour-d">${m.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${ht.map((y,k)=>s`<i class=${k===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&s`<button class="btn btn-plain sm" onClick=${()=>{S(),r(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${f}>${d?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&s`<i class="tour-arrow" key=${"a"+n} style=${`left:${l}px`}></i>`}
  </div>`}var rt=864e5;function Ms({s:t}){let[e,i]=g(0),a=Ie(t.quits);if(!a.length)return null;let n=new Date,r=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/rt),l=a[(r*7+e)%a.length];return s`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${e?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{S(),i(e+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${p.sparkle()}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var $a=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function ma(t,e,i=Date.now()){let a=i+e*rt,n=t.quits.reduce((c,f)=>c+G(f,T(f,i)),0),r=t.quits.reduce((c,f)=>c+G(f,T(f,a)),0),l=[],$=[];for(let c of t.quits){let f=T(c,i),y=T(c,a);for(let w of J(c)||[])w.h*36e5>f&&w.h*36e5<=y&&l.push({q:c,x:w});let k=et.filter(w=>w.days*rt>f&&w.days*rt<=y).pop();k&&$.push({q:c,m:k,days:Math.floor(y/rt)})}let m=[...t.wishlist].sort((c,f)=>c.price-f.price).filter(c=>c.price>n&&c.price<=r),d=Math.max(0,...t.quits.map(c=>Math.floor(T(c,a)/rt)));return{at:a,savedNow:n,savedThen:r,gain:r-n,unlocks:l,milestones:$,wishes:m,days:d}}function Is({s:t}){let e=_(6e4),[i,a]=g(182);if(!t.quits.length)return null;let n=ma(t,i,e),r=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=n.unlocks.slice(-4);return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${j} small options=${$a} value=${i} onChange=${a} /></div>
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
  </section>`}function Ns(t,e=Date.now()){let i=t.quits.reduce((n,r)=>n+T(r,e)/rt*st(r),0),a=t.quits.filter(n=>Q(n).getTime()<=e).reduce((n,r)=>n+st(r),0);return{hours:i/60,perDay:a}}var Bs=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Rs(){S(),O(t=>s`<${ba} close=${t} />`)}function ba({close:t}){let e=L(),[i,a]=g(Object.fromEntries(e.quits.map(r=>[r.id,String(st(r))]))),n=()=>{S(12),Y(r=>{r.quits.forEach(l=>{let $=parseFloat(i[l.id]);Number.isFinite($)&&$>=0&&(l.minutes=Math.min(1440,$))})}),t()};return s`
    <${M} title="Time it took" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${e.quits.map(r=>s`<label class="field" key=${r.id}><span class="field-l">${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${i[r.id]} onInput=${l=>a({...i,[r.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var fa=U(()=>import("./c-4UCXB3IC.js"),"openProgress"),va=U(()=>import("./c-WQ3SWFNO.js"),"startWorkout"),ya=U(()=>import("./c-WQ3SWFNO.js"),"openLogger"),ga=U(()=>import("./c-VKOSZT6N.js"),"openNewYear"),wa=U(()=>import("./c-KDUWY6F3.js"),"openSos"),ke=U(()=>import("./c-KDUWY6F3.js"),"openReasons");function Se(t){let e=Date.now(),i=Math.min(...t.map(a=>T(a,e)/R));Et(Dt(t,i,t.reduce((a,n)=>a+G(n,T(n,e)),0)))}function ka(t){let e=Date.now(),i=n=>Math.floor(T(n,e)/R),a=Math.floor(Math.min(...t.map(n=>T(n,e)))/R);O(n=>s`<${M} title="Share a streak" right=${s`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>s`<button class="row tap" key=${r.id} onClick=${()=>{n(),setTimeout(()=>Se([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${dt} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${i(r)} day${i(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${p.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>Se(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${p.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${a} day${a===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${p.chevron()}</span></button>
      </div>
    </div>`)}function Ls({s:t,go:e}){let i=t.fitness||{},a=i.active,n=f=>Math.max(0,...(i.workouts||[]).filter(y=>y.rid===f.id).map(y=>y.start)),r=[...i.routines||[]].sort((f,y)=>n(f)-n(y))[0],l=(i.workouts||[]).some(f=>at(new Date(f.start))===at()),[$,m,d,c]=a?[a.name,"Workout in progress","Resume",ya]:l?["Trained today",r?`Next up: ${r.name}`:"Nice work","Open",()=>e("fitness")]:r?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>va(r)]:["Start training","Pick a starter plan or log a workout","Go",()=>e("fitness")];return s`<button class="card fx-home tap ${a?"live":""}" onClick=${c}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!a?p.check():p.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${$}</span><span class="row-sub">${m}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}var xs=new Set;function Gn({s:t,go:e}){let i=_(6e4),a=at(),n=t.checkins[a],r=t.quits.reduce((h,z)=>h+(z.monthly||0),0),l=new Date(i).getHours(),$=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",m=t.goals.filter(h=>h.type==="habit"),d=t.quits.length>0,c=d&&t.quits.every(h=>h.start===t.quits[0].start),[f,y]=g(null),k=t.quits.find(h=>h.id===f)||t.quits[0],w=k?T(k,i)/R:0,D=Math.ceil((Ke-i)/R),C=t.quits.filter(h=>J(h)),o=t.quits.filter(h=>T(h,i)>0),u=()=>{S(),o.length===1?Se(o):ka(o)},v=t.letters.some(h=>!h.openedAt&&h.unlock?.type!=="sos"&&ts(h,t,i)),A=t.events.some(h=>!h.outcome&&h.date>=at(mt(new Date(i),-3))&&h.date<=at(mt(new Date(i),3))),b=d?et.find(h=>h.days>w):null,W=b&&b.days-w<=3,I=t.wishlist.some(h=>h.price<=Ce(t,i)),x=ns(),q=[{k:"challenges",score:os(x),show:x.length>0,render:()=>s`<${is} />`},{k:"letter",score:v?100:0,show:v,render:()=>s`<${es} s=${t} />`},{k:"events",score:A?90:35,show:d&&t.events.some(h=>!h.outcome),render:()=>d&&s`<${cs} s=${t} />`},{k:"milestones",score:W?80:20,show:d,render:()=>d&&s`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!c&&s`<${j} small options=${t.quits.map(h=>({value:h.id,label:h.label}))} value=${k.id} onChange=${y} />`}
      </div>
      <div class="badges">
        ${et.map((h,z)=>{let N=w>=h.days,js=!N&&(z===0||w>=et[z-1].days);return s`<div class="badge ${N?"got":""} ${js?"next":""}">
            <div class="badge-medal">${N?p.check():h.short}</div>
            <div class="badge-l">${h.label}</div>
            <div class="badge-s">${N?"Earned":`in ${X(h.days-w)}`}</div>
          </div>`})}
      </div>
      ${c&&t.quits.length>1&&s`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`},{k:"body",score:60,show:C.length>0,render:()=>s`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${C.map(h=>{let z=T(h,i)/36e5,N=Je(h,z);return s`<button class="row tap body-row" onClick=${()=>ve(h.id)}>
            <span class="row-ic tinted" style="--c:${h.color}" title=${N.current?N.current.area:"Getting started"}><${Ze} area=${N.current?N.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${N.current?N.current.title:"Just getting started"}</span>
              <span class="row-sub">${N.current?N.current.text:"Your first changes start within hours."}</span>
              ${N.next&&s`<span class="row-next">Next: ${N.next.title.toLowerCase()} in ${X(N.next.h/24-z/24)}</span>`}
            </span>
            <span class="row-chev">${p.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`},{k:"wonback",score:I?75:50,show:d,render:()=>d&&s`<${Sa} s=${t} monthly=${r} now=${i} />`},{k:"buddies",score:40,show:!0,render:()=>s`<${rs} />`},{k:"tip",score:30,show:d,render:()=>d&&s`<${Ms} s=${t} />`},{k:"future",score:25,show:d,render:()=>d&&s`<${Is} s=${t} />`},{k:"ny",score:D>0&&D<=31?45:10,show:!0,render:()=>D>0?s`
      <button class="card ny-card tap" onClick=${ga}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${D} day${D===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:s`<button class="card ny-card tap" onClick=${fa}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}].filter(h=>h.show),tt=[...q].sort((h,z)=>z.score-h.score).slice(0,3),Ae=q.filter(h=>!tt.includes(h)),[Ws,Qs]=g(!1),Gs=()=>Promise.all([Promise.resolve(K()).catch(()=>{}),Mt(),Z(),as()]);return s`<${He} title=${s`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(i).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Fe} titleRight=${s`<${Ss} />`} onRefresh=${Gs}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>e("profile")}><${ot} a=${t.social?.avatar} name=${Ft()} size=${36} /></button><span>${$}${Ft()?`, ${Ft()}`:""}.</span></p>
    <${ss} />
    <${ms} from=${.999} />

    ${!d&&s`<section class="group first"><h2 class="group-h">Training</h2><${Ls} s=${t} go=${e} /></section>`}

    <section class="group ${d?"first":""}">
      ${o.length?s`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${u}>${p.share()} Share</button></div>`:s`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?s`<div class="stack">
        ${t.quits.map(h=>s`<${qa} key=${h.id} q=${h} />`)}
        ${t.quits.length<wt.length&&s`<${Aa} />`}
      </div>`:s`<button class="card add-first tap" onClick=${be}>
        <span class="row-ic" style="background:#3B9BFF">${p.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${p.chevron()}</span>
      </button>`}
    </section>

    <${Ba} s=${t} go=${e} />

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>e("checkin")}>
        ${n&&n.mood?s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${Me[n.mood-1].l}</b>
            <span>${t.quits.map(h=>`${h.label} craving ${n[h.id]??"–"}/10`).join(" · ")}</span></span>`:s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${p.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${p.chevron()}</span>
      </button>
      ${d&&s`<div class="mt8"><${Ls} s=${t} go=${e} /></div>`}
      ${m.map(h=>s`<div class="mt8" key=${h.id}><${Fa} g=${h} /></div>`)}
    </section>

    ${d&&s`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${wa}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${Vt} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>ye()}>
          <span class="row-ic tinted" style="--c:#30D158">${p.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ls}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${p.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${p.chevron()}</span>
        </button>
        ${t.reasons.length>0?s`<button class="sup-why" onClick=${ke}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(i/864e5)%t.reasons.length].text}”</span>
            </button>`:s`<button class="sup-why add" onClick=${ke}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}
    ${tt.length>0&&s`<section class="group for-you"><h2 class="group-h">For you today</h2></section>`}
    ${tt.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`)}
    ${Ae.length>0&&(Ws?Ae.map(h=>s`<div class="fy-item" key=${h.k}>${h.render()}</div>`):s`<button class="see-all" onClick=${()=>{S(),Qs(!0)}}>See everything ${p.chevron()}</button>`)}
  <//>`}function Sa({s:t,monthly:e,now:i}){let a=Ns(t,i);if(!(e>0)&&!a.perDay)return null;let n=a.hours>=10?Math.round(a.hours):a.hours.toFixed(1),r=t.quits.filter($=>$.monthly>0),l=r.length>0&&r.every($=>$.costPer==="week");return s`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${e>0&&s`<button class="wb-col tap" onClick=${_s}>
          <span class="kicker">${p.pound()} Money</span>
          <${Ca} quits=${t.quits} />
          <span class="mc-sub">${l?`${E(e/Re,0)} a week`:`${E(e,0)} a month`} · ${E(e*12,0)} a year</span>
        </button>`}
        ${a.perDay>0&&s`<button class="wb-col tap" onClick=${Rs}>
          <span class="kicker">${p.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${Bs(a.perDay)} a day</span>
        </button>`}
      </div>
      ${e>0&&s`<button class="wb-wish tap" onClick=${_s}><${Ea} s=${t} /></button>`}
    </div>
  </section>`}function Ca({quits:t}){let e=_(1e3);return s`<div class="mc-big">${E(t.reduce((i,a)=>i+G(a,T(a,e)),0))}</div>`}function Aa(){return s`<button class="card quit-card qc-add tap" onClick=${be} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${p.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${p.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function qa({q:t}){let e=_(1e3),i=Q(t).getTime();if(i>e){let{d:f,h:y,m:k}=zt(i-e);return s`<button class="card quit-card tap" onClick=${()=>fe(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${dt} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${f}</b><small>${f===1?"day":"days"}</small></span><span><b>${ct(y)}</b><small>hrs</small></span><span><b>${ct(k)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Q(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let a=T(t,e),{d:n,h:r,m:l,s:$}=zt(a),m=a/R,d=qt(m),c=!!d.prev&&m-d.prev.days<1&&!xs.has(`${t.id}:${d.prev.days}`);return c&&xs.add(`${t.id}:${d.prev.days}`),s`<button class="card quit-card tap" onClick=${()=>fe(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${dt} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&s`<span class="qc-saved">${E(G(t,a))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ct(r)}</b><small>hrs</small></span>
        <span><b>${ct(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ct($)}</b><small>sec</small></span>
      </div>
      <${Ct} pct=${d.pct} size=${70} stroke=${8} color=${t.color} live className=${c?"ring-burst":""}>
        ${d.next?s`<span class="ring-txt" aria-label=${`Next milestone ${Xt[d.next.days]}, ${Zt(d.next.days-m)} to go`}><small>next</small><b>${Xt[d.next.days]}</b><small>in ${Zt(d.next.days-m)}</small></span>`:s`<span class="ring-txt">${V("trophy")}</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${X(d.next.days-m)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Fa({g:t}){let e=(t.ticks||[]).includes(at()),i=_e(t);return s`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${t.color}`}><${Vt} g=${t} /></span>
    <span class="cc-main"><b>${t.name}</b>
      <span>${i.value>0?`${i.value} ${i.unit} streak`:Ve(t)}</span></span>
    <button class="tick ${e?"on":""}" style="--c:${t.color}" aria-pressed=${e} aria-label=${`Mark ${t.name} done today`}
      onClick=${a=>{a.stopPropagation(),Xe(t.id)}}>${p.check()}</button>
  </div>`}var Ce=(t,e=Date.now())=>t.quits.reduce((i,a)=>i+G(a,T(a,e)),0),Ta=(t,e=Date.now())=>t.quits.filter(i=>T(i,e)>0).reduce((i,a)=>i+(a.monthly||0),0)*12/52;function Ps(t=""){let e=t.toLowerCase();return/game|console|laptop|computer|pc\b/.test(e)?p.laptop():/phone/.test(e)?p.phone():/earbud|headphone|audio|speaker/.test(e)?p.headphones():/gym|weights|bike|fitness/.test(e)?p.dumbbell():/takeaway|meal|dinner|food|restaurant/.test(e)?p.heart():/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(e)?p.compass():/trainer|shoe|clothes|jacket|outfit/.test(e)?p.person():/gig|festival|ticket|concert|show/.test(e)?p.star():/camera/.test(e)?p.camera():p.gift()}var Os=(t,e,i)=>e>0?new Date(i+t/e*7*R):null,Ys=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function Da(t,e,i,a,n){let r=Math.max(0,...t.quits.map(m=>T(m,n)))/R,l=[...e].sort((m,d)=>m.price-d.price),$=[];for(let m of et.filter(d=>d.days>r&&d.days>=7).slice(0,5)){let d=i+a*(m.days-r)/7,c=l.findIndex(f=>f.price<=d);c>=0&&($.push({m,w:l[c]}),l.splice(c,1))}return $}function Ea({s:t}){let e=_(6e4),i=Ce(t,e),a=[...t.wishlist].sort((l,$)=>l.price-$.price);if(!a.length)return s`<div class="wish-line add"><span class="wish-ic">${p.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=a.filter(l=>l.price<=i),r=a.find(l=>l.price>i);return s`<div class="wish-line">
    ${n.length>0&&s`<div class="wl-got">${p.check()} That’s ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${r&&s`<div class="wl-next"><span>Next: ${r.name}</span><b>${Math.floor(i/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,i/r.price*100)}%"></i></div>`}
  </div>`}function _s(){O(t=>s`<${Ma} close=${t} />`,{tall:!0})}function Ma({close:t}){let[e,i]=g(L());P(()=>lt(i),[]);let a=_(1e3),n=Ce(e,a),r=Ta(e,a),[l,$]=g(""),[m,d]=g(""),c=[...e.wishlist].sort((o,u)=>o.price-u.price),f=new Set(e.wishlist.map(o=>o.name.toLowerCase())),y=o=>{S(10),Y(u=>{u.wishlist.push({id:kt(),emoji:"",name:o.name.trim().slice(0,40),price:+o.price})})},k=l.trim()&&parseFloat(m)>0,w=Da(e,c,n,r,a),D=c.find(o=>o.price>n),C=c.length?r?D?`At about ${E(r,0)} a week, you’ll have enough for ${D.name.charAt(0).toLowerCase()+D.name.slice(1)} by ${Ys(Os(D.price-n,r,a))}.${w[0]?` At ${w[0].m.label}, treat yourself to ${w[0].w.name.charAt(0).toLowerCase()+w[0].w.name.slice(1)}?`:""}`:"You could buy everything on your list already. Time to add something bigger, or treat yourself.":"Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.":"Add something you’d love, and Renu works out when your savings get you there.";return s`
    <${M} title="What it could buy" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${E(n)}</div>
        ${r>0&&s`<div class="wl-rate">About ${E(r,0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${p.sparkle()} Renu’s take</span><p>${C}</p></div>
      </div>

      ${c.length>0&&s`<${B} header="Saving for">
        ${c.map(o=>{let u=Math.min(1,n/o.price),v=u<1?Os(o.price-n,r,a):null;return s`<div class="row wish-row" key=${o.id}>
            <span class="row-ic ai-ic">${Ps(o.name)}</span>
            <span class="row-main"><span class="row-title">${o.name}</span>
              <span class="row-sub">${u>=1?"You could buy this now":`${E(o.price-n,0)} to go${v?` · ready around ${Ys(v)}`:""}`}</span>
              <span class="wl-bar"><i style="width:${u*100}%"></i></span></span>
            <span class="row-detail">${E(o.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${o.name}`} onClick=${()=>Y(A=>{A.wishlist=A.wishlist.filter(b=>b.id!==o.id)})}>${p.trash()}</button>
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
          <button class="btn sm wl-add" disabled=${!k} onClick=${()=>{y({name:l,price:parseFloat(m)}),$(""),d("")}}>Add</button>
        </div>
      <//>
      ${_t.some(o=>!f.has(o.name.toLowerCase()))&&s`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${_t.filter(o=>!f.has(o.name.toLowerCase())).map(o=>s`<button key=${o.name} class="wl-idea" onClick=${()=>y(o)}>
          <span class="wl-idea-ic">${Ps(o.name)}</span><span>${o.name}</span><b>${E(o.price,0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`}var Ia=U(()=>import("./c-4CEEX6HC.js"),"openBodyEditor"),Na=U(()=>import("./c-26XDNWTT.js"),"openProgrammes");function Ba({s:t}){if(!t.setupShort||t.setupCardDone)return null;let e=[!t.reasons.length&&{k:"why",t:"Add your reasons",d:"Renuvia shows them when cravings hit",ic:"heart",go:ke},!t.profile.heightCm&&{k:"body",t:"Add your height and weight",d:"For BMI and tracking changes",ic:"ui:scale",go:Ia},!t.fitness.routines.length&&!t.fitness.workouts.length&&{k:"train",t:"Pick a starter training plan",d:"It’ll be waiting in Fitness",ic:"dumbbell",go:Na}].filter(Boolean);return e.length?s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Finish setting up</h2><button class="link sm" onClick=${()=>{S(),Y(a=>{a.setupCardDone=!0})}}>Not Now</button></div>
    <div class="card list">${e.map(a=>s`<button class="row tap" key=${a.k} onClick=${()=>{S(),a.go()}}>
      <span class="row-ic ai-ic">${V(a.ic)}</span>
      <span class="row-main"><span class="row-title">${a.t}</span><span class="row-sub">${a.d}</span></span>
      <span class="row-chev">${p.chevron()}</span></button>`)}</div>
  </section>`:null}export{La as a,xa as b,K as c,Pa as d,Hs as e,Oa as f,Ya as g,ms as h,Z as i,tn as j,en as k,$e as l,sn as m,Ds as n,be as o,fe as p,ve as q,bn as r,fn as s,Gn as t,Ce as u,_s as v};
