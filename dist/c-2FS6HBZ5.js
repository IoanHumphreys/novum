import{a as xa,b as Ia,c as qa,d as La,e as us,f as Ba,g as Oa,h as Pa,i as Ra,j as Wa,k as ee,m as ja,n as Ae,p as ps,q as Ha,r as Ka,v as za,x as _a}from"./c-6CHTNWH4.js";import{f as sn}from"./c-JO33LDOH.js";import{a as en,b as Wt,c as Et}from"./c-ZKU4WJYE.js";import{d as an}from"./c-VZGU7LEP.js";import{a as ms,e as Qa,g as Ua,h as Va,i as vt,m as Ja,n as Xa,o as bs,p as Rt,q as Te,u as Za,v as tn}from"./c-PCV2SS7L.js";import{d as De,j as Ee}from"./c-PER5UMOI.js";import{a as H,b as st,c as Bt,d as $t,e as ls,f as rs,g as Ot,h as Se,i as Ta,j as Ma,k as cs,l as Ce,m as Pt,n as it,o as ds,q as Fa,r as Na}from"./c-LLNR2WE5.js";import{c as Ya,d as $s,e as hs,f as Ga}from"./c-W4XGHIZU.js";import{$ as ke,A as ga,B as fa,E as es,G as ya,W as ss,aa as ka,ba as wa,c as nt,d as ca,ea as as,f as Ze,fa as Sa,ga as ns,i as da,j as ua,p as pa,q as $a,r as ye,s as ha,t as ts,u as ma,y as ba,z as va}from"./c-YJQ2UKYE.js";import{$ as Zs,A as Qs,Aa as os,Ba as D,Ca as Q,D as me,Da as g,E as Us,F as Ke,Fa as At,G as St,Ga as Ca,H as W,Ha as q,I as Jt,Ia as te,J as Xt,K as Zt,Ka as M,L as dt,La as Dt,M as Vs,Ma as U,N as ze,Na as ot,O as X,Oa as E,P as Y,Pa as O,Q as et,Qa as G,R as Js,Ra as is,S as I,Sa as Aa,T as It,Ta as Da,Ua as T,V as _e,Va as we,W as B,Wa as Ea,X as be,Xa as bt,_ as Xs,aa as Z,b as v,ba as R,c as K,ca as ta,d as Rs,da as Qe,e as mt,ea,f as e,fa as sa,ga as J,h as $e,ha as Ue,i as he,ia as ve,j as Ft,ja as aa,k as Ws,ka as na,l as js,m as ut,ma as oa,n as Nt,o as Ys,oa as qt,p as Gs,pa as Ve,q as Hs,qa as ge,r as Ks,ra as Je,s as pt,sa as fe,t as zs,ta as Lt,u as _s,ua as ia,v as Vt,va as la,w as He,wa as Ct,xa as ra,y as xt,za as Xe}from"./c-ZWYCWOD3.js";var ys=t=>`novum.sync:${t}`,fs=new Set,se={state:"idle",at:0,error:""},jt=null,Ne=null,vs=!1,Me=!1,Fe=null,ks=()=>{try{return JSON.parse(localStorage.getItem(ys(jt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},ws=t=>{try{localStorage.setItem(ys(jt),JSON.stringify(t))}catch{}},gs=t=>{se={...se,...t},fs.forEach(a=>a(se))},on=()=>se,ln=t=>(fs.add(t),()=>fs.delete(t));async function nn(t){let a=await Ze("PUT","/data",{data:I(),baseVersion:t.version});ws({version:a.version,dirty:!1})}async function lt(){if(!(!jt||!nt())){if(vs){Me=!0;return}vs=!0,gs({state:"syncing"});try{let t=ks(),a=await Ze("GET","/data");if(a.version>t.version){let n=I();!t.dirty||(a.data?.savedAt||0)>=(n.savedAt||0)?(be(a.data,{remote:!0}),t={version:a.version,dirty:!1},ws(t)):(t={version:a.version,dirty:!0},await nn(t))}else(t.dirty||a.version===0)&&await nn({...t,version:a.version});gs({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Me=!0:gs({state:t.offline?"offline":"error",error:t.message})}finally{vs=!1,Me&&(Me=!1,setTimeout(lt,300))}}}var rn=()=>{document.visibilityState==="visible"&&lt()};function hi(t){return xe(),jt=t,Fe=It((a,n)=>{if(n.remote)return;let s=ks();s.dirty||ws({...s,dirty:!0}),clearTimeout(Ne),Ne=setTimeout(lt,2e3)}),window.addEventListener("online",lt),document.addEventListener("visibilitychange",rn),lt()}function xe(){Fe&&Fe(),Fe=null,clearTimeout(Ne),window.removeEventListener("online",lt),document.removeEventListener("visibilitychange",rn),jt=null,se={state:"idle",at:0,error:""}}async function cn(){clearTimeout(Ne),jt&&ks().dirty&&await lt()}function Ss(t){try{localStorage.removeItem(ys(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var Es=()=>{let t=nt()?.user?.id;return t?`novum.activity.${t}`:""};function jn(){try{let t=JSON.parse(localStorage.getItem(Es())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function hn(t){try{Es()&&localStorage.setItem(Es(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var mn=()=>{let t=jn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},j=mn(),ne=new Set,ie=0,ae=null,Ie=new Set,Gt=()=>Ie.forEach(t=>t(j));function ht(){return ae||(j={...j,refreshing:!0},Gt(),ae=(async()=>{try{let t=await ke(),a=t.items.filter(n=>!ne.has(n.id));j={...t,items:a,unread:a.filter(n=>!n.read).length,loaded:!0,error:""},ie=Date.now(),hn(j)}catch(t){j={...j,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return j={...j,refreshing:!1},ae=null,Gt(),j})(),ae)}function Si(){j={items:[],unread:0,loaded:!1},ie=0,Yt=null,Gt()}function Ci(){j=mn(),ie=0,Yt=null,Gt()}var bn=45e3,Le=null,vn=()=>{document.visibilityState==="visible"&&Date.now()-ie>5e3&&ht()};function Yn(){Le||(Le=setInterval(()=>{document.visibilityState==="visible"&&ht()},bn),document.addEventListener("visibilitychange",vn))}function Gn(){clearInterval(Le),Le=null,document.removeEventListener("visibilitychange",vn)}function le(){let[t,a]=v(j);return K(()=>(Ie.add(a),Yn(),Date.now()-ie>bn&&ht(),()=>{Ie.delete(a),Ie.size||Gn()}),[]),t}var Yt=null,Ts=!1;function Ai(){let t=le(),[a,n]=v(null);if(K(()=>{if(!t.loaded||t.error)return;if(Yt===null){Yt=new Set(t.items.map(l=>l.id));return}let o=t.items.filter(l=>!Yt.has(l.id)&&!l.read);t.items.forEach(l=>Yt.add(l.id)),o.length&&!Ts&&(D(12),n({x:o[0],more:o.length-1,at:Date.now()}))},[t.items]),K(()=>{if(!a)return;let o=setTimeout(()=>n(null),6e3);return()=>clearTimeout(o)},[a]),!a)return null;let{x:s,more:i}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),n(null),Cn()}}>
    <${vt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${Sn(s)}${i>0&&e` <span class="muted">and ${i} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${o=>{o.stopPropagation(),n(null)}}>${g.plus()}</span>
  </button>`}function gn(){let t=le();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${Cn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var Cs=(t,a)=>{let n=Math.floor((a-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let s=Math.floor(n/60);if(s<24)return`${s}h ago`;let i=Math.floor(s/24);return i<7?`${i}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Hn={kind:"water",e:"💧",l:"Watered your garden"},fn=t=>t.data?.kind==="water"?Hn:xt.find(a=>a.kind===t.data?.kind)||xt[0],yn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},kn=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function wn(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:kn(t)?{ic:"pound",c:"#30D158"}:yn[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Kn=({x:t})=>{let a=wn(t);return e`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${g[a.ic]()}</i>`};function Sn(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let n=fn(t);return e`${a} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function zn(t){let a=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function _n(t,a){let n=new Date(a);n.setHours(0,0,0,0);let s=n.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var Qn={cheer:1,follow:1};function Un(t,a){let n=[];for(let s of t){let i=_n(s.at,a);(!n.length||n[n.length-1].b!==i)&&n.push({b:i,rows:[]}),n[n.length-1].rows.push(s)}for(let s of n){let i=[],o={};for(let l of s.rows)Qn[l.kind]&&s.rows.filter(c=>c.kind===l.kind).length>=2?(o[l.kind]||(o[l.kind]={group:!0,kind:l.kind,id:`g:${s.b}:${l.kind}`,items:[],at:l.at},i.push(o[l.kind])),o[l.kind].items.push(l)):i.push(l);s.rows=i}return n}var Vn=t=>t.filter(a=>!a.read).length;function oe(t){j={...j,items:t,unread:Vn(t)},hn(j),Gt()}var dn=4500;function qe(t,a){let n=j.items.filter(l=>t.includes(l.id));if(!n.length)return;t.forEach(l=>ne.add(l)),oe(j.items.filter(l=>!t.includes(l.id)));let s=!1,i=!j.items.length&&t.length>1,o=Math.max(...n.map(l=>l.at));T(a,{ms:dn,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(l=>ne.delete(l)),oe([...j.items,...n].sort((l,c)=>c.at-l.at))}}}),setTimeout(async()=>{if(!s){try{await(i?as(null,o):Promise.all(t.map(l=>as(l))))}catch(l){t.forEach(c=>ne.delete(c)),oe([...j.items,...n].sort((c,d)=>d.at-c.at)),T(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>ne.delete(l))}},dn+200)}function Jn(){it({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),qe(j.items.map(t=>t.id),"All cleared")}})}async function As(t){let a=j.items.filter(s=>t.includes(s.id));if(!a.length)return;let n=a.every(s=>s.read);D(10),oe(j.items.map(s=>t.includes(s.id)?{...s,read:!n}:s));try{await Promise.all(t.map(s=>wa(s,n)))}catch(s){oe(j.items.map(i=>t.includes(i.id)?{...i,read:n}:i)),T(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var un=88;function Ds({onClear:t,onToggle:a,unread:n,children:s}){let[i,o]=v(0),[l,c]=v(!1),[d,r]=v(!1),p=mt(null),b=mt(0),u=y=>{b.current=y,o(y)},h=()=>{D(12),r(!0),setTimeout(t,260)},$=()=>{u(0),a()},w=y=>{let f=y.touches[0];p.current={x:f.clientX,y:f.clientY,base:b.current,dir:null}},k=y=>{let f=p.current;if(!f)return;let S=y.touches[0],C=S.clientX-f.x,P=S.clientY-f.y;f.dir||(Math.abs(C)>8&&Math.abs(C)>Math.abs(P)?(f.dir="h",c(!0)):Math.abs(P)>8&&(f.dir="v")),f.dir==="h"&&u(Math.max(-220,Math.min(140,f.base+C)))},m=()=>{let y=p.current;p.current=null,c(!1),!(!y||y.dir!=="h")&&(b.current>70?$():b.current<-160?h():u(b.current<-un/2?-un:0))};return e`<div class="act-swipe ${d?"gone":""} ${i<0||l?"open":""} ${i>0?"right":""}">
    <span class="act-mark ${i>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${i<0?0:-1} aria-hidden=${i<0?"false":"true"} onClick=${h}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${d?-420:i}px)`}
      onTouchStart=${w} onTouchMove=${k} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${y=>{b.current&&(y.stopPropagation(),y.preventDefault(),u(0))}}>
      ${s}
    </div>
  </div>`}var pn=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function Cn(){q(t=>e`<${Xn} close=${t} />`,{tall:!0})}function Xn({close:t}){let a=le(),n=Q(6e4),[s,i]=v({}),[o,l]=v("all"),[c,d]=v({});K(()=>(Ts=!0,()=>{Ts=!1}),[]),K(()=>{ht().then(m=>{m.unread&&ka().then(()=>{j={...j,unread:0},Gt()}).catch(()=>{})})},[]);let r=async(m,y,f)=>{D(10);try{await y(),i(S=>({...S,[m.id]:f})),T(f),Rt()}catch(S){T(S.message),S.queued&&i(C=>({...C,[m.id]:"Will send when you’re back online"}))}},p=a.items.filter(m=>o==="all"||yn[m.kind]?.f===o),b=Un(p,n),u=m=>s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?e`<${ms} who=${m.who} small class="act-cheers"
        onSent=${(y,f)=>i(S=>({...S,[m.id]:f?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?e`<button class="act-chip" onClick=${()=>r(m,()=>ya(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:m.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(m,()=>es(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(m,()=>es(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(m,()=>ss(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(m,()=>ss(m.who.username,!1),"Declined")}>Decline</button></div>`:null,h=m=>e`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>bs(m.who.username)}>
      <${vt} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Kn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${Sn(m)}</div>
      ${u(m)}
    </div>
    <span class="act-side"><span class="act-when">${Cs(m.at,n)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,$=m=>{let y=kn(m);return e`<div class="act-ms-card ${y?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>bs(m.who.username)}><${vt} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${Cs(m.at,n)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${wn(m).c}`} aria-hidden="true">${y?g.pound():g.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&e`<${ms} who=${m.who} small class="ms-cheers"
          onSent=${(f,S)=>i(C=>({...C,[m.id]:S?"Will send when you’re back online":`Sent ${f.e} ${f.l.toLowerCase()}`}))} />`}
    </div>`},w=m=>{let y=c[m.id],f=m.items.some(C=>!C.read),S=[...new Set(m.items.map(C=>m.kind==="cheer"?fn(C).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${f?"new":""} ${y?"open":""}" aria-expanded=${!!y} onClick=${()=>{D(),d(C=>({...C,[m.id]:!C[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(C=>[C.who.username,C])).values()].slice(0,3).map((C,P)=>e`<span class="stack-av" key=${C.id} style=${`z-index:${3-P}`}><${vt} a=${C.who.avatar} name=${C.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${zn(m.items)} ${m.kind==="cheer"?e`sent you ${m.items.length} cheers ${S}`:e`started following you`}</span>
          <span class="act-more">${y?"Hide":`Show all ${m.items.length}`}${g.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${Cs(m.items[0].at,n)}</span>${f&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${y&&e`<div class="stack-list">${m.items.map(C=>e`<${Ds} key=${C.id} unread=${!C.read} onClear=${()=>qe([C.id],"Cleared")} onToggle=${()=>As([C.id])}>${h(C)}<//>`)}</div>`}
    </div>`},k=m=>m.rows.reduce((y,f)=>y+(f.group?f.items.filter(S=>!S.read).length:f.read?0:1),0);return e`
    <${M} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${Jn}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${U} small options=${pn} value=${o} onChange=${l} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span class="act-stale-t">${g.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),ht()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${g.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),ht()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${g.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:p.length===0?e`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${pn.find(m=>m.value===o).label.toLowerCase()} in the last 60 days.</p></div>`:b.map(m=>e`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${k(m)>0&&e`<small>${k(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(y=>y.group?e`<${Ds} key=${y.id} unread=${y.items.some(f=>!f.read)} onClear=${()=>qe(y.items.map(f=>f.id),`Cleared ${y.items.length}`)} onToggle=${()=>As(y.items.map(f=>f.id))}>${w(y)}<//>`:e`<${Ds} key=${y.id} unread=${!y.read} onClear=${()=>qe([y.id],"Cleared")} onToggle=${()=>As([y.id])}>${y.kind==="milestone"?$(y):h(y)}<//>`)}
          </div>
        </section>`):e`<${we} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Ht=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"bot",e:"💬",t:"Bot",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. You can change its look and name."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"progress",e:"📈",t:"Progress",d:"Rings, charts and your check-in calendar, so you can see how far you’ve come."},{tab:"profile",e:"🤝",t:"Profile",d:"Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],Ms=new Set,Fs=!1;function An(){Fs=!0,Ms.forEach(t=>t(!0))}function Mi({s:t,go:a}){let[n,s]=v(!t.tourDone||Fs),[i,o]=v(0),[l,c]=v(null);if(K(()=>{let u=h=>{o(0),s(h)};return Ms.add(u),()=>Ms.delete(u)},[]),K(()=>{n&&a(Ht[i].tab,{quiet:!0})},[n,i]),Rs(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let u=()=>{let h=document.querySelector(`.tabbar .tab[data-tab="${Ht[i].tab}"]`);if(h){let $=h.getBoundingClientRect();c($.left+$.width/2)}};return u(),window.addEventListener("resize",u),()=>{window.removeEventListener("resize",u),document.documentElement.classList.remove("touring")}},[n,i]),!n)return null;let d=Ht[i],r=i===Ht.length-1,p=()=>{D(15),Fs=!1,s(!1),a("home",{quiet:!0}),I().tourDone||B(u=>{u.tourDone=!0})},b=()=>{D(),r?p():o(i+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${i}>
      <div class="tour-top"><span class="tour-e">${d.e}</span><span class="tour-step">${i+1} of ${Ht.length}</span>
        ${!r&&e`<button class="link sm tour-skip" onClick=${p}>Skip</button>`}</div>
      <h3 class="tour-t">${d.t}</h3>
      <p class="tour-d">${d.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Ht.map((u,h)=>e`<i class=${h===i?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${i>0&&e`<button class="btn btn-plain sm" onClick=${()=>{D(),o(i-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${r?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&e`<i class="tour-arrow" key=${"a"+i} style=${`left:${l}px`}></i>`}
  </div>`}var Dn=t=>Jt(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function re(){D(),q(t=>e`<${Zn} close=${t} />`,{tall:!0})}function Zn({close:t}){let[a,n]=v(I()),s=()=>n(I()),i=W(),o=a.events.filter(c=>c.date>=i&&!c.outcome).sort((c,d)=>c.date.localeCompare(d.date)),l=pt.filter(c=>a.plans[c]);return e`
    <${M} title="Plan ahead" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${E} header="Tough days coming up" footer="Novum reminds you the evening before and on the morning, then asks how it went.">
        ${o.map(c=>e`<${O} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===i?"Today":Dn(c.date)} chevron
          onClick=${()=>Be(c,s)} />`)}
        <${O} icon=${g.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>Be(null,s)} />
      <//>
      <${E} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${l.map(c=>e`<${O} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${a.plans[c]}`} chevron onClick=${()=>Ns(c,s)} />`)}
        ${pt.filter(c=>!a.plans[c]).length>0&&e`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${pt.filter(c=>!a.plans[c]).map(c=>e`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>Ns(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function Ns(t,a){q(n=>e`<${to} trigger=${t} close=${()=>{n(),a?.()}} />`)}function to({trigger:t,close:a}){let[n,s]=v(I().plans[t]||""),i=()=>{D(12),B(o=>{o.plans={...o.plans},n.trim()?o.plans[t]=n.trim().slice(0,120):delete o.plans[t]}),T(n.trim()?"Plan saved 🧭":"Plan removed"),a()};return e`
    <${M} title=${`If: ${t.toLowerCase()}`} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" onClick=${i}>Save</button>`} />
    <div class="sheet-body">
      <${E} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${o=>s(o.target.value)}></textarea>
      <//>
      <${E} header="Ideas">
        <div class="chip-row">${(me[t]||me.Other).map(o=>e`<button key=${o} class="chip ${n===o?"on":""}" style="--c:#5E5CE6" onClick=${()=>{D(),s(o)}}>${o}</button>`)}</div>
      <//>
      ${I().plans[t]&&e`<button class="btn btn-plain danger block" onClick=${()=>{s(""),B(o=>{o.plans={...o.plans},delete o.plans[t]}),T("Plan removed"),a()}}>Remove this plan</button>`}
    </div>`}function Be(t,a){q(n=>e`<${eo} ev=${t} close=${()=>{n(),a?.()}} />`,{tall:!0})}function eo({ev:t,close:a}){let[n,s]=v(t||{title:"",emoji:"🎉",date:W(dt(new Date,1)),trigger:"",plan:""}),i=r=>p=>s({...n,[r]:p.target.value}),o=n.title.trim()&&n.date,l=()=>{if(!o)return;D(12);let r={...n,title:n.title.trim().slice(0,40),plan:(n.plan||"").trim().slice(0,160)};B(p=>{t?p.events=p.events.map(b=>b.id===t.id?{...b,...r}:b):p.events=[...p.events,{...r,id:et(),outcome:null}]}),T(t?"Saved":"Added. You’ll get a reminder the evening before 📅"),a()},c=n.trigger?me[n.trigger]||[]:[],d=n.trigger&&I().plans[n.trigger];return e`
    <${M} title=${t?"Tough day":"Add a tough day"} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!o} onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${E} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${n.emoji} onInput=${i("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${n.title} onInput=${i("title")} /></div>
        <div class="emoji-strip">${Us.map(r=>e`<button key=${r} class=${n.emoji===r?"on":""} onClick=${()=>s({...n,emoji:r})}>${r}</button>`)}</div>
      <//>
      <${E} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${W()} value=${n.date} onInput=${i("date")} /></span></label>
      <//>
      <${E} header="What might set you off?">
        <div class="chip-row">${pt.map(r=>e`<button key=${r} class="chip ${n.trigger===r?"on":""}" style="--c:#FF9F0A" onClick=${()=>{D(),s({...n,trigger:n.trigger===r?"":r})}}>${r}</button>`)}</div>
      <//>
      <${E} header="My plan" footer=${d&&!n.plan?e`Your if-then plan for ${n.trigger.toLowerCase()}: <b>${d}</b>. <button class="link sm" onClick=${()=>s({...n,plan:d})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${n.plan} onInput=${i("plan")}></textarea>
        ${c.length>0&&e`<div class="chip-row pad-chips">${c.map(r=>e`<button key=${r} class="chip" style="--c:#FF9F0A" onClick=${()=>{D(),s({...n,plan:n.plan?`${n.plan.replace(/[.\s]*$/,"")}. ${r}`:r})}}>＋ ${r}</button>`)}</div>`}
      <//>
      ${t&&e`<button class="btn btn-plain danger block" onClick=${()=>{B(r=>{r.events=r.events.filter(p=>p.id!==t.id)}),T("Removed"),a()}}>Delete</button>`}
    </div>`}function En({s:t}){let a=W(),n=W(dt(new Date,-3)),s=W(dt(new Date,14)),i=t.events.filter(d=>!d.outcome&&d.date<a&&d.date>=n),o=t.events.filter(d=>!d.outcome&&d.date===a),l=t.events.filter(d=>!d.outcome&&d.date>a&&d.date<=s).sort((d,r)=>d.date.localeCompare(r.date));if(!i.length&&!o.length&&!l.length)return null;let c=(d,r)=>{D(r==="quit"?20:10),B(p=>{p.events=p.events.map(b=>b.id===d.id?{...b,outcome:r}:b)}),T(r==="quit"?`You got through ${d.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${re}>See all</button></div>
    <div class="stack">
      ${i.map(d=>e`<div class="card ev-card ask" key=${d.id}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><b>How did ${d.title} go?</b><small>${Dn(d.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(d,"quit")}>Stayed quit 💪</button><button class="btn btn-plain sm" onClick=${()=>c(d,"slip")}>I slipped</button></div>
      </div>`)}
      ${o.map(d=>e`<button class="card ev-card today tap" key=${d.id} onClick=${()=>Be(d)}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${d.title}</b></span></div>
        ${d.plan?e`<p class="ev-plan"><span>Your plan</span>${d.plan}</p>`:e`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${l.length>0&&e`<div class="card list">${l.map(d=>{let r=Vs(new Date,Jt(d.date));return e`<${O} key=${d.id} icon=${d.emoji} iconBg="#FF9F0A" title=${d.title} detail=${r===1?"Tomorrow":`in ${r} days`} chevron onClick=${()=>Be(d)} />`})}</div>`}
    </div>
  </section>`}function Tn({s:t,picked:a,onPick:n}){let s=a.map(o=>t.plans[o]&&{t:o,p:t.plans[o]}).filter(Boolean)[0],i=[...pt].sort((o,l)=>(t.plans[l]?1:0)-(t.plans[o]?1:0));return e`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${i.map(o=>e`<button key=${o} class="chip sm ${a.includes(o)?"on":""} ${t.plans[o]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{D(),n(o)}}>${t.plans[o]?"🧭 ":""}${o}</button>`)}</div>
    ${s?e`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:a.length>0?e`<button class="link sm sos-plan-add" onClick=${()=>Ns(a[0])}>No plan for ${a[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var so=bt(()=>import("./c-UZ2SQB3X.js"),"openRecap");function Yi({s:t,go:a}){let[n,s]=v(30),i=Date.now(),o=t.goals.filter(A=>A.period==="2027"),l=Nt.map(A=>{let L=o.filter(rt=>rt.category===A.id);return L.length?{...A,pct:L.reduce((rt,at)=>rt+Ct(at,t).pct,0)/L.length,n:L.length}:null}).filter(Boolean),c=o.length?o.reduce((A,L)=>A+Ct(L,t).pct,0)/o.length:0,d=Bt.getTime(),r=i>=d?Math.min(365,Math.floor((i-d)/H)+1):0,p=Math.ceil((d-i)/H),u=t.goals.map(A=>Ct(A,t)).filter(A=>A.pct>=1).length,h=t.goals.filter(A=>A.type==="habit").reduce((A,L)=>Math.max(A,Lt(L).value),0),$=t.quits.reduce((A,L)=>A+J(L,R(L,i)),0),w=Array.from({length:n},(A,L)=>W(dt(new Date,L-n+1))),k=w.map(A=>t.checkins[A]?.mood??null),m=t.quits.map(A=>({name:A.label,color:A.color,values:w.map(L=>t.checkins[L]?.[A.id]??null)})),y=(()=>{let A=Object.keys(t.checkins).sort().filter(yt=>t.quits.some(kt=>t.checkins[yt][kt.id]!=null));if(A.length<6)return null;let L=yt=>{let kt=yt.flatMap(zt=>t.quits.map(wt=>t.checkins[zt][wt.id]).filter(wt=>wt!=null));return kt.reduce((zt,wt)=>zt+wt,0)/kt.length},rt=Math.min(7,Math.floor(A.length/2)),at=L(A.slice(0,rt)),tt=L(A.slice(-rt));if(at===0)return null;let ft=Math.round((tt-at)/at*100);return ft<0?`Cravings are down ${-ft}% compared with your first check-ins.`:ft>0?`Cravings are up ${ft}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),f={};t.cravings.forEach(A=>(A.triggers||[]).forEach(L=>{f[L]=(f[L]||0)+1}));let S=Object.entries(f).sort((A,L)=>L[1]-A[1]).slice(0,6),C=Array(24).fill(0);t.cravings.forEach(A=>{C[new Date(A.t).getHours()]++});let P=C.indexOf(Math.max(...C)),z=`${st(P)}:00–${st((P+1)%24)}:00`,_=new Set([...Object.keys(t.checkins),...t.goals.flatMap(A=>A.ticks||[])]),N=Array.from({length:12},(A,L)=>{let rt=new Date(2027,L+1,0).getDate(),at=0;for(let tt=1;tt<=rt;tt++)_.has(`2027-${st(L+1)}-${st(tt)}`)&&at++;return{m:L,pct:at/rt,future:new Date(2027,L,1)>i}});return e`<${Dt} title="Progress">
    <${an} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${so}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>`}
    ${o.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${Ca} size=${150} stroke=${14} gap=${3} rings=${l.slice(0,5).map(A=>({pct:A.pct,color:A.color}))}>
            <div class="gl-c"><b>${Math.round(c*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${l.map(A=>e`<div class="gl-li"><i style="background:${A.color}"></i><span>${A.label}</span><b>${Math.round(A.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${r?`Day ${r} of 365`:`2027 starts in ${p} day${p===1?"":"s"}`}</span><span>${Math.round(r/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${r/365*100}%"></i></div>
        </div>
        <div class="months">${N.map(A=>e`<div class="mo ${A.future?"future":""}" title=${`${Math.round(A.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(A.future?0:4,A.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[A.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${no} items=${[...t.quits.map(A=>({k:A.id,e:A.emoji,c:A.color,l:`${A.label} free`,v:Math.floor(R(A,i)/H),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y($,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${u}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:h,u:h===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(A=>A.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((A,L)=>A+(L.secs||0),0)/60),u:"min"}]:[]]} />

    <${sn} s=${t} />

    <div class="pad-x mt16"><${U} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${n} onChange=${s} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${is} keys=${w} series=${[{name:"Mood",color:"#5AC8FA",values:k}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${A=>Vt[Math.round(A)-1]?.e??A} height=${170} />
      </div>
    </section>

    ${m.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${m.length>1&&e`<${Aa} series=${m} />`}
        <${is} keys=${w} series=${m} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${y&&e`<p class="insight">${y}</p>`}
      </div>
    </section>`}

    <${oo} s=${t} />
  <//>`}var Mn=!1,Fn=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Wt({icon:t.i})?.s():t.e}</span>`,Nn=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,ao=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${Fn} x=${t} /><span class="st-t"><${Nn} x=${t} /><small>${t.l}</small></span></div>`;function no({items:t}){let[a,n]=v(Mn),s=t.slice(0,3),i=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{i.length&&(D(),Mn=!a,n(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${i.length>0&&e`<span class="st-more">${a?"Show less":`${i.length} more`}<span class="st-chev">${g.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(l=>e`<span key=${l.k} class="st-big"><${Fn} x=${l} /><${Nn} x=${l} /><small>${l.l}</small></span>`)}</span>
      </button>
      ${i.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${i.map((l,c)=>e`<${ao} key=${l.k} x=${l} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var xs=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],Is=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function oo({s:t}){let a=[...t.cravings.map(h=>new Date(h.t)),...t.quits.flatMap(h=>(h.resets||[]).map($=>Xt($.to)))],n=Array.from({length:7},()=>Array(6).fill(0));a.forEach(h=>{n[(h.getDay()+6)%7][Math.floor(h.getHours()/4)]++});let s=Math.max(1,...n.flat()),i=null;n.forEach((h,$)=>h.forEach((w,k)=>{w&&(!i||w>i.n)&&(i={n:w,w:$,b:k})}));let o={};t.cravings.forEach(h=>(h.triggers||[]).forEach($=>{o[$]=(o[$]||0)+1})),t.quits.forEach(h=>(h.resets||[]).forEach($=>($.triggers||[]).forEach(w=>{o[w]=(o[w]||0)+1})));let l=Object.entries(o).sort((h,$)=>$[1]-h[1]).slice(0,6),c={};a.forEach(h=>{let $=W(h);c[$]=(c[$]||0)+1});let d=Fa.map((h,$)=>{let w=Object.entries(t.checkins).filter(([,y])=>y.sleep===$+1),k=w.flatMap(([,y])=>t.quits.map(f=>y[f.id]).filter(f=>typeof f=="number")),m=w.reduce((y,[f])=>y+(c[f]||0),0);return{l:h,i:$,days:w.length,perDay:w.length?m/w.length:0,score:k.length?k.reduce((y,f)=>y+f,0)/k.length:null}}).filter(h=>h.days>0),r=d.length>=2,p=Math.max(0,...d.map(h=>h.perDay)),b=d.reduce((h,$)=>$.perDay>(h?.perDay??0)?$:h,null),u=r?p===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!l.length&&!r?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${xs.map(h=>e`<span class="heat-h" key=${h}>${h}</span>`)}
          ${n.map((h,$)=>e`<span class="heat-w" key=${"w"+$}>${Is[$]}</span>${h.map((w,k)=>e`<i key=${$+"-"+k} title=${`${Is[$]} ${xs[k]}: ${w}`}
            style=${`--a:${w?.18+w/s*.82:0}`} class=${w?"on":""}>${w||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${i?`Your toughest time is ${Is[i.w]} ${xs[i.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${l.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${l.map(([h,$])=>e`<div class="bar-row" key=${h}>
          <span class="bar-l">${h}</span>
          <span class="bar-t"><i style="width:${$/l[0][1]*100}%"></i></span>
          <b>${$}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${r&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${d.map(h=>e`<div class="sl-row" key=${h.l} style=${`--c:${Na[h.i]}`}>
          <span class="sl-ic">${Wt({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${h.l} night</span><span class="sl-v"><b>${+h.perDay.toFixed(1)}</b> craving${h.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${p?Math.max(3,h.perDay/p*100):3}%`}></i></span>
            <small>${h.days} day${h.days===1?"":"s"} logged${h.score!=null?` · check-in craving ${+h.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${u}</p>
      </div>
    </section>`}`}var io=Ea(()=>import("./c-5FBHZ7MF.js"),"FlowGame",()=>e`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),lo=300,ro=["Breathe in","Hold","Breathe out"];function Zi({compact:t}){return e`<button class="sos tap ${t?"compact":""}" onClick=${ce}>
    <span class="sos-ic">🫁</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!t&&e`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${g.chevron()}</span>
  </button>`}function ce(){q(t=>e`<${co} close=${t} />`,{tall:!0})}function co({close:t}){let a=I(),[n]=v(Date.now()),s=Q(250),[i,o]=v("ride"),[l,c]=v("breathe"),[d,r]=v(!0),[p,b]=v(a.quits.map(F=>F.id)),[u,h]=v([]),[$,w]=v([]),[k,m]=v(0),y=(s-n)/1e3,f=Math.max(0,lo-Math.floor(y)),S=y%14,C=S<4?0:S<8?1:2,P=mt(C);K(()=>{i==="ride"&&P.current!==C&&(P.current=C,D(C===0?12:6))},[C]);let[z]=v(()=>{let F=a.quits,ct=F.reduce((V,Mt)=>V+J(Mt,R(Mt)),0),_t=[...zs].sort(()=>Math.random()-.5).slice(0,4),Qt=a.reasons.map(V=>({k:"Your reason",e:"💙",t:V.text})),Ut=[{k:"Money saved",e:"💷",t:`${Y(ct)} so far. This craving wants to take that back.`}];F.forEach(V=>{let Mt=R(V)/H,Ge=Ot(Mt);Ut.push({k:`${V.label} free`,e:V.emoji,t:`${Math.floor(Mt)} days in.${Ge.next?` ${Ge.next.label} in ${$t(Ge.next.days-Mt)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),_t.forEach(V=>Ut.push({k:"Try this now",e:V.e,t:V.t}));let Ye=[];for(let V=0;V<Math.max(Qt.length,Ut.length);V++)Qt[V]&&Ye.push(Qt[V]),Ut[V]&&Ye.push(Ut[V]);return Ye}),_=z[Math.floor(y/9)%z.length],[N,A]=v(null);K(()=>{ns("open").then(A).catch(()=>{})},[]);let[L,rt]=v(""),[at]=v(()=>Ia(a)),tt=po(),ft=F=>{D(15),r(F),m(Math.round(y)),o("log"),F&&ns("beaten").catch(()=>{})},yt=(F,ct,_t)=>{D(),ct(F.includes(_t)?F.filter(Qt=>Qt!==_t):[...F,_t])},kt=()=>{let F=a.cravings.filter(ct=>ct.beaten).length+(d?1:0);B(ct=>ct.cravings.push({id:et(),t:Date.now(),quitIds:p,triggers:u,beaten:d,secs:k})),$.forEach(ct=>ve(ct)),t(),T(d?`Craving beaten. That’s ${F} 🛡️`:$.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(i==="log")return e`
      <${M} title=${d?"Craving beaten":"That’s okay"} right=${e`<button class="link b" onClick=${kt}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${d?"🛡️":"🤝"}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${k<60?"Under a minute":`${Math.round(k/60)} minute${Math.round(k/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${E} header="Which craving?">
          <div class="chip-row">${a.quits.map(F=>e`<button class="chip big ${p.includes(F.id)?"on":""}" style="--c:${F.color}" onClick=${()=>yt(p,b,F.id)}>${F.emoji} ${F.label}</button>`)}</div>
        <//>
        <${E} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${pt.map(F=>e`<button class="chip big ${u.includes(F)?"on":""}" style="--c:#3B9BFF" onClick=${()=>yt(u,h,F)}>${F}</button>`)}</div>
        <//>
        ${!d&&e`<${E} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${a.quits.filter(F=>p.includes(F.id)).map(F=>e`<div class="row" key=${F.id}>
            <span class="row-ic tint-ic" style="--c:${F.color}">${F.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${F.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${ot} on=${$.includes(F.id)} label=${`Restart ${F.label}`} onChange=${()=>yt($,w,F.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${kt}>Save</button>
      </div>`;let zt=Math.floor(f/60),wt=st(f%60);return e`
    <${M} title="Craving SOS" left=${e`<button class="link" onClick=${t}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${l==="game"?e`<${io} onExit=${()=>{D(),c("breathe")}} />`:e`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${ro[C]}</div>
      </div>
      <div class="sos-timer">${f>0?e`<b>${zt}:${wt}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:e`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${_.t}>
        <span class="sos-card-e">${_.e}</span>
        <div><div class="sos-card-k">${_.k}</div><div class="sos-card-t">${_.t}</div></div>
      </div>
      <div class="sos-tools">
        <${Oe} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>c("game")} />
        ${at&&e`<${Oe} ic="💌" c="#FF375F" label="Letter" dot=${!at.openedAt} onClick=${()=>La(at.id)} />`}
        <${Oe} ic="🧭" c="#5E5CE6" label="My plan" on=${L==="plan"} onClick=${()=>rt(L==="plan"?"":"plan")} />
        ${tt.can&&e`<${Oe} ic="🤝" c="#30D158" label=${tt.asked?"Asked":tt.busy?"Asking…":"Buddies"} on=${!!tt.asked} onClick=${tt.go} />`}
      </div>
      ${L==="plan"&&e`<${Tn} s=${a} picked=${u} onPick=${F=>h(u.includes(F)?u.filter(ct=>ct!==F):[...u,F])} />`}
      ${!!tt.asked&&e`<${$o} ask=${tt} />`}
      <details class="sos-more">
        <summary>Need more help?${g.chevron()}</summary>
        <div class="sos-more-b">
          ${N&&e`<p class="sos-pulse">🌍 ${N.now>0?e`<b>${N.now===1?"Someone else is":`${N.now} others are`}</b> riding one out right now. `:""}${N.beaten>0?e`<b>${N.beaten}</b> craving${N.beaten===1?"":"s"} beaten on Novum in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${a.reasons.length===0&&e`<button class="link sm center-link" onClick=${Kt}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${f===0?"glow":""}" onClick=${()=>ft(!0)}>I beat it 💪</button>
        <button class="btn btn-plain block" onClick=${()=>ft(!1)}>I gave in</button>
      </div>
    </div>`}function Kt(){q(t=>e`<${uo} close=${t} />`,{tall:!0})}function uo({close:t}){let a=I(),[n,s]=v(""),i=l=>{l=l.trim(),l&&(D(10),B(c=>c.reasons.push({id:et(),text:l})),s(""))},o=new Set(a.reasons.map(l=>l.text));return e`
    <${M} title="My reasons" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${l=>s(l.target.value)} onKeyDown=${l=>l.key==="Enter"&&i(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>i(n)}>Add</button>
      </div>
      ${a.reasons.length>0&&e`<${E} header="Your reasons">
        ${a.reasons.map(l=>e`<div class="row" key=${l.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${l.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>B(c=>{c.reasons=c.reasons.filter(d=>d.id!==l.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}
      <${E} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${_s.filter(l=>!o.has(l)).map(l=>e`<button class="row tap" key=${l} onClick=${()=>i(l)}>
          <span class="row-main"><span class="row-title">${l}</span></span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>
    </div>`}function Oe({ic:t,c:a,label:n,on:s,dot:i,onClick:o}){return e`<button class="sos-tool ${s?"on":""}" style=${`--c:${a}`} aria-pressed=${s?"true":void 0} onClick=${()=>{D(),o()}}>
    <span class="sos-tool-ic" aria-hidden="true">${t}${i&&e`<i></i>`}</span><span class="sos-tool-l">${n}</span>
  </button>`}function po(){let t=Te(),[a,n]=v(0),[s,i]=v(0),[o,l]=v([]),[c,d]=v(!1),r=mt(0);K(()=>{if(!a)return;let b=async()=>{try{let $=(await ke()).items.filter(w=>w.kind==="cheer"&&w.at>=a-2e3).reverse();$.length>r.current&&D([12,40,12]),r.current=$.length,l($)}catch{}};b();let u=setInterval(b,6e3);return()=>clearInterval(u)},[a]);let p=async()=>{if(!(c||a)){d(!0),D(12);try{let b=await Sa();i(b.sent),n(b.at||Date.now())}catch(b){T(b.message)}d(!1)}};return{can:t.loaded&&t.buddies.length>0,asked:a,sent:s,cheers:o,busy:c,go:p}}function $o({ask:t}){let{sent:a,cheers:n}=t;return e`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${g.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${a} bud${a===1?"dy":"dies"}</b>
        <small>${n.length?`${n.length} ${n.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!n.length&&e`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${n.length>0&&e`<div class="sos-cheer-list">${[...n].reverse().map(s=>{let i=xt.find(o=>o.kind===s.data?.kind)||xt[0];return e`<div class="sos-cheer" key=${s.id}>
        <${vt} a=${s.who.avatar} name=${s.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${s.who.firstName}</b><small>${i.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${i.e}</span>
      </div>`})}</div>`}
  </div>`}function rl({s:t}){let[a,n]=v("active"),i=t.goals.map(o=>({g:o,p:Ct(o,t)})).filter(({p:o})=>a==="done"?o.pct>=1:a==="active"?o.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Pe}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${Da} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Pe}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>Ls()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${U} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${n} /></div>
      ${i.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Nt.map(o=>{let l=i.filter(({g:c})=>c.category===o.id);return l.length?e`<${E} key=${o.id} header=${o.label}>
          ${l.map(({g:c,p:d})=>e`<${ho} key=${c.id} g=${c} p=${d} />`)}
        <//>`:null})}`}`}function ho({g:t,p:a}){let n=(t.ticks||[]).includes(W());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>xn(t.id)}>
    <${At} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${Et} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Xe(t)?`Counts from ${X(fe(t).start,{day:"numeric",month:"short"})}`:a.label} · ${cs(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Pt(t.id)}}>${g.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${g.chevron()}</span>`}
  </div>`}function xn(t){q(a=>e`<${mo} id=${t} close=${a} />`,{tall:!0})}function mo({id:t,close:a}){let n=I(),s=n.goals.find(u=>u.id===t),[i,o]=v("");if(!s)return e`<${M} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=Ct(s,n),c=Ys(s.category),d=W(),r=()=>it({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),B(u=>{u.goals=u.goals.filter(h=>h.id!==t)}),T("Goal deleted")}}),p=()=>{let u=parseFloat(i);Number.isNaN(u)||(D(12),B(h=>{let $=h.goals.find(w=>w.id===t);$.entries=[...$.entries||[],{id:et(),date:d,value:u}]}),o(""))},b=null;if(s.type==="habit"){let u=(s.ticks||[]).includes(d),h=Lt(s),$=la(s),w=$.filter(f=>f.done).length,k=ze(new Date),m=Array.from({length:12},(f,S)=>dt(k,-7*(11-S))),y=new Set(s.ticks||[]);b=e`
      <button class="btn block big ${u?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Pt(t)}>
        ${u?e`${g.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${h.value}</b><span>${h.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${ia(s)}</b><span>best streak</span></div>`:e`<div><b>${w}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${$.map((f,S)=>e`<button class="wd ${f.done?"on":""} ${f.key===d?"today":""}" style="--c:${s.color}"
          disabled=${f.key>d} onClick=${()=>Pt(t,f.key)}><span>${"MTWTFSS"[S]}</span><i>${f.done?g.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(f=>e`<div class="heat-col">${Array.from({length:7},(S,C)=>{let P=W(dt(f,C));return e`<i class="${y.has(P)?"on":""} ${P>d?"future":""}" title=${X(P)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")b=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${X(fe(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")b=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${qs}>Log weight</button>`;else if(s.type==="numeric"){let u=[...s.entries||[]].reverse();b=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${i} onInput=${h=>o(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&p()} />
        <button class="btn btn-primary sm" disabled=${i===""} onClick=${p}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${u.length>0&&e`<${E} header="History">
        ${u.slice(0,30).map(h=>e`<div class="row" key=${h.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${h.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${X(h.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>B($=>{let w=$.goals.find(k=>k.id===t);w.entries=w.entries.filter(k=>k.id!==h.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let u=n.quits.find(h=>h.id===s.quitId)||n.quits[0];b=e`<div class="card pad info">${u.emoji} Linked to your ${u.label.toLowerCase()} counter. Every day you stay ${u.label.toLowerCase()} free ${s.period==="2027"?`from ${X(ra(s,u))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),B(u=>{let h=u.goals.find($=>$.id===t);h.done=!h.done,h.doneDate=h.done?d:null}),s.done||T("Milestone complete 🎉")}}>
      ${s.done?e`${g.check()} Completed`:"Mark as complete"}</button>`;return e`
    <${M} left=${e`<button class="link" onClick=${()=>Ls(s)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${At} pct=${l.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${Et} g=${s} /></span><b>${Math.round(l.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${l.label} <span class="muted">${l.sub}</span></div>
        ${Xe(s)&&e`<div class="dh-note">Counts from ${X(fe(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${Ce(s)}</span><span class="chip">${cs(s)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${r}>Delete goal</button>
    </div>`}function Ls(t){q(a=>e`<${bo} goal=${t} close=${a} />`,{tall:!0})}function bo({goal:t={},close:a}){let n=!!t.id,[s,i]=v(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:I().quits[0]?.id||"",...t})),o=u=>i(h=>({...h,...u})),l=I(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",d=u=>o(u==="money"?{auto:"",unit:"£",mode:"sum"}:u==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(qt(l.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:u,unit:s.auto||s.unit==="£"?"":s.unit}),r=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),p=s.name.trim()&&r&&(s.period==="2027"||s.end),b=()=>{if(!p)return;D(15);let u={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};B(h=>{if(n){let $=h.goals.findIndex(w=>w.id===t.id);$>=0&&(h.goals[$]={...h.goals[$],...u})}else h.goals.push({ticks:[],entries:[],...u,id:et(),start:W(),createdAt:new Date().toISOString()})}),a(),T(n?"Goal updated":"Goal added")};return e`
    <${M} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!p} onClick=${b}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${Et} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${u=>o({name:u.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${en.map(u=>e`<button key=${u.k} class="gi-btn ${Wt(s)?.k===u.k?"on":""}" aria-label=${u.l} aria-pressed=${Wt(s)?.k===u.k} onClick=${()=>{D(),o({icon:u.k,emoji:u.e})}}>${u.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Gs.map(u=>e`<button class="sw ${s.color===u?"on":""}" style="--c:${u}" aria-label=${u} onClick=${()=>{D(),o({color:u})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${Nt.map(u=>e`<button class="chip big ${s.category===u.id?"on":""}" style="--c:${u.color}" onClick=${()=>{D(),o({category:u.id})}}>${u.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${U} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...I().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${u=>o({type:u})} /></div>
        ${s.type==="habit"&&e`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{D(),o({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{D(),o({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&e`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&e`<input type="time" class="time-in" value=${s.remindAt} onChange=${u=>u.target.value&&o({remindAt:u.target.value})} />`}
          <${ot} on=${!!s.remindAt} label="Reminder" onChange=${u=>o({remindAt:u?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&e`
          <div class="pad"><${U} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${d} /></div>
          ${!s.auto&&c!=="money"&&e`<${G} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${u=>o({unit:u.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${G} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${u=>o({startValue:u.target.value})} /><//>`}
          <${G} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${u=>o({target:u.target.value})} /><//>
`}
        ${s.type==="quit"&&e`<div class="pad"><${U} options=${l.quits.map(u=>({value:u.id,label:`${u.emoji} ${u.label}`}))} value=${s.quitId} onChange=${u=>o({quitId:u})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${U} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${u=>o({period:u})} /></div>
        ${s.period==="date"&&e`<${G} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${u=>o({end:u.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!p} onClick=${b}>${n?g.check():g.plus()} ${n?"Save changes":"Add goal"}</button>
    </div>`}function Pe(){q(t=>e`<${vo} close=${t} />`,{tall:!0})}function vo({close:t}){let a=I(),n=Math.ceil((Bt-Date.now())/H),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),i=c=>{D(15),B(d=>d.goals.push({ticks:[],entries:[],...c.make(d),preset:c.key,id:et(),start:W(),createdAt:new Date().toISOString()})),T("Added to your goals")},o=c=>{let d=I().goals.find(p=>p.preset===c.key);if(!d)return;let r=()=>{D(10),B(p=>{p.goals=p.goals.filter(b=>b.preset!==c.key)}),T("Removed from your goals")};(d.ticks||[]).length||(d.entries||[]).length||d.done?it({title:"Remove goal",text:`Remove “${d.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:r}):r()},l=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${M} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Nt.map(c=>{let d=[...Hs(a),...Ks].filter(r=>r.make(a).category===c.id);return d.length?e`<${E} key=${c.id} header=${c.label}>
          ${d.map(r=>{let p=r.make(a),b=s.has(r.key),u=a.goals.find(h=>h.preset===r.key);return e`<div class="row tap" key=${r.key} role="button" onClick=${()=>u?xn(u.id):Ls({...p,preset:r.key})}>
              <span class="row-ic tinted" style=${`--c:${p.color}`}><${Et} g=${p} /></span>
              <span class="row-main"><span class="row-title">${p.name}</span><span class="row-sub">${l(p)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${p.name}`:`Add ${p.name}`}
                onClick=${h=>{h.stopPropagation(),b?o(r):i(r)}}>${b?g.check():g.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Re=t=>{let a=t.trim();return a&&a[0].toUpperCase()+a.slice(1)},Bs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],go=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function In({emoji:t,color:a,onEmoji:n,onColor:s}){let i=Bs.includes(t)?Bs:[t,...Bs];return e`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${i.map(o=>e`<button key=${o} role="radio" aria-checked=${o===t} class="ql-e ${o===t?"on":""}" style="--c:${a}" onClick=${()=>{D(6),n(o)}}>${o}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${go.map(o=>e`<button key=${o} role="radio" aria-checked=${o===a} aria-label=${o} class="ql-c ${o===a?"on":""}" style="--c:${o}" onClick=${()=>{D(6),s(o)}}></button>`)}
    </div>
  </div>`}function de(){q(t=>e`<${fo} close=${t} />`,{tall:!0})}function fo({close:t}){let a=I(),n=new Set(a.quits.map(C=>C.kind)),s=Ft.filter(C=>C.custom||!n.has(C.kind)),[i,o]=v(null),[l,c]=v(""),[d,r]=v(Zt(new Date)),[p,b]=v(""),[u,h]=v("month"),[$,w]=v("✨"),[k,m]=v("#5AC8FA"),y=i?Ws(i):null,f=i&&d&&(i!=="other"||l.trim()),S=()=>{D(15),B(C=>C.quits.push({id:i==="other"&&n.has("other")?`other-${et()}`:i,kind:i,label:i==="other"?Re(l).slice(0,24):y.label,emoji:i==="other"?$:y.emoji,color:i==="other"?k:y.color,start:d,monthly:Qe(parseFloat(p)||0,u),costPer:u,best:0,resets:[]})),t(),T(`${i==="other"?Re(l):y.label} added`)};return e`
    <${M} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!f} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(C=>e`<button class="pick ${i===C.kind?"on":""}" style="--c:${C.color}" onClick=${()=>{D(),o(C.kind)}}>
          <span class="pick-e">${C.emoji}</span><span class="pick-l">${C.label}</span><span class="pick-tick">${g.check()}</span></button>`)}
      </div>
      ${i&&e`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${i==="other"&&e`<${G} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${C=>c(C.target.value)} /><//>`}
          <${G} label="Quit at"><input type="datetime-local" value=${d} onInput=${C=>r(C.target.value)} /><//>
          <${ds} value=${p} per=${u} onValue=${b} onPer=${h} />
        <//>
        ${i==="other"&&e`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${In} emoji=${$} color=${k} onEmoji=${w} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!f} onClick=${S}>Add</button>`}
    </div>`}function ue(t){q(a=>e`<${ko} id=${t} close=${a} />`,{tall:!0})}function yo(t){q(a=>e`<${wo} id=${t} close=${a} />`,{tall:!0})}function ko({id:t,close:a}){let[n,s]=v(I());K(()=>It(s),[]);let i=Q(3e4),o=n.quits.find($=>$.id===t);if(!o)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=R(o,i),c=l/H,d=Z(o).getTime()>i,r=Ot(c),p=Math.max(o.best||0,l),b=J(o,l),u=Math.floor(l%H/36e5),h=($,w,k)=>e`<button class="qv-act" onClick=${k}><span style=${`--c:${o.color}`}>${$}</span><small>${w}</small></button>`;return e`
    <${M} title=${`${o.emoji} ${o.label}`} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${o.color}`}>
        <${At} pct=${d?0:r.pct} size=${188} stroke=${14} color=${o.color}>
          <div class="qv-in">
            ${d?e`<b>${$t(-c)}</b><span>until you start</span>`:e`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${u} hr${u===1?"":"s"}</small>`}
          </div>
        <//>
        ${!d&&r.next&&e`<p class="qv-next">${$t(r.next.days-c)} to <b>${r.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(p/H)}</b><span>best run</span></div>
        <div><b>${Y(b,0)}</b><span>saved</span></div>
        <div><b>${(o.resets||[]).length}</b><span>restart${(o.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(o.resets||[]).length>0&&o.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${Y(na(o),0)}</b></p>`}
      <div class="qv-acts">
        ${!d&&h(g.share(),"Share",()=>Ee(De([o],c,b)))}
        ${ut(o)&&h(g.pulse(),"Timeline",()=>pe(t))}
        ${!d&&h(g.undo(),"I slipped",()=>{a(),setTimeout(()=>Os(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>yo(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${X(Z(o),{day:"numeric",month:"short"})} · ${sa(o)} · ${St(o)} min a day</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </div>`}function wo({id:t,close:a}){let s=I().quits.find(z=>z.id===t),[i,o]=v(s?.start||""),[l,c]=v(ea(s)),[d,r]=v(s?.costPer||"month"),[p,b]=v(String(s?St(s):20)),[u,h]=v(s?.emoji||"✨"),[$,w]=v(s?.color||"#5AC8FA"),[k,m]=v(s?.label||"");if(!s)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let y=Zt(dt(new Date,60)),f=s.kind==="other",S=i&&!Number.isNaN(Xt(i).getTime())&&i<=y&&!(parseFloat(l)<0)&&(!f||k.trim()),C=()=>{S&&(D(12),B(z=>{let _=z.quits.find(A=>A.id===t);_.start=i,_.emoji=u,_.color=$,f&&(_.label=Re(k).slice(0,24)),_.monthly=Qe(parseFloat(l)||0,d),_.costPer=d;let N=parseFloat(p);Number.isFinite(N)&&N>=0&&(_.minutes=Math.min(1440,N))}),a())},P=()=>it({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{te(),B(z=>{z.quits=z.quits.filter(_=>_.id!==t)}),T(`${s.label} removed`)}});return e`
    <${M} title="Edit details" left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!S} onClick=${C}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${$}">${u}</span><b>${f&&Re(k)||s.label}</b></div>
      ${f&&e`<${E} header="Name"><${G} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${z=>m(z.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${In} emoji=${u} color=${$} onEmoji=${h} onColor=${w} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${G} label="Quit at"><input type="datetime-local" value=${i} max=${y} onInput=${z=>o(z.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${ds} value=${l} per=${d} onValue=${c} onPer=${r} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Ke[s.kind]?` Usually ${Ke[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${G} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${p} onInput=${z=>b(z.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${P}>Remove ${s.label} from Novum</button>
    </div>`}function pe(t){q(a=>e`<${So} initial=${t} close=${a} />`,{tall:!0})}function So({initial:t,close:a}){let s=I().quits.filter(p=>ut(p)),[i,o]=v(t),l=s.find(p=>p.id===i)||s[0];if(!l)return e`<${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let c=R(l)/36e5,d=ut(l)||[],r=p=>p===0?"Before you start":p<1?`${Math.round(p*60)} minutes`:p<48?`${p} hours`:p<336?`${Math.round(p/24)} days`:p<1440?`${Math.round(p/168)} weeks`:p<8760?`${Math.round(p/730)} months`:"1 year";return e`
    <${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${U} small=${s.length>3} options=${s.map(p=>({value:p.id,label:`${p.emoji} ${p.label}`}))} value=${l.id} onChange=${o} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${d.map(p=>{let b=c>=p.h;return e`<li class=${b?"done":""}>
            <span class="tl-dot">${b?g.check():""}</span>
            <div class="tl-when">${r(p.h)} · ${p.area}${b?"":e` <em>in ${$t((p.h-c)/24)}</em>`}</div>
            <div class="tl-title">${p.title}</div>
            <div class="tl-text">${p.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${js}</p>
    </div>`}function Os(t){q(a=>e`<${Co} id=${t} close=${a} />`,{tall:!0})}function Co({id:t,close:a}){let n=I(),s=n.quits.filter(N=>Z(N)<=new Date),[i,o]=v(t&&s.some(N=>N.id===t)?t:s[0]?.id),[l,c]=v("now"),[d,r]=v(Zt(new Date)),[p,b]=v([]),[u,h]=v(""),[$,w]=v(null),k=n.quits.find(N=>N.id===i);if(!k)return e`<${M} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if($)return e`
    <${M} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor($.best/H)}</b><span>best run (days)</span></div>
        <div><b>${Y($.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(ce,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let m=l==="now"?new Date:Xt(d),y=l==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=Z(k),f=Math.max(0,(y?m:new Date)-Z(k)),S=Math.max(k.best||0,f),C=aa(k)-R(k),P=J(k,C+f),z=N=>{D(6),b(p.includes(N)?p.filter(A=>A!==N):[...p,N])},_=()=>{y&&(ve(k.id,{at:m,triggers:p,note:u.trim()}),D(15),w({best:S,life:P}))};return e`
    <${M} title="Slipped up" left=${e`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&e`<${E} header="Which one">
        <div class="pad"><${U} options=${s.map(N=>({value:N.id,label:`${N.emoji} ${N.label}`}))} value=${i} onChange=${o} /></div>
      <//>`}
      <${E} header="When" footer=${y?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${U} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${c} /></div>
        ${l==="earlier"&&e`<${G} label="At"><input type="datetime-local" value=${d} max=${Zt(new Date)} onInput=${N=>r(N.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${pt.map(N=>e`<button class="chip big ${p.includes(N)?"on":""}" aria-pressed=${p.includes(N)} onClick=${()=>z(N)}>${N}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${u} onInput=${N=>h(N.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/H)} day${Math.floor(S/H)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${Y(P,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!y} onClick=${_}>Restart my counter</button>
    </div>`}var Tt=864e5;function qn({s:t}){let[a,n]=v(0),s=Qs(t.quits);if(!s.length)return null;let i=new Date,o=Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/Tt),l=s[(o*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),n(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="tip-e" aria-hidden="true">${l.e}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var Ao=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Do(t,a,n=Date.now()){let s=n+a*Tt,i=t.quits.reduce((p,b)=>p+J(b,R(b,n)),0),o=t.quits.reduce((p,b)=>p+J(b,R(b,s)),0),l=[],c=[];for(let p of t.quits){let b=R(p,n),u=R(p,s);for(let $ of ut(p)||[])$.h*36e5>b&&$.h*36e5<=u&&l.push({q:p,x:$});let h=he.filter($=>$.days*Tt>b&&$.days*Tt<=u).pop();h&&c.push({q:p,m:h,days:Math.floor(u/Tt)})}let d=[...t.wishlist].sort((p,b)=>p.price-b.price).filter(p=>p.price>i&&p.price<=o),r=Math.max(0,...t.quits.map(p=>Math.floor(R(p,s)/Tt)));return{at:s,savedNow:i,savedThen:o,gain:o-i,unlocks:l,milestones:c,wishes:d,days:r}}function Ln({s:t}){let a=Q(6e4),[n,s]=v(182);if(!t.quits.length)return null;let i=Do(t,n,a),o=new Date(i.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=i.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${U} small options=${Ao} value=${n} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${o}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${i.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k">💷 Saved</span><b>${Y(i.savedThen,0)}</b><small>+${Y(i.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k">🗓️ Free for</span><b>${i.days} days</b><small>${i.milestones.length?`${i.milestones[i.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:c,x:d})=>e`<div class="fy-row" key=${c.id+d.h}>
          <span class="fy-ic tint-ic" style="--c:${c.color}">${c.emoji}</span>
          <span class="fy-main"><b>${d.title}</b><span>${d.text}</span></span>
        </div>`)}
        ${i.unlocks.length>l.length&&e`<div class="fy-more">and ${i.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${i.wishes.length>0&&e`<div class="fy-wish">🎁 Enough for ${i.wishes[i.wishes.length-1].emoji} <b>${i.wishes[i.wishes.length-1].name}</b>${i.wishes.length>1?` and ${i.wishes.length-1} more on your list`:""}</div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function Bn(t,a=Date.now()){let n=t.quits.reduce((i,o)=>i+R(o,a)/Tt*St(o),0),s=t.quits.filter(i=>Z(i).getTime()<=a).reduce((i,o)=>i+St(o),0);return{hours:n/60,perDay:s}}var On=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Pn(){D(),q(t=>e`<${Eo} close=${t} />`)}function Eo({close:t}){let a=I(),[n,s]=v(Object.fromEntries(a.quits.map(o=>[o.id,String(St(o))]))),i=()=>{D(12),B(o=>{o.quits.forEach(l=>{let c=parseFloat(n[l.id]);Number.isFinite(c)&&c>=0&&(l.minutes=Math.min(1440,c))})}),t()};return e`
    <${M} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${i}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(o=>e`<label class="field" key=${o.id}><span class="field-l">${o.emoji} ${o.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[o.id]} onInput=${l=>s({...n,[o.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var To=bt(()=>import("./c-WBRA6EAY.js"),"startWorkout"),Mo=bt(()=>import("./c-WBRA6EAY.js"),"openLogger");function Ps(t){let a=Date.now(),n=Math.min(...t.map(s=>R(s,a)/H));Ee(De(t,n,t.reduce((s,i)=>s+J(i,R(i,a)),0)))}function Fo(t){let a=Date.now(),n=i=>Math.floor(R(i,a)/H),s=Math.floor(Math.min(...t.map(i=>R(i,a)))/H);q(i=>e`<${M} title="Share a streak" right=${e`<button class="link b" onClick=${i}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(o=>e`<button class="row tap" key=${o.id} onClick=${()=>{i(),setTimeout(()=>Ps([o]),350)}}>
          <span class="row-ic tinted" style=${`--c:${o.color}`}>${o.emoji}</span>
          <span class="row-main"><span class="row-title">${o.label}</span><span class="row-sub">${n(o)} day${n(o)===1?"":"s"} free</span></span>
          <span class="row-chev">${g.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{i(),setTimeout(()=>Ps(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${g.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${g.chevron()}</span></button>
      </div>
    </div>`)}function Rn({s:t,go:a}){let n=t.fitness||{},s=n.active,i=b=>Math.max(0,...(n.workouts||[]).filter(u=>u.rid===b.id).map(u=>u.start)),o=[...n.routines||[]].sort((b,u)=>i(b)-i(u))[0],l=(n.workouts||[]).some(b=>W(new Date(b.start))===W()),[c,d,r,p]=s?[s.name,"Workout in progress","Resume",Mo]:l?["Trained today",o?`Next up: ${o.name}`:"Nice work","Open",()=>a("fitness")]:o?[o.name,`Up next · ${o.ex.length} exercise${o.ex.length===1?"":"s"}`,"Start",()=>To(o)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${p}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!s?g.check():g.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${r}</span>
  </button>`}function jl({s:t,go:a}){let n=Q(6e4),s=W(),i=t.checkins[s],o=t.quits.reduce((S,C)=>S+(C.monthly||0),0),l=new Date(n).getHours(),c=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",d=t.goals.filter(S=>S.type==="habit"),r=t.quits.length>0,p=r&&t.quits.every(S=>S.start===t.quits[0].start),[b,u]=v(null),h=t.quits.find(S=>S.id===b)||t.quits[0],$=h?R(h,n)/H:0,w=Math.ceil((Bt-n)/H),k=t.quits.filter(S=>ut(S)),m=t.quits.filter(S=>R(S,n)>0),y=()=>{D(),m.length===1?Ps(m):Fo(m)},f=()=>Promise.all([Promise.resolve(lt()).catch(()=>{}),Rt(),ht()]);return e`<${Dt} title="Novum" eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${$e} titleRight=${e`<${gn} />`} onRefresh=${f}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${vt} a=${t.social?.avatar} name=${Se()} size=${36} /></button><span>${c}${Se()?`, ${Se()}`:""}.</span></p>
    <${_a} />

    ${!r&&e`<section class="group first"><h2 class="group-h">Training</h2><${Rn} s=${t} go=${a} /></section>`}

    <section class="group ${r?"first":""}">
      ${m.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${y}>${g.share()} Share</button></div>`:e`<h2 class="group-h">${r?"Your streaks":"Get started"}</h2>`}
      ${r?e`<div class="stack">
        ${t.quits.map(S=>e`<${qo} key=${S.id} q=${S} />`)}
        ${t.quits.length<Ft.length&&e`<${Io} />`}
      </div>`:e`<button class="card add-first tap" onClick=${de}>
        <span class="row-ic" style="background:#3B9BFF">${g.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>`}
    </section>

    ${r&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ce}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Os()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${re}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${Kt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(n/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${Kt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    <${xa} s=${t} />

    ${r&&e`<${En} s=${t} />`}

    ${r&&e`<${qn} s=${t} />`}

    <${Za} />

    ${r&&e`<${No} s=${t} monthly=${o} now=${n} />`}

    ${r&&e`<${Ln} s=${t} />`}

    ${r&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!p&&e`<${U} small options=${t.quits.map(S=>({value:S.id,label:S.label}))} value=${h.id} onChange=${u} />`}
      </div>
      <div class="badges">
        ${he.map(S=>{let C=$>=S.days;return e`<div class="badge ${C?"got":""}">
            <div class="badge-medal">${C?g.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${C?"Earned":`in ${$t(S.days-$)}`}</div>
          </div>`})}
      </div>
      ${p&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${i&&i.mood?e`
          <span class="cc-emoji">${Vt[i.mood-1].e}</span>
          <span class="cc-main"><b>Checked in · feeling ${Vt[i.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(S=>`${S.label} craving ${i[S.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="cc-emoji pulse">✍️</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${g.chevron()}</span>
      </button>
      ${r&&e`<div class="mt8"><${Rn} s=${t} go=${a} /></div>`}
      ${d.length>0&&e`<div class="card list mt8">
        ${d.map(S=>e`<${Lo} key=${S.id} g=${S} />`)}
      </div>`}
    </section>

    ${k.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let C=R(S,n)/36e5,P=Ma(S,C);return e`<button class="row tap body-row" onClick=${()=>pe(S.id)}>
            <span class="row-ic tint-ic" style="--c:${S.color}" title=${P.current?P.current.area:"Getting started"}>${P.current?Ta(P.current.area):"🌱"}</span>
            <span class="row-main">
              <span class="row-title">${P.current?P.current.title:"Just getting started"}</span>
              <span class="row-sub">${P.current?P.current.text:"Your first changes start within hours."}</span>
              ${P.next&&e`<span class="row-next">Next: ${P.next.title.toLowerCase()} in ${$t(P.next.h/24-C/24)}</span>`}
            </span>
            <span class="row-chev">${g.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${w>0?e`
      <button class="card ny-card tap" onClick=${Pe}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${w} day${w===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${()=>a("progress")}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function No({s:t,monthly:a,now:n}){let s=Bn(t,n);if(!(a>0)&&!s.perDay)return null;let i=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),o=t.quits.filter(c=>c.monthly>0),l=o.length>0&&o.every(c=>c.costPer==="week");return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&e`<button class="wb-col tap" onClick=${We}>
          <span class="kicker">${g.pound()} Money</span>
          <${xo} quits=${t.quits} />
          <span class="mc-sub">${l?`${Y(a/ta,0)} a week`:`${Y(a,0)} a month`} · ${Y(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&e`<button class="wb-col tap" onClick=${Pn}>
          <span class="kicker">${g.clock()} Time</span>
          <div class="mc-big">${i}<small> hrs</small></div>
          <span class="mc-sub">About ${On(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&e`<button class="wb-wish tap" onClick=${We}><${Bo} s=${t} /></button>`}
    </div>
  </section>`}function xo({quits:t}){let a=Q(1e3);return e`<div class="mc-big">${Y(t.reduce((n,s)=>n+J(s,R(s,a)),0))}</div>`}function Io(){return e`<button class="card quit-card qc-add tap" onClick=${de} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${g.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${g.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function qo({q:t}){let a=Q(1e3),n=Z(t).getTime();if(n>a){let{d:p,h:b,m:u}=Ue(n-a);return e`<button class="card quit-card tap" onClick=${()=>ue(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${p}</b><small>${p===1?"day":"days"}</small></span><span><b>${st(b)}</b><small>hrs</small></span><span><b>${st(u)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Z(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=R(t,a),{d:i,h:o,m:l,s:c}=Ue(s),d=s/H,r=Ot(d);return e`<button class="card quit-card tap" onClick=${()=>ue(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${Y(J(t,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${i}</b><small>${i===1?"day":"days"}</small></span>
        <span><b>${st(o)}</b><small>hrs</small></span>
        <span><b>${st(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${st(c)}</b><small>sec</small></span>
      </div>
      <${At} pct=${r.pct} size=${70} stroke=${8} color=${t.color}>
        ${r.next?e`<span class="ring-txt" aria-label=${`Next milestone ${ls[r.next.days]}, ${rs(r.next.days-d)} to go`}><small>next</small><b>${ls[r.next.days]}</b><small>in ${rs(r.next.days-d)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${r.next?`Next milestone: ${r.next.label}, in ${$t(r.next.days-d)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Lo({g:t}){let a=(t.ticks||[]).includes(W()),n=Lt(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${Et} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:Ce(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),Pt(t.id)}}>${g.check()}</button>
  </div>`}var je=(t,a=Date.now())=>t.quits.reduce((n,s)=>n+J(s,R(s,a)),0);function Bo({s:t}){let a=Q(6e4),n=je(t,a),s=[...t.wishlist].sort((l,c)=>l.price-c.price);if(!s.length)return e`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let i=s.filter(l=>l.price<=n),o=s.find(l=>l.price>n);return e`<div class="wish-line">
    ${i.length>0&&e`<div class="wl-got">✓ That’s ${i[i.length-1].emoji} ${i[i.length-1].name}${i.length>1?` and ${i.length-1} more`:""}</div>`}
    ${o&&e`<div class="wl-next"><span>Next: ${o.emoji} ${o.name}</span><b>${Math.floor(n/o.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/o.price*100)}%"></i></div>`}
  </div>`}function We(){q(t=>e`<${Oo} close=${t} />`,{tall:!0})}function Oo({close:t}){let a=I(),n=Q(1e3),s=je(a,n),[i,o]=v("🎁"),[l,c]=v(""),[d,r]=v(""),p=[...a.wishlist].sort(($,w)=>$.price-w.price),b=new Set(a.wishlist.map($=>$.name.toLowerCase())),u=$=>{D(10),B(w=>{w.wishlist.push({id:et(),emoji:$.emoji||"🎁",name:$.name.trim().slice(0,40),price:+$.price})})},h=l.trim()&&parseFloat(d)>0;return e`
    <${M} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${p.length>0&&e`<${E} header="Saving for">
        ${p.map($=>{let w=Math.min(1,s/$.price);return e`<div class="row wish-row" key=${$.id}>
            <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
            <span class="row-main"><span class="row-title">${$.name}</span>
              <span class="row-sub">${w>=1?"✓ You could buy this now":`${Y($.price-s,0)} to go · ${Math.floor(w*100)}%`}</span>
              <span class="wl-bar"><i style="width:${w*100}%;${w>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y($.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${$.name}`} onClick=${()=>B(k=>{k.wishlist=k.wishlist.filter(m=>m.id!==$.id)})}>${g.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${i} onInput=${$=>o($.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${$=>c($.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${d} onInput=${$=>r($.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!h} onClick=${()=>{u({emoji:i,name:l,price:parseFloat(d)}),c(""),r(""),o("🎁")}}>Add</button>
        </div>
      <//>
      ${He.some($=>!b.has($.name.toLowerCase()))&&e`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${He.filter($=>!b.has($.name.toLowerCase())).map($=>e`<button class="row tap" key=${$.name} onClick=${()=>u($)}>
          <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
          <span class="row-main"><span class="row-title">${$.name}</span></span>
          <span class="row-detail">${Y($.price,0)}</span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var Po=bt(()=>import("./c-P6GHWINC.js"),"openAdmin"),Ro=bt(()=>import("./c-4SVQCJRD.js"),"openPrivacy"),Wo=bt(()=>import("./c-YPMRUGES.js"),"openCredits"),x={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function jo(){let[t,a]=v(on());K(()=>ln(a),[]),Q(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(o=>{let l=Math.round((Date.now()-o)/6e4);return l<1?"just now":l<60?`${l} min ago`:`${Math.round(l/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],i={syncing:g.refresh,synced:g.cloud,offline:g.wifiOff,error:g.alert,idle:g.cloud}[t.state]();return e`<${O} icon=${i} tint=${t.state==="error"?x.danger:x.settings} title="Account sync" sub=${s} onClick=${()=>{D(),lt()}} />`}function Wn(){let[t,a]=v(I());return K(()=>It(n=>a(n)),[]),t}var Yo=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function Go({s:t}){let a=Q(6e4),n=t.quits.filter(l=>Z(l).getTime()<=a),s=n.length?Math.max(...n.map(l=>Math.floor(R(l,a)/864e5))):0,i=je(t,a),o=oa(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(i,0)}</b><span>saved</span></div>
    <div><b>${o}</b><span>check-in streak</span></div>
  </div>`}function dr({s:t}){let[a,n]=v(0),s=async()=>{await Promise.all([Promise.resolve(lt()).catch(()=>{}),$a().catch(()=>{}),Rt(),ht()]),n(k=>k+1)},i=t.profile,o=nt()?.user||{},l=qt(i),c=ge(l,i.heightCm),d=Je(c),r=t.quits.filter(k=>ut(k)),p=Te(),b=Q(6e4),u=ee(),h=le(),$=[...new Set(h.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&b-k.at<7*864e5).map(k=>k.who.firstName))],w=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Zo}>${g.gear()}</button>`;return e`<${Dt} title="Profile" titleRight=${w} onRefresh=${s}>
    <${Ja} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${Go} s=${t} />`}
    <section class="group"><${Va} s=${t} waterers=${$} /></section>
    <section class="group"><${Ua} earned=${Qa(t,b)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Xa("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${x.social}`}>${g.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search by name or @username, or browse public profiles</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${t.quits.map(k=>{let m=Z(k).getTime(),y=Math.floor((b-m)/864e5);return e`<${O} key=${k.id} icon=${k.emoji} tint=${k.color} title=${k.label}
          detail=${m>b?"Quit day soon":Yo(y,"day")} chevron onClick=${()=>ue(k.id)} />`})}
      ${t.quits.length<Ft.length&&e`<${O} icon=${g.plus()} tint=${x.tools} title="Add something to quit" chevron onClick=${de} />`}
    <//>

    <${E} header="Staying quit">
      <${O} icon=${g.heart()} tint=${x.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Kt} />
      <${O} icon=${g.mail()} tint=${x.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${qa} />
      <${O} icon=${g.calendar()} tint=${x.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(k=>!k.outcome&&k.date>=W()).length||"Add"} chevron onClick=${re} />
      ${t.quits.some(k=>k.monthly>0)&&e`<${O} icon=${g.gift()} tint=${x.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${We} />`}
    <//>

    <${E} header="Health">
      ${r.length>0&&e`<${O} icon=${g.pulse()} tint=${x.health} title="Recovery timeline" chevron onClick=${()=>pe(r[0].id)} />`}
      <${O} icon=${g.person()} tint=${x.health} title="Body" chevron onClick=${Ho}
        detail=${e`<span class="body-detail">${l?`${l.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${d.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${O} icon=${g.users()} tint=${x.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${tn} />    <//>


    <${E} header="Settings">
      <${O} icon=${g.bell()} tint=${x.settings} title="Notifications" detail=${us()?u.enabled?"On":"Off":"Not set up"} chevron onClick=${zo} />
      <${O} icon=${g.shield()} tint=${x.settings} title="Your data & privacy" chevron onClick=${Qo} />
      <${O} icon=${g.compass()} tint=${x.settings} title="Show the tour again" chevron onClick=${An} />
      ${o.isAdmin&&e`<${O} icon=${g.sliders()} tint=${x.settings} title="Admin" chevron onClick=${Po} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${$e}</span>
      <span class="tiny">Version 2.0</span>
    </div>
  <//>`}function Ho(){q(t=>e`<${Ko} close=${t} />`,{tall:!0})}function Ko({close:t}){let n=Wn().profile,s=qt(n),i=ge(s,n.heightCm),o=Je(i),l=Ve(n),c=i?Math.max(0,Math.min(100,(i-15)/20*100)):0;return e`
    <${M} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${O} icon=${g.ruler()} tint=${x.health} title="Age and height" detail=${`${l??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${Jo} />
        <${O} icon=${g.scale()} tint=${x.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${qs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${i?i.toFixed(1):"–"}</div></div><span class="pill ${o.tone}">${o.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${i&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function zo(){q(t=>e`<${_o} close=${t} />`,{tall:!0})}function _o({close:t}){let a=Wn();return e`
    <${M} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${pi} s=${a} header=${null} /></div>`}function Qo(){q(t=>e`<${Uo} close=${t} />`,{tall:!0})}function Uo({close:t}){let a=mt(),n=async s=>{let i=s.target.files[0];if(s.target.value="",!i)return;let o=await i.text(),l="";try{let c=JSON.parse(o);l=c.exportedAt?` from ${X(new Date(c.exportedAt))}`:""}catch{T("That file isn’t valid JSON");return}it({title:"Restore backup",text:`Replace everything in your account with the backup${l}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Zs(o),T("Backup restored")}catch(c){T(c.message)}}})};return e`
    <${M} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${jo} />
        <${O} icon=${g.doc()} tint=${x.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Ro} />
        <${O} icon=${g.star()} tint=${x.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${Wo} />
      <//>
      <${E} header="Backups">
        <${O} icon=${g.share()} tint=${x.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${Vo} />
        <${O} icon=${g.download()} tint=${x.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${n} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${O} icon=${g.undo()} tint=${x.danger} title="Start over" danger onClick=${()=>it({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{te(),be(Js()),T("Fresh start")}})} />
      <//>
    </div>`}async function Vo(){let t=nt()?.user||{},a=Xs({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`novum-backup-${W()}.json`,s=new File([a],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(o){if(o.name==="AbortError")return}let i=document.createElement("a");i.href=URL.createObjectURL(s),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3),T("Backup saved")}function Jo(){q(t=>e`<${Xo} close=${t} />`)}function Xo({close:t}){let a=I().profile,[n,s]=v(a.dob||""),[i,o]=v(a.heightCm?String(a.heightCm):""),l=/^\d{4}-\d{2}-\d{2}$/.test(n)&&Jt(n)<new Date,c=l&&+i>=100&&+i<=250,d=async()=>{if(n!==a.dob)try{await ye({dob:n})}catch(r){T(r.message);return}B(r=>{r.profile.dob=n,r.profile.heightCm=Math.round(+i)}),D(12),t()};return e`
    <${M} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${l?`${Ve({dob:n})} years old`:""}>
        <${G} label="Date of birth"><input type="date" max=${W()} value=${n} onInput=${r=>s(r.target.value)} /><//>
        <${G} label="Height (cm)"><input type="number" inputmode="decimal" value=${i} onInput=${r=>o(r.target.value)} /><//>
      <//>
    </div>`}function Zo(){q(t=>e`<${ti} close=${t} />`,{tall:!0})}function ti({close:t}){let a=nt()?.user||{},[n,s]=v({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[i,o]=v(null),[l,c]=v(!1),d=Object.keys(n).some(u=>n[u].trim()!==(a[u]||"")),r=u=>h=>s({...n,[u]:h.target.value}),p=async()=>{c(!0),o(null);let u=Object.fromEntries(Object.keys(n).filter(h=>n[h].trim()!==(a[h]||"")).map(h=>[h,n[h].trim()]));try{await ye(u),D(15),T("Account updated"),o(null)}catch(h){o({err:h.message})}c(!1)},b=()=>it({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await ei()}});return e`
    <${M} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!d||l} onClick=${p}>${l?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${i?.err?e`<span class="err">${i.err}</span>`:`Member since ${a.createdAt?X(new Date(a.createdAt)):"–"}`}>
        <${G} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${u=>s({...n,firstName:os(u.target.value)})} /><//>
        <${G} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${u=>s({...n,lastName:os(u.target.value)})} /><//>
        <${G} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${r("username")} /><//>
        <${O} title="Email" detail=${a.email} chevron onClick=${si} />
      <//>
      <${E}>
        <${O} icon=${g.key()} tint=${x.settings} title="Change password" chevron onClick=${ni} />
        <${O} icon=${g.phone()} tint=${x.settings} title="Logged-in devices" chevron onClick=${di} />
        <${O} icon=${g.logout()} tint=${x.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${E} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${O} icon=${g.trash()} tint=${x.danger} title="Delete account" danger onClick=${ii} />
      <//>
    </div>`}async function ei(){let t=nt()?.user?.id;try{await cn()}catch{}try{await Ae()}catch{}ps(),xe(),await pa(),_e({wipe:!0}),t&&Ss(t)}function si(){q(t=>e`<${ai} close=${t} />`)}function ai({close:t}){let[a,n]=v(""),[s,i]=v("email"),[o,l]=v(""),[c,d]=v(0),[r,p]=v(""),[b,u]=v(!1),h=a.trim().toLowerCase(),$=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(h)&&h!==(nt()?.user?.email||"").toLowerCase(),w=async y=>{await ye({email:h,emailToken:y}),D(20),T("Email updated"),t()},k=async()=>{u(!0),p("");try{(await da(h,nt()?.user?.firstName)).skipped?await w():(d(Date.now()),i("code"))}catch(y){p(y.message)}u(!1)},m=async(y=o)=>{if(!(b||y.length!==6)){u(!0),p("");try{let f=await ua(h,y);await w(f.emailToken)}catch(f){p(f.message),l(""),u(!1)}}};return e`
    <${M} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${E} footer=${r?e`<span class="err">${r}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${G} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${y=>{p(""),n(y.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!$||b} onClick=${k}>${b?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${h}</b>.</p>
        <${$s} value=${o} onChange=${y=>{p(""),l(y)}} onComplete=${m} />
        ${r&&e`<p class="wiz-err">${r}</p>`}
        <button class="btn btn-primary block" disabled=${o.length!==6||b} onClick=${()=>m()}>${b?"Confirming…":"Confirm"}</button>
        <${hs} sentAt=${c} onResend=${k} />`}
    </div>`}function ni(){q(t=>e`<${oi} close=${t} />`)}function oi({close:t}){let[a,n]=v(""),[s,i]=v(""),[o,l]=v(""),[c,d]=v(!1),r=a&&s.length>=8,p=async()=>{d(!0),l("");try{await ha(a,s),D(15),T("Password changed"),t()}catch(b){l(b.message)}d(!1)};return e`
    <${M} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!r||c} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${o?e`<span class="err">${o}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${G} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${b=>n(b.target.value)} /><//>
        <${G} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${b=>i(b.target.value)} /><//>
      <//>
    </div>`}function ii(){q(t=>e`<${li} close=${t} />`)}function li({close:t}){let[a,n]=v(""),[s,i]=v(!1),[o,l]=v(""),[c,d]=v(!1),[r,p]=v(null),[b,u]=v(""),[h,$]=v(0),w=mt();K(()=>{r&&setTimeout(()=>w.current?.focus({preventScroll:!0}),350)},[r]);let k=async()=>{let f=nt()?.user?.id;ps(),xe(),te(),ca(null),_e({wipe:!0}),f&&(Ss(f),ba(f,null));try{localStorage.removeItem(`novum.push:${f}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),T("Account deleted")},m=async(f=b)=>{if(!c){d(!0),l("");try{try{await Ae()}catch{}await ma(a,f),D(20),await k()}catch(S){d(!1),u(""),l(S.message),S.data?.needsCode&&p(r||{emailHint:"your email"})}}},y=async()=>{if(!(c||!a)){d(!0),l("");try{let f=await ts(a);if(f.skipped)return d(!1),m("");p({emailHint:f.emailHint}),$(Date.now()),u("")}catch(f){l(f.message)}d(!1)}};return e`
    <${M} title="Delete account" left=${e`<button class="link" onClick=${r?()=>{p(null),l(""),u("")}:t}>${r?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${r?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${r.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ga} email=${r.emailHint} />
          <${$s} inputRef=${w} value=${b} onChange=${f=>{l(""),u(f)}} />
          <${hs} sentAt=${h} onResend=${async()=>{try{await ts(a),$(Date.now()),u(""),T("New code sent")}catch(f){l(f.message)}}} />
          ${o&&e`<p class="auth-err center">${o}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||c} onClick=${()=>m()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${o?e`<span class="err">${o}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${G} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${f=>{l(""),n(f.target.value)}} onKeyDown=${f=>f.key==="Enter"&&y()} />
            <${Ya} on=${s} set=${i} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${y}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function qs(){q(t=>e`<${ri} close=${t} />`,{tall:!0})}function ri({close:t}){let a=I(),[n,s]=v(""),[i,o]=v(W()),l=[...a.profile.weights].sort((d,r)=>r.date.localeCompare(d.date)),c=()=>{let d=parseFloat(n);d>20&&d<400&&(D(12),B(r=>{r.profile.weights=r.profile.weights.filter(p=>p.date!==i),r.profile.weights.push({date:i,kg:d})}),s(""),T("Weight logged"))};return e`
    <${M} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${G} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${qt(a.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&c()} /><//>
        <${G} label="Date"><input type="date" value=${i} max=${W()} onInput=${d=>o(d.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${l.map(d=>e`<div class="row" key=${d.date}>
          <span class="row-main"><span class="row-title">${d.kg.toFixed(1)} kg</span><span class="row-sub">${X(d.date)}</span></span>
          <span class="row-detail">BMI ${ge(d.kg,a.profile.heightCm).toFixed(1)}</span>
          ${l.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>B(r=>{r.profile.weights=r.profile.weights.filter(p=>p.date!==d.date)})}>${g.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var ci=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let n=Math.floor(a/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let s=Math.floor(n/24);return`${s} day${s===1?"":"s"} ago`};function di(){q(t=>e`<${ui} close=${t} />`,{tall:!0})}function ui({close:t}){let[a,n]=v(null),[s,i]=v(""),o=async()=>{i("");try{n(await va())}catch(r){i(r.message)}};K(()=>{o()},[]);let l=async r=>{D();try{await ga(r.id),T(`Logged out of ${r.device}`),o()}catch(p){T(p.message)}},c=()=>it({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await fa(),T("Other devices logged out"),o()}catch(r){T(r.message)}}}),d=a?a.sessions.filter(r=>!r.current).length:0;return e`
    <${M} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${we} rows=${2} avatar />`}
      ${a&&e`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(r=>e`<div class="row" key=${r.id}>
          <span class="row-ic tinted" style="--c:${r.current?x.health:x.settings}">${/iPhone|Android|iPad/.test(r.device)?g.phone():g.laptop()}</span>
          <span class="row-main"><span class="row-title">${r.device}</span>
            <span class="row-sub">${r.current?"This device":`Last active ${ci(r.lastSeen)}`} · since ${X(new Date(r.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!r.current&&e`<button class="link sm danger" onClick=${()=>l(r)}>Log out</button>`}
        </div>`)}
      <//>
      ${d>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function pi({s:t,header:a="Notifications"}){let n=t.notifyPrefs,[s,i]=v(ee()),[o,l]=v(!1),[c,d]=v(""),r=$=>B(w=>{w.notifyPrefs={...w.notifyPrefs,...$}}),p=us(),[,b]=v(0);K(()=>{let $=()=>{document.visibilityState==="visible"&&(i(ee()),b(w=>w+1))};return document.addEventListener("visibilitychange",$),()=>document.removeEventListener("visibilitychange",$)},[]);let u=async $=>{if(!o){d(""),l(!0);try{$?(await ja(),T("Notifications on 🔔")):(await Ae(),T("Notifications off"))}catch(w){d(w.message)}i(ee()),l(!1)}},h;return p?Pa()&&!Oa()?h="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":Ba()?Ra()==="denied"&&!s.enabled?h=Wa("denied"):h="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":h="This browser doesn’t support push notifications.":h="Notifications aren’t set up on the server yet.",e`<${E} header=${a} footer=${c?e`<span class="err">${c}</span>`:h}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${o&&e`<span class="row-sub">Working…</span>`}</span>
      ${p?e`<${ot} on=${s.enabled} label="Notifications" onChange=${u} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${Ka()&&e`<${O} icon=${g.phone()} tint=${x.tools} title=${Ha().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${za} />`}
    ${s.enabled&&p&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${ot} on=${n.milestones} label="Milestones" onChange=${$=>r({milestones:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&e`<input type="time" class="time-in" value=${n.checkinAt} onChange=${$=>$.target.value&&r({checkinAt:$.target.value})} />`}
        <${ot} on=${n.checkin} label="Check-in reminder" onChange=${$=>r({checkin:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&e`<input type="time" class="time-in" value=${n.habitsAt} onChange=${$=>$.target.value&&r({habitsAt:$.target.value})} />`}
        <${ot} on=${n.habits} label="Habit nudges" onChange=${$=>r({habits:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&e`<input type="time" class="time-in" value=${n.recapAt} onChange=${$=>$.target.value&&r({recapAt:$.target.value})} />`}
        <${ot} on=${n.recap} label="Weekly recap" onChange=${$=>r({recap:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${ot} on=${n.buddies} label="Buddy notifications" onChange=${$=>r({buddies:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${ot} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${$=>r({nudges:$})} />
      </div>`}
  <//>`}export{hi as a,xe as b,Si as c,Ci as d,le as e,Ai as f,Cn as g,Mi as h,re as i,Yi as j,Zi as k,ce as l,dr as m,rl as n,Ls as o,jl as p};
