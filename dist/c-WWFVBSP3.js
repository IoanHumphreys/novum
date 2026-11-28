import{A as Pt,B as Ct,a as ya,b as ka,c as wa,d as as,e as Sa,f as Ca,g as Aa,h as Da,i as Ea,j as Vt,l as Ta,m as ke,o as ns,p as xa,q as Fa,u as Ia,w as qa,z as Ya}from"./c-HTFALCW2.js";import{f as Ga}from"./c-WBA475PG.js";import{d as Ha}from"./c-I572ARG4.js";import{a as ls,e as La,g as Ba,h as Oa,i as bt,m as Pa,n as Ra,o as rs,p as Ot,q as Ce,u as Wa,v as ja}from"./c-B3FXC4OP.js";import{a as K,b as tt,c as qt,d as ut,e as ts,f as es,g as Lt,h as fe,i as va,j as ga,k as ss,l as ye,m as Bt,n as at,p as fa}from"./c-EFJX4U6Q.js";import{d as we,j as Se}from"./c-SJUV5H3X.js";import{c as Ma,d as os,e as is,f as Na}from"./c-AAJF4QMY.js";import{$ as ve,A as la,B as ra,E as Qe,G as ca,W as Ue,aa as da,ba as ua,c as et,d as Xs,ea as Ve,f as ze,fa as pa,ga as Je,i as Zs,j as ta,p as ea,q as sa,r as be,s as aa,t as _e,u as na,y as oa,z as ia}from"./c-YJQ2UKYE.js";import{$ as Ks,A as Ws,Ba as wt,Ca as $a,D as ue,Da as I,E as js,Ea as Ut,F as Re,G as yt,Ga as M,H as R,Ha as St,I as zt,Ia as _,J as _t,Ja as st,K as Qt,Ka as D,L as lt,La as B,M as Ys,Ma as G,N as We,Na as Ze,O as J,Oa as ha,P as Y,Pa as ma,Q as rt,Qa as E,R as Gs,Ra as ge,S as x,Sa as ba,T as xt,Ta as mt,V as je,W as F,X as pe,_ as Hs,aa as X,b as g,ba as W,c as H,ca as V,d as xs,da as Ye,e as ht,ea as $e,f as e,fa as zs,ga as _s,h as ce,i as de,ia as Qs,j as Tt,k as Fs,ka as Ft,l as Is,la as Ge,m as ct,ma as he,n as Mt,na as He,o as qs,oa as me,p as Ls,pa as It,q as Bs,qa as Us,r as Os,ra as Vs,s as dt,sa as kt,t as Ps,ta as Js,u as Rs,v as Kt,va as Ke,w as Pe,wa as Xe,xa as C,y as Nt,ya as z,za as f}from"./c-NX6V23XD.js";var ps=t=>`novum.sync:${t}`,us=new Set,Jt={state:"idle",at:0,error:""},Rt=null,Ee=null,cs=!1,Ae=!1,De=null,$s=()=>{try{return JSON.parse(localStorage.getItem(ps(Rt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},hs=t=>{try{localStorage.setItem(ps(Rt),JSON.stringify(t))}catch{}},ds=t=>{Jt={...Jt,...t},us.forEach(a=>a(Jt))},za=()=>Jt,_a=t=>(us.add(t),()=>us.delete(t));async function Ka(t){let a=await ze("PUT","/data",{data:x(),baseVersion:t.version});hs({version:a.version,dirty:!1})}async function nt(){if(!(!Rt||!et())){if(cs){Ae=!0;return}cs=!0,ds({state:"syncing"});try{let t=$s(),a=await ze("GET","/data");if(a.version>t.version){let n=x();!t.dirty||(a.data?.savedAt||0)>=(n.savedAt||0)?(pe(a.data,{remote:!0}),t={version:a.version,dirty:!1},hs(t)):(t={version:a.version,dirty:!0},await Ka(t))}else(t.dirty||a.version===0)&&await Ka({...t,version:a.version});ds({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Ae=!0:ds({state:t.offline?"offline":"error",error:t.message})}finally{cs=!1,Ae&&(Ae=!1,setTimeout(nt,300))}}}var Qa=()=>{document.visibilityState==="visible"&&nt()};function Qo(t){return Te(),Rt=t,De=xt((a,n)=>{if(n.remote)return;let s=$s();s.dirty||hs({...s,dirty:!0}),clearTimeout(Ee),Ee=setTimeout(nt,2e3)}),window.addEventListener("online",nt),document.addEventListener("visibilitychange",Qa),nt()}function Te(){De&&De(),De=null,clearTimeout(Ee),window.removeEventListener("online",nt),document.removeEventListener("visibilitychange",Qa),Rt=null,Jt={state:"idle",at:0,error:""}}async function Ua(){clearTimeout(Ee),Rt&&$s().dirty&&await nt()}function ms(t){try{localStorage.removeItem(ps(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var fs=()=>{let t=et()?.user?.id;return t?`novum.activity.${t}`:""};function Sn(){try{let t=JSON.parse(localStorage.getItem(fs())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function tn(t){try{fs()&&localStorage.setItem(fs(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var en=()=>{let t=Sn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},j=en(),Zt=new Set,ee=0,Xt=null,Me=new Set,jt=()=>Me.forEach(t=>t(j));function pt(){return Xt||(j={...j,refreshing:!0},jt(),Xt=(async()=>{try{let t=await ve(),a=t.items.filter(n=>!Zt.has(n.id));j={...t,items:a,unread:a.filter(n=>!n.read).length,loaded:!0,error:""},ee=Date.now(),tn(j)}catch(t){j={...j,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return j={...j,refreshing:!1},Xt=null,jt(),j})(),Xt)}function ai(){j={items:[],unread:0,loaded:!1},ee=0,Wt=null,jt()}function ni(){j=en(),ee=0,Wt=null,jt()}var sn=45e3,xe=null,an=()=>{document.visibilityState==="visible"&&Date.now()-ee>5e3&&pt()};function Cn(){xe||(xe=setInterval(()=>{document.visibilityState==="visible"&&pt()},sn),document.addEventListener("visibilitychange",an))}function An(){clearInterval(xe),xe=null,document.removeEventListener("visibilitychange",an)}function se(){let[t,a]=g(j);return H(()=>(Me.add(a),Cn(),Date.now()-ee>sn&&pt(),()=>{Me.delete(a),Me.size||An()}),[]),t}var Wt=null,ys=!1;function oi(){let t=se(),[a,n]=g(null);if(H(()=>{if(!t.loaded||t.error)return;if(Wt===null){Wt=new Set(t.items.map(l=>l.id));return}let i=t.items.filter(l=>!Wt.has(l.id)&&!l.read);t.items.forEach(l=>Wt.add(l.id)),i.length&&!ys&&(C(12),n({x:i[0],more:i.length-1,at:Date.now()}))},[t.items]),H(()=>{if(!a)return;let i=setTimeout(()=>n(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:o}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{C(),n(null),ln()}}>
    <${bt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${on(s)}${o>0&&e` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),n(null)}}>✕</span>
  </button>`}function nn(){let t=se();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${ln}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var bs=(t,a)=>{let n=Math.floor((a-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let s=Math.floor(n/60);if(s<24)return`${s}h ago`;let o=Math.floor(s/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Dn={kind:"water",e:"💧",l:"Watered your garden"},ws=t=>t.data?.kind==="water"?Dn:Nt.find(a=>a.kind===t.data?.kind)||Nt[0],ks={cheer:{c:"#FF375F",f:"cheers"},buddy_request:{e:"🤝",c:"#3B9BFF",f:"requests"},buddy_accepted:{e:"🤝",c:"#30D158",f:"requests"},follow:{e:"👤",c:"#BF5AF2",f:"requests"},follow_request:{e:"👤",c:"#BF5AF2",f:"requests"},follow_accepted:{e:"✓",c:"#30D158",f:"requests"},sos:{e:"🫁",c:"#64D2FF",f:"buddies"},milestone:{e:"🎉",c:"#FFD60A",f:"buddies"}},En=t=>t.kind==="cheer"?ws(t).e:t.kind==="milestone"&&t.data?.emoji==="💷"?"💷":ks[t.kind]?.e||"🔔";function on(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let n=ws(t);return e`${a} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function Tn(t){let a=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Mn(t,a){let n=new Date(a);n.setHours(0,0,0,0);let s=n.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var Nn={cheer:1,follow:1};function xn(t,a){let n=[];for(let s of t){let o=Mn(s.at,a);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(s)}for(let s of n){let o=[],i={};for(let l of s.rows)Nn[l.kind]&&s.rows.filter(c=>c.kind===l.kind).length>=2?(i[l.kind]||(i[l.kind]={group:!0,kind:l.kind,id:`g:${s.b}:${l.kind}`,items:[],at:l.at},o.push(i[l.kind])),i[l.kind].items.push(l)):o.push(l);s.rows=o}return n}var Fn=t=>t.filter(a=>!a.read).length;function te(t){j={...j,items:t,unread:Fn(t)},tn(j),jt()}var Va=4500;function Ne(t,a){let n=j.items.filter(l=>t.includes(l.id));if(!n.length)return;t.forEach(l=>Zt.add(l)),te(j.items.filter(l=>!t.includes(l.id)));let s=!1,o=!j.items.length&&t.length>1,i=Math.max(...n.map(l=>l.at));E(a,{ms:Va,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(l=>Zt.delete(l)),te([...j.items,...n].sort((l,c)=>c.at-l.at))}}}),setTimeout(async()=>{if(!s){try{await(o?Ve(null,i):Promise.all(t.map(l=>Ve(l))))}catch(l){t.forEach(c=>Zt.delete(c)),te([...j.items,...n].sort((c,d)=>d.at-c.at)),E(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>Zt.delete(l))}},Va+200)}function In(){at({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{C(15),Ne(j.items.map(t=>t.id),"All cleared")}})}async function vs(t){let a=j.items.filter(s=>t.includes(s.id));if(!a.length)return;let n=a.every(s=>s.read);C(10),te(j.items.map(s=>t.includes(s.id)?{...s,read:!n}:s));try{await Promise.all(t.map(s=>ua(s,n)))}catch(s){te(j.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),E(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Ja=88;function gs({onClear:t,onToggle:a,unread:n,children:s}){let[o,i]=g(0),[l,c]=g(!1),[d,r]=g(!1),p=ht(null),b=ht(0),u=w=>{b.current=w,i(w)},m=()=>{C(12),r(!0),setTimeout(t,260)},h=()=>{u(0),a()},v=w=>{let y=w.touches[0];p.current={x:y.clientX,y:y.clientY,base:b.current,dir:null}},$=w=>{let y=p.current;if(!y)return;let k=w.touches[0],q=k.clientX-y.x,P=k.clientY-y.y;y.dir||(Math.abs(q)>8&&Math.abs(q)>Math.abs(P)?(y.dir="h",c(!0)):Math.abs(P)>8&&(y.dir="v")),y.dir==="h"&&u(Math.max(-220,Math.min(140,y.base+q)))},A=()=>{let w=p.current;p.current=null,c(!1),!(!w||w.dir!=="h")&&(b.current>70?h():b.current<-160?m():u(b.current<-Ja/2?-Ja:0))};return e`<div class="act-swipe ${d?"gone":""} ${o<0||l?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${m}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${d?-420:o}px)`}
      onTouchStart=${v} onTouchMove=${$} onTouchEnd=${A} onTouchCancel=${A}
      onClickCapture=${w=>{b.current&&(w.stopPropagation(),w.preventDefault(),u(0))}}>
      ${s}
    </div>
  </div>`}var Xa=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function ln(){I(t=>e`<${qn} close=${t} />`,{tall:!0})}function qn({close:t}){let a=se(),n=z(6e4),[s,o]=g({}),[i,l]=g("all"),[c,d]=g({});H(()=>(ys=!0,()=>{ys=!1}),[]),H(()=>{pt().then($=>{$.unread&&da().then(()=>{j={...j,unread:0},jt()}).catch(()=>{})})},[]);let r=async($,A,w)=>{C(10);try{await A(),o(y=>({...y,[$.id]:w})),E(w),Ot()}catch(y){E(y.message),y.queued&&o(k=>({...k,[$.id]:"Will send when you’re back online"}))}},p=a.items.filter($=>i==="all"||ks[$.kind]?.f===i),b=xn(p,n),u=$=>s[$.id]?e`<div class="act-done">✓ ${s[$.id]}</div>`:$.kind==="sos"&&$.who.buddy?e`<${ls} who=${$.who} small class="act-cheers"
        onSent=${(A,w)=>o(y=>({...y,[$.id]:w?"Will send when you’re back online":`Sent ${A.e} ${A.l.toLowerCase()}`}))} />`:$.kind==="cheer"&&$.who.buddy?e`<button class="act-chip" onClick=${()=>r($,()=>ca($.who.username,"heart"),`Sent 💙 back to ${$.who.firstName}`)}>💙 Send one back</button>`:$.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r($,()=>Qe($.who.username,!0),`You and ${$.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r($,()=>Qe($.who.username,!1),"Declined")}>Decline</button></div>`:$.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r($,()=>Ue($.who.username,!0),`${$.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r($,()=>Ue($.who.username,!1),"Declined")}>Decline</button></div>`:null,m=$=>e`<div class="act-item ${$.read?"":"new"} ${$.kind==="sos"?"act-sos":""}">
    <button class="act-av" aria-label=${`Open ${$.who.firstName}’s profile`} onClick=${()=>rs($.who.username)}>
      <${bt} a=${$.who.avatar} name=${$.who.firstName} size=${44} />
      <i class="act-kind" style=${`background:${ks[$.kind]?.c||"#3B9BFF"}`} aria-hidden="true">${En($)}</i>
    </button>
    <div class="act-main">
      <div class="act-t">${on($)}</div>
      <div class="act-when">${bs($.at,n)}</div>
      ${u($)}
    </div>
    ${!$.read&&e`<i class="act-dot" aria-label="New"></i>`}
  </div>`,h=$=>{let A=$.data?.emoji==="💷";return e`<div class="act-ms-card ${A?"money":""} ${$.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${$.who.firstName}’s profile`} onClick=${()=>rs($.who.username)}><${bt} a=${$.who.avatar} name=${$.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${$.who.firstName}</b> hit a milestone · ${bs($.at,n)}</span>
        ${!$.read&&e`<i class="act-dot static" aria-label="New"></i>`}
      </div>
      <div class="ms-big">${A?"💷":"🎉"} ${$.data.label}</div>
      <div class="ms-sub">${$.data.quit}</div>
      ${s[$.id]?e`<div class="act-done">✓ ${s[$.id]}</div>`:$.who.buddy&&e`<${ls} who=${$.who} small class="ms-cheers"
          onSent=${(w,y)=>o(k=>({...k,[$.id]:y?"Will send when you’re back online":`Sent ${w.e} ${w.l.toLowerCase()}`}))} />`}
    </div>`},v=$=>{let A=c[$.id],w=$.items.some(k=>!k.read),y=[...new Set($.items.map(k=>$.kind==="cheer"?ws(k).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${w?"new":""}" aria-expanded=${!!A} onClick=${()=>{C(),d(k=>({...k,[$.id]:!k[$.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map($.items.map(k=>[k.who.username,k])).values()].slice(0,3).map((k,q)=>e`<span class="stack-av" key=${k.id} style=${`z-index:${3-q}`}><${bt} a=${k.who.avatar} name=${k.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Tn($.items)} ${$.kind==="cheer"?e`sent you ${$.items.length} cheers ${y}`:e`started following you`}</span>
          <span class="act-when">${bs($.items[0].at,n)} · ${A?"Hide":"Show all"}</span>
        </span>
        ${w&&e`<i class="act-dot" aria-label="New"></i>`}
      </button>
      ${A&&e`<div class="stack-list">${$.items.map(k=>e`<${gs} key=${k.id} unread=${!k.read} onClear=${()=>Ne([k.id],"Cleared")} onToggle=${()=>vs([k.id])}>${m(k)}<//>`)}</div>`}
    </div>`};return e`
    <${M} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${In}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${_} small options=${Xa} value=${i} onChange=${l} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span>📡 ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{C(),pt()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">📡</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{C(),pt()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="act-empty"><div class="act-empty-ic">🔔</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:p.length===0?e`<div class="act-empty sm"><b>Nothing here</b><p class="muted">No ${Xa.find($=>$.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:b.map($=>e`<section class="act-group" key=${$.b}>
          <h3 class="act-gh">${$.b}</h3>
          <div class="act-card">
            ${$.rows.map(A=>A.group?e`<${gs} key=${A.id} unread=${A.items.some(w=>!w.read)} onClear=${()=>Ne(A.items.map(w=>w.id),`Cleared ${A.items.length}`)} onToggle=${()=>vs(A.items.map(w=>w.id))}>${v(A)}<//>`:e`<${gs} key=${A.id} unread=${!A.read} onClear=${()=>Ne([A.id],"Cleared")} onToggle=${()=>vs([A.id])}>${A.kind==="milestone"?h(A):m(A)}<//>`)}
          </div>
        </section>`):e`<${ge} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var ae=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"progress",e:"📈",t:"Progress",d:"Rings, charts and your check-in calendar, so you can see how far you’ve come."},{tab:"profile",e:"🤝",t:"Profile",d:"Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],Ss=new Set,Cs=!1;function rn(){Cs=!0,Ss.forEach(t=>t(!0))}function ci({s:t,go:a}){let[n,s]=g(!t.tourDone||Cs),[o,i]=g(0),[l,c]=g(null);if(H(()=>{let u=m=>{i(0),s(m)};return Ss.add(u),()=>Ss.delete(u)},[]),H(()=>{n&&a(ae[o].tab,{quiet:!0})},[n,o]),xs(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let u=()=>{let m=document.querySelectorAll(".tabbar .tab")[o];if(m){let h=m.getBoundingClientRect();c(h.left+h.width/2)}};return u(),window.addEventListener("resize",u),()=>{window.removeEventListener("resize",u),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let d=ae[o],r=o===ae.length-1,p=()=>{C(15),Cs=!1,s(!1),a("home",{quiet:!0}),x().tourDone||F(u=>{u.tourDone=!0})},b=()=>{C(),r?p():i(o+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${d.e}</span><span class="tour-step">${o+1} of ${ae.length}</span>
        ${!r&&e`<button class="link sm tour-skip" onClick=${p}>Skip</button>`}</div>
      <h3 class="tour-t">${d.t}</h3>
      <p class="tour-d">${d.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${ae.map((u,m)=>e`<i class=${m===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&e`<button class="btn btn-plain sm" onClick=${()=>{C(),i(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${r?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&e`<i class="tour-arrow" key=${"a"+o} style=${`left:${l}px`}></i>`}
  </div>`}var cn=t=>zt(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function ne(){C(),I(t=>e`<${Ln} close=${t} />`,{tall:!0})}function Ln({close:t}){let[a,n]=g(x()),s=()=>n(x()),o=R(),i=a.events.filter(c=>c.date>=o&&!c.outcome).sort((c,d)=>c.date.localeCompare(d.date)),l=dt.filter(c=>a.plans[c]);return e`
    <${M} title="Plan ahead" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${D} header="Tough days coming up" footer="Novum reminds you the evening before and on the morning, then asks how it went.">
        ${i.map(c=>e`<${B} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===o?"Today":cn(c.date)} chevron
          onClick=${()=>Fe(c,s)} />`)}
        <${B} icon=${f.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>Fe(null,s)} />
      <//>
      <${D} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${l.map(c=>e`<${B} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${a.plans[c]}`} chevron onClick=${()=>As(c,s)} />`)}
        ${dt.filter(c=>!a.plans[c]).length>0&&e`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${dt.filter(c=>!a.plans[c]).map(c=>e`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>As(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function As(t,a){I(n=>e`<${Bn} trigger=${t} close=${()=>{n(),a?.()}} />`)}function Bn({trigger:t,close:a}){let[n,s]=g(x().plans[t]||""),o=()=>{C(12),F(i=>{i.plans={...i.plans},n.trim()?i.plans[t]=n.trim().slice(0,120):delete i.plans[t]}),E(n.trim()?"Plan saved 🧭":"Plan removed"),a()};return e`
    <${M} title=${`If: ${t.toLowerCase()}`} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${i=>s(i.target.value)}></textarea>
      <//>
      <${D} header="Ideas">
        <div class="chip-row">${(ue[t]||ue.Other).map(i=>e`<button key=${i} class="chip ${n===i?"on":""}" style="--c:#5E5CE6" onClick=${()=>{C(),s(i)}}>${i}</button>`)}</div>
      <//>
      ${x().plans[t]&&e`<button class="btn btn-plain danger block" onClick=${()=>{s(""),F(i=>{i.plans={...i.plans},delete i.plans[t]}),E("Plan removed"),a()}}>Remove this plan</button>`}
    </div>`}function Fe(t,a){I(n=>e`<${On} ev=${t} close=${()=>{n(),a?.()}} />`,{tall:!0})}function On({ev:t,close:a}){let[n,s]=g(t||{title:"",emoji:"🎉",date:R(lt(new Date,1)),trigger:"",plan:""}),o=r=>p=>s({...n,[r]:p.target.value}),i=n.title.trim()&&n.date,l=()=>{if(!i)return;C(12);let r={...n,title:n.title.trim().slice(0,40),plan:(n.plan||"").trim().slice(0,160)};F(p=>{t?p.events=p.events.map(b=>b.id===t.id?{...b,...r}:b):p.events=[...p.events,{...r,id:rt(),outcome:null}]}),E(t?"Saved":"Added. You’ll get a reminder the evening before 📅"),a()},c=n.trigger?ue[n.trigger]||[]:[],d=n.trigger&&x().plans[n.trigger];return e`
    <${M} title=${t?"Tough day":"Add a tough day"} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!i} onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${n.emoji} onInput=${o("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${n.title} onInput=${o("title")} /></div>
        <div class="emoji-strip">${js.map(r=>e`<button key=${r} class=${n.emoji===r?"on":""} onClick=${()=>s({...n,emoji:r})}>${r}</button>`)}</div>
      <//>
      <${D} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${R()} value=${n.date} onInput=${o("date")} /></span></label>
      <//>
      <${D} header="What might set you off?">
        <div class="chip-row">${dt.map(r=>e`<button key=${r} class="chip ${n.trigger===r?"on":""}" style="--c:#FF9F0A" onClick=${()=>{C(),s({...n,trigger:n.trigger===r?"":r})}}>${r}</button>`)}</div>
      <//>
      <${D} header="My plan" footer=${d&&!n.plan?e`Your if-then plan for ${n.trigger.toLowerCase()}: <b>${d}</b>. <button class="link sm" onClick=${()=>s({...n,plan:d})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${n.plan} onInput=${o("plan")}></textarea>
        ${c.length>0&&e`<div class="chip-row pad-chips">${c.map(r=>e`<button key=${r} class="chip" style="--c:#FF9F0A" onClick=${()=>{C(),s({...n,plan:n.plan?`${n.plan.replace(/[.\s]*$/,"")}. ${r}`:r})}}>＋ ${r}</button>`)}</div>`}
      <//>
      ${t&&e`<button class="btn btn-plain danger block" onClick=${()=>{F(r=>{r.events=r.events.filter(p=>p.id!==t.id)}),E("Removed"),a()}}>Delete</button>`}
    </div>`}function dn({s:t}){let a=R(),n=R(lt(new Date,-3)),s=R(lt(new Date,14)),o=t.events.filter(d=>!d.outcome&&d.date<a&&d.date>=n),i=t.events.filter(d=>!d.outcome&&d.date===a),l=t.events.filter(d=>!d.outcome&&d.date>a&&d.date<=s).sort((d,r)=>d.date.localeCompare(r.date));if(!o.length&&!i.length&&!l.length)return null;let c=(d,r)=>{C(r==="quit"?20:10),F(p=>{p.events=p.events.map(b=>b.id===d.id?{...b,outcome:r}:b)}),E(r==="quit"?`You got through ${d.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${ne}>See all</button></div>
    <div class="stack">
      ${o.map(d=>e`<div class="card ev-card ask" key=${d.id}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><b>How did ${d.title} go?</b><small>${cn(d.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(d,"quit")}>Stayed quit 💪</button><button class="btn btn-plain sm" onClick=${()=>c(d,"slip")}>I slipped</button></div>
      </div>`)}
      ${i.map(d=>e`<button class="card ev-card today tap" key=${d.id} onClick=${()=>Fe(d)}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${d.title}</b></span></div>
        ${d.plan?e`<p class="ev-plan"><span>Your plan</span>${d.plan}</p>`:e`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${l.length>0&&e`<div class="card list">${l.map(d=>{let r=Ys(new Date,zt(d.date));return e`<${B} key=${d.id} icon=${d.emoji} iconBg="#FF9F0A" title=${d.title} detail=${r===1?"Tomorrow":`in ${r} days`} chevron onClick=${()=>Fe(d)} />`})}</div>`}
    </div>
  </section>`}function un({s:t,picked:a,onPick:n}){let s=a.map(i=>t.plans[i]&&{t:i,p:t.plans[i]}).filter(Boolean)[0],o=[...dt].sort((i,l)=>(t.plans[l]?1:0)-(t.plans[i]?1:0));return e`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${o.map(i=>e`<button key=${i} class="chip sm ${a.includes(i)?"on":""} ${t.plans[i]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{C(),n(i)}}>${t.plans[i]?"🧭 ":""}${i}</button>`)}</div>
    ${s?e`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:a.length>0?e`<button class="link sm sos-plan-add" onClick=${()=>As(a[0])}>No plan for ${a[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Pn=mt(()=>import("./c-4NJM2GXC.js"),"openRecap");function wi({s:t,go:a}){let[n,s]=g(30),o=Date.now(),i=t.goals.filter(S=>S.period==="2027"),l=Mt.map(S=>{let L=i.filter(Z=>Z.category===S.id);return L.length?{...S,pct:L.reduce((Z,ot)=>Z+kt(ot,t).pct,0)/L.length,n:L.length}:null}).filter(Boolean),c=i.length?i.reduce((S,L)=>S+kt(L,t).pct,0)/i.length:0,d=qt.getTime(),r=o>=d?Math.min(365,Math.floor((o-d)/K)+1):0,p=Math.ceil((d-o)/K),u=t.goals.map(S=>kt(S,t)).filter(S=>S.pct>=1).length,m=t.goals.filter(S=>S.type==="habit").reduce((S,L)=>Math.max(S,It(L).value),0),h=t.quits.reduce((S,L)=>S+V(L,W(L,o)),0),v=Array.from({length:n},(S,L)=>R(lt(new Date,L-n+1))),$=v.map(S=>t.checkins[S]?.mood??null),A=t.quits.map(S=>({name:S.label,color:S.color,values:v.map(L=>t.checkins[L]?.[S.id]??null)})),w=(()=>{let S=Object.keys(t.checkins).sort().filter(T=>t.quits.some(U=>t.checkins[T][U.id]!=null));if(S.length<6)return null;let L=T=>{let U=T.flatMap($t=>t.quits.map(it=>t.checkins[$t][it.id]).filter(it=>it!=null));return U.reduce(($t,it)=>$t+it,0)/U.length},Z=Math.min(7,Math.floor(S.length/2)),ot=L(S.slice(0,Z)),ft=L(S.slice(-Z));if(ot===0)return null;let Dt=Math.round((ft-ot)/ot*100);return Dt<0?`Cravings are down ${-Dt}% compared with your first check-ins.`:Dt>0?`Cravings are up ${Dt}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};t.cravings.forEach(S=>(S.triggers||[]).forEach(L=>{y[L]=(y[L]||0)+1}));let k=Object.entries(y).sort((S,L)=>L[1]-S[1]).slice(0,6),q=Array(24).fill(0);t.cravings.forEach(S=>{q[new Date(S.t).getHours()]++});let P=q.indexOf(Math.max(...q)),Gt=`${tt(P)}:00–${tt((P+1)%24)}:00`,gt=new Set([...Object.keys(t.checkins),...t.goals.flatMap(S=>S.ticks||[])]),O=Array.from({length:12},(S,L)=>{let Z=new Date(2027,L+1,0).getDate(),ot=0;for(let ft=1;ft<=Z;ft++)gt.has(`2027-${tt(L+1)}-${tt(ft)}`)&&ot++;return{m:L,pct:ot/Z,future:new Date(2027,L,1)>o}});return e`<${St} title="Progress">
    <${Ha} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${Pn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>`}
    ${i.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${$a} size=${150} stroke=${14} gap=${3} rings=${l.slice(0,5).map(S=>({pct:S.pct,color:S.color}))}>
            <div class="gl-c"><b>${Math.round(c*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${l.map(S=>e`<div class="gl-li"><i style="background:${S.color}"></i><span>${S.label}</span><b>${Math.round(S.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${r?`Day ${r} of 365`:`2027 starts in ${p} day${p===1?"":"s"}`}</span><span>${Math.round(r/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${r/365*100}%"></i></div>
        </div>
        <div class="months">${O.map(S=>e`<div class="mo ${S.future?"future":""}" title=${`${Math.round(S.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(S.future?0:4,S.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[S.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Wn} items=${[...t.quits.map(S=>({k:S.id,e:S.emoji,c:S.color,l:`${S.label}-free`,v:Math.floor(W(S,o)/K),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y(h,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${u}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:m,u:m===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(S=>S.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((S,L)=>S+(L.secs||0),0)/60),u:"min"}]:[]]} />

    <${Ga} s=${t} />

    <div class="pad-x mt16"><${_} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${n} onChange=${s} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Ze} keys=${v} series=${[{name:"Mood",color:"#5AC8FA",values:$}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${S=>Kt[Math.round(S)-1]?.e??S} height=${170} />
      </div>
    </section>

    ${A.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${A.length>1&&e`<${ha} series=${A} />`}
        <${Ze} keys=${v} series=${A} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${w&&e`<p class="insight">${w}</p>`}
      </div>
    </section>`}

    <${Yn} s=${t} />
  <//>`}var pn=!1,$n=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Pt({icon:t.i})?.s():t.e}</span>`,hn=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,Rn=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${$n} x=${t} /><span class="st-t"><${hn} x=${t} /><small>${t.l}</small></span></div>`;function Wn({items:t}){let[a,n]=g(pn),s=t.slice(0,3),o=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{o.length&&(C(),pn=!a,n(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&e`<span class="st-more">${a?"Show less":`${o.length} more`}<span class="st-chev">${f.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(l=>e`<span key=${l.k} class="st-big"><${$n} x=${l} /><${hn} x=${l} /><small>${l.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${o.map((l,c)=>e`<${Rn} key=${l.k} x=${l} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var jn=["#FF453A","#FF9F0A","#C9A85C","#30D158","#5AC8FA"],Ds=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],Es=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Yn({s:t}){let a=[...t.cravings.map(m=>new Date(m.t)),...t.quits.flatMap(m=>(m.resets||[]).map(h=>_t(h.to)))],n=Array.from({length:7},()=>Array(6).fill(0));a.forEach(m=>{n[(m.getDay()+6)%7][Math.floor(m.getHours()/4)]++});let s=Math.max(1,...n.flat()),o=null;n.forEach((m,h)=>m.forEach((v,$)=>{v&&(!o||v>o.n)&&(o={n:v,w:h,b:$})}));let i={};t.cravings.forEach(m=>(m.triggers||[]).forEach(h=>{i[h]=(i[h]||0)+1})),t.quits.forEach(m=>(m.resets||[]).forEach(h=>(h.triggers||[]).forEach(v=>{i[v]=(i[v]||0)+1})));let l=Object.entries(i).sort((m,h)=>h[1]-m[1]).slice(0,6),c={};a.forEach(m=>{let h=R(m);c[h]=(c[h]||0)+1});let d=fa.map((m,h)=>{let v=Object.entries(t.checkins).filter(([,w])=>w.sleep===h+1),$=v.flatMap(([,w])=>t.quits.map(y=>w[y.id]).filter(y=>typeof y=="number")),A=v.reduce((w,[y])=>w+(c[y]||0),0);return{l:m,i:h,days:v.length,perDay:v.length?A/v.length:0,score:$.length?$.reduce((w,y)=>w+y,0)/$.length:null}}).filter(m=>m.days>0),r=d.length>=2,p=Math.max(0,...d.map(m=>m.perDay)),b=d.reduce((m,h)=>h.perDay>(m?.perDay??0)?h:m,null),u=r?p===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!l.length&&!r?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${Ds.map(m=>e`<span class="heat-h" key=${m}>${m}</span>`)}
          ${n.map((m,h)=>e`<span class="heat-w" key=${"w"+h}>${Es[h]}</span>${m.map((v,$)=>e`<i key=${h+"-"+$} title=${`${Es[h]} ${Ds[$]}: ${v}`}
            style=${`--a:${v?.18+v/s*.82:0}`} class=${v?"on":""}>${v||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${Es[o.w]} ${Ds[o.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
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
        ${d.map(m=>e`<div class="sl-row" key=${m.l} style=${`--c:${jn[m.i]}`}>
          <span class="sl-ic">${Pt({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${m.l} night</span><span class="sl-v"><b>${+m.perDay.toFixed(1)}</b> craving${m.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${p?Math.max(3,m.perDay/p*100):3}%`}></i></span>
            <small>${m.days} day${m.days===1?"":"s"} logged${m.score!=null?` · check-in craving ${+m.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${u}</p>
      </div>
    </section>`}`}var Gn=ba(()=>import("./c-JQ47VFV6.js"),"FlowGame",()=>e`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),Hn=300,Kn=["Breathe in","Hold","Breathe out"];function Ii({compact:t}){return e`<button class="sos tap ${t?"compact":""}" onClick=${oe}>
    <span class="sos-ic">🫁</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!t&&e`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${f.chevron()}</span>
  </button>`}function oe(){I(t=>e`<${zn} close=${t} />`,{tall:!0})}function zn({close:t}){let a=x(),[n]=g(Date.now()),s=z(250),[o,i]=g("ride"),[l,c]=g("breathe"),[d,r]=g(!0),[p,b]=g(a.quits.map(T=>T.id)),[u,m]=g([]),[h,v]=g([]),[$,A]=g(0),w=(s-n)/1e3,y=Math.max(0,Hn-Math.floor(w)),k=w%14,q=k<4?0:k<8?1:2,P=ht(q);H(()=>{o==="ride"&&P.current!==q&&(P.current=q,C(q===0?12:6))},[q]);let[Gt]=g(()=>{let T=a.quits,U=T.reduce((Q,Et)=>Q+V(Et,W(Et)),0),$t=[...Ps].sort(()=>Math.random()-.5).slice(0,4),it=a.reasons.map(Q=>({k:"Your reason",e:"💙",t:Q.text})),Ht=[{k:"Money saved",e:"💷",t:`${Y(U)} so far. This craving wants to take that back.`}];T.forEach(Q=>{let Et=W(Q)/K,Oe=Lt(Et);Ht.push({k:`${Q.label}-free`,e:Q.emoji,t:`${Math.floor(Et)} days in.${Oe.next?` ${Oe.next.label} in ${ut(Oe.next.days-Et)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),$t.forEach(Q=>Ht.push({k:"Try this now",e:Q.e,t:Q.t}));let Be=[];for(let Q=0;Q<Math.max(it.length,Ht.length);Q++)it[Q]&&Be.push(it[Q]),Ht[Q]&&Be.push(Ht[Q]);return Be}),gt=Gt[Math.floor(w/9)%Gt.length],[O,S]=g(null);H(()=>{Je("open").then(S).catch(()=>{})},[]);let L=T=>{C(15),r(T),A(Math.round(w)),i("log"),T&&Je("beaten").catch(()=>{})},Z=(T,U,$t)=>{C(),U(T.includes($t)?T.filter(it=>it!==$t):[...T,$t])},ot=()=>{let T=a.cravings.filter(U=>U.beaten).length+(d?1:0);F(U=>U.cravings.push({id:rt(),t:Date.now(),quitIds:p,triggers:u,beaten:d,secs:$})),h.forEach(U=>$e(U)),t(),E(d?`Craving beaten. That’s ${T} 🛡️`:h.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(o==="log")return e`
      <${M} title=${d?"Craving beaten":"That’s okay"} right=${e`<button class="link b" onClick=${ot}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${d?"🛡️":"🤝"}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${$<60?"Under a minute":`${Math.round($/60)} minute${Math.round($/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${D} header="Which craving?">
          <div class="chip-row">${a.quits.map(T=>e`<button class="chip big ${p.includes(T.id)?"on":""}" style="--c:${T.color}" onClick=${()=>Z(p,b,T.id)}>${T.emoji} ${T.label}</button>`)}</div>
        <//>
        <${D} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${dt.map(T=>e`<button class="chip big ${u.includes(T)?"on":""}" style="--c:#3B9BFF" onClick=${()=>Z(u,m,T)}>${T}</button>`)}</div>
        <//>
        ${!d&&e`<${D} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${a.quits.filter(T=>p.includes(T.id)).map(T=>e`<div class="row" key=${T.id}>
            <span class="row-ic tint-ic" style="--c:${T.color}">${T.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${T.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${st} on=${h.includes(T.id)} label=${`Restart ${T.label}`} onChange=${()=>Z(h,v,T.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${ot}>Save</button>
      </div>`;let ft=Math.floor(y/60),Dt=tt(y%60);return e`
    <${M} title="Craving SOS" left=${e`<button class="link" onClick=${t}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${l==="game"?e`<${Gn} onExit=${()=>{C(),c("breathe")}} />`:e`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Kn[q]}</div>
      </div>
      <div class="sos-timer">${y>0?e`<b>${ft}:${Dt}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:e`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      ${O&&e`<p class="sos-pulse">🌍 ${O.now>0?e`<b>${O.now===1?"Someone else is":`${O.now} others are`}</b> riding one out right now. `:""}${O.beaten>0?e`<b>${O.beaten}</b> craving${O.beaten===1?"":"s"} beaten on Novum in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
      <${ka} s=${a} />
      <${un} s=${a} picked=${u} onPick=${T=>m(u.includes(T)?u.filter(U=>U!==T):[...u,T])} />
      <div class="card sos-card" key=${gt.t}>
        <span class="sos-card-e">${gt.e}</span>
        <div><div class="sos-card-k">${gt.k}</div><div class="sos-card-t">${gt.t}</div></div>
      </div>
      <button class="sos-game" onClick=${()=>{C(),c("game")}}><span>🧩</span><span class="row-main"><b>Play a 2-minute puzzle instead</b><small>Keeping your eyes and mind busy weakens the craving</small></span></button>
      ${a.reasons.length===0&&e`<button class="link sm center-link" onClick=${Yt}>Add your reasons for quitting, so they show up here</button>`}`}
      <${Qn} />
      <div class="sos-actions">
        <button class="btn btn-primary block big ${y===0?"glow":""}" onClick=${()=>L(!0)}>I beat it 💪</button>
        <button class="btn btn-plain block" onClick=${()=>L(!1)}>I gave in</button>
      </div>
    </div>`}function Yt(){I(t=>e`<${_n} close=${t} />`,{tall:!0})}function _n({close:t}){let a=x(),[n,s]=g(""),o=l=>{l=l.trim(),l&&(C(10),F(c=>c.reasons.push({id:rt(),text:l})),s(""))},i=new Set(a.reasons.map(l=>l.text));return e`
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
        ${Rs.filter(l=>!i.has(l)).map(l=>e`<button class="row tap" key=${l} onClick=${()=>o(l)}>
          <span class="row-main"><span class="row-title">${l}</span></span>
          <span class="add-pill">${f.plus()}</span>
        </button>`)}
      <//>
    </div>`}function Qn(){let t=Ce(),[a,n]=g(0),[s,o]=g(0),[i,l]=g([]),[c,d]=g(!1),r=ht(0);if(H(()=>{if(!a)return;let b=async()=>{try{let h=(await ve()).items.filter(v=>v.kind==="cheer"&&v.at>=a-2e3).reverse();h.length>r.current&&C([12,40,12]),r.current=h.length,l(h)}catch{}};b();let u=setInterval(b,6e3);return()=>clearInterval(u)},[a]),!t.loaded||!t.buddies.length)return null;let p=async()=>{if(!c){d(!0),C(12);try{let b=await pa();o(b.sent),n(b.at||Date.now())}catch(b){E(b.message)}d(!1)}};return a?e`<div class="card sos-cheers">
    <div class="sos-cheers-h">💙 Sent to ${s} bud${s===1?"dy":"dies"}. ${i.length?"They’re with you:":"Their cheers will pop up here."}</div>
    ${i.map(b=>{let u=Nt.find(m=>m.kind===b.data.kind)||Nt[0];return e`<div class="sos-cheer" key=${b.id}><${bt} a=${b.who.avatar} name=${b.who.firstName} size=${30} /><span><b>${b.who.firstName}</b> ${u.e} ${u.l.toLowerCase()}</span></div>`})}
  </div>`:e`<button class="sos-ask" disabled=${c} onClick=${p}>
    <span>🤝</span><span class="row-main"><b>${c?"Asking…":"Ask my buddies for support"}</b><small>They’ll get a notification and can cheer you on</small></span>
  </button>`}function Yi({s:t}){let[a,n]=g("active"),o=t.goals.map(i=>({g:i,p:kt(i,t)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Ie}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${ma} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Ie}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>Ms()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${_} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${n} /></div>
      ${o.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Mt.map(i=>{let l=o.filter(({g:c})=>c.category===i.id);return l.length?e`<${D} key=${i.id} header=${i.label}>
          ${l.map(({g:c,p:d})=>e`<${Un} key=${c.id} g=${c} p=${d} />`)}
        <//>`:null})}`}`}function Un({g:t,p:a}){let n=(t.ticks||[]).includes(R());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>mn(t.id)}>
    <${wt} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${Ct} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Ke(t)?`Counts from ${J(me(t).start,{day:"numeric",month:"short"})}`:a.label} · ${ss(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Bt(t.id)}}>${f.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${f.chevron()}</span>`}
  </div>`}function mn(t){I(a=>e`<${Vn} id=${t} close=${a} />`,{tall:!0})}function Vn({id:t,close:a}){let n=x(),s=n.goals.find(u=>u.id===t),[o,i]=g("");if(!s)return e`<${M} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=kt(s,n),c=qs(s.category),d=R(),r=()=>at({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),F(u=>{u.goals=u.goals.filter(m=>m.id!==t)}),E("Goal deleted")}}),p=()=>{let u=parseFloat(o);Number.isNaN(u)||(C(12),F(m=>{let h=m.goals.find(v=>v.id===t);h.entries=[...h.entries||[],{id:rt(),date:d,value:u}]}),i(""))},b=null;if(s.type==="habit"){let u=(s.ticks||[]).includes(d),m=It(s),h=Vs(s),v=h.filter(y=>y.done).length,$=We(new Date),A=Array.from({length:12},(y,k)=>lt($,-7*(11-k))),w=new Set(s.ticks||[]);b=e`
      <button class="btn block big ${u?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Bt(t)}>
        ${u?e`${f.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${m.value}</b><span>${m.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${Us(s)}</b><span>best streak</span></div>`:e`<div><b>${v}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${h.map((y,k)=>e`<button class="wd ${y.done?"on":""} ${y.key===d?"today":""}" style="--c:${s.color}"
          disabled=${y.key>d} onClick=${()=>Bt(t,y.key)}><span>${"MTWTFSS"[k]}</span><i>${y.done?f.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${A.map(y=>e`<div class="heat-col">${Array.from({length:7},(k,q)=>{let P=R(lt(y,q));return e`<i class="${w.has(P)?"on":""} ${P>d?"future":""}" title=${J(P)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")b=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${J(me(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")b=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${Ts}>Log weight</button>`;else if(s.type==="numeric"){let u=[...s.entries||[]].reverse();b=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${o} onInput=${m=>i(m.target.value)} onKeyDown=${m=>m.key==="Enter"&&p()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${p}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${u.length>0&&e`<${D} header="History">
        ${u.slice(0,30).map(m=>e`<div class="row" key=${m.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${m.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${J(m.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>F(h=>{let v=h.goals.find($=>$.id===t);v.entries=v.entries.filter($=>$.id!==m.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let u=n.quits.find(m=>m.id===s.quitId)||n.quits[0];b=e`<div class="card pad info">${u.emoji} Linked to your ${u.label.toLowerCase()} counter. Every day you stay ${u.label.toLowerCase()}-free ${s.period==="2027"?`from ${J(Js(s,u))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{C(15),F(u=>{let m=u.goals.find(h=>h.id===t);m.done=!m.done,m.doneDate=m.done?d:null}),s.done||E("Milestone complete 🎉")}}>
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
        ${Ke(s)&&e`<div class="dh-note">Counts from ${J(me(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${ye(s)}</span><span class="chip">${ss(s)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${r}>Delete goal</button>
    </div>`}function Ms(t){I(a=>e`<${Jn} goal=${t} close=${a} />`,{tall:!0})}function Jn({goal:t={},close:a}){let n=!!t.id,[s,o]=g(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:x().quits[0]?.id||"",...t})),i=u=>o(m=>({...m,...u})),l=x(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",d=u=>i(u==="money"?{auto:"",unit:"£",mode:"sum"}:u==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(Ft(l.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:u,unit:s.auto||s.unit==="£"?"":s.unit}),r=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),p=s.name.trim()&&r&&(s.period==="2027"||s.end),b=()=>{if(!p)return;C(15);let u={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};F(m=>{if(n){let h=m.goals.findIndex(v=>v.id===t.id);h>=0&&(m.goals[h]={...m.goals[h],...u})}else m.goals.push({ticks:[],entries:[],...u,id:rt(),start:R(),createdAt:new Date().toISOString()})}),a(),E(n?"Goal updated":"Goal added")};return e`
    <${M} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!p} onClick=${b}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${Ct} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${u=>i({name:u.target.value})} maxlength="60" />
      </div>

      <${D} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${Ya.map(u=>e`<button key=${u.k} class="gi-btn ${Pt(s)?.k===u.k?"on":""}" aria-label=${u.l} aria-pressed=${Pt(s)?.k===u.k} onClick=${()=>{C(),i({icon:u.k,emoji:u.e})}}>${u.s()}</button>`)}</div>
      <//>
      <${D} header="Colour">
        <div class="swatches">${Ls.map(u=>e`<button class="sw ${s.color===u?"on":""}" style="--c:${u}" aria-label=${u} onClick=${()=>{C(),i({color:u})}}></button>`)}</div>
      <//>
      <${D} header="Category">
        <div class="chip-row">${Mt.map(u=>e`<button class="chip big ${s.category===u.id?"on":""}" style="--c:${u.color}" onClick=${()=>{C(),i({category:u.id})}}>${u.label}</button>`)}</div>
      <//>

      <${D} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${_} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...x().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${u=>i({type:u})} /></div>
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
      <button class="btn btn-primary block big" disabled=${!p} onClick=${b}>${n?"Save changes":"Add goal"}</button>
    </div>`}function Ie(){I(t=>e`<${Xn} close=${t} />`,{tall:!0})}function Xn({close:t}){let a=x(),n=Math.ceil((qt-Date.now())/K),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),o=c=>{C(15),F(d=>d.goals.push({ticks:[],entries:[],...c.make(d),preset:c.key,id:rt(),start:R(),createdAt:new Date().toISOString()})),E("Added to your goals")},i=c=>{let d=x().goals.find(p=>p.preset===c.key);if(!d)return;let r=()=>{C(10),F(p=>{p.goals=p.goals.filter(b=>b.preset!==c.key)}),E("Removed from your goals")};(d.ticks||[]).length||(d.entries||[]).length||d.done?at({title:"Remove goal",text:`Remove “${d.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:r}):r()},l=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${M} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Mt.map(c=>{let d=[...Bs(a),...Os].filter(r=>r.make(a).category===c.id);return d.length?e`<${D} key=${c.id} header=${c.label}>
          ${d.map(r=>{let p=r.make(a),b=s.has(r.key),u=a.goals.find(m=>m.preset===r.key);return e`<div class="row tap" key=${r.key} role="button" onClick=${()=>u?mn(u.id):Ms({...p,preset:r.key})}>
              <span class="row-ic tinted" style=${`--c:${p.color}`}><${Ct} g=${p} /></span>
              <span class="row-main"><span class="row-title">${p.name}</span><span class="row-sub">${l(p)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${p.name}`:`Add ${p.name}`}
                onClick=${m=>{m.stopPropagation(),b?i(r):o(r)}}>${b?f.check():f.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}function ie(){I(t=>e`<${Zn} close=${t} />`,{tall:!0})}function Zn({close:t}){let a=x(),n=new Set(a.quits.map(v=>v.kind)),s=Tt.filter(v=>!n.has(v.kind)),[o,i]=g(null),[l,c]=g(""),[d,r]=g(Qt(new Date)),[p,b]=g(""),u=o?Fs(o):null,m=o&&d&&(o!=="other"||l.trim()),h=()=>{C(15),F(v=>v.quits.push({id:o,kind:o,label:o==="other"?l.trim():u.label,emoji:u.emoji,color:u.color,start:d,monthly:parseFloat(p)||0,best:0,resets:[]})),t(),E(`${o==="other"?l.trim():u.label} added`)};return e`
    <${M} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!m} onClick=${h}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(v=>e`<button class="pick ${o===v.kind?"on":""}" style="--c:${v.color}" onClick=${()=>{C(),i(v.kind)}}>
          <span class="pick-e">${v.emoji}</span><span class="pick-l">${v.label}</span><span class="pick-tick">${f.check()}</span></button>`)}
      </div>
      ${o&&e`
        <${D} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${o==="other"&&e`<${G} label="What is it?"><input placeholder="e.g. Social media" maxlength="24" value=${l} onInput=${v=>c(v.target.value)} /><//>`}
          <${G} label="Quit at"><input type="datetime-local" value=${d} onInput=${v=>r(v.target.value)} /><//>
          <${G} label="Cost per month (£)"><input type="number" inputmode="decimal" placeholder="0" value=${p} onInput=${v=>b(v.target.value)} /><//>
        <//>
        <button class="btn btn-primary block big" disabled=${!m} onClick=${h}>Add</button>`}
    </div>`}function le(t){I(a=>e`<${eo} id=${t} close=${a} />`,{tall:!0})}function to(t){I(a=>e`<${so} id=${t} close=${a} />`,{tall:!0})}function eo({id:t,close:a}){let[n,s]=g(x());H(()=>xt(s),[]);let o=z(3e4),i=n.quits.find(h=>h.id===t);if(!i)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=W(i,o),c=l/K,d=X(i).getTime()>o,r=Lt(c),p=Math.max(i.best||0,l),b=V(i,l),u=Math.floor(l%K/36e5),m=(h,v,$)=>e`<button class="qv-act" onClick=${$}><span style=${`--c:${i.color}`}>${h}</span><small>${v}</small></button>`;return e`
    <${M} title=${`${i.emoji} ${i.label}`} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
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
        <div><b>${Math.floor(p/K)}</b><span>best run</span></div>
        <div><b>${Y(b,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${Y(_s(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!d&&m(f.share(),"Share",()=>Se(we([i],c,b)))}
        ${ct(i)&&m(f.pulse(),"Timeline",()=>re(t))}
        ${!d&&m(f.undo(),"I slipped",()=>{a(),setTimeout(()=>Ns(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>to(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${J(X(i),{day:"numeric",month:"short"})} · ${Y(i.monthly||0,0)}/month · ${yt(i)} min a day</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </div>`}function so({id:t,close:a}){let s=x().quits.find(v=>v.id===t),[o,i]=g(s?.start||""),[l,c]=g(String(s?.monthly??0)),[d,r]=g(String(s?yt(s):20));if(!s)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let p=Qt(lt(new Date,60)),b=o&&!Number.isNaN(_t(o).getTime())&&o<=p&&parseFloat(l)>=0,u=()=>{b&&(C(12),F(v=>{let $=v.quits.find(w=>w.id===t);$.start=o,$.monthly=parseFloat(l);let A=parseFloat(d);Number.isFinite(A)&&A>=0&&($.minutes=Math.min(1440,A))}),a())},m=()=>at({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Ut(),F(v=>{v.quits=v.quits.filter($=>$.id!==t)}),E(`${s.label} removed`)}}),h=parseFloat(l)||0;return e`
    <${M} title="Edit details" left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!b} onClick=${u}>Save</button>`} />
    <div class="sheet-body">
      <${D} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${G} label="Quit at"><input type="datetime-local" value=${o} max=${p} onInput=${v=>i(v.target.value)} /><//>
      <//>
      <${D} header="What it cost you" footer=${`About ${Y(h*12/52)} a week, or ${Y(h*12,0)} a year. If it varied, use a middle figure.`}>
        <${G} label="Per month (£)"><input type="number" inputmode="decimal" step="1" value=${l} onInput=${v=>c(v.target.value)} /><//>
      <//>
      <${D} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Re[s.kind]?` Usually ${Re[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${G} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${d} onInput=${v=>r(v.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${m}>Remove ${s.label} from Novum</button>
    </div>`}function re(t){I(a=>e`<${ao} initial=${t} close=${a} />`,{tall:!0})}function ao({initial:t,close:a}){let s=x().quits.filter(p=>ct(p)),[o,i]=g(t),l=s.find(p=>p.id===o)||s[0];if(!l)return e`<${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let c=W(l)/36e5,d=ct(l)||[],r=p=>p===0?"Before you start":p<1?`${Math.round(p*60)} minutes`:p<48?`${p} hours`:p<336?`${Math.round(p/24)} days`:p<1440?`${Math.round(p/168)} weeks`:p<8760?`${Math.round(p/730)} months`:"1 year";return e`
    <${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${_} small=${s.length>3} options=${s.map(p=>({value:p.id,label:`${p.emoji} ${p.label}`}))} value=${l.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${d.map(p=>{let b=c>=p.h;return e`<li class=${b?"done":""}>
            <span class="tl-dot">${b?f.check():""}</span>
            <div class="tl-when">${r(p.h)} · ${p.area}${b?"":e` <em>in ${ut((p.h-c)/24)}</em>`}</div>
            <div class="tl-title">${p.title}</div>
            <div class="tl-text">${p.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Is}</p>
    </div>`}function Ns(t){I(a=>e`<${no} id=${t} close=${a} />`,{tall:!0})}function no({id:t,close:a}){let n=x(),s=n.quits.filter(O=>X(O)<=new Date),[o,i]=g(t&&s.some(O=>O.id===t)?t:s[0]?.id),[l,c]=g("now"),[d,r]=g(Qt(new Date)),[p,b]=g([]),[u,m]=g(""),[h,v]=g(null),$=n.quits.find(O=>O.id===o);if(!$)return e`<${M} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(h)return e`
    <${M} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${$.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(h.best/K)}</b><span>best run (days)</span></div>
        <div><b>${Y(h.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(oe,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let A=l==="now"?new Date:_t(d),w=l==="now"||!Number.isNaN(A.getTime())&&A<=new Date&&A>=X($),y=Math.max(0,(w?A:new Date)-X($)),k=Math.max($.best||0,y),q=zs($)-W($),P=V($,q+y),Gt=O=>{C(6),b(p.includes(O)?p.filter(S=>S!==O):[...p,O])},gt=()=>{w&&($e($.id,{at:A,triggers:p,note:u.trim()}),C(15),v({best:k,life:P}))};return e`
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
      <${D} header="When" footer=${w?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${_} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${c} /></div>
        ${l==="earlier"&&e`<${G} label="At"><input type="datetime-local" value=${d} max=${Qt(new Date)} onInput=${O=>r(O.target.value)} /><//>`}
      <//>
      <${D} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${dt.map(O=>e`<button class="chip big ${p.includes(O)?"on":""}" aria-pressed=${p.includes(O)} onClick=${()=>Gt(O)}>${O}</button>`)}</div>
      <//>
      <${D} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${u} onInput=${O=>m(O.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(k/K)} day${Math.floor(k/K)===1?"":"s"}</b> stays on record.</span></div>
        ${$.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${Y(P,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!w} onClick=${gt}>Restart my counter</button>
    </div>`}var At=864e5;function bn({s:t}){let[a,n]=g(0),s=Ws(t.quits);if(!s.length)return null;let o=new Date,i=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/At),l=s[(i*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{C(),n(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="tip-e" aria-hidden="true">${l.e}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var oo=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function io(t,a,n=Date.now()){let s=n+a*At,o=t.quits.reduce((p,b)=>p+V(b,W(b,n)),0),i=t.quits.reduce((p,b)=>p+V(b,W(b,s)),0),l=[],c=[];for(let p of t.quits){let b=W(p,n),u=W(p,s);for(let h of ct(p)||[])h.h*36e5>b&&h.h*36e5<=u&&l.push({q:p,x:h});let m=de.filter(h=>h.days*At>b&&h.days*At<=u).pop();m&&c.push({q:p,m,days:Math.floor(u/At)})}let d=[...t.wishlist].sort((p,b)=>p.price-b.price).filter(p=>p.price>o&&p.price<=i),r=Math.max(0,...t.quits.map(p=>Math.floor(W(p,s)/At)));return{at:s,savedNow:o,savedThen:i,gain:i-o,unlocks:l,milestones:c,wishes:d,days:r}}function vn({s:t}){let a=z(6e4),[n,s]=g(182);if(!t.quits.length)return null;let o=io(t,n,a),i=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=o.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${_} small options=${oo} value=${n} onChange=${s} /></div>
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
  </section>`}function gn(t,a=Date.now()){let n=t.quits.reduce((o,i)=>o+W(i,a)/At*yt(i),0),s=t.quits.filter(o=>X(o).getTime()<=a).reduce((o,i)=>o+yt(i),0);return{hours:n/60,perDay:s}}var fn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function yn(){C(),I(t=>e`<${lo} close=${t} />`)}function lo({close:t}){let a=x(),[n,s]=g(Object.fromEntries(a.quits.map(i=>[i.id,String(yt(i))]))),o=()=>{C(12),F(i=>{i.quits.forEach(l=>{let c=parseFloat(n[l.id]);Number.isFinite(c)&&c>=0&&(l.minutes=Math.min(1440,c))})}),t()};return e`
    <${M} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>e`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[i.id]} onInput=${l=>s({...n,[i.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var ro=mt(()=>import("./c-OZXOQ3WE.js"),"startWorkout"),co=mt(()=>import("./c-OZXOQ3WE.js"),"openLogger");function kn({s:t,go:a}){let n=t.fitness||{},s=n.active,o=b=>Math.max(0,...(n.workouts||[]).filter(u=>u.rid===b.id).map(u=>u.start)),i=[...n.routines||[]].sort((b,u)=>o(b)-o(u))[0],l=(n.workouts||[]).some(b=>R(new Date(b.start))===R()),[c,d,r,p]=s?[s.name,"Workout in progress","Resume",co]:l?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>ro(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${p}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!s?f.check():f.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${r}</span>
  </button>`}function kl({s:t,go:a}){let n=z(6e4),s=R(),o=t.checkins[s],i=t.quits.reduce((k,q)=>k+(q.monthly||0),0),l=new Date(n).getHours(),c=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",d=t.goals.filter(k=>k.type==="habit"),r=t.quits.length>0,p=r&&t.quits.every(k=>k.start===t.quits[0].start),[b,u]=g(null),m=t.quits.find(k=>k.id===b)||t.quits[0],h=m?W(m,n)/K:0,v=Math.ceil((qt-n)/K),$=t.quits.filter(k=>ct(k)),A=t.quits.filter(k=>W(k,n)>0),w=()=>{C();let k=Math.min(...A.map(q=>W(q,Date.now())/K));Se(we(A,k,A.reduce((q,P)=>q+V(P,W(P,Date.now())),0)))},y=()=>Promise.all([Promise.resolve(nt()).catch(()=>{}),Ot(),pt()]);return e`<${St} title="Novum" eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${ce} titleRight=${e`<${nn} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${bt} a=${t.social?.avatar} name=${fe()} size=${36} /></button><span>${c}${fe()?`, ${fe()}`:""}.</span></p>
    <${qa} />

    ${!r&&e`<section class="group first"><h2 class="group-h">Training</h2><${kn} s=${t} go=${a} /></section>`}

    <section class="group ${r?"first":""}">
      ${A.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${w}>${f.share()} Share</button></div>`:e`<h2 class="group-h">${r?"Your streaks":"Get started"}</h2>`}
      ${r?e`<div class="stack">
        ${t.quits.map(k=>e`<${ho} key=${k.id} q=${k} />`)}
        ${t.quits.length<Tt.length&&e`<${$o} />`}
      </div>`:e`<button class="card add-first tap" onClick=${ie}>
        <span class="row-ic" style="background:#3B9BFF">${f.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>`}
    </section>

    ${r&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${oe}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Ns()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ne}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${f.chevron()}</span>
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

    <${ya} s=${t} />

    ${r&&e`<${dn} s=${t} />`}

    ${r&&e`<${bn} s=${t} />`}

    <${Wa} />

    ${r&&e`<${uo} s=${t} monthly=${i} now=${n} />`}

    ${r&&e`<${vn} s=${t} />`}

    ${r&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!p&&e`<${_} small options=${t.quits.map(k=>({value:k.id,label:k.label}))} value=${m.id} onChange=${u} />`}
      </div>
      <div class="badges">
        ${de.map(k=>{let q=h>=k.days;return e`<div class="badge ${q?"got":""}">
            <div class="badge-medal">${q?f.check():k.short}</div>
            <div class="badge-l">${k.label}</div>
            <div class="badge-s">${q?"Earned":`in ${ut(k.days-h)}`}</div>
          </div>`})}
      </div>
      ${p&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${o&&o.mood?e`
          <span class="cc-emoji">${Kt[o.mood-1].e}</span>
          <span class="cc-main"><b>Checked in · feeling ${Kt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(k=>`${k.label} craving ${o[k.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="cc-emoji pulse">✍️</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${f.chevron()}</span>
      </button>
      ${r&&e`<div class="mt8"><${kn} s=${t} go=${a} /></div>`}
      ${d.length>0&&e`<div class="card list mt8">
        ${d.map(k=>e`<${mo} key=${k.id} g=${k} />`)}
      </div>`}
    </section>

    ${$.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${$.map(k=>{let q=W(k,n)/36e5,P=ga(k,q);return e`<button class="row tap body-row" onClick=${()=>re(k.id)}>
            <span class="row-ic tint-ic" style="--c:${k.color}" title=${P.current?P.current.area:"Getting started"}>${P.current?va(P.current.area):"🌱"}</span>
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

    ${v>0?e`
      <button class="card ny-card tap" onClick=${Ie}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${v} day${v===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${()=>a("progress")}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function uo({s:t,monthly:a,now:n}){let s=gn(t,n);if(!(a>0)&&!s.perDay)return null;let o=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1);return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&e`<button class="wb-col tap" onClick=${qe}>
          <span class="kicker">${f.pound()} Money</span>
          <${po} quits=${t.quits} />
          <span class="mc-sub">${Y(a,0)} a month · ${Y(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&e`<button class="wb-col tap" onClick=${yn}>
          <span class="kicker">${f.clock()} Time</span>
          <div class="mc-big">${o}<small> hrs</small></div>
          <span class="mc-sub">About ${fn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&e`<button class="wb-wish tap" onClick=${qe}><${bo} s=${t} /></button>`}
    </div>
  </section>`}function po({quits:t}){let a=z(1e3);return e`<div class="mc-big">${Y(t.reduce((n,s)=>n+V(s,W(s,a)),0))}</div>`}function $o(){return e`<button class="card quit-card qc-add tap" onClick=${ie} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${f.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${f.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function ho({q:t}){let a=z(1e3),n=X(t).getTime();if(n>a){let{d:p,h:b,m:u}=Ye(n-a);return e`<button class="card quit-card tap" onClick=${()=>le(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${p}</b><small>${p===1?"day":"days"}</small></span><span><b>${tt(b)}</b><small>hrs</small></span><span><b>${tt(u)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${X(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=W(t,a),{d:o,h:i,m:l,s:c}=Ye(s),d=s/K,r=Lt(d);return e`<button class="card quit-card tap" onClick=${()=>le(t.id)} style="--qc:${t.color}">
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
        ${r.next?e`<span class="ring-txt" aria-label=${`Next milestone ${ts[r.next.days]}, ${es(r.next.days-d)} to go`}><small>next</small><b>${ts[r.next.days]}</b><small>in ${es(r.next.days-d)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${r.next?`Next milestone: ${r.next.label}, in ${ut(r.next.days-d)}`:"Every milestone earned. Legend."}</div>
  </button>`}function mo({g:t}){let a=(t.ticks||[]).includes(R()),n=It(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${Ct} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:ye(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),Bt(t.id)}}>${f.check()}</button>
  </div>`}var Le=(t,a=Date.now())=>t.quits.reduce((n,s)=>n+V(s,W(s,a)),0);function bo({s:t}){let a=z(6e4),n=Le(t,a),s=[...t.wishlist].sort((l,c)=>l.price-c.price);if(!s.length)return e`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let o=s.filter(l=>l.price<=n),i=s.find(l=>l.price>n);return e`<div class="wish-line">
    ${o.length>0&&e`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${i&&e`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(n/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/i.price*100)}%"></i></div>`}
  </div>`}function qe(){I(t=>e`<${vo} close=${t} />`,{tall:!0})}function vo({close:t}){let a=x(),n=z(1e3),s=Le(a,n),[o,i]=g("🎁"),[l,c]=g(""),[d,r]=g(""),p=[...a.wishlist].sort((h,v)=>h.price-v.price),b=new Set(a.wishlist.map(h=>h.name.toLowerCase())),u=h=>{C(10),F(v=>{v.wishlist.push({id:rt(),emoji:h.emoji||"🎁",name:h.name.trim().slice(0,40),price:+h.price})})},m=l.trim()&&parseFloat(d)>0;return e`
    <${M} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${p.length>0&&e`<${D} header="Saving for">
        ${p.map(h=>{let v=Math.min(1,s/h.price);return e`<div class="row wish-row" key=${h.id}>
            <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
            <span class="row-main"><span class="row-title">${h.name}</span>
              <span class="row-sub">${v>=1?"✓ You could buy this now":`${Y(h.price-s,0)} to go · ${Math.floor(v*100)}%`}</span>
              <span class="wl-bar"><i style="width:${v*100}%;${v>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y(h.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${h.name}`} onClick=${()=>F($=>{$.wishlist=$.wishlist.filter(A=>A.id!==h.id)})}>${f.trash()}</button>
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
      ${Pe.some(h=>!b.has(h.name.toLowerCase()))&&e`<${D} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Pe.filter(h=>!b.has(h.name.toLowerCase())).map(h=>e`<button class="row tap" key=${h.name} onClick=${()=>u(h)}>
          <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
          <span class="row-main"><span class="row-title">${h.name}</span></span>
          <span class="row-detail">${Y(h.price,0)}</span>
          <span class="add-pill">${f.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var go=mt(()=>import("./c-YLPWRRBQ.js"),"openAdmin"),fo=mt(()=>import("./c-CXYN3PG4.js"),"openPrivacy"),yo=mt(()=>import("./c-TLTC7WGW.js"),"openCredits"),N={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function ko(){let[t,a]=g(za());H(()=>_a(a),[]),z(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let l=Math.round((Date.now()-i)/6e4);return l<1?"just now":l<60?`${l} min ago`:`${Math.round(l/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:f.refresh,synced:f.cloud,offline:f.wifiOff,error:f.alert,idle:f.cloud}[t.state]();return e`<${B} icon=${o} tint=${t.state==="error"?N.danger:N.settings} title="Account sync" sub=${s} onClick=${()=>{C(),nt()}} />`}function wn(){let[t,a]=g(x());return H(()=>xt(n=>a(n)),[]),t}var wo=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function So({s:t}){let a=z(6e4),n=t.quits.filter(l=>X(l).getTime()<=a),s=n.length?Math.max(...n.map(l=>Math.floor(W(l,a)/864e5))):0,o=Le(t,a),i=Qs(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(o,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function Hl({s:t}){let[a,n]=g(0),s=async()=>{await Promise.all([Promise.resolve(nt()).catch(()=>{}),sa().catch(()=>{}),Ot(),pt()]),n($=>$+1)},o=t.profile,i=et()?.user||{},l=Ft(o),c=he(l,o.heightCm),d=He(c),r=t.quits.filter($=>ct($)),p=Ce(),b=z(6e4),u=Vt(),m=se(),h=[...new Set(m.items.filter($=>$.kind==="cheer"&&$.data?.kind==="water"&&b-$.at<7*864e5).map($=>$.who.firstName))],v=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Io}>${f.gear()}</button>`;return e`<${St} title="Profile" titleRight=${v} onRefresh=${s}>
    <${Pa} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${So} s=${t} />`}
    <section class="group"><${Oa} s=${t} waterers=${h} /></section>
    <section class="group"><${Ba} earned=${La(t,b)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Ra("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${N.social}`}>${f.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search by name or @username, or browse public profiles</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </section>

    <${D} header="Your quits">
      ${t.quits.map($=>{let A=X($).getTime(),w=Math.floor((b-A)/864e5);return e`<${B} key=${$.id} icon=${$.emoji} tint=${$.color} title=${$.label}
          detail=${A>b?"Quit day soon":wo(w,"day")} chevron onClick=${()=>le($.id)} />`})}
      ${t.quits.length<Tt.length&&e`<${B} icon=${f.plus()} tint=${N.tools} title="Add something to quit" chevron onClick=${ie} />`}
    <//>

    <${D} header="Staying quit">
      <${B} icon=${f.heart()} tint=${N.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Yt} />
      <${B} icon=${f.mail()} tint=${N.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${wa} />
      <${B} icon=${f.calendar()} tint=${N.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter($=>!$.outcome&&$.date>=R()).length||"Add"} chevron onClick=${ne} />
      ${t.quits.some($=>$.monthly>0)&&e`<${B} icon=${f.gift()} tint=${N.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${qe} />`}
    <//>

    <${D} header="Health">
      ${r.length>0&&e`<${B} icon=${f.pulse()} tint=${N.health} title="Recovery timeline" chevron onClick=${()=>re(r[0].id)} />`}
      <${B} icon=${f.person()} tint=${N.health} title="Body" chevron onClick=${Co}
        detail=${e`<span class="body-detail">${l?`${l.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${d.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${D} header="Friends">
      <${B} icon=${f.users()} tint=${N.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${ja} />    <//>


    <${D} header="Settings">
      <${B} icon=${f.bell()} tint=${N.settings} title="Notifications" detail=${as()?u.enabled?"On":"Off":"Not set up"} chevron onClick=${Do} />
      <${B} icon=${f.shield()} tint=${N.settings} title="Your data & privacy" chevron onClick=${To} />
      <${B} icon=${f.compass()} tint=${N.settings} title="Show the tour again" chevron onClick=${rn} />
      ${i.isAdmin&&e`<${B} icon=${f.sliders()} tint=${N.settings} title="Admin" chevron onClick=${go} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${ce}</span>
      <span class="tiny">Version 2.0</span>
    </div>
  <//>`}function Co(){I(t=>e`<${Ao} close=${t} />`,{tall:!0})}function Ao({close:t}){let n=wn().profile,s=Ft(n),o=he(s,n.heightCm),i=He(o),l=Ge(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return e`
    <${M} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D}>
        <${B} icon=${f.ruler()} tint=${N.health} title="Age and height" detail=${`${l??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${xo} />
        <${B} icon=${f.scale()} tint=${N.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${Ts} />
      <//>
      <${D} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Do(){I(t=>e`<${Eo} close=${t} />`,{tall:!0})}function Eo({close:t}){let a=wn();return e`
    <${M} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${zo} s=${a} header=${null} /></div>`}function To(){I(t=>e`<${Mo} close=${t} />`,{tall:!0})}function Mo({close:t}){let a=ht(),n=async s=>{let o=s.target.files[0];if(s.target.value="",!o)return;let i=await o.text(),l="";try{let c=JSON.parse(i);l=c.exportedAt?` from ${J(new Date(c.exportedAt))}`:""}catch{E("That file isn’t valid JSON");return}at({title:"Restore backup",text:`Replace everything in your account with the backup${l}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Ks(i),E("Backup restored")}catch(c){E(c.message)}}})};return e`
    <${M} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${D} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${ko} />
        <${B} icon=${f.doc()} tint=${N.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${fo} />
        <${B} icon=${f.star()} tint=${N.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${yo} />
      <//>
      <${D} header="Backups">
        <${B} icon=${f.share()} tint=${N.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${No} />
        <${B} icon=${f.download()} tint=${N.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${n} hidden />
      <//>
      <${D} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${B} icon=${f.undo()} tint=${N.danger} title="Start over" danger onClick=${()=>at({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Ut(),pe(Gs()),E("Fresh start")}})} />
      <//>
    </div>`}async function No(){let t=et()?.user||{},a=Hs({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`novum-backup-${R()}.json`,s=new File([a],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(s),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),E("Backup saved")}function xo(){I(t=>e`<${Fo} close=${t} />`)}function Fo({close:t}){let a=x().profile,[n,s]=g(a.dob||""),[o,i]=g(a.heightCm?String(a.heightCm):""),l=/^\d{4}-\d{2}-\d{2}$/.test(n)&&zt(n)<new Date,c=l&&+o>=100&&+o<=250,d=async()=>{if(n!==a.dob)try{await be({dob:n})}catch(r){E(r.message);return}F(r=>{r.profile.dob=n,r.profile.heightCm=Math.round(+o)}),C(12),t()};return e`
    <${M} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${l?`${Ge({dob:n})} years old`:""}>
        <${G} label="Date of birth"><input type="date" max=${R()} value=${n} onInput=${r=>s(r.target.value)} /><//>
        <${G} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${r=>i(r.target.value)} /><//>
      <//>
    </div>`}function Io(){I(t=>e`<${qo} close=${t} />`,{tall:!0})}function qo({close:t}){let a=et()?.user||{},[n,s]=g({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[o,i]=g(null),[l,c]=g(!1),d=Object.keys(n).some(u=>n[u].trim()!==(a[u]||"")),r=u=>m=>s({...n,[u]:m.target.value}),p=async()=>{c(!0),i(null);let u=Object.fromEntries(Object.keys(n).filter(m=>n[m].trim()!==(a[m]||"")).map(m=>[m,n[m].trim()]));try{await be(u),C(15),E("Account updated"),i(null)}catch(m){i({err:m.message})}c(!1)},b=()=>at({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await Lo()}});return e`
    <${M} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!d||l} onClick=${p}>${l?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${D} header="Your details" footer=${o?.err?e`<span class="err">${o.err}</span>`:`Member since ${a.createdAt?J(new Date(a.createdAt)):"–"}`}>
        <${G} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${u=>s({...n,firstName:Xe(u.target.value)})} /><//>
        <${G} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${u=>s({...n,lastName:Xe(u.target.value)})} /><//>
        <${G} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${r("username")} /><//>
        <${B} title="Email" detail=${a.email} chevron onClick=${Bo} />
      <//>
      <${D}>
        <${B} icon=${f.key()} tint=${N.settings} title="Change password" chevron onClick=${Po} />
        <${B} icon=${f.phone()} tint=${N.settings} title="Logged-in devices" chevron onClick=${Ho} />
        <${B} icon=${f.logout()} tint=${N.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${D} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${B} icon=${f.trash()} tint=${N.danger} title="Delete account" danger onClick=${Wo} />
      <//>
    </div>`}async function Lo(){let t=et()?.user?.id;try{await Ua()}catch{}try{await ke()}catch{}ns(),Te(),await ea(),je({wipe:!0}),t&&ms(t)}function Bo(){I(t=>e`<${Oo} close=${t} />`)}function Oo({close:t}){let[a,n]=g(""),[s,o]=g("email"),[i,l]=g(""),[c,d]=g(0),[r,p]=g(""),[b,u]=g(!1),m=a.trim().toLowerCase(),h=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)&&m!==(et()?.user?.email||"").toLowerCase(),v=async w=>{await be({email:m,emailToken:w}),C(20),E("Email updated"),t()},$=async()=>{u(!0),p("");try{(await Zs(m,et()?.user?.firstName)).skipped?await v():(d(Date.now()),o("code"))}catch(w){p(w.message)}u(!1)},A=async(w=i)=>{if(!(b||w.length!==6)){u(!0),p("");try{let y=await ta(m,w);await v(y.emailToken)}catch(y){p(y.message),l(""),u(!1)}}};return e`
    <${M} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${D} footer=${r?e`<span class="err">${r}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${G} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${w=>{p(""),n(w.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!h||b} onClick=${$}>${b?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${m}</b>.</p>
        <${os} value=${i} onChange=${w=>{p(""),l(w)}} onComplete=${A} />
        ${r&&e`<p class="wiz-err">${r}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||b} onClick=${()=>A()}>${b?"Confirming…":"Confirm"}</button>
        <${is} sentAt=${c} onResend=${$} />`}
    </div>`}function Po(){I(t=>e`<${Ro} close=${t} />`)}function Ro({close:t}){let[a,n]=g(""),[s,o]=g(""),[i,l]=g(""),[c,d]=g(!1),r=a&&s.length>=8,p=async()=>{d(!0),l("");try{await aa(a,s),C(15),E("Password changed"),t()}catch(b){l(b.message)}d(!1)};return e`
    <${M} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!r||c} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${D} footer=${i?e`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${G} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${b=>n(b.target.value)} /><//>
        <${G} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${b=>o(b.target.value)} /><//>
      <//>
    </div>`}function Wo(){I(t=>e`<${jo} close=${t} />`)}function jo({close:t}){let[a,n]=g(""),[s,o]=g(!1),[i,l]=g(""),[c,d]=g(!1),[r,p]=g(null),[b,u]=g(""),[m,h]=g(0),v=ht();H(()=>{r&&setTimeout(()=>v.current?.focus({preventScroll:!0}),350)},[r]);let $=async()=>{let y=et()?.user?.id;ns(),Te(),Ut(),Xs(null),je({wipe:!0}),y&&(ms(y),oa(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),E("Account deleted")},A=async(y=b)=>{if(!c){d(!0),l("");try{try{await ke()}catch{}await na(a,y),C(20),await $()}catch(k){d(!1),u(""),l(k.message),k.data?.needsCode&&p(r||{emailHint:"your email"})}}},w=async()=>{if(!(c||!a)){d(!0),l("");try{let y=await _e(a);if(y.skipped)return d(!1),A("");p({emailHint:y.emailHint}),h(Date.now()),u("")}catch(y){l(y.message)}d(!1)}};return e`
    <${M} title="Delete account" left=${e`<button class="link" onClick=${r?()=>{p(null),l(""),u("")}:t}>${r?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${r?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${r.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Na} email=${r.emailHint} />
          <${os} inputRef=${v} value=${b} onChange=${y=>{l(""),u(y)}} />
          <${is} sentAt=${m} onResend=${async()=>{try{await _e(a),h(Date.now()),u(""),E("New code sent")}catch(y){l(y.message)}}} />
          ${i&&e`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||c} onClick=${()=>A()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${D} header="Step 1 of 2 · Your password" footer=${i?e`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${G} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${y=>{l(""),n(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&w()} />
            <${Ma} on=${s} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${w}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function Ts(){I(t=>e`<${Yo} close=${t} />`,{tall:!0})}function Yo({close:t}){let a=x(),[n,s]=g(""),[o,i]=g(R()),l=[...a.profile.weights].sort((d,r)=>r.date.localeCompare(d.date)),c=()=>{let d=parseFloat(n);d>20&&d<400&&(C(12),F(r=>{r.profile.weights=r.profile.weights.filter(p=>p.date!==o),r.profile.weights.push({date:o,kg:d})}),s(""),E("Weight logged"))};return e`
    <${M} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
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
          ${l.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>F(r=>{r.profile.weights=r.profile.weights.filter(p=>p.date!==d.date)})}>${f.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Go=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let n=Math.floor(a/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let s=Math.floor(n/24);return`${s} day${s===1?"":"s"} ago`};function Ho(){I(t=>e`<${Ko} close=${t} />`,{tall:!0})}function Ko({close:t}){let[a,n]=g(null),[s,o]=g(""),i=async()=>{o("");try{n(await ia())}catch(r){o(r.message)}};H(()=>{i()},[]);let l=async r=>{C();try{await la(r.id),E(`Logged out of ${r.device}`),i()}catch(p){E(p.message)}},c=()=>at({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ra(),E("Other devices logged out"),i()}catch(r){E(r.message)}}}),d=a?a.sessions.filter(r=>!r.current).length:0;return e`
    <${M} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${ge} rows=${2} avatar />`}
      ${a&&e`<${D} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(r=>e`<div class="row" key=${r.id}>
          <span class="row-ic tinted" style="--c:${r.current?N.health:N.settings}">${/iPhone|Android|iPad/.test(r.device)?f.phone():f.laptop()}</span>
          <span class="row-main"><span class="row-title">${r.device}</span>
            <span class="row-sub">${r.current?"This device":`Last active ${Go(r.lastSeen)}`} · since ${J(new Date(r.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!r.current&&e`<button class="link sm danger" onClick=${()=>l(r)}>Log out</button>`}
        </div>`)}
      <//>
      ${d>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function zo({s:t,header:a="Notifications"}){let n=t.notifyPrefs,[s,o]=g(Vt()),[i,l]=g(!1),[c,d]=g(""),r=h=>F(v=>{v.notifyPrefs={...v.notifyPrefs,...h}}),p=as(),[,b]=g(0);H(()=>{let h=()=>{document.visibilityState==="visible"&&(o(Vt()),b(v=>v+1))};return document.addEventListener("visibilitychange",h),()=>document.removeEventListener("visibilitychange",h)},[]);let u=async h=>{if(!i){d(""),l(!0);try{h?(await Ta(),E("Notifications on 🔔")):(await ke(),E("Notifications off"))}catch(v){d(v.message)}o(Vt()),l(!1)}},m;return p?Aa()&&!Ca()?m="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":Sa()?Da()==="denied"&&!s.enabled?m=Ea("denied"):m="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":m="This browser doesn’t support push notifications.":m="Notifications aren’t set up on the server yet.",e`<${D} header=${a} footer=${c?e`<span class="err">${c}</span>`:m}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&e`<span class="row-sub">Working…</span>`}</span>
      ${p?e`<${st} on=${s.enabled} label="Notifications" onChange=${u} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${Fa()&&e`<${B} icon=${f.phone()} tint=${N.tools} title=${xa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ia} />`}
    ${s.enabled&&p&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${st} on=${n.milestones} label="Milestones" onChange=${h=>r({milestones:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&e`<input type="time" class="time-in" value=${n.checkinAt} onChange=${h=>h.target.value&&r({checkinAt:h.target.value})} />`}
        <${st} on=${n.checkin} label="Check-in reminder" onChange=${h=>r({checkin:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&e`<input type="time" class="time-in" value=${n.habitsAt} onChange=${h=>h.target.value&&r({habitsAt:h.target.value})} />`}
        <${st} on=${n.habits} label="Habit nudges" onChange=${h=>r({habits:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&e`<input type="time" class="time-in" value=${n.recapAt} onChange=${h=>h.target.value&&r({recapAt:h.target.value})} />`}
        <${st} on=${n.recap} label="Weekly recap" onChange=${h=>r({recap:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${st} on=${n.buddies} label="Buddy notifications" onChange=${h=>r({buddies:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${N.tools}`}>${f.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${st} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${h=>r({nudges:h})} />
      </div>`}
  <//>`}export{Qo as a,Te as b,ai as c,ni as d,se as e,oi as f,ln as g,ci as h,ne as i,wi as j,Ii as k,oe as l,Hl as m,Yi as n,Ms as o,kl as p};
