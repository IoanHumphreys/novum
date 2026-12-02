/*r1*/
import{t as Ke}from"./c-E4LVK7YE.js";import{d as Ct,i as At}from"./c-TXYA4TPT.js";import{d as Ze}from"./c-D3VPUN6E.js";import{a as Vt,i as Z,o as Xt,p as qt,u as Je}from"./c-EMDDDAPW.js";import{c as Ue}from"./c-QDFP3NJ3.js";import{a as x,b as nt,c as _e,d as H,e as Ut,f as Kt,g as wt,h as kt,i as Ge,k as je,l as ze,m as St,n as Jt,t as ot,u as He}from"./c-G7TYAF55.js";import{F as Gt,H as Le,X as jt,aa as Be,ba as Oe,c as vt,ca as Pe,f as _t,fa as zt}from"./c-IJ7JMKLI.js";import{a as Ve,d as Xe}from"./c-JGXFSYH2.js";import{c as Ht,d as X,e as gt}from"./c-J4PUPDJO.js";import{$ as W,A as Ae,Aa as C,Ba as O,Ca as $,E as Pt,Ea as yt,F as K,G as ct,Ga as B,Ha as Ye,I as Yt,J as dt,Ja as M,K as qe,Ka as We,La as _,N as Te,Na as N,O as D,P as ft,Pa as J,R,S as at,Ta as G,Ua as Qe,V as Y,W as Fe,Wa as V,aa as F,b as g,ba as De,c as L,ca as Wt,d as ye,da as Ee,e as Lt,ea as Me,f as s,fa as Q,ga as Qt,h as ge,ha as Ie,i as st,ia as Ne,j as bt,ja as xe,k as we,l as ke,m as z,s as Se,sa as Re,v as Ce,w as Bt,y as Ot}from"./c-JOKUTVVZ.js";var se=t=>`novum.sync:${t}`,ee=new Set,ut={state:"idle",at:0,error:""},tt=null,Dt=null,Zt=!1,Tt=!1,Ft=null,ae=()=>{try{return JSON.parse(localStorage.getItem(se(tt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},ne=t=>{try{localStorage.setItem(se(tt),JSON.stringify(t))}catch{}},te=t=>{ut={...ut,...t},ee.forEach(e=>e(ut))},ga=()=>ut,wa=t=>(ee.add(t),()=>ee.delete(t)),Ns=1e6,es=()=>`renuvia.dataSize:${tt}`,ss=()=>{try{return Number(localStorage.getItem(es()))||0}catch{return 0}};async function ts(t){let e=R();try{localStorage.setItem(es(),String(JSON.stringify(e).length/Ns))}catch{}let i=await _t("PUT","/data",{data:e,baseVersion:t.version});ne({version:i.version,dirty:!1})}async function j(){if(!(!tt||!vt())){if(Zt){Tt=!0;return}Zt=!0,te({state:"syncing"});try{let t=ae(),e=await _t("GET","/data");if(e.version>t.version){let i=R();!t.dirty||(e.data?.savedAt||0)>=(i.savedAt||0)?(Fe(e.data,{remote:!0}),t={version:e.version,dirty:!1},ne(t)):(t={version:e.version,dirty:!0},await ts(t))}else(t.dirty||e.version===0)&&await ts({...t,version:e.version});te({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Tt=!0:te({state:t.offline?"offline":"error",error:t.message})}finally{Zt=!1,Tt&&(Tt=!1,setTimeout(j,300))}}}var as=()=>{document.visibilityState==="visible"&&j()};function ka(t){return xs(),tt=t,Ft=at((e,i)=>{if(i.remote)return;let n=ae();n.dirty||ne({...n,dirty:!0}),clearTimeout(Dt),Dt=setTimeout(j,2e3)}),window.addEventListener("online",j),document.addEventListener("visibilitychange",as),j()}function xs(){Ft&&Ft(),Ft=null,clearTimeout(Dt),window.removeEventListener("online",j),document.removeEventListener("visibilitychange",as),tt=null,ut={state:"idle",at:0,error:""}}async function Sa(){clearTimeout(Dt),tt&&ae().dirty&&await j()}function Ca(t){try{localStorage.removeItem(se(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var Rs=()=>{try{sessionStorage.setItem("renuPage","history")}catch{}location.hash="#bot"};function ns({from:t=.7}){let e=ss();if(e<=t)return null;let i=e>=1;return s`<section class="group"><div class=${`card pad data-full ${i?"over":""}`}>
    <b>${i?"Your latest changes aren’t backed up":`Your saved data is ${Math.round(e*100)}% full`}</b>
    <p>${i?"Your saved data has reached its size limit, so new changes are only on this phone for now. Free up space and they’ll back up straight away.":"Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History. Nothing is lost until you choose."}</p>
    <button class="btn sm data-full-btn" onClick=${Rs}>Free Up Space</button>
  </div></section>`}var le=()=>{let t=vt()?.user?.id;return t?`novum.activity.${t}`:""};function Ls(){try{let t=JSON.parse(localStorage.getItem(le())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function ls(t){try{le()&&localStorage.setItem(le(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var cs=()=>{let t=Ls();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},A=cs(),ht=new Set,mt=0,pt=null,Mt=new Set,rt=()=>Mt.forEach(t=>t(A));function U(){return pt||(A={...A,refreshing:!0},rt(),pt=(async()=>{try{let t=await Be(),e=t.items.filter(i=>!ht.has(i.id));A={...t,items:e,unread:e.filter(i=>!i.read).length,loaded:!0,error:""},mt=Date.now(),ls(A)}catch(t){A={...A,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return A={...A,refreshing:!1},pt=null,rt(),A})(),pt)}function Oa(){A={items:[],unread:0,loaded:!1},mt=0,it=null,rt()}function Pa(){A=cs(),mt=0,it=null,rt()}var ds=45e3,Nt=null,us=()=>{document.visibilityState==="visible"&&Date.now()-mt>5e3&&U()};function Bs(){Nt||(Nt=setInterval(()=>{document.visibilityState==="visible"&&U()},ds),document.addEventListener("visibilitychange",us))}function Os(){clearInterval(Nt),Nt=null,document.removeEventListener("visibilitychange",us)}function de(){let[t,e]=g(A);return L(()=>(Mt.add(e),Bs(),Date.now()-mt>ds&&U(),()=>{Mt.delete(e),Mt.size||Os()}),[]),t}var it=null,ce=!1;function Ya(){let t=de(),[e,i]=g(null);if(L(()=>{if(!t.loaded||t.error)return;if(it===null){it=new Set(t.items.map(l=>l.id));return}let r=t.items.filter(l=>!it.has(l.id)&&!l.read);t.items.forEach(l=>it.add(l.id)),r.length&&!ce&&(C(12),i({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),L(()=>{if(!e)return;let r=setTimeout(()=>i(null),6e3);return()=>clearTimeout(r)},[e]),!e)return null;let{x:n,more:a}=e;return s`<button class="act-pop" key=${e.at} role="status" onClick=${()=>{C(),i(null),vs()}}>
    <${Z} a=${n.who.avatar} name=${n.who.firstName} size=${38} />
    <span class="act-pop-t">${fs(n)}${a>0&&s` <span class="muted">and ${a} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),i(null)}}>${$.plus()}</span>
  </button>`}function ps(){let t=de();return s`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${vs}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&s`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var oe=(t,e)=>{let i=Math.floor((e-t)/6e4);if(i<1)return"Just now";if(i<60)return`${i}m ago`;let n=Math.floor(i/60);if(n<24)return`${n}h ago`;let a=Math.floor(n/24);return a<7?`${a}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Ps={kind:"water",e:"💧",l:"Watered your garden"},hs=t=>t.data?.kind==="water"?Ps:Ot.find(e=>e.kind===t.data?.kind)||Ot[0],$s={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},ms=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function bs(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:ms(t)?{ic:"pound",c:"#30D158"}:$s[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Ys=({x:t})=>{let e=bs(t);return s`<i class="act-kind" style=${`--c:${e.c}`} aria-hidden="true">${$[e.ic]()}</i>`};function fs(t){let e=s`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return s`${e} watered your garden`;let i=hs(t);return s`${e} sent you <i>${i.l.toLowerCase()}</i>`}case"buddy_request":return s`${e} wants to be buddies`;case"buddy_accepted":return s`You and ${e} are now buddies`;case"follow":return s`${e} started following you`;case"follow_request":return s`${e} wants to follow you`;case"follow_accepted":return s`${e} accepted your follow request`;case"sos":return s`${e} was having a craving and asked for support`;case"milestone":return s`${e} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return s`${e}`}}function Ws(t){let e=[...new Map(t.map(i=>[i.who.username,i.who.firstName])).values()];return e.length===1?s`<b>${e[0]}</b>`:e.length===2?s`<b>${e[0]}</b> and <b>${e[1]}</b>`:s`<b>${e[0]}</b>, <b>${e[1]}</b> and ${e.length-2} other${e.length===3?"":"s"}`}function Qs(t,e){let i=new Date(e);i.setHours(0,0,0,0);let n=i.getTime();return t>=n?"Today":t>=n-864e5?"Yesterday":t>=n-6*864e5?"This week":"Earlier"}var _s={cheer:1,follow:1};function Gs(t,e){let i=[];for(let n of t){let a=Qs(n.at,e);(!i.length||i[i.length-1].b!==a)&&i.push({b:a,rows:[]}),i[i.length-1].rows.push(n)}for(let n of i){let a=[],r={};for(let l of n.rows)_s[l.kind]&&n.rows.filter(m=>m.kind===l.kind).length>=2?(r[l.kind]||(r[l.kind]={group:!0,kind:l.kind,id:`g:${n.b}:${l.kind}`,items:[],at:l.at},a.push(r[l.kind])),r[l.kind].items.push(l)):a.push(l);n.rows=a}return i}var js=t=>t.filter(e=>!e.read).length;function $t(t){A={...A,items:t,unread:js(t)},ls(A),rt()}var os=4500;function It(t,e){let i=A.items.filter(l=>t.includes(l.id));if(!i.length)return;t.forEach(l=>ht.add(l)),$t(A.items.filter(l=>!t.includes(l.id)));let n=!1,a=!A.items.length&&t.length>1,r=Math.max(...i.map(l=>l.at));G(e,{ms:os,action:{label:"Undo",onClick:()=>{n=!0,t.forEach(l=>ht.delete(l)),$t([...A.items,...i].sort((l,m)=>m.at-l.at))}}}),setTimeout(async()=>{if(!n){try{await(a?zt(null,r):Promise.all(t.map(l=>zt(l))))}catch(l){t.forEach(m=>ht.delete(m)),$t([...A.items,...i].sort((m,b)=>b.at-m.at)),G(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>ht.delete(l))}},os+200)}function zs(){St({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{C(15),It(A.items.map(t=>t.id),"All cleared")}})}async function ie(t){let e=A.items.filter(n=>t.includes(n.id));if(!e.length)return;let i=e.every(n=>n.read);C(10),$t(A.items.map(n=>t.includes(n.id)?{...n,read:!i}:n));try{await Promise.all(t.map(n=>Pe(n,i)))}catch(n){$t(A.items.map(a=>t.includes(a.id)?{...a,read:i}:a)),G(n.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var is=88;function re({onClear:t,onToggle:e,unread:i,children:n}){let[a,r]=g(0),[l,m]=g(!1),[b,u]=g(!1),c=Lt(null),f=Lt(0),v=d=>{f.current=d,r(d)},k=()=>{C(12),u(!0),setTimeout(t,260)},w=()=>{v(0),e()},E=d=>{let y=d.touches[0];c.current={x:y.clientX,y:y.clientY,base:f.current,dir:null}},S=d=>{let y=c.current;if(!y)return;let p=d.touches[0],h=p.clientX-y.x,q=p.clientY-y.y;y.dir||(Math.abs(h)>8&&Math.abs(h)>Math.abs(q)?(y.dir="h",m(!0)):Math.abs(q)>8&&(y.dir="v")),y.dir==="h"&&v(Math.max(-220,Math.min(140,y.base+h)))},o=()=>{let d=c.current;c.current=null,m(!1),!(!d||d.dir!=="h")&&(f.current>70?w():f.current<-160?k():v(f.current<-is/2?-is:0))};return s`<div class="act-swipe ${b?"gone":""} ${a<0||l?"open":""} ${a>0?"right":""}">
    <span class="act-mark ${a>70?"go":""}" aria-hidden="true">${i?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${a<0?0:-1} aria-hidden=${a<0?"false":"true"} onClick=${k}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${b?-420:a}px)`}
      onTouchStart=${E} onTouchMove=${S} onTouchEnd=${o} onTouchCancel=${o}
      onClickCapture=${d=>{f.current&&(d.stopPropagation(),d.preventDefault(),v(0))}}>
      ${n}
    </div>
  </div>`}var rs=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function vs(){B(t=>s`<${Hs} close=${t} />`,{tall:!0})}function Hs({close:t}){let e=de(),i=O(6e4),[n,a]=g({}),[r,l]=g("all"),[m,b]=g({});L(()=>(ce=!0,()=>{ce=!1}),[]),L(()=>{U().then(o=>{o.unread&&Oe().then(()=>{A={...A,unread:0},rt()}).catch(()=>{})})},[]);let u=async(o,d,y)=>{C(10);try{await d(),a(p=>({...p,[o.id]:y})),G(y),qt()}catch(p){G(p.message),p.queued&&a(h=>({...h,[o.id]:"Will send when you’re back online"}))}},c=e.items.filter(o=>r==="all"||$s[o.kind]?.f===r),f=Gs(c,i),v=o=>n[o.id]?s`<div class="act-done">✓ ${n[o.id]}</div>`:o.kind==="sos"&&o.who.buddy?s`<${Vt} who=${o.who} small class="act-cheers"
        onSent=${(d,y)=>a(p=>({...p,[o.id]:y?"Will send when you’re back online":`Sent ${d.l.toLowerCase()}`}))} />`:o.kind==="cheer"&&o.who.buddy?s`<button class="act-chip" onClick=${()=>u(o,()=>Le(o.who.username,"heart"),`Sent a cheer back to ${o.who.firstName}`)}>Send One Back</button>`:(o.kind==="buddy_request"||o.kind==="follow_request")&&o.state&&o.state!=="pending"?o.state==="accepted"?s`<div class="act-done">✓ Accepted</div>`:null:o.kind==="buddy_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>u(o,()=>Gt(o.who.username,!0),`You and ${o.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>u(o,()=>Gt(o.who.username,!1),"Declined")}>Decline</button></div>`:o.kind==="follow_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>u(o,()=>jt(o.who.username,!0),`${o.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>u(o,()=>jt(o.who.username,!1),"Declined")}>Decline</button></div>`:null,k=o=>s`<div class="act-item ${o.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>Xt(o.who.username)}>
      <${Z} a=${o.who.avatar} name=${o.who.firstName} size=${44} />
      <${Ys} x=${o} />
    </button>
    <div class="act-main">
      <div class="act-t">${fs(o)}</div>
      ${v(o)}
    </div>
    <span class="act-side"><span class="act-when">${oe(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,w=o=>{let d=ms(o);return s`<div class="act-ms-card ${d?"money":""} ${o.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${o.who.firstName}’s profile`} onClick=${()=>Xt(o.who.username)}><${Z} a=${o.who.avatar} name=${o.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${o.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${oe(o.at,i)}</span>${!o.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${bs(o).c}`} aria-hidden="true">${d?$.pound():$.medal()}</div>
      <div class="ms-big">${o.data.label}</div>
      <div class="ms-sub">${o.data.quit}</div>
      ${n[o.id]?s`<div class="act-done">✓ ${n[o.id]}</div>`:o.who.buddy&&s`<${Vt} who=${o.who} small class="ms-cheers"
          onSent=${(y,p)=>a(h=>({...h,[o.id]:p?"Will send when you’re back online":`Sent ${y.l.toLowerCase()}`}))} />`}
    </div>`},E=o=>{let d=m[o.id],y=o.items.some(h=>!h.read),p=[...new Set(o.items.map(h=>o.kind==="cheer"?hs(h).e:"👤"))].slice(0,3).map(h=>s`<span class="stack-ic">${gt(h)}</span>`);return s`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${d?"open":""}" aria-expanded=${!!d} onClick=${()=>{C(),b(h=>({...h,[o.id]:!h[o.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(o.items.map(h=>[h.who.username,h])).values()].slice(0,3).map((h,q)=>s`<span class="stack-av" key=${h.id} style=${`z-index:${3-q}`}><${Z} a=${h.who.avatar} name=${h.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Ws(o.items)} ${o.kind==="cheer"?s`sent you ${o.items.length} cheers ${p}`:s`started following you`}</span>
          <span class="act-more">${d?"Hide":`Show all ${o.items.length}`}${$.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${oe(o.items[0].at,i)}</span>${y&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${d&&s`<div class="stack-list">${o.items.map(h=>s`<${re} key=${h.id} unread=${!h.read} onClear=${()=>It([h.id],"Cleared")} onToggle=${()=>ie([h.id])}>${k(h)}<//>`)}</div>`}
    </div>`},S=o=>o.rows.reduce((d,y)=>d+(y.group?y.items.filter(p=>!p.read).length:y.read?0:1),0);return s`
    <${M} title="Activity"
      left=${e.items.length>0?s`<button class="link act-clear-all" onClick=${zs}>Clear all</button>`:null}
      right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${e.items.length>0&&s`<div class="act-filter"><${_} small options=${rs} value=${r} onChange=${l} /></div>`}
      ${e.error&&e.items.length>0&&s`<div class="act-stale" role="status">
        <span class="act-stale-t">${$.wifiOff()} ${e.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${e.refreshing} onClick=${()=>{C(),U()}}>${e.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${e.loaded?e.error&&e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${$.wifiOff()}</div><b>${e.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${e.refreshing} onClick=${()=>{C(),U()}}>${e.refreshing?"Trying…":"Try Again"}</button></div>`:e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${$.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:c.length===0?s`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${rs.find(o=>o.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:f.map(o=>s`<section class="act-group" key=${o.b}>
          <h3 class="act-gh"><span>${o.b}</span>${S(o)>0&&s`<small>${S(o)} new</small>`}</h3>
          <div class="act-card">
            ${o.rows.map(d=>d.group?s`<${re} key=${d.id} unread=${d.items.some(y=>!y.read)} onClear=${()=>It(d.items.map(y=>y.id),`Cleared ${d.items.length}`)} onToggle=${()=>ie(d.items.map(y=>y.id))}>${E(d)}<//>`:s`<${re} key=${d.id} unread=${!d.read} onClear=${()=>It([d.id],"Cleared")} onToggle=${()=>ie([d.id])}>${d.kind==="milestone"?w(d):k(d)}<//>`)}
          </div>
        </section>`):s`<${Qe} rows=${5} avatar />`}
      ${e.items.length>0&&s`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var xt=t=>{let e=t.trim();return e&&e[0].toUpperCase()+e.slice(1)},ue=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],Us=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function ys({emoji:t,color:e,onEmoji:i,onColor:n}){let a=ue.includes(t)?ue:[t,...ue];return s`<div class="ql">
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${Us.map(r=>s`<button key=${r} role="radio" aria-checked=${r===e} aria-label=${r} class="ql-c ${r===e?"on":""}" style="--c:${r}" onClick=${()=>{C(6),n(r)}}></button>`)}
    </div>
  </div>`}function pe(){B(t=>s`<${Ks} close=${t} />`,{tall:!0})}function Ks({close:t}){let e=R(),i=new Set(e.quits.map(h=>h.kind)),n=bt.filter(h=>h.custom||!i.has(h.kind)),[a,r]=g(null),[l,m]=g(""),[b,u]=g(dt(new Date)),[c,f]=g(""),[v,k]=g("month"),[w,E]=g("✨"),[S,o]=g("#5AC8FA"),d=a?we(a):null,y=a&&b&&(a!=="other"||l.trim()),p=()=>{C(15),Y(h=>h.quits.push({id:a==="other"&&i.has("other")?`other-${ft()}`:a,kind:a,label:a==="other"?xt(l).slice(0,24):d.label,emoji:a==="other"?w:d.emoji,color:a==="other"?S:d.color,start:b,monthly:Wt(parseFloat(c)||0,v),costPer:v,best:0,resets:[]})),t(),G(`${a==="other"?xt(l):d.label} added`)};return s`
    <${M} title="Add something to quit" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!y} onClick=${p}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${n.map(h=>s`<button class="pick ${a===h.kind?"on":""}" style="--c:${h.color}" onClick=${()=>{C(),r(h.kind)}}>
          <span class="pick-e"><${ot} q=${h} /></span><span class="pick-l">${h.label}</span><span class="pick-tick">${$.check()}</span></button>`)}
      </div>
      ${a&&s`
        <${N} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${a==="other"&&s`<${J} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${h=>m(h.target.value)} /><//>`}
          <${J} label="Quit at"><input type="datetime-local" value=${b} onInput=${h=>u(h.target.value)} /><//>
          <${Jt} value=${c} per=${v} onValue=${f} onPer=${k} />
        <//>
        ${a==="other"&&s`<${N} header="Icon and colour" footer="You can change these later in Edit details.">
          <${ys} emoji=${w} color=${S} onEmoji=${E} onColor=${o} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${p}>Add</button>`}
    </div>`}function he(t){B(e=>s`<${Vs} id=${t} close=${e} />`,{tall:!0})}function Js(t){B(e=>s`<${Xs} id=${t} close=${e} />`,{tall:!0})}function Vs({id:t,close:e}){let[i,n]=g(R());L(()=>at(n),[]);let a=O(3e4),r=i.quits.find(w=>w.id===t);if(!r)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let l=F(r,a),m=l/x,b=W(r).getTime()>a,u=wt(m),c=Math.max(r.best||0,l),f=Q(r,l),v=Math.floor(l%x/36e5),k=(w,E,S)=>s`<button class="qv-act" onClick=${S}><span style=${`--c:${r.color}`}>${w}</span><small>${E}</small></button>`;return s`
    <${M} title=${r.label} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${yt} pct=${b?0:u.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${b?s`<b>${H(-m)}</b><span>until you start</span>`:s`<b>${Math.floor(m)}</b><span>${Math.floor(m)===1?"day":"days"} free</span><small>+ ${v} hr${v===1?"":"s"}</small>`}
          </div>
        <//>
        ${!b&&u.next&&s`<p class="qv-next">${H(u.next.days-m)} to <b>${u.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(c/x)}</b><span>best run</span></div>
        <div><b>${D(f,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&s`<p class="muted center tiny">Saved overall, slips included: <b>${D(xe(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!b&&k($.share(),"Share",()=>At(Ct([r],m,f)))}
        ${z(r)&&k($.pulse(),"Timeline",()=>$e(t))}
        ${!b&&k($.undo(),"I slipped",()=>{e(),setTimeout(()=>me(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>Js(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${Te(W(r),{day:"numeric",month:"short"})} · ${Me(r)} · ${K(r)} min a day</span></span>
        <span class="row-chev">${$.chevron()}</span>
      </button>
    </div>`}function Xs({id:t,close:e}){let n=R().quits.find(I=>I.id===t),[a,r]=g(n?.start||""),[l,m]=g(Ee(n)),[b,u]=g(n?.costPer||"month"),[c,f]=g(String(n?K(n):20)),[v,k]=g(n?.emoji||"✨"),[w,E]=g(n?.color||"#5AC8FA"),[S,o]=g(n?.label||"");if(!n)return s`<${M} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let d=dt(qe(new Date,60)),y=n.kind==="other",p=a&&!Number.isNaN(Yt(a).getTime())&&a<=d&&!(parseFloat(l)<0)&&(!y||S.trim()),h=()=>{p&&(C(12),Y(I=>{let P=I.quits.find(Rt=>Rt.id===t);P.start=a,P.emoji=v,P.color=w,y&&(P.label=xt(S).slice(0,24)),P.monthly=Wt(parseFloat(l)||0,b),P.costPer=b;let T=parseFloat(c);Number.isFinite(T)&&T>=0&&(P.minutes=Math.min(1440,T))}),e())},q=()=>St({title:`Remove ${n.label}`,danger:!0,text:`This removes the ${n.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Ye(),Y(I=>{I.quits=I.quits.filter(P=>P.id!==t)}),G(`${n.label} removed`)}});return s`
    <${M} title="Edit details" left=${s`<button class="link" onClick=${e}>Cancel</button>`} right=${s`<button class="link b" disabled=${!p} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${w}">${v}</span><b>${y&&xt(S)||n.label}</b></div>
      ${y&&s`<${N} header="Name"><${J} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${S} onInput=${I=>o(I.target.value)} /><//><//>`}
      <${N} header="Icon and colour">
        <${ys} emoji=${v} color=${w} onEmoji=${k} onColor=${E} />
      <//>
      <${N} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${J} label="Quit at"><input type="datetime-local" value=${a} max=${d} onInput=${I=>r(I.target.value)} /><//>
      <//>
      <${N} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Jt} value=${l} per=${b} onValue=${m} onPer=${u} />
      <//>
      <${N} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Pt[n.kind]?` Usually ${Pt[n.kind]} minutes for ${n.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${J} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${c} onInput=${I=>f(I.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${q}>Remove ${n.label} from Renuvia</button>
    </div>`}function $e(t){B(e=>s`<${Zs} initial=${t} close=${e} />`,{tall:!0})}function Zs({initial:t,close:e}){let n=R().quits.filter(c=>z(c)),[a,r]=g(t),l=n.find(c=>c.id===a)||n[0];if(!l)return s`<${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let m=F(l)/36e5,b=z(l)||[],u=c=>c===0?"Before you start":c<1?`${Math.round(c*60)} minutes`:c<48?`${c} hours`:c<336?`${Math.round(c/24)} days`:c<1440?`${Math.round(c/168)} weeks`:c<8760?`${Math.round(c/730)} months`:"1 year";return s`
    <${M} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${n.length>1&&s`<div class="pad-b"><${_} small=${n.length>3} options=${n.map(c=>({value:c.id,label:c.label}))} value=${l.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${b.map(c=>{let f=m>=c.h;return s`<li class=${f?"done":""}>
            <span class="tl-dot">${f?$.check():""}</span>
            <div class="tl-when">${u(c.h)} · ${c.area}${f?"":s` <em>in ${H((c.h-m)/24)}</em>`}</div>
            <div class="tl-title">${c.title}</div>
            <div class="tl-text">${c.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${ke}</p>
    </div>`}function me(t){B(e=>s`<${ta} id=${t} close=${e} />`,{tall:!0})}function ta({id:t,close:e}){let i=R(),n=i.quits.filter(T=>W(T)<=new Date),[a,r]=g(t&&n.some(T=>T.id===t)?t:n[0]?.id),[l,m]=g("now"),[b,u]=g(dt(new Date)),[c,f]=g([]),[v,k]=g(""),[w,E]=g(null),S=i.quits.find(T=>T.id===a);if(!S)return s`<${M} title="Slipped up" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(w)return s`
    <${M} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">${X("sprout")}</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${S.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(w.best/x)}</b><span>best run (days)</span></div>
        <div><b>${D(w.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(Ze,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${e}>I’m Okay</button>
    </div>`;let o=l==="now"?new Date:Yt(b),d=l==="now"||!Number.isNaN(o.getTime())&&o<=new Date&&o>=W(S),y=Math.max(0,(d?o:new Date)-W(S)),p=Math.max(S.best||0,y),h=Ne(S)-F(S),q=Q(S,h+y),I=T=>{C(6),f(c.includes(T)?c.filter(Rt=>Rt!==T):[...c,T])},P=()=>{d&&(Ie(S.id,{at:o,triggers:c,note:v.trim()}),C(15),E({best:p,life:q}))};return s`
    <${M} title="Slipped up" left=${s`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">${X("heart")}</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${n.length>1&&s`<${N} header="Which one">
        <div class="pad"><${_} options=${n.map(T=>({value:T.id,label:T.label}))} value=${a} onChange=${r} /></div>
      <//>`}
      <${N} header="When" footer=${d?"":s`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${_} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${m} /></div>
        ${l==="earlier"&&s`<${J} label="At"><input type="datetime-local" value=${b} max=${dt(new Date)} onInput=${T=>u(T.target.value)} /><//>`}
      <//>
      <${N} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Se.map(T=>s`<button class="chip big ${c.includes(T)?"on":""}" aria-pressed=${c.includes(T)} onClick=${()=>I(T)}>${T}</button>`)}</div>
      <//>
      <${N} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${v} onInput=${T=>k(T.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>${X("ui:medal")}</span><span>Your best run of <b>${Math.floor(p/x)} day${Math.floor(p/x)===1?"":"s"}</b> stays on record.</span></div>
        ${S.monthly>0&&s`<div><span>${X("piggy-bank")}</span><span>You’ve still saved <b>${D(q,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!d} onClick=${P}>Restart My Counter</button>
    </div>`}var lt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],be=new Set,fe=!1;function Za(){fe=!0,be.forEach(t=>t(!0))}function tn({s:t,go:e}){let[i,n]=g(!t.tourDone||fe),[a,r]=g(0),[l,m]=g(null);if(L(()=>{let v=k=>{r(0),n(k)};return be.add(v),()=>be.delete(v)},[]),L(()=>{i&&e(lt[a].tab,{quiet:!0})},[i,a]),ye(()=>{if(!i){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let v=()=>{let k=document.querySelector(`.tabbar .tab[data-tab="${lt[a].tab}"]`);if(k){let w=k.getBoundingClientRect();m(w.left+w.width/2)}};return v(),window.addEventListener("resize",v),()=>{window.removeEventListener("resize",v),document.documentElement.classList.remove("touring")}},[i,a]),!i)return null;let b=lt[a],u=a===lt.length-1,c=()=>{C(15),fe=!1,n(!1),e("home",{quiet:!0}),R().tourDone||Y(v=>{v.tourDone=!0})},f=()=>{C(),u?c():r(a+1)};return s`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${f}></div>
    <div class="tour-card" key=${a}>
      <div class="tour-top"><span class="tour-e">${gt(b.e)}</span><span class="tour-step">${a+1} of ${lt.length}</span>
        ${!u&&s`<button class="link sm tour-skip" onClick=${c}>Skip</button>`}</div>
      <h3 class="tour-t">${b.t}</h3>
      <p class="tour-d">${b.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${lt.map((v,k)=>s`<i class=${k===a?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${a>0&&s`<button class="btn btn-plain sm" onClick=${()=>{C(),r(a-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${f}>${u?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&s`<i class="tour-arrow" key=${"a"+a} style=${`left:${l}px`}></i>`}
  </div>`}var et=864e5;function gs({s:t}){let[e,i]=g(0),n=Ae(t.quits);if(!n.length)return null;let a=new Date,r=Math.floor(Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())/et),l=n[(r*7+e)%n.length];return s`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${e?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{C(),i(e+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${$.sparkle()}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var ea=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function sa(t,e,i=Date.now()){let n=i+e*et,a=t.quits.reduce((c,f)=>c+Q(f,F(f,i)),0),r=t.quits.reduce((c,f)=>c+Q(f,F(f,n)),0),l=[],m=[];for(let c of t.quits){let f=F(c,i),v=F(c,n);for(let w of z(c)||[])w.h*36e5>f&&w.h*36e5<=v&&l.push({q:c,x:w});let k=st.filter(w=>w.days*et>f&&w.days*et<=v).pop();k&&m.push({q:c,m:k,days:Math.floor(v/et)})}let b=[...t.wishlist].sort((c,f)=>c.price-f.price).filter(c=>c.price>a&&c.price<=r),u=Math.max(0,...t.quits.map(c=>Math.floor(F(c,n)/et)));return{at:n,savedNow:a,savedThen:r,gain:r-a,unlocks:l,milestones:m,wishes:b,days:u}}function ws({s:t}){let e=O(6e4),[i,n]=g(182);if(!t.quits.length)return null;let a=sa(t,i,e),r=new Date(a.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=a.unlocks.slice(-4);return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${_} small options=${ea} value=${i} onChange=${n} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${r}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${a.savedThen>0&&s`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${$.pound()}</span>Saved</span><b>${D(a.savedThen,0)}</b><small>+${D(a.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${$.calendar()}</span>Free for</span><b>${a.days} days</b><small>${a.milestones.length?`${a.milestones[a.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&s`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:m,x:b})=>s`<div class="fy-row" key=${m.id+b.h}>
          <span class="fy-dot" style="--c:${m.color}"></span>
          <span class="fy-main"><b>${b.title}</b><span>${b.text}</span></span>
        </div>`)}
        ${a.unlocks.length>l.length&&s`<div class="fy-more">and ${a.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${a.wishes.length>0&&s`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${$.gift()}</span><span>Enough for <b>${a.wishes[a.wishes.length-1].name}</b>${a.wishes.length>1?` and ${a.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function ks(t,e=Date.now()){let i=t.quits.reduce((a,r)=>a+F(r,e)/et*K(r),0),n=t.quits.filter(a=>W(a).getTime()<=e).reduce((a,r)=>a+K(r),0);return{hours:i/60,perDay:n}}var Ss=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Cs(){C(),B(t=>s`<${aa} close=${t} />`)}function aa({close:t}){let e=R(),[i,n]=g(Object.fromEntries(e.quits.map(r=>[r.id,String(K(r))]))),a=()=>{C(12),Y(r=>{r.quits.forEach(l=>{let m=parseFloat(i[l.id]);Number.isFinite(m)&&m>=0&&(l.minutes=Math.min(1440,m))})}),t()};return s`
    <${M} title="Time it took" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" onClick=${a}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${e.quits.map(r=>s`<label class="field" key=${r.id}><span class="field-l">${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${i[r.id]} onInput=${l=>n({...i,[r.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var na=V(()=>import("./c-B7UXEF3A.js"),"openProgress"),oa=V(()=>import("./c-FAADTTJS.js"),"startWorkout"),ia=V(()=>import("./c-FAADTTJS.js"),"openLogger"),ra=V(()=>import("./c-BI76H47W.js"),"openNewYear"),la=V(()=>import("./c-TQINDNGX.js"),"openSos"),As=V(()=>import("./c-TQINDNGX.js"),"openReasons");function ve(t){let e=Date.now(),i=Math.min(...t.map(n=>F(n,e)/x));At(Ct(t,i,t.reduce((n,a)=>n+Q(a,F(a,e)),0)))}function ca(t){let e=Date.now(),i=a=>Math.floor(F(a,e)/x),n=Math.floor(Math.min(...t.map(a=>F(a,e)))/x);B(a=>s`<${M} title="Share a streak" right=${s`<button class="link b" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>s`<button class="row tap" key=${r.id} onClick=${()=>{a(),setTimeout(()=>ve([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${ot} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${i(r)} day${i(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${$.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{a(),setTimeout(()=>ve(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${$.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${n} day${n===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${$.chevron()}</span></button>
      </div>
    </div>`)}function qs({s:t,go:e}){let i=t.fitness||{},n=i.active,a=f=>Math.max(0,...(i.workouts||[]).filter(v=>v.rid===f.id).map(v=>v.start)),r=[...i.routines||[]].sort((f,v)=>a(f)-a(v))[0],l=(i.workouts||[]).some(f=>ct(new Date(f.start))===ct()),[m,b,u,c]=n?[n.name,"Workout in progress","Resume",ia]:l?["Trained today",r?`Next up: ${r.name}`:"Nice work","Open",()=>e("fitness")]:r?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>oa(r)]:["Start training","Pick a starter plan or log a workout","Go",()=>e("fitness")];return s`<button class="card fx-home tap ${n?"live":""}" onClick=${c}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!n?$.check():$.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${m}</span><span class="row-sub">${b}</span></span>
    <span class="btn btn-tinted sm">${u}</span>
  </button>`}var Ts=new Set;function Tn({s:t,go:e}){let i=O(6e4),n=ct(),a=t.checkins[n],r=t.quits.reduce((p,h)=>p+(h.monthly||0),0),l=new Date(i).getHours(),m=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",b=t.goals.filter(p=>p.type==="habit"),u=t.quits.length>0,c=u&&t.quits.every(p=>p.start===t.quits[0].start),[f,v]=g(null),k=t.quits.find(p=>p.id===f)||t.quits[0],w=k?F(k,i)/x:0,E=Math.ceil((_e-i)/x),S=t.quits.filter(p=>z(p)),o=t.quits.filter(p=>F(p,i)>0),d=()=>{C(),o.length===1?ve(o):ca(o)},y=()=>Promise.all([Promise.resolve(j()).catch(()=>{}),qt(),U()]);return s`<${We} title=${s`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(i).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${ge} titleRight=${s`<${ps} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>e("profile")}><${Z} a=${t.social?.avatar} name=${kt()} size=${36} /></button><span>${m}${kt()?`, ${kt()}`:""}.</span></p>
    <${Ke} />
    <${ns} from=${.999} />

    ${!u&&s`<section class="group first"><h2 class="group-h">Training</h2><${qs} s=${t} go=${e} /></section>`}

    <section class="group ${u?"first":""}">
      ${o.length?s`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${d}>${$.share()} Share</button></div>`:s`<h2 class="group-h">${u?"Your streaks":"Get started"}</h2>`}
      ${u?s`<div class="stack">
        ${t.quits.map(p=>s`<${ha} key=${p.id} q=${p} />`)}
        ${t.quits.length<bt.length&&s`<${pa} />`}
      </div>`:s`<button class="card add-first tap" onClick=${pe}>
        <span class="row-ic" style="background:#3B9BFF">${$.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${$.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>e("checkin")}>
        ${a&&a.mood?s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${$.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${Ce[a.mood-1].l}</b>
            <span>${t.quits.map(p=>`${p.label} craving ${a[p.id]??"–"}/10`).join(" · ")}</span></span>`:s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${$.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${$.chevron()}</span>
      </button>
      ${u&&s`<div class="mt8"><${qs} s=${t} go=${e} /></div>`}
      ${b.map(p=>s`<div class="mt8" key=${p.id}><${$a} g=${p} /></div>`)}
    </section>

    ${S.length>0&&s`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${S.map(p=>{let h=F(p,i)/36e5,q=Ge(p,h);return s`<button class="row tap body-row" onClick=${()=>$e(p.id)}>
            <span class="row-ic tinted" style="--c:${p.color}" title=${q.current?q.current.area:"Getting started"}><${He} area=${q.current?q.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${q.current?q.current.title:"Just getting started"}</span>
              <span class="row-sub">${q.current?q.current.text:"Your first changes start within hours."}</span>
              ${q.next&&s`<span class="row-next">Next: ${q.next.title.toLowerCase()} in ${H(q.next.h/24-h/24)}</span>`}
            </span>
            <span class="row-chev">${$.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${u&&s`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${la}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${Ht} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${$.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>me()}>
          <span class="row-ic tinted" style="--c:#30D158">${$.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${$.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${Ve}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${$.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${$.chevron()}</span>
        </button>
        ${t.reasons.length>0?s`<button class="sup-why" onClick=${As}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(i/864e5)%t.reasons.length].text}”</span>
            </button>`:s`<button class="sup-why add" onClick=${As}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${u&&s`<${Xe} s=${t} />`}

    <${Ue} s=${t} />

    ${u&&s`<${gs} s=${t} />`}

    <${Je} />

    ${u&&s`<${da} s=${t} monthly=${r} now=${i} />`}

    ${u&&s`<${ws} s=${t} />`}

    ${u&&s`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!c&&s`<${_} small options=${t.quits.map(p=>({value:p.id,label:p.label}))} value=${k.id} onChange=${v} />`}
      </div>
      <div class="badges">
        ${st.map((p,h)=>{let q=w>=p.days,I=!q&&(h===0||w>=st[h-1].days);return s`<div class="badge ${q?"got":""} ${I?"next":""}">
            <div class="badge-medal">${q?$.check():p.short}</div>
            <div class="badge-l">${p.label}</div>
            <div class="badge-s">${q?"Earned":`in ${H(p.days-w)}`}</div>
          </div>`})}
      </div>
      ${c&&t.quits.length>1&&s`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${E>0?s`
      <button class="card ny-card tap" onClick=${ra}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${E} day${E===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:s`<button class="card ny-card tap" onClick=${na}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function da({s:t,monthly:e,now:i}){let n=ks(t,i);if(!(e>0)&&!n.perDay)return null;let a=n.hours>=10?Math.round(n.hours):n.hours.toFixed(1),r=t.quits.filter(m=>m.monthly>0),l=r.length>0&&r.every(m=>m.costPer==="week");return s`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${e>0&&s`<button class="wb-col tap" onClick=${Ms}>
          <span class="kicker">${$.pound()} Money</span>
          <${ua} quits=${t.quits} />
          <span class="mc-sub">${l?`${D(e/De,0)} a week`:`${D(e,0)} a month`} · ${D(e*12,0)} a year</span>
        </button>`}
        ${n.perDay>0&&s`<button class="wb-col tap" onClick=${Cs}>
          <span class="kicker">${$.clock()} Time</span>
          <div class="mc-big">${a}<small> hrs</small></div>
          <span class="mc-sub">About ${Ss(n.perDay)} a day</span>
        </button>`}
      </div>
      ${e>0&&s`<button class="wb-wish tap" onClick=${Ms}><${fa} s=${t} /></button>`}
    </div>
  </section>`}function ua({quits:t}){let e=O(1e3);return s`<div class="mc-big">${D(t.reduce((i,n)=>i+Q(n,F(n,e)),0))}</div>`}function pa(){return s`<button class="card quit-card qc-add tap" onClick=${pe} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${$.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${$.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function ha({q:t}){let e=O(1e3),i=W(t).getTime();if(i>e){let{d:f,h:v,m:k}=Qt(i-e);return s`<button class="card quit-card tap" onClick=${()=>he(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${ot} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${f}</b><small>${f===1?"day":"days"}</small></span><span><b>${nt(v)}</b><small>hrs</small></span><span><b>${nt(k)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${W(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let n=F(t,e),{d:a,h:r,m:l,s:m}=Qt(n),b=n/x,u=wt(b),c=!!u.prev&&b-u.prev.days<1&&!Ts.has(`${t.id}:${u.prev.days}`);return c&&Ts.add(`${t.id}:${u.prev.days}`),s`<button class="card quit-card tap" onClick=${()=>he(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${ot} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&s`<span class="qc-saved">${D(Q(t,n))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${a}</b><small>${a===1?"day":"days"}</small></span>
        <span><b>${nt(r)}</b><small>hrs</small></span>
        <span><b>${nt(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${nt(m)}</b><small>sec</small></span>
      </div>
      <${yt} pct=${u.pct} size=${70} stroke=${8} color=${t.color} live className=${c?"ring-burst":""}>
        ${u.next?s`<span class="ring-txt" aria-label=${`Next milestone ${Ut[u.next.days]}, ${Kt(u.next.days-b)} to go`}><small>next</small><b>${Ut[u.next.days]}</b><small>in ${Kt(u.next.days-b)}</small></span>`:s`<span class="ring-txt">${X("trophy")}</span>`}
      <//>
    </div>
    <div class="qc-foot">${u.next?`Next milestone: ${u.next.label}, in ${H(u.next.days-b)}`:"Every milestone earned. Legend."}</div>
  </button>`}function $a({g:t}){let e=(t.ticks||[]).includes(ct()),i=Re(t);return s`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${t.color}`}><${Ht} g=${t} /></span>
    <span class="cc-main"><b>${t.name}</b>
      <span>${i.value>0?`${i.value} ${i.unit} streak`:je(t)}</span></span>
    <button class="tick ${e?"on":""}" style="--c:${t.color}" aria-pressed=${e} aria-label=${`Mark ${t.name} done today`}
      onClick=${n=>{n.stopPropagation(),ze(t.id)}}>${$.check()}</button>
  </div>`}var Is=(t,e=Date.now())=>t.quits.reduce((i,n)=>i+Q(n,F(n,e)),0),ma=(t,e=Date.now())=>t.quits.filter(i=>F(i,e)>0).reduce((i,n)=>i+(n.monthly||0),0)*12/52;function Fs(t=""){let e=t.toLowerCase();return/game|console|laptop|computer|pc\b/.test(e)?$.laptop():/phone/.test(e)?$.phone():/earbud|headphone|audio|speaker/.test(e)?$.headphones():/gym|weights|bike|fitness/.test(e)?$.dumbbell():/takeaway|meal|dinner|food|restaurant/.test(e)?$.heart():/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(e)?$.compass():/trainer|shoe|clothes|jacket|outfit/.test(e)?$.person():/gig|festival|ticket|concert|show/.test(e)?$.star():/camera/.test(e)?$.camera():$.gift()}var Ds=(t,e,i)=>e>0?new Date(i+t/e*7*x):null,Es=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function ba(t,e,i,n,a){let r=Math.max(0,...t.quits.map(b=>F(b,a)))/x,l=[...e].sort((b,u)=>b.price-u.price),m=[];for(let b of st.filter(u=>u.days>r&&u.days>=7).slice(0,5)){let u=i+n*(b.days-r)/7,c=l.findIndex(f=>f.price<=u);c>=0&&(m.push({m:b,w:l[c]}),l.splice(c,1))}return m}function fa({s:t}){let e=O(6e4),i=Is(t,e),n=[...t.wishlist].sort((l,m)=>l.price-m.price);if(!n.length)return s`<div class="wish-line add"><span class="wish-ic">${$.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let a=n.filter(l=>l.price<=i),r=n.find(l=>l.price>i);return s`<div class="wish-line">
    ${a.length>0&&s`<div class="wl-got">${$.check()} That’s ${a[a.length-1].name}${a.length>1?` and ${a.length-1} more`:""}</div>`}
    ${r&&s`<div class="wl-next"><span>Next: ${r.name}</span><b>${Math.floor(i/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,i/r.price*100)}%"></i></div>`}
  </div>`}function Ms(){B(t=>s`<${va} close=${t} />`,{tall:!0})}function va({close:t}){let[e,i]=g(R());L(()=>at(i),[]);let n=O(1e3),a=Is(e,n),r=ma(e,n),[l,m]=g(""),[b,u]=g(""),c=[...e.wishlist].sort((o,d)=>o.price-d.price),f=new Set(e.wishlist.map(o=>o.name.toLowerCase())),v=o=>{C(10),Y(d=>{d.wishlist.push({id:ft(),emoji:"",name:o.name.trim().slice(0,40),price:+o.price})})},k=l.trim()&&parseFloat(b)>0,w=ba(e,c,a,r,n),E=c.find(o=>o.price>a),S=c.length?r?E?`At about ${D(r,0)} a week, you’ll have enough for ${E.name.charAt(0).toLowerCase()+E.name.slice(1)} by ${Es(Ds(E.price-a,r,n))}.${w[0]?` At ${w[0].m.label}, treat yourself to ${w[0].w.name.charAt(0).toLowerCase()+w[0].w.name.slice(1)}?`:""}`:"You could buy everything on your list already. Time to add something bigger, or treat yourself.":"Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.":"Add something you’d love, and Renu works out when your savings get you there.";return s`
    <${M} title="What it could buy" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${D(a)}</div>
        ${r>0&&s`<div class="wl-rate">About ${D(r,0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${$.sparkle()} Renu’s take</span><p>${S}</p></div>
      </div>

      ${c.length>0&&s`<${N} header="Saving for">
        ${c.map(o=>{let d=Math.min(1,a/o.price),y=d<1?Ds(o.price-a,r,n):null;return s`<div class="row wish-row" key=${o.id}>
            <span class="row-ic ai-ic">${Fs(o.name)}</span>
            <span class="row-main"><span class="row-title">${o.name}</span>
              <span class="row-sub">${d>=1?"You could buy this now":`${D(o.price-a,0)} to go${y?` · ready around ${Es(y)}`:""}`}</span>
              <span class="wl-bar"><i style="width:${d*100}%"></i></span></span>
            <span class="row-detail">${D(o.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${o.name}`} onClick=${()=>Y(p=>{p.wishlist=p.wishlist.filter(h=>h.id!==o.id)})}>${$.trash()}</button>
          </div>`})}
      <//>`}

      ${w.length>0&&s`<${N} header="Treat yourself at" footer="Renu matched your list to your next milestones, by what you’ll have saved by then.">
        ${w.map(({m:o,w:d})=>s`<div class="row wl-rw" key=${o.days}>
          <span class="row-ic ai-ic">${$.medal()}</span>
          <span class="row-main"><span class="row-title">${o.label}</span><span class="row-sub">${d.name}</span></span>
          <span class="row-detail">${D(d.price,0)}</span>
        </div>`)}
      <//>`}

      <${N} header="Add your own">
        <div class="wish-add">
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${o=>m(o.target.value)} aria-label="What you’d like" />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${b} onInput=${o=>u(o.target.value)} aria-label="Price" /></span>
          <button class="btn sm wl-add" disabled=${!k} onClick=${()=>{v({name:l,price:parseFloat(b)}),m(""),u("")}}>Add</button>
        </div>
      <//>
      ${Bt.some(o=>!f.has(o.name.toLowerCase()))&&s`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${Bt.filter(o=>!f.has(o.name.toLowerCase())).map(o=>s`<button key=${o.name} class="wl-idea" onClick=${()=>v(o)}>
          <span class="wl-idea-ic">${Fs(o.name)}</span><span>${o.name}</span><b>${D(o.price,0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`}export{ga as a,wa as b,j as c,ka as d,xs as e,Sa as f,Ca as g,ns as h,U as i,Oa as j,Pa as k,de as l,Ya as m,vs as n,pe as o,he as p,$e as q,Za as r,tn as s,Tn as t,Is as u,Ms as v};
