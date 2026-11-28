import{a as Ea,b as Ta,c as Ma,d as os,e as Na,f as xa,g as Fa,h as Ia,i as qa,j as Vt,l as La,m as ke,o as is,p as Oa,q as Ra,u as Wa,w as ja}from"./c-WZIW7VTJ.js";import{f as Va}from"./c-CKKZU3OS.js";import{a as Ua,b as Ot,c as Ct}from"./c-VOQMUCNL.js";import{d as Ja}from"./c-X5NSHZAB.js";import{a as cs,e as Ya,g as Ga,h as Ha,i as vt,m as Ka,n as za,o as ds,p as Bt,q as Ce,u as _a,v as Qa}from"./c-YCTIOORR.js";import{a as H,b as tt,c as qt,d as ut,e as es,f as ss,g as Lt,h as fe,i as Sa,j as Ca,k as as,l as ye,m as Pt,n as at,o as ns,q as Aa,r as Da}from"./c-Z5AGFDED.js";import{d as we,j as Se}from"./c-D4KAM5RI.js";import{c as Pa,d as ls,e as rs,f as Ba}from"./c-P3UC4RPX.js";import{$ as be,A as $a,B as ha,E as Ue,G as ma,W as Ve,aa as va,ba,c as et,d as na,ea as Je,f as _e,fa as ga,ga as Xe,i as oa,j as ia,p as la,q as ra,r as ve,s as ca,t as Qe,u as da,y as ua,z as pa}from"./c-YJQ2UKYE.js";import{$ as Qs,A as Gs,Aa as Ze,Ba as A,Ca as z,D as ue,Da as g,E as Hs,F as Re,Fa as wt,G as yt,Ga as fa,H as R,Ha as F,I as zt,Ia as Ut,J as _t,K as Qt,Ka as T,L as lt,La as St,M as Ks,Ma as _,N as We,Na as st,O as J,Oa as D,P as Y,Pa as L,Q as rt,Qa as G,R as zs,Ra as ts,S as x,Sa as ya,T as xt,Ta as ka,Ua as E,V as je,Va as ge,W as I,Wa as wa,X as pe,Xa as mt,_ as _s,aa as X,b,ba as B,c as K,ca as Us,d as qs,da as Ye,e as ht,ea as Vs,f as e,fa as Js,ga as V,h as ce,ha as Ge,i as de,ia as $e,j as Tt,ja as Xs,k as Ls,ka as Zs,l as Ps,m as ct,ma as ta,n as Mt,o as Bs,oa as Ft,p as Os,pa as He,q as Rs,qa as he,r as Ws,ra as Ke,s as dt,sa as me,t as js,ta as It,u as Ys,ua as ea,v as Kt,va as sa,w as Oe,wa as kt,xa as aa,y as Nt,za as ze}from"./c-2ELCV43I.js";var hs=t=>`novum.sync:${t}`,$s=new Set,Jt={state:"idle",at:0,error:""},Rt=null,Ee=null,us=!1,Ae=!1,De=null,ms=()=>{try{return JSON.parse(localStorage.getItem(hs(Rt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},vs=t=>{try{localStorage.setItem(hs(Rt),JSON.stringify(t))}catch{}},ps=t=>{Jt={...Jt,...t},$s.forEach(a=>a(Jt))},Za=()=>Jt,tn=t=>($s.add(t),()=>$s.delete(t));async function Xa(t){let a=await _e("PUT","/data",{data:x(),baseVersion:t.version});vs({version:a.version,dirty:!1})}async function nt(){if(!(!Rt||!et())){if(us){Ae=!0;return}us=!0,ps({state:"syncing"});try{let t=ms(),a=await _e("GET","/data");if(a.version>t.version){let n=x();!t.dirty||(a.data?.savedAt||0)>=(n.savedAt||0)?(pe(a.data,{remote:!0}),t={version:a.version,dirty:!1},vs(t)):(t={version:a.version,dirty:!0},await Xa(t))}else(t.dirty||a.version===0)&&await Xa({...t,version:a.version});ps({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Ae=!0:ps({state:t.offline?"offline":"error",error:t.message})}finally{us=!1,Ae&&(Ae=!1,setTimeout(nt,300))}}}var en=()=>{document.visibilityState==="visible"&&nt()};function ei(t){return Te(),Rt=t,De=xt((a,n)=>{if(n.remote)return;let s=ms();s.dirty||vs({...s,dirty:!0}),clearTimeout(Ee),Ee=setTimeout(nt,2e3)}),window.addEventListener("online",nt),document.addEventListener("visibilitychange",en),nt()}function Te(){De&&De(),De=null,clearTimeout(Ee),window.removeEventListener("online",nt),document.removeEventListener("visibilitychange",en),Rt=null,Jt={state:"idle",at:0,error:""}}async function sn(){clearTimeout(Ee),Rt&&ms().dirty&&await nt()}function bs(t){try{localStorage.removeItem(hs(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var ks=()=>{let t=et()?.user?.id;return t?`novum.activity.${t}`:""};function Nn(){try{let t=JSON.parse(localStorage.getItem(ks())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function rn(t){try{ks()&&localStorage.setItem(ks(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var cn=()=>{let t=Nn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},j=cn(),Zt=new Set,ee=0,Xt=null,Me=new Set,jt=()=>Me.forEach(t=>t(j));function pt(){return Xt||(j={...j,refreshing:!0},jt(),Xt=(async()=>{try{let t=await be(),a=t.items.filter(n=>!Zt.has(n.id));j={...t,items:a,unread:a.filter(n=>!n.read).length,loaded:!0,error:""},ee=Date.now(),rn(j)}catch(t){j={...j,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return j={...j,refreshing:!1},Xt=null,jt(),j})(),Xt)}function di(){j={items:[],unread:0,loaded:!1},ee=0,Wt=null,jt()}function ui(){j=cn(),ee=0,Wt=null,jt()}var dn=45e3,xe=null,un=()=>{document.visibilityState==="visible"&&Date.now()-ee>5e3&&pt()};function xn(){xe||(xe=setInterval(()=>{document.visibilityState==="visible"&&pt()},dn),document.addEventListener("visibilitychange",un))}function Fn(){clearInterval(xe),xe=null,document.removeEventListener("visibilitychange",un)}function se(){let[t,a]=b(j);return K(()=>(Me.add(a),xn(),Date.now()-ee>dn&&pt(),()=>{Me.delete(a),Me.size||Fn()}),[]),t}var Wt=null,ws=!1;function pi(){let t=se(),[a,n]=b(null);if(K(()=>{if(!t.loaded||t.error)return;if(Wt===null){Wt=new Set(t.items.map(l=>l.id));return}let i=t.items.filter(l=>!Wt.has(l.id)&&!l.read);t.items.forEach(l=>Wt.add(l.id)),i.length&&!ws&&(A(12),n({x:i[0],more:i.length-1,at:Date.now()}))},[t.items]),K(()=>{if(!a)return;let i=setTimeout(()=>n(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:o}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{A(),n(null),hn()}}>
    <${vt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${$n(s)}${o>0&&e` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),n(null)}}>✕</span>
  </button>`}function pn(){let t=se();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${hn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var gs=(t,a)=>{let n=Math.floor((a-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let s=Math.floor(n/60);if(s<24)return`${s}h ago`;let o=Math.floor(s/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},In={kind:"water",e:"💧",l:"Watered your garden"},Cs=t=>t.data?.kind==="water"?In:Nt.find(a=>a.kind===t.data?.kind)||Nt[0],Ss={cheer:{c:"#FF375F",f:"cheers"},buddy_request:{e:"🤝",c:"#3B9BFF",f:"requests"},buddy_accepted:{e:"🤝",c:"#30D158",f:"requests"},follow:{e:"👤",c:"#BF5AF2",f:"requests"},follow_request:{e:"👤",c:"#BF5AF2",f:"requests"},follow_accepted:{e:"✓",c:"#30D158",f:"requests"},sos:{e:"🫁",c:"#64D2FF",f:"buddies"},milestone:{e:"🎉",c:"#FFD60A",f:"buddies"}},qn=t=>t.kind==="cheer"?Cs(t).e:t.kind==="milestone"&&t.data?.emoji==="💷"?"💷":Ss[t.kind]?.e||"🔔";function $n(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let n=Cs(t);return e`${a} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function Ln(t){let a=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Pn(t,a){let n=new Date(a);n.setHours(0,0,0,0);let s=n.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var Bn={cheer:1,follow:1};function On(t,a){let n=[];for(let s of t){let o=Pn(s.at,a);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(s)}for(let s of n){let o=[],i={};for(let l of s.rows)Bn[l.kind]&&s.rows.filter(c=>c.kind===l.kind).length>=2?(i[l.kind]||(i[l.kind]={group:!0,kind:l.kind,id:`g:${s.b}:${l.kind}`,items:[],at:l.at},o.push(i[l.kind])),i[l.kind].items.push(l)):o.push(l);s.rows=o}return n}var Rn=t=>t.filter(a=>!a.read).length;function te(t){j={...j,items:t,unread:Rn(t)},rn(j),jt()}var an=4500;function Ne(t,a){let n=j.items.filter(l=>t.includes(l.id));if(!n.length)return;t.forEach(l=>Zt.add(l)),te(j.items.filter(l=>!t.includes(l.id)));let s=!1,o=!j.items.length&&t.length>1,i=Math.max(...n.map(l=>l.at));E(a,{ms:an,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(l=>Zt.delete(l)),te([...j.items,...n].sort((l,c)=>c.at-l.at))}}}),setTimeout(async()=>{if(!s){try{await(o?Je(null,i):Promise.all(t.map(l=>Je(l))))}catch(l){t.forEach(c=>Zt.delete(c)),te([...j.items,...n].sort((c,d)=>d.at-c.at)),E(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>Zt.delete(l))}},an+200)}function Wn(){at({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{A(15),Ne(j.items.map(t=>t.id),"All cleared")}})}async function fs(t){let a=j.items.filter(s=>t.includes(s.id));if(!a.length)return;let n=a.every(s=>s.read);A(10),te(j.items.map(s=>t.includes(s.id)?{...s,read:!n}:s));try{await Promise.all(t.map(s=>ba(s,n)))}catch(s){te(j.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),E(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var nn=88;function ys({onClear:t,onToggle:a,unread:n,children:s}){let[o,i]=b(0),[l,c]=b(!1),[d,r]=b(!1),$=ht(null),v=ht(0),u=S=>{v.current=S,i(S)},m=()=>{A(12),r(!0),setTimeout(t,260)},h=()=>{u(0),a()},k=S=>{let y=S.touches[0];$.current={x:y.clientX,y:y.clientY,base:v.current,dir:null}},p=S=>{let y=$.current;if(!y)return;let w=S.touches[0],O=w.clientX-y.x,W=w.clientY-y.y;y.dir||(Math.abs(O)>8&&Math.abs(O)>Math.abs(W)?(y.dir="h",c(!0)):Math.abs(W)>8&&(y.dir="v")),y.dir==="h"&&u(Math.max(-220,Math.min(140,y.base+O)))},f=()=>{let S=$.current;$.current=null,c(!1),!(!S||S.dir!=="h")&&(v.current>70?h():v.current<-160?m():u(v.current<-nn/2?-nn:0))};return e`<div class="act-swipe ${d?"gone":""} ${o<0||l?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${m}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${d?-420:o}px)`}
      onTouchStart=${k} onTouchMove=${p} onTouchEnd=${f} onTouchCancel=${f}
      onClickCapture=${S=>{v.current&&(S.stopPropagation(),S.preventDefault(),u(0))}}>
      ${s}
    </div>
  </div>`}var on=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function hn(){F(t=>e`<${jn} close=${t} />`,{tall:!0})}function jn({close:t}){let a=se(),n=z(6e4),[s,o]=b({}),[i,l]=b("all"),[c,d]=b({});K(()=>(ws=!0,()=>{ws=!1}),[]),K(()=>{pt().then(p=>{p.unread&&va().then(()=>{j={...j,unread:0},jt()}).catch(()=>{})})},[]);let r=async(p,f,S)=>{A(10);try{await f(),o(y=>({...y,[p.id]:S})),E(S),Bt()}catch(y){E(y.message),y.queued&&o(w=>({...w,[p.id]:"Will send when you’re back online"}))}},$=a.items.filter(p=>i==="all"||Ss[p.kind]?.f===i),v=On($,n),u=p=>s[p.id]?e`<div class="act-done">✓ ${s[p.id]}</div>`:p.kind==="sos"&&p.who.buddy?e`<${cs} who=${p.who} small class="act-cheers"
        onSent=${(f,S)=>o(y=>({...y,[p.id]:S?"Will send when you’re back online":`Sent ${f.e} ${f.l.toLowerCase()}`}))} />`:p.kind==="cheer"&&p.who.buddy?e`<button class="act-chip" onClick=${()=>r(p,()=>ma(p.who.username,"heart"),`Sent 💙 back to ${p.who.firstName}`)}>💙 Send one back</button>`:p.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(p,()=>Ue(p.who.username,!0),`You and ${p.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(p,()=>Ue(p.who.username,!1),"Declined")}>Decline</button></div>`:p.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(p,()=>Ve(p.who.username,!0),`${p.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(p,()=>Ve(p.who.username,!1),"Declined")}>Decline</button></div>`:null,m=p=>e`<div class="act-item ${p.read?"":"new"} ${p.kind==="sos"?"act-sos":""}">
    <button class="act-av" aria-label=${`Open ${p.who.firstName}’s profile`} onClick=${()=>ds(p.who.username)}>
      <${vt} a=${p.who.avatar} name=${p.who.firstName} size=${44} />
      <i class="act-kind" style=${`background:${Ss[p.kind]?.c||"#3B9BFF"}`} aria-hidden="true">${qn(p)}</i>
    </button>
    <div class="act-main">
      <div class="act-t">${$n(p)}</div>
      <div class="act-when">${gs(p.at,n)}</div>
      ${u(p)}
    </div>
    ${!p.read&&e`<i class="act-dot" aria-label="New"></i>`}
  </div>`,h=p=>{let f=p.data?.emoji==="💷";return e`<div class="act-ms-card ${f?"money":""} ${p.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${p.who.firstName}’s profile`} onClick=${()=>ds(p.who.username)}><${vt} a=${p.who.avatar} name=${p.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${p.who.firstName}</b> hit a milestone · ${gs(p.at,n)}</span>
        ${!p.read&&e`<i class="act-dot static" aria-label="New"></i>`}
      </div>
      <div class="ms-big">${f?"💷":"🎉"} ${p.data.label}</div>
      <div class="ms-sub">${p.data.quit}</div>
      ${s[p.id]?e`<div class="act-done">✓ ${s[p.id]}</div>`:p.who.buddy&&e`<${cs} who=${p.who} small class="ms-cheers"
          onSent=${(S,y)=>o(w=>({...w,[p.id]:y?"Will send when you’re back online":`Sent ${S.e} ${S.l.toLowerCase()}`}))} />`}
    </div>`},k=p=>{let f=c[p.id],S=p.items.some(w=>!w.read),y=[...new Set(p.items.map(w=>p.kind==="cheer"?Cs(w).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${S?"new":""}" aria-expanded=${!!f} onClick=${()=>{A(),d(w=>({...w,[p.id]:!w[p.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(p.items.map(w=>[w.who.username,w])).values()].slice(0,3).map((w,O)=>e`<span class="stack-av" key=${w.id} style=${`z-index:${3-O}`}><${vt} a=${w.who.avatar} name=${w.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Ln(p.items)} ${p.kind==="cheer"?e`sent you ${p.items.length} cheers ${y}`:e`started following you`}</span>
          <span class="act-when">${gs(p.items[0].at,n)} · ${f?"Hide":"Show all"}</span>
        </span>
        ${S&&e`<i class="act-dot" aria-label="New"></i>`}
      </button>
      ${f&&e`<div class="stack-list">${p.items.map(w=>e`<${ys} key=${w.id} unread=${!w.read} onClear=${()=>Ne([w.id],"Cleared")} onToggle=${()=>fs([w.id])}>${m(w)}<//>`)}</div>`}
    </div>`};return e`
    <${T} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${Wn}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${_} small options=${on} value=${i} onChange=${l} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span>📡 ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{A(),pt()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">📡</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{A(),pt()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">🔔</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:$.length===0?e`<div class="act-empty sm"><b>Nothing here</b><p class="muted">No ${on.find(p=>p.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:v.map(p=>e`<section class="act-group" key=${p.b}>
          <h3 class="act-gh">${p.b}</h3>
          <div class="act-card">
            ${p.rows.map(f=>f.group?e`<${ys} key=${f.id} unread=${f.items.some(S=>!S.read)} onClear=${()=>Ne(f.items.map(S=>S.id),`Cleared ${f.items.length}`)} onToggle=${()=>fs(f.items.map(S=>S.id))}>${k(f)}<//>`:e`<${ys} key=${f.id} unread=${!f.read} onClear=${()=>Ne([f.id],"Cleared")} onToggle=${()=>fs([f.id])}>${f.kind==="milestone"?h(f):m(f)}<//>`)}
          </div>
        </section>`):e`<${ge} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var ae=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"progress",e:"📈",t:"Progress",d:"Rings, charts and your check-in calendar, so you can see how far you’ve come."},{tab:"profile",e:"🤝",t:"Profile",d:"Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],As=new Set,Ds=!1;function mn(){Ds=!0,As.forEach(t=>t(!0))}function vi({s:t,go:a}){let[n,s]=b(!t.tourDone||Ds),[o,i]=b(0),[l,c]=b(null);if(K(()=>{let u=m=>{i(0),s(m)};return As.add(u),()=>As.delete(u)},[]),K(()=>{n&&a(ae[o].tab,{quiet:!0})},[n,o]),qs(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let u=()=>{let m=document.querySelectorAll(".tabbar .tab")[o];if(m){let h=m.getBoundingClientRect();c(h.left+h.width/2)}};return u(),window.addEventListener("resize",u),()=>{window.removeEventListener("resize",u),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let d=ae[o],r=o===ae.length-1,$=()=>{A(15),Ds=!1,s(!1),a("home",{quiet:!0}),x().tourDone||I(u=>{u.tourDone=!0})},v=()=>{A(),r?$():i(o+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${v}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${d.e}</span><span class="tour-step">${o+1} of ${ae.length}</span>
        ${!r&&e`<button class="link sm tour-skip" onClick=${$}>Skip</button>`}</div>
      <h3 class="tour-t">${d.t}</h3>
      <p class="tour-d">${d.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${ae.map((u,m)=>e`<i class=${m===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&e`<button class="btn btn-plain sm" onClick=${()=>{A(),i(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${v}>${r?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&e`<i class="tour-arrow" key=${"a"+o} style=${`left:${l}px`}></i>`}
  </div>`}var vn=t=>zt(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function ne(){A(),F(t=>e`<${Yn} close=${t} />`,{tall:!0})}function Yn({close:t}){let[a,n]=b(x()),s=()=>n(x()),o=R(),i=a.events.filter(c=>c.date>=o&&!c.outcome).sort((c,d)=>c.date.localeCompare(d.date)),l=dt.filter(c=>a.plans[c]);return e`
    <${T} title="Plan ahead" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${D} header="Tough days coming up" footer="Novum reminds you the evening before and on the morning, then asks how it went.">
        ${i.map(c=>e`<${L} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===o?"Today":vn(c.date)} chevron
          onClick=${()=>Fe(c,s)} />`)}
        <${L} icon=${g.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>Fe(null,s)} />
      <//>
      <${D} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${l.map(c=>e`<${L} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${a.plans[c]}`} chevron onClick=${()=>Es(c,s)} />`)}
        ${dt.filter(c=>!a.plans[c]).length>0&&e`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${dt.filter(c=>!a.plans[c]).map(c=>e`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>Es(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function Es(t,a){F(n=>e`<${Gn} trigger=${t} close=${()=>{n(),a?.()}} />`)}function Gn({trigger:t,close:a}){let[n,s]=b(x().plans[t]||""),o=()=>{A(12),I(i=>{i.plans={...i.plans},n.trim()?i.plans[t]=n.trim().slice(0,120):delete i.plans[t]}),E(n.trim()?"Plan saved 🧭":"Plan removed"),a()};return e`
    <${T} title=${`If: ${t.toLowerCase()}`} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${i=>s(i.target.value)}></textarea>
      <//>
      <${D} header="Ideas">
        <div class="chip-row">${(ue[t]||ue.Other).map(i=>e`<button key=${i} class="chip ${n===i?"on":""}" style="--c:#5E5CE6" onClick=${()=>{A(),s(i)}}>${i}</button>`)}</div>
      <//>
      ${x().plans[t]&&e`<button class="btn btn-plain danger block" onClick=${()=>{s(""),I(i=>{i.plans={...i.plans},delete i.plans[t]}),E("Plan removed"),a()}}>Remove this plan</button>`}
    </div>`}function Fe(t,a){F(n=>e`<${Hn} ev=${t} close=${()=>{n(),a?.()}} />`,{tall:!0})}function Hn({ev:t,close:a}){let[n,s]=b(t||{title:"",emoji:"🎉",date:R(lt(new Date,1)),trigger:"",plan:""}),o=r=>$=>s({...n,[r]:$.target.value}),i=n.title.trim()&&n.date,l=()=>{if(!i)return;A(12);let r={...n,title:n.title.trim().slice(0,40),plan:(n.plan||"").trim().slice(0,160)};I($=>{t?$.events=$.events.map(v=>v.id===t.id?{...v,...r}:v):$.events=[...$.events,{...r,id:rt(),outcome:null}]}),E(t?"Saved":"Added. You’ll get a reminder the evening before 📅"),a()},c=n.trigger?ue[n.trigger]||[]:[],d=n.trigger&&x().plans[n.trigger];return e`
    <${T} title=${t?"Tough day":"Add a tough day"} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!i} onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${n.emoji} onInput=${o("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${n.title} onInput=${o("title")} /></div>
        <div class="emoji-strip">${Hs.map(r=>e`<button key=${r} class=${n.emoji===r?"on":""} onClick=${()=>s({...n,emoji:r})}>${r}</button>`)}</div>
      <//>
      <${D} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${R()} value=${n.date} onInput=${o("date")} /></span></label>
      <//>
      <${D} header="What might set you off?">
        <div class="chip-row">${dt.map(r=>e`<button key=${r} class="chip ${n.trigger===r?"on":""}" style="--c:#FF9F0A" onClick=${()=>{A(),s({...n,trigger:n.trigger===r?"":r})}}>${r}</button>`)}</div>
      <//>
      <${D} header="My plan" footer=${d&&!n.plan?e`Your if-then plan for ${n.trigger.toLowerCase()}: <b>${d}</b>. <button class="link sm" onClick=${()=>s({...n,plan:d})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${n.plan} onInput=${o("plan")}></textarea>
        ${c.length>0&&e`<div class="chip-row pad-chips">${c.map(r=>e`<button key=${r} class="chip" style="--c:#FF9F0A" onClick=${()=>{A(),s({...n,plan:n.plan?`${n.plan.replace(/[.\s]*$/,"")}. ${r}`:r})}}>＋ ${r}</button>`)}</div>`}
      <//>
      ${t&&e`<button class="btn btn-plain danger block" onClick=${()=>{I(r=>{r.events=r.events.filter($=>$.id!==t.id)}),E("Removed"),a()}}>Delete</button>`}
    </div>`}function bn({s:t}){let a=R(),n=R(lt(new Date,-3)),s=R(lt(new Date,14)),o=t.events.filter(d=>!d.outcome&&d.date<a&&d.date>=n),i=t.events.filter(d=>!d.outcome&&d.date===a),l=t.events.filter(d=>!d.outcome&&d.date>a&&d.date<=s).sort((d,r)=>d.date.localeCompare(r.date));if(!o.length&&!i.length&&!l.length)return null;let c=(d,r)=>{A(r==="quit"?20:10),I($=>{$.events=$.events.map(v=>v.id===d.id?{...v,outcome:r}:v)}),E(r==="quit"?`You got through ${d.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${ne}>See all</button></div>
    <div class="stack">
      ${o.map(d=>e`<div class="card ev-card ask" key=${d.id}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><b>How did ${d.title} go?</b><small>${vn(d.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(d,"quit")}>Stayed quit 💪</button><button class="btn btn-plain sm" onClick=${()=>c(d,"slip")}>I slipped</button></div>
      </div>`)}
      ${i.map(d=>e`<button class="card ev-card today tap" key=${d.id} onClick=${()=>Fe(d)}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${d.title}</b></span></div>
        ${d.plan?e`<p class="ev-plan"><span>Your plan</span>${d.plan}</p>`:e`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${l.length>0&&e`<div class="card list">${l.map(d=>{let r=Ks(new Date,zt(d.date));return e`<${L} key=${d.id} icon=${d.emoji} iconBg="#FF9F0A" title=${d.title} detail=${r===1?"Tomorrow":`in ${r} days`} chevron onClick=${()=>Fe(d)} />`})}</div>`}
    </div>
  </section>`}function gn({s:t,picked:a,onPick:n}){let s=a.map(i=>t.plans[i]&&{t:i,p:t.plans[i]}).filter(Boolean)[0],o=[...dt].sort((i,l)=>(t.plans[l]?1:0)-(t.plans[i]?1:0));return e`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${o.map(i=>e`<button key=${i} class="chip sm ${a.includes(i)?"on":""} ${t.plans[i]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{A(),n(i)}}>${t.plans[i]?"🧭 ":""}${i}</button>`)}</div>
    ${s?e`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:a.length>0?e`<button class="link sm sos-plan-add" onClick=${()=>Es(a[0])}>No plan for ${a[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Kn=mt(()=>import("./c-I777S7DF.js"),"openRecap");function Mi({s:t,go:a}){let[n,s]=b(30),o=Date.now(),i=t.goals.filter(C=>C.period==="2027"),l=Mt.map(C=>{let q=i.filter(Z=>Z.category===C.id);return q.length?{...C,pct:q.reduce((Z,ot)=>Z+kt(ot,t).pct,0)/q.length,n:q.length}:null}).filter(Boolean),c=i.length?i.reduce((C,q)=>C+kt(q,t).pct,0)/i.length:0,d=qt.getTime(),r=o>=d?Math.min(365,Math.floor((o-d)/H)+1):0,$=Math.ceil((d-o)/H),u=t.goals.map(C=>kt(C,t)).filter(C=>C.pct>=1).length,m=t.goals.filter(C=>C.type==="habit").reduce((C,q)=>Math.max(C,It(q).value),0),h=t.quits.reduce((C,q)=>C+V(q,B(q,o)),0),k=Array.from({length:n},(C,q)=>R(lt(new Date,q-n+1))),p=k.map(C=>t.checkins[C]?.mood??null),f=t.quits.map(C=>({name:C.label,color:C.color,values:k.map(q=>t.checkins[q]?.[C.id]??null)})),S=(()=>{let C=Object.keys(t.checkins).sort().filter(M=>t.quits.some(U=>t.checkins[M][U.id]!=null));if(C.length<6)return null;let q=M=>{let U=M.flatMap($t=>t.quits.map(it=>t.checkins[$t][it.id]).filter(it=>it!=null));return U.reduce(($t,it)=>$t+it,0)/U.length},Z=Math.min(7,Math.floor(C.length/2)),ot=q(C.slice(0,Z)),ft=q(C.slice(-Z));if(ot===0)return null;let Dt=Math.round((ft-ot)/ot*100);return Dt<0?`Cravings are down ${-Dt}% compared with your first check-ins.`:Dt>0?`Cravings are up ${Dt}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};t.cravings.forEach(C=>(C.triggers||[]).forEach(q=>{y[q]=(y[q]||0)+1}));let w=Object.entries(y).sort((C,q)=>q[1]-C[1]).slice(0,6),O=Array(24).fill(0);t.cravings.forEach(C=>{O[new Date(C.t).getHours()]++});let W=O.indexOf(Math.max(...O)),Gt=`${tt(W)}:00–${tt((W+1)%24)}:00`,gt=new Set([...Object.keys(t.checkins),...t.goals.flatMap(C=>C.ticks||[])]),P=Array.from({length:12},(C,q)=>{let Z=new Date(2027,q+1,0).getDate(),ot=0;for(let ft=1;ft<=Z;ft++)gt.has(`2027-${tt(q+1)}-${tt(ft)}`)&&ot++;return{m:q,pct:ot/Z,future:new Date(2027,q,1)>o}});return e`<${St} title="Progress">
    <${Ja} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${Kn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>`}
    ${i.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${fa} size=${150} stroke=${14} gap=${3} rings=${l.slice(0,5).map(C=>({pct:C.pct,color:C.color}))}>
            <div class="gl-c"><b>${Math.round(c*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${l.map(C=>e`<div class="gl-li"><i style="background:${C.color}"></i><span>${C.label}</span><b>${Math.round(C.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${r?`Day ${r} of 365`:`2027 starts in ${$} day${$===1?"":"s"}`}</span><span>${Math.round(r/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${r/365*100}%"></i></div>
        </div>
        <div class="months">${P.map(C=>e`<div class="mo ${C.future?"future":""}" title=${`${Math.round(C.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(C.future?0:4,C.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[C.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${_n} items=${[...t.quits.map(C=>({k:C.id,e:C.emoji,c:C.color,l:`${C.label}-free`,v:Math.floor(B(C,o)/H),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y(h,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${u}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:m,u:m===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(C=>C.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((C,q)=>C+(q.secs||0),0)/60),u:"min"}]:[]]} />

    <${Va} s=${t} />

    <div class="pad-x mt16"><${_} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${n} onChange=${s} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${ts} keys=${k} series=${[{name:"Mood",color:"#5AC8FA",values:p}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${C=>Kt[Math.round(C)-1]?.e??C} height=${170} />
      </div>
    </section>

    ${f.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${f.length>1&&e`<${ya} series=${f} />`}
        <${ts} keys=${k} series=${f} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${S&&e`<p class="insight">${S}</p>`}
      </div>
    </section>`}

    <${Qn} s=${t} />
  <//>`}var fn=!1,yn=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Ot({icon:t.i})?.s():t.e}</span>`,kn=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,zn=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${yn} x=${t} /><span class="st-t"><${kn} x=${t} /><small>${t.l}</small></span></div>`;function _n({items:t}){let[a,n]=b(fn),s=t.slice(0,3),o=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{o.length&&(A(),fn=!a,n(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&e`<span class="st-more">${a?"Show less":`${o.length} more`}<span class="st-chev">${g.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(l=>e`<span key=${l.k} class="st-big"><${yn} x=${l} /><${kn} x=${l} /><small>${l.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${o.map((l,c)=>e`<${zn} key=${l.k} x=${l} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var Ts=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],Ms=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Qn({s:t}){let a=[...t.cravings.map(m=>new Date(m.t)),...t.quits.flatMap(m=>(m.resets||[]).map(h=>_t(h.to)))],n=Array.from({length:7},()=>Array(6).fill(0));a.forEach(m=>{n[(m.getDay()+6)%7][Math.floor(m.getHours()/4)]++});let s=Math.max(1,...n.flat()),o=null;n.forEach((m,h)=>m.forEach((k,p)=>{k&&(!o||k>o.n)&&(o={n:k,w:h,b:p})}));let i={};t.cravings.forEach(m=>(m.triggers||[]).forEach(h=>{i[h]=(i[h]||0)+1})),t.quits.forEach(m=>(m.resets||[]).forEach(h=>(h.triggers||[]).forEach(k=>{i[k]=(i[k]||0)+1})));let l=Object.entries(i).sort((m,h)=>h[1]-m[1]).slice(0,6),c={};a.forEach(m=>{let h=R(m);c[h]=(c[h]||0)+1});let d=Aa.map((m,h)=>{let k=Object.entries(t.checkins).filter(([,S])=>S.sleep===h+1),p=k.flatMap(([,S])=>t.quits.map(y=>S[y.id]).filter(y=>typeof y=="number")),f=k.reduce((S,[y])=>S+(c[y]||0),0);return{l:m,i:h,days:k.length,perDay:k.length?f/k.length:0,score:p.length?p.reduce((S,y)=>S+y,0)/p.length:null}}).filter(m=>m.days>0),r=d.length>=2,$=Math.max(0,...d.map(m=>m.perDay)),v=d.reduce((m,h)=>h.perDay>(m?.perDay??0)?h:m,null),u=r?$===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][v.i]} night. ${v.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!l.length&&!r?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${Ts.map(m=>e`<span class="heat-h" key=${m}>${m}</span>`)}
          ${n.map((m,h)=>e`<span class="heat-w" key=${"w"+h}>${Ms[h]}</span>${m.map((k,p)=>e`<i key=${h+"-"+p} title=${`${Ms[h]} ${Ts[p]}: ${k}`}
            style=${`--a:${k?.18+k/s*.82:0}`} class=${k?"on":""}>${k||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${Ms[o.w]} ${Ts[o.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${l.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${l.map(([m,h])=>e`<div class="bar-row" key=${m}>
          <span class="bar-l">${m}</span>
          <span class="bar-t"><i style="width:${h/l[0][1]*100}%"></i></span>
          <b>${h}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${r&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${d.map(m=>e`<div class="sl-row" key=${m.l} style=${`--c:${Da[m.i]}`}>
          <span class="sl-ic">${Ot({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${m.l} night</span><span class="sl-v"><b>${+m.perDay.toFixed(1)}</b> craving${m.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${$?Math.max(3,m.perDay/$*100):3}%`}></i></span>
            <small>${m.days} day${m.days===1?"":"s"} logged${m.score!=null?` · check-in craving ${+m.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${u}</p>
      </div>
    </section>`}`}var Un=wa(()=>import("./c-XVZNZYLH.js"),"FlowGame",()=>e`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),Vn=300,Jn=["Breathe in","Hold","Breathe out"];function Wi({compact:t}){return e`<button class="sos tap ${t?"compact":""}" onClick=${oe}>
    <span class="sos-ic">🫁</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!t&&e`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${g.chevron()}</span>
  </button>`}function oe(){F(t=>e`<${Xn} close=${t} />`,{tall:!0})}function Xn({close:t}){let a=x(),[n]=b(Date.now()),s=z(250),[o,i]=b("ride"),[l,c]=b("breathe"),[d,r]=b(!0),[$,v]=b(a.quits.map(M=>M.id)),[u,m]=b([]),[h,k]=b([]),[p,f]=b(0),S=(s-n)/1e3,y=Math.max(0,Vn-Math.floor(S)),w=S%14,O=w<4?0:w<8?1:2,W=ht(O);K(()=>{o==="ride"&&W.current!==O&&(W.current=O,A(O===0?12:6))},[O]);let[Gt]=b(()=>{let M=a.quits,U=M.reduce((Q,Et)=>Q+V(Et,B(Et)),0),$t=[...js].sort(()=>Math.random()-.5).slice(0,4),it=a.reasons.map(Q=>({k:"Your reason",e:"💙",t:Q.text})),Ht=[{k:"Money saved",e:"💷",t:`${Y(U)} so far. This craving wants to take that back.`}];M.forEach(Q=>{let Et=B(Q)/H,Be=Lt(Et);Ht.push({k:`${Q.label}-free`,e:Q.emoji,t:`${Math.floor(Et)} days in.${Be.next?` ${Be.next.label} in ${ut(Be.next.days-Et)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),$t.forEach(Q=>Ht.push({k:"Try this now",e:Q.e,t:Q.t}));let Pe=[];for(let Q=0;Q<Math.max(it.length,Ht.length);Q++)it[Q]&&Pe.push(it[Q]),Ht[Q]&&Pe.push(Ht[Q]);return Pe}),gt=Gt[Math.floor(S/9)%Gt.length],[P,C]=b(null);K(()=>{Xe("open").then(C).catch(()=>{})},[]);let q=M=>{A(15),r(M),f(Math.round(S)),i("log"),M&&Xe("beaten").catch(()=>{})},Z=(M,U,$t)=>{A(),U(M.includes($t)?M.filter(it=>it!==$t):[...M,$t])},ot=()=>{let M=a.cravings.filter(U=>U.beaten).length+(d?1:0);I(U=>U.cravings.push({id:rt(),t:Date.now(),quitIds:$,triggers:u,beaten:d,secs:p})),h.forEach(U=>$e(U)),t(),E(d?`Craving beaten. That’s ${M} 🛡️`:h.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(o==="log")return e`
      <${T} title=${d?"Craving beaten":"That’s okay"} right=${e`<button class="link b" onClick=${ot}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${d?"🛡️":"🤝"}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${p<60?"Under a minute":`${Math.round(p/60)} minute${Math.round(p/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${D} header="Which craving?">
          <div class="chip-row">${a.quits.map(M=>e`<button class="chip big ${$.includes(M.id)?"on":""}" style="--c:${M.color}" onClick=${()=>Z($,v,M.id)}>${M.emoji} ${M.label}</button>`)}</div>
        <//>
        <${D} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${dt.map(M=>e`<button class="chip big ${u.includes(M)?"on":""}" style="--c:#3B9BFF" onClick=${()=>Z(u,m,M)}>${M}</button>`)}</div>
        <//>
        ${!d&&e`<${D} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${a.quits.filter(M=>$.includes(M.id)).map(M=>e`<div class="row" key=${M.id}>
            <span class="row-ic tint-ic" style="--c:${M.color}">${M.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${M.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${st} on=${h.includes(M.id)} label=${`Restart ${M.label}`} onChange=${()=>Z(h,k,M.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${ot}>Save</button>
      </div>`;let ft=Math.floor(y/60),Dt=tt(y%60);return e`
    <${T} title="Craving SOS" left=${e`<button class="link" onClick=${t}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${l==="game"?e`<${Un} onExit=${()=>{A(),c("breathe")}} />`:e`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Jn[O]}</div>
      </div>
      <div class="sos-timer">${y>0?e`<b>${ft}:${Dt}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:e`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      ${P&&e`<p class="sos-pulse">🌍 ${P.now>0?e`<b>${P.now===1?"Someone else is":`${P.now} others are`}</b> riding one out right now. `:""}${P.beaten>0?e`<b>${P.beaten}</b> craving${P.beaten===1?"":"s"} beaten on Novum in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
      <${Ta} s=${a} />
      <${gn} s=${a} picked=${u} onPick=${M=>m(u.includes(M)?u.filter(U=>U!==M):[...u,M])} />
      <div class="card sos-card" key=${gt.t}>
        <span class="sos-card-e">${gt.e}</span>
        <div><div class="sos-card-k">${gt.k}</div><div class="sos-card-t">${gt.t}</div></div>
      </div>
      <button class="sos-game" onClick=${()=>{A(),c("game")}}><span>🧩</span><span class="row-main"><b>Play a 2-minute puzzle instead</b><small>Keeping your eyes and mind busy weakens the craving</small></span></button>
      ${a.reasons.length===0&&e`<button class="link sm center-link" onClick=${Yt}>Add your reasons for quitting, so they show up here</button>`}`}
      <${to} />
      <div class="sos-actions">
        <button class="btn btn-primary block big ${y===0?"glow":""}" onClick=${()=>q(!0)}>I beat it 💪</button>
        <button class="btn btn-plain block" onClick=${()=>q(!1)}>I gave in</button>
      </div>
    </div>`}function Yt(){F(t=>e`<${Zn} close=${t} />`,{tall:!0})}function Zn({close:t}){let a=x(),[n,s]=b(""),o=l=>{l=l.trim(),l&&(A(10),I(c=>c.reasons.push({id:rt(),text:l})),s(""))},i=new Set(a.reasons.map(l=>l.text));return e`
    <${T} title="My reasons" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${l=>s(l.target.value)} onKeyDown=${l=>l.key==="Enter"&&o(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>o(n)}>Add</button>
      </div>
      ${a.reasons.length>0&&e`<${D} header="Your reasons">
        ${a.reasons.map(l=>e`<div class="row" key=${l.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${l.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>I(c=>{c.reasons=c.reasons.filter(d=>d.id!==l.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}
      <${D} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${Ys.filter(l=>!i.has(l)).map(l=>e`<button class="row tap" key=${l} onClick=${()=>o(l)}>
          <span class="row-main"><span class="row-title">${l}</span></span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>
    </div>`}function to(){let t=Ce(),[a,n]=b(0),[s,o]=b(0),[i,l]=b([]),[c,d]=b(!1),r=ht(0);if(K(()=>{if(!a)return;let v=async()=>{try{let h=(await be()).items.filter(k=>k.kind==="cheer"&&k.at>=a-2e3).reverse();h.length>r.current&&A([12,40,12]),r.current=h.length,l(h)}catch{}};v();let u=setInterval(v,6e3);return()=>clearInterval(u)},[a]),!t.loaded||!t.buddies.length)return null;let $=async()=>{if(!c){d(!0),A(12);try{let v=await ga();o(v.sent),n(v.at||Date.now())}catch(v){E(v.message)}d(!1)}};return a?e`<div class="card sos-cheers">
    <div class="sos-cheers-h">💙 Sent to ${s} bud${s===1?"dy":"dies"}. ${i.length?"They’re with you:":"Their cheers will pop up here."}</div>
    ${i.map(v=>{let u=Nt.find(m=>m.kind===v.data.kind)||Nt[0];return e`<div class="sos-cheer" key=${v.id}><${vt} a=${v.who.avatar} name=${v.who.firstName} size=${30} /><span><b>${v.who.firstName}</b> ${u.e} ${u.l.toLowerCase()}</span></div>`})}
  </div>`:e`<button class="sos-ask" disabled=${c} onClick=${$}>
    <span>🤝</span><span class="row-main"><b>${c?"Asking…":"Ask my buddies for support"}</b><small>They’ll get a notification and can cheer you on</small></span>
  </button>`}function Ui({s:t}){let[a,n]=b("active"),o=t.goals.map(i=>({g:i,p:kt(i,t)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Ie}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${ka} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Ie}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>xs()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${_} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${n} /></div>
      ${o.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Mt.map(i=>{let l=o.filter(({g:c})=>c.category===i.id);return l.length?e`<${D} key=${i.id} header=${i.label}>
          ${l.map(({g:c,p:d})=>e`<${eo} key=${c.id} g=${c} p=${d} />`)}
        <//>`:null})}`}`}function eo({g:t,p:a}){let n=(t.ticks||[]).includes(R());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>wn(t.id)}>
    <${wt} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${Ct} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${ze(t)?`Counts from ${J(me(t).start,{day:"numeric",month:"short"})}`:a.label} · ${as(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Pt(t.id)}}>${g.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${g.chevron()}</span>`}
  </div>`}function wn(t){F(a=>e`<${so} id=${t} close=${a} />`,{tall:!0})}function so({id:t,close:a}){let n=x(),s=n.goals.find(u=>u.id===t),[o,i]=b("");if(!s)return e`<${T} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=kt(s,n),c=Bs(s.category),d=R(),r=()=>at({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),I(u=>{u.goals=u.goals.filter(m=>m.id!==t)}),E("Goal deleted")}}),$=()=>{let u=parseFloat(o);Number.isNaN(u)||(A(12),I(m=>{let h=m.goals.find(k=>k.id===t);h.entries=[...h.entries||[],{id:rt(),date:d,value:u}]}),i(""))},v=null;if(s.type==="habit"){let u=(s.ticks||[]).includes(d),m=It(s),h=sa(s),k=h.filter(y=>y.done).length,p=We(new Date),f=Array.from({length:12},(y,w)=>lt(p,-7*(11-w))),S=new Set(s.ticks||[]);v=e`
      <button class="btn block big ${u?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Pt(t)}>
        ${u?e`${g.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${m.value}</b><span>${m.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${ea(s)}</b><span>best streak</span></div>`:e`<div><b>${k}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${h.map((y,w)=>e`<button class="wd ${y.done?"on":""} ${y.key===d?"today":""}" style="--c:${s.color}"
          disabled=${y.key>d} onClick=${()=>Pt(t,y.key)}><span>${"MTWTFSS"[w]}</span><i>${y.done?g.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${f.map(y=>e`<div class="heat-col">${Array.from({length:7},(w,O)=>{let W=R(lt(y,O));return e`<i class="${S.has(W)?"on":""} ${W>d?"future":""}" title=${J(W)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")v=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${J(me(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")v=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${Ns}>Log weight</button>`;else if(s.type==="numeric"){let u=[...s.entries||[]].reverse();v=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${o} onInput=${m=>i(m.target.value)} onKeyDown=${m=>m.key==="Enter"&&$()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${$}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${u.length>0&&e`<${D} header="History">
        ${u.slice(0,30).map(m=>e`<div class="row" key=${m.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${m.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${J(m.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>I(h=>{let k=h.goals.find(p=>p.id===t);k.entries=k.entries.filter(p=>p.id!==m.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let u=n.quits.find(m=>m.id===s.quitId)||n.quits[0];v=e`<div class="card pad info">${u.emoji} Linked to your ${u.label.toLowerCase()} counter. Every day you stay ${u.label.toLowerCase()}-free ${s.period==="2027"?`from ${J(aa(s,u))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else v=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{A(15),I(u=>{let m=u.goals.find(h=>h.id===t);m.done=!m.done,m.doneDate=m.done?d:null}),s.done||E("Milestone complete 🎉")}}>
      ${s.done?e`${g.check()} Completed`:"Mark as complete"}</button>`;return e`
    <${T} left=${e`<button class="link" onClick=${()=>xs(s)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${wt} pct=${l.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${Ct} g=${s} /></span><b>${Math.round(l.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${l.label} <span class="muted">${l.sub}</span></div>
        ${ze(s)&&e`<div class="dh-note">Counts from ${J(me(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${ye(s)}</span><span class="chip">${as(s)}</span></div>
      </div>
      ${v}
      <button class="btn btn-plain danger block mt16" onClick=${r}>Delete goal</button>
    </div>`}function xs(t){F(a=>e`<${ao} goal=${t} close=${a} />`,{tall:!0})}function ao({goal:t={},close:a}){let n=!!t.id,[s,o]=b(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:x().quits[0]?.id||"",...t})),i=u=>o(m=>({...m,...u})),l=x(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",d=u=>i(u==="money"?{auto:"",unit:"£",mode:"sum"}:u==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(Ft(l.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:u,unit:s.auto||s.unit==="£"?"":s.unit}),r=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),$=s.name.trim()&&r&&(s.period==="2027"||s.end),v=()=>{if(!$)return;A(15);let u={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};I(m=>{if(n){let h=m.goals.findIndex(k=>k.id===t.id);h>=0&&(m.goals[h]={...m.goals[h],...u})}else m.goals.push({ticks:[],entries:[],...u,id:rt(),start:R(),createdAt:new Date().toISOString()})}),a(),E(n?"Goal updated":"Goal added")};return e`
    <${T} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!$} onClick=${v}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${Ct} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${u=>i({name:u.target.value})} maxlength="60" />
      </div>

      <${D} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${Ua.map(u=>e`<button key=${u.k} class="gi-btn ${Ot(s)?.k===u.k?"on":""}" aria-label=${u.l} aria-pressed=${Ot(s)?.k===u.k} onClick=${()=>{A(),i({icon:u.k,emoji:u.e})}}>${u.s()}</button>`)}</div>
      <//>
      <${D} header="Colour">
        <div class="swatches">${Os.map(u=>e`<button class="sw ${s.color===u?"on":""}" style="--c:${u}" aria-label=${u} onClick=${()=>{A(),i({color:u})}}></button>`)}</div>
      <//>
      <${D} header="Category">
        <div class="chip-row">${Mt.map(u=>e`<button class="chip big ${s.category===u.id?"on":""}" style="--c:${u.color}" onClick=${()=>{A(),i({category:u.id})}}>${u.label}</button>`)}</div>
      <//>

      <${D} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${_} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...x().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${u=>i({type:u})} /></div>
        ${s.type==="habit"&&e`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{A(),i({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{A(),i({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&e`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&e`<input type="time" class="time-in" value=${s.remindAt} onChange=${u=>u.target.value&&i({remindAt:u.target.value})} />`}
          <${st} on=${!!s.remindAt} label="Reminder" onChange=${u=>i({remindAt:u?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&e`
          <div class="pad"><${_} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${d} /></div>
          ${!s.auto&&c!=="money"&&e`<${G} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${u=>i({unit:u.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${G} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${u=>i({startValue:u.target.value})} /><//>`}
          <${G} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${u=>i({target:u.target.value})} /><//>
`}
        ${s.type==="quit"&&e`<div class="pad"><${_} options=${l.quits.map(u=>({value:u.id,label:`${u.emoji} ${u.label}`}))} value=${s.quitId} onChange=${u=>i({quitId:u})} /></div>`}
      <//>

      <${D} header="Deadline">
        <div class="pad"><${_} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${u=>i({period:u})} /></div>
        ${s.period==="date"&&e`<${G} label="Finish by"><input type="date" value=${s.end} min=${R()} onInput=${u=>i({end:u.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!$} onClick=${v}>${n?g.check():g.plus()} ${n?"Save changes":"Add goal"}</button>
    </div>`}function Ie(){F(t=>e`<${no} close=${t} />`,{tall:!0})}function no({close:t}){let a=x(),n=Math.ceil((qt-Date.now())/H),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),o=c=>{A(15),I(d=>d.goals.push({ticks:[],entries:[],...c.make(d),preset:c.key,id:rt(),start:R(),createdAt:new Date().toISOString()})),E("Added to your goals")},i=c=>{let d=x().goals.find($=>$.preset===c.key);if(!d)return;let r=()=>{A(10),I($=>{$.goals=$.goals.filter(v=>v.preset!==c.key)}),E("Removed from your goals")};(d.ticks||[]).length||(d.entries||[]).length||d.done?at({title:"Remove goal",text:`Remove “${d.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:r}):r()},l=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${T} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Mt.map(c=>{let d=[...Rs(a),...Ws].filter(r=>r.make(a).category===c.id);return d.length?e`<${D} key=${c.id} header=${c.label}>
          ${d.map(r=>{let $=r.make(a),v=s.has(r.key),u=a.goals.find(m=>m.preset===r.key);return e`<div class="row tap" key=${r.key} role="button" onClick=${()=>u?wn(u.id):xs({...$,preset:r.key})}>
              <span class="row-ic tinted" style=${`--c:${$.color}`}><${Ct} g=${$} /></span>
              <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${l($)}</span></span>
              <button class="add-pill ${v?"on":""}" aria-pressed=${v} aria-label=${v?`Remove ${$.name}`:`Add ${$.name}`}
                onClick=${m=>{m.stopPropagation(),v?i(r):o(r)}}>${v?g.check():g.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}function ie(){F(t=>e`<${oo} close=${t} />`,{tall:!0})}function oo({close:t}){let a=x(),n=new Set(a.quits.map(f=>f.kind)),s=Tt.filter(f=>!n.has(f.kind)),[o,i]=b(null),[l,c]=b(""),[d,r]=b(Qt(new Date)),[$,v]=b(""),[u,m]=b("month"),h=o?Ls(o):null,k=o&&d&&(o!=="other"||l.trim()),p=()=>{A(15),I(f=>f.quits.push({id:o,kind:o,label:o==="other"?l.trim():h.label,emoji:h.emoji,color:h.color,start:d,monthly:Ye(parseFloat($)||0,u),costPer:u,best:0,resets:[]})),t(),E(`${o==="other"?l.trim():h.label} added`)};return e`
    <${T} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!k} onClick=${p}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(f=>e`<button class="pick ${o===f.kind?"on":""}" style="--c:${f.color}" onClick=${()=>{A(),i(f.kind)}}>
          <span class="pick-e">${f.emoji}</span><span class="pick-l">${f.label}</span><span class="pick-tick">${g.check()}</span></button>`)}
      </div>
      ${o&&e`
        <${D} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${o==="other"&&e`<${G} label="What is it?"><input placeholder="e.g. Social media" maxlength="24" value=${l} onInput=${f=>c(f.target.value)} /><//>`}
          <${G} label="Quit at"><input type="datetime-local" value=${d} onInput=${f=>r(f.target.value)} /><//>
          <${ns} value=${$} per=${u} onValue=${v} onPer=${m} />
        <//>
        <button class="btn btn-primary block big" disabled=${!k} onClick=${p}>Add</button>`}
    </div>`}function le(t){F(a=>e`<${lo} id=${t} close=${a} />`,{tall:!0})}function io(t){F(a=>e`<${ro} id=${t} close=${a} />`,{tall:!0})}function lo({id:t,close:a}){let[n,s]=b(x());K(()=>xt(s),[]);let o=z(3e4),i=n.quits.find(h=>h.id===t);if(!i)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=B(i,o),c=l/H,d=X(i).getTime()>o,r=Lt(c),$=Math.max(i.best||0,l),v=V(i,l),u=Math.floor(l%H/36e5),m=(h,k,p)=>e`<button class="qv-act" onClick=${p}><span style=${`--c:${i.color}`}>${h}</span><small>${k}</small></button>`;return e`
    <${T} title=${`${i.emoji} ${i.label}`} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${wt} pct=${d?0:r.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${d?e`<b>${ut(-c)}</b><span>until you start</span>`:e`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${u} hr${u===1?"":"s"}</small>`}
          </div>
        <//>
        ${!d&&r.next&&e`<p class="qv-next">${ut(r.next.days-c)} to <b>${r.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor($/H)}</b><span>best run</span></div>
        <div><b>${Y(v,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${Y(Zs(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!d&&m(g.share(),"Share",()=>Se(we([i],c,v)))}
        ${ct(i)&&m(g.pulse(),"Timeline",()=>re(t))}
        ${!d&&m(g.undo(),"I slipped",()=>{a(),setTimeout(()=>Fs(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>io(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${J(X(i),{day:"numeric",month:"short"})} · ${Js(i)} · ${yt(i)} min a day</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </div>`}function ro({id:t,close:a}){let s=x().quits.find(p=>p.id===t),[o,i]=b(s?.start||""),[l,c]=b(Vs(s)),[d,r]=b(s?.costPer||"month"),[$,v]=b(String(s?yt(s):20));if(!s)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let u=Qt(lt(new Date,60)),m=o&&!Number.isNaN(_t(o).getTime())&&o<=u&&!(parseFloat(l)<0),h=()=>{m&&(A(12),I(p=>{let f=p.quits.find(y=>y.id===t);f.start=o,f.monthly=Ye(parseFloat(l)||0,d),f.costPer=d;let S=parseFloat($);Number.isFinite(S)&&S>=0&&(f.minutes=Math.min(1440,S))}),a())},k=()=>at({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Ut(),I(p=>{p.quits=p.quits.filter(f=>f.id!==t)}),E(`${s.label} removed`)}});return e`
    <${T} title="Edit details" left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!m} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${G} label="Quit at"><input type="datetime-local" value=${o} max=${u} onInput=${p=>i(p.target.value)} /><//>
      <//>
      <${D} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${ns} value=${l} per=${d} onValue=${c} onPer=${r} />
      <//>
      <${D} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Re[s.kind]?` Usually ${Re[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${G} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${$} onInput=${p=>v(p.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${k}>Remove ${s.label} from Novum</button>
    </div>`}function re(t){F(a=>e`<${co} initial=${t} close=${a} />`,{tall:!0})}function co({initial:t,close:a}){let s=x().quits.filter($=>ct($)),[o,i]=b(t),l=s.find($=>$.id===o)||s[0];if(!l)return e`<${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let c=B(l)/36e5,d=ct(l)||[],r=$=>$===0?"Before you start":$<1?`${Math.round($*60)} minutes`:$<48?`${$} hours`:$<336?`${Math.round($/24)} days`:$<1440?`${Math.round($/168)} weeks`:$<8760?`${Math.round($/730)} months`:"1 year";return e`
    <${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${_} small=${s.length>3} options=${s.map($=>({value:$.id,label:`${$.emoji} ${$.label}`}))} value=${l.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${d.map($=>{let v=c>=$.h;return e`<li class=${v?"done":""}>
            <span class="tl-dot">${v?g.check():""}</span>
            <div class="tl-when">${r($.h)} · ${$.area}${v?"":e` <em>in ${ut(($.h-c)/24)}</em>`}</div>
            <div class="tl-title">${$.title}</div>
            <div class="tl-text">${$.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ps}</p>
    </div>`}function Fs(t){F(a=>e`<${uo} id=${t} close=${a} />`,{tall:!0})}function uo({id:t,close:a}){let n=x(),s=n.quits.filter(P=>X(P)<=new Date),[o,i]=b(t&&s.some(P=>P.id===t)?t:s[0]?.id),[l,c]=b("now"),[d,r]=b(Qt(new Date)),[$,v]=b([]),[u,m]=b(""),[h,k]=b(null),p=n.quits.find(P=>P.id===o);if(!p)return e`<${T} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(h)return e`
    <${T} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${p.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(h.best/H)}</b><span>best run (days)</span></div>
        <div><b>${Y(h.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(oe,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let f=l==="now"?new Date:_t(d),S=l==="now"||!Number.isNaN(f.getTime())&&f<=new Date&&f>=X(p),y=Math.max(0,(S?f:new Date)-X(p)),w=Math.max(p.best||0,y),O=Xs(p)-B(p),W=V(p,O+y),Gt=P=>{A(6),v($.includes(P)?$.filter(C=>C!==P):[...$,P])},gt=()=>{S&&($e(p.id,{at:f,triggers:$,note:u.trim()}),A(15),k({best:w,life:W}))};return e`
    <${T} title="Slipped up" left=${e`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&e`<${D} header="Which one">
        <div class="pad"><${_} options=${s.map(P=>({value:P.id,label:`${P.emoji} ${P.label}`}))} value=${o} onChange=${i} /></div>
      <//>`}
      <${D} header="When" footer=${S?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${_} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${c} /></div>
        ${l==="earlier"&&e`<${G} label="At"><input type="datetime-local" value=${d} max=${Qt(new Date)} onInput=${P=>r(P.target.value)} /><//>`}
      <//>
      <${D} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${dt.map(P=>e`<button class="chip big ${$.includes(P)?"on":""}" aria-pressed=${$.includes(P)} onClick=${()=>Gt(P)}>${P}</button>`)}</div>
      <//>
      <${D} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${u} onInput=${P=>m(P.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(w/H)} day${Math.floor(w/H)===1?"":"s"}</b> stays on record.</span></div>
        ${p.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${Y(W,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!S} onClick=${gt}>Restart my counter</button>
    </div>`}var At=864e5;function Sn({s:t}){let[a,n]=b(0),s=Gs(t.quits);if(!s.length)return null;let o=new Date,i=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/At),l=s[(i*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{A(),n(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="tip-e" aria-hidden="true">${l.e}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var po=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function $o(t,a,n=Date.now()){let s=n+a*At,o=t.quits.reduce(($,v)=>$+V(v,B(v,n)),0),i=t.quits.reduce(($,v)=>$+V(v,B(v,s)),0),l=[],c=[];for(let $ of t.quits){let v=B($,n),u=B($,s);for(let h of ct($)||[])h.h*36e5>v&&h.h*36e5<=u&&l.push({q:$,x:h});let m=de.filter(h=>h.days*At>v&&h.days*At<=u).pop();m&&c.push({q:$,m,days:Math.floor(u/At)})}let d=[...t.wishlist].sort(($,v)=>$.price-v.price).filter($=>$.price>o&&$.price<=i),r=Math.max(0,...t.quits.map($=>Math.floor(B($,s)/At)));return{at:s,savedNow:o,savedThen:i,gain:i-o,unlocks:l,milestones:c,wishes:d,days:r}}function Cn({s:t}){let a=z(6e4),[n,s]=b(182);if(!t.quits.length)return null;let o=$o(t,n,a),i=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=o.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${_} small options=${po} value=${n} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${o.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k">💷 Saved</span><b>${Y(o.savedThen,0)}</b><small>+${Y(o.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k">🗓️ Free for</span><b>${o.days} days</b><small>${o.milestones.length?`${o.milestones[o.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:c,x:d})=>e`<div class="fy-row" key=${c.id+d.h}>
          <span class="fy-ic tint-ic" style="--c:${c.color}">${c.emoji}</span>
          <span class="fy-main"><b>${d.title}</b><span>${d.text}</span></span>
        </div>`)}
        ${o.unlocks.length>l.length&&e`<div class="fy-more">and ${o.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${o.wishes.length>0&&e`<div class="fy-wish">🎁 Enough for ${o.wishes[o.wishes.length-1].emoji} <b>${o.wishes[o.wishes.length-1].name}</b>${o.wishes.length>1?` and ${o.wishes.length-1} more on your list`:""}</div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function An(t,a=Date.now()){let n=t.quits.reduce((o,i)=>o+B(i,a)/At*yt(i),0),s=t.quits.filter(o=>X(o).getTime()<=a).reduce((o,i)=>o+yt(i),0);return{hours:n/60,perDay:s}}var Dn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function En(){A(),F(t=>e`<${ho} close=${t} />`)}function ho({close:t}){let a=x(),[n,s]=b(Object.fromEntries(a.quits.map(i=>[i.id,String(yt(i))]))),o=()=>{A(12),I(i=>{i.quits.forEach(l=>{let c=parseFloat(n[l.id]);Number.isFinite(c)&&c>=0&&(l.minutes=Math.min(1440,c))})}),t()};return e`
    <${T} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>e`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[i.id]} onInput=${l=>s({...n,[i.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var mo=mt(()=>import("./c-6YIJHAOL.js"),"startWorkout"),vo=mt(()=>import("./c-6YIJHAOL.js"),"openLogger");function Is(t){let a=Date.now(),n=Math.min(...t.map(s=>B(s,a)/H));Se(we(t,n,t.reduce((s,o)=>s+V(o,B(o,a)),0)))}function bo(t){let a=Date.now(),n=o=>Math.floor(B(o,a)/H),s=Math.floor(Math.min(...t.map(o=>B(o,a)))/H);F(o=>e`<${T} title="Share a streak" right=${e`<button class="link b" onClick=${o}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(i=>e`<button class="row tap" key=${i.id} onClick=${()=>{o(),setTimeout(()=>Is([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}>${i.emoji}</span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${n(i)} day${n(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${g.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{o(),setTimeout(()=>Is(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${g.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${g.chevron()}</span></button>
      </div>
    </div>`)}function Tn({s:t,go:a}){let n=t.fitness||{},s=n.active,o=v=>Math.max(0,...(n.workouts||[]).filter(u=>u.rid===v.id).map(u=>u.start)),i=[...n.routines||[]].sort((v,u)=>o(v)-o(u))[0],l=(n.workouts||[]).some(v=>R(new Date(v.start))===R()),[c,d,r,$]=s?[s.name,"Workout in progress","Resume",vo]:l?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>mo(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${$}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!s?g.check():g.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${r}</span>
  </button>`}function Tl({s:t,go:a}){let n=z(6e4),s=R(),o=t.checkins[s],i=t.quits.reduce((w,O)=>w+(O.monthly||0),0),l=new Date(n).getHours(),c=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",d=t.goals.filter(w=>w.type==="habit"),r=t.quits.length>0,$=r&&t.quits.every(w=>w.start===t.quits[0].start),[v,u]=b(null),m=t.quits.find(w=>w.id===v)||t.quits[0],h=m?B(m,n)/H:0,k=Math.ceil((qt-n)/H),p=t.quits.filter(w=>ct(w)),f=t.quits.filter(w=>B(w,n)>0),S=()=>{A(),f.length===1?Is(f):bo(f)},y=()=>Promise.all([Promise.resolve(nt()).catch(()=>{}),Bt(),pt()]);return e`<${St} title="Novum" eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${ce} titleRight=${e`<${pn} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${vt} a=${t.social?.avatar} name=${fe()} size=${36} /></button><span>${c}${fe()?`, ${fe()}`:""}.</span></p>
    <${ja} />

    ${!r&&e`<section class="group first"><h2 class="group-h">Training</h2><${Tn} s=${t} go=${a} /></section>`}

    <section class="group ${r?"first":""}">
      ${f.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${S}>${g.share()} Share</button></div>`:e`<h2 class="group-h">${r?"Your streaks":"Get started"}</h2>`}
      ${r?e`<div class="stack">
        ${t.quits.map(w=>e`<${ko} key=${w.id} q=${w} />`)}
        ${t.quits.length<Tt.length&&e`<${yo} />`}
      </div>`:e`<button class="card add-first tap" onClick=${ie}>
        <span class="row-ic" style="background:#3B9BFF">${g.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>`}
    </section>

    ${r&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${oe}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Fs()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ne}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${Yt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(n/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${Yt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    <${Ea} s=${t} />

    ${r&&e`<${bn} s=${t} />`}

    ${r&&e`<${Sn} s=${t} />`}

    <${_a} />

    ${r&&e`<${go} s=${t} monthly=${i} now=${n} />`}

    ${r&&e`<${Cn} s=${t} />`}

    ${r&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!$&&e`<${_} small options=${t.quits.map(w=>({value:w.id,label:w.label}))} value=${m.id} onChange=${u} />`}
      </div>
      <div class="badges">
        ${de.map(w=>{let O=h>=w.days;return e`<div class="badge ${O?"got":""}">
            <div class="badge-medal">${O?g.check():w.short}</div>
            <div class="badge-l">${w.label}</div>
            <div class="badge-s">${O?"Earned":`in ${ut(w.days-h)}`}</div>
          </div>`})}
      </div>
      ${$&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${o&&o.mood?e`
          <span class="cc-emoji">${Kt[o.mood-1].e}</span>
          <span class="cc-main"><b>Checked in · feeling ${Kt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(w=>`${w.label} craving ${o[w.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="cc-emoji pulse">✍️</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${g.chevron()}</span>
      </button>
      ${r&&e`<div class="mt8"><${Tn} s=${t} go=${a} /></div>`}
      ${d.length>0&&e`<div class="card list mt8">
        ${d.map(w=>e`<${wo} key=${w.id} g=${w} />`)}
      </div>`}
    </section>

    ${p.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${p.map(w=>{let O=B(w,n)/36e5,W=Ca(w,O);return e`<button class="row tap body-row" onClick=${()=>re(w.id)}>
            <span class="row-ic tint-ic" style="--c:${w.color}" title=${W.current?W.current.area:"Getting started"}>${W.current?Sa(W.current.area):"🌱"}</span>
            <span class="row-main">
              <span class="row-title">${W.current?W.current.title:"Just getting started"}</span>
              <span class="row-sub">${W.current?W.current.text:"Your first changes start within hours."}</span>
              ${W.next&&e`<span class="row-next">Next: ${W.next.title.toLowerCase()} in ${ut(W.next.h/24-O/24)}</span>`}
            </span>
            <span class="row-chev">${g.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${k>0?e`
      <button class="card ny-card tap" onClick=${Ie}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${k} day${k===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${()=>a("progress")}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function go({s:t,monthly:a,now:n}){let s=An(t,n);if(!(a>0)&&!s.perDay)return null;let o=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=t.quits.filter(c=>c.monthly>0),l=i.length>0&&i.every(c=>c.costPer==="week");return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&e`<button class="wb-col tap" onClick=${qe}>
          <span class="kicker">${g.pound()} Money</span>
          <${fo} quits=${t.quits} />
          <span class="mc-sub">${l?`${Y(a/Us,0)} a week`:`${Y(a,0)} a month`} · ${Y(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&e`<button class="wb-col tap" onClick=${En}>
          <span class="kicker">${g.clock()} Time</span>
          <div class="mc-big">${o}<small> hrs</small></div>
          <span class="mc-sub">About ${Dn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&e`<button class="wb-wish tap" onClick=${qe}><${So} s=${t} /></button>`}
    </div>
  </section>`}function fo({quits:t}){let a=z(1e3);return e`<div class="mc-big">${Y(t.reduce((n,s)=>n+V(s,B(s,a)),0))}</div>`}function yo(){return e`<button class="card quit-card qc-add tap" onClick=${ie} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${g.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${g.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function ko({q:t}){let a=z(1e3),n=X(t).getTime();if(n>a){let{d:$,h:v,m:u}=Ge(n-a);return e`<button class="card quit-card tap" onClick=${()=>le(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${$}</b><small>${$===1?"day":"days"}</small></span><span><b>${tt(v)}</b><small>hrs</small></span><span><b>${tt(u)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${X(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=B(t,a),{d:o,h:i,m:l,s:c}=Ge(s),d=s/H,r=Lt(d);return e`<button class="card quit-card tap" onClick=${()=>le(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}-free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${Y(V(t,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${o}</b><small>${o===1?"day":"days"}</small></span>
        <span><b>${tt(i)}</b><small>hrs</small></span>
        <span><b>${tt(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${tt(c)}</b><small>sec</small></span>
      </div>
      <${wt} pct=${r.pct} size=${70} stroke=${8} color=${t.color}>
        ${r.next?e`<span class="ring-txt" aria-label=${`Next milestone ${es[r.next.days]}, ${ss(r.next.days-d)} to go`}><small>next</small><b>${es[r.next.days]}</b><small>in ${ss(r.next.days-d)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${r.next?`Next milestone: ${r.next.label}, in ${ut(r.next.days-d)}`:"Every milestone earned. Legend."}</div>
  </button>`}function wo({g:t}){let a=(t.ticks||[]).includes(R()),n=It(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${Ct} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:ye(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),Pt(t.id)}}>${g.check()}</button>
  </div>`}var Le=(t,a=Date.now())=>t.quits.reduce((n,s)=>n+V(s,B(s,a)),0);function So({s:t}){let a=z(6e4),n=Le(t,a),s=[...t.wishlist].sort((l,c)=>l.price-c.price);if(!s.length)return e`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let o=s.filter(l=>l.price<=n),i=s.find(l=>l.price>n);return e`<div class="wish-line">
    ${o.length>0&&e`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${i&&e`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(n/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/i.price*100)}%"></i></div>`}
  </div>`}function qe(){F(t=>e`<${Co} close=${t} />`,{tall:!0})}function Co({close:t}){let a=x(),n=z(1e3),s=Le(a,n),[o,i]=b("🎁"),[l,c]=b(""),[d,r]=b(""),$=[...a.wishlist].sort((h,k)=>h.price-k.price),v=new Set(a.wishlist.map(h=>h.name.toLowerCase())),u=h=>{A(10),I(k=>{k.wishlist.push({id:rt(),emoji:h.emoji||"🎁",name:h.name.trim().slice(0,40),price:+h.price})})},m=l.trim()&&parseFloat(d)>0;return e`
    <${T} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${$.length>0&&e`<${D} header="Saving for">
        ${$.map(h=>{let k=Math.min(1,s/h.price);return e`<div class="row wish-row" key=${h.id}>
            <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
            <span class="row-main"><span class="row-title">${h.name}</span>
              <span class="row-sub">${k>=1?"✓ You could buy this now":`${Y(h.price-s,0)} to go · ${Math.floor(k*100)}%`}</span>
              <span class="wl-bar"><i style="width:${k*100}%;${k>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y(h.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${h.name}`} onClick=${()=>I(p=>{p.wishlist=p.wishlist.filter(f=>f.id!==h.id)})}>${g.trash()}</button>
          </div>`})}
      <//>`}
      <${D} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${o} onInput=${h=>i(h.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${h=>c(h.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${d} onInput=${h=>r(h.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!m} onClick=${()=>{u({emoji:o,name:l,price:parseFloat(d)}),c(""),r(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Oe.some(h=>!v.has(h.name.toLowerCase()))&&e`<${D} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Oe.filter(h=>!v.has(h.name.toLowerCase())).map(h=>e`<button class="row tap" key=${h.name} onClick=${()=>u(h)}>
          <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
          <span class="row-main"><span class="row-title">${h.name}</span></span>
          <span class="row-detail">${Y(h.price,0)}</span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var Ao=mt(()=>import("./c-HSOXZZY5.js"),"openAdmin"),Do=mt(()=>import("./c-P3I2O7MO.js"),"openPrivacy"),Eo=mt(()=>import("./c-QISCKVJA.js"),"openCredits"),N={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function To(){let[t,a]=b(Za());K(()=>tn(a),[]),z(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let l=Math.round((Date.now()-i)/6e4);return l<1?"just now":l<60?`${l} min ago`:`${Math.round(l/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:g.refresh,synced:g.cloud,offline:g.wifiOff,error:g.alert,idle:g.cloud}[t.state]();return e`<${L} icon=${o} tint=${t.state==="error"?N.danger:N.settings} title="Account sync" sub=${s} onClick=${()=>{A(),nt()}} />`}function Mn(){let[t,a]=b(x());return K(()=>xt(n=>a(n)),[]),t}var Mo=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function No({s:t}){let a=z(6e4),n=t.quits.filter(l=>X(l).getTime()<=a),s=n.length?Math.max(...n.map(l=>Math.floor(B(l,a)/864e5))):0,o=Le(t,a),i=ta(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(o,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function Jl({s:t}){let[a,n]=b(0),s=async()=>{await Promise.all([Promise.resolve(nt()).catch(()=>{}),ra().catch(()=>{}),Bt(),pt()]),n(p=>p+1)},o=t.profile,i=et()?.user||{},l=Ft(o),c=he(l,o.heightCm),d=Ke(c),r=t.quits.filter(p=>ct(p)),$=Ce(),v=z(6e4),u=Vt(),m=se(),h=[...new Set(m.items.filter(p=>p.kind==="cheer"&&p.data?.kind==="water"&&v-p.at<7*864e5).map(p=>p.who.firstName))],k=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Wo}>${g.gear()}</button>`;return e`<${St} title="Profile" titleRight=${k} onRefresh=${s}>
    <${Ka} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${No} s=${t} />`}
    <section class="group"><${Ha} s=${t} waterers=${h} /></section>
    <section class="group"><${Ga} earned=${Ya(t,v)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>za("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${N.social}`}>${g.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search by name or @username, or browse public profiles</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </section>

    <${D} header="Your quits">
      ${t.quits.map(p=>{let f=X(p).getTime(),S=Math.floor((v-f)/864e5);return e`<${L} key=${p.id} icon=${p.emoji} tint=${p.color} title=${p.label}
          detail=${f>v?"Quit day soon":Mo(S,"day")} chevron onClick=${()=>le(p.id)} />`})}
      ${t.quits.length<Tt.length&&e`<${L} icon=${g.plus()} tint=${N.tools} title="Add something to quit" chevron onClick=${ie} />`}
    <//>

    <${D} header="Staying quit">
      <${L} icon=${g.heart()} tint=${N.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Yt} />
      <${L} icon=${g.mail()} tint=${N.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${Ma} />
      <${L} icon=${g.calendar()} tint=${N.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(p=>!p.outcome&&p.date>=R()).length||"Add"} chevron onClick=${ne} />
      ${t.quits.some(p=>p.monthly>0)&&e`<${L} icon=${g.gift()} tint=${N.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${qe} />`}
    <//>

    <${D} header="Health">
      ${r.length>0&&e`<${L} icon=${g.pulse()} tint=${N.health} title="Recovery timeline" chevron onClick=${()=>re(r[0].id)} />`}
      <${L} icon=${g.person()} tint=${N.health} title="Body" chevron onClick=${xo}
        detail=${e`<span class="body-detail">${l?`${l.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${d.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${D} header="Friends">
      <${L} icon=${g.users()} tint=${N.social} title="Buddies" detail=${$.loaded?$.incoming.length?`${$.incoming.length} new`:$.buddies.length||"Add":""} chevron onClick=${Qa} />    <//>


    <${D} header="Settings">
      <${L} icon=${g.bell()} tint=${N.settings} title="Notifications" detail=${os()?u.enabled?"On":"Off":"Not set up"} chevron onClick=${Io} />
      <${L} icon=${g.shield()} tint=${N.settings} title="Your data & privacy" chevron onClick=${Lo} />
      <${L} icon=${g.compass()} tint=${N.settings} title="Show the tour again" chevron onClick=${mn} />
      ${i.isAdmin&&e`<${L} icon=${g.sliders()} tint=${N.settings} title="Admin" chevron onClick=${Ao} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${ce}</span>
      <span class="tiny">Version 2.0</span>
    </div>
  <//>`}function xo(){F(t=>e`<${Fo} close=${t} />`,{tall:!0})}function Fo({close:t}){let n=Mn().profile,s=Ft(n),o=he(s,n.heightCm),i=Ke(o),l=He(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return e`
    <${T} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D}>
        <${L} icon=${g.ruler()} tint=${N.health} title="Age and height" detail=${`${l??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${Oo} />
        <${L} icon=${g.scale()} tint=${N.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${Ns} />
      <//>
      <${D} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Io(){F(t=>e`<${qo} close=${t} />`,{tall:!0})}function qo({close:t}){let a=Mn();return e`
    <${T} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Zo} s=${a} header=${null} /></div>`}function Lo(){F(t=>e`<${Po} close=${t} />`,{tall:!0})}function Po({close:t}){let a=ht(),n=async s=>{let o=s.target.files[0];if(s.target.value="",!o)return;let i=await o.text(),l="";try{let c=JSON.parse(i);l=c.exportedAt?` from ${J(new Date(c.exportedAt))}`:""}catch{E("That file isn’t valid JSON");return}at({title:"Restore backup",text:`Replace everything in your account with the backup${l}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Qs(i),E("Backup restored")}catch(c){E(c.message)}}})};return e`
    <${T} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${To} />
        <${L} icon=${g.doc()} tint=${N.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Do} />
        <${L} icon=${g.star()} tint=${N.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${Eo} />
      <//>
      <${D} header="Backups">
        <${L} icon=${g.share()} tint=${N.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${Bo} />
        <${L} icon=${g.download()} tint=${N.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${n} hidden />
      <//>
      <${D} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${L} icon=${g.undo()} tint=${N.danger} title="Start over" danger onClick=${()=>at({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Ut(),pe(zs()),E("Fresh start")}})} />
      <//>
    </div>`}async function Bo(){let t=et()?.user||{},a=_s({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`novum-backup-${R()}.json`,s=new File([a],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(s),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),E("Backup saved")}function Oo(){F(t=>e`<${Ro} close=${t} />`)}function Ro({close:t}){let a=x().profile,[n,s]=b(a.dob||""),[o,i]=b(a.heightCm?String(a.heightCm):""),l=/^\d{4}-\d{2}-\d{2}$/.test(n)&&zt(n)<new Date,c=l&&+o>=100&&+o<=250,d=async()=>{if(n!==a.dob)try{await ve({dob:n})}catch(r){E(r.message);return}I(r=>{r.profile.dob=n,r.profile.heightCm=Math.round(+o)}),A(12),t()};return e`
    <${T} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${l?`${He({dob:n})} years old`:""}>
        <${G} label="Date of birth"><input type="date" max=${R()} value=${n} onInput=${r=>s(r.target.value)} /><//>
        <${G} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${r=>i(r.target.value)} /><//>
      <//>
    </div>`}function Wo(){F(t=>e`<${jo} close=${t} />`,{tall:!0})}function jo({close:t}){let a=et()?.user||{},[n,s]=b({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[o,i]=b(null),[l,c]=b(!1),d=Object.keys(n).some(u=>n[u].trim()!==(a[u]||"")),r=u=>m=>s({...n,[u]:m.target.value}),$=async()=>{c(!0),i(null);let u=Object.fromEntries(Object.keys(n).filter(m=>n[m].trim()!==(a[m]||"")).map(m=>[m,n[m].trim()]));try{await ve(u),A(15),E("Account updated"),i(null)}catch(m){i({err:m.message})}c(!1)},v=()=>at({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await Yo()}});return e`
    <${T} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!d||l} onClick=${$}>${l?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${D} header="Your details" footer=${o?.err?e`<span class="err">${o.err}</span>`:`Member since ${a.createdAt?J(new Date(a.createdAt)):"–"}`}>
        <${G} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${u=>s({...n,firstName:Ze(u.target.value)})} /><//>
        <${G} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${u=>s({...n,lastName:Ze(u.target.value)})} /><//>
        <${G} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${r("username")} /><//>
        <${L} title="Email" detail=${a.email} chevron onClick=${Go} />
      <//>
      <${D}>
        <${L} icon=${g.key()} tint=${N.settings} title="Change password" chevron onClick=${Ko} />
        <${L} icon=${g.phone()} tint=${N.settings} title="Logged-in devices" chevron onClick=${Jo} />
        <${L} icon=${g.logout()} tint=${N.settings} title="Log out" chevron onClick=${v} />
      <//>
      <${D} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${L} icon=${g.trash()} tint=${N.danger} title="Delete account" danger onClick=${_o} />
      <//>
    </div>`}async function Yo(){let t=et()?.user?.id;try{await sn()}catch{}try{await ke()}catch{}is(),Te(),await la(),je({wipe:!0}),t&&bs(t)}function Go(){F(t=>e`<${Ho} close=${t} />`)}function Ho({close:t}){let[a,n]=b(""),[s,o]=b("email"),[i,l]=b(""),[c,d]=b(0),[r,$]=b(""),[v,u]=b(!1),m=a.trim().toLowerCase(),h=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)&&m!==(et()?.user?.email||"").toLowerCase(),k=async S=>{await ve({email:m,emailToken:S}),A(20),E("Email updated"),t()},p=async()=>{u(!0),$("");try{(await oa(m,et()?.user?.firstName)).skipped?await k():(d(Date.now()),o("code"))}catch(S){$(S.message)}u(!1)},f=async(S=i)=>{if(!(v||S.length!==6)){u(!0),$("");try{let y=await ia(m,S);await k(y.emailToken)}catch(y){$(y.message),l(""),u(!1)}}};return e`
    <${T} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${D} footer=${r?e`<span class="err">${r}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${G} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${S=>{$(""),n(S.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!h||v} onClick=${p}>${v?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${m}</b>.</p>
        <${ls} value=${i} onChange=${S=>{$(""),l(S)}} onComplete=${f} />
        ${r&&e`<p class="wiz-err">${r}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||v} onClick=${()=>f()}>${v?"Confirming…":"Confirm"}</button>
        <${rs} sentAt=${c} onResend=${p} />`}
    </div>`}function Ko(){F(t=>e`<${zo} close=${t} />`)}function zo({close:t}){let[a,n]=b(""),[s,o]=b(""),[i,l]=b(""),[c,d]=b(!1),r=a&&s.length>=8,$=async()=>{d(!0),l("");try{await ca(a,s),A(15),E("Password changed"),t()}catch(v){l(v.message)}d(!1)};return e`
    <${T} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!r||c} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${i?e`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${G} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${v=>n(v.target.value)} /><//>
        <${G} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${v=>o(v.target.value)} /><//>
      <//>
    </div>`}function _o(){F(t=>e`<${Qo} close=${t} />`)}function Qo({close:t}){let[a,n]=b(""),[s,o]=b(!1),[i,l]=b(""),[c,d]=b(!1),[r,$]=b(null),[v,u]=b(""),[m,h]=b(0),k=ht();K(()=>{r&&setTimeout(()=>k.current?.focus({preventScroll:!0}),350)},[r]);let p=async()=>{let y=et()?.user?.id;is(),Te(),Ut(),na(null),je({wipe:!0}),y&&(bs(y),ua(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),E("Account deleted")},f=async(y=v)=>{if(!c){d(!0),l("");try{try{await ke()}catch{}await da(a,y),A(20),await p()}catch(w){d(!1),u(""),l(w.message),w.data?.needsCode&&$(r||{emailHint:"your email"})}}},S=async()=>{if(!(c||!a)){d(!0),l("");try{let y=await Qe(a);if(y.skipped)return d(!1),f("");$({emailHint:y.emailHint}),h(Date.now()),u("")}catch(y){l(y.message)}d(!1)}};return e`
    <${T} title="Delete account" left=${e`<button class="link" onClick=${r?()=>{$(null),l(""),u("")}:t}>${r?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${r?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${r.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ba} email=${r.emailHint} />
          <${ls} inputRef=${k} value=${v} onChange=${y=>{l(""),u(y)}} />
          <${rs} sentAt=${m} onResend=${async()=>{try{await Qe(a),h(Date.now()),u(""),E("New code sent")}catch(y){l(y.message)}}} />
          ${i&&e`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${v.length!==6||c} onClick=${()=>f()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${D} header="Step 1 of 2 · Your password" footer=${i?e`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${G} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${y=>{l(""),n(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&S()} />
            <${Pa} on=${s} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${S}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function Ns(){F(t=>e`<${Uo} close=${t} />`,{tall:!0})}function Uo({close:t}){let a=x(),[n,s]=b(""),[o,i]=b(R()),l=[...a.profile.weights].sort((d,r)=>r.date.localeCompare(d.date)),c=()=>{let d=parseFloat(n);d>20&&d<400&&(A(12),I(r=>{r.profile.weights=r.profile.weights.filter($=>$.date!==o),r.profile.weights.push({date:o,kg:d})}),s(""),E("Weight logged"))};return e`
    <${T} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D}>
        <${G} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${Ft(a.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&c()} /><//>
        <${G} label="Date"><input type="date" value=${o} max=${R()} onInput=${d=>i(d.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log weight</button>
      <${D} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${l.map(d=>e`<div class="row" key=${d.date}>
          <span class="row-main"><span class="row-title">${d.kg.toFixed(1)} kg</span><span class="row-sub">${J(d.date)}</span></span>
          <span class="row-detail">BMI ${he(d.kg,a.profile.heightCm).toFixed(1)}</span>
          ${l.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>I(r=>{r.profile.weights=r.profile.weights.filter($=>$.date!==d.date)})}>${g.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Vo=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let n=Math.floor(a/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let s=Math.floor(n/24);return`${s} day${s===1?"":"s"} ago`};function Jo(){F(t=>e`<${Xo} close=${t} />`,{tall:!0})}function Xo({close:t}){let[a,n]=b(null),[s,o]=b(""),i=async()=>{o("");try{n(await pa())}catch(r){o(r.message)}};K(()=>{i()},[]);let l=async r=>{A();try{await $a(r.id),E(`Logged out of ${r.device}`),i()}catch($){E($.message)}},c=()=>at({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ha(),E("Other devices logged out"),i()}catch(r){E(r.message)}}}),d=a?a.sessions.filter(r=>!r.current).length:0;return e`
    <${T} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${ge} rows=${2} avatar />`}
      ${a&&e`<${D} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(r=>e`<div class="row" key=${r.id}>
          <span class="row-ic tinted" style="--c:${r.current?N.health:N.settings}">${/iPhone|Android|iPad/.test(r.device)?g.phone():g.laptop()}</span>
          <span class="row-main"><span class="row-title">${r.device}</span>
            <span class="row-sub">${r.current?"This device":`Last active ${Vo(r.lastSeen)}`} · since ${J(new Date(r.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!r.current&&e`<button class="link sm danger" onClick=${()=>l(r)}>Log out</button>`}
        </div>`)}
      <//>
      ${d>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function Zo({s:t,header:a="Notifications"}){let n=t.notifyPrefs,[s,o]=b(Vt()),[i,l]=b(!1),[c,d]=b(""),r=h=>I(k=>{k.notifyPrefs={...k.notifyPrefs,...h}}),$=os(),[,v]=b(0);K(()=>{let h=()=>{document.visibilityState==="visible"&&(o(Vt()),v(k=>k+1))};return document.addEventListener("visibilitychange",h),()=>document.removeEventListener("visibilitychange",h)},[]);let u=async h=>{if(!i){d(""),l(!0);try{h?(await La(),E("Notifications on 🔔")):(await ke(),E("Notifications off"))}catch(k){d(k.message)}o(Vt()),l(!1)}},m;return $?Fa()&&!xa()?m="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":Na()?Ia()==="denied"&&!s.enabled?m=qa("denied"):m="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":m="This browser doesn’t support push notifications.":m="Notifications aren’t set up on the server yet.",e`<${D} header=${a} footer=${c?e`<span class="err">${c}</span>`:m}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${N.tools}`}>${g.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&e`<span class="row-sub">Working…</span>`}</span>
      ${$?e`<${st} on=${s.enabled} label="Notifications" onChange=${u} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${Ra()&&e`<${L} icon=${g.phone()} tint=${N.tools} title=${Oa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Wa} />`}
    ${s.enabled&&$&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${g.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${st} on=${n.milestones} label="Milestones" onChange=${h=>r({milestones:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${g.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&e`<input type="time" class="time-in" value=${n.checkinAt} onChange=${h=>h.target.value&&r({checkinAt:h.target.value})} />`}
        <${st} on=${n.checkin} label="Check-in reminder" onChange=${h=>r({checkin:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${g.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&e`<input type="time" class="time-in" value=${n.habitsAt} onChange=${h=>h.target.value&&r({habitsAt:h.target.value})} />`}
        <${st} on=${n.habits} label="Habit nudges" onChange=${h=>r({habits:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${g.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&e`<input type="time" class="time-in" value=${n.recapAt} onChange=${h=>h.target.value&&r({recapAt:h.target.value})} />`}
        <${st} on=${n.recap} label="Weekly recap" onChange=${h=>r({recap:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${g.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${st} on=${n.buddies} label="Buddy notifications" onChange=${h=>r({buddies:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${g.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${st} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${h=>r({nudges:h})} />
      </div>`}
  <//>`}export{ei as a,Te as b,di as c,ui as d,se as e,pi as f,hn as g,vi as h,ne as i,Mi as j,Wi as k,oe as l,Jl as m,Ui as n,xs as o,Tl as p};
