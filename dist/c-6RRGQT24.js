import{a as $t,c as Pa,d as ht,e as Ye}from"./c-IC6YGU2N.js";import{a as Ut,b as fa,c as ba,d as ga,e as ya,f as wa,g as We,i as ka,j as dt,l as Vt,m as Aa,n as Da,r as Ea,t as Ma}from"./c-M4QKQSAZ.js";import{b as ma,d as va}from"./c-HIXSOFMO.js";import{f as Ra}from"./c-LZOIEAM2.js";import{d as Ba}from"./c-JLP3OZUH.js";import{a as Zt,e as Fa,g as Ta,h as qa,i as me,m as Na,n as xa,o as es,p as Me,q as Ia,u as Oa,v as La}from"./c-PVHXHRJE.js";import{d as ut,i as pt}from"./c-TWLMAA7C.js";import{c as Sa,d as Jt,e as Xt,f as Ca}from"./c-HM4Q5HPW.js";import{a as G,b as ee,c as Ae,d as de,e as Ht,f as Kt,g as rt,h as lt,i as da,j as zt,k as ct,l as De,m as X,n as Qt,p as ua,q as pa,s as $a,t as Ee,u as ha}from"./c-5YG3QPF5.js";import{A as ea,B as ta,C as sa,F as Wt,H as aa,X as Yt,aa as na,ba as oa,c as J,ca as ia,d as Ks,f as Bt,fa as jt,j as zs,k as Qs,q as Us,r as Vs,s as nt,t as Js,u as Pt,v as Xs,z as Zs}from"./c-LJP6AXIJ.js";import{a as ca,b as Ce,c as he}from"./c-3KZZ4VWP.js";import{$ as Os,A as Ts,Aa as Gt,Ba as D,Ca as K,Da as v,F as qt,Fa as $e,G as ue,Ga as ra,H as W,Ha as x,I as qs,Ia as Be,J as Le,K as Re,Ka as M,L as oe,La as Pe,Ma as H,N as Ns,Na as se,O as z,Oa as E,P as Y,Pa as O,Q as le,Qa as P,R as xs,Ra as _t,S as I,Sa as la,T as ce,Ta as ot,Ua as F,V as Nt,Va as it,W as B,X as tt,Xa as ie,_ as Is,aa as Q,b as g,ba as L,c as j,ca as Ls,d as ks,da as xt,e as be,ea as Rs,f as t,fa as Bs,ga as V,h as Ze,ha as It,i as Oe,ia as Ps,j as ge,ja as Ws,k as Ss,ka as Ys,l as Cs,m as te,ma as js,n as ye,o as As,oa as ke,p as Ds,pa as Ot,q as Es,qa as st,r as Ms,ra as Lt,s as Fs,sa as at,ta as Se,ua as Gs,v as we,va as _s,w as Ft,wa as pe,x as et,xa as Hs,y as Tt,za as Rt}from"./c-MRJ3ZIKL.js";var ns=e=>`novum.sync:${e}`,as=new Set,je={state:"idle",at:0,error:""},Fe=null,ft=null,ts=!1,mt=!1,vt=null,os=()=>{try{return JSON.parse(localStorage.getItem(ns(Fe)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},is=e=>{try{localStorage.setItem(ns(Fe),JSON.stringify(e))}catch{}},ss=e=>{je={...je,...e},as.forEach(a=>a(je))},Ya=()=>je,ja=e=>(as.add(e),()=>as.delete(e));async function Wa(e){let a=await Bt("PUT","/data",{data:I(),baseVersion:e.version});is({version:a.version,dirty:!1})}async function Z(){if(!(!Fe||!J())){if(ts){mt=!0;return}ts=!0,ss({state:"syncing"});try{let e=os(),a=await Bt("GET","/data");if(a.version>e.version){let o=I();!e.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(tt(a.data,{remote:!0}),e={version:a.version,dirty:!1},is(e)):(e={version:a.version,dirty:!0},await Wa(e))}else(e.dirty||a.version===0)&&await Wa({...e,version:a.version});ss({state:"synced",at:Date.now(),error:""})}catch(e){e.status===409?mt=!0:ss({state:e.offline?"offline":"error",error:e.message})}finally{ts=!1,mt&&(mt=!1,setTimeout(Z,300))}}}var Ga=()=>{document.visibilityState==="visible"&&Z()};function Yo(e){return bt(),Fe=e,vt=ce((a,o)=>{if(o.remote)return;let s=os();s.dirty||is({...s,dirty:!0}),clearTimeout(ft),ft=setTimeout(Z,2e3)}),window.addEventListener("online",Z),document.addEventListener("visibilitychange",Ga),Z()}function bt(){vt&&vt(),vt=null,clearTimeout(ft),window.removeEventListener("online",Z),document.removeEventListener("visibilitychange",Ga),Fe=null,je={state:"idle",at:0,error:""}}async function _a(){clearTimeout(ft),Fe&&os().dirty&&await Z()}function rs(e){try{localStorage.removeItem(ns(e)),localStorage.removeItem(`novum.activity.${e}`)}catch{}}var gn=ie(()=>import("./c-IJQQL65R.js"),"openRecap");function gt(){x(e=>t`<${M} title="Progress" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${yn} /></div>`,{tall:!0})}function yn(){let[e,a]=g(I());return j(()=>ce(a),[]),t`<${wn} s=${e} />`}function wn({s:e}){let[a,o]=g(30),s=Date.now(),n=e.goals.filter(b=>b.period==="2027"),i=ye.map(b=>{let q=n.filter(ne=>ne.category===b.id);return q.length?{...b,pct:q.reduce((ne,re)=>ne+pe(re,e).pct,0)/q.length,n:q.length}:null}).filter(Boolean),r=n.length?n.reduce((b,q)=>b+pe(q,e).pct,0)/n.length:0,c=Ae.getTime(),h=s>=c?Math.min(365,Math.floor((s-c)/G)+1):0,d=Math.ceil((c-s)/G),f=e.goals.map(b=>pe(b,e)).filter(b=>b.pct>=1).length,l=e.goals.filter(b=>b.type==="habit").reduce((b,q)=>Math.max(b,Se(q).value),0),$=e.quits.reduce((b,q)=>b+V(q,L(q,s)),0),u=Array.from({length:a},(b,q)=>W(oe(new Date,q-a+1))),C=u.map(b=>e.checkins[b]?.mood??null),k=e.quits.map(b=>({name:b.label,color:b.color,values:u.map(q=>e.checkins[q]?.[b.id]??null)})),m=(()=>{let b=Object.keys(e.checkins).sort().filter(Et=>e.quits.some(Xe=>e.checkins[Et][Xe.id]!=null));if(b.length<6)return null;let q=Et=>{let Xe=Et.flatMap(Mt=>e.quits.map(Ie=>e.checkins[Mt][Ie.id]).filter(Ie=>Ie!=null));return Xe.reduce((Mt,Ie)=>Mt+Ie,0)/Xe.length},ne=Math.min(7,Math.floor(b.length/2)),re=q(b.slice(0,ne)),xe=q(b.slice(-ne));if(re===0)return null;let Je=Math.round((xe-re)/re*100);return Je<0?`Cravings are down ${-Je}% compared with your first check-ins.`:Je>0?`Cravings are up ${Je}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),w={};e.cravings.forEach(b=>(b.triggers||[]).forEach(q=>{w[q]=(w[q]||0)+1}));let y=Object.entries(w).sort((b,q)=>q[1]-b[1]).slice(0,6),S=Array(24).fill(0);e.cravings.forEach(b=>{S[new Date(b.t).getHours()]++});let A=S.indexOf(Math.max(...S)),N=`${ee(A)}:00–${ee((A+1)%24)}:00`,_=new Set([...Object.keys(e.checkins),...e.goals.flatMap(b=>b.ticks||[])]),U=Array.from({length:12},(b,q)=>{let ne=new Date(2027,q+1,0).getDate(),re=0;for(let xe=1;xe<=ne;xe++)_.has(`2027-${ee(q+1)}-${ee(xe)}`)&&re++;return{m:q,pct:re/ne,future:new Date(2027,q,1)>s}});return t`<div class="prog-sheet">
    <${Ba} s=${e} />
    ${e.quits.length>0&&t`<button class="card rc-card tap" onClick=${gn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>`}
    ${n.length>0&&t`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${ra} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(b=>({pct:b.pct,color:b.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(b=>t`<div class="gl-li"><i style="background:${b.color}"></i><span>${b.label}</span><b>${Math.round(b.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${d} day${d===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${U.map(b=>t`<div class="mo ${b.future?"future":""}" title=${`${Math.round(b.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(b.future?0:4,b.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[b.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Sn} items=${[...e.quits.map(b=>({k:b.id,e:b.emoji,c:b.color,l:`${b.label} free`,v:Math.floor(L(b,s)/G),u:"days"})),...e.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y($,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(e.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(e.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${f}/${e.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...e.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:e.cravings.filter(b=>b.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(e.cravings.reduce((b,q)=>b+(q.secs||0),0)/60),u:"min"}]:[]]} />

    <${Ra} s=${e} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${_t} keys=${u} series=${[{name:"Mood",color:"#5AC8FA",values:C}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${b=>we[Math.round(b)-1]?.e??b} height=${170} />
      </div>
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&t`<${la} series=${k} />`}
        <${_t} keys=${u} series=${k} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${m&&t`<p class="insight">${m}</p>`}
      </div>
    </section>`}

    <${Cn} s=${e} />
  </div>`}var Ha=!1,Ka=({x:e})=>t`<span class="row-ic tinted st-ic" style=${`--c:${e.c}`}>${e.i?Ce({icon:e.i})?.s():e.e}</span>`,za=({x:e})=>t`<b>${e.v}${e.u&&t`<em>${e.u}</em>`}</b>`,kn=({x:e,i:a})=>t`<div class="st-item" style=${`--i:${a}`}><${Ka} x=${e} /><span class="st-t"><${za} x=${e} /><small>${e.l}</small></span></div>`;function Sn({items:e}){let[a,o]=g(Ha),s=e.slice(0,3),n=e.slice(3);return t`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),Ha=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&t`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${v.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(r=>t`<span key=${r.k} class="st-big"><${Ka} x=${r} /><${za} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&t`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((r,c)=>t`<${kn} key=${r.k} x=${r} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var ls=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],cs=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Cn({s:e}){let a=[...e.cravings.map($=>new Date($.t)),...e.quits.flatMap($=>($.resets||[]).map(u=>Le(u.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach($=>{o[($.getDay()+6)%7][Math.floor($.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach(($,u)=>$.forEach((C,k)=>{C&&(!n||C>n.n)&&(n={n:C,w:u,b:k})}));let i={};e.cravings.forEach($=>($.triggers||[]).forEach(u=>{i[u]=(i[u]||0)+1})),e.quits.forEach($=>($.resets||[]).forEach(u=>(u.triggers||[]).forEach(C=>{i[C]=(i[C]||0)+1})));let r=Object.entries(i).sort(($,u)=>u[1]-$[1]).slice(0,6),c={};a.forEach($=>{let u=W($);c[u]=(c[u]||0)+1});let h=ua.map(($,u)=>{let C=Object.entries(e.checkins).filter(([,w])=>w.sleep===u+1),k=C.flatMap(([,w])=>e.quits.map(y=>w[y.id]).filter(y=>typeof y=="number")),m=C.reduce((w,[y])=>w+(c[y]||0),0);return{l:$,i:u,days:C.length,perDay:C.length?m/C.length:0,score:k.length?k.reduce((w,y)=>w+y,0)/k.length:null}}).filter($=>$.days>0),d=h.length>=2,p=Math.max(0,...h.map($=>$.perDay)),f=h.reduce(($,u)=>u.perDay>($?.perDay??0)?u:$,null),l=d?p===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][f.i]} night. ${f.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!r.length&&!d?null:t`
    ${a.length>=3&&t`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${ls.map($=>t`<span class="heat-h" key=${$}>${$}</span>`)}
          ${o.map(($,u)=>t`<span class="heat-w" key=${"w"+u}>${cs[u]}</span>${$.map((C,k)=>t`<i key=${u+"-"+k} title=${`${cs[u]} ${ls[k]}: ${C}`}
            style=${`--a:${C?.18+C/s*.82:0}`} class=${C?"on":""}>${C||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${cs[n.w]} ${ls[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${r.length>0&&t`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${r.map(([$,u])=>t`<div class="bar-row" key=${$}>
          <span class="bar-l">${$}</span>
          <span class="bar-t"><i style="width:${u/r[0][1]*100}%"></i></span>
          <b>${u}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${d&&t`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map($=>t`<div class="sl-row" key=${$.l} style=${`--c:${pa[$.i]}`}>
          <span class="sl-ic">${Ce({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${$.l} night</span><span class="sl-v"><b>${+$.perDay.toFixed(1)}</b> craving${$.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${p?Math.max(3,$.perDay/p*100):3}%`}></i></span>
            <small>${$.days} day${$.days===1?"":"s"} logged${$.score!=null?` · check-in craving ${+$.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var $s=()=>{let e=J()?.user?.id;return e?`novum.activity.${e}`:""};function Dn(){try{let e=JSON.parse(localStorage.getItem($s())||"null");return e&&Array.isArray(e.items)?e:null}catch{return null}}function Ja(e){try{$s()&&localStorage.setItem($s(),JSON.stringify({items:e.items,unread:e.unread,at:Date.now()}))}catch{}}var Xa=()=>{let e=Dn();return e?{items:e.items,unread:e.unread,loaded:!0,cachedAt:e.at}:{items:[],unread:0,loaded:!1}},R=Xa(),_e=new Set,Ke=0,Ge=null,yt=new Set,qe=()=>yt.forEach(e=>e(R));function ae(){return Ge||(R={...R,refreshing:!0},qe(),Ge=(async()=>{try{let e=await na(),a=e.items.filter(o=>!_e.has(o.id));R={...e,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},Ke=Date.now(),Ja(R)}catch(e){R={...R,loaded:!0,error:e.offline?"You’re offline.":"Couldn’t load your activity right now."}}return R={...R,refreshing:!1},Ge=null,qe(),R})(),Ge)}function ni(){R={items:[],unread:0,loaded:!1},Ke=0,Te=null,qe()}function oi(){R=Xa(),Ke=0,Te=null,qe()}var Za=45e3,kt=null,en=()=>{document.visibilityState==="visible"&&Date.now()-Ke>5e3&&ae()};function En(){kt||(kt=setInterval(()=>{document.visibilityState==="visible"&&ae()},Za),document.addEventListener("visibilitychange",en))}function Mn(){clearInterval(kt),kt=null,document.removeEventListener("visibilitychange",en)}function ze(){let[e,a]=g(R);return j(()=>(yt.add(a),En(),Date.now()-Ke>Za&&ae(),()=>{yt.delete(a),yt.size||Mn()}),[]),e}var Te=null,hs=!1;function ii(){let e=ze(),[a,o]=g(null);if(j(()=>{if(!e.loaded||e.error)return;if(Te===null){Te=new Set(e.items.map(r=>r.id));return}let i=e.items.filter(r=>!Te.has(r.id)&&!r.read);e.items.forEach(r=>Te.add(r.id)),i.length&&!hs&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[e.items]),j(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return t`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),ln()}}>
    <${me} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${rn(s)}${n>0&&t` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${v.plus()}</span>
  </button>`}function tn(){let e=ze();return t`<button class="icon-btn bell" aria-label=${`Activity${e.unread?`, ${e.unread} new`:""}`} onClick=${ln}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${e.unread>0&&t`<i class="bell-dot">${e.unread>9?"9+":e.unread}</i>`}
  </button>`}var ds=(e,a)=>{let o=Math.floor((a-e)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Fn={kind:"water",e:"💧",l:"Watered your garden"},sn=e=>e.data?.kind==="water"?Fn:Tt.find(a=>a.kind===e.data?.kind)||Tt[0],an={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},nn=e=>e.kind==="milestone"&&e.data?.emoji==="💷";function on(e){return e.kind==="cheer"&&e.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:nn(e)?{ic:"pound",c:"#30D158"}:an[e.kind]||{ic:"bell",c:"#3B9BFF"}}var Tn=({x:e})=>{let a=on(e);return t`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${v[a.ic]()}</i>`};function rn(e){let a=t`<b>${e.who.firstName}</b>`;switch(e.kind){case"cheer":{if(e.data?.kind==="water")return t`${a} watered your garden 💧`;let o=sn(e);return t`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return t`${a} wants to be buddies`;case"buddy_accepted":return t`You and ${a} are now buddies`;case"follow":return t`${a} started following you`;case"follow_request":return t`${a} wants to follow you`;case"follow_accepted":return t`${a} accepted your follow request`;case"sos":return t`${a} was having a craving and asked for support`;case"milestone":return t`${a} hit <b class="act-hl">${e.data.label}</b> ${e.data.quit}`;default:return t`${a}`}}function qn(e){let a=[...new Map(e.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?t`<b>${a[0]}</b>`:a.length===2?t`<b>${a[0]}</b> and <b>${a[1]}</b>`:t`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Nn(e,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return e>=s?"Today":e>=s-864e5?"Yesterday":e>=s-6*864e5?"This week":"Earlier"}var xn={cheer:1,follow:1};function In(e,a){let o=[];for(let s of e){let n=Nn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let r of s.rows)xn[r.kind]&&s.rows.filter(c=>c.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${s.b}:${r.kind}`,items:[],at:r.at},n.push(i[r.kind])),i[r.kind].items.push(r)):n.push(r);s.rows=n}return o}var On=e=>e.filter(a=>!a.read).length;function He(e){R={...R,items:e,unread:On(e)},Ja(R),qe()}var Qa=4500;function wt(e,a){let o=R.items.filter(r=>e.includes(r.id));if(!o.length)return;e.forEach(r=>_e.add(r)),He(R.items.filter(r=>!e.includes(r.id)));let s=!1,n=!R.items.length&&e.length>1,i=Math.max(...o.map(r=>r.at));F(a,{ms:Qa,action:{label:"Undo",onClick:()=>{s=!0,e.forEach(r=>_e.delete(r)),He([...R.items,...o].sort((r,c)=>c.at-r.at))}}}),setTimeout(async()=>{if(!s){try{await(n?jt(null,i):Promise.all(e.map(r=>jt(r))))}catch(r){e.forEach(c=>_e.delete(c)),He([...R.items,...o].sort((c,h)=>h.at-c.at)),F(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}e.forEach(r=>_e.delete(r))}},Qa+200)}function Ln(){X({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),wt(R.items.map(e=>e.id),"All cleared")}})}async function us(e){let a=R.items.filter(s=>e.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),He(R.items.map(s=>e.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(e.map(s=>ia(s,o)))}catch(s){He(R.items.map(n=>e.includes(n.id)?{...n,read:o}:n)),F(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Ua=88;function ps({onClear:e,onToggle:a,unread:o,children:s}){let[n,i]=g(0),[r,c]=g(!1),[h,d]=g(!1),p=be(null),f=be(0),l=w=>{f.current=w,i(w)},$=()=>{D(12),d(!0),setTimeout(e,260)},u=()=>{l(0),a()},C=w=>{let y=w.touches[0];p.current={x:y.clientX,y:y.clientY,base:f.current,dir:null}},k=w=>{let y=p.current;if(!y)return;let S=w.touches[0],A=S.clientX-y.x,N=S.clientY-y.y;y.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(N)?(y.dir="h",c(!0)):Math.abs(N)>8&&(y.dir="v")),y.dir==="h"&&l(Math.max(-220,Math.min(140,y.base+A)))},m=()=>{let w=p.current;p.current=null,c(!1),!(!w||w.dir!=="h")&&(f.current>70?u():f.current<-160?$():l(f.current<-Ua/2?-Ua:0))};return t`<div class="act-swipe ${h?"gone":""} ${n<0||r?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${$}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:n}px)`}
      onTouchStart=${C} onTouchMove=${k} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${w=>{f.current&&(w.stopPropagation(),w.preventDefault(),l(0))}}>
      ${s}
    </div>
  </div>`}var Va=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function ln(){x(e=>t`<${Rn} close=${e} />`,{tall:!0})}function Rn({close:e}){let a=ze(),o=K(6e4),[s,n]=g({}),[i,r]=g("all"),[c,h]=g({});j(()=>(hs=!0,()=>{hs=!1}),[]),j(()=>{ae().then(m=>{m.unread&&oa().then(()=>{R={...R,unread:0},qe()}).catch(()=>{})})},[]);let d=async(m,w,y)=>{D(10);try{await w(),n(S=>({...S,[m.id]:y})),F(y),Me()}catch(S){F(S.message),S.queued&&n(A=>({...A,[m.id]:"Will send when you’re back online"}))}},p=a.items.filter(m=>i==="all"||an[m.kind]?.f===i),f=In(p,o),l=m=>s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?t`<${Zt} who=${m.who} small class="act-cheers"
        onSent=${(w,y)=>n(S=>({...S,[m.id]:y?"Will send when you’re back online":`Sent ${w.e} ${w.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?t`<button class="act-chip" onClick=${()=>d(m,()=>aa(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?t`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Wt(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Wt(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Yt(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Yt(m.who.username,!1),"Declined")}>Decline</button></div>`:null,$=m=>t`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>es(m.who.username)}>
      <${me} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Tn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${rn(m)}</div>
      ${l(m)}
    </div>
    <span class="act-side"><span class="act-when">${ds(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,u=m=>{let w=nn(m);return t`<div class="act-ms-card ${w?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>es(m.who.username)}><${me} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ds(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${on(m).c}`} aria-hidden="true">${w?v.pound():v.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&t`<${Zt} who=${m.who} small class="ms-cheers"
          onSent=${(y,S)=>n(A=>({...A,[m.id]:S?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`}
    </div>`},C=m=>{let w=c[m.id],y=m.items.some(A=>!A.read),S=[...new Set(m.items.map(A=>m.kind==="cheer"?sn(A).e:"👤"))].slice(0,3).join("");return t`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${w?"open":""}" aria-expanded=${!!w} onClick=${()=>{D(),h(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,N)=>t`<span class="stack-av" key=${A.id} style=${`z-index:${3-N}`}><${me} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${qn(m.items)} ${m.kind==="cheer"?t`sent you ${m.items.length} cheers ${S}`:t`started following you`}</span>
          <span class="act-more">${w?"Hide":`Show all ${m.items.length}`}${v.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ds(m.items[0].at,o)}</span>${y&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${w&&t`<div class="stack-list">${m.items.map(A=>t`<${ps} key=${A.id} unread=${!A.read} onClear=${()=>wt([A.id],"Cleared")} onToggle=${()=>us([A.id])}>${$(A)}<//>`)}</div>`}
    </div>`},k=m=>m.rows.reduce((w,y)=>w+(y.group?y.items.filter(S=>!S.read).length:y.read?0:1),0);return t`
    <${M} title="Activity"
      left=${a.items.length>0?t`<button class="link act-clear-all" onClick=${Ln}>Clear all</button>`:null}
      right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&t`<div class="act-filter"><${H} small options=${Va} value=${i} onChange=${r} /></div>`}
      ${a.error&&a.items.length>0&&t`<div class="act-stale" role="status">
        <span class="act-stale-t">${v.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${v.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${v.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:p.length===0?t`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${Va.find(m=>m.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:f.map(m=>t`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${k(m)>0&&t`<small>${k(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(w=>w.group?t`<${ps} key=${w.id} unread=${w.items.some(y=>!y.read)} onClear=${()=>wt(w.items.map(y=>y.id),`Cleared ${w.items.length}`)} onToggle=${()=>us(w.items.map(y=>y.id))}>${C(w)}<//>`:t`<${ps} key=${w.id} unread=${!w.read} onClear=${()=>wt([w.id],"Cleared")} onToggle=${()=>us([w.id])}>${w.kind==="milestone"?u(w):$(w)}<//>`)}
          </div>
        </section>`):t`<${it} rows=${5} avatar />`}
      ${a.items.length>0&&t`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Ne=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Nova",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. You can change its look and name."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ms=new Set,vs=!1;function cn(){vs=!0,ms.forEach(e=>e(!0))}function di({s:e,go:a}){let[o,s]=g(!e.tourDone||vs),[n,i]=g(0),[r,c]=g(null);if(j(()=>{let l=$=>{i(0),s($)};return ms.add(l),()=>ms.delete(l)},[]),j(()=>{o&&a(Ne[n].tab,{quiet:!0})},[o,n]),ks(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let $=document.querySelector(`.tabbar .tab[data-tab="${Ne[n].tab}"]`);if($){let u=$.getBoundingClientRect();c(u.left+u.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let h=Ne[n],d=n===Ne.length-1,p=()=>{D(15),vs=!1,s(!1),a("home",{quiet:!0}),I().tourDone||B(l=>{l.tourDone=!0})},f=()=>{D(),d?p():i(n+1)};return t`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${f}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${n+1} of ${Ne.length}</span>
        ${!d&&t`<button class="link sm tour-skip" onClick=${p}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Ne.map((l,$)=>t`<i class=${$===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&t`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${f}>${d?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&t`<i class="tour-arrow" key=${"a"+n} style=${`left:${r}px`}></i>`}
  </div>`}function gi({s:e}){let[a,o]=g("active"),n=e.goals.map(i=>({g:i,p:pe(i,e)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return t`
    <button class="card ny-mini tap" onClick=${St}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>

    ${e.goals.length===0?t`<${ot} icon=${v.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${t`<div class="empty-actions"><button class="btn btn-primary" onClick=${St}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>bs()}>Create your own</button></div>`} />`:t`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&t`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${ye.map(i=>{let r=n.filter(({g:c})=>c.category===i.id);return r.length?t`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:c,p:h})=>t`<${Bn} key=${c.id} g=${c} p=${h} />`)}
        <//>`:null})}`}`}function Bn({g:e,p:a}){let o=(e.ticks||[]).includes(W());return t`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>dn(e.id)}>
    <${$e} pct=${a.pct} size=${46} stroke=${5} color=${e.color}><span class="ring-emoji ring-gi" style=${`color:${e.color}`}><${he} g=${e} /></span><//>
    <span class="row-main">
      <span class="row-title">${e.name}</span>
      <span class="row-sub">${Rt(e)?`Counts from ${z(at(e).start,{day:"numeric",month:"short"})}`:a.label} · ${zt(e)}</span>
    </span>
    ${e.type==="habit"?t`<button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),De(e.id)}}>${v.check()}</button>`:t`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${v.chevron()}</span>`}
  </div>`}function dn(e){x(a=>t`<${Pn} id=${e} close=${a} />`,{tall:!0})}function Pn({id:e,close:a}){let o=I(),s=o.goals.find(l=>l.id===e),[n,i]=g("");if(!s)return t`<${M} title="Goal" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=pe(s,o),c=As(s.category),h=W(),d=()=>X({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),B(l=>{l.goals=l.goals.filter($=>$.id!==e)}),F("Goal deleted")}}),p=()=>{let l=parseFloat(n);Number.isNaN(l)||(D(12),B($=>{let u=$.goals.find(C=>C.id===e);u.entries=[...u.entries||[],{id:le(),date:h,value:l}]}),i(""))},f=null;if(s.type==="habit"){let l=(s.ticks||[]).includes(h),$=Se(s),u=_s(s),C=u.filter(y=>y.done).length,k=Ns(new Date),m=Array.from({length:12},(y,S)=>oe(k,-7*(11-S))),w=new Set(s.ticks||[]);f=t`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>De(e)}>
        ${l?t`${v.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${$.value}</b><span>${$.unit} streak</span></div>
        ${s.perWeek>=7?t`<div><b>${Gs(s)}</b><span>best streak</span></div>`:t`<div><b>${C}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${u.map((y,S)=>t`<button class="wd ${y.done?"on":""} ${y.key===h?"today":""}" style="--c:${s.color}"
          disabled=${y.key>h} onClick=${()=>De(e,y.key)}><span>${"MTWTFSS"[S]}</span><i>${y.done?v.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(y=>t`<div class="heat-col">${Array.from({length:7},(S,A)=>{let N=W(oe(y,A));return t`<i class="${w.has(N)?"on":""} ${N>h?"future":""}" title=${z(N)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")f=t`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${z(at(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")f=t`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${fs}>Log weight</button>`;else if(s.type==="numeric"){let l=[...s.entries||[]].reverse();f=t`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${$=>i($.target.value)} onKeyDown=${$=>$.key==="Enter"&&p()} />
        <button class="btn btn-primary sm" disabled=${n===""} onClick=${p}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&t`<${E} header="History">
        ${l.slice(0,30).map($=>t`<div class="row" key=${$.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${$.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${z($.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>B(u=>{let C=u.goals.find(k=>k.id===e);C.entries=C.entries.filter(k=>k.id!==$.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let l=o.quits.find($=>$.id===s.quitId)||o.quits[0];f=t`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${s.period==="2027"?`from ${z(Hs(s,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else f=t`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),B(l=>{let $=l.goals.find(u=>u.id===e);$.done=!$.done,$.doneDate=$.done?h:null}),s.done||F("Milestone complete 🎉")}}>
      ${s.done?t`${v.check()} Completed`:"Mark as complete"}</button>`;return t`
    <${M} left=${t`<button class="link" onClick=${()=>bs(s)}>Edit</button>`}
      right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${$e} pct=${r.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${he} g=${s} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Rt(s)&&t`<div class="dh-note">Counts from ${z(at(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${ct(s)}</span><span class="chip">${zt(s)}</span></div>
      </div>
      ${f}
      <button class="btn btn-plain danger block mt16" onClick=${d}>Delete goal</button>
    </div>`}function bs(e){x(a=>t`<${Wn} goal=${e} close=${a} />`,{tall:!0})}function Wn({goal:e={},close:a}){let o=!!e.id,[s,n]=g(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:I().quits[0]?.id||"",...e})),i=l=>n($=>({...$,...l})),r=I(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",h=l=>i(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(ke(r.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:l,unit:s.auto||s.unit==="£"?"":s.unit}),d=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),p=s.name.trim()&&d&&(s.period==="2027"||s.end),f=()=>{if(!p)return;D(15);let l={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};B($=>{if(o){let u=$.goals.findIndex(C=>C.id===e.id);u>=0&&($.goals[u]={...$.goals[u],...l})}else $.goals.push({ticks:[],entries:[],...l,id:le(),start:W(),createdAt:new Date().toISOString()})}),a(),F(o?"Goal updated":"Goal added")};return t`
    <${M} title=${o?"Edit goal":"New goal"}
      left=${t`<button class="link" onClick=${a}>Cancel</button>`}
      right=${t`<button class="link b" disabled=${!p} onClick=${f}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${he} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${l=>i({name:l.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${ca.map(l=>t`<button key=${l.k} class="gi-btn ${Ce(s)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${Ce(s)?.k===l.k} onClick=${()=>{D(),i({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Ds.map(l=>t`<button class="sw ${s.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{D(),i({color:l})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${ye.map(l=>t`<button class="chip big ${s.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{D(),i({category:l.id})}}>${l.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...I().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${l=>i({type:l})} /></div>
        ${s.type==="habit"&&t`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{D(),i({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{D(),i({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&t`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&t`<input type="time" class="time-in" value=${s.remindAt} onChange=${l=>l.target.value&&i({remindAt:l.target.value})} />`}
          <${se} on=${!!s.remindAt} label="Reminder" onChange=${l=>i({remindAt:l?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&t`
          <div class="pad"><${H} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${h} /></div>
          ${!s.auto&&c!=="money"&&t`<${P} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${l=>i({unit:l.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&t`<${P} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${l=>i({startValue:l.target.value})} /><//>`}
          <${P} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${l=>i({target:l.target.value})} /><//>
`}
        ${s.type==="quit"&&t`<div class="pad"><${H} options=${r.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${s.quitId} onChange=${l=>i({quitId:l})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${l=>i({period:l})} /></div>
        ${s.period==="date"&&t`<${P} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${l=>i({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!p} onClick=${f}>${o?v.check():v.plus()} ${o?"Save changes":"Add goal"}</button>
    </div>`}function St(){x(e=>t`<${Yn} close=${e} />`,{tall:!0})}function Yn({close:e}){let a=I(),o=Math.ceil((Ae-Date.now())/G),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),n=c=>{D(15),B(h=>h.goals.push({ticks:[],entries:[],...c.make(h),preset:c.key,id:le(),start:W(),createdAt:new Date().toISOString()})),F("Added to your goals")},i=c=>{let h=I().goals.find(p=>p.preset===c.key);if(!h)return;let d=()=>{D(10),B(p=>{p.goals=p.goals.filter(f=>f.preset!==c.key)}),F("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?X({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:d}):d()},r=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return t`
    <${M} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${ye.map(c=>{let h=[...Es(a),...Ms].filter(d=>d.make(a).category===c.id);return h.length?t`<${E} key=${c.id} header=${c.label}>
          ${h.map(d=>{let p=d.make(a),f=s.has(d.key),l=a.goals.find($=>$.preset===d.key);return t`<div class="row tap" key=${d.key} role="button" onClick=${()=>l?dn(l.id):bs({...p,preset:d.key})}>
              <span class="row-ic tinted" style=${`--c:${p.color}`}><${he} g=${p} /></span>
              <span class="row-main"><span class="row-title">${p.name}</span><span class="row-sub">${r(p)}</span></span>
              <button class="add-pill ${f?"on":""}" aria-pressed=${f} aria-label=${f?`Remove ${p.name}`:`Add ${p.name}`}
                onClick=${$=>{$.stopPropagation(),f?i(d):n(d)}}>${f?v.check():v.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Ct=e=>{let a=e.trim();return a&&a[0].toUpperCase()+a.slice(1)},gs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],jn=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function un({emoji:e,color:a,onEmoji:o,onColor:s}){let n=gs.includes(e)?gs:[e,...gs];return t`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>t`<button key=${i} role="radio" aria-checked=${i===e} class="ql-e ${i===e?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${jn.map(i=>t`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function Qe(){x(e=>t`<${Gn} close=${e} />`,{tall:!0})}function Gn({close:e}){let a=I(),o=new Set(a.quits.map(A=>A.kind)),s=ge.filter(A=>A.custom||!o.has(A.kind)),[n,i]=g(null),[r,c]=g(""),[h,d]=g(Re(new Date)),[p,f]=g(""),[l,$]=g("month"),[u,C]=g("✨"),[k,m]=g("#5AC8FA"),w=n?Ss(n):null,y=n&&h&&(n!=="other"||r.trim()),S=()=>{D(15),B(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${le()}`:n,kind:n,label:n==="other"?Ct(r).slice(0,24):w.label,emoji:n==="other"?u:w.emoji,color:n==="other"?k:w.color,start:h,monthly:xt(parseFloat(p)||0,l),costPer:l,best:0,resets:[]})),e(),F(`${n==="other"?Ct(r):w.label} added`)};return t`
    <${M} title="Add something to quit" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!y} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>t`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${v.check()}</span></button>`)}
      </div>
      ${n&&t`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${n==="other"&&t`<${P} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>c(A.target.value)} /><//>`}
          <${P} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>d(A.target.value)} /><//>
          <${Qt} value=${p} per=${l} onValue=${f} onPer=${$} />
        <//>
        ${n==="other"&&t`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${un} emoji=${u} color=${k} onEmoji=${C} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${S}>Add</button>`}
    </div>`}function Ue(e){x(a=>t`<${Hn} id=${e} close=${a} />`,{tall:!0})}function _n(e){x(a=>t`<${Kn} id=${e} close=${a} />`,{tall:!0})}function Hn({id:e,close:a}){let[o,s]=g(I());j(()=>ce(s),[]);let n=K(3e4),i=o.quits.find(u=>u.id===e);if(!i)return t`<${M} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=L(i,n),c=r/G,h=Q(i).getTime()>n,d=rt(c),p=Math.max(i.best||0,r),f=V(i,r),l=Math.floor(r%G/36e5),$=(u,C,k)=>t`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${u}</span><small>${C}</small></button>`;return t`
    <${M} title=${`${i.emoji} ${i.label}`} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${$e} pct=${h?0:d.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?t`<b>${de(-c)}</b><span>until you start</span>`:t`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&d.next&&t`<p class="qv-next">${de(d.next.days-c)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(p/G)}</b><span>best run</span></div>
        <div><b>${Y(f,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&t`<p class="muted center tiny">Saved overall, slips included: <b>${Y(Ys(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&$(v.share(),"Share",()=>pt(ut([i],c,f)))}
        ${te(i)&&$(v.pulse(),"Timeline",()=>Ve(e))}
        ${!h&&$(v.undo(),"I slipped",()=>{a(),setTimeout(()=>ys(e),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>_n(e)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${z(Q(i),{day:"numeric",month:"short"})} · ${Bs(i)} · ${ue(i)} min a day</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </div>`}function Kn({id:e,close:a}){let s=I().quits.find(_=>_.id===e),[n,i]=g(s?.start||""),[r,c]=g(Rs(s)),[h,d]=g(s?.costPer||"month"),[p,f]=g(String(s?ue(s):20)),[l,$]=g(s?.emoji||"✨"),[u,C]=g(s?.color||"#5AC8FA"),[k,m]=g(s?.label||"");if(!s)return t`<${M} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let w=Re(oe(new Date,60)),y=s.kind==="other",S=n&&!Number.isNaN(Le(n).getTime())&&n<=w&&!(parseFloat(r)<0)&&(!y||k.trim()),A=()=>{S&&(D(12),B(_=>{let U=_.quits.find(q=>q.id===e);U.start=n,U.emoji=l,U.color=u,y&&(U.label=Ct(k).slice(0,24)),U.monthly=xt(parseFloat(r)||0,h),U.costPer=h;let b=parseFloat(p);Number.isFinite(b)&&b>=0&&(U.minutes=Math.min(1440,b))}),a())},N=()=>X({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Be(),B(_=>{_.quits=_.quits.filter(U=>U.id!==e)}),F(`${s.label} removed`)}});return t`
    <${M} title="Edit details" left=${t`<button class="link" onClick=${a}>Cancel</button>`} right=${t`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${u}">${l}</span><b>${y&&Ct(k)||s.label}</b></div>
      ${y&&t`<${E} header="Name"><${P} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${_=>m(_.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${un} emoji=${l} color=${u} onEmoji=${$} onColor=${C} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${P} label="Quit at"><input type="datetime-local" value=${n} max=${w} onInput=${_=>i(_.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Qt} value=${r} per=${h} onValue=${c} onPer=${d} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${qt[s.kind]?` Usually ${qt[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${P} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${p} onInput=${_=>f(_.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${N}>Remove ${s.label} from Renuvia</button>
    </div>`}function Ve(e){x(a=>t`<${zn} initial=${e} close=${a} />`,{tall:!0})}function zn({initial:e,close:a}){let s=I().quits.filter(p=>te(p)),[n,i]=g(e),r=s.find(p=>p.id===n)||s[0];if(!r)return t`<${M} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let c=L(r)/36e5,h=te(r)||[],d=p=>p===0?"Before you start":p<1?`${Math.round(p*60)} minutes`:p<48?`${p} hours`:p<336?`${Math.round(p/24)} days`:p<1440?`${Math.round(p/168)} weeks`:p<8760?`${Math.round(p/730)} months`:"1 year";return t`
    <${M} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&t`<div class="pad-b"><${H} small=${s.length>3} options=${s.map(p=>({value:p.id,label:`${p.emoji} ${p.label}`}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map(p=>{let f=c>=p.h;return t`<li class=${f?"done":""}>
            <span class="tl-dot">${f?v.check():""}</span>
            <div class="tl-when">${d(p.h)} · ${p.area}${f?"":t` <em>in ${de((p.h-c)/24)}</em>`}</div>
            <div class="tl-title">${p.title}</div>
            <div class="tl-text">${p.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Cs}</p>
    </div>`}function ys(e){x(a=>t`<${Qn} id=${e} close=${a} />`,{tall:!0})}function Qn({id:e,close:a}){let o=I(),s=o.quits.filter(b=>Q(b)<=new Date),[n,i]=g(e&&s.some(b=>b.id===e)?e:s[0]?.id),[r,c]=g("now"),[h,d]=g(Re(new Date)),[p,f]=g([]),[l,$]=g(""),[u,C]=g(null),k=o.quits.find(b=>b.id===n);if(!k)return t`<${M} title="Slipped up" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(u)return t`
    <${M} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(u.best/G)}</b><span>best run (days)</span></div>
        <div><b>${Y(u.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(ht,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let m=r==="now"?new Date:Le(h),w=r==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=Q(k),y=Math.max(0,(w?m:new Date)-Q(k)),S=Math.max(k.best||0,y),A=Ws(k)-L(k),N=V(k,A+y),_=b=>{D(6),f(p.includes(b)?p.filter(q=>q!==b):[...p,b])},U=()=>{w&&(Ps(k.id,{at:m,triggers:p,note:l.trim()}),D(15),C({best:S,life:N}))};return t`
    <${M} title="Slipped up" left=${t`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&t`<${E} header="Which one">
        <div class="pad"><${H} options=${s.map(b=>({value:b.id,label:`${b.emoji} ${b.label}`}))} value=${n} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${w?"":t`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${c} /></div>
        ${r==="earlier"&&t`<${P} label="At"><input type="datetime-local" value=${h} max=${Re(new Date)} onInput=${b=>d(b.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Fs.map(b=>t`<button class="chip big ${p.includes(b)?"on":""}" aria-pressed=${p.includes(b)} onClick=${()=>_(b)}>${b}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${b=>$(b.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/G)} day${Math.floor(S/G)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&t`<div><span>💷</span><span>You’ve still saved <b>${Y(N,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!w} onClick=${U}>Restart my counter</button>
    </div>`}var fe=864e5;function pn({s:e}){let[a,o]=g(0),s=Ts(e.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/fe),r=s[(i*7+a)%s.length];return t`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${v.sparkle()}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var Un=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Vn(e,a,o=Date.now()){let s=o+a*fe,n=e.quits.reduce((p,f)=>p+V(f,L(f,o)),0),i=e.quits.reduce((p,f)=>p+V(f,L(f,s)),0),r=[],c=[];for(let p of e.quits){let f=L(p,o),l=L(p,s);for(let u of te(p)||[])u.h*36e5>f&&u.h*36e5<=l&&r.push({q:p,x:u});let $=Oe.filter(u=>u.days*fe>f&&u.days*fe<=l).pop();$&&c.push({q:p,m:$,days:Math.floor(l/fe)})}let h=[...e.wishlist].sort((p,f)=>p.price-f.price).filter(p=>p.price>n&&p.price<=i),d=Math.max(0,...e.quits.map(p=>Math.floor(L(p,s)/fe)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:r,milestones:c,wishes:h,days:d}}function $n({s:e}){let a=K(6e4),[o,s]=g(182);if(!e.quits.length)return null;let n=Vn(e,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=n.unlocks.slice(-4);return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${Un} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&t`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${v.pound()}</span>Saved</span><b>${Y(n.savedThen,0)}</b><small>+${Y(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${v.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&t`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:c,x:h})=>t`<div class="fy-row" key=${c.id+h.h}>
          <span class="fy-dot" style="--c:${c.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${n.unlocks.length>r.length&&t`<div class="fy-more">and ${n.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&t`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${v.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function hn(e,a=Date.now()){let o=e.quits.reduce((n,i)=>n+L(i,a)/fe*ue(i),0),s=e.quits.filter(n=>Q(n).getTime()<=a).reduce((n,i)=>n+ue(i),0);return{hours:o/60,perDay:s}}var mn=e=>e>=60?`${Math.floor(e/60)}h${e%60?` ${Math.round(e%60)}m`:""}`:`${Math.round(e)} min`;function vn(){D(),x(e=>t`<${Jn} close=${e} />`)}function Jn({close:e}){let a=I(),[o,s]=g(Object.fromEntries(a.quits.map(i=>[i.id,String(ue(i))]))),n=()=>{D(12),B(i=>{i.quits.forEach(r=>{let c=parseFloat(o[r.id]);Number.isFinite(c)&&c>=0&&(r.minutes=Math.min(1440,c))})}),e()};return t`
    <${M} title="Time it took" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>t`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${r=>s({...o,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Xn=ie(()=>import("./c-XQ5XXSRQ.js"),"startWorkout"),Zn=ie(()=>import("./c-XQ5XXSRQ.js"),"openLogger");function ws(e){let a=Date.now(),o=Math.min(...e.map(s=>L(s,a)/G));pt(ut(e,o,e.reduce((s,n)=>s+V(n,L(n,a)),0)))}function eo(e){let a=Date.now(),o=n=>Math.floor(L(n,a)/G),s=Math.floor(Math.min(...e.map(n=>L(n,a)))/G);x(n=>t`<${M} title="Share a streak" right=${t`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${e.map(i=>t`<button class="row tap" key=${i.id} onClick=${()=>{n(),setTimeout(()=>ws([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}><${Ee} q=${i} /></span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${o(i)} day${o(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${v.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>ws(e),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${v.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${v.chevron()}</span></button>
      </div>
    </div>`)}function fn({s:e,go:a}){let o=e.fitness||{},s=o.active,n=f=>Math.max(0,...(o.workouts||[]).filter(l=>l.rid===f.id).map(l=>l.start)),i=[...o.routines||[]].sort((f,l)=>n(f)-n(l))[0],r=(o.workouts||[]).some(f=>W(new Date(f.start))===W()),[c,h,d,p]=s?[s.name,"Workout in progress","Resume",Zn]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>Xn(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return t`<button class="card fx-home tap ${s?"live":""}" onClick=${p}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!s?v.check():v.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}function Ji({s:e,go:a}){let o=K(6e4),s=W(),n=e.checkins[s],i=e.quits.reduce((S,A)=>S+(A.monthly||0),0),r=new Date(o).getHours(),c=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=e.goals.filter(S=>S.type==="habit"),d=e.quits.length>0,p=d&&e.quits.every(S=>S.start===e.quits[0].start),[f,l]=g(null),$=e.quits.find(S=>S.id===f)||e.quits[0],u=$?L($,o)/G:0,C=Math.ceil((Ae-o)/G),k=e.quits.filter(S=>te(S)),m=e.quits.filter(S=>L(S,o)>0),w=()=>{D(),m.length===1?ws(m):eo(m)},y=()=>Promise.all([Promise.resolve(Z()).catch(()=>{}),Me(),ae()]);return t`<${Pe} title="Renuvia" eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Ze} titleRight=${t`<${tn} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${me} a=${e.social?.avatar} name=${lt()} size=${36} /></button><span>${c}${lt()?`, ${lt()}`:""}.</span></p>
    <${Ma} />

    ${!d&&t`<section class="group first"><h2 class="group-h">Training</h2><${fn} s=${e} go=${a} /></section>`}

    <section class="group ${d?"first":""}">
      ${m.length?t`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${w}>${v.share()} Share</button></div>`:t`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?t`<div class="stack">
        ${e.quits.map(S=>t`<${no} key=${S.id} q=${S} />`)}
        ${e.quits.length<ge.length&&t`<${ao} />`}
      </div>`:t`<button class="card add-first tap" onClick=${Qe}>
        <span class="row-ic" style="background:#3B9BFF">${v.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${n&&n.mood?t`
          <span class="cc-face" style=${`--c:${et[n.mood-1]}`}><${$a} level=${n.mood} /></span>
          <span class="cc-main"><b>Checked in · feeling ${we[n.mood-1].l.toLowerCase()}</b>
            <span>${e.quits.map(S=>`${S.label} craving ${n[S.id]??"–"}/10`).join(" · ")}</span></span>`:t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${v.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${v.chevron()}</span>
      </button>
      ${d&&t`<div class="mt8"><${fn} s=${e} go=${a} /></div>`}
      ${h.length>0&&t`<div class="card list mt8">
        ${h.map(S=>t`<${oo} key=${S.id} g=${S} />`)}
      </div>`}
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let A=L(S,o)/36e5,N=da(S,A);return t`<button class="row tap body-row" onClick=${()=>Ve(S.id)}>
            <span class="row-ic tinted" style="--c:${S.color}" title=${N.current?N.current.area:"Getting started"}><${ha} area=${N.current?N.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${N.current?N.current.title:"Just getting started"}</span>
              <span class="row-sub">${N.current?N.current.text:"Your first changes start within hours."}</span>
              ${N.next&&t`<span class="row-next">Next: ${N.next.title.toLowerCase()} in ${de(N.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${v.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${d&&t`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ht}>
          <span class="row-ic tinted sos-line" style="--c:#FF9F0A">${v.lifebuoy()}</span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>ys()}>
          <span class="row-ic tinted" style="--c:#30D158">${v.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${$t}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${v.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        ${e.reasons.length>0?t`<button class="sup-why" onClick=${Ye}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${e.reasons[Math.floor(o/864e5)%e.reasons.length].text}”</span>
            </button>`:t`<button class="sup-why add" onClick=${Ye}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${d&&t`<${Pa} s=${e} />`}

    <${ma} s=${e} />

    ${d&&t`<${pn} s=${e} />`}

    <${Oa} />

    ${d&&t`<${to} s=${e} monthly=${i} now=${o} />`}

    ${d&&t`<${$n} s=${e} />`}

    ${d&&t`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!p&&t`<${H} small options=${e.quits.map(S=>({value:S.id,label:S.label}))} value=${$.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${Oe.map((S,A)=>{let N=u>=S.days,_=!N&&(A===0||u>=Oe[A-1].days);return t`<div class="badge ${N?"got":""} ${_?"next":""}">
            <div class="badge-medal">${N?v.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${N?"Earned":`in ${de(S.days-u)}`}</div>
          </div>`})}
      </div>
      ${p&&e.quits.length>1&&t`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${C>0?t`
      <button class="card ny-card tap" onClick=${St}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${C} day${C===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:t`<button class="card ny-card tap" onClick=${gt}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function to({s:e,monthly:a,now:o}){let s=hn(e,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=e.quits.filter(c=>c.monthly>0),r=i.length>0&&i.every(c=>c.costPer==="week");return t`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&t`<button class="wb-col tap" onClick=${At}>
          <span class="kicker">${v.pound()} Money</span>
          <${so} quits=${e.quits} />
          <span class="mc-sub">${r?`${Y(a/Ls,0)} a week`:`${Y(a,0)} a month`} · ${Y(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&t`<button class="wb-col tap" onClick=${vn}>
          <span class="kicker">${v.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${mn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&t`<button class="wb-wish tap" onClick=${At}><${io} s=${e} /></button>`}
    </div>
  </section>`}function so({quits:e}){let a=K(1e3);return t`<div class="mc-big">${Y(e.reduce((o,s)=>o+V(s,L(s,a)),0))}</div>`}function ao(){return t`<button class="card quit-card qc-add tap" onClick=${Qe} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${v.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${v.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function no({q:e}){let a=K(1e3),o=Q(e).getTime();if(o>a){let{d:p,h:f,m:l}=It(o-a);return t`<button class="card quit-card tap" onClick=${()=>Ue(e.id)} style="--qc:${e.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${Ee} q=${e} /></span><span class="qc-label">${e.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${p}</b><small>${p===1?"day":"days"}</small></span><span><b>${ee(f)}</b><small>hrs</small></span><span><b>${ee(l)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Q(e).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=L(e,a),{d:n,h:i,m:r,s:c}=It(s),h=s/G,d=rt(h);return t`<button class="card quit-card tap" onClick=${()=>Ue(e.id)} style="--qc:${e.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${Ee} q=${e} /></span><span class="qc-label">${e.label} free</span>
      ${e.monthly>0&&t`<span class="qc-saved">${Y(V(e,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ee(i)}</b><small>hrs</small></span>
        <span><b>${ee(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ee(c)}</b><small>sec</small></span>
      </div>
      <${$e} pct=${d.pct} size=${70} stroke=${8} color=${e.color}>
        ${d.next?t`<span class="ring-txt" aria-label=${`Next milestone ${Ht[d.next.days]}, ${Kt(d.next.days-h)} to go`}><small>next</small><b>${Ht[d.next.days]}</b><small>in ${Kt(d.next.days-h)}</small></span>`:t`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${de(d.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function oo({g:e}){let a=(e.ticks||[]).includes(W()),o=Se(e);return t`<div class="row">
    <span class="row-ic tinted" style=${`--c:${e.color}`}><${he} g=${e} /></span>
    <span class="row-main"><span class="row-title">${e.name}</span>
      <span class="row-sub">${o.value>0?`🔥 ${o.value} ${o.unit} streak`:ct(e)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${e.color}" aria-pressed=${a} aria-label=${`Mark ${e.name} done today`}
      onClick=${s=>{s.stopPropagation(),De(e.id)}}>${v.check()}</button>
  </div>`}var Dt=(e,a=Date.now())=>e.quits.reduce((o,s)=>o+V(s,L(s,a)),0);function io({s:e}){let a=K(6e4),o=Dt(e,a),s=[...e.wishlist].sort((r,c)=>r.price-c.price);if(!s.length)return t`<div class="wish-line add"><span class="wish-ic">${v.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(r=>r.price<=o),i=s.find(r=>r.price>o);return t`<div class="wish-line">
    ${n.length>0&&t`<div class="wl-got">✓ That’s ${n[n.length-1].emoji} ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&t`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function At(){x(e=>t`<${ro} close=${e} />`,{tall:!0})}function ro({close:e}){let a=I(),o=K(1e3),s=Dt(a,o),[n,i]=g("🎁"),[r,c]=g(""),[h,d]=g(""),p=[...a.wishlist].sort((u,C)=>u.price-C.price),f=new Set(a.wishlist.map(u=>u.name.toLowerCase())),l=u=>{D(10),B(C=>{C.wishlist.push({id:le(),emoji:u.emoji||"🎁",name:u.name.trim().slice(0,40),price:+u.price})})},$=r.trim()&&parseFloat(h)>0;return t`
    <${M} title="What it could buy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${p.length===0&&t`<${ot} icon=${v.gift()} color="#FFD60A" title="Nothing to save for yet" text="Pick something below, or add your own, and see how close your savings get you." />`}
      ${p.length>0&&t`<${E} header="Saving for">
        ${p.map(u=>{let C=Math.min(1,s/u.price);return t`<div class="row wish-row" key=${u.id}>
            <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
            <span class="row-main"><span class="row-title">${u.name}</span>
              <span class="row-sub">${C>=1?"✓ You could buy this now":`${Y(u.price-s,0)} to go · ${Math.floor(C*100)}%`}</span>
              <span class="wl-bar"><i style="width:${C*100}%;${C>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y(u.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${u.name}`} onClick=${()=>B(k=>{k.wishlist=k.wishlist.filter(m=>m.id!==u.id)})}>${v.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${n} onInput=${u=>i(u.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${r} onInput=${u=>c(u.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${u=>d(u.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!$} onClick=${()=>{l({emoji:n,name:r,price:parseFloat(h)}),c(""),d(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Ft.some(u=>!f.has(u.name.toLowerCase()))&&t`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Ft.filter(u=>!f.has(u.name.toLowerCase())).map(u=>t`<button class="row tap" key=${u.name} onClick=${()=>l(u)}>
          <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
          <span class="row-main"><span class="row-title">${u.name}</span></span>
          <span class="row-detail">${Y(u.price,0)}</span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var lo=ie(()=>import("./c-4S3KPLZI.js"),"openAdmin"),co=ie(()=>import("./c-BYNW3GJG.js"),"openPrivacy"),uo=ie(()=>import("./c-WHG4VL4O.js"),"openCredits"),T={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function po(){let[e,a]=g(Ya());j(()=>ja(a),[]),K(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],n={syncing:v.refresh,synced:v.cloud,offline:v.wifiOff,error:v.alert,idle:v.cloud}[e.state]();return t`<${O} icon=${n} tint=${e.state==="error"?T.danger:T.settings} title="Account sync" sub=${s} onClick=${()=>{D(),Z()}} />`}function bn(){let[e,a]=g(I());return j(()=>ce(o=>a(o)),[]),e}var $o=(e,a)=>`${e} ${a}${e===1?"":"s"}`;function ho({s:e}){let a=K(6e4),o=e.quits.filter(r=>Q(r).getTime()<=a),s=o.length?Math.max(...o.map(r=>Math.floor(L(r,a)/864e5))):0,n=Dt(e,a),i=js(e);return t`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function mo({s:e}){let a=Array.from({length:7},(r,c)=>{let h=oe(new Date,c-6);return{d:h,mood:e.checkins[W(h)]?.mood||0}}),o=a.map(r=>r.mood).filter(Boolean),s=o.length?we[Math.round(o.reduce((r,c)=>r+c,0)/o.length)-1]:null,n=e.cravings.filter(r=>r.beaten&&r.t>Date.now()-7*864e5).length,i=[n&&`${n} ${n===1?"craving":"cravings"} beaten`,s&&`mood ${s.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return t`<button class="card prog-card tap" onClick=${gt} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${v.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${a.map(({d:r,mood:c},h)=>t`<div key=${h} class="pc-day ${h===6?"today":""}">
      <small>${r.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${c?"has":""} style=${c?`--c:${et[c-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${i}</div>
  </button>`}function wr({s:e}){let[a,o]=g(0),s=async()=>{await Promise.all([Promise.resolve(Z()).catch(()=>{}),Vs().catch(()=>{}),Me(),ae()]),o(k=>k+1)},n=e.profile,i=J()?.user||{},r=ke(n),c=st(r,n.heightCm),h=Lt(c),d=e.quits.filter(k=>te(k)),p=Ia(),f=K(6e4),l=We(),$=ze(),u=[...new Set($.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&f-k.at<7*864e5).map(k=>k.who.firstName))],C=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Do}>${v.gear()}</button>`;return t`<${Pe} title="Profile" titleRight=${C} onRefresh=${s}>
    <${Na} key=${a} s=${e} />
    ${e.quits.length>0&&t`<${ho} s=${e} />`}
    <section class="group"><${qa} s=${e} waterers=${u} /></section>
    <section class="group"><${mo} s=${e} /></section>
    <section class="group"><${Ta} earned=${Fa(e,f)} mine s=${e} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>xa("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${T.social}`}>${v.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${e.quits.map(k=>{let m=Q(k).getTime(),w=Math.floor((f-m)/864e5);return t`<${O} key=${k.id} icon=${t`<${Ee} q=${k} />`} tint=${k.color} title=${k.label}
          detail=${m>f?"Quit day soon":$o(w,"day")} chevron onClick=${()=>Ue(k.id)} />`})}
      ${e.quits.length<ge.length&&t`<${O} icon=${v.plus()} tint=${T.tools} title="Add something to quit" chevron onClick=${Qe} />`}
    <//>

    <${E} header="Staying quit">
      <${O} icon=${v.heart()} tint=${T.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${Ye} />
      <${O} icon=${v.mail()} tint=${T.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${va} />
      <${O} icon=${v.calendar()} tint=${T.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(k=>!k.outcome&&k.date>=W()).length||"Add"} chevron onClick=${$t} />
      ${e.quits.some(k=>k.monthly>0)&&t`<${O} icon=${v.gift()} tint=${T.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${At} />`}
    <//>

    <${E} header="Health">
      ${d.length>0&&t`<${O} icon=${v.pulse()} tint=${T.health} title="Recovery timeline" chevron onClick=${()=>Ve(d[0].id)} />`}
      <${O} icon=${v.person()} tint=${T.health} title="Body" chevron onClick=${fo}
        detail=${t`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${c&&t`<span class="pill sm ${h.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${O} icon=${v.users()} tint=${T.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${La} />    <//>


    <${E} header="Settings">
      <${O} icon=${v.bell()} tint=${T.settings} title="Notifications" detail=${Ut()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${go} />
      <${O} icon=${v.shield()} tint=${T.settings} title="Your data & privacy" chevron onClick=${wo} />
      <${O} icon=${v.compass()} tint=${T.settings} title="Show the tour again" chevron onClick=${cn} />
      ${i.isAdmin&&t`<${O} icon=${v.sliders()} tint=${T.settings} title="Admin" chevron onClick=${lo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v4.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${Ze}</span>
      <${vo} />
    </div>
  <//>`}function vo(){let e=navigator.serviceWorker,[a,o]=g(!!e?.controller),[s,n]=g(""),[i,r]=g(!1);j(()=>{if(!e)return;let p=()=>{o(!!e.controller);try{e.controller?.postMessage("version")}catch{}},f=l=>{l.data?.swVersion&&n(String(l.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return e.addEventListener("message",f),e.addEventListener("controllerchange",p),p(),()=>{e.removeEventListener("message",f),e.removeEventListener("controllerchange",p)}},[]);let c="renuvia-v110".replace(/^(?:novum|renuvia)-v/,""),h=async()=>{if(!(i||!window.__novumCheckUpdate)){D(),r(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{r(!1)}}},d=a?s&&s!==c?`Offline copy ${s}`:"Offline copy ready":"Offline copy not running";return t`<button class="tiny app-status" onClick=${h}>Version ${c} · ${d}<br />${i?"Checking…":"Tap to check for updates"}</button>`}function fo(){x(e=>t`<${bo} close=${e} />`,{tall:!0})}function bo({close:e}){let o=bn().profile,s=ke(o),n=st(s,o.heightCm),i=Lt(n),r=Ot(o),c=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return t`
    <${M} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${O} icon=${v.ruler()} tint=${T.health} title="Age and height" detail=${`${r??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${Co} />
        <${O} icon=${v.scale()} tint=${T.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${fs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&t`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function go(){x(e=>t`<${yo} close=${e} />`,{tall:!0})}function yo({close:e}){let a=bn();return t`
    <${M} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${Po} s=${a} header=${null} /></div>`}function wo(){x(e=>t`<${ko} close=${e} />`,{tall:!0})}function ko({close:e}){let a=be(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),r="";try{let c=JSON.parse(i);r=c.exportedAt?` from ${z(new Date(c.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}X({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Os(i),F("Backup restored")}catch(c){F(c.message)}}})};return t`
    <${M} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${po} />
        <${O} icon=${v.doc()} tint=${T.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${co} />
        <${O} icon=${v.star()} tint=${T.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${uo} />
      <//>
      <${E} header="Backups">
        <${O} icon=${v.share()} tint=${T.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${So} />
        <${O} icon=${v.download()} tint=${T.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${O} icon=${v.undo()} tint=${T.danger} title="Start over" danger onClick=${()=>X({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Be(),tt(xs()),F("Fresh start")}})} />
      <//>
    </div>`}async function So(){let e=J()?.user||{},a=Is({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""}),o=`renuvia-backup-${W()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Renuvia backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),F("Backup saved")}function Co(){x(e=>t`<${Ao} close=${e} />`)}function Ao({close:e}){let a=I().profile,[o,s]=g(a.dob||""),[n,i]=g(a.heightCm?String(a.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(o)&&qs(o)<new Date,c=r&&+n>=100&&+n<=250,h=async()=>{if(o!==a.dob)try{await nt({dob:o})}catch(d){F(d.message);return}B(d=>{d.profile.dob=o,d.profile.heightCm=Math.round(+n)}),D(12),e()};return t`
    <${M} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!c} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${Ot({dob:o})} years old`:""}>
        <${P} label="Date of birth"><input type="date" max=${W()} value=${o} onInput=${d=>s(d.target.value)} /><//>
        <${P} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${d=>i(d.target.value)} /><//>
      <//>
    </div>`}function Do(){x(e=>t`<${Eo} close=${e} />`,{tall:!0})}function Eo({close:e}){let a=J()?.user||{},[o,s]=g({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=g(null),[r,c]=g(!1),h=Object.keys(o).some(l=>o[l].trim()!==(a[l]||"")),d=l=>$=>s({...o,[l]:$.target.value}),p=async()=>{c(!0),i(null);let l=Object.fromEntries(Object.keys(o).filter($=>o[$].trim()!==(a[$]||"")).map($=>[$,o[$].trim()]));try{await nt(l),D(15),F("Account updated"),i(null)}catch($){i({err:$.message})}c(!1)},f=()=>X({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Mo()}});return t`
    <${M} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!h||r} onClick=${p}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?t`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?z(new Date(a.createdAt)):"–"}`}>
        <${P} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${l=>s({...o,firstName:Gt(l.target.value)})} /><//>
        <${P} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${l=>s({...o,lastName:Gt(l.target.value)})} /><//>
        <${P} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${d("username")} /><//>
        <${O} title="Email" detail=${a.email} chevron onClick=${Fo} />
      <//>
      <${E}>
        <${O} icon=${v.key()} tint=${T.settings} title="Change password" chevron onClick=${qo} />
        <${O} icon=${v.phone()} tint=${T.settings} title="Logged-in devices" chevron onClick=${Ro} />
        <${O} icon=${v.logout()} tint=${T.settings} title="Log out" chevron onClick=${f} />
      <//>
      <${E} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${O} icon=${v.trash()} tint=${T.danger} title="Delete account" danger onClick=${xo} />
      <//>
    </div>`}async function Mo(){let e=J()?.user?.id;try{await _a()}catch{}try{await dt()}catch{}Vt(),bt(),await Us(),Nt({wipe:!0}),e&&rs(e)}function Fo(){x(e=>t`<${To} close=${e} />`)}function To({close:e}){let[a,o]=g(""),[s,n]=g("email"),[i,r]=g(""),[c,h]=g(0),[d,p]=g(""),[f,l]=g(!1),$=a.trim().toLowerCase(),u=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($)&&$!==(J()?.user?.email||"").toLowerCase(),C=async w=>{await nt({email:$,emailToken:w}),D(20),F("Email updated"),e()},k=async()=>{l(!0),p("");try{(await zs($,J()?.user?.firstName)).skipped?await C():(h(Date.now()),n("code"))}catch(w){p(w.message)}l(!1)},m=async(w=i)=>{if(!(f||w.length!==6)){l(!0),p("");try{let y=await Qs($,w);await C(y.emailToken)}catch(y){p(y.message),r(""),l(!1)}}};return t`
    <${M} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?t`
        <${E} footer=${d?t`<span class="err">${d}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${P} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${w=>{p(""),o(w.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!u||f} onClick=${k}>${f?"Sending…":"Send code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${$}</b>.</p>
        <${Jt} value=${i} onChange=${w=>{p(""),r(w)}} onComplete=${m} />
        ${d&&t`<p class="wiz-err">${d}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||f} onClick=${()=>m()}>${f?"Confirming…":"Confirm"}</button>
        <${Xt} sentAt=${c} onResend=${k} />`}
    </div>`}function qo(){x(e=>t`<${No} close=${e} />`)}function No({close:e}){let[a,o]=g(""),[s,n]=g(""),[i,r]=g(""),[c,h]=g(!1),d=a&&s.length>=8,p=async()=>{h(!0),r("");try{await Js(a,s),D(15),F("Password changed"),e()}catch(f){r(f.message)}h(!1)};return t`
    <${M} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!d||c} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?t`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${P} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${f=>o(f.target.value)} /><//>
        <${P} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${f=>n(f.target.value)} /><//>
      <//>
    </div>`}function xo(){x(e=>t`<${Io} close=${e} />`)}function Io({close:e}){let[a,o]=g(""),[s,n]=g(!1),[i,r]=g(""),[c,h]=g(!1),[d,p]=g(null),[f,l]=g(""),[$,u]=g(0),C=be();j(()=>{d&&setTimeout(()=>C.current?.focus({preventScroll:!0}),350)},[d]);let k=async()=>{let y=J()?.user?.id;Vt(),bt(),Be(),Ks(null),Nt({wipe:!0}),y&&(rs(y),Zs(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},m=async(y=f)=>{if(!c){h(!0),r("");try{try{await dt()}catch{}await Xs(a,y),D(20),await k()}catch(S){h(!1),l(""),r(S.message),S.data?.needsCode&&p(d||{emailHint:"your email"})}}},w=async()=>{if(!(c||!a)){h(!0),r("");try{let y=await Pt(a);if(y.skipped)return h(!1),m("");p({emailHint:y.emailHint}),u(Date.now()),l("")}catch(y){r(y.message)}h(!1)}};return t`
    <${M} title="Delete account" left=${t`<button class="link" onClick=${d?()=>{p(null),r(""),l("")}:e}>${d?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${d?t`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${d.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ca} email=${d.emailHint} />
          <${Jt} inputRef=${C} value=${f} onChange=${y=>{r(""),l(y)}} />
          <${Xt} sentAt=${$} onResend=${async()=>{try{await Pt(a),u(Date.now()),l(""),F("New code sent")}catch(y){r(y.message)}}} />
          ${i&&t`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${f.length!==6||c} onClick=${()=>m()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?t`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${P} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${y=>{r(""),o(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&w()} />
            <${Sa} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${w}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function fs(){x(e=>t`<${Oo} close=${e} />`,{tall:!0})}function Oo({close:e}){let a=I(),[o,s]=g(""),[n,i]=g(W()),r=[...a.profile.weights].sort((h,d)=>d.date.localeCompare(h.date)),c=()=>{let h=parseFloat(o);h>20&&h<400&&(D(12),B(d=>{d.profile.weights=d.profile.weights.filter(p=>p.date!==n),d.profile.weights.push({date:n,kg:h})}),s(""),F("Weight logged"))};return t`
    <${M} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${P} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${ke(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${h=>s(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&c()} /><//>
        <${P} label="Date"><input type="date" value=${n} max=${W()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${c}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>t`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${z(h.date)}</span></span>
          <span class="row-detail">BMI ${st(h.kg,a.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>B(d=>{d.profile.weights=d.profile.weights.filter(p=>p.date!==h.date)})}>${v.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Lo=e=>{let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function Ro(){x(e=>t`<${Bo} close=${e} />`,{tall:!0})}function Bo({close:e}){let[a,o]=g(null),[s,n]=g(""),i=async()=>{n("");try{o(await ea())}catch(d){n(d.message)}};j(()=>{i()},[]);let r=async d=>{D();try{await ta(d.id),F(`Logged out of ${d.device}`),i()}catch(p){F(p.message)}},c=()=>X({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await sa(),F("Other devices logged out"),i()}catch(d){F(d.message)}}}),h=a?a.sessions.filter(d=>!d.current).length:0;return t`
    <${M} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&t`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&t`<${it} rows=${2} avatar />`}
      ${a&&t`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(d=>t`<div class="row" key=${d.id}>
          <span class="row-ic tinted" style="--c:${d.current?T.health:T.settings}">${/iPhone|Android|iPad/.test(d.device)?v.phone():v.laptop()}</span>
          <span class="row-main"><span class="row-title">${d.device}</span>
            <span class="row-sub">${d.current?"This device":`Last active ${Lo(d.lastSeen)}`} · since ${z(new Date(d.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!d.current&&t`<button class="link sm danger" onClick=${()=>r(d)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&t`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function Po({s:e,header:a="Notifications"}){let o=e.notifyPrefs,[s,n]=g(We()),[i,r]=g(!1),[c,h]=g(""),d=u=>B(C=>{C.notifyPrefs={...C.notifyPrefs,...u}}),p=Ut(),[,f]=g(0);j(()=>{let u=()=>{document.visibilityState==="visible"&&(n(We()),f(C=>C+1))};return document.addEventListener("visibilitychange",u),()=>document.removeEventListener("visibilitychange",u)},[]);let l=async u=>{if(!i){h(""),r(!0);try{u?(await ka(),F("Notifications on 🔔")):(await dt(),F("Notifications off"))}catch(C){h(C.message)}n(We()),r(!1)}},$;return p?ga()&&!ba()?$="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":fa()?ya()==="denied"&&!s.enabled?$=wa("denied"):$="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":$="This browser doesn’t support push notifications.":$="Notifications aren’t set up on the server yet.",t`<${E} header=${a} footer=${c?t`<span class="err">${c}</span>`:$}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&t`<span class="row-sub">Working…</span>`}</span>
      ${p?t`<${se} on=${s.enabled} label="Notifications" onChange=${l} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${Da()&&t`<${O} icon=${v.phone()} tint=${T.tools} title=${Aa().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ea} />`}
    ${s.enabled&&p&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${se} on=${o.milestones} label="Milestones" onChange=${u=>d({milestones:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&t`<input type="time" class="time-in" value=${o.checkinAt} onChange=${u=>u.target.value&&d({checkinAt:u.target.value})} />`}
        <${se} on=${o.checkin} label="Check-in reminder" onChange=${u=>d({checkin:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&t`<input type="time" class="time-in" value=${o.habitsAt} onChange=${u=>u.target.value&&d({habitsAt:u.target.value})} />`}
        <${se} on=${o.habits} label="Habit nudges" onChange=${u=>d({habits:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&t`<input type="time" class="time-in" value=${o.recapAt} onChange=${u=>u.target.value&&d({recapAt:u.target.value})} />`}
        <${se} on=${o.recap} label="Weekly recap" onChange=${u=>d({recap:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${se} on=${o.buddies} label="Buddy notifications" onChange=${u=>d({buddies:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${se} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${u=>d({nudges:u})} />
      </div>`}
  <//>`}export{Yo as a,bt as b,gt as c,ni as d,oi as e,ze as f,ii as g,ln as h,di as i,wr as j,gi as k,bs as l,Ji as m};
