import{A as Jt,B as Ct,a as ya,b as ka,c as wa,d as as,e as Sa,f as Ca,g as Aa,h as Da,i as Ea,j as Vt,l as Ta,m as we,o as ns,p as xa,q as Fa,u as Ia,w as qa,z as Ya}from"./c-6WWNJQMU.js";import{f as Ga}from"./c-WBA475PG.js";import{d as Ha}from"./c-IAFOWW57.js";import{a as ls,e as La,g as Ba,h as Oa,i as bt,m as Pa,n as Ra,o as rs,p as Ot,q as Ae,u as Wa,v as ja}from"./c-IR7PMMDF.js";import{a as K,b as tt,c as qt,d as ut,e as Ze,f as ts,g as Lt,h as ye,i as ga,j as fa,k as es,l as ke,m as Bt,n as at,p as ss}from"./c-EFJX4U6Q.js";import{d as Se,j as Ce}from"./c-SJUV5H3X.js";import{c as Ma,d as os,e as is,f as Na}from"./c-AAJF4QMY.js";import{$ as ge,A as ra,B as ca,E as _e,G as da,W as Qe,aa as ua,ba as pa,c as et,d as Zs,ea as Ue,f as Ke,fa as $a,ga as Ve,i as ta,j as ea,p as sa,q as aa,r as ve,s as na,t as ze,u as oa,y as ia,z as la}from"./c-YJQ2UKYE.js";import{$ as zs,A as js,Ba as wt,Ca as ha,D as pe,Da as I,E as Ys,Ea as Ut,F as Pe,G as yt,Ga as M,H as W,Ha as St,I as zt,Ia as _,J as _t,Ja as st,K as Qt,Ka as D,L as lt,La as B,M as Gs,Ma as G,N as Re,Na as Xe,O as J,Oa as ma,P as Y,Pa as ba,Q as rt,Qa as E,R as Hs,Ra as fe,S as x,Sa as va,T as xt,Ta as mt,V as We,W as F,X as $e,_ as Ks,aa as X,b as g,ba as R,c as H,ca as V,d as Fs,da as je,e as ht,ea as he,f as e,fa as _s,ga as Qs,h as de,i as ue,ia as Us,j as Tt,k as Is,ka as Ft,l as qs,la as Ye,m as ct,ma as me,n as Mt,na as Ge,o as Ls,oa as be,p as Bs,pa as It,q as Os,qa as Vs,r as Ps,ra as Js,s as dt,sa as kt,t as Rs,ta as Xs,u as Ws,v as Kt,va as He,w as Oe,wa as Je,xa as C,y as Nt,ya as z,za as f}from"./c-NX6V23XD.js";var ps=t=>`novum.sync:${t}`,us=new Set,Xt={state:"idle",at:0,error:""},Pt=null,Te=null,cs=!1,De=!1,Ee=null,$s=()=>{try{return JSON.parse(localStorage.getItem(ps(Pt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},hs=t=>{try{localStorage.setItem(ps(Pt),JSON.stringify(t))}catch{}},ds=t=>{Xt={...Xt,...t},us.forEach(a=>a(Xt))},za=()=>Xt,_a=t=>(us.add(t),()=>us.delete(t));async function Ka(t){let a=await Ke("PUT","/data",{data:x(),baseVersion:t.version});hs({version:a.version,dirty:!1})}async function nt(){if(!(!Pt||!et())){if(cs){De=!0;return}cs=!0,ds({state:"syncing"});try{let t=$s(),a=await Ke("GET","/data");if(a.version>t.version){let n=x();!t.dirty||(a.data?.savedAt||0)>=(n.savedAt||0)?($e(a.data,{remote:!0}),t={version:a.version,dirty:!1},hs(t)):(t={version:a.version,dirty:!0},await Ka(t))}else(t.dirty||a.version===0)&&await Ka({...t,version:a.version});ds({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?De=!0:ds({state:t.offline?"offline":"error",error:t.message})}finally{cs=!1,De&&(De=!1,setTimeout(nt,300))}}}var Qa=()=>{document.visibilityState==="visible"&&nt()};function _o(t){return Me(),Pt=t,Ee=xt((a,n)=>{if(n.remote)return;let s=$s();s.dirty||hs({...s,dirty:!0}),clearTimeout(Te),Te=setTimeout(nt,2e3)}),window.addEventListener("online",nt),document.addEventListener("visibilitychange",Qa),nt()}function Me(){Ee&&Ee(),Ee=null,clearTimeout(Te),window.removeEventListener("online",nt),document.removeEventListener("visibilitychange",Qa),Pt=null,Xt={state:"idle",at:0,error:""}}async function Ua(){clearTimeout(Te),Pt&&$s().dirty&&await nt()}function ms(t){try{localStorage.removeItem(ps(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var fs=()=>{let t=et()?.user?.id;return t?`novum.activity.${t}`:""};function yn(){try{let t=JSON.parse(localStorage.getItem(fs())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function tn(t){try{fs()&&localStorage.setItem(fs(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var en=()=>{let t=yn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},j=en(),te=new Set,se=0,Zt=null,Ne=new Set,Wt=()=>Ne.forEach(t=>t(j));function pt(){return Zt||(j={...j,refreshing:!0},Wt(),Zt=(async()=>{try{let t=await ge(),a=t.items.filter(n=>!te.has(n.id));j={...t,items:a,unread:a.filter(n=>!n.read).length,loaded:!0,error:""},se=Date.now(),tn(j)}catch(t){j={...j,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return j={...j,refreshing:!1},Zt=null,Wt(),j})(),Zt)}function si(){j={items:[],unread:0,loaded:!1},se=0,Rt=null,Wt()}function ai(){j=en(),se=0,Rt=null,Wt()}var sn=45e3,Fe=null,an=()=>{document.visibilityState==="visible"&&Date.now()-se>5e3&&pt()};function kn(){Fe||(Fe=setInterval(()=>{document.visibilityState==="visible"&&pt()},sn),document.addEventListener("visibilitychange",an))}function wn(){clearInterval(Fe),Fe=null,document.removeEventListener("visibilitychange",an)}function ae(){let[t,a]=g(j);return H(()=>(Ne.add(a),kn(),Date.now()-se>sn&&pt(),()=>{Ne.delete(a),Ne.size||wn()}),[]),t}var Rt=null,ys=!1;function ni(){let t=ae(),[a,n]=g(null);if(H(()=>{if(!t.loaded||t.error)return;if(Rt===null){Rt=new Set(t.items.map(l=>l.id));return}let i=t.items.filter(l=>!Rt.has(l.id)&&!l.read);t.items.forEach(l=>Rt.add(l.id)),i.length&&!ys&&(C(12),n({x:i[0],more:i.length-1,at:Date.now()}))},[t.items]),H(()=>{if(!a)return;let i=setTimeout(()=>n(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:o}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{C(),n(null),ln()}}>
    <${bt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${on(s)}${o>0&&e` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),n(null)}}>✕</span>
  </button>`}function nn(){let t=ae();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${ln}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var bs=(t,a)=>{let n=Math.floor((a-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let s=Math.floor(n/60);if(s<24)return`${s}h ago`;let o=Math.floor(s/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Sn={kind:"water",e:"💧",l:"Watered your garden"},ws=t=>t.data?.kind==="water"?Sn:Nt.find(a=>a.kind===t.data?.kind)||Nt[0],ks={cheer:{c:"#FF375F",f:"cheers"},buddy_request:{e:"🤝",c:"#3B9BFF",f:"requests"},buddy_accepted:{e:"🤝",c:"#30D158",f:"requests"},follow:{e:"👤",c:"#BF5AF2",f:"requests"},follow_request:{e:"👤",c:"#BF5AF2",f:"requests"},follow_accepted:{e:"✓",c:"#30D158",f:"requests"},sos:{e:"🫁",c:"#64D2FF",f:"buddies"},milestone:{e:"🎉",c:"#FFD60A",f:"buddies"}},Cn=t=>t.kind==="cheer"?ws(t).e:t.kind==="milestone"&&t.data?.emoji==="💷"?"💷":ks[t.kind]?.e||"🔔";function on(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let n=ws(t);return e`${a} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function An(t){let a=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Dn(t,a){let n=new Date(a);n.setHours(0,0,0,0);let s=n.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var En={cheer:1,follow:1};function Tn(t,a){let n=[];for(let s of t){let o=Dn(s.at,a);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(s)}for(let s of n){let o=[],i={};for(let l of s.rows)En[l.kind]&&s.rows.filter(c=>c.kind===l.kind).length>=2?(i[l.kind]||(i[l.kind]={group:!0,kind:l.kind,id:`g:${s.b}:${l.kind}`,items:[],at:l.at},o.push(i[l.kind])),i[l.kind].items.push(l)):o.push(l);s.rows=o}return n}var Mn=t=>t.filter(a=>!a.read).length;function ee(t){j={...j,items:t,unread:Mn(t)},tn(j),Wt()}var Va=4500;function xe(t,a){let n=j.items.filter(l=>t.includes(l.id));if(!n.length)return;t.forEach(l=>te.add(l)),ee(j.items.filter(l=>!t.includes(l.id)));let s=!1,o=!j.items.length&&t.length>1,i=Math.max(...n.map(l=>l.at));E(a,{ms:Va,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(l=>te.delete(l)),ee([...j.items,...n].sort((l,c)=>c.at-l.at))}}}),setTimeout(async()=>{if(!s){try{await(o?Ue(null,i):Promise.all(t.map(l=>Ue(l))))}catch(l){t.forEach(c=>te.delete(c)),ee([...j.items,...n].sort((c,d)=>d.at-c.at)),E(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>te.delete(l))}},Va+200)}function Nn(){at({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{C(15),xe(j.items.map(t=>t.id),"All cleared")}})}async function vs(t){let a=j.items.filter(s=>t.includes(s.id));if(!a.length)return;let n=a.every(s=>s.read);C(10),ee(j.items.map(s=>t.includes(s.id)?{...s,read:!n}:s));try{await Promise.all(t.map(s=>pa(s,n)))}catch(s){ee(j.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),E(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Ja=88;function gs({onClear:t,onToggle:a,unread:n,children:s}){let[o,i]=g(0),[l,c]=g(!1),[d,r]=g(!1),h=ht(null),m=ht(0),p=A=>{m.current=A,i(A)},v=()=>{C(12),r(!0),setTimeout(t,260)},$=()=>{p(0),a()},b=A=>{let w=A.touches[0];h.current={x:w.clientX,y:w.clientY,base:m.current,dir:null}},u=A=>{let w=h.current;if(!w)return;let y=A.touches[0],q=y.clientX-w.x,P=y.clientY-w.y;w.dir||(Math.abs(q)>8&&Math.abs(q)>Math.abs(P)?(w.dir="h",c(!0)):Math.abs(P)>8&&(w.dir="v")),w.dir==="h"&&p(Math.max(-220,Math.min(140,w.base+q)))},k=()=>{let A=h.current;h.current=null,c(!1),!(!A||A.dir!=="h")&&(m.current>70?$():m.current<-160?v():p(m.current<-Ja/2?-Ja:0))};return e`<div class="act-swipe ${d?"gone":""} ${o<0||l?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${v}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${d?-420:o}px)`}
      onTouchStart=${b} onTouchMove=${u} onTouchEnd=${k} onTouchCancel=${k}
      onClickCapture=${A=>{m.current&&(A.stopPropagation(),A.preventDefault(),p(0))}}>
      ${s}
    </div>
  </div>`}var Xa=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function ln(){I(t=>e`<${xn} close=${t} />`,{tall:!0})}function xn({close:t}){let a=ae(),n=z(6e4),[s,o]=g({}),[i,l]=g("all"),[c,d]=g({});H(()=>(ys=!0,()=>{ys=!1}),[]),H(()=>{pt().then(u=>{u.unread&&ua().then(()=>{j={...j,unread:0},Wt()}).catch(()=>{})})},[]);let r=async(u,k,A)=>{C(10);try{await k(),o(w=>({...w,[u.id]:A})),E(A),Ot()}catch(w){E(w.message),w.queued&&o(y=>({...y,[u.id]:"Will send when you’re back online"}))}},h=a.items.filter(u=>i==="all"||ks[u.kind]?.f===i),m=Tn(h,n),p=u=>s[u.id]?e`<div class="act-done">✓ ${s[u.id]}</div>`:u.kind==="sos"&&u.who.buddy?e`<${ls} who=${u.who} small class="act-cheers"
        onSent=${(k,A)=>o(w=>({...w,[u.id]:A?"Will send when you’re back online":`Sent ${k.e} ${k.l.toLowerCase()}`}))} />`:u.kind==="cheer"&&u.who.buddy?e`<button class="act-chip" onClick=${()=>r(u,()=>da(u.who.username,"heart"),`Sent 💙 back to ${u.who.firstName}`)}>💙 Send one back</button>`:u.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(u,()=>_e(u.who.username,!0),`You and ${u.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(u,()=>_e(u.who.username,!1),"Declined")}>Decline</button></div>`:u.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(u,()=>Qe(u.who.username,!0),`${u.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(u,()=>Qe(u.who.username,!1),"Declined")}>Decline</button></div>`:null,v=u=>e`<div class="act-item ${u.read?"":"new"} ${u.kind==="sos"?"act-sos":""}">
    <button class="act-av" aria-label=${`Open ${u.who.firstName}’s profile`} onClick=${()=>rs(u.who.username)}>
      <${bt} a=${u.who.avatar} name=${u.who.firstName} size=${44} />
      <i class="act-kind" style=${`background:${ks[u.kind]?.c||"#3B9BFF"}`} aria-hidden="true">${Cn(u)}</i>
    </button>
    <div class="act-main">
      <div class="act-t">${on(u)}</div>
      <div class="act-when">${bs(u.at,n)}</div>
      ${p(u)}
    </div>
    ${!u.read&&e`<i class="act-dot" aria-label="New"></i>`}
  </div>`,$=u=>{let k=u.data?.emoji==="💷";return e`<div class="act-ms-card ${k?"money":""} ${u.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${u.who.firstName}’s profile`} onClick=${()=>rs(u.who.username)}><${bt} a=${u.who.avatar} name=${u.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${u.who.firstName}</b> hit a milestone · ${bs(u.at,n)}</span>
        ${!u.read&&e`<i class="act-dot static" aria-label="New"></i>`}
      </div>
      <div class="ms-big">${k?"💷":"🎉"} ${u.data.label}</div>
      <div class="ms-sub">${u.data.quit}</div>
      ${s[u.id]?e`<div class="act-done">✓ ${s[u.id]}</div>`:u.who.buddy&&e`<${ls} who=${u.who} small class="ms-cheers"
          onSent=${(A,w)=>o(y=>({...y,[u.id]:w?"Will send when you’re back online":`Sent ${A.e} ${A.l.toLowerCase()}`}))} />`}
    </div>`},b=u=>{let k=c[u.id],A=u.items.some(y=>!y.read),w=[...new Set(u.items.map(y=>u.kind==="cheer"?ws(y).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${A?"new":""}" aria-expanded=${!!k} onClick=${()=>{C(),d(y=>({...y,[u.id]:!y[u.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(u.items.map(y=>[y.who.username,y])).values()].slice(0,3).map((y,q)=>e`<span class="stack-av" key=${y.id} style=${`z-index:${3-q}`}><${bt} a=${y.who.avatar} name=${y.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${An(u.items)} ${u.kind==="cheer"?e`sent you ${u.items.length} cheers ${w}`:e`started following you`}</span>
          <span class="act-when">${bs(u.items[0].at,n)} · ${k?"Hide":"Show all"}</span>
        </span>
        ${A&&e`<i class="act-dot" aria-label="New"></i>`}
      </button>
      ${k&&e`<div class="stack-list">${u.items.map(y=>e`<${gs} key=${y.id} unread=${!y.read} onClear=${()=>xe([y.id],"Cleared")} onToggle=${()=>vs([y.id])}>${v(y)}<//>`)}</div>`}
    </div>`};return e`
    <${M} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${Nn}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${_} small options=${Xa} value=${i} onChange=${l} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span>📡 ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{C(),pt()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">📡</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{C(),pt()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">🔔</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:h.length===0?e`<div class="act-empty sm"><b>Nothing here</b><p class="muted">No ${Xa.find(u=>u.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:m.map(u=>e`<section class="act-group" key=${u.b}>
          <h3 class="act-gh">${u.b}</h3>
          <div class="act-card">
            ${u.rows.map(k=>k.group?e`<${gs} key=${k.id} unread=${k.items.some(A=>!A.read)} onClear=${()=>xe(k.items.map(A=>A.id),`Cleared ${k.items.length}`)} onToggle=${()=>vs(k.items.map(A=>A.id))}>${b(k)}<//>`:e`<${gs} key=${k.id} unread=${!k.read} onClear=${()=>xe([k.id],"Cleared")} onToggle=${()=>vs([k.id])}>${k.kind==="milestone"?$(k):v(k)}<//>`)}
          </div>
        </section>`):e`<${fe} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var ne=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"progress",e:"📈",t:"Progress",d:"Rings, charts and your check-in calendar, so you can see how far you’ve come."},{tab:"profile",e:"🤝",t:"Profile",d:"Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],Ss=new Set,Cs=!1;function rn(){Cs=!0,Ss.forEach(t=>t(!0))}function ri({s:t,go:a}){let[n,s]=g(!t.tourDone||Cs),[o,i]=g(0),[l,c]=g(null);if(H(()=>{let p=v=>{i(0),s(v)};return Ss.add(p),()=>Ss.delete(p)},[]),H(()=>{n&&a(ne[o].tab,{quiet:!0})},[n,o]),Fs(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let p=()=>{let v=document.querySelectorAll(".tabbar .tab")[o];if(v){let $=v.getBoundingClientRect();c($.left+$.width/2)}};return p(),window.addEventListener("resize",p),()=>{window.removeEventListener("resize",p),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let d=ne[o],r=o===ne.length-1,h=()=>{C(15),Cs=!1,s(!1),a("home",{quiet:!0}),x().tourDone||F(p=>{p.tourDone=!0})},m=()=>{C(),r?h():i(o+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${m}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${d.e}</span><span class="tour-step">${o+1} of ${ne.length}</span>
        ${!r&&e`<button class="link sm tour-skip" onClick=${h}>Skip</button>`}</div>
      <h3 class="tour-t">${d.t}</h3>
      <p class="tour-d">${d.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${ne.map((p,v)=>e`<i class=${v===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&e`<button class="btn btn-plain sm" onClick=${()=>{C(),i(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${m}>${r?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&e`<i class="tour-arrow" key=${"a"+o} style=${`left:${l}px`}></i>`}
  </div>`}var cn=t=>zt(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function oe(){C(),I(t=>e`<${Fn} close=${t} />`,{tall:!0})}function Fn({close:t}){let[a,n]=g(x()),s=()=>n(x()),o=W(),i=a.events.filter(c=>c.date>=o&&!c.outcome).sort((c,d)=>c.date.localeCompare(d.date)),l=dt.filter(c=>a.plans[c]);return e`
    <${M} title="Plan ahead" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${D} header="Tough days coming up" footer="Novum reminds you the evening before and on the morning, then asks how it went.">
        ${i.map(c=>e`<${B} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===o?"Today":cn(c.date)} chevron
          onClick=${()=>Ie(c,s)} />`)}
        <${B} icon=${f.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>Ie(null,s)} />
      <//>
      <${D} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${l.map(c=>e`<${B} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${a.plans[c]}`} chevron onClick=${()=>As(c,s)} />`)}
        ${dt.filter(c=>!a.plans[c]).length>0&&e`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${dt.filter(c=>!a.plans[c]).map(c=>e`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>As(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function As(t,a){I(n=>e`<${In} trigger=${t} close=${()=>{n(),a?.()}} />`)}function In({trigger:t,close:a}){let[n,s]=g(x().plans[t]||""),o=()=>{C(12),F(i=>{i.plans={...i.plans},n.trim()?i.plans[t]=n.trim().slice(0,120):delete i.plans[t]}),E(n.trim()?"Plan saved 🧭":"Plan removed"),a()};return e`
    <${M} title=${`If: ${t.toLowerCase()}`} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${i=>s(i.target.value)}></textarea>
      <//>
      <${D} header="Ideas">
        <div class="chip-row">${(pe[t]||pe.Other).map(i=>e`<button key=${i} class="chip ${n===i?"on":""}" style="--c:#5E5CE6" onClick=${()=>{C(),s(i)}}>${i}</button>`)}</div>
      <//>
      ${x().plans[t]&&e`<button class="btn btn-plain danger block" onClick=${()=>{s(""),F(i=>{i.plans={...i.plans},delete i.plans[t]}),E("Plan removed"),a()}}>Remove this plan</button>`}
    </div>`}function Ie(t,a){I(n=>e`<${qn} ev=${t} close=${()=>{n(),a?.()}} />`,{tall:!0})}function qn({ev:t,close:a}){let[n,s]=g(t||{title:"",emoji:"🎉",date:W(lt(new Date,1)),trigger:"",plan:""}),o=r=>h=>s({...n,[r]:h.target.value}),i=n.title.trim()&&n.date,l=()=>{if(!i)return;C(12);let r={...n,title:n.title.trim().slice(0,40),plan:(n.plan||"").trim().slice(0,160)};F(h=>{t?h.events=h.events.map(m=>m.id===t.id?{...m,...r}:m):h.events=[...h.events,{...r,id:rt(),outcome:null}]}),E(t?"Saved":"Added. You’ll get a reminder the evening before 📅"),a()},c=n.trigger?pe[n.trigger]||[]:[],d=n.trigger&&x().plans[n.trigger];return e`
    <${M} title=${t?"Tough day":"Add a tough day"} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!i} onClick=${l}>Save</button>`} />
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
        <div class="chip-row">${dt.map(r=>e`<button key=${r} class="chip ${n.trigger===r?"on":""}" style="--c:#FF9F0A" onClick=${()=>{C(),s({...n,trigger:n.trigger===r?"":r})}}>${r}</button>`)}</div>
      <//>
      <${D} header="My plan" footer=${d&&!n.plan?e`Your if-then plan for ${n.trigger.toLowerCase()}: <b>${d}</b>. <button class="link sm" onClick=${()=>s({...n,plan:d})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${n.plan} onInput=${o("plan")}></textarea>
        ${c.length>0&&e`<div class="chip-row pad-chips">${c.map(r=>e`<button key=${r} class="chip" style="--c:#FF9F0A" onClick=${()=>{C(),s({...n,plan:n.plan?`${n.plan.replace(/[.\s]*$/,"")}. ${r}`:r})}}>＋ ${r}</button>`)}</div>`}
      <//>
      ${t&&e`<button class="btn btn-plain danger block" onClick=${()=>{F(r=>{r.events=r.events.filter(h=>h.id!==t.id)}),E("Removed"),a()}}>Delete</button>`}
    </div>`}function dn({s:t}){let a=W(),n=W(lt(new Date,-3)),s=W(lt(new Date,14)),o=t.events.filter(d=>!d.outcome&&d.date<a&&d.date>=n),i=t.events.filter(d=>!d.outcome&&d.date===a),l=t.events.filter(d=>!d.outcome&&d.date>a&&d.date<=s).sort((d,r)=>d.date.localeCompare(r.date));if(!o.length&&!i.length&&!l.length)return null;let c=(d,r)=>{C(r==="quit"?20:10),F(h=>{h.events=h.events.map(m=>m.id===d.id?{...m,outcome:r}:m)}),E(r==="quit"?`You got through ${d.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${oe}>See all</button></div>
    <div class="stack">
      ${o.map(d=>e`<div class="card ev-card ask" key=${d.id}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><b>How did ${d.title} go?</b><small>${cn(d.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(d,"quit")}>Stayed quit 💪</button><button class="btn btn-plain sm" onClick=${()=>c(d,"slip")}>I slipped</button></div>
      </div>`)}
      ${i.map(d=>e`<button class="card ev-card today tap" key=${d.id} onClick=${()=>Ie(d)}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${d.title}</b></span></div>
        ${d.plan?e`<p class="ev-plan"><span>Your plan</span>${d.plan}</p>`:e`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${l.length>0&&e`<div class="card list">${l.map(d=>{let r=Gs(new Date,zt(d.date));return e`<${B} key=${d.id} icon=${d.emoji} iconBg="#FF9F0A" title=${d.title} detail=${r===1?"Tomorrow":`in ${r} days`} chevron onClick=${()=>Ie(d)} />`})}</div>`}
    </div>
  </section>`}function un({s:t,picked:a,onPick:n}){let s=a.map(i=>t.plans[i]&&{t:i,p:t.plans[i]}).filter(Boolean)[0],o=[...dt].sort((i,l)=>(t.plans[l]?1:0)-(t.plans[i]?1:0));return e`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${o.map(i=>e`<button key=${i} class="chip sm ${a.includes(i)?"on":""} ${t.plans[i]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{C(),n(i)}}>${t.plans[i]?"🧭 ":""}${i}</button>`)}</div>
    ${s?e`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:a.length>0?e`<button class="link sm sos-plan-add" onClick=${()=>As(a[0])}>No plan for ${a[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Ln=va(()=>import("./c-JQ47VFV6.js"),"FlowGame",()=>e`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),Bn=300,On=["Breathe in","Hold","Breathe out"];function Si({compact:t}){return e`<button class="sos tap ${t?"compact":""}" onClick=${ie}>
    <span class="sos-ic">🫁</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!t&&e`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${f.chevron()}</span>
  </button>`}function ie(){I(t=>e`<${Pn} close=${t} />`,{tall:!0})}function Pn({close:t}){let a=x(),[n]=g(Date.now()),s=z(250),[o,i]=g("ride"),[l,c]=g("breathe"),[d,r]=g(!0),[h,m]=g(a.quits.map(T=>T.id)),[p,v]=g([]),[$,b]=g([]),[u,k]=g(0),A=(s-n)/1e3,w=Math.max(0,Bn-Math.floor(A)),y=A%14,q=y<4?0:y<8?1:2,P=ht(q);H(()=>{o==="ride"&&P.current!==q&&(P.current=q,C(q===0?12:6))},[q]);let[Gt]=g(()=>{let T=a.quits,U=T.reduce((Q,Et)=>Q+V(Et,R(Et)),0),$t=[...Rs].sort(()=>Math.random()-.5).slice(0,4),it=a.reasons.map(Q=>({k:"Your reason",e:"💙",t:Q.text})),Ht=[{k:"Money saved",e:"💷",t:`${Y(U)} so far. This craving wants to take that back.`}];T.forEach(Q=>{let Et=R(Q)/K,Be=Lt(Et);Ht.push({k:`${Q.label}-free`,e:Q.emoji,t:`${Math.floor(Et)} days in.${Be.next?` ${Be.next.label} in ${ut(Be.next.days-Et)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),$t.forEach(Q=>Ht.push({k:"Try this now",e:Q.e,t:Q.t}));let Le=[];for(let Q=0;Q<Math.max(it.length,Ht.length);Q++)it[Q]&&Le.push(it[Q]),Ht[Q]&&Le.push(Ht[Q]);return Le}),gt=Gt[Math.floor(A/9)%Gt.length],[O,S]=g(null);H(()=>{Ve("open").then(S).catch(()=>{})},[]);let L=T=>{C(15),r(T),k(Math.round(A)),i("log"),T&&Ve("beaten").catch(()=>{})},Z=(T,U,$t)=>{C(),U(T.includes($t)?T.filter(it=>it!==$t):[...T,$t])},ot=()=>{let T=a.cravings.filter(U=>U.beaten).length+(d?1:0);F(U=>U.cravings.push({id:rt(),t:Date.now(),quitIds:h,triggers:p,beaten:d,secs:u})),$.forEach(U=>he(U)),t(),E(d?`Craving beaten. That’s ${T} 🛡️`:$.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(o==="log")return e`
      <${M} title=${d?"Craving beaten":"That’s okay"} right=${e`<button class="link b" onClick=${ot}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${d?"🛡️":"🤝"}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${u<60?"Under a minute":`${Math.round(u/60)} minute${Math.round(u/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${D} header="Which craving?">
          <div class="chip-row">${a.quits.map(T=>e`<button class="chip big ${h.includes(T.id)?"on":""}" style="--c:${T.color}" onClick=${()=>Z(h,m,T.id)}>${T.emoji} ${T.label}</button>`)}</div>
        <//>
        <${D} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${dt.map(T=>e`<button class="chip big ${p.includes(T)?"on":""}" style="--c:#3B9BFF" onClick=${()=>Z(p,v,T)}>${T}</button>`)}</div>
        <//>
        ${!d&&e`<${D} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${a.quits.filter(T=>h.includes(T.id)).map(T=>e`<div class="row" key=${T.id}>
            <span class="row-ic tint-ic" style="--c:${T.color}">${T.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${T.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${st} on=${$.includes(T.id)} label=${`Restart ${T.label}`} onChange=${()=>Z($,b,T.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${ot}>Save</button>
      </div>`;let ft=Math.floor(w/60),Dt=tt(w%60);return e`
    <${M} title="Craving SOS" left=${e`<button class="link" onClick=${t}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${l==="game"?e`<${Ln} onExit=${()=>{C(),c("breathe")}} />`:e`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${On[q]}</div>
      </div>
      <div class="sos-timer">${w>0?e`<b>${ft}:${Dt}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:e`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      ${O&&e`<p class="sos-pulse">🌍 ${O.now>0?e`<b>${O.now===1?"Someone else is":`${O.now} others are`}</b> riding one out right now. `:""}${O.beaten>0?e`<b>${O.beaten}</b> craving${O.beaten===1?"":"s"} beaten on Novum in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
      <${ka} s=${a} />
      <${un} s=${a} picked=${p} onPick=${T=>v(p.includes(T)?p.filter(U=>U!==T):[...p,T])} />
      <div class="card sos-card" key=${gt.t}>
        <span class="sos-card-e">${gt.e}</span>
        <div><div class="sos-card-k">${gt.k}</div><div class="sos-card-t">${gt.t}</div></div>
      </div>
      <button class="sos-game" onClick=${()=>{C(),c("game")}}><span>🧩</span><span class="row-main"><b>Play a 2-minute puzzle instead</b><small>Keeping your eyes and mind busy weakens the craving</small></span></button>
      ${a.reasons.length===0&&e`<button class="link sm center-link" onClick=${jt}>Add your reasons for quitting, so they show up here</button>`}`}
      <${Wn} />
      <div class="sos-actions">
        <button class="btn btn-primary block big ${w===0?"glow":""}" onClick=${()=>L(!0)}>I beat it 💪</button>
        <button class="btn btn-plain block" onClick=${()=>L(!1)}>I gave in</button>
      </div>
    </div>`}function jt(){I(t=>e`<${Rn} close=${t} />`,{tall:!0})}function Rn({close:t}){let a=x(),[n,s]=g(""),o=l=>{l=l.trim(),l&&(C(10),F(c=>c.reasons.push({id:rt(),text:l})),s(""))},i=new Set(a.reasons.map(l=>l.text));return e`
    <${M} title="My reasons" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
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
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>F(c=>{c.reasons=c.reasons.filter(d=>d.id!==l.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}
      <${D} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${Ws.filter(l=>!i.has(l)).map(l=>e`<button class="row tap" key=${l} onClick=${()=>o(l)}>
          <span class="row-main"><span class="row-title">${l}</span></span>
          <span class="add-pill">${f.plus()}</span>
        </button>`)}
      <//>
    </div>`}function Wn(){let t=Ae(),[a,n]=g(0),[s,o]=g(0),[i,l]=g([]),[c,d]=g(!1),r=ht(0);if(H(()=>{if(!a)return;let m=async()=>{try{let $=(await ge()).items.filter(b=>b.kind==="cheer"&&b.at>=a-2e3).reverse();$.length>r.current&&C([12,40,12]),r.current=$.length,l($)}catch{}};m();let p=setInterval(m,6e3);return()=>clearInterval(p)},[a]),!t.loaded||!t.buddies.length)return null;let h=async()=>{if(!c){d(!0),C(12);try{let m=await $a();o(m.sent),n(m.at||Date.now())}catch(m){E(m.message)}d(!1)}};return a?e`<div class="card sos-cheers">
    <div class="sos-cheers-h">💙 Sent to ${s} bud${s===1?"dy":"dies"}. ${i.length?"They’re with you:":"Their cheers will pop up here."}</div>
    ${i.map(m=>{let p=Nt.find(v=>v.kind===m.data.kind)||Nt[0];return e`<div class="sos-cheer" key=${m.id}><${bt} a=${m.who.avatar} name=${m.who.firstName} size=${30} /><span><b>${m.who.firstName}</b> ${p.e} ${p.l.toLowerCase()}</span></div>`})}
  </div>`:e`<button class="sos-ask" disabled=${c} onClick=${h}>
    <span>🤝</span><span class="row-main"><b>${c?"Asking…":"Ask my buddies for support"}</b><small>They’ll get a notification and can cheer you on</small></span>
  </button>`}function le(){I(t=>e`<${jn} close=${t} />`,{tall:!0})}function jn({close:t}){let a=x(),n=new Set(a.quits.map(b=>b.kind)),s=Tt.filter(b=>!n.has(b.kind)),[o,i]=g(null),[l,c]=g(""),[d,r]=g(Qt(new Date)),[h,m]=g(""),p=o?Is(o):null,v=o&&d&&(o!=="other"||l.trim()),$=()=>{C(15),F(b=>b.quits.push({id:o,kind:o,label:o==="other"?l.trim():p.label,emoji:p.emoji,color:p.color,start:d,monthly:parseFloat(h)||0,best:0,resets:[]})),t(),E(`${o==="other"?l.trim():p.label} added`)};return e`
    <${M} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!v} onClick=${$}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(b=>e`<button class="pick ${o===b.kind?"on":""}" style="--c:${b.color}" onClick=${()=>{C(),i(b.kind)}}>
          <span class="pick-e">${b.emoji}</span><span class="pick-l">${b.label}</span><span class="pick-tick">${f.check()}</span></button>`)}
      </div>
      ${o&&e`
        <${D} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${o==="other"&&e`<${G} label="What is it?"><input placeholder="e.g. Social media" maxlength="24" value=${l} onInput=${b=>c(b.target.value)} /><//>`}
          <${G} label="Quit at"><input type="datetime-local" value=${d} onInput=${b=>r(b.target.value)} /><//>
          <${G} label="Cost per month (£)"><input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${b=>m(b.target.value)} /><//>
        <//>
        <button class="btn btn-primary block big" disabled=${!v} onClick=${$}>Add</button>`}
    </div>`}function re(t){I(a=>e`<${Gn} id=${t} close=${a} />`,{tall:!0})}function Yn(t){I(a=>e`<${Hn} id=${t} close=${a} />`,{tall:!0})}function Gn({id:t,close:a}){let[n,s]=g(x());H(()=>xt(s),[]);let o=z(3e4),i=n.quits.find($=>$.id===t);if(!i)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=R(i,o),c=l/K,d=X(i).getTime()>o,r=Lt(c),h=Math.max(i.best||0,l),m=V(i,l),p=Math.floor(l%K/36e5),v=($,b,u)=>e`<button class="qv-act" onClick=${u}><span style=${`--c:${i.color}`}>${$}</span><small>${b}</small></button>`;return e`
    <${M} title=${`${i.emoji} ${i.label}`} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${wt} pct=${d?0:r.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${d?e`<b>${ut(-c)}</b><span>until you start</span>`:e`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${p} hr${p===1?"":"s"}</small>`}
          </div>
        <//>
        ${!d&&r.next&&e`<p class="qv-next">${ut(r.next.days-c)} to <b>${r.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(h/K)}</b><span>best run</span></div>
        <div><b>${Y(m,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${Y(Qs(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!d&&v(f.share(),"Share",()=>Ce(Se([i],c,m)))}
        ${ct(i)&&v(f.pulse(),"Timeline",()=>ce(t))}
        ${!d&&v(f.undo(),"I slipped",()=>{a(),setTimeout(()=>Ds(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>Yn(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${J(X(i),{day:"numeric",month:"short"})} · ${Y(i.monthly||0,0)}/month · ${yt(i)} min a day</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </div>`}function Hn({id:t,close:a}){let s=x().quits.find(b=>b.id===t),[o,i]=g(s?.start||""),[l,c]=g(String(s?.monthly??0)),[d,r]=g(String(s?yt(s):20));if(!s)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let h=Qt(lt(new Date,60)),m=o&&!Number.isNaN(_t(o).getTime())&&o<=h&&parseFloat(l)>=0,p=()=>{m&&(C(12),F(b=>{let u=b.quits.find(A=>A.id===t);u.start=o,u.monthly=parseFloat(l);let k=parseFloat(d);Number.isFinite(k)&&k>=0&&(u.minutes=Math.min(1440,k))}),a())},v=()=>at({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Ut(),F(b=>{b.quits=b.quits.filter(u=>u.id!==t)}),E(`${s.label} removed`)}}),$=parseFloat(l)||0;return e`
    <${M} title="Edit details" left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!m} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${G} label="Quit at"><input type="datetime-local" value=${o} max=${h} onInput=${b=>i(b.target.value)} /><//>
      <//>
      <${D} header="What it cost you" footer=${`About ${Y($*12/52)} a week, or ${Y($*12,0)} a year. If it varied, use a middle figure.`}>
        <${G} label="Per month (£)"><input type="number" inputmode="decimal" step="1" value=${l} onInput=${b=>c(b.target.value)} /><//>
      <//>
      <${D} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Pe[s.kind]?` Usually ${Pe[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${G} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${d} onInput=${b=>r(b.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${v}>Remove ${s.label} from Novum</button>
    </div>`}function ce(t){I(a=>e`<${Kn} initial=${t} close=${a} />`,{tall:!0})}function Kn({initial:t,close:a}){let s=x().quits.filter(h=>ct(h)),[o,i]=g(t),l=s.find(h=>h.id===o)||s[0];if(!l)return e`<${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let c=R(l)/36e5,d=ct(l)||[],r=h=>h===0?"Before you start":h<1?`${Math.round(h*60)} minutes`:h<48?`${h} hours`:h<336?`${Math.round(h/24)} days`:h<1440?`${Math.round(h/168)} weeks`:h<8760?`${Math.round(h/730)} months`:"1 year";return e`
    <${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${_} small=${s.length>3} options=${s.map(h=>({value:h.id,label:`${h.emoji} ${h.label}`}))} value=${l.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${d.map(h=>{let m=c>=h.h;return e`<li class=${m?"done":""}>
            <span class="tl-dot">${m?f.check():""}</span>
            <div class="tl-when">${r(h.h)} · ${h.area}${m?"":e` <em>in ${ut((h.h-c)/24)}</em>`}</div>
            <div class="tl-title">${h.title}</div>
            <div class="tl-text">${h.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${qs}</p>
    </div>`}function Ds(t){I(a=>e`<${zn} id=${t} close=${a} />`,{tall:!0})}function zn({id:t,close:a}){let n=x(),s=n.quits.filter(O=>X(O)<=new Date),[o,i]=g(t&&s.some(O=>O.id===t)?t:s[0]?.id),[l,c]=g("now"),[d,r]=g(Qt(new Date)),[h,m]=g([]),[p,v]=g(""),[$,b]=g(null),u=n.quits.find(O=>O.id===o);if(!u)return e`<${M} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if($)return e`
    <${M} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${u.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor($.best/K)}</b><span>best run (days)</span></div>
        <div><b>${Y($.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(ie,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let k=l==="now"?new Date:_t(d),A=l==="now"||!Number.isNaN(k.getTime())&&k<=new Date&&k>=X(u),w=Math.max(0,(A?k:new Date)-X(u)),y=Math.max(u.best||0,w),q=_s(u)-R(u),P=V(u,q+w),Gt=O=>{C(6),m(h.includes(O)?h.filter(S=>S!==O):[...h,O])},gt=()=>{A&&(he(u.id,{at:k,triggers:h,note:p.trim()}),C(15),b({best:y,life:P}))};return e`
    <${M} title="Slipped up" left=${e`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&e`<${D} header="Which one">
        <div class="pad"><${_} options=${s.map(O=>({value:O.id,label:`${O.emoji} ${O.label}`}))} value=${o} onChange=${i} /></div>
      <//>`}
      <${D} header="When" footer=${A?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${_} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${c} /></div>
        ${l==="earlier"&&e`<${G} label="At"><input type="datetime-local" value=${d} max=${Qt(new Date)} onInput=${O=>r(O.target.value)} /><//>`}
      <//>
      <${D} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${dt.map(O=>e`<button class="chip big ${h.includes(O)?"on":""}" aria-pressed=${h.includes(O)} onClick=${()=>Gt(O)}>${O}</button>`)}</div>
      <//>
      <${D} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${p} onInput=${O=>v(O.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(y/K)} day${Math.floor(y/K)===1?"":"s"}</b> stays on record.</span></div>
        ${u.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${Y(P,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!A} onClick=${gt}>Restart my counter</button>
    </div>`}var At=864e5;function pn({s:t}){let[a,n]=g(0),s=js(t.quits);if(!s.length)return null;let o=new Date,i=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/At),l=s[(i*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{C(),n(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="tip-e" aria-hidden="true">${l.e}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var _n=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Qn(t,a,n=Date.now()){let s=n+a*At,o=t.quits.reduce((h,m)=>h+V(m,R(m,n)),0),i=t.quits.reduce((h,m)=>h+V(m,R(m,s)),0),l=[],c=[];for(let h of t.quits){let m=R(h,n),p=R(h,s);for(let $ of ct(h)||[])$.h*36e5>m&&$.h*36e5<=p&&l.push({q:h,x:$});let v=ue.filter($=>$.days*At>m&&$.days*At<=p).pop();v&&c.push({q:h,m:v,days:Math.floor(p/At)})}let d=[...t.wishlist].sort((h,m)=>h.price-m.price).filter(h=>h.price>o&&h.price<=i),r=Math.max(0,...t.quits.map(h=>Math.floor(R(h,s)/At)));return{at:s,savedNow:o,savedThen:i,gain:i-o,unlocks:l,milestones:c,wishes:d,days:r}}function $n({s:t}){let a=z(6e4),[n,s]=g(182);if(!t.quits.length)return null;let o=Qn(t,n,a),i=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=o.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${_} small options=${_n} value=${n} onChange=${s} /></div>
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
  </section>`}function Un(t,a=Date.now()){let n=t.quits.reduce((o,i)=>o+R(i,a)/At*yt(i),0),s=t.quits.filter(o=>X(o).getTime()<=a).reduce((o,i)=>o+yt(i),0);return{hours:n/60,perDay:s}}var Vn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Jn(t){return t<1?"Every minute counts. It adds up fast.":t<8?`That’s about ${Math.max(1,Math.round(t*60/45))} episodes of a show.`:t<60?`That’s about ${Math.round(t/2)} films, or ${Math.round(t/1.5)} football matches.`:t<300?`That’s ${Math.round(t/24)} full days, or ${Math.round(t/8)} working days.`:`That’s ${Math.round(t/24)} full days of your life back.`}function hn({s:t}){let a=z(6e4),n=Un(t,a);return!t.quits.length||!n.perDay?null:e`<section class="group">
    <h2 class="group-h">Time reclaimed</h2>
    <button class="card time-card tap" onClick=${Xn}>
      <div class="tc-big"><span class="tc-ic" aria-hidden="true">⏳</span><b>${n.hours>=10?Math.round(n.hours):n.hours.toFixed(1)}</b><span>hours of your life back</span></div>
      <div class="tc-sub">About ${Vn(n.perDay)} a day you’re not spending on it. ${Jn(n.hours)}</div>
    </button>
  </section>`}function Xn(){C(),I(t=>e`<${Zn} close=${t} />`)}function Zn({close:t}){let a=x(),[n,s]=g(Object.fromEntries(a.quits.map(i=>[i.id,String(yt(i))]))),o=()=>{C(12),F(i=>{i.quits.forEach(l=>{let c=parseFloat(n[l.id]);Number.isFinite(c)&&c>=0&&(l.minutes=Math.min(1440,c))})}),t()};return e`
    <${M} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>e`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[i.id]} onInput=${l=>s({...n,[i.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var to=mt(()=>import("./c-OZXOQ3WE.js"),"startWorkout"),eo=mt(()=>import("./c-OZXOQ3WE.js"),"openLogger");function mn({s:t,go:a}){let n=t.fitness||{},s=n.active,o=m=>Math.max(0,...(n.workouts||[]).filter(p=>p.rid===m.id).map(p=>p.start)),i=[...n.routines||[]].sort((m,p)=>o(m)-o(p))[0],l=(n.workouts||[]).some(m=>W(new Date(m.start))===W()),[c,d,r,h]=s?[s.name,"Workout in progress","Resume",eo]:l?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>to(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${h}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!s?f.check():f.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${r}</span>
  </button>`}function sl({s:t,go:a}){let n=z(6e4),s=W(),o=t.checkins[s],i=t.quits.reduce((y,q)=>y+(q.monthly||0),0),l=new Date(n).getHours(),c=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",d=t.goals.filter(y=>y.type==="habit"),r=t.quits.length>0,h=r&&t.quits.every(y=>y.start===t.quits[0].start),[m,p]=g(null),v=t.quits.find(y=>y.id===m)||t.quits[0],$=v?R(v,n)/K:0,b=Math.ceil((qt-n)/K),u=t.quits.filter(y=>ct(y)),k=t.quits.filter(y=>R(y,n)>0),A=()=>{C();let y=Math.min(...k.map(q=>R(q,Date.now())/K));Ce(Se(k,y,k.reduce((q,P)=>q+V(P,R(P,Date.now())),0)))},w=()=>Promise.all([Promise.resolve(nt()).catch(()=>{}),Ot(),pt()]);return e`<${St} title="Novum" eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${de} titleRight=${e`<${nn} />`} onRefresh=${w}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${bt} a=${t.social?.avatar} name=${ye()} size=${36} /></button><span>${c}${ye()?`, ${ye()}`:""}.</span></p>
    <${qa} />

    ${!r&&e`<section class="group first"><h2 class="group-h">Training</h2><${mn} s=${t} go=${a} /></section>`}

    <section class="group ${r?"first":""}">
      ${k.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${A}>${f.share()} Share</button></div>`:e`<h2 class="group-h">${r?"Your streaks":"Get started"}</h2>`}
      ${r?e`<div class="stack">
        ${t.quits.map(y=>e`<${no} key=${y.id} q=${y} />`)}
        ${t.quits.length<Tt.length&&e`<${ao} />`}
      </div>`:e`<button class="card add-first tap" onClick=${le}>
        <span class="row-ic" style="background:#3B9BFF">${f.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>`}
    </section>

    ${r&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ie}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Ds()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${oe}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${jt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(n/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${jt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    <${ya} s=${t} />

    ${r&&e`<${dn} s=${t} />`}

    ${r&&e`<${pn} s=${t} />`}

    <${Wa} />

    ${i>0&&e`<section class="group">
      <h2 class="group-h">Money saved</h2>
      <button class="card money-card tap" onClick=${Es}>
        <${so} quits=${t.quits} />
        <div class="mc-sub">${Y(i,0)} a month back in your pocket · ${Y(i*12,0)} a year</div>
        <${io} s=${t} />
      </button>
    </section>`}

    ${r&&e`<${hn} s=${t} />`}

    ${r&&e`<${$n} s=${t} />`}

    ${r&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!h&&e`<${_} small options=${t.quits.map(y=>({value:y.id,label:y.label}))} value=${v.id} onChange=${p} />`}
      </div>
      <div class="badges">
        ${ue.map(y=>{let q=$>=y.days;return e`<div class="badge ${q?"got":""}">
            <div class="badge-medal">${q?f.check():y.short}</div>
            <div class="badge-l">${y.label}</div>
            <div class="badge-s">${q?"Earned":`in ${ut(y.days-$)}`}</div>
          </div>`})}
      </div>
      ${h&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${o&&o.mood?e`
          <span class="cc-emoji">${Kt[o.mood-1].e}</span>
          <span class="cc-main"><b>Checked in · feeling ${Kt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(y=>`${y.label} craving ${o[y.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="cc-emoji pulse">✍️</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${f.chevron()}</span>
      </button>
      ${r&&e`<div class="mt8"><${mn} s=${t} go=${a} /></div>`}
      ${d.length>0&&e`<div class="card list mt8">
        ${d.map(y=>e`<${oo} key=${y.id} g=${y} />`)}
      </div>`}
    </section>

    ${u.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${u.map(y=>{let q=R(y,n)/36e5,P=fa(y,q);return e`<button class="row tap body-row" onClick=${()=>ce(y.id)}>
            <span class="row-ic tint-ic" style="--c:${y.color}" title=${P.current?P.current.area:"Getting started"}>${P.current?ga(P.current.area):"🌱"}</span>
            <span class="row-main">
              <span class="row-title">${P.current?P.current.title:"Just getting started"}</span>
              <span class="row-sub">${P.current?P.current.text:"Your first changes start within hours."}</span>
              ${P.next&&e`<span class="row-next">Next: ${P.next.title.toLowerCase()} in ${ut(P.next.h/24-q/24)}</span>`}
            </span>
            <span class="row-chev">${f.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${b>0?e`
      <button class="card ny-card tap" onClick=${Yt}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${b} day${b===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${()=>a("progress")}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function so({quits:t}){let a=z(1e3);return e`<div class="mc-big">${Y(t.reduce((n,s)=>n+V(s,R(s,a)),0))}</div>`}function ao(){return e`<button class="card quit-card qc-add tap" onClick=${le} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${f.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${f.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function no({q:t}){let a=z(1e3),n=X(t).getTime();if(n>a){let{d:h,h:m,m:p}=je(n-a);return e`<button class="card quit-card tap" onClick=${()=>re(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${h}</b><small>${h===1?"day":"days"}</small></span><span><b>${tt(m)}</b><small>hrs</small></span><span><b>${tt(p)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${X(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=R(t,a),{d:o,h:i,m:l,s:c}=je(s),d=s/K,r=Lt(d);return e`<button class="card quit-card tap" onClick=${()=>re(t.id)} style="--qc:${t.color}">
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
        ${r.next?e`<span class="ring-txt" aria-label=${`Next milestone ${Ze[r.next.days]}, ${ts(r.next.days-d)} to go`}><small>next</small><b>${Ze[r.next.days]}</b><small>in ${ts(r.next.days-d)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${r.next?`Next milestone: ${r.next.label}, in ${ut(r.next.days-d)}`:"Every milestone earned. Legend."}</div>
  </button>`}function oo({g:t}){let a=(t.ticks||[]).includes(W()),n=It(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${Ct} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:ke(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),Bt(t.id)}}>${f.check()}</button>
  </div>`}var qe=(t,a=Date.now())=>t.quits.reduce((n,s)=>n+V(s,R(s,a)),0);function io({s:t}){let a=z(6e4),n=qe(t,a),s=[...t.wishlist].sort((l,c)=>l.price-c.price);if(!s.length)return e`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let o=s.filter(l=>l.price<=n),i=s.find(l=>l.price>n);return e`<div class="wish-line">
    ${o.length>0&&e`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${i&&e`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(n/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/i.price*100)}%"></i></div>`}
  </div>`}function Es(){I(t=>e`<${lo} close=${t} />`,{tall:!0})}function lo({close:t}){let a=x(),n=z(1e3),s=qe(a,n),[o,i]=g("🎁"),[l,c]=g(""),[d,r]=g(""),h=[...a.wishlist].sort(($,b)=>$.price-b.price),m=new Set(a.wishlist.map($=>$.name.toLowerCase())),p=$=>{C(10),F(b=>{b.wishlist.push({id:rt(),emoji:$.emoji||"🎁",name:$.name.trim().slice(0,40),price:+$.price})})},v=l.trim()&&parseFloat(d)>0;return e`
    <${M} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${h.length>0&&e`<${D} header="Saving for">
        ${h.map($=>{let b=Math.min(1,s/$.price);return e`<div class="row wish-row" key=${$.id}>
            <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
            <span class="row-main"><span class="row-title">${$.name}</span>
              <span class="row-sub">${b>=1?"✓ You could buy this now":`${Y($.price-s,0)} to go · ${Math.floor(b*100)}%`}</span>
              <span class="wl-bar"><i style="width:${b*100}%;${b>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y($.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${$.name}`} onClick=${()=>F(u=>{u.wishlist=u.wishlist.filter(k=>k.id!==$.id)})}>${f.trash()}</button>
          </div>`})}
      <//>`}
      <${D} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${o} onInput=${$=>i($.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${$=>c($.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${d} onInput=${$=>r($.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!v} onClick=${()=>{p({emoji:o,name:l,price:parseFloat(d)}),c(""),r(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Oe.some($=>!m.has($.name.toLowerCase()))&&e`<${D} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Oe.filter($=>!m.has($.name.toLowerCase())).map($=>e`<button class="row tap" key=${$.name} onClick=${()=>p($)}>
          <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
          <span class="row-main"><span class="row-title">${$.name}</span></span>
          <span class="row-detail">${Y($.price,0)}</span>
          <span class="add-pill">${f.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var ro=mt(()=>import("./c-YLPWRRBQ.js"),"openAdmin"),co=mt(()=>import("./c-CXYN3PG4.js"),"openPrivacy"),uo=mt(()=>import("./c-TLTC7WGW.js"),"openCredits"),N={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function po(){let[t,a]=g(za());H(()=>_a(a),[]),z(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let l=Math.round((Date.now()-i)/6e4);return l<1?"just now":l<60?`${l} min ago`:`${Math.round(l/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:f.refresh,synced:f.cloud,offline:f.wifiOff,error:f.alert,idle:f.cloud}[t.state]();return e`<${B} icon=${o} tint=${t.state==="error"?N.danger:N.settings} title="Account sync" sub=${s} onClick=${()=>{C(),nt()}} />`}function bn(){let[t,a]=g(x());return H(()=>xt(n=>a(n)),[]),t}var $o=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function ho({s:t}){let a=z(6e4),n=t.quits.filter(l=>X(l).getTime()<=a),s=n.length?Math.max(...n.map(l=>Math.floor(R(l,a)/864e5))):0,o=qe(t,a),i=Us(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(o,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function Al({s:t}){let[a,n]=g(0),s=async()=>{await Promise.all([Promise.resolve(nt()).catch(()=>{}),aa().catch(()=>{}),Ot(),pt()]),n(u=>u+1)},o=t.profile,i=et()?.user||{},l=Ft(o),c=me(l,o.heightCm),d=Ge(c),r=t.quits.filter(u=>ct(u)),h=Ae(),m=z(6e4),p=Vt(),v=ae(),$=[...new Set(v.items.filter(u=>u.kind==="cheer"&&u.data?.kind==="water"&&m-u.at<7*864e5).map(u=>u.who.firstName))],b=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Co}>${f.gear()}</button>`;return e`<${St} title="Profile" titleRight=${b} onRefresh=${s}>
    <${Pa} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${ho} s=${t} />`}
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
      ${t.quits.map(u=>{let k=X(u).getTime(),A=Math.floor((m-k)/864e5);return e`<${B} key=${u.id} icon=${u.emoji} tint=${u.color} title=${u.label}
          detail=${k>m?"Quit day soon":$o(A,"day")} chevron onClick=${()=>re(u.id)} />`})}
      ${t.quits.length<Tt.length&&e`<${B} icon=${f.plus()} tint=${N.tools} title="Add something to quit" chevron onClick=${le} />`}
    <//>

    <${D} header="Staying quit">
      <${B} icon=${f.heart()} tint=${N.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${jt} />
      <${B} icon=${f.mail()} tint=${N.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${wa} />
      <${B} icon=${f.calendar()} tint=${N.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(u=>!u.outcome&&u.date>=W()).length||"Add"} chevron onClick=${oe} />
      ${t.quits.some(u=>u.monthly>0)&&e`<${B} icon=${f.gift()} tint=${N.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${Es} />`}
    <//>

    <${D} header="Health">
      ${r.length>0&&e`<${B} icon=${f.pulse()} tint=${N.health} title="Recovery timeline" chevron onClick=${()=>ce(r[0].id)} />`}
      <${B} icon=${f.person()} tint=${N.health} title="Body" chevron onClick=${mo}
        detail=${e`<span class="body-detail">${l?`${l.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${d.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${D} header="Friends">
      <${B} icon=${f.users()} tint=${N.social} title="Buddies" detail=${h.loaded?h.incoming.length?`${h.incoming.length} new`:h.buddies.length||"Add":""} chevron onClick=${ja} />    <//>


    <${D} header="Settings">
      <${B} icon=${f.bell()} tint=${N.settings} title="Notifications" detail=${as()?p.enabled?"On":"Off":"Not set up"} chevron onClick=${vo} />
      <${B} icon=${f.shield()} tint=${N.settings} title="Your data & privacy" chevron onClick=${fo} />
      <${B} icon=${f.compass()} tint=${N.settings} title="Show the tour again" chevron onClick=${rn} />
      ${i.isAdmin&&e`<${B} icon=${f.sliders()} tint=${N.settings} title="Admin" chevron onClick=${ro} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v2.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${de}</span>
      <span class="tiny">Version 2.0</span>
    </div>
  <//>`}function mo(){I(t=>e`<${bo} close=${t} />`,{tall:!0})}function bo({close:t}){let n=bn().profile,s=Ft(n),o=me(s,n.heightCm),i=Ge(o),l=Ye(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return e`
    <${M} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D}>
        <${B} icon=${f.ruler()} tint=${N.health} title="Age and height" detail=${`${l??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${wo} />
        <${B} icon=${f.scale()} tint=${N.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${Ts} />
      <//>
      <${D} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function vo(){I(t=>e`<${go} close=${t} />`,{tall:!0})}function go({close:t}){let a=bn();return e`
    <${M} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Oo} s=${a} header=${null} /></div>`}function fo(){I(t=>e`<${yo} close=${t} />`,{tall:!0})}function yo({close:t}){let a=ht(),n=async s=>{let o=s.target.files[0];if(s.target.value="",!o)return;let i=await o.text(),l="";try{let c=JSON.parse(i);l=c.exportedAt?` from ${J(new Date(c.exportedAt))}`:""}catch{E("That file isn’t valid JSON");return}at({title:"Restore backup",text:`Replace everything in your account with the backup${l}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{zs(i),E("Backup restored")}catch(c){E(c.message)}}})};return e`
    <${M} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${po} />
        <${B} icon=${f.doc()} tint=${N.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${co} />
        <${B} icon=${f.star()} tint=${N.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${uo} />
      <//>
      <${D} header="Backups">
        <${B} icon=${f.share()} tint=${N.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${ko} />
        <${B} icon=${f.download()} tint=${N.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${n} hidden />
      <//>
      <${D} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${B} icon=${f.undo()} tint=${N.danger} title="Start over" danger onClick=${()=>at({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Ut(),$e(Hs()),E("Fresh start")}})} />
      <//>
    </div>`}async function ko(){let t=et()?.user||{},a=Ks({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`novum-backup-${W()}.json`,s=new File([a],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(s),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),E("Backup saved")}function wo(){I(t=>e`<${So} close=${t} />`)}function So({close:t}){let a=x().profile,[n,s]=g(a.dob||""),[o,i]=g(a.heightCm?String(a.heightCm):""),l=/^\d{4}-\d{2}-\d{2}$/.test(n)&&zt(n)<new Date,c=l&&+o>=100&&+o<=250,d=async()=>{if(n!==a.dob)try{await ve({dob:n})}catch(r){E(r.message);return}F(r=>{r.profile.dob=n,r.profile.heightCm=Math.round(+o)}),C(12),t()};return e`
    <${M} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${l?`${Ye({dob:n})} years old`:""}>
        <${G} label="Date of birth"><input type="date" max=${W()} value=${n} onInput=${r=>s(r.target.value)} /><//>
        <${G} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${r=>i(r.target.value)} /><//>
      <//>
    </div>`}function Co(){I(t=>e`<${Ao} close=${t} />`,{tall:!0})}function Ao({close:t}){let a=et()?.user||{},[n,s]=g({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[o,i]=g(null),[l,c]=g(!1),d=Object.keys(n).some(p=>n[p].trim()!==(a[p]||"")),r=p=>v=>s({...n,[p]:v.target.value}),h=async()=>{c(!0),i(null);let p=Object.fromEntries(Object.keys(n).filter(v=>n[v].trim()!==(a[v]||"")).map(v=>[v,n[v].trim()]));try{await ve(p),C(15),E("Account updated"),i(null)}catch(v){i({err:v.message})}c(!1)},m=()=>at({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await Do()}});return e`
    <${M} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!d||l} onClick=${h}>${l?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${D} header="Your details" footer=${o?.err?e`<span class="err">${o.err}</span>`:`Member since ${a.createdAt?J(new Date(a.createdAt)):"–"}`}>
        <${G} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${p=>s({...n,firstName:Je(p.target.value)})} /><//>
        <${G} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${p=>s({...n,lastName:Je(p.target.value)})} /><//>
        <${G} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${r("username")} /><//>
        <${B} title="Email" detail=${a.email} chevron onClick=${Eo} />
      <//>
      <${D}>
        <${B} icon=${f.key()} tint=${N.settings} title="Change password" chevron onClick=${Mo} />
        <${B} icon=${f.phone()} tint=${N.settings} title="Logged-in devices" chevron onClick=${Lo} />
        <${B} icon=${f.logout()} tint=${N.settings} title="Log out" chevron onClick=${m} />
      <//>
      <${D} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${B} icon=${f.trash()} tint=${N.danger} title="Delete account" danger onClick=${xo} />
      <//>
    </div>`}async function Do(){let t=et()?.user?.id;try{await Ua()}catch{}try{await we()}catch{}ns(),Me(),await sa(),We({wipe:!0}),t&&ms(t)}function Eo(){I(t=>e`<${To} close=${t} />`)}function To({close:t}){let[a,n]=g(""),[s,o]=g("email"),[i,l]=g(""),[c,d]=g(0),[r,h]=g(""),[m,p]=g(!1),v=a.trim().toLowerCase(),$=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)&&v!==(et()?.user?.email||"").toLowerCase(),b=async A=>{await ve({email:v,emailToken:A}),C(20),E("Email updated"),t()},u=async()=>{p(!0),h("");try{(await ta(v,et()?.user?.firstName)).skipped?await b():(d(Date.now()),o("code"))}catch(A){h(A.message)}p(!1)},k=async(A=i)=>{if(!(m||A.length!==6)){p(!0),h("");try{let w=await ea(v,A);await b(w.emailToken)}catch(w){h(w.message),l(""),p(!1)}}};return e`
    <${M} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${D} footer=${r?e`<span class="err">${r}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${G} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${A=>{h(""),n(A.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!$||m} onClick=${u}>${m?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${v}</b>.</p>
        <${os} value=${i} onChange=${A=>{h(""),l(A)}} onComplete=${k} />
        ${r&&e`<p class="wiz-err">${r}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||m} onClick=${()=>k()}>${m?"Confirming…":"Confirm"}</button>
        <${is} sentAt=${c} onResend=${u} />`}
    </div>`}function Mo(){I(t=>e`<${No} close=${t} />`)}function No({close:t}){let[a,n]=g(""),[s,o]=g(""),[i,l]=g(""),[c,d]=g(!1),r=a&&s.length>=8,h=async()=>{d(!0),l("");try{await na(a,s),C(15),E("Password changed"),t()}catch(m){l(m.message)}d(!1)};return e`
    <${M} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!r||c} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${i?e`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${G} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${m=>n(m.target.value)} /><//>
        <${G} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${m=>o(m.target.value)} /><//>
      <//>
    </div>`}function xo(){I(t=>e`<${Fo} close=${t} />`)}function Fo({close:t}){let[a,n]=g(""),[s,o]=g(!1),[i,l]=g(""),[c,d]=g(!1),[r,h]=g(null),[m,p]=g(""),[v,$]=g(0),b=ht();H(()=>{r&&setTimeout(()=>b.current?.focus({preventScroll:!0}),350)},[r]);let u=async()=>{let w=et()?.user?.id;ns(),Me(),Ut(),Zs(null),We({wipe:!0}),w&&(ms(w),ia(w,null));try{localStorage.removeItem(`novum.push:${w}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),E("Account deleted")},k=async(w=m)=>{if(!c){d(!0),l("");try{try{await we()}catch{}await oa(a,w),C(20),await u()}catch(y){d(!1),p(""),l(y.message),y.data?.needsCode&&h(r||{emailHint:"your email"})}}},A=async()=>{if(!(c||!a)){d(!0),l("");try{let w=await ze(a);if(w.skipped)return d(!1),k("");h({emailHint:w.emailHint}),$(Date.now()),p("")}catch(w){l(w.message)}d(!1)}};return e`
    <${M} title="Delete account" left=${e`<button class="link" onClick=${r?()=>{h(null),l(""),p("")}:t}>${r?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${r?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${r.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Na} email=${r.emailHint} />
          <${os} inputRef=${b} value=${m} onChange=${w=>{l(""),p(w)}} />
          <${is} sentAt=${v} onResend=${async()=>{try{await ze(a),$(Date.now()),p(""),E("New code sent")}catch(w){l(w.message)}}} />
          ${i&&e`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${m.length!==6||c} onClick=${()=>k()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${D} header="Step 1 of 2 · Your password" footer=${i?e`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${G} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${w=>{l(""),n(w.target.value)}} onKeyDown=${w=>w.key==="Enter"&&A()} />
            <${Ma} on=${s} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${A}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function Ts(){I(t=>e`<${Io} close=${t} />`,{tall:!0})}function Io({close:t}){let a=x(),[n,s]=g(""),[o,i]=g(W()),l=[...a.profile.weights].sort((d,r)=>r.date.localeCompare(d.date)),c=()=>{let d=parseFloat(n);d>20&&d<400&&(C(12),F(r=>{r.profile.weights=r.profile.weights.filter(h=>h.date!==o),r.profile.weights.push({date:o,kg:d})}),s(""),E("Weight logged"))};return e`
    <${M} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D}>
        <${G} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${Ft(a.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&c()} /><//>
        <${G} label="Date"><input type="date" value=${o} max=${W()} onInput=${d=>i(d.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log weight</button>
      <${D} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${l.map(d=>e`<div class="row" key=${d.date}>
          <span class="row-main"><span class="row-title">${d.kg.toFixed(1)} kg</span><span class="row-sub">${J(d.date)}</span></span>
          <span class="row-detail">BMI ${me(d.kg,a.profile.heightCm).toFixed(1)}</span>
          ${l.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>F(r=>{r.profile.weights=r.profile.weights.filter(h=>h.date!==d.date)})}>${f.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var qo=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let n=Math.floor(a/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let s=Math.floor(n/24);return`${s} day${s===1?"":"s"} ago`};function Lo(){I(t=>e`<${Bo} close=${t} />`,{tall:!0})}function Bo({close:t}){let[a,n]=g(null),[s,o]=g(""),i=async()=>{o("");try{n(await la())}catch(r){o(r.message)}};H(()=>{i()},[]);let l=async r=>{C();try{await ra(r.id),E(`Logged out of ${r.device}`),i()}catch(h){E(h.message)}},c=()=>at({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ca(),E("Other devices logged out"),i()}catch(r){E(r.message)}}}),d=a?a.sessions.filter(r=>!r.current).length:0;return e`
    <${M} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${fe} rows=${2} avatar />`}
      ${a&&e`<${D} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(r=>e`<div class="row" key=${r.id}>
          <span class="row-ic tinted" style="--c:${r.current?N.health:N.settings}">${/iPhone|Android|iPad/.test(r.device)?f.phone():f.laptop()}</span>
          <span class="row-main"><span class="row-title">${r.device}</span>
            <span class="row-sub">${r.current?"This device":`Last active ${qo(r.lastSeen)}`} · since ${J(new Date(r.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!r.current&&e`<button class="link sm danger" onClick=${()=>l(r)}>Log out</button>`}
        </div>`)}
      <//>
      ${d>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function Oo({s:t,header:a="Notifications"}){let n=t.notifyPrefs,[s,o]=g(Vt()),[i,l]=g(!1),[c,d]=g(""),r=$=>F(b=>{b.notifyPrefs={...b.notifyPrefs,...$}}),h=as(),[,m]=g(0);H(()=>{let $=()=>{document.visibilityState==="visible"&&(o(Vt()),m(b=>b+1))};return document.addEventListener("visibilitychange",$),()=>document.removeEventListener("visibilitychange",$)},[]);let p=async $=>{if(!i){d(""),l(!0);try{$?(await Ta(),E("Notifications on 🔔")):(await we(),E("Notifications off"))}catch(b){d(b.message)}o(Vt()),l(!1)}},v;return h?Aa()&&!Ca()?v="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":Sa()?Da()==="denied"&&!s.enabled?v=Ea("denied"):v="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":v="This browser doesn’t support push notifications.":v="Notifications aren’t set up on the server yet.",e`<${D} header=${a} footer=${c?e`<span class="err">${c}</span>`:v}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&e`<span class="row-sub">Working…</span>`}</span>
      ${h?e`<${st} on=${s.enabled} label="Notifications" onChange=${p} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${Fa()&&e`<${B} icon=${f.phone()} tint=${N.tools} title=${xa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ia} />`}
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
  <//>`}function ql({s:t}){let[a,n]=g("active"),o=t.goals.map(i=>({g:i,p:kt(i,t)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Yt}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${ba} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Yt}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>Ms()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${_} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${n} /></div>
      ${o.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Mt.map(i=>{let l=o.filter(({g:c})=>c.category===i.id);return l.length?e`<${D} key=${i.id} header=${i.label}>
          ${l.map(({g:c,p:d})=>e`<${Po} key=${c.id} g=${c} p=${d} />`)}
        <//>`:null})}`}`}function Po({g:t,p:a}){let n=(t.ticks||[]).includes(W());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>vn(t.id)}>
    <${wt} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${Ct} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${He(t)?`Counts from ${J(be(t).start,{day:"numeric",month:"short"})}`:a.label} · ${es(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Bt(t.id)}}>${f.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${f.chevron()}</span>`}
  </div>`}function vn(t){I(a=>e`<${Ro} id=${t} close=${a} />`,{tall:!0})}function Ro({id:t,close:a}){let n=x(),s=n.goals.find(p=>p.id===t),[o,i]=g("");if(!s)return e`<${M} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=kt(s,n),c=Ls(s.category),d=W(),r=()=>at({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),F(p=>{p.goals=p.goals.filter(v=>v.id!==t)}),E("Goal deleted")}}),h=()=>{let p=parseFloat(o);Number.isNaN(p)||(C(12),F(v=>{let $=v.goals.find(b=>b.id===t);$.entries=[...$.entries||[],{id:rt(),date:d,value:p}]}),i(""))},m=null;if(s.type==="habit"){let p=(s.ticks||[]).includes(d),v=It(s),$=Js(s),b=$.filter(w=>w.done).length,u=Re(new Date),k=Array.from({length:12},(w,y)=>lt(u,-7*(11-y))),A=new Set(s.ticks||[]);m=e`
      <button class="btn block big ${p?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Bt(t)}>
        ${p?e`${f.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${v.value}</b><span>${v.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${Vs(s)}</b><span>best streak</span></div>`:e`<div><b>${b}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${$.map((w,y)=>e`<button class="wd ${w.done?"on":""} ${w.key===d?"today":""}" style="--c:${s.color}"
          disabled=${w.key>d} onClick=${()=>Bt(t,w.key)}><span>${"MTWTFSS"[y]}</span><i>${w.done?f.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${k.map(w=>e`<div class="heat-col">${Array.from({length:7},(y,q)=>{let P=W(lt(w,q));return e`<i class="${A.has(P)?"on":""} ${P>d?"future":""}" title=${J(P)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")m=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${J(be(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")m=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${Ts}>Log weight</button>`;else if(s.type==="numeric"){let p=[...s.entries||[]].reverse();m=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${o} onInput=${v=>i(v.target.value)} onKeyDown=${v=>v.key==="Enter"&&h()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${h}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${p.length>0&&e`<${D} header="History">
        ${p.slice(0,30).map(v=>e`<div class="row" key=${v.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${v.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${J(v.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>F($=>{let b=$.goals.find(u=>u.id===t);b.entries=b.entries.filter(u=>u.id!==v.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let p=n.quits.find(v=>v.id===s.quitId)||n.quits[0];m=e`<div class="card pad info">${p.emoji} Linked to your ${p.label.toLowerCase()} counter. Every day you stay ${p.label.toLowerCase()}-free ${s.period==="2027"?`from ${J(Xs(s,p))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else m=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{C(15),F(p=>{let v=p.goals.find($=>$.id===t);v.done=!v.done,v.doneDate=v.done?d:null}),s.done||E("Milestone complete 🎉")}}>
      ${s.done?e`${f.check()} Completed`:"Mark as complete"}</button>`;return e`
    <${M} left=${e`<button class="link" onClick=${()=>Ms(s)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${wt} pct=${l.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${Ct} g=${s} /></span><b>${Math.round(l.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${l.label} <span class="muted">${l.sub}</span></div>
        ${He(s)&&e`<div class="dh-note">Counts from ${J(be(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${ke(s)}</span><span class="chip">${es(s)}</span></div>
      </div>
      ${m}
      <button class="btn btn-plain danger block mt16" onClick=${r}>Delete goal</button>
    </div>`}function Ms(t){I(a=>e`<${Wo} goal=${t} close=${a} />`,{tall:!0})}function Wo({goal:t={},close:a}){let n=!!t.id,[s,o]=g(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:x().quits[0]?.id||"",...t})),i=p=>o(v=>({...v,...p})),l=x(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",d=p=>i(p==="money"?{auto:"",unit:"£",mode:"sum"}:p==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(Ft(l.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:p,unit:s.auto||s.unit==="£"?"":s.unit}),r=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),h=s.name.trim()&&r&&(s.period==="2027"||s.end),m=()=>{if(!h)return;C(15);let p={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};F(v=>{if(n){let $=v.goals.findIndex(b=>b.id===t.id);$>=0&&(v.goals[$]={...v.goals[$],...p})}else v.goals.push({ticks:[],entries:[],...p,id:rt(),start:W(),createdAt:new Date().toISOString()})}),a(),E(n?"Goal updated":"Goal added")};return e`
    <${M} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!h} onClick=${m}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${Ct} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${p=>i({name:p.target.value})} maxlength="60" />
      </div>

      <${D} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${Ya.map(p=>e`<button key=${p.k} class="gi-btn ${Jt(s)?.k===p.k?"on":""}" aria-label=${p.l} aria-pressed=${Jt(s)?.k===p.k} onClick=${()=>{C(),i({icon:p.k,emoji:p.e})}}>${p.s()}</button>`)}</div>
      <//>
      <${D} header="Colour">
        <div class="swatches">${Bs.map(p=>e`<button class="sw ${s.color===p?"on":""}" style="--c:${p}" aria-label=${p} onClick=${()=>{C(),i({color:p})}}></button>`)}</div>
      <//>
      <${D} header="Category">
        <div class="chip-row">${Mt.map(p=>e`<button class="chip big ${s.category===p.id?"on":""}" style="--c:${p.color}" onClick=${()=>{C(),i({category:p.id})}}>${p.label}</button>`)}</div>
      <//>

      <${D} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${_} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...x().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${p=>i({type:p})} /></div>
        ${s.type==="habit"&&e`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{C(),i({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{C(),i({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&e`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&e`<input type="time" class="time-in" value=${s.remindAt} onChange=${p=>p.target.value&&i({remindAt:p.target.value})} />`}
          <${st} on=${!!s.remindAt} label="Reminder" onChange=${p=>i({remindAt:p?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&e`
          <div class="pad"><${_} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${d} /></div>
          ${!s.auto&&c!=="money"&&e`<${G} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${p=>i({unit:p.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${G} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${p=>i({startValue:p.target.value})} /><//>`}
          <${G} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${p=>i({target:p.target.value})} /><//>
`}
        ${s.type==="quit"&&e`<div class="pad"><${_} options=${l.quits.map(p=>({value:p.id,label:`${p.emoji} ${p.label}`}))} value=${s.quitId} onChange=${p=>i({quitId:p})} /></div>`}
      <//>

      <${D} header="Deadline">
        <div class="pad"><${_} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${p=>i({period:p})} /></div>
        ${s.period==="date"&&e`<${G} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${p=>i({end:p.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!h} onClick=${m}>${n?"Save changes":"Add goal"}</button>
    </div>`}function Yt(){I(t=>e`<${jo} close=${t} />`,{tall:!0})}function jo({close:t}){let a=x(),n=Math.ceil((qt-Date.now())/K),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),o=c=>{C(15),F(d=>d.goals.push({ticks:[],entries:[],...c.make(d),preset:c.key,id:rt(),start:W(),createdAt:new Date().toISOString()})),E("Added to your goals")},i=c=>{let d=x().goals.find(h=>h.preset===c.key);if(!d)return;let r=()=>{C(10),F(h=>{h.goals=h.goals.filter(m=>m.preset!==c.key)}),E("Removed from your goals")};(d.ticks||[]).length||(d.entries||[]).length||d.done?at({title:"Remove goal",text:`Remove “${d.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:r}):r()},l=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${M} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Mt.map(c=>{let d=[...Os(a),...Ps].filter(r=>r.make(a).category===c.id);return d.length?e`<${D} key=${c.id} header=${c.label}>
          ${d.map(r=>{let h=r.make(a),m=s.has(r.key),p=a.goals.find(v=>v.preset===r.key);return e`<div class="row tap" key=${r.key} role="button" onClick=${()=>p?vn(p.id):Ms({...h,preset:r.key})}>
              <span class="row-ic tinted" style=${`--c:${h.color}`}><${Ct} g=${h} /></span>
              <span class="row-main"><span class="row-title">${h.name}</span><span class="row-sub">${l(h)}</span></span>
              <button class="add-pill ${m?"on":""}" aria-pressed=${m} aria-label=${m?`Remove ${h.name}`:`Add ${h.name}`}
                onClick=${v=>{v.stopPropagation(),m?i(r):o(r)}}>${m?f.check():f.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Yo=mt(()=>import("./c-4NJM2GXC.js"),"openRecap");function Kl({s:t,go:a}){let[n,s]=g(30),o=Date.now(),i=t.goals.filter(S=>S.period==="2027"),l=Mt.map(S=>{let L=i.filter(Z=>Z.category===S.id);return L.length?{...S,pct:L.reduce((Z,ot)=>Z+kt(ot,t).pct,0)/L.length,n:L.length}:null}).filter(Boolean),c=i.length?i.reduce((S,L)=>S+kt(L,t).pct,0)/i.length:0,d=qt.getTime(),r=o>=d?Math.min(365,Math.floor((o-d)/K)+1):0,h=Math.ceil((d-o)/K),p=t.goals.map(S=>kt(S,t)).filter(S=>S.pct>=1).length,v=t.goals.filter(S=>S.type==="habit").reduce((S,L)=>Math.max(S,It(L).value),0),$=t.quits.reduce((S,L)=>S+V(L,R(L,o)),0),b=Array.from({length:n},(S,L)=>W(lt(new Date,L-n+1))),u=b.map(S=>t.checkins[S]?.mood??null),k=t.quits.map(S=>({name:S.label,color:S.color,values:b.map(L=>t.checkins[L]?.[S.id]??null)})),A=(()=>{let S=Object.keys(t.checkins).sort().filter(T=>t.quits.some(U=>t.checkins[T][U.id]!=null));if(S.length<6)return null;let L=T=>{let U=T.flatMap($t=>t.quits.map(it=>t.checkins[$t][it.id]).filter(it=>it!=null));return U.reduce(($t,it)=>$t+it,0)/U.length},Z=Math.min(7,Math.floor(S.length/2)),ot=L(S.slice(0,Z)),ft=L(S.slice(-Z));if(ot===0)return null;let Dt=Math.round((ft-ot)/ot*100);return Dt<0?`Cravings are down ${-Dt}% compared with your first check-ins.`:Dt>0?`Cravings are up ${Dt}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),w={};t.cravings.forEach(S=>(S.triggers||[]).forEach(L=>{w[L]=(w[L]||0)+1}));let y=Object.entries(w).sort((S,L)=>L[1]-S[1]).slice(0,6),q=Array(24).fill(0);t.cravings.forEach(S=>{q[new Date(S.t).getHours()]++});let P=q.indexOf(Math.max(...q)),Gt=`${tt(P)}:00–${tt((P+1)%24)}:00`,gt=new Set([...Object.keys(t.checkins),...t.goals.flatMap(S=>S.ticks||[])]),O=Array.from({length:12},(S,L)=>{let Z=new Date(2027,L+1,0).getDate(),ot=0;for(let ft=1;ft<=Z;ft++)gt.has(`2027-${tt(L+1)}-${tt(ft)}`)&&ot++;return{m:L,pct:ot/Z,future:new Date(2027,L,1)>o}});return e`<${St} title="Progress">
    <${Ha} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${Yo}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>`}
    <section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        ${i.length?e`
          <div class="glance-top">
            <${ha} size=${150} stroke=${14} gap=${3} rings=${l.slice(0,5).map(S=>({pct:S.pct,color:S.color}))}>
              <div class="gl-c"><b>${Math.round(c*100)}%</b><span>overall</span></div>
            <//>
            <div class="gl-legend">${l.map(S=>e`<div class="gl-li"><i style="background:${S.color}"></i><span>${S.label}</span><b>${Math.round(S.pct*100)}%</b></div>`)}</div>
          </div>`:e`<div class="glance-empty"><p>Add goals for 2027 to see all your rings here.</p><button class="btn btn-primary sm" onClick=${Yt}>New Year ideas</button></div>`}
        <div class="year-bar">
          <div class="yb-t"><span>${r?`Day ${r} of 365`:`2027 starts in ${h} day${h===1?"":"s"}`}</span><span>${Math.round(r/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${r/365*100}%"></i></div>
        </div>
        <div class="months">${O.map(S=>e`<div class="mo ${S.future?"future":""}" title=${`${Math.round(S.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(S.future?0:4,S.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[S.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>

    <${Ho} items=${[...t.quits.map(S=>({k:S.id,e:S.emoji,c:S.color,l:`${S.label}-free`,v:Math.floor(R(S,o)/K),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y($,0),u:"so far"}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length,u:"logged"},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length,u:"logged"},{k:"goals",i:"target",c:"#FF375F",l:"Goals",v:`${p}/${t.goals.length}`,u:"complete"},{k:"streak",i:"flame",c:"#FF9F0A",l:"Best streak",v,u:"on a habit"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(S=>S.beaten).length,u:"with SOS"},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"SOS time",v:Math.round(t.cravings.reduce((S,L)=>S+(L.secs||0),0)/60),u:"minutes ridden out"}]:[]]} />

    <${Ga} s=${t} />

    <div class="pad-x mt16"><${_} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${n} onChange=${s} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Xe} keys=${b} series=${[{name:"Mood",color:"#5AC8FA",values:u}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${S=>Kt[Math.round(S)-1]?.e??S} height=${170} />
      </div>
    </section>

    ${k.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&e`<${ma} series=${k} />`}
        <${Xe} keys=${b} series=${k} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${A&&e`<p class="insight">${A}</p>`}
      </div>
    </section>`}

    <${Ko} s=${t} />
  <//>`}var gn=!1,fn=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Jt({icon:t.i})?.s():t.e}</span>`,Go=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${fn} x=${t} /><span class="st-t"><b>${t.v}</b><small>${t.l} · ${t.u}</small></span></div>`;function Ho({items:t}){let[a,n]=g(gn),s=t.slice(0,3),o=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{o.length&&(C(),gn=!a,n(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&e`<span class="st-more">${a?"Show less":`${o.length} more`}<span class="st-chev">${f.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(l=>e`<span key=${l.k} class="st-big"><${fn} x=${l} /><b>${l.v}</b><small>${l.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${o.map((l,c)=>e`<${Go} key=${l.k} x=${l} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var Ns=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],xs=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Ko({s:t}){let a=[...t.cravings.map($=>new Date($.t)),...t.quits.flatMap($=>($.resets||[]).map(b=>_t(b.to)))],n=Array.from({length:7},()=>Array(6).fill(0));a.forEach($=>{n[($.getDay()+6)%7][Math.floor($.getHours()/4)]++});let s=Math.max(1,...n.flat()),o=null;n.forEach(($,b)=>$.forEach((u,k)=>{u&&(!o||u>o.n)&&(o={n:u,w:b,b:k})}));let i={};t.cravings.forEach($=>($.triggers||[]).forEach(b=>{i[b]=(i[b]||0)+1})),t.quits.forEach($=>($.resets||[]).forEach(b=>(b.triggers||[]).forEach(u=>{i[u]=(i[u]||0)+1})));let l=Object.entries(i).sort(($,b)=>b[1]-$[1]).slice(0,6),c=ss.map(()=>[]);Object.values(t.checkins).forEach($=>{if(!$.sleep)return;let b=t.quits.map(u=>$[u.id]).filter(u=>typeof u=="number");b.length&&c[$.sleep-1].push(b.reduce((u,k)=>u+k,0)/b.length)});let d=c.map($=>$.length?$.reduce((b,u)=>b+u,0)/$.length:null),r=[...c[0],...c[1]],h=[...c[3],...c[4]],m=$=>$.reduce((b,u)=>b+u,0)/$.length,p=r.length>=2&&h.length>=2?`After good sleep your cravings average ${m(h).toFixed(1)}/10, against ${m(r).toFixed(1)}/10 after a bad night.`:null,v=d.filter($=>$!=null).length>=2;return a.length<3&&!l.length&&!v?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${Ns.map($=>e`<span class="heat-h" key=${$}>${$}</span>`)}
          ${n.map(($,b)=>e`<span class="heat-w" key=${"w"+b}>${xs[b]}</span>${$.map((u,k)=>e`<i key=${b+"-"+k} title=${`${xs[b]} ${Ns[k]}: ${u}`}
            style=${`--a:${u?.18+u/s*.82:0}`} class=${u?"on":""}>${u||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${xs[o.w]} ${Ns[o.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${l.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${l.map(([$,b])=>e`<div class="bar-row" key=${$}>
          <span class="bar-l">${$}</span>
          <span class="bar-t"><i style="width:${b/l[0][1]*100}%"></i></span>
          <b>${b}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${v&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card pad bars">
        ${ss.map(($,b)=>d[b]!=null&&e`<div class="bar-row" key=${$}>
          <span class="bar-l">${$} sleep</span>
          <span class="bar-t"><i style="width:${d[b]/10*100}%;background:#BF5AF2"></i></span>
          <b>${d[b].toFixed(1)}</b>
        </div>`)}
        <p class="tiny muted">${p||"Average craving (out of 10) on days after each kind of night. Keep logging sleep to see a pattern."}</p>
      </div>
    </section>`}`}export{_o as a,Me as b,si as c,ai as d,ae as e,ni as f,ln as g,ri as h,oe as i,Kl as j,Si as k,ie as l,Al as m,ql as n,Ms as o,sl as p};
