import{A as Qt,B as wt,a as ya,b as ka,c as wa,d as as,e as Sa,f as Ca,g as Aa,h as Da,i as Ea,j as _t,l as Ta,m as ke,o as ns,p as Fa,q as xa,u as Ia,w as qa,z as Ya}from"./c-6WWNJQMU.js";import{f as Ga}from"./c-WBA475PG.js";import{d as Ha}from"./c-IAFOWW57.js";import{a as ls,e as La,g as Ba,h as Oa,i as mt,m as Pa,n as Ra,o as rs,p as qt,q as Ce,u as Wa,v as ja}from"./c-IR7PMMDF.js";import{a as H,b as X,c as xt,d as vt,e as Ze,f as ts,g as ve,h as fe,i as va,j as fa,k as es,l as ye,m as It,n as at,p as ss}from"./c-EFJX4U6Q.js";import{d as we,j as Se}from"./c-SJUV5H3X.js";import{c as Ma,d as os,e as is,f as Na}from"./c-AAJF4QMY.js";import{$ as be,A as ra,B as ca,E as ze,G as da,W as _e,aa as ua,ba as pa,c as et,d as Zs,ea as Qe,f as He,fa as $a,ga as Ue,i as ta,j as ea,p as sa,q as aa,r as me,s as na,t as Ke,u as oa,y as ia,z as la}from"./c-YJQ2UKYE.js";import{$ as zs,A as js,Ba as zt,Ca as ha,D as ce,Da as L,E as Ys,Ea as Je,F as Oe,G as Mt,Ga as M,H as W,Ha as kt,I as Gt,Ia as z,J as Ht,Ja as st,K as Kt,Ka as D,L as lt,La as B,M as Gs,Ma as Y,N as Pe,Na as Xe,O as Z,Oa as ma,P as G,Pa as ba,Q as rt,Qa as E,R as Hs,Ra as ge,S as F,Sa as ga,T as de,Ta as ht,V as Re,W as x,X as ue,_ as Ks,aa as tt,b as v,ba as R,c as K,ca as V,d as xs,da as We,e as $t,ea as pe,f as e,fa as _s,ga as Qs,h as le,i as re,ia as Us,j as Dt,k as Is,ka as Nt,l as qs,la as je,m as ct,ma as $e,n as Et,na as Ye,o as Ls,oa as he,p as Bs,pa as Ft,q as Os,qa as Vs,r as Ps,ra as Js,s as dt,sa as yt,t as Rs,ta as Xs,u as Ws,v as Yt,va as Ge,w as Be,wa as Ve,xa as A,y as Tt,ya as Q,za as f}from"./c-NX6V23XD.js";var ps=t=>`novum.sync:${t}`,us=new Set,Ut={state:"idle",at:0,error:""},Lt=null,Ee=null,cs=!1,Ae=!1,De=null,$s=()=>{try{return JSON.parse(localStorage.getItem(ps(Lt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},hs=t=>{try{localStorage.setItem(ps(Lt),JSON.stringify(t))}catch{}},ds=t=>{Ut={...Ut,...t},us.forEach(a=>a(Ut))},za=()=>Ut,_a=t=>(us.add(t),()=>us.delete(t));async function Ka(t){let a=await He("PUT","/data",{data:F(),baseVersion:t.version});hs({version:a.version,dirty:!1})}async function nt(){if(!(!Lt||!et())){if(cs){Ae=!0;return}cs=!0,ds({state:"syncing"});try{let t=$s(),a=await He("GET","/data");if(a.version>t.version){let n=F();!t.dirty||(a.data?.savedAt||0)>=(n.savedAt||0)?(ue(a.data,{remote:!0}),t={version:a.version,dirty:!1},hs(t)):(t={version:a.version,dirty:!0},await Ka(t))}else(t.dirty||a.version===0)&&await Ka({...t,version:a.version});ds({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Ae=!0:ds({state:t.offline?"offline":"error",error:t.message})}finally{cs=!1,Ae&&(Ae=!1,setTimeout(nt,300))}}}var Qa=()=>{document.visibilityState==="visible"&&nt()};function Ko(t){return Te(),Lt=t,De=de((a,n)=>{if(n.remote)return;let s=$s();s.dirty||hs({...s,dirty:!0}),clearTimeout(Ee),Ee=setTimeout(nt,2e3)}),window.addEventListener("online",nt),document.addEventListener("visibilitychange",Qa),nt()}function Te(){De&&De(),De=null,clearTimeout(Ee),window.removeEventListener("online",nt),document.removeEventListener("visibilitychange",Qa),Lt=null,Ut={state:"idle",at:0,error:""}}async function Ua(){clearTimeout(Ee),Lt&&$s().dirty&&await nt()}function ms(t){try{localStorage.removeItem(ps(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var fs=()=>{let t=et()?.user?.id;return t?`novum.activity.${t}`:""};function yn(){try{let t=JSON.parse(localStorage.getItem(fs())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function tn(t){try{fs()&&localStorage.setItem(fs(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var en=()=>{let t=yn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},j=en(),Jt=new Set,Zt=0,Vt=null,Me=new Set,Ot=()=>Me.forEach(t=>t(j));function ut(){return Vt||(j={...j,refreshing:!0},Ot(),Vt=(async()=>{try{let t=await be(),a=t.items.filter(n=>!Jt.has(n.id));j={...t,items:a,unread:a.filter(n=>!n.read).length,loaded:!0,error:""},Zt=Date.now(),tn(j)}catch(t){j={...j,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return j={...j,refreshing:!1},Vt=null,Ot(),j})(),Vt)}function ti(){j={items:[],unread:0,loaded:!1},Zt=0,Bt=null,Ot()}function ei(){j=en(),Zt=0,Bt=null,Ot()}var sn=45e3,Fe=null,an=()=>{document.visibilityState==="visible"&&Date.now()-Zt>5e3&&ut()};function kn(){Fe||(Fe=setInterval(()=>{document.visibilityState==="visible"&&ut()},sn),document.addEventListener("visibilitychange",an))}function wn(){clearInterval(Fe),Fe=null,document.removeEventListener("visibilitychange",an)}function te(){let[t,a]=v(j);return K(()=>(Me.add(a),kn(),Date.now()-Zt>sn&&ut(),()=>{Me.delete(a),Me.size||wn()}),[]),t}var Bt=null,ys=!1;function si(){let t=te(),[a,n]=v(null);if(K(()=>{if(!t.loaded||t.error)return;if(Bt===null){Bt=new Set(t.items.map(i=>i.id));return}let l=t.items.filter(i=>!Bt.has(i.id)&&!i.read);t.items.forEach(i=>Bt.add(i.id)),l.length&&!ys&&(A(12),n({x:l[0],more:l.length-1,at:Date.now()}))},[t.items]),K(()=>{if(!a)return;let l=setTimeout(()=>n(null),6e3);return()=>clearTimeout(l)},[a]),!a)return null;let{x:s,more:o}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{A(),n(null),ln()}}>
    <${mt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${on(s)}${o>0&&e` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${l=>{l.stopPropagation(),n(null)}}>✕</span>
  </button>`}function nn(){let t=te();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${ln}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var bs=(t,a)=>{let n=Math.floor((a-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let s=Math.floor(n/60);if(s<24)return`${s}h ago`;let o=Math.floor(s/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Sn={kind:"water",e:"💧",l:"Watered your garden"},ws=t=>t.data?.kind==="water"?Sn:Tt.find(a=>a.kind===t.data?.kind)||Tt[0],ks={cheer:{c:"#FF375F",f:"cheers"},buddy_request:{e:"🤝",c:"#3B9BFF",f:"requests"},buddy_accepted:{e:"🤝",c:"#30D158",f:"requests"},follow:{e:"👤",c:"#BF5AF2",f:"requests"},follow_request:{e:"👤",c:"#BF5AF2",f:"requests"},follow_accepted:{e:"✓",c:"#30D158",f:"requests"},sos:{e:"🫁",c:"#64D2FF",f:"buddies"},milestone:{e:"🎉",c:"#FFD60A",f:"buddies"}},Cn=t=>t.kind==="cheer"?ws(t).e:t.kind==="milestone"&&t.data?.emoji==="💷"?"💷":ks[t.kind]?.e||"🔔";function on(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let n=ws(t);return e`${a} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function An(t){let a=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Dn(t,a){let n=new Date(a);n.setHours(0,0,0,0);let s=n.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var En={cheer:1,follow:1};function Tn(t,a){let n=[];for(let s of t){let o=Dn(s.at,a);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(s)}for(let s of n){let o=[],l={};for(let i of s.rows)En[i.kind]&&s.rows.filter(c=>c.kind===i.kind).length>=2?(l[i.kind]||(l[i.kind]={group:!0,kind:i.kind,id:`g:${s.b}:${i.kind}`,items:[],at:i.at},o.push(l[i.kind])),l[i.kind].items.push(i)):o.push(i);s.rows=o}return n}var Mn=t=>t.filter(a=>!a.read).length;function Xt(t){j={...j,items:t,unread:Mn(t)},tn(j),Ot()}var Va=4500;function Ne(t,a){let n=j.items.filter(i=>t.includes(i.id));if(!n.length)return;t.forEach(i=>Jt.add(i)),Xt(j.items.filter(i=>!t.includes(i.id)));let s=!1,o=!j.items.length&&t.length>1,l=Math.max(...n.map(i=>i.at));E(a,{ms:Va,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(i=>Jt.delete(i)),Xt([...j.items,...n].sort((i,c)=>c.at-i.at))}}}),setTimeout(async()=>{if(!s){try{await(o?Qe(null,l):Promise.all(t.map(i=>Qe(i))))}catch(i){t.forEach(c=>Jt.delete(c)),Xt([...j.items,...n].sort((c,d)=>d.at-c.at)),E(i.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(i=>Jt.delete(i))}},Va+200)}function Nn(){at({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{A(15),Ne(j.items.map(t=>t.id),"All cleared")}})}async function gs(t){let a=j.items.filter(s=>t.includes(s.id));if(!a.length)return;let n=a.every(s=>s.read);A(10),Xt(j.items.map(s=>t.includes(s.id)?{...s,read:!n}:s));try{await Promise.all(t.map(s=>pa(s,n)))}catch(s){Xt(j.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),E(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Ja=88;function vs({onClear:t,onToggle:a,unread:n,children:s}){let[o,l]=v(0),[i,c]=v(!1),[d,r]=v(!1),h=$t(null),m=$t(0),p=S=>{m.current=S,l(S)},b=()=>{A(12),r(!0),setTimeout(t,260)},$=()=>{p(0),a()},g=S=>{let w=S.touches[0];h.current={x:w.clientX,y:w.clientY,base:m.current,dir:null}},u=S=>{let w=h.current;if(!w)return;let k=S.touches[0],I=k.clientX-w.x,P=k.clientY-w.y;w.dir||(Math.abs(I)>8&&Math.abs(I)>Math.abs(P)?(w.dir="h",c(!0)):Math.abs(P)>8&&(w.dir="v")),w.dir==="h"&&p(Math.max(-220,Math.min(140,w.base+I)))},y=()=>{let S=h.current;h.current=null,c(!1),!(!S||S.dir!=="h")&&(m.current>70?$():m.current<-160?b():p(m.current<-Ja/2?-Ja:0))};return e`<div class="act-swipe ${d?"gone":""} ${o<0||i?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${b}>Clear</button>
    <div class="act-slide ${i?"drag":""}" style=${`transform:translateX(${d?-420:o}px)`}
      onTouchStart=${g} onTouchMove=${u} onTouchEnd=${y} onTouchCancel=${y}
      onClickCapture=${S=>{m.current&&(S.stopPropagation(),S.preventDefault(),p(0))}}>
      ${s}
    </div>
  </div>`}var Xa=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function ln(){L(t=>e`<${Fn} close=${t} />`,{tall:!0})}function Fn({close:t}){let a=te(),n=Q(6e4),[s,o]=v({}),[l,i]=v("all"),[c,d]=v({});K(()=>(ys=!0,()=>{ys=!1}),[]),K(()=>{ut().then(u=>{u.unread&&ua().then(()=>{j={...j,unread:0},Ot()}).catch(()=>{})})},[]);let r=async(u,y,S)=>{A(10);try{await y(),o(w=>({...w,[u.id]:S})),E(S),qt()}catch(w){E(w.message),w.queued&&o(k=>({...k,[u.id]:"Will send when you’re back online"}))}},h=a.items.filter(u=>l==="all"||ks[u.kind]?.f===l),m=Tn(h,n),p=u=>s[u.id]?e`<div class="act-done">✓ ${s[u.id]}</div>`:u.kind==="sos"&&u.who.buddy?e`<${ls} who=${u.who} small class="act-cheers"
        onSent=${(y,S)=>o(w=>({...w,[u.id]:S?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`:u.kind==="cheer"&&u.who.buddy?e`<button class="act-chip" onClick=${()=>r(u,()=>da(u.who.username,"heart"),`Sent 💙 back to ${u.who.firstName}`)}>💙 Send one back</button>`:u.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(u,()=>ze(u.who.username,!0),`You and ${u.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(u,()=>ze(u.who.username,!1),"Declined")}>Decline</button></div>`:u.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(u,()=>_e(u.who.username,!0),`${u.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(u,()=>_e(u.who.username,!1),"Declined")}>Decline</button></div>`:null,b=u=>e`<div class="act-item ${u.read?"":"new"} ${u.kind==="sos"?"act-sos":""}">
    <button class="act-av" aria-label=${`Open ${u.who.firstName}’s profile`} onClick=${()=>rs(u.who.username)}>
      <${mt} a=${u.who.avatar} name=${u.who.firstName} size=${44} />
      <i class="act-kind" style=${`background:${ks[u.kind]?.c||"#3B9BFF"}`} aria-hidden="true">${Cn(u)}</i>
    </button>
    <div class="act-main">
      <div class="act-t">${on(u)}</div>
      <div class="act-when">${bs(u.at,n)}</div>
      ${p(u)}
    </div>
    ${!u.read&&e`<i class="act-dot" aria-label="New"></i>`}
  </div>`,$=u=>{let y=u.data?.emoji==="💷";return e`<div class="act-ms-card ${y?"money":""} ${u.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${u.who.firstName}’s profile`} onClick=${()=>rs(u.who.username)}><${mt} a=${u.who.avatar} name=${u.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${u.who.firstName}</b> hit a milestone · ${bs(u.at,n)}</span>
        ${!u.read&&e`<i class="act-dot static" aria-label="New"></i>`}
      </div>
      <div class="ms-big">${y?"💷":"🎉"} ${u.data.label}</div>
      <div class="ms-sub">${u.data.quit}</div>
      ${s[u.id]?e`<div class="act-done">✓ ${s[u.id]}</div>`:u.who.buddy&&e`<${ls} who=${u.who} small class="ms-cheers"
          onSent=${(S,w)=>o(k=>({...k,[u.id]:w?"Will send when you’re back online":`Sent ${S.e} ${S.l.toLowerCase()}`}))} />`}
    </div>`},g=u=>{let y=c[u.id],S=u.items.some(k=>!k.read),w=[...new Set(u.items.map(k=>u.kind==="cheer"?ws(k).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${S?"new":""}" aria-expanded=${!!y} onClick=${()=>{A(),d(k=>({...k,[u.id]:!k[u.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(u.items.map(k=>[k.who.username,k])).values()].slice(0,3).map((k,I)=>e`<span class="stack-av" key=${k.id} style=${`z-index:${3-I}`}><${mt} a=${k.who.avatar} name=${k.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${An(u.items)} ${u.kind==="cheer"?e`sent you ${u.items.length} cheers ${w}`:e`started following you`}</span>
          <span class="act-when">${bs(u.items[0].at,n)} · ${y?"Hide":"Show all"}</span>
        </span>
        ${S&&e`<i class="act-dot" aria-label="New"></i>`}
      </button>
      ${y&&e`<div class="stack-list">${u.items.map(k=>e`<${vs} key=${k.id} unread=${!k.read} onClear=${()=>Ne([k.id],"Cleared")} onToggle=${()=>gs([k.id])}>${b(k)}<//>`)}</div>`}
    </div>`};return e`
    <${M} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${Nn}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${z} small options=${Xa} value=${l} onChange=${i} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span>📡 ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{A(),ut()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">📡</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{A(),ut()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">🔔</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:h.length===0?e`<div class="act-empty sm"><b>Nothing here</b><p class="muted">No ${Xa.find(u=>u.value===l).label.toLowerCase()} in the last 60 days.</p></div>`:m.map(u=>e`<section class="act-group" key=${u.b}>
          <h3 class="act-gh">${u.b}</h3>
          <div class="act-card">
            ${u.rows.map(y=>y.group?e`<${vs} key=${y.id} unread=${y.items.some(S=>!S.read)} onClear=${()=>Ne(y.items.map(S=>S.id),`Cleared ${y.items.length}`)} onToggle=${()=>gs(y.items.map(S=>S.id))}>${g(y)}<//>`:e`<${vs} key=${y.id} unread=${!y.read} onClear=${()=>Ne([y.id],"Cleared")} onToggle=${()=>gs([y.id])}>${y.kind==="milestone"?$(y):b(y)}<//>`)}
          </div>
        </section>`):e`<${ge} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var ee=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"progress",e:"📈",t:"Progress",d:"Rings, charts and your check-in calendar, so you can see how far you’ve come."},{tab:"profile",e:"🤝",t:"Profile",d:"Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],Ss=new Set,Cs=!1;function rn(){Cs=!0,Ss.forEach(t=>t(!0))}function ii({s:t,go:a}){let[n,s]=v(!t.tourDone||Cs),[o,l]=v(0),[i,c]=v(null);if(K(()=>{let p=b=>{l(0),s(b)};return Ss.add(p),()=>Ss.delete(p)},[]),K(()=>{n&&a(ee[o].tab,{quiet:!0})},[n,o]),xs(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let p=()=>{let b=document.querySelectorAll(".tabbar .tab")[o];if(b){let $=b.getBoundingClientRect();c($.left+$.width/2)}};return p(),window.addEventListener("resize",p),()=>{window.removeEventListener("resize",p),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let d=ee[o],r=o===ee.length-1,h=()=>{A(15),Cs=!1,s(!1),a("home",{quiet:!0}),F().tourDone||x(p=>{p.tourDone=!0})},m=()=>{A(),r?h():l(o+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${m}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${d.e}</span><span class="tour-step">${o+1} of ${ee.length}</span>
        ${!r&&e`<button class="link sm tour-skip" onClick=${h}>Skip</button>`}</div>
      <h3 class="tour-t">${d.t}</h3>
      <p class="tour-d">${d.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${ee.map((p,b)=>e`<i class=${b===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&e`<button class="btn btn-plain sm" onClick=${()=>{A(),l(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${m}>${r?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${i!=null&&e`<i class="tour-arrow" key=${"a"+o} style=${`left:${i}px`}></i>`}
  </div>`}var cn=t=>Gt(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function se(){A(),L(t=>e`<${xn} close=${t} />`,{tall:!0})}function xn({close:t}){let[a,n]=v(F()),s=()=>n(F()),o=W(),l=a.events.filter(c=>c.date>=o&&!c.outcome).sort((c,d)=>c.date.localeCompare(d.date)),i=dt.filter(c=>a.plans[c]);return e`
    <${M} title="Plan ahead" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${D} header="Tough days coming up" footer="Novum reminds you the evening before and on the morning, then asks how it went.">
        ${l.map(c=>e`<${B} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===o?"Today":cn(c.date)} chevron
          onClick=${()=>xe(c,s)} />`)}
        <${B} icon=${f.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>xe(null,s)} />
      <//>
      <${D} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${i.map(c=>e`<${B} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${a.plans[c]}`} chevron onClick=${()=>As(c,s)} />`)}
        ${dt.filter(c=>!a.plans[c]).length>0&&e`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${dt.filter(c=>!a.plans[c]).map(c=>e`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>As(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function As(t,a){L(n=>e`<${In} trigger=${t} close=${()=>{n(),a?.()}} />`)}function In({trigger:t,close:a}){let[n,s]=v(F().plans[t]||""),o=()=>{A(12),x(l=>{l.plans={...l.plans},n.trim()?l.plans[t]=n.trim().slice(0,120):delete l.plans[t]}),E(n.trim()?"Plan saved 🧭":"Plan removed"),a()};return e`
    <${M} title=${`If: ${t.toLowerCase()}`} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${l=>s(l.target.value)}></textarea>
      <//>
      <${D} header="Ideas">
        <div class="chip-row">${(ce[t]||ce.Other).map(l=>e`<button key=${l} class="chip ${n===l?"on":""}" style="--c:#5E5CE6" onClick=${()=>{A(),s(l)}}>${l}</button>`)}</div>
      <//>
      ${F().plans[t]&&e`<button class="btn btn-plain danger block" onClick=${()=>{s(""),x(l=>{l.plans={...l.plans},delete l.plans[t]}),E("Plan removed"),a()}}>Remove this plan</button>`}
    </div>`}function xe(t,a){L(n=>e`<${qn} ev=${t} close=${()=>{n(),a?.()}} />`,{tall:!0})}function qn({ev:t,close:a}){let[n,s]=v(t||{title:"",emoji:"🎉",date:W(lt(new Date,1)),trigger:"",plan:""}),o=r=>h=>s({...n,[r]:h.target.value}),l=n.title.trim()&&n.date,i=()=>{if(!l)return;A(12);let r={...n,title:n.title.trim().slice(0,40),plan:(n.plan||"").trim().slice(0,160)};x(h=>{t?h.events=h.events.map(m=>m.id===t.id?{...m,...r}:m):h.events=[...h.events,{...r,id:rt(),outcome:null}]}),E(t?"Saved":"Added. You’ll get a reminder the evening before 📅"),a()},c=n.trigger?ce[n.trigger]||[]:[],d=n.trigger&&F().plans[n.trigger];return e`
    <${M} title=${t?"Tough day":"Add a tough day"} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!l} onClick=${i}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${n.emoji} onInput=${o("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${n.title} onInput=${o("title")} /></div>
        <div class="emoji-strip">${Ys.map(r=>e`<button key=${r} class=${n.emoji===r?"on":""} onClick=${()=>s({...n,emoji:r})}>${r}</button>`)}</div>
      <//>
      <${D} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${W()} value=${n.date} onInput=${o("date")} /></span></label>
      <//>
      <${D} header="What might set you off?">
        <div class="chip-row">${dt.map(r=>e`<button key=${r} class="chip ${n.trigger===r?"on":""}" style="--c:#FF9F0A" onClick=${()=>{A(),s({...n,trigger:n.trigger===r?"":r})}}>${r}</button>`)}</div>
      <//>
      <${D} header="My plan" footer=${d&&!n.plan?e`Your if-then plan for ${n.trigger.toLowerCase()}: <b>${d}</b>. <button class="link sm" onClick=${()=>s({...n,plan:d})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${n.plan} onInput=${o("plan")}></textarea>
        ${c.length>0&&e`<div class="chip-row pad-chips">${c.map(r=>e`<button key=${r} class="chip" style="--c:#FF9F0A" onClick=${()=>{A(),s({...n,plan:n.plan?`${n.plan.replace(/[.\s]*$/,"")}. ${r}`:r})}}>＋ ${r}</button>`)}</div>`}
      <//>
      ${t&&e`<button class="btn btn-plain danger block" onClick=${()=>{x(r=>{r.events=r.events.filter(h=>h.id!==t.id)}),E("Removed"),a()}}>Delete</button>`}
    </div>`}function dn({s:t}){let a=W(),n=W(lt(new Date,-3)),s=W(lt(new Date,14)),o=t.events.filter(d=>!d.outcome&&d.date<a&&d.date>=n),l=t.events.filter(d=>!d.outcome&&d.date===a),i=t.events.filter(d=>!d.outcome&&d.date>a&&d.date<=s).sort((d,r)=>d.date.localeCompare(r.date));if(!o.length&&!l.length&&!i.length)return null;let c=(d,r)=>{A(r==="quit"?20:10),x(h=>{h.events=h.events.map(m=>m.id===d.id?{...m,outcome:r}:m)}),E(r==="quit"?`You got through ${d.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${se}>See all</button></div>
    <div class="stack">
      ${o.map(d=>e`<div class="card ev-card ask" key=${d.id}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><b>How did ${d.title} go?</b><small>${cn(d.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(d,"quit")}>Stayed quit 💪</button><button class="btn btn-plain sm" onClick=${()=>c(d,"slip")}>I slipped</button></div>
      </div>`)}
      ${l.map(d=>e`<button class="card ev-card today tap" key=${d.id} onClick=${()=>xe(d)}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${d.title}</b></span></div>
        ${d.plan?e`<p class="ev-plan"><span>Your plan</span>${d.plan}</p>`:e`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${i.length>0&&e`<div class="card list">${i.map(d=>{let r=Gs(new Date,Gt(d.date));return e`<${B} key=${d.id} icon=${d.emoji} iconBg="#FF9F0A" title=${d.title} detail=${r===1?"Tomorrow":`in ${r} days`} chevron onClick=${()=>xe(d)} />`})}</div>`}
    </div>
  </section>`}function un({s:t,picked:a,onPick:n}){let s=a.map(l=>t.plans[l]&&{t:l,p:t.plans[l]}).filter(Boolean)[0],o=[...dt].sort((l,i)=>(t.plans[i]?1:0)-(t.plans[l]?1:0));return e`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${o.map(l=>e`<button key=${l} class="chip sm ${a.includes(l)?"on":""} ${t.plans[l]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{A(),n(l)}}>${t.plans[l]?"🧭 ":""}${l}</button>`)}</div>
    ${s?e`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:a.length>0?e`<button class="link sm sos-plan-add" onClick=${()=>As(a[0])}>No plan for ${a[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Ln=ga(()=>import("./c-JQ47VFV6.js"),"FlowGame",()=>e`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),Bn=300,On=["Breathe in","Hold","Breathe out"];function ki({compact:t}){return e`<button class="sos tap ${t?"compact":""}" onClick=${ae}>
    <span class="sos-ic">🫁</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!t&&e`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${f.chevron()}</span>
  </button>`}function ae(){L(t=>e`<${Pn} close=${t} />`,{tall:!0})}function Pn({close:t}){let a=F(),[n]=v(Date.now()),s=Q(250),[o,l]=v("ride"),[i,c]=v("breathe"),[d,r]=v(!0),[h,m]=v(a.quits.map(T=>T.id)),[p,b]=v([]),[$,g]=v([]),[u,y]=v(0),S=(s-n)/1e3,w=Math.max(0,Bn-Math.floor(S)),k=S%14,I=k<4?0:k<8?1:2,P=$t(I);K(()=>{o==="ride"&&P.current!==I&&(P.current=I,A(I===0?12:6))},[I]);let[Wt]=v(()=>{let T=a.quits,U=T.reduce((_,At)=>_+V(At,R(At)),0),pt=[...Rs].sort(()=>Math.random()-.5).slice(0,4),it=a.reasons.map(_=>({k:"Your reason",e:"💙",t:_.text})),jt=[{k:"Money saved",e:"💷",t:`${G(U)} so far. This craving wants to take that back.`}];T.forEach(_=>{let At=R(_)/H,Le=ve(At);jt.push({k:`${_.label}-free`,e:_.emoji,t:`${Math.floor(At)} days in.${Le.next?` ${Le.next.label} in ${vt(Le.next.days-At)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),pt.forEach(_=>jt.push({k:"Try this now",e:_.e,t:_.t}));let qe=[];for(let _=0;_<Math.max(it.length,jt.length);_++)it[_]&&qe.push(it[_]),jt[_]&&qe.push(jt[_]);return qe}),gt=Wt[Math.floor(S/9)%Wt.length],[O,C]=v(null);K(()=>{Ue("open").then(C).catch(()=>{})},[]);let q=T=>{A(15),r(T),y(Math.round(S)),l("log"),T&&Ue("beaten").catch(()=>{})},J=(T,U,pt)=>{A(),U(T.includes(pt)?T.filter(it=>it!==pt):[...T,pt])},ot=()=>{let T=a.cravings.filter(U=>U.beaten).length+(d?1:0);x(U=>U.cravings.push({id:rt(),t:Date.now(),quitIds:h,triggers:p,beaten:d,secs:u})),$.forEach(U=>pe(U)),t(),E(d?`Craving beaten. That’s ${T} 🛡️`:$.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(o==="log")return e`
      <${M} title=${d?"Craving beaten":"That’s okay"} right=${e`<button class="link b" onClick=${ot}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${d?"🛡️":"🤝"}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${u<60?"Under a minute":`${Math.round(u/60)} minute${Math.round(u/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${D} header="Which craving?">
          <div class="chip-row">${a.quits.map(T=>e`<button class="chip big ${h.includes(T.id)?"on":""}" style="--c:${T.color}" onClick=${()=>J(h,m,T.id)}>${T.emoji} ${T.label}</button>`)}</div>
        <//>
        <${D} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${dt.map(T=>e`<button class="chip big ${p.includes(T)?"on":""}" style="--c:#3B9BFF" onClick=${()=>J(p,b,T)}>${T}</button>`)}</div>
        <//>
        ${!d&&e`<${D} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${a.quits.filter(T=>h.includes(T.id)).map(T=>e`<div class="row" key=${T.id}>
            <span class="row-ic tint-ic" style="--c:${T.color}">${T.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${T.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${st} on=${$.includes(T.id)} label=${`Restart ${T.label}`} onChange=${()=>J($,g,T.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${ot}>Save</button>
      </div>`;let ft=Math.floor(w/60),Ct=X(w%60);return e`
    <${M} title="Craving SOS" left=${e`<button class="link" onClick=${t}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${i==="game"?e`<${Ln} onExit=${()=>{A(),c("breathe")}} />`:e`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${On[I]}</div>
      </div>
      <div class="sos-timer">${w>0?e`<b>${ft}:${Ct}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:e`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      ${O&&e`<p class="sos-pulse">🌍 ${O.now>0?e`<b>${O.now===1?"Someone else is":`${O.now} others are`}</b> riding one out right now. `:""}${O.beaten>0?e`<b>${O.beaten}</b> craving${O.beaten===1?"":"s"} beaten on Novum in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
      <${ka} s=${a} />
      <${un} s=${a} picked=${p} onPick=${T=>b(p.includes(T)?p.filter(U=>U!==T):[...p,T])} />
      <div class="card sos-card" key=${gt.t}>
        <span class="sos-card-e">${gt.e}</span>
        <div><div class="sos-card-k">${gt.k}</div><div class="sos-card-t">${gt.t}</div></div>
      </div>
      <button class="sos-game" onClick=${()=>{A(),c("game")}}><span>🧩</span><span class="row-main"><b>Play a 2-minute puzzle instead</b><small>Keeping your eyes and mind busy weakens the craving</small></span></button>
      ${a.reasons.length===0&&e`<button class="link sm center-link" onClick=${Pt}>Add your reasons for quitting, so they show up here</button>`}`}
      <${Wn} />
      <div class="sos-actions">
        <button class="btn btn-primary block big ${w===0?"glow":""}" onClick=${()=>q(!0)}>I beat it 💪</button>
        <button class="btn btn-plain block" onClick=${()=>q(!1)}>I gave in</button>
      </div>
    </div>`}function Pt(){L(t=>e`<${Rn} close=${t} />`,{tall:!0})}function Rn({close:t}){let a=F(),[n,s]=v(""),o=i=>{i=i.trim(),i&&(A(10),x(c=>c.reasons.push({id:rt(),text:i})),s(""))},l=new Set(a.reasons.map(i=>i.text));return e`
    <${M} title="My reasons" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${i=>s(i.target.value)} onKeyDown=${i=>i.key==="Enter"&&o(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>o(n)}>Add</button>
      </div>
      ${a.reasons.length>0&&e`<${D} header="Your reasons">
        ${a.reasons.map(i=>e`<div class="row" key=${i.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${i.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>x(c=>{c.reasons=c.reasons.filter(d=>d.id!==i.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}
      <${D} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${Ws.filter(i=>!l.has(i)).map(i=>e`<button class="row tap" key=${i} onClick=${()=>o(i)}>
          <span class="row-main"><span class="row-title">${i}</span></span>
          <span class="add-pill">${f.plus()}</span>
        </button>`)}
      <//>
    </div>`}function Wn(){let t=Ce(),[a,n]=v(0),[s,o]=v(0),[l,i]=v([]),[c,d]=v(!1),r=$t(0);if(K(()=>{if(!a)return;let m=async()=>{try{let $=(await be()).items.filter(g=>g.kind==="cheer"&&g.at>=a-2e3).reverse();$.length>r.current&&A([12,40,12]),r.current=$.length,i($)}catch{}};m();let p=setInterval(m,6e3);return()=>clearInterval(p)},[a]),!t.loaded||!t.buddies.length)return null;let h=async()=>{if(!c){d(!0),A(12);try{let m=await $a();o(m.sent),n(m.at||Date.now())}catch(m){E(m.message)}d(!1)}};return a?e`<div class="card sos-cheers">
    <div class="sos-cheers-h">💙 Sent to ${s} bud${s===1?"dy":"dies"}. ${l.length?"They’re with you:":"Their cheers will pop up here."}</div>
    ${l.map(m=>{let p=Tt.find(b=>b.kind===m.data.kind)||Tt[0];return e`<div class="sos-cheer" key=${m.id}><${mt} a=${m.who.avatar} name=${m.who.firstName} size=${30} /><span><b>${m.who.firstName}</b> ${p.e} ${p.l.toLowerCase()}</span></div>`})}
  </div>`:e`<button class="sos-ask" disabled=${c} onClick=${h}>
    <span>🤝</span><span class="row-main"><b>${c?"Asking…":"Ask my buddies for support"}</b><small>They’ll get a notification and can cheer you on</small></span>
  </button>`}function ne(){L(t=>e`<${jn} close=${t} />`,{tall:!0})}function jn({close:t}){let a=F(),n=new Set(a.quits.map(g=>g.kind)),s=Dt.filter(g=>!n.has(g.kind)),[o,l]=v(null),[i,c]=v(""),[d,r]=v(Kt(new Date)),[h,m]=v(""),p=o?Is(o):null,b=o&&d&&(o!=="other"||i.trim()),$=()=>{A(15),x(g=>g.quits.push({id:o,kind:o,label:o==="other"?i.trim():p.label,emoji:p.emoji,color:p.color,start:d,monthly:parseFloat(h)||0,best:0,resets:[]})),t(),E(`${o==="other"?i.trim():p.label} added`)};return e`
    <${M} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!b} onClick=${$}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(g=>e`<button class="pick ${o===g.kind?"on":""}" style="--c:${g.color}" onClick=${()=>{A(),l(g.kind)}}>
          <span class="pick-e">${g.emoji}</span><span class="pick-l">${g.label}</span><span class="pick-tick">${f.check()}</span></button>`)}
      </div>
      ${o&&e`
        <${D} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${o==="other"&&e`<${Y} label="What is it?"><input placeholder="e.g. Social media" maxlength="24" value=${i} onInput=${g=>c(g.target.value)} /><//>`}
          <${Y} label="Quit at"><input type="datetime-local" value=${d} onInput=${g=>r(g.target.value)} /><//>
          <${Y} label="Cost per month (£)"><input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${g=>m(g.target.value)} /><//>
        <//>
        <button class="btn btn-primary block big" disabled=${!b} onClick=${$}>Add</button>`}
    </div>`}function oe(t){L(a=>e`<${Yn} id=${t} close=${a} />`,{tall:!0})}function Yn({id:t,close:a}){let s=F().quits.find(y=>y.id===t),[o,l]=v(s?.start||""),[i,c]=v(String(s?.monthly??0)),[d,r]=v(String(s?Mt(s):20));if(!s)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let h=Kt(lt(new Date,60)),m=o&&!Number.isNaN(Ht(o).getTime())&&o<=h&&parseFloat(i)>=0,p=()=>{m&&(A(12),x(y=>{let S=y.quits.find(k=>k.id===t);S.start=o,S.monthly=parseFloat(i);let w=parseFloat(d);Number.isFinite(w)&&w>=0&&(S.minutes=Math.min(1440,w))}),a())},b=R(s),$=Math.max(s.best||0,b),g=()=>at({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{a(),x(y=>{y.quits=y.quits.filter(S=>S.id!==t)}),E(`${s.label} removed`)}}),u=parseFloat(i)||0;return e`
    <${M} title=${`${s.emoji} ${s.label}`} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!m} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${Y} label="Quit at"><input type="datetime-local" value=${o} max=${h} onInput=${y=>l(y.target.value)} /><//>
      <//>
      <${D} header="What it cost you" footer=${`About ${G(u*12/52)} a week, or ${G(u*12,0)} a year. If it varied, use a middle figure.`}>
        <${Y} label="Per month (£)"><input type="number" inputmode="decimal" step="1" value=${i} onInput=${y=>c(y.target.value)} /><//>
      <//>
      <${D} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Oe[s.kind]?` Usually ${Oe[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${Y} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${d} onInput=${y=>r(y.target.value)} /><//>
      <//>
      <div class="stats3">
        <div><b>${Math.floor(b/H)}</b><span>days now</span></div>
        <div><b>${Math.floor($/H)}</b><span>best run</span></div>
        <div><b>${(s.resets||[]).length}</b><span>restarts</span></div>
      </div>
      ${ct(s)&&e`<button class="btn btn-plain block" onClick=${()=>ie(t)}>See the health timeline</button>`}
      ${(s.resets||[]).length>0&&s.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${G(Qs(s),0)}</b></p>`}
      ${b>0&&e`<button class="btn btn-tinted block" onClick=${()=>Se(we([s],b/H,V(s,b)))}>Share my streak</button>`}
      ${b>0&&e`<button class="btn btn-plain block" onClick=${()=>{a(),setTimeout(()=>Ds(t),350)}}>I slipped</button>`}
      <button class="btn btn-plain danger block" onClick=${g}>Remove from Novum</button>
    </div>`}function ie(t){L(a=>e`<${Gn} initial=${t} close=${a} />`,{tall:!0})}function Gn({initial:t,close:a}){let s=F().quits.filter(h=>ct(h)),[o,l]=v(t),i=s.find(h=>h.id===o)||s[0];if(!i)return e`<${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let c=R(i)/36e5,d=ct(i)||[],r=h=>h===0?"Before you start":h<1?`${Math.round(h*60)} minutes`:h<48?`${h} hours`:h<336?`${Math.round(h/24)} days`:h<1440?`${Math.round(h/168)} weeks`:h<8760?`${Math.round(h/730)} months`:"1 year";return e`
    <${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${z} small=${s.length>3} options=${s.map(h=>({value:h.id,label:`${h.emoji} ${h.label}`}))} value=${i.id} onChange=${l} /></div>`}
      <ol class="timeline" style="--c:${i.color}">
        ${d.map(h=>{let m=c>=h.h;return e`<li class=${m?"done":""}>
            <span class="tl-dot">${m?f.check():""}</span>
            <div class="tl-when">${r(h.h)} · ${h.area}${m?"":e` <em>in ${vt((h.h-c)/24)}</em>`}</div>
            <div class="tl-title">${h.title}</div>
            <div class="tl-text">${h.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${qs}</p>
    </div>`}function Ds(t){L(a=>e`<${Hn} id=${t} close=${a} />`,{tall:!0})}function Hn({id:t,close:a}){let n=F(),s=n.quits.filter(O=>tt(O)<=new Date),[o,l]=v(t&&s.some(O=>O.id===t)?t:s[0]?.id),[i,c]=v("now"),[d,r]=v(Kt(new Date)),[h,m]=v([]),[p,b]=v(""),[$,g]=v(null),u=n.quits.find(O=>O.id===o);if(!u)return e`<${M} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if($)return e`
    <${M} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${u.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor($.best/H)}</b><span>best run (days)</span></div>
        <div><b>${G($.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(ae,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let y=i==="now"?new Date:Ht(d),S=i==="now"||!Number.isNaN(y.getTime())&&y<=new Date&&y>=tt(u),w=Math.max(0,(S?y:new Date)-tt(u)),k=Math.max(u.best||0,w),I=_s(u)-R(u),P=V(u,I+w),Wt=O=>{A(6),m(h.includes(O)?h.filter(C=>C!==O):[...h,O])},gt=()=>{S&&(pe(u.id,{at:y,triggers:h,note:p.trim()}),A(15),g({best:k,life:P}))};return e`
    <${M} title="Slipped up" left=${e`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&e`<${D} header="Which one">
        <div class="pad"><${z} options=${s.map(O=>({value:O.id,label:`${O.emoji} ${O.label}`}))} value=${o} onChange=${l} /></div>
      <//>`}
      <${D} header="When" footer=${S?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${z} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${i} onChange=${c} /></div>
        ${i==="earlier"&&e`<${Y} label="At"><input type="datetime-local" value=${d} max=${Kt(new Date)} onInput=${O=>r(O.target.value)} /><//>`}
      <//>
      <${D} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${dt.map(O=>e`<button class="chip big ${h.includes(O)?"on":""}" aria-pressed=${h.includes(O)} onClick=${()=>Wt(O)}>${O}</button>`)}</div>
      <//>
      <${D} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${p} onInput=${O=>b(O.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(k/H)} day${Math.floor(k/H)===1?"":"s"}</b> stays on record.</span></div>
        ${u.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${G(P,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!S} onClick=${gt}>Restart my counter</button>
    </div>`}var St=864e5;function pn({s:t}){let[a,n]=v(0),s=js(t.quits);if(!s.length)return null;let o=new Date,l=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/St),i=s[(l*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{A(),n(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${i.t}><span class="tip-e" aria-hidden="true">${i.e}</span><p class="tip-t">${i.t}</p></div>
    </div>
  </section>`}var Kn=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function zn(t,a,n=Date.now()){let s=n+a*St,o=t.quits.reduce((h,m)=>h+V(m,R(m,n)),0),l=t.quits.reduce((h,m)=>h+V(m,R(m,s)),0),i=[],c=[];for(let h of t.quits){let m=R(h,n),p=R(h,s);for(let $ of ct(h)||[])$.h*36e5>m&&$.h*36e5<=p&&i.push({q:h,x:$});let b=re.filter($=>$.days*St>m&&$.days*St<=p).pop();b&&c.push({q:h,m:b,days:Math.floor(p/St)})}let d=[...t.wishlist].sort((h,m)=>h.price-m.price).filter(h=>h.price>o&&h.price<=l),r=Math.max(0,...t.quits.map(h=>Math.floor(R(h,s)/St)));return{at:s,savedNow:o,savedThen:l,gain:l-o,unlocks:i,milestones:c,wishes:d,days:r}}function $n({s:t}){let a=Q(6e4),[n,s]=v(182);if(!t.quits.length)return null;let o=zn(t,n,a),l=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),i=o.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${z} small options=${Kn} value=${n} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${l}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${o.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k">💷 Saved</span><b>${G(o.savedThen,0)}</b><small>+${G(o.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k">🗓️ Free for</span><b>${o.days} days</b><small>${o.milestones.length?`${o.milestones[o.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${i.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${i.map(({q:c,x:d})=>e`<div class="fy-row" key=${c.id+d.h}>
          <span class="fy-ic tint-ic" style="--c:${c.color}">${c.emoji}</span>
          <span class="fy-main"><b>${d.title}</b><span>${d.text}</span></span>
        </div>`)}
        ${o.unlocks.length>i.length&&e`<div class="fy-more">and ${o.unlocks.length-i.length} more changes before that</div>`}
      </div>`}
      ${o.wishes.length>0&&e`<div class="fy-wish">🎁 Enough for ${o.wishes[o.wishes.length-1].emoji} <b>${o.wishes[o.wishes.length-1].name}</b>${o.wishes.length>1?` and ${o.wishes.length-1} more on your list`:""}</div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function _n(t,a=Date.now()){let n=t.quits.reduce((o,l)=>o+R(l,a)/St*Mt(l),0),s=t.quits.filter(o=>tt(o).getTime()<=a).reduce((o,l)=>o+Mt(l),0);return{hours:n/60,perDay:s}}var Qn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Un(t){return t<1?"Every minute counts. It adds up fast.":t<8?`That’s about ${Math.max(1,Math.round(t*60/45))} episodes of a show.`:t<60?`That’s about ${Math.round(t/2)} films, or ${Math.round(t/1.5)} football matches.`:t<300?`That’s ${Math.round(t/24)} full days, or ${Math.round(t/8)} working days.`:`That’s ${Math.round(t/24)} full days of your life back.`}function hn({s:t}){let a=Q(6e4),n=_n(t,a);return!t.quits.length||!n.perDay?null:e`<section class="group">
    <h2 class="group-h">Time reclaimed</h2>
    <button class="card time-card tap" onClick=${Vn}>
      <div class="tc-big"><span class="tc-ic" aria-hidden="true">⏳</span><b>${n.hours>=10?Math.round(n.hours):n.hours.toFixed(1)}</b><span>hours of your life back</span></div>
      <div class="tc-sub">About ${Qn(n.perDay)} a day you’re not spending on it. ${Un(n.hours)}</div>
    </button>
  </section>`}function Vn(){A(),L(t=>e`<${Jn} close=${t} />`)}function Jn({close:t}){let a=F(),[n,s]=v(Object.fromEntries(a.quits.map(l=>[l.id,String(Mt(l))]))),o=()=>{A(12),x(l=>{l.quits.forEach(i=>{let c=parseFloat(n[i.id]);Number.isFinite(c)&&c>=0&&(i.minutes=Math.min(1440,c))})}),t()};return e`
    <${M} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(l=>e`<label class="field" key=${l.id}><span class="field-l">${l.emoji} ${l.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[l.id]} onInput=${i=>s({...n,[l.id]:i.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Xn=ht(()=>import("./c-OZXOQ3WE.js"),"startWorkout"),Zn=ht(()=>import("./c-OZXOQ3WE.js"),"openLogger");function mn({s:t,go:a}){let n=t.fitness||{},s=n.active,o=m=>Math.max(0,...(n.workouts||[]).filter(p=>p.rid===m.id).map(p=>p.start)),l=[...n.routines||[]].sort((m,p)=>o(m)-o(p))[0],i=(n.workouts||[]).some(m=>W(new Date(m.start))===W()),[c,d,r,h]=s?[s.name,"Workout in progress","Resume",Zn]:i?["Trained today",l?`Next up: ${l.name}`:"Nice work","Open",()=>a("fitness")]:l?[l.name,`Up next · ${l.ex.length} exercise${l.ex.length===1?"":"s"}`,"Start",()=>Xn(l)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${h}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${i&&!s?f.check():f.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${r}</span>
  </button>`}function tl({s:t,go:a}){let n=Q(6e4),s=W(),o=t.checkins[s],l=t.quits.reduce((k,I)=>k+(I.monthly||0),0),i=new Date(n).getHours(),c=i<5?"Up late":i<12?"Good morning":i<18?"Good afternoon":"Good evening",d=t.goals.filter(k=>k.type==="habit"),r=t.quits.length>0,h=r&&t.quits.every(k=>k.start===t.quits[0].start),[m,p]=v(null),b=t.quits.find(k=>k.id===m)||t.quits[0],$=b?R(b,n)/H:0,g=Math.ceil((xt-n)/H),u=t.quits.filter(k=>ct(k)),y=t.quits.filter(k=>R(k,n)>0),S=()=>{A();let k=Math.min(...y.map(I=>R(I,Date.now())/H));Se(we(y,k,y.reduce((I,P)=>I+V(P,R(P,Date.now())),0)))},w=()=>Promise.all([Promise.resolve(nt()).catch(()=>{}),qt(),ut()]);return e`<${kt} title="Novum" eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${le} titleRight=${e`<${nn} />`} onRefresh=${w}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${mt} a=${t.social?.avatar} name=${fe()} size=${36} /></button><span>${c}${fe()?`, ${fe()}`:""}.</span></p>
    <${qa} />

    ${!r&&e`<section class="group first"><h2 class="group-h">Training</h2><${mn} s=${t} go=${a} /></section>`}

    <section class="group ${r?"first":""}">
      ${y.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${S}>${f.share()} Share</button></div>`:e`<h2 class="group-h">${r?"Your streaks":"Get started"}</h2>`}
      ${r?e`<div class="stack">
        ${t.quits.map(k=>e`<${so} key=${k.id} q=${k} />`)}
        ${t.quits.length<Dt.length&&e`<${eo} />`}
      </div>`:e`<button class="card add-first tap" onClick=${ne}>
        <span class="row-ic" style="background:#3B9BFF">${f.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>`}
    </section>

    ${r&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ae}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Ds()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${se}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${Pt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(n/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${Pt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    <${ya} s=${t} />

    ${r&&e`<${dn} s=${t} />`}

    ${r&&e`<${pn} s=${t} />`}

    <${Wa} />

    ${l>0&&e`<section class="group">
      <h2 class="group-h">Money saved</h2>
      <button class="card money-card tap" onClick=${Es}>
        <${to} quits=${t.quits} />
        <div class="mc-sub">${G(l,0)} a month back in your pocket · ${G(l*12,0)} a year</div>
        <${no} s=${t} />
      </button>
    </section>`}

    ${r&&e`<${hn} s=${t} />`}

    ${r&&e`<${$n} s=${t} />`}

    ${r&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!h&&e`<${z} small options=${t.quits.map(k=>({value:k.id,label:k.label}))} value=${b.id} onChange=${p} />`}
      </div>
      <div class="badges">
        ${re.map(k=>{let I=$>=k.days;return e`<div class="badge ${I?"got":""}">
            <div class="badge-medal">${I?f.check():k.short}</div>
            <div class="badge-l">${k.label}</div>
            <div class="badge-s">${I?"Earned":`in ${vt(k.days-$)}`}</div>
          </div>`})}
      </div>
      ${h&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${o&&o.mood?e`
          <span class="cc-emoji">${Yt[o.mood-1].e}</span>
          <span class="cc-main"><b>Checked in · feeling ${Yt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(k=>`${k.label} craving ${o[k.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="cc-emoji pulse">✍️</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${f.chevron()}</span>
      </button>
      ${r&&e`<div class="mt8"><${mn} s=${t} go=${a} /></div>`}
      ${d.length>0&&e`<div class="card list mt8">
        ${d.map(k=>e`<${ao} key=${k.id} g=${k} />`)}
      </div>`}
    </section>

    ${u.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${u.map(k=>{let I=R(k,n)/36e5,P=fa(k,I);return e`<button class="row tap body-row" onClick=${()=>ie(k.id)}>
            <span class="row-ic tint-ic" style="--c:${k.color}" title=${P.current?P.current.area:"Getting started"}>${P.current?va(P.current.area):"🌱"}</span>
            <span class="row-main">
              <span class="row-title">${P.current?P.current.title:"Just getting started"}</span>
              <span class="row-sub">${P.current?P.current.text:"Your first changes start within hours."}</span>
              ${P.next&&e`<span class="row-next">Next: ${P.next.title.toLowerCase()} in ${vt(P.next.h/24-I/24)}</span>`}
            </span>
            <span class="row-chev">${f.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${g>0?e`
      <button class="card ny-card tap" onClick=${Rt}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${g} day${g===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${()=>a("progress")}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function to({quits:t}){let a=Q(1e3);return e`<div class="mc-big">${G(t.reduce((n,s)=>n+V(s,R(s,a)),0))}</div>`}function eo(){return e`<button class="card quit-card qc-add tap" onClick=${ne} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${f.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${f.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function so({q:t}){let a=Q(1e3),n=tt(t).getTime();if(n>a){let{d:h,h:m,m:p}=We(n-a);return e`<button class="card quit-card tap" onClick=${()=>oe(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${h}</b><small>${h===1?"day":"days"}</small></span><span><b>${X(m)}</b><small>hrs</small></span><span><b>${X(p)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${tt(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=R(t,a),{d:o,h:l,m:i,s:c}=We(s),d=s/H,r=ve(d);return e`<button class="card quit-card tap" onClick=${()=>oe(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}-free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${G(V(t,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${o}</b><small>${o===1?"day":"days"}</small></span>
        <span><b>${X(l)}</b><small>hrs</small></span>
        <span><b>${X(i)}</b><small>min</small></span>
        <span class="qc-sec"><b>${X(c)}</b><small>sec</small></span>
      </div>
      <${zt} pct=${r.pct} size=${70} stroke=${8} color=${t.color}>
        ${r.next?e`<span class="ring-txt" aria-label=${`Next milestone ${Ze[r.next.days]}, ${ts(r.next.days-d)} to go`}><small>next</small><b>${Ze[r.next.days]}</b><small>in ${ts(r.next.days-d)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${r.next?`Next milestone: ${r.next.label}, in ${vt(r.next.days-d)}`:"Every milestone earned. Legend."}</div>
  </button>`}function ao({g:t}){let a=(t.ticks||[]).includes(W()),n=Ft(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${wt} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:ye(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),It(t.id)}}>${f.check()}</button>
  </div>`}var Ie=(t,a=Date.now())=>t.quits.reduce((n,s)=>n+V(s,R(s,a)),0);function no({s:t}){let a=Q(6e4),n=Ie(t,a),s=[...t.wishlist].sort((i,c)=>i.price-c.price);if(!s.length)return e`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let o=s.filter(i=>i.price<=n),l=s.find(i=>i.price>n);return e`<div class="wish-line">
    ${o.length>0&&e`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${l&&e`<div class="wl-next"><span>Next: ${l.emoji} ${l.name}</span><b>${Math.floor(n/l.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/l.price*100)}%"></i></div>`}
  </div>`}function Es(){L(t=>e`<${oo} close=${t} />`,{tall:!0})}function oo({close:t}){let a=F(),n=Q(1e3),s=Ie(a,n),[o,l]=v("🎁"),[i,c]=v(""),[d,r]=v(""),h=[...a.wishlist].sort(($,g)=>$.price-g.price),m=new Set(a.wishlist.map($=>$.name.toLowerCase())),p=$=>{A(10),x(g=>{g.wishlist.push({id:rt(),emoji:$.emoji||"🎁",name:$.name.trim().slice(0,40),price:+$.price})})},b=i.trim()&&parseFloat(d)>0;return e`
    <${M} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${G(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${h.length>0&&e`<${D} header="Saving for">
        ${h.map($=>{let g=Math.min(1,s/$.price);return e`<div class="row wish-row" key=${$.id}>
            <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
            <span class="row-main"><span class="row-title">${$.name}</span>
              <span class="row-sub">${g>=1?"✓ You could buy this now":`${G($.price-s,0)} to go · ${Math.floor(g*100)}%`}</span>
              <span class="wl-bar"><i style="width:${g*100}%;${g>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${G($.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${$.name}`} onClick=${()=>x(u=>{u.wishlist=u.wishlist.filter(y=>y.id!==$.id)})}>${f.trash()}</button>
          </div>`})}
      <//>`}
      <${D} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${o} onInput=${$=>l($.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${i} onInput=${$=>c($.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${d} onInput=${$=>r($.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!b} onClick=${()=>{p({emoji:o,name:i,price:parseFloat(d)}),c(""),r(""),l("🎁")}}>Add</button>
        </div>
      <//>
      ${Be.some($=>!m.has($.name.toLowerCase()))&&e`<${D} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Be.filter($=>!m.has($.name.toLowerCase())).map($=>e`<button class="row tap" key=${$.name} onClick=${()=>p($)}>
          <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
          <span class="row-main"><span class="row-title">${$.name}</span></span>
          <span class="row-detail">${G($.price,0)}</span>
          <span class="add-pill">${f.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var io=ht(()=>import("./c-YLPWRRBQ.js"),"openAdmin"),lo=ht(()=>import("./c-CXYN3PG4.js"),"openPrivacy"),ro=ht(()=>import("./c-TLTC7WGW.js"),"openCredits"),N={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function co(){let[t,a]=v(za());K(()=>_a(a),[]),Q(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(l=>{let i=Math.round((Date.now()-l)/6e4);return i<1?"just now":i<60?`${i} min ago`:`${Math.round(i/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:f.refresh,synced:f.cloud,offline:f.wifiOff,error:f.alert,idle:f.cloud}[t.state]();return e`<${B} icon=${o} tint=${t.state==="error"?N.danger:N.settings} title="Account sync" sub=${s} onClick=${()=>{A(),nt()}} />`}function bn(){let[t,a]=v(F());return K(()=>de(n=>a(n)),[]),t}var uo=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function po({s:t}){let a=Q(6e4),n=t.quits.filter(i=>tt(i).getTime()<=a),s=n.length?Math.max(...n.map(i=>Math.floor(R(i,a)/864e5))):0,o=Ie(t,a),l=Us(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${G(o,0)}</b><span>saved</span></div>
    <div><b>${l}</b><span>check-in streak</span></div>
  </div>`}function Sl({s:t}){let[a,n]=v(0),s=async()=>{await Promise.all([Promise.resolve(nt()).catch(()=>{}),aa().catch(()=>{}),qt(),ut()]),n(u=>u+1)},o=t.profile,l=et()?.user||{},i=Nt(o),c=$e(i,o.heightCm),d=Ye(c),r=t.quits.filter(u=>ct(u)),h=Ce(),m=Q(6e4),p=_t(),b=te(),$=[...new Set(b.items.filter(u=>u.kind==="cheer"&&u.data?.kind==="water"&&m-u.at<7*864e5).map(u=>u.who.firstName))],g=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${wo}>${f.gear()}</button>`;return e`<${kt} title="Profile" titleRight=${g} onRefresh=${s}>
    <${Pa} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${po} s=${t} />`}
    <section class="group"><${Oa} s=${t} waterers=${$} /></section>
    <section class="group"><${Ba} earned=${La(t,m)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Ra("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${N.social}`}>${f.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search by name or @username, or browse public profiles</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </section>

    <${D} header="Your quits">
      ${t.quits.map(u=>{let y=tt(u).getTime(),S=Math.floor((m-y)/864e5);return e`<${B} key=${u.id} icon=${u.emoji} tint=${u.color} title=${u.label}
          detail=${y>m?"Quit day soon":uo(S,"day")} chevron onClick=${()=>oe(u.id)} />`})}
      ${t.quits.length<Dt.length&&e`<${B} icon=${f.plus()} tint=${N.tools} title="Add something to quit" chevron onClick=${ne} />`}
    <//>

    <${D} header="Staying quit">
      <${B} icon=${f.heart()} tint=${N.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Pt} />
      <${B} icon=${f.mail()} tint=${N.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${wa} />
      <${B} icon=${f.calendar()} tint=${N.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(u=>!u.outcome&&u.date>=W()).length||"Add"} chevron onClick=${se} />
      ${t.quits.some(u=>u.monthly>0)&&e`<${B} icon=${f.gift()} tint=${N.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${Es} />`}
    <//>

    <${D} header="Health">
      ${r.length>0&&e`<${B} icon=${f.pulse()} tint=${N.health} title="Recovery timeline" chevron onClick=${()=>ie(r[0].id)} />`}
      <${B} icon=${f.person()} tint=${N.health} title="Body" chevron onClick=${$o}
        detail=${e`<span class="body-detail">${i?`${i.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${d.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${D} header="Friends">
      <${B} icon=${f.users()} tint=${N.social} title="Buddies" detail=${h.loaded?h.incoming.length?`${h.incoming.length} new`:h.buddies.length||"Add":""} chevron onClick=${ja} />    <//>


    <${D} header="Settings">
      <${B} icon=${f.bell()} tint=${N.settings} title="Notifications" detail=${as()?p.enabled?"On":"Off":"Not set up"} chevron onClick=${mo} />
      <${B} icon=${f.shield()} tint=${N.settings} title="Your data & privacy" chevron onClick=${go} />
      <${B} icon=${f.compass()} tint=${N.settings} title="Show the tour again" chevron onClick=${rn} />
      ${l.isAdmin&&e`<${B} icon=${f.sliders()} tint=${N.settings} title="Admin" chevron onClick=${io} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v2.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${le}</span>
      <span class="tiny">Version 2.0</span>
    </div>
  <//>`}function $o(){L(t=>e`<${ho} close=${t} />`,{tall:!0})}function ho({close:t}){let n=bn().profile,s=Nt(n),o=$e(s,n.heightCm),l=Ye(o),i=je(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return e`
    <${M} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D}>
        <${B} icon=${f.ruler()} tint=${N.health} title="Age and height" detail=${`${i??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${yo} />
        <${B} icon=${f.scale()} tint=${N.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${Ts} />
      <//>
      <${D} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${l.tone}">${l.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function mo(){L(t=>e`<${bo} close=${t} />`,{tall:!0})}function bo({close:t}){let a=bn();return e`
    <${M} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Lo} s=${a} header=${null} /></div>`}function go(){L(t=>e`<${vo} close=${t} />`,{tall:!0})}function vo({close:t}){let a=$t(),n=async s=>{let o=s.target.files[0];if(s.target.value="",!o)return;let l=await o.text(),i="";try{let c=JSON.parse(l);i=c.exportedAt?` from ${Z(new Date(c.exportedAt))}`:""}catch{E("That file isn’t valid JSON");return}at({title:"Restore backup",text:`Replace everything in your account with the backup${i}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{zs(l),E("Backup restored")}catch(c){E(c.message)}}})};return e`
    <${M} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${co} />
        <${B} icon=${f.doc()} tint=${N.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${lo} />
        <${B} icon=${f.star()} tint=${N.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${ro} />
      <//>
      <${D} header="Backups">
        <${B} icon=${f.share()} tint=${N.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${fo} />
        <${B} icon=${f.download()} tint=${N.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${n} hidden />
      <//>
      <${D} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${B} icon=${f.undo()} tint=${N.danger} title="Start over" danger onClick=${()=>at({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Je(),ue(Hs()),E("Fresh start")}})} />
      <//>
    </div>`}async function fo(){let t=et()?.user||{},a=Ks({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`novum-backup-${W()}.json`,s=new File([a],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(l){if(l.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(s),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),E("Backup saved")}function yo(){L(t=>e`<${ko} close=${t} />`)}function ko({close:t}){let a=F().profile,[n,s]=v(a.dob||""),[o,l]=v(a.heightCm?String(a.heightCm):""),i=/^\d{4}-\d{2}-\d{2}$/.test(n)&&Gt(n)<new Date,c=i&&+o>=100&&+o<=250,d=async()=>{if(n!==a.dob)try{await me({dob:n})}catch(r){E(r.message);return}x(r=>{r.profile.dob=n,r.profile.heightCm=Math.round(+o)}),A(12),t()};return e`
    <${M} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${i?`${je({dob:n})} years old`:""}>
        <${Y} label="Date of birth"><input type="date" max=${W()} value=${n} onInput=${r=>s(r.target.value)} /><//>
        <${Y} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${r=>l(r.target.value)} /><//>
      <//>
    </div>`}function wo(){L(t=>e`<${So} close=${t} />`,{tall:!0})}function So({close:t}){let a=et()?.user||{},[n,s]=v({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[o,l]=v(null),[i,c]=v(!1),d=Object.keys(n).some(p=>n[p].trim()!==(a[p]||"")),r=p=>b=>s({...n,[p]:b.target.value}),h=async()=>{c(!0),l(null);let p=Object.fromEntries(Object.keys(n).filter(b=>n[b].trim()!==(a[b]||"")).map(b=>[b,n[b].trim()]));try{await me(p),A(15),E("Account updated"),l(null)}catch(b){l({err:b.message})}c(!1)},m=()=>at({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await Co()}});return e`
    <${M} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!d||i} onClick=${h}>${i?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${D} header="Your details" footer=${o?.err?e`<span class="err">${o.err}</span>`:`Member since ${a.createdAt?Z(new Date(a.createdAt)):"–"}`}>
        <${Y} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${p=>s({...n,firstName:Ve(p.target.value)})} /><//>
        <${Y} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${p=>s({...n,lastName:Ve(p.target.value)})} /><//>
        <${Y} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${r("username")} /><//>
        <${B} title="Email" detail=${a.email} chevron onClick=${Ao} />
      <//>
      <${D}>
        <${B} icon=${f.key()} tint=${N.settings} title="Change password" chevron onClick=${Eo} />
        <${B} icon=${f.phone()} tint=${N.settings} title="Logged-in devices" chevron onClick=${Io} />
        <${B} icon=${f.logout()} tint=${N.settings} title="Log out" chevron onClick=${m} />
      <//>
      <${D} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${B} icon=${f.trash()} tint=${N.danger} title="Delete account" danger onClick=${Mo} />
      <//>
    </div>`}async function Co(){let t=et()?.user?.id;try{await Ua()}catch{}try{await ke()}catch{}ns(),Te(),await sa(),Re({wipe:!0}),t&&ms(t)}function Ao(){L(t=>e`<${Do} close=${t} />`)}function Do({close:t}){let[a,n]=v(""),[s,o]=v("email"),[l,i]=v(""),[c,d]=v(0),[r,h]=v(""),[m,p]=v(!1),b=a.trim().toLowerCase(),$=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b)&&b!==(et()?.user?.email||"").toLowerCase(),g=async S=>{await me({email:b,emailToken:S}),A(20),E("Email updated"),t()},u=async()=>{p(!0),h("");try{(await ta(b,et()?.user?.firstName)).skipped?await g():(d(Date.now()),o("code"))}catch(S){h(S.message)}p(!1)},y=async(S=l)=>{if(!(m||S.length!==6)){p(!0),h("");try{let w=await ea(b,S);await g(w.emailToken)}catch(w){h(w.message),i(""),p(!1)}}};return e`
    <${M} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${D} footer=${r?e`<span class="err">${r}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${Y} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${S=>{h(""),n(S.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!$||m} onClick=${u}>${m?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${b}</b>.</p>
        <${os} value=${l} onChange=${S=>{h(""),i(S)}} onComplete=${y} />
        ${r&&e`<p class="wiz-err">${r}</p>`}
        <button class="btn btn-primary block" disabled=${l.length!==6||m} onClick=${()=>y()}>${m?"Confirming…":"Confirm"}</button>
        <${is} sentAt=${c} onResend=${u} />`}
    </div>`}function Eo(){L(t=>e`<${To} close=${t} />`)}function To({close:t}){let[a,n]=v(""),[s,o]=v(""),[l,i]=v(""),[c,d]=v(!1),r=a&&s.length>=8,h=async()=>{d(!0),i("");try{await na(a,s),A(15),E("Password changed"),t()}catch(m){i(m.message)}d(!1)};return e`
    <${M} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!r||c} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${l?e`<span class="err">${l}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${Y} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${m=>n(m.target.value)} /><//>
        <${Y} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${m=>o(m.target.value)} /><//>
      <//>
    </div>`}function Mo(){L(t=>e`<${No} close=${t} />`)}function No({close:t}){let[a,n]=v(""),[s,o]=v(!1),[l,i]=v(""),[c,d]=v(!1),[r,h]=v(null),[m,p]=v(""),[b,$]=v(0),g=$t();K(()=>{r&&setTimeout(()=>g.current?.focus({preventScroll:!0}),350)},[r]);let u=async()=>{let w=et()?.user?.id;ns(),Te(),Je(),Zs(null),Re({wipe:!0}),w&&(ms(w),ia(w,null));try{localStorage.removeItem(`novum.push:${w}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),E("Account deleted")},y=async(w=m)=>{if(!c){d(!0),i("");try{try{await ke()}catch{}await oa(a,w),A(20),await u()}catch(k){d(!1),p(""),i(k.message),k.data?.needsCode&&h(r||{emailHint:"your email"})}}},S=async()=>{if(!(c||!a)){d(!0),i("");try{let w=await Ke(a);if(w.skipped)return d(!1),y("");h({emailHint:w.emailHint}),$(Date.now()),p("")}catch(w){i(w.message)}d(!1)}};return e`
    <${M} title="Delete account" left=${e`<button class="link" onClick=${r?()=>{h(null),i(""),p("")}:t}>${r?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${r?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${r.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Na} email=${r.emailHint} />
          <${os} inputRef=${g} value=${m} onChange=${w=>{i(""),p(w)}} />
          <${is} sentAt=${b} onResend=${async()=>{try{await Ke(a),$(Date.now()),p(""),E("New code sent")}catch(w){i(w.message)}}} />
          ${l&&e`<p class="auth-err center">${l}</p>`}
          <button class="btn btn-danger block" disabled=${m.length!==6||c} onClick=${()=>y()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${D} header="Step 1 of 2 · Your password" footer=${l?e`<span class="err">${l}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${Y} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${w=>{i(""),n(w.target.value)}} onKeyDown=${w=>w.key==="Enter"&&S()} />
            <${Ma} on=${s} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${S}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function Ts(){L(t=>e`<${Fo} close=${t} />`,{tall:!0})}function Fo({close:t}){let a=F(),[n,s]=v(""),[o,l]=v(W()),i=[...a.profile.weights].sort((d,r)=>r.date.localeCompare(d.date)),c=()=>{let d=parseFloat(n);d>20&&d<400&&(A(12),x(r=>{r.profile.weights=r.profile.weights.filter(h=>h.date!==o),r.profile.weights.push({date:o,kg:d})}),s(""),E("Weight logged"))};return e`
    <${M} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D}>
        <${Y} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${Nt(a.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&c()} /><//>
        <${Y} label="Date"><input type="date" value=${o} max=${W()} onInput=${d=>l(d.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log weight</button>
      <${D} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${i.map(d=>e`<div class="row" key=${d.date}>
          <span class="row-main"><span class="row-title">${d.kg.toFixed(1)} kg</span><span class="row-sub">${Z(d.date)}</span></span>
          <span class="row-detail">BMI ${$e(d.kg,a.profile.heightCm).toFixed(1)}</span>
          ${i.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>x(r=>{r.profile.weights=r.profile.weights.filter(h=>h.date!==d.date)})}>${f.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var xo=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let n=Math.floor(a/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let s=Math.floor(n/24);return`${s} day${s===1?"":"s"} ago`};function Io(){L(t=>e`<${qo} close=${t} />`,{tall:!0})}function qo({close:t}){let[a,n]=v(null),[s,o]=v(""),l=async()=>{o("");try{n(await la())}catch(r){o(r.message)}};K(()=>{l()},[]);let i=async r=>{A();try{await ra(r.id),E(`Logged out of ${r.device}`),l()}catch(h){E(h.message)}},c=()=>at({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ca(),E("Other devices logged out"),l()}catch(r){E(r.message)}}}),d=a?a.sessions.filter(r=>!r.current).length:0;return e`
    <${M} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${ge} rows=${2} avatar />`}
      ${a&&e`<${D} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(r=>e`<div class="row" key=${r.id}>
          <span class="row-ic tinted" style="--c:${r.current?N.health:N.settings}">${/iPhone|Android|iPad/.test(r.device)?f.phone():f.laptop()}</span>
          <span class="row-main"><span class="row-title">${r.device}</span>
            <span class="row-sub">${r.current?"This device":`Last active ${xo(r.lastSeen)}`} · since ${Z(new Date(r.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!r.current&&e`<button class="link sm danger" onClick=${()=>i(r)}>Log out</button>`}
        </div>`)}
      <//>
      ${d>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function Lo({s:t,header:a="Notifications"}){let n=t.notifyPrefs,[s,o]=v(_t()),[l,i]=v(!1),[c,d]=v(""),r=$=>x(g=>{g.notifyPrefs={...g.notifyPrefs,...$}}),h=as(),[,m]=v(0);K(()=>{let $=()=>{document.visibilityState==="visible"&&(o(_t()),m(g=>g+1))};return document.addEventListener("visibilitychange",$),()=>document.removeEventListener("visibilitychange",$)},[]);let p=async $=>{if(!l){d(""),i(!0);try{$?(await Ta(),E("Notifications on 🔔")):(await ke(),E("Notifications off"))}catch(g){d(g.message)}o(_t()),i(!1)}},b;return h?Aa()&&!Ca()?b="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":Sa()?Da()==="denied"&&!s.enabled?b=Ea("denied"):b="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":b="This browser doesn’t support push notifications.":b="Notifications aren’t set up on the server yet.",e`<${D} header=${a} footer=${c?e`<span class="err">${c}</span>`:b}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${l&&e`<span class="row-sub">Working…</span>`}</span>
      ${h?e`<${st} on=${s.enabled} label="Notifications" onChange=${p} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${xa()&&e`<${B} icon=${f.phone()} tint=${N.tools} title=${Fa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ia} />`}
    ${s.enabled&&h&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${st} on=${n.milestones} label="Milestones" onChange=${$=>r({milestones:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&e`<input type="time" class="time-in" value=${n.checkinAt} onChange=${$=>$.target.value&&r({checkinAt:$.target.value})} />`}
        <${st} on=${n.checkin} label="Check-in reminder" onChange=${$=>r({checkin:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&e`<input type="time" class="time-in" value=${n.habitsAt} onChange=${$=>$.target.value&&r({habitsAt:$.target.value})} />`}
        <${st} on=${n.habits} label="Habit nudges" onChange=${$=>r({habits:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&e`<input type="time" class="time-in" value=${n.recapAt} onChange=${$=>$.target.value&&r({recapAt:$.target.value})} />`}
        <${st} on=${n.recap} label="Weekly recap" onChange=${$=>r({recap:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${st} on=${n.buddies} label="Buddy notifications" onChange=${$=>r({buddies:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${st} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${$=>r({nudges:$})} />
      </div>`}
  <//>`}function xl({s:t}){let[a,n]=v("active"),o=t.goals.map(l=>({g:l,p:yt(l,t)})).filter(({p:l})=>a==="done"?l.pct>=1:a==="active"?l.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Rt}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${ba} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Rt}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>Ms()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${z} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${n} /></div>
      ${o.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Et.map(l=>{let i=o.filter(({g:c})=>c.category===l.id);return i.length?e`<${D} key=${l.id} header=${l.label}>
          ${i.map(({g:c,p:d})=>e`<${Bo} key=${c.id} g=${c} p=${d} />`)}
        <//>`:null})}`}`}function Bo({g:t,p:a}){let n=(t.ticks||[]).includes(W());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>gn(t.id)}>
    <${zt} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${wt} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Ge(t)?`Counts from ${Z(he(t).start,{day:"numeric",month:"short"})}`:a.label} · ${es(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),It(t.id)}}>${f.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${f.chevron()}</span>`}
  </div>`}function gn(t){L(a=>e`<${Oo} id=${t} close=${a} />`,{tall:!0})}function Oo({id:t,close:a}){let n=F(),s=n.goals.find(p=>p.id===t),[o,l]=v("");if(!s)return e`<${M} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let i=yt(s,n),c=Ls(s.category),d=W(),r=()=>at({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),x(p=>{p.goals=p.goals.filter(b=>b.id!==t)}),E("Goal deleted")}}),h=()=>{let p=parseFloat(o);Number.isNaN(p)||(A(12),x(b=>{let $=b.goals.find(g=>g.id===t);$.entries=[...$.entries||[],{id:rt(),date:d,value:p}]}),l(""))},m=null;if(s.type==="habit"){let p=(s.ticks||[]).includes(d),b=Ft(s),$=Js(s),g=$.filter(w=>w.done).length,u=Pe(new Date),y=Array.from({length:12},(w,k)=>lt(u,-7*(11-k))),S=new Set(s.ticks||[]);m=e`
      <button class="btn block big ${p?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>It(t)}>
        ${p?e`${f.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${b.value}</b><span>${b.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${Vs(s)}</b><span>best streak</span></div>`:e`<div><b>${g}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${$.map((w,k)=>e`<button class="wd ${w.done?"on":""} ${w.key===d?"today":""}" style="--c:${s.color}"
          disabled=${w.key>d} onClick=${()=>It(t,w.key)}><span>${"MTWTFSS"[k]}</span><i>${w.done?f.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${y.map(w=>e`<div class="heat-col">${Array.from({length:7},(k,I)=>{let P=W(lt(w,I));return e`<i class="${S.has(P)?"on":""} ${P>d?"future":""}" title=${Z(P)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")m=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${Z(he(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")m=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${Ts}>Log weight</button>`;else if(s.type==="numeric"){let p=[...s.entries||[]].reverse();m=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${o} onInput=${b=>l(b.target.value)} onKeyDown=${b=>b.key==="Enter"&&h()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${h}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${p.length>0&&e`<${D} header="History">
        ${p.slice(0,30).map(b=>e`<div class="row" key=${b.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${b.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${Z(b.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>x($=>{let g=$.goals.find(u=>u.id===t);g.entries=g.entries.filter(u=>u.id!==b.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let p=n.quits.find(b=>b.id===s.quitId)||n.quits[0];m=e`<div class="card pad info">${p.emoji} Linked to your ${p.label.toLowerCase()} counter. Every day you stay ${p.label.toLowerCase()}-free ${s.period==="2027"?`from ${Z(Xs(s,p))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else m=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{A(15),x(p=>{let b=p.goals.find($=>$.id===t);b.done=!b.done,b.doneDate=b.done?d:null}),s.done||E("Milestone complete 🎉")}}>
      ${s.done?e`${f.check()} Completed`:"Mark as complete"}</button>`;return e`
    <${M} left=${e`<button class="link" onClick=${()=>Ms(s)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${zt} pct=${i.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${wt} g=${s} /></span><b>${Math.round(i.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${i.label} <span class="muted">${i.sub}</span></div>
        ${Ge(s)&&e`<div class="dh-note">Counts from ${Z(he(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${ye(s)}</span><span class="chip">${es(s)}</span></div>
      </div>
      ${m}
      <button class="btn btn-plain danger block mt16" onClick=${r}>Delete goal</button>
    </div>`}function Ms(t){L(a=>e`<${Po} goal=${t} close=${a} />`,{tall:!0})}function Po({goal:t={},close:a}){let n=!!t.id,[s,o]=v(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:F().quits[0]?.id||"",...t})),l=p=>o(b=>({...b,...p})),i=F(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",d=p=>l(p==="money"?{auto:"",unit:"£",mode:"sum"}:p==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(Nt(i.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:p,unit:s.auto||s.unit==="£"?"":s.unit}),r=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),h=s.name.trim()&&r&&(s.period==="2027"||s.end),m=()=>{if(!h)return;A(15);let p={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};x(b=>{if(n){let $=b.goals.findIndex(g=>g.id===t.id);$>=0&&(b.goals[$]={...b.goals[$],...p})}else b.goals.push({ticks:[],entries:[],...p,id:rt(),start:W(),createdAt:new Date().toISOString()})}),a(),E(n?"Goal updated":"Goal added")};return e`
    <${M} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!h} onClick=${m}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${wt} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${p=>l({name:p.target.value})} maxlength="60" />
      </div>

      <${D} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${Ya.map(p=>e`<button key=${p.k} class="gi-btn ${Qt(s)?.k===p.k?"on":""}" aria-label=${p.l} aria-pressed=${Qt(s)?.k===p.k} onClick=${()=>{A(),l({icon:p.k,emoji:p.e})}}>${p.s()}</button>`)}</div>
      <//>
      <${D} header="Colour">
        <div class="swatches">${Bs.map(p=>e`<button class="sw ${s.color===p?"on":""}" style="--c:${p}" aria-label=${p} onClick=${()=>{A(),l({color:p})}}></button>`)}</div>
      <//>
      <${D} header="Category">
        <div class="chip-row">${Et.map(p=>e`<button class="chip big ${s.category===p.id?"on":""}" style="--c:${p.color}" onClick=${()=>{A(),l({category:p.id})}}>${p.label}</button>`)}</div>
      <//>

      <${D} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${z} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...F().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${p=>l({type:p})} /></div>
        ${s.type==="habit"&&e`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{A(),l({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{A(),l({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&e`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&e`<input type="time" class="time-in" value=${s.remindAt} onChange=${p=>p.target.value&&l({remindAt:p.target.value})} />`}
          <${st} on=${!!s.remindAt} label="Reminder" onChange=${p=>l({remindAt:p?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&e`
          <div class="pad"><${z} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${d} /></div>
          ${!s.auto&&c!=="money"&&e`<${Y} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${p=>l({unit:p.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${Y} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${p=>l({startValue:p.target.value})} /><//>`}
          <${Y} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${p=>l({target:p.target.value})} /><//>
`}
        ${s.type==="quit"&&e`<div class="pad"><${z} options=${i.quits.map(p=>({value:p.id,label:`${p.emoji} ${p.label}`}))} value=${s.quitId} onChange=${p=>l({quitId:p})} /></div>`}
      <//>

      <${D} header="Deadline">
        <div class="pad"><${z} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${p=>l({period:p})} /></div>
        ${s.period==="date"&&e`<${Y} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${p=>l({end:p.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!h} onClick=${m}>${n?"Save changes":"Add goal"}</button>
    </div>`}function Rt(){L(t=>e`<${Ro} close=${t} />`,{tall:!0})}function Ro({close:t}){let a=F(),n=Math.ceil((xt-Date.now())/H),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),o=c=>{A(15),x(d=>d.goals.push({ticks:[],entries:[],...c.make(d),preset:c.key,id:rt(),start:W(),createdAt:new Date().toISOString()})),E("Added to your goals")},l=c=>{let d=F().goals.find(h=>h.preset===c.key);if(!d)return;let r=()=>{A(10),x(h=>{h.goals=h.goals.filter(m=>m.preset!==c.key)}),E("Removed from your goals")};(d.ticks||[]).length||(d.entries||[]).length||d.done?at({title:"Remove goal",text:`Remove “${d.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:r}):r()},i=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${M} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Et.map(c=>{let d=[...Os(a),...Ps].filter(r=>r.make(a).category===c.id);return d.length?e`<${D} key=${c.id} header=${c.label}>
          ${d.map(r=>{let h=r.make(a),m=s.has(r.key),p=a.goals.find(b=>b.preset===r.key);return e`<div class="row tap" key=${r.key} role="button" onClick=${()=>p?gn(p.id):Ms({...h,preset:r.key})}>
              <span class="row-ic tinted" style=${`--c:${h.color}`}><${wt} g=${h} /></span>
              <span class="row-main"><span class="row-title">${h.name}</span><span class="row-sub">${i(h)}</span></span>
              <button class="add-pill ${m?"on":""}" aria-pressed=${m} aria-label=${m?`Remove ${h.name}`:`Add ${h.name}`}
                onClick=${b=>{b.stopPropagation(),m?l(r):o(r)}}>${m?f.check():f.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Wo=ht(()=>import("./c-4NJM2GXC.js"),"openRecap");function Gl({s:t,go:a}){let[n,s]=v(30),o=Date.now(),l=t.goals.filter(C=>C.period==="2027"),i=Et.map(C=>{let q=l.filter(J=>J.category===C.id);return q.length?{...C,pct:q.reduce((J,ot)=>J+yt(ot,t).pct,0)/q.length,n:q.length}:null}).filter(Boolean),c=l.length?l.reduce((C,q)=>C+yt(q,t).pct,0)/l.length:0,d=xt.getTime(),r=o>=d?Math.min(365,Math.floor((o-d)/H)+1):0,h=Math.ceil((d-o)/H),p=t.goals.map(C=>yt(C,t)).filter(C=>C.pct>=1).length,b=t.goals.filter(C=>C.type==="habit").reduce((C,q)=>Math.max(C,Ft(q).value),0),$=t.quits.reduce((C,q)=>C+V(q,R(q,o)),0),g=Array.from({length:n},(C,q)=>W(lt(new Date,q-n+1))),u=g.map(C=>t.checkins[C]?.mood??null),y=t.quits.map(C=>({name:C.label,color:C.color,values:g.map(q=>t.checkins[q]?.[C.id]??null)})),S=(()=>{let C=Object.keys(t.checkins).sort().filter(T=>t.quits.some(U=>t.checkins[T][U.id]!=null));if(C.length<6)return null;let q=T=>{let U=T.flatMap(pt=>t.quits.map(it=>t.checkins[pt][it.id]).filter(it=>it!=null));return U.reduce((pt,it)=>pt+it,0)/U.length},J=Math.min(7,Math.floor(C.length/2)),ot=q(C.slice(0,J)),ft=q(C.slice(-J));if(ot===0)return null;let Ct=Math.round((ft-ot)/ot*100);return Ct<0?`Cravings are down ${-Ct}% compared with your first check-ins.`:Ct>0?`Cravings are up ${Ct}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),w={};t.cravings.forEach(C=>(C.triggers||[]).forEach(q=>{w[q]=(w[q]||0)+1}));let k=Object.entries(w).sort((C,q)=>q[1]-C[1]).slice(0,6),I=Array(24).fill(0);t.cravings.forEach(C=>{I[new Date(C.t).getHours()]++});let P=I.indexOf(Math.max(...I)),Wt=`${X(P)}:00–${X((P+1)%24)}:00`,gt=new Set([...Object.keys(t.checkins),...t.goals.flatMap(C=>C.ticks||[])]),O=Array.from({length:12},(C,q)=>{let J=new Date(2027,q+1,0).getDate(),ot=0;for(let ft=1;ft<=J;ft++)gt.has(`2027-${X(q+1)}-${X(ft)}`)&&ot++;return{m:q,pct:ot/J,future:new Date(2027,q,1)>o}});return e`<${kt} title="Progress">
    <${Ha} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${Wo}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>`}
    <section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        ${l.length?e`
          <div class="glance-top">
            <${ha} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(C=>({pct:C.pct,color:C.color}))}>
              <div class="gl-c"><b>${Math.round(c*100)}%</b><span>overall</span></div>
            <//>
            <div class="gl-legend">${i.map(C=>e`<div class="gl-li"><i style="background:${C.color}"></i><span>${C.label}</span><b>${Math.round(C.pct*100)}%</b></div>`)}</div>
          </div>`:e`<div class="glance-empty"><p>Add goals for 2027 to see all your rings here.</p><button class="btn btn-primary sm" onClick=${Rt}>New Year ideas</button></div>`}
        <div class="year-bar">
          <div class="yb-t"><span>${r?`Day ${r} of 365`:`2027 starts in ${h} day${h===1?"":"s"}`}</span><span>${Math.round(r/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${r/365*100}%"></i></div>
        </div>
        <div class="months">${O.map(C=>e`<div class="mo ${C.future?"future":""}" title=${`${Math.round(C.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(C.future?0:4,C.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[C.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>

    <${Yo} items=${[...t.quits.map(C=>({k:C.id,e:C.emoji,c:C.color,l:`${C.label}-free`,v:Math.floor(R(C,o)/H),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:G($,0),u:"so far"}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length,u:"logged"},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length,u:"logged"},{k:"goals",i:"target",c:"#FF375F",l:"Goals",v:`${p}/${t.goals.length}`,u:"complete"},{k:"streak",i:"flame",c:"#FF9F0A",l:"Best streak",v:b,u:"on a habit"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(C=>C.beaten).length,u:"with SOS"},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"SOS time",v:Math.round(t.cravings.reduce((C,q)=>C+(q.secs||0),0)/60),u:"minutes ridden out"}]:[]]} />

    <${Ga} s=${t} />

    <div class="pad-x mt16"><${z} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${n} onChange=${s} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Xe} keys=${g} series=${[{name:"Mood",color:"#5AC8FA",values:u}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${C=>Yt[Math.round(C)-1]?.e??C} height=${170} />
      </div>
    </section>

    ${y.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${y.length>1&&e`<${ma} series=${y} />`}
        <${Xe} keys=${g} series=${y} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${S&&e`<p class="insight">${S}</p>`}
      </div>
    </section>`}

    <${Go} s=${t} />
  <//>`}var vn=!1,fn=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Qt({icon:t.i})?.s():t.e}</span>`,jo=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${fn} x=${t} /><span class="st-t"><b>${t.v}</b><small>${t.l} · ${t.u}</small></span></div>`;function Yo({items:t}){let[a,n]=v(vn),s=t.slice(0,3),o=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{o.length&&(A(),vn=!a,n(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&e`<span class="st-more">${a?"Show less":`${o.length} more`}<span class="st-chev">${f.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(i=>e`<span key=${i.k} class="st-big"><${fn} x=${i} /><b>${i.v}</b><small>${i.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${o.map((i,c)=>e`<${jo} key=${i.k} x=${i} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var Ns=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],Fs=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Go({s:t}){let a=[...t.cravings.map($=>new Date($.t)),...t.quits.flatMap($=>($.resets||[]).map(g=>Ht(g.to)))],n=Array.from({length:7},()=>Array(6).fill(0));a.forEach($=>{n[($.getDay()+6)%7][Math.floor($.getHours()/4)]++});let s=Math.max(1,...n.flat()),o=null;n.forEach(($,g)=>$.forEach((u,y)=>{u&&(!o||u>o.n)&&(o={n:u,w:g,b:y})}));let l={};t.cravings.forEach($=>($.triggers||[]).forEach(g=>{l[g]=(l[g]||0)+1})),t.quits.forEach($=>($.resets||[]).forEach(g=>(g.triggers||[]).forEach(u=>{l[u]=(l[u]||0)+1})));let i=Object.entries(l).sort(($,g)=>g[1]-$[1]).slice(0,6),c=ss.map(()=>[]);Object.values(t.checkins).forEach($=>{if(!$.sleep)return;let g=t.quits.map(u=>$[u.id]).filter(u=>typeof u=="number");g.length&&c[$.sleep-1].push(g.reduce((u,y)=>u+y,0)/g.length)});let d=c.map($=>$.length?$.reduce((g,u)=>g+u,0)/$.length:null),r=[...c[0],...c[1]],h=[...c[3],...c[4]],m=$=>$.reduce((g,u)=>g+u,0)/$.length,p=r.length>=2&&h.length>=2?`After good sleep your cravings average ${m(h).toFixed(1)}/10, against ${m(r).toFixed(1)}/10 after a bad night.`:null,b=d.filter($=>$!=null).length>=2;return a.length<3&&!i.length&&!b?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${Ns.map($=>e`<span class="heat-h" key=${$}>${$}</span>`)}
          ${n.map(($,g)=>e`<span class="heat-w" key=${"w"+g}>${Fs[g]}</span>${$.map((u,y)=>e`<i key=${g+"-"+y} title=${`${Fs[g]} ${Ns[y]}: ${u}`}
            style=${`--a:${u?.18+u/s*.82:0}`} class=${u?"on":""}>${u||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${Fs[o.w]} ${Ns[o.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${i.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${i.map(([$,g])=>e`<div class="bar-row" key=${$}>
          <span class="bar-l">${$}</span>
          <span class="bar-t"><i style="width:${g/i[0][1]*100}%"></i></span>
          <b>${g}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${b&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card pad bars">
        ${ss.map(($,g)=>d[g]!=null&&e`<div class="bar-row" key=${$}>
          <span class="bar-l">${$} sleep</span>
          <span class="bar-t"><i style="width:${d[g]/10*100}%;background:#BF5AF2"></i></span>
          <b>${d[g].toFixed(1)}</b>
        </div>`)}
        <p class="tiny muted">${p||"Average craving (out of 10) on days after each kind of night. Keep logging sleep to see a pattern."}</p>
      </div>
    </section>`}`}export{Ko as a,Te as b,ti as c,ei as d,te as e,si as f,ln as g,ii as h,se as i,Gl as j,ki as k,ae as l,Sl as m,xl as n,Ms as o,tl as p};
