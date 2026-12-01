import{a as $e,c as Ra,d as he,e as Yt}from"./c-G4NYQBDT.js";import{a as Ue,b as fa,c as ba,d as ga,e as ya,f as wa,g as Wt,i as ka,j as de,l as Ve,m as Aa,n as Da,r as Ea,t as Ma}from"./c-JGTQGDQE.js";import{b as ma,d as va}from"./c-VKBSH6GY.js";import{f as Ba}from"./c-2FSZQQKE.js";import{d as Pa}from"./c-FLIFTXQL.js";import{a as Ze,e as Fa,g as Ta,h as Na,i as mt,m as qa,n as xa,o as ts,p as Mt,q as Ia,u as Oa,v as La}from"./c-MZDNE6BD.js";import{d as ue,i as pe}from"./c-E6UH36NF.js";import{a as G,b as tt,c as At,d as dt,e as He,f as Ke,g as re,h as le,i as da,j as ze,k as ce,l as Dt,m as X,n as Qe,p as ua,q as pa,s as $a,t as Et,u as ha}from"./c-PQHUYC53.js";import{a as ca,b as Ct,c as ht}from"./c-33FOYNQG.js";import{c as Sa,d as Je,e as Xe,f as Ca}from"./c-ENOIXVG2.js";import{A as ta,B as ea,C as sa,F as We,H as aa,X as Ye,aa as na,ba as oa,c as J,ca as ia,d as Ks,f as Pe,fa as je,j as zs,k as Qs,q as Us,r as Vs,s as ne,t as Js,u as Re,v as Xs,z as Zs}from"./c-SJ7VJMHM.js";import{$ as Os,A as Ts,Aa as Ge,Ba as D,Ca as K,Da as v,F as Ne,Fa as $t,G as ut,Ga as ra,H as W,Ha as x,I as Ns,Ia as Pt,J as Lt,K as Bt,Ka as M,L as ot,La as Rt,Ma as H,N as qs,Na as st,O as z,Oa as E,P as Y,Pa as O,Q as lt,Qa as R,R as xs,Ra as _e,S as I,Sa as la,T as ct,Ta as oe,Ua as F,V as qe,Va as ie,W as P,X as ee,Xa as it,_ as Is,aa as Q,b as g,ba as L,c as j,ca as Ls,d as ks,da as xe,e as bt,ea as Bs,f as e,fa as Ps,ga as V,h as Zt,ha as Ie,i as Ot,ia as Rs,j as gt,ja as Ws,k as Ss,ka as Ys,l as Cs,m as et,ma as js,n as yt,o as As,oa as kt,p as Ds,pa as Oe,q as Es,qa as se,r as Ms,ra as Le,s as Fs,sa as ae,ta as St,ua as Gs,v as wt,va as _s,w as Fe,wa as pt,x as te,xa as Hs,y as Te,za as Be}from"./c-YZ6H53WE.js";var ns=t=>`novum.sync:${t}`,as=new Set,jt={state:"idle",at:0,error:""},Ft=null,fe=null,es=!1,me=!1,ve=null,os=()=>{try{return JSON.parse(localStorage.getItem(ns(Ft)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},is=t=>{try{localStorage.setItem(ns(Ft),JSON.stringify(t))}catch{}},ss=t=>{jt={...jt,...t},as.forEach(a=>a(jt))},Ya=()=>jt,ja=t=>(as.add(t),()=>as.delete(t));async function Wa(t){let a=await Pe("PUT","/data",{data:I(),baseVersion:t.version});is({version:a.version,dirty:!1})}async function Z(){if(!(!Ft||!J())){if(es){me=!0;return}es=!0,ss({state:"syncing"});try{let t=os(),a=await Pe("GET","/data");if(a.version>t.version){let o=I();!t.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(ee(a.data,{remote:!0}),t={version:a.version,dirty:!1},is(t)):(t={version:a.version,dirty:!0},await Wa(t))}else(t.dirty||a.version===0)&&await Wa({...t,version:a.version});ss({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?me=!0:ss({state:t.offline?"offline":"error",error:t.message})}finally{es=!1,me&&(me=!1,setTimeout(Z,300))}}}var Ga=()=>{document.visibilityState==="visible"&&Z()};function Yo(t){return be(),Ft=t,ve=ct((a,o)=>{if(o.remote)return;let s=os();s.dirty||is({...s,dirty:!0}),clearTimeout(fe),fe=setTimeout(Z,2e3)}),window.addEventListener("online",Z),document.addEventListener("visibilitychange",Ga),Z()}function be(){ve&&ve(),ve=null,clearTimeout(fe),window.removeEventListener("online",Z),document.removeEventListener("visibilitychange",Ga),Ft=null,jt={state:"idle",at:0,error:""}}async function _a(){clearTimeout(fe),Ft&&os().dirty&&await Z()}function rs(t){try{localStorage.removeItem(ns(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var gn=it(()=>import("./c-7DOAIP5W.js"),"openRecap");function ge(){x(t=>e`<${M} title="Progress" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${yn} /></div>`,{tall:!0})}function yn(){let[t,a]=g(I());return j(()=>ct(a),[]),e`<${wn} s=${t} />`}function wn({s:t}){let[a,o]=g(30),s=Date.now(),n=t.goals.filter(b=>b.period==="2027"),i=yt.map(b=>{let N=n.filter(nt=>nt.category===b.id);return N.length?{...b,pct:N.reduce((nt,rt)=>nt+pt(rt,t).pct,0)/N.length,n:N.length}:null}).filter(Boolean),r=n.length?n.reduce((b,N)=>b+pt(N,t).pct,0)/n.length:0,c=At.getTime(),h=s>=c?Math.min(365,Math.floor((s-c)/G)+1):0,d=Math.ceil((c-s)/G),f=t.goals.map(b=>pt(b,t)).filter(b=>b.pct>=1).length,l=t.goals.filter(b=>b.type==="habit").reduce((b,N)=>Math.max(b,St(N).value),0),$=t.quits.reduce((b,N)=>b+V(N,L(N,s)),0),u=Array.from({length:a},(b,N)=>W(ot(new Date,N-a+1))),C=u.map(b=>t.checkins[b]?.mood??null),k=t.quits.map(b=>({name:b.label,color:b.color,values:u.map(N=>t.checkins[N]?.[b.id]??null)})),m=(()=>{let b=Object.keys(t.checkins).sort().filter(Ee=>t.quits.some(Xt=>t.checkins[Ee][Xt.id]!=null));if(b.length<6)return null;let N=Ee=>{let Xt=Ee.flatMap(Me=>t.quits.map(It=>t.checkins[Me][It.id]).filter(It=>It!=null));return Xt.reduce((Me,It)=>Me+It,0)/Xt.length},nt=Math.min(7,Math.floor(b.length/2)),rt=N(b.slice(0,nt)),xt=N(b.slice(-nt));if(rt===0)return null;let Jt=Math.round((xt-rt)/rt*100);return Jt<0?`Cravings are down ${-Jt}% compared with your first check-ins.`:Jt>0?`Cravings are up ${Jt}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),w={};t.cravings.forEach(b=>(b.triggers||[]).forEach(N=>{w[N]=(w[N]||0)+1}));let y=Object.entries(w).sort((b,N)=>N[1]-b[1]).slice(0,6),S=Array(24).fill(0);t.cravings.forEach(b=>{S[new Date(b.t).getHours()]++});let A=S.indexOf(Math.max(...S)),q=`${tt(A)}:00–${tt((A+1)%24)}:00`,_=new Set([...Object.keys(t.checkins),...t.goals.flatMap(b=>b.ticks||[])]),U=Array.from({length:12},(b,N)=>{let nt=new Date(2027,N+1,0).getDate(),rt=0;for(let xt=1;xt<=nt;xt++)_.has(`2027-${tt(N+1)}-${tt(xt)}`)&&rt++;return{m:N,pct:rt/nt,future:new Date(2027,N,1)>s}});return e`<div class="prog-sheet">
    <${Pa} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${gn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>`}
    ${n.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${ra} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(b=>({pct:b.pct,color:b.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(b=>e`<div class="gl-li"><i style="background:${b.color}"></i><span>${b.label}</span><b>${Math.round(b.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${d} day${d===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${U.map(b=>e`<div class="mo ${b.future?"future":""}" title=${`${Math.round(b.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(b.future?0:4,b.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[b.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Sn} items=${[...t.quits.map(b=>({k:b.id,e:b.emoji,c:b.color,l:`${b.label} free`,v:Math.floor(L(b,s)/G),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y($,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${f}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(b=>b.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((b,N)=>b+(N.secs||0),0)/60),u:"min"}]:[]]} />

    <${Ba} s=${t} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${_e} keys=${u} series=${[{name:"Mood",color:"#5AC8FA",values:C}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${b=>wt[Math.round(b)-1]?.e??b} height=${170} />
      </div>
    </section>

    ${k.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&e`<${la} series=${k} />`}
        <${_e} keys=${u} series=${k} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${m&&e`<p class="insight">${m}</p>`}
      </div>
    </section>`}

    <${Cn} s=${t} />
  </div>`}var Ha=!1,Ka=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Ct({icon:t.i})?.s():t.e}</span>`,za=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,kn=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${Ka} x=${t} /><span class="st-t"><${za} x=${t} /><small>${t.l}</small></span></div>`;function Sn({items:t}){let[a,o]=g(Ha),s=t.slice(0,3),n=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),Ha=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&e`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${v.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(r=>e`<span key=${r.k} class="st-big"><${Ka} x=${r} /><${za} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((r,c)=>e`<${kn} key=${r.k} x=${r} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var ls=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],cs=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Cn({s:t}){let a=[...t.cravings.map($=>new Date($.t)),...t.quits.flatMap($=>($.resets||[]).map(u=>Lt(u.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach($=>{o[($.getDay()+6)%7][Math.floor($.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach(($,u)=>$.forEach((C,k)=>{C&&(!n||C>n.n)&&(n={n:C,w:u,b:k})}));let i={};t.cravings.forEach($=>($.triggers||[]).forEach(u=>{i[u]=(i[u]||0)+1})),t.quits.forEach($=>($.resets||[]).forEach(u=>(u.triggers||[]).forEach(C=>{i[C]=(i[C]||0)+1})));let r=Object.entries(i).sort(($,u)=>u[1]-$[1]).slice(0,6),c={};a.forEach($=>{let u=W($);c[u]=(c[u]||0)+1});let h=ua.map(($,u)=>{let C=Object.entries(t.checkins).filter(([,w])=>w.sleep===u+1),k=C.flatMap(([,w])=>t.quits.map(y=>w[y.id]).filter(y=>typeof y=="number")),m=C.reduce((w,[y])=>w+(c[y]||0),0);return{l:$,i:u,days:C.length,perDay:C.length?m/C.length:0,score:k.length?k.reduce((w,y)=>w+y,0)/k.length:null}}).filter($=>$.days>0),d=h.length>=2,p=Math.max(0,...h.map($=>$.perDay)),f=h.reduce(($,u)=>u.perDay>($?.perDay??0)?u:$,null),l=d?p===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][f.i]} night. ${f.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!r.length&&!d?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${ls.map($=>e`<span class="heat-h" key=${$}>${$}</span>`)}
          ${o.map(($,u)=>e`<span class="heat-w" key=${"w"+u}>${cs[u]}</span>${$.map((C,k)=>e`<i key=${u+"-"+k} title=${`${cs[u]} ${ls[k]}: ${C}`}
            style=${`--a:${C?.18+C/s*.82:0}`} class=${C?"on":""}>${C||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${cs[n.w]} ${ls[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${r.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${r.map(([$,u])=>e`<div class="bar-row" key=${$}>
          <span class="bar-l">${$}</span>
          <span class="bar-t"><i style="width:${u/r[0][1]*100}%"></i></span>
          <b>${u}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${d&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map($=>e`<div class="sl-row" key=${$.l} style=${`--c:${pa[$.i]}`}>
          <span class="sl-ic">${Ct({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${$.l} night</span><span class="sl-v"><b>${+$.perDay.toFixed(1)}</b> craving${$.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${p?Math.max(3,$.perDay/p*100):3}%`}></i></span>
            <small>${$.days} day${$.days===1?"":"s"} logged${$.score!=null?` · check-in craving ${+$.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var $s=()=>{let t=J()?.user?.id;return t?`novum.activity.${t}`:""};function Dn(){try{let t=JSON.parse(localStorage.getItem($s())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function Ja(t){try{$s()&&localStorage.setItem($s(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var Xa=()=>{let t=Dn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},B=Xa(),_t=new Set,Kt=0,Gt=null,ye=new Set,Nt=()=>ye.forEach(t=>t(B));function at(){return Gt||(B={...B,refreshing:!0},Nt(),Gt=(async()=>{try{let t=await na(),a=t.items.filter(o=>!_t.has(o.id));B={...t,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},Kt=Date.now(),Ja(B)}catch(t){B={...B,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return B={...B,refreshing:!1},Gt=null,Nt(),B})(),Gt)}function ni(){B={items:[],unread:0,loaded:!1},Kt=0,Tt=null,Nt()}function oi(){B=Xa(),Kt=0,Tt=null,Nt()}var Za=45e3,ke=null,tn=()=>{document.visibilityState==="visible"&&Date.now()-Kt>5e3&&at()};function En(){ke||(ke=setInterval(()=>{document.visibilityState==="visible"&&at()},Za),document.addEventListener("visibilitychange",tn))}function Mn(){clearInterval(ke),ke=null,document.removeEventListener("visibilitychange",tn)}function zt(){let[t,a]=g(B);return j(()=>(ye.add(a),En(),Date.now()-Kt>Za&&at(),()=>{ye.delete(a),ye.size||Mn()}),[]),t}var Tt=null,hs=!1;function ii(){let t=zt(),[a,o]=g(null);if(j(()=>{if(!t.loaded||t.error)return;if(Tt===null){Tt=new Set(t.items.map(r=>r.id));return}let i=t.items.filter(r=>!Tt.has(r.id)&&!r.read);t.items.forEach(r=>Tt.add(r.id)),i.length&&!hs&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[t.items]),j(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),ln()}}>
    <${mt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${rn(s)}${n>0&&e` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${v.plus()}</span>
  </button>`}function en(){let t=zt();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${ln}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var ds=(t,a)=>{let o=Math.floor((a-t)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Fn={kind:"water",e:"💧",l:"Watered your garden"},sn=t=>t.data?.kind==="water"?Fn:Te.find(a=>a.kind===t.data?.kind)||Te[0],an={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},nn=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function on(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:nn(t)?{ic:"pound",c:"#30D158"}:an[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Tn=({x:t})=>{let a=on(t);return e`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${v[a.ic]()}</i>`};function rn(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let o=sn(t);return e`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function Nn(t){let a=[...new Map(t.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function qn(t,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var xn={cheer:1,follow:1};function In(t,a){let o=[];for(let s of t){let n=qn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let r of s.rows)xn[r.kind]&&s.rows.filter(c=>c.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${s.b}:${r.kind}`,items:[],at:r.at},n.push(i[r.kind])),i[r.kind].items.push(r)):n.push(r);s.rows=n}return o}var On=t=>t.filter(a=>!a.read).length;function Ht(t){B={...B,items:t,unread:On(t)},Ja(B),Nt()}var Qa=4500;function we(t,a){let o=B.items.filter(r=>t.includes(r.id));if(!o.length)return;t.forEach(r=>_t.add(r)),Ht(B.items.filter(r=>!t.includes(r.id)));let s=!1,n=!B.items.length&&t.length>1,i=Math.max(...o.map(r=>r.at));F(a,{ms:Qa,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(r=>_t.delete(r)),Ht([...B.items,...o].sort((r,c)=>c.at-r.at))}}}),setTimeout(async()=>{if(!s){try{await(n?je(null,i):Promise.all(t.map(r=>je(r))))}catch(r){t.forEach(c=>_t.delete(c)),Ht([...B.items,...o].sort((c,h)=>h.at-c.at)),F(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(r=>_t.delete(r))}},Qa+200)}function Ln(){X({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),we(B.items.map(t=>t.id),"All cleared")}})}async function us(t){let a=B.items.filter(s=>t.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),Ht(B.items.map(s=>t.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(t.map(s=>ia(s,o)))}catch(s){Ht(B.items.map(n=>t.includes(n.id)?{...n,read:o}:n)),F(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Ua=88;function ps({onClear:t,onToggle:a,unread:o,children:s}){let[n,i]=g(0),[r,c]=g(!1),[h,d]=g(!1),p=bt(null),f=bt(0),l=w=>{f.current=w,i(w)},$=()=>{D(12),d(!0),setTimeout(t,260)},u=()=>{l(0),a()},C=w=>{let y=w.touches[0];p.current={x:y.clientX,y:y.clientY,base:f.current,dir:null}},k=w=>{let y=p.current;if(!y)return;let S=w.touches[0],A=S.clientX-y.x,q=S.clientY-y.y;y.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(q)?(y.dir="h",c(!0)):Math.abs(q)>8&&(y.dir="v")),y.dir==="h"&&l(Math.max(-220,Math.min(140,y.base+A)))},m=()=>{let w=p.current;p.current=null,c(!1),!(!w||w.dir!=="h")&&(f.current>70?u():f.current<-160?$():l(f.current<-Ua/2?-Ua:0))};return e`<div class="act-swipe ${h?"gone":""} ${n<0||r?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${$}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:n}px)`}
      onTouchStart=${C} onTouchMove=${k} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${w=>{f.current&&(w.stopPropagation(),w.preventDefault(),l(0))}}>
      ${s}
    </div>
  </div>`}var Va=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function ln(){x(t=>e`<${Bn} close=${t} />`,{tall:!0})}function Bn({close:t}){let a=zt(),o=K(6e4),[s,n]=g({}),[i,r]=g("all"),[c,h]=g({});j(()=>(hs=!0,()=>{hs=!1}),[]),j(()=>{at().then(m=>{m.unread&&oa().then(()=>{B={...B,unread:0},Nt()}).catch(()=>{})})},[]);let d=async(m,w,y)=>{D(10);try{await w(),n(S=>({...S,[m.id]:y})),F(y),Mt()}catch(S){F(S.message),S.queued&&n(A=>({...A,[m.id]:"Will send when you’re back online"}))}},p=a.items.filter(m=>i==="all"||an[m.kind]?.f===i),f=In(p,o),l=m=>s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?e`<${Ze} who=${m.who} small class="act-cheers"
        onSent=${(w,y)=>n(S=>({...S,[m.id]:y?"Will send when you’re back online":`Sent ${w.e} ${w.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?e`<button class="act-chip" onClick=${()=>d(m,()=>aa(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?e`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>We(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>We(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Ye(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Ye(m.who.username,!1),"Declined")}>Decline</button></div>`:null,$=m=>e`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>ts(m.who.username)}>
      <${mt} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Tn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${rn(m)}</div>
      ${l(m)}
    </div>
    <span class="act-side"><span class="act-when">${ds(m.at,o)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,u=m=>{let w=nn(m);return e`<div class="act-ms-card ${w?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>ts(m.who.username)}><${mt} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ds(m.at,o)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${on(m).c}`} aria-hidden="true">${w?v.pound():v.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&e`<${Ze} who=${m.who} small class="ms-cheers"
          onSent=${(y,S)=>n(A=>({...A,[m.id]:S?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`}
    </div>`},C=m=>{let w=c[m.id],y=m.items.some(A=>!A.read),S=[...new Set(m.items.map(A=>m.kind==="cheer"?sn(A).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${w?"open":""}" aria-expanded=${!!w} onClick=${()=>{D(),h(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,q)=>e`<span class="stack-av" key=${A.id} style=${`z-index:${3-q}`}><${mt} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Nn(m.items)} ${m.kind==="cheer"?e`sent you ${m.items.length} cheers ${S}`:e`started following you`}</span>
          <span class="act-more">${w?"Hide":`Show all ${m.items.length}`}${v.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ds(m.items[0].at,o)}</span>${y&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${w&&e`<div class="stack-list">${m.items.map(A=>e`<${ps} key=${A.id} unread=${!A.read} onClear=${()=>we([A.id],"Cleared")} onToggle=${()=>us([A.id])}>${$(A)}<//>`)}</div>`}
    </div>`},k=m=>m.rows.reduce((w,y)=>w+(y.group?y.items.filter(S=>!S.read).length:y.read?0:1),0);return e`
    <${M} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${Ln}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${H} small options=${Va} value=${i} onChange=${r} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span class="act-stale-t">${v.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),at()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${v.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),at()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${v.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:p.length===0?e`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${Va.find(m=>m.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:f.map(m=>e`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${k(m)>0&&e`<small>${k(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(w=>w.group?e`<${ps} key=${w.id} unread=${w.items.some(y=>!y.read)} onClear=${()=>we(w.items.map(y=>y.id),`Cleared ${w.items.length}`)} onToggle=${()=>us(w.items.map(y=>y.id))}>${C(w)}<//>`:e`<${ps} key=${w.id} unread=${!w.read} onClear=${()=>we([w.id],"Cleared")} onToggle=${()=>us([w.id])}>${w.kind==="milestone"?u(w):$(w)}<//>`)}
          </div>
        </section>`):e`<${ie} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var qt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"bot",e:"💬",t:"Nova",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. You can change its look and name."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ms=new Set,vs=!1;function cn(){vs=!0,ms.forEach(t=>t(!0))}function di({s:t,go:a}){let[o,s]=g(!t.tourDone||vs),[n,i]=g(0),[r,c]=g(null);if(j(()=>{let l=$=>{i(0),s($)};return ms.add(l),()=>ms.delete(l)},[]),j(()=>{o&&a(qt[n].tab,{quiet:!0})},[o,n]),ks(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let $=document.querySelector(`.tabbar .tab[data-tab="${qt[n].tab}"]`);if($){let u=$.getBoundingClientRect();c(u.left+u.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let h=qt[n],d=n===qt.length-1,p=()=>{D(15),vs=!1,s(!1),a("home",{quiet:!0}),I().tourDone||P(l=>{l.tourDone=!0})},f=()=>{D(),d?p():i(n+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${f}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${n+1} of ${qt.length}</span>
        ${!d&&e`<button class="link sm tour-skip" onClick=${p}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${qt.map((l,$)=>e`<i class=${$===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&e`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${f}>${d?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&e`<i class="tour-arrow" key=${"a"+n} style=${`left:${r}px`}></i>`}
  </div>`}function gi({s:t}){let[a,o]=g("active"),n=t.goals.map(i=>({g:i,p:pt(i,t)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Se}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${oe} icon=${v.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Se}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>bs()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${yt.map(i=>{let r=n.filter(({g:c})=>c.category===i.id);return r.length?e`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:c,p:h})=>e`<${Pn} key=${c.id} g=${c} p=${h} />`)}
        <//>`:null})}`}`}function Pn({g:t,p:a}){let o=(t.ticks||[]).includes(W());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>dn(t.id)}>
    <${$t} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${ht} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Be(t)?`Counts from ${z(ae(t).start,{day:"numeric",month:"short"})}`:a.label} · ${ze(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Dt(t.id)}}>${v.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${v.chevron()}</span>`}
  </div>`}function dn(t){x(a=>e`<${Rn} id=${t} close=${a} />`,{tall:!0})}function Rn({id:t,close:a}){let o=I(),s=o.goals.find(l=>l.id===t),[n,i]=g("");if(!s)return e`<${M} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let r=pt(s,o),c=As(s.category),h=W(),d=()=>X({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),P(l=>{l.goals=l.goals.filter($=>$.id!==t)}),F("Goal deleted")}}),p=()=>{let l=parseFloat(n);Number.isNaN(l)||(D(12),P($=>{let u=$.goals.find(C=>C.id===t);u.entries=[...u.entries||[],{id:lt(),date:h,value:l}]}),i(""))},f=null;if(s.type==="habit"){let l=(s.ticks||[]).includes(h),$=St(s),u=_s(s),C=u.filter(y=>y.done).length,k=qs(new Date),m=Array.from({length:12},(y,S)=>ot(k,-7*(11-S))),w=new Set(s.ticks||[]);f=e`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Dt(t)}>
        ${l?e`${v.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${$.value}</b><span>${$.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${Gs(s)}</b><span>best streak</span></div>`:e`<div><b>${C}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${u.map((y,S)=>e`<button class="wd ${y.done?"on":""} ${y.key===h?"today":""}" style="--c:${s.color}"
          disabled=${y.key>h} onClick=${()=>Dt(t,y.key)}><span>${"MTWTFSS"[S]}</span><i>${y.done?v.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(y=>e`<div class="heat-col">${Array.from({length:7},(S,A)=>{let q=W(ot(y,A));return e`<i class="${w.has(q)?"on":""} ${q>h?"future":""}" title=${z(q)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")f=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${z(ae(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")f=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${fs}>Log weight</button>`;else if(s.type==="numeric"){let l=[...s.entries||[]].reverse();f=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${$=>i($.target.value)} onKeyDown=${$=>$.key==="Enter"&&p()} />
        <button class="btn btn-primary sm" disabled=${n===""} onClick=${p}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&e`<${E} header="History">
        ${l.slice(0,30).map($=>e`<div class="row" key=${$.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${$.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${z($.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(u=>{let C=u.goals.find(k=>k.id===t);C.entries=C.entries.filter(k=>k.id!==$.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let l=o.quits.find($=>$.id===s.quitId)||o.quits[0];f=e`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${s.period==="2027"?`from ${z(Hs(s,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else f=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),P(l=>{let $=l.goals.find(u=>u.id===t);$.done=!$.done,$.doneDate=$.done?h:null}),s.done||F("Milestone complete 🎉")}}>
      ${s.done?e`${v.check()} Completed`:"Mark as complete"}</button>`;return e`
    <${M} left=${e`<button class="link" onClick=${()=>bs(s)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${$t} pct=${r.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${ht} g=${s} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Be(s)&&e`<div class="dh-note">Counts from ${z(ae(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${ce(s)}</span><span class="chip">${ze(s)}</span></div>
      </div>
      ${f}
      <button class="btn btn-plain danger block mt16" onClick=${d}>Delete goal</button>
    </div>`}function bs(t){x(a=>e`<${Wn} goal=${t} close=${a} />`,{tall:!0})}function Wn({goal:t={},close:a}){let o=!!t.id,[s,n]=g(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:I().quits[0]?.id||"",...t})),i=l=>n($=>({...$,...l})),r=I(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",h=l=>i(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(kt(r.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:l,unit:s.auto||s.unit==="£"?"":s.unit}),d=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),p=s.name.trim()&&d&&(s.period==="2027"||s.end),f=()=>{if(!p)return;D(15);let l={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};P($=>{if(o){let u=$.goals.findIndex(C=>C.id===t.id);u>=0&&($.goals[u]={...$.goals[u],...l})}else $.goals.push({ticks:[],entries:[],...l,id:lt(),start:W(),createdAt:new Date().toISOString()})}),a(),F(o?"Goal updated":"Goal added")};return e`
    <${M} title=${o?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!p} onClick=${f}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${ht} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${l=>i({name:l.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${ca.map(l=>e`<button key=${l.k} class="gi-btn ${Ct(s)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${Ct(s)?.k===l.k} onClick=${()=>{D(),i({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Ds.map(l=>e`<button class="sw ${s.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{D(),i({color:l})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${yt.map(l=>e`<button class="chip big ${s.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{D(),i({category:l.id})}}>${l.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...I().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${l=>i({type:l})} /></div>
        ${s.type==="habit"&&e`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{D(),i({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{D(),i({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&e`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&e`<input type="time" class="time-in" value=${s.remindAt} onChange=${l=>l.target.value&&i({remindAt:l.target.value})} />`}
          <${st} on=${!!s.remindAt} label="Reminder" onChange=${l=>i({remindAt:l?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&e`
          <div class="pad"><${H} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${h} /></div>
          ${!s.auto&&c!=="money"&&e`<${R} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${l=>i({unit:l.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${R} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${l=>i({startValue:l.target.value})} /><//>`}
          <${R} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${l=>i({target:l.target.value})} /><//>
`}
        ${s.type==="quit"&&e`<div class="pad"><${H} options=${r.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${s.quitId} onChange=${l=>i({quitId:l})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${l=>i({period:l})} /></div>
        ${s.period==="date"&&e`<${R} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${l=>i({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!p} onClick=${f}>${o?v.check():v.plus()} ${o?"Save changes":"Add goal"}</button>
    </div>`}function Se(){x(t=>e`<${Yn} close=${t} />`,{tall:!0})}function Yn({close:t}){let a=I(),o=Math.ceil((At-Date.now())/G),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),n=c=>{D(15),P(h=>h.goals.push({ticks:[],entries:[],...c.make(h),preset:c.key,id:lt(),start:W(),createdAt:new Date().toISOString()})),F("Added to your goals")},i=c=>{let h=I().goals.find(p=>p.preset===c.key);if(!h)return;let d=()=>{D(10),P(p=>{p.goals=p.goals.filter(f=>f.preset!==c.key)}),F("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?X({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:d}):d()},r=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${M} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${yt.map(c=>{let h=[...Es(a),...Ms].filter(d=>d.make(a).category===c.id);return h.length?e`<${E} key=${c.id} header=${c.label}>
          ${h.map(d=>{let p=d.make(a),f=s.has(d.key),l=a.goals.find($=>$.preset===d.key);return e`<div class="row tap" key=${d.key} role="button" onClick=${()=>l?dn(l.id):bs({...p,preset:d.key})}>
              <span class="row-ic tinted" style=${`--c:${p.color}`}><${ht} g=${p} /></span>
              <span class="row-main"><span class="row-title">${p.name}</span><span class="row-sub">${r(p)}</span></span>
              <button class="add-pill ${f?"on":""}" aria-pressed=${f} aria-label=${f?`Remove ${p.name}`:`Add ${p.name}`}
                onClick=${$=>{$.stopPropagation(),f?i(d):n(d)}}>${f?v.check():v.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Ce=t=>{let a=t.trim();return a&&a[0].toUpperCase()+a.slice(1)},gs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],jn=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function un({emoji:t,color:a,onEmoji:o,onColor:s}){let n=gs.includes(t)?gs:[t,...gs];return e`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>e`<button key=${i} role="radio" aria-checked=${i===t} class="ql-e ${i===t?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${jn.map(i=>e`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function Qt(){x(t=>e`<${Gn} close=${t} />`,{tall:!0})}function Gn({close:t}){let a=I(),o=new Set(a.quits.map(A=>A.kind)),s=gt.filter(A=>A.custom||!o.has(A.kind)),[n,i]=g(null),[r,c]=g(""),[h,d]=g(Bt(new Date)),[p,f]=g(""),[l,$]=g("month"),[u,C]=g("✨"),[k,m]=g("#5AC8FA"),w=n?Ss(n):null,y=n&&h&&(n!=="other"||r.trim()),S=()=>{D(15),P(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${lt()}`:n,kind:n,label:n==="other"?Ce(r).slice(0,24):w.label,emoji:n==="other"?u:w.emoji,color:n==="other"?k:w.color,start:h,monthly:xe(parseFloat(p)||0,l),costPer:l,best:0,resets:[]})),t(),F(`${n==="other"?Ce(r):w.label} added`)};return e`
    <${M} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!y} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>e`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${v.check()}</span></button>`)}
      </div>
      ${n&&e`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${n==="other"&&e`<${R} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>c(A.target.value)} /><//>`}
          <${R} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>d(A.target.value)} /><//>
          <${Qe} value=${p} per=${l} onValue=${f} onPer=${$} />
        <//>
        ${n==="other"&&e`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${un} emoji=${u} color=${k} onEmoji=${C} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${S}>Add</button>`}
    </div>`}function Ut(t){x(a=>e`<${Hn} id=${t} close=${a} />`,{tall:!0})}function _n(t){x(a=>e`<${Kn} id=${t} close=${a} />`,{tall:!0})}function Hn({id:t,close:a}){let[o,s]=g(I());j(()=>ct(s),[]);let n=K(3e4),i=o.quits.find(u=>u.id===t);if(!i)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let r=L(i,n),c=r/G,h=Q(i).getTime()>n,d=re(c),p=Math.max(i.best||0,r),f=V(i,r),l=Math.floor(r%G/36e5),$=(u,C,k)=>e`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${u}</span><small>${C}</small></button>`;return e`
    <${M} title=${`${i.emoji} ${i.label}`} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${$t} pct=${h?0:d.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?e`<b>${dt(-c)}</b><span>until you start</span>`:e`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&d.next&&e`<p class="qv-next">${dt(d.next.days-c)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(p/G)}</b><span>best run</span></div>
        <div><b>${Y(f,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${Y(Ys(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&$(v.share(),"Share",()=>pe(ue([i],c,f)))}
        ${et(i)&&$(v.pulse(),"Timeline",()=>Vt(t))}
        ${!h&&$(v.undo(),"I slipped",()=>{a(),setTimeout(()=>ys(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>_n(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${z(Q(i),{day:"numeric",month:"short"})} · ${Ps(i)} · ${ut(i)} min a day</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </div>`}function Kn({id:t,close:a}){let s=I().quits.find(_=>_.id===t),[n,i]=g(s?.start||""),[r,c]=g(Bs(s)),[h,d]=g(s?.costPer||"month"),[p,f]=g(String(s?ut(s):20)),[l,$]=g(s?.emoji||"✨"),[u,C]=g(s?.color||"#5AC8FA"),[k,m]=g(s?.label||"");if(!s)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let w=Bt(ot(new Date,60)),y=s.kind==="other",S=n&&!Number.isNaN(Lt(n).getTime())&&n<=w&&!(parseFloat(r)<0)&&(!y||k.trim()),A=()=>{S&&(D(12),P(_=>{let U=_.quits.find(N=>N.id===t);U.start=n,U.emoji=l,U.color=u,y&&(U.label=Ce(k).slice(0,24)),U.monthly=xe(parseFloat(r)||0,h),U.costPer=h;let b=parseFloat(p);Number.isFinite(b)&&b>=0&&(U.minutes=Math.min(1440,b))}),a())},q=()=>X({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Pt(),P(_=>{_.quits=_.quits.filter(U=>U.id!==t)}),F(`${s.label} removed`)}});return e`
    <${M} title="Edit details" left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${u}">${l}</span><b>${y&&Ce(k)||s.label}</b></div>
      ${y&&e`<${E} header="Name"><${R} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${_=>m(_.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${un} emoji=${l} color=${u} onEmoji=${$} onColor=${C} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${R} label="Quit at"><input type="datetime-local" value=${n} max=${w} onInput=${_=>i(_.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Qe} value=${r} per=${h} onValue=${c} onPer=${d} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Ne[s.kind]?` Usually ${Ne[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${R} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${p} onInput=${_=>f(_.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${q}>Remove ${s.label} from Novum</button>
    </div>`}function Vt(t){x(a=>e`<${zn} initial=${t} close=${a} />`,{tall:!0})}function zn({initial:t,close:a}){let s=I().quits.filter(p=>et(p)),[n,i]=g(t),r=s.find(p=>p.id===n)||s[0];if(!r)return e`<${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let c=L(r)/36e5,h=et(r)||[],d=p=>p===0?"Before you start":p<1?`${Math.round(p*60)} minutes`:p<48?`${p} hours`:p<336?`${Math.round(p/24)} days`:p<1440?`${Math.round(p/168)} weeks`:p<8760?`${Math.round(p/730)} months`:"1 year";return e`
    <${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${H} small=${s.length>3} options=${s.map(p=>({value:p.id,label:`${p.emoji} ${p.label}`}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map(p=>{let f=c>=p.h;return e`<li class=${f?"done":""}>
            <span class="tl-dot">${f?v.check():""}</span>
            <div class="tl-when">${d(p.h)} · ${p.area}${f?"":e` <em>in ${dt((p.h-c)/24)}</em>`}</div>
            <div class="tl-title">${p.title}</div>
            <div class="tl-text">${p.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Cs}</p>
    </div>`}function ys(t){x(a=>e`<${Qn} id=${t} close=${a} />`,{tall:!0})}function Qn({id:t,close:a}){let o=I(),s=o.quits.filter(b=>Q(b)<=new Date),[n,i]=g(t&&s.some(b=>b.id===t)?t:s[0]?.id),[r,c]=g("now"),[h,d]=g(Bt(new Date)),[p,f]=g([]),[l,$]=g(""),[u,C]=g(null),k=o.quits.find(b=>b.id===n);if(!k)return e`<${M} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(u)return e`
    <${M} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(u.best/G)}</b><span>best run (days)</span></div>
        <div><b>${Y(u.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(he,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let m=r==="now"?new Date:Lt(h),w=r==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=Q(k),y=Math.max(0,(w?m:new Date)-Q(k)),S=Math.max(k.best||0,y),A=Ws(k)-L(k),q=V(k,A+y),_=b=>{D(6),f(p.includes(b)?p.filter(N=>N!==b):[...p,b])},U=()=>{w&&(Rs(k.id,{at:m,triggers:p,note:l.trim()}),D(15),C({best:S,life:q}))};return e`
    <${M} title="Slipped up" left=${e`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&e`<${E} header="Which one">
        <div class="pad"><${H} options=${s.map(b=>({value:b.id,label:`${b.emoji} ${b.label}`}))} value=${n} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${w?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${c} /></div>
        ${r==="earlier"&&e`<${R} label="At"><input type="datetime-local" value=${h} max=${Bt(new Date)} onInput=${b=>d(b.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Fs.map(b=>e`<button class="chip big ${p.includes(b)?"on":""}" aria-pressed=${p.includes(b)} onClick=${()=>_(b)}>${b}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${b=>$(b.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/G)} day${Math.floor(S/G)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${Y(q,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!w} onClick=${U}>Restart my counter</button>
    </div>`}var ft=864e5;function pn({s:t}){let[a,o]=g(0),s=Ts(t.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/ft),r=s[(i*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${v.sparkle()}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var Un=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Vn(t,a,o=Date.now()){let s=o+a*ft,n=t.quits.reduce((p,f)=>p+V(f,L(f,o)),0),i=t.quits.reduce((p,f)=>p+V(f,L(f,s)),0),r=[],c=[];for(let p of t.quits){let f=L(p,o),l=L(p,s);for(let u of et(p)||[])u.h*36e5>f&&u.h*36e5<=l&&r.push({q:p,x:u});let $=Ot.filter(u=>u.days*ft>f&&u.days*ft<=l).pop();$&&c.push({q:p,m:$,days:Math.floor(l/ft)})}let h=[...t.wishlist].sort((p,f)=>p.price-f.price).filter(p=>p.price>n&&p.price<=i),d=Math.max(0,...t.quits.map(p=>Math.floor(L(p,s)/ft)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:r,milestones:c,wishes:h,days:d}}function $n({s:t}){let a=K(6e4),[o,s]=g(182);if(!t.quits.length)return null;let n=Vn(t,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=n.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${Un} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${v.pound()}</span>Saved</span><b>${Y(n.savedThen,0)}</b><small>+${Y(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${v.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:c,x:h})=>e`<div class="fy-row" key=${c.id+h.h}>
          <span class="fy-dot" style="--c:${c.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${n.unlocks.length>r.length&&e`<div class="fy-more">and ${n.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&e`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${v.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function hn(t,a=Date.now()){let o=t.quits.reduce((n,i)=>n+L(i,a)/ft*ut(i),0),s=t.quits.filter(n=>Q(n).getTime()<=a).reduce((n,i)=>n+ut(i),0);return{hours:o/60,perDay:s}}var mn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function vn(){D(),x(t=>e`<${Jn} close=${t} />`)}function Jn({close:t}){let a=I(),[o,s]=g(Object.fromEntries(a.quits.map(i=>[i.id,String(ut(i))]))),n=()=>{D(12),P(i=>{i.quits.forEach(r=>{let c=parseFloat(o[r.id]);Number.isFinite(c)&&c>=0&&(r.minutes=Math.min(1440,c))})}),t()};return e`
    <${M} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>e`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${r=>s({...o,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Xn=it(()=>import("./c-H2YCGIUO.js"),"startWorkout"),Zn=it(()=>import("./c-H2YCGIUO.js"),"openLogger");function ws(t){let a=Date.now(),o=Math.min(...t.map(s=>L(s,a)/G));pe(ue(t,o,t.reduce((s,n)=>s+V(n,L(n,a)),0)))}function to(t){let a=Date.now(),o=n=>Math.floor(L(n,a)/G),s=Math.floor(Math.min(...t.map(n=>L(n,a)))/G);x(n=>e`<${M} title="Share a streak" right=${e`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(i=>e`<button class="row tap" key=${i.id} onClick=${()=>{n(),setTimeout(()=>ws([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}><${Et} q=${i} /></span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${o(i)} day${o(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${v.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>ws(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${v.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${v.chevron()}</span></button>
      </div>
    </div>`)}function fn({s:t,go:a}){let o=t.fitness||{},s=o.active,n=f=>Math.max(0,...(o.workouts||[]).filter(l=>l.rid===f.id).map(l=>l.start)),i=[...o.routines||[]].sort((f,l)=>n(f)-n(l))[0],r=(o.workouts||[]).some(f=>W(new Date(f.start))===W()),[c,h,d,p]=s?[s.name,"Workout in progress","Resume",Zn]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>Xn(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${p}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!s?v.check():v.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}function Ji({s:t,go:a}){let o=K(6e4),s=W(),n=t.checkins[s],i=t.quits.reduce((S,A)=>S+(A.monthly||0),0),r=new Date(o).getHours(),c=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=t.goals.filter(S=>S.type==="habit"),d=t.quits.length>0,p=d&&t.quits.every(S=>S.start===t.quits[0].start),[f,l]=g(null),$=t.quits.find(S=>S.id===f)||t.quits[0],u=$?L($,o)/G:0,C=Math.ceil((At-o)/G),k=t.quits.filter(S=>et(S)),m=t.quits.filter(S=>L(S,o)>0),w=()=>{D(),m.length===1?ws(m):to(m)},y=()=>Promise.all([Promise.resolve(Z()).catch(()=>{}),Mt(),at()]);return e`<${Rt} title="Novum" eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Zt} titleRight=${e`<${en} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${mt} a=${t.social?.avatar} name=${le()} size=${36} /></button><span>${c}${le()?`, ${le()}`:""}.</span></p>
    <${Ma} />

    ${!d&&e`<section class="group first"><h2 class="group-h">Training</h2><${fn} s=${t} go=${a} /></section>`}

    <section class="group ${d?"first":""}">
      ${m.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${w}>${v.share()} Share</button></div>`:e`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?e`<div class="stack">
        ${t.quits.map(S=>e`<${no} key=${S.id} q=${S} />`)}
        ${t.quits.length<gt.length&&e`<${ao} />`}
      </div>`:e`<button class="card add-first tap" onClick=${Qt}>
        <span class="row-ic" style="background:#3B9BFF">${v.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${n&&n.mood?e`
          <span class="cc-face" style=${`--c:${te[n.mood-1]}`}><${$a} level=${n.mood} /></span>
          <span class="cc-main"><b>Checked in · feeling ${wt[n.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(S=>`${S.label} craving ${n[S.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${v.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${v.chevron()}</span>
      </button>
      ${d&&e`<div class="mt8"><${fn} s=${t} go=${a} /></div>`}
      ${h.length>0&&e`<div class="card list mt8">
        ${h.map(S=>e`<${oo} key=${S.id} g=${S} />`)}
      </div>`}
    </section>

    ${k.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let A=L(S,o)/36e5,q=da(S,A);return e`<button class="row tap body-row" onClick=${()=>Vt(S.id)}>
            <span class="row-ic tinted" style="--c:${S.color}" title=${q.current?q.current.area:"Getting started"}><${ha} area=${q.current?q.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${q.current?q.current.title:"Just getting started"}</span>
              <span class="row-sub">${q.current?q.current.text:"Your first changes start within hours."}</span>
              ${q.next&&e`<span class="row-next">Next: ${q.next.title.toLowerCase()} in ${dt(q.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${v.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${d&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${he}>
          <span class="row-ic tinted sos-line" style="--c:#FF9F0A">${v.lifebuoy()}</span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>ys()}>
          <span class="row-ic tinted" style="--c:#30D158">${v.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${$e}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${v.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${Yt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(o/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${Yt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${d&&e`<${Ra} s=${t} />`}

    <${ma} s=${t} />

    ${d&&e`<${pn} s=${t} />`}

    <${Oa} />

    ${d&&e`<${eo} s=${t} monthly=${i} now=${o} />`}

    ${d&&e`<${$n} s=${t} />`}

    ${d&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!p&&e`<${H} small options=${t.quits.map(S=>({value:S.id,label:S.label}))} value=${$.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${Ot.map((S,A)=>{let q=u>=S.days,_=!q&&(A===0||u>=Ot[A-1].days);return e`<div class="badge ${q?"got":""} ${_?"next":""}">
            <div class="badge-medal">${q?v.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${q?"Earned":`in ${dt(S.days-u)}`}</div>
          </div>`})}
      </div>
      ${p&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${C>0?e`
      <button class="card ny-card tap" onClick=${Se}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${C} day${C===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${ge}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function eo({s:t,monthly:a,now:o}){let s=hn(t,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=t.quits.filter(c=>c.monthly>0),r=i.length>0&&i.every(c=>c.costPer==="week");return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&e`<button class="wb-col tap" onClick=${Ae}>
          <span class="kicker">${v.pound()} Money</span>
          <${so} quits=${t.quits} />
          <span class="mc-sub">${r?`${Y(a/Ls,0)} a week`:`${Y(a,0)} a month`} · ${Y(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&e`<button class="wb-col tap" onClick=${vn}>
          <span class="kicker">${v.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${mn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&e`<button class="wb-wish tap" onClick=${Ae}><${io} s=${t} /></button>`}
    </div>
  </section>`}function so({quits:t}){let a=K(1e3);return e`<div class="mc-big">${Y(t.reduce((o,s)=>o+V(s,L(s,a)),0))}</div>`}function ao(){return e`<button class="card quit-card qc-add tap" onClick=${Qt} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${v.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${v.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function no({q:t}){let a=K(1e3),o=Q(t).getTime();if(o>a){let{d:p,h:f,m:l}=Ie(o-a);return e`<button class="card quit-card tap" onClick=${()=>Ut(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Et} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${p}</b><small>${p===1?"day":"days"}</small></span><span><b>${tt(f)}</b><small>hrs</small></span><span><b>${tt(l)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Q(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=L(t,a),{d:n,h:i,m:r,s:c}=Ie(s),h=s/G,d=re(h);return e`<button class="card quit-card tap" onClick=${()=>Ut(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Et} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${Y(V(t,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${tt(i)}</b><small>hrs</small></span>
        <span><b>${tt(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${tt(c)}</b><small>sec</small></span>
      </div>
      <${$t} pct=${d.pct} size=${70} stroke=${8} color=${t.color}>
        ${d.next?e`<span class="ring-txt" aria-label=${`Next milestone ${He[d.next.days]}, ${Ke(d.next.days-h)} to go`}><small>next</small><b>${He[d.next.days]}</b><small>in ${Ke(d.next.days-h)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${dt(d.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function oo({g:t}){let a=(t.ticks||[]).includes(W()),o=St(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${ht} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${o.value>0?`🔥 ${o.value} ${o.unit} streak`:ce(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),Dt(t.id)}}>${v.check()}</button>
  </div>`}var De=(t,a=Date.now())=>t.quits.reduce((o,s)=>o+V(s,L(s,a)),0);function io({s:t}){let a=K(6e4),o=De(t,a),s=[...t.wishlist].sort((r,c)=>r.price-c.price);if(!s.length)return e`<div class="wish-line add"><span class="wish-ic">${v.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(r=>r.price<=o),i=s.find(r=>r.price>o);return e`<div class="wish-line">
    ${n.length>0&&e`<div class="wl-got">✓ That’s ${n[n.length-1].emoji} ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&e`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function Ae(){x(t=>e`<${ro} close=${t} />`,{tall:!0})}function ro({close:t}){let a=I(),o=K(1e3),s=De(a,o),[n,i]=g("🎁"),[r,c]=g(""),[h,d]=g(""),p=[...a.wishlist].sort((u,C)=>u.price-C.price),f=new Set(a.wishlist.map(u=>u.name.toLowerCase())),l=u=>{D(10),P(C=>{C.wishlist.push({id:lt(),emoji:u.emoji||"🎁",name:u.name.trim().slice(0,40),price:+u.price})})},$=r.trim()&&parseFloat(h)>0;return e`
    <${M} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${p.length===0&&e`<${oe} icon=${v.gift()} color="#FFD60A" title="Nothing to save for yet" text="Pick something below, or add your own, and see how close your savings get you." />`}
      ${p.length>0&&e`<${E} header="Saving for">
        ${p.map(u=>{let C=Math.min(1,s/u.price);return e`<div class="row wish-row" key=${u.id}>
            <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
            <span class="row-main"><span class="row-title">${u.name}</span>
              <span class="row-sub">${C>=1?"✓ You could buy this now":`${Y(u.price-s,0)} to go · ${Math.floor(C*100)}%`}</span>
              <span class="wl-bar"><i style="width:${C*100}%;${C>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y(u.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${u.name}`} onClick=${()=>P(k=>{k.wishlist=k.wishlist.filter(m=>m.id!==u.id)})}>${v.trash()}</button>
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
      ${Fe.some(u=>!f.has(u.name.toLowerCase()))&&e`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Fe.filter(u=>!f.has(u.name.toLowerCase())).map(u=>e`<button class="row tap" key=${u.name} onClick=${()=>l(u)}>
          <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
          <span class="row-main"><span class="row-title">${u.name}</span></span>
          <span class="row-detail">${Y(u.price,0)}</span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var lo=it(()=>import("./c-LB3WQB7R.js"),"openAdmin"),co=it(()=>import("./c-3DWCAWQ3.js"),"openPrivacy"),uo=it(()=>import("./c-XZBBHKNN.js"),"openCredits"),T={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function po(){let[t,a]=g(Ya());j(()=>ja(a),[]),K(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],n={syncing:v.refresh,synced:v.cloud,offline:v.wifiOff,error:v.alert,idle:v.cloud}[t.state]();return e`<${O} icon=${n} tint=${t.state==="error"?T.danger:T.settings} title="Account sync" sub=${s} onClick=${()=>{D(),Z()}} />`}function bn(){let[t,a]=g(I());return j(()=>ct(o=>a(o)),[]),t}var $o=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function ho({s:t}){let a=K(6e4),o=t.quits.filter(r=>Q(r).getTime()<=a),s=o.length?Math.max(...o.map(r=>Math.floor(L(r,a)/864e5))):0,n=De(t,a),i=js(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function mo({s:t}){let a=Array.from({length:7},(r,c)=>{let h=ot(new Date,c-6);return{d:h,mood:t.checkins[W(h)]?.mood||0}}),o=a.map(r=>r.mood).filter(Boolean),s=o.length?wt[Math.round(o.reduce((r,c)=>r+c,0)/o.length)-1]:null,n=t.cravings.filter(r=>r.beaten&&r.t>Date.now()-7*864e5).length,i=[n&&`${n} ${n===1?"craving":"cravings"} beaten`,s&&`mood ${s.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return e`<button class="card prog-card tap" onClick=${ge} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${v.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${a.map(({d:r,mood:c},h)=>e`<div key=${h} class="pc-day ${h===6?"today":""}">
      <small>${r.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${c?"has":""} style=${c?`--c:${te[c-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${i}</div>
  </button>`}function wr({s:t}){let[a,o]=g(0),s=async()=>{await Promise.all([Promise.resolve(Z()).catch(()=>{}),Vs().catch(()=>{}),Mt(),at()]),o(k=>k+1)},n=t.profile,i=J()?.user||{},r=kt(n),c=se(r,n.heightCm),h=Le(c),d=t.quits.filter(k=>et(k)),p=Ia(),f=K(6e4),l=Wt(),$=zt(),u=[...new Set($.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&f-k.at<7*864e5).map(k=>k.who.firstName))],C=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Do}>${v.gear()}</button>`;return e`<${Rt} title="Profile" titleRight=${C} onRefresh=${s}>
    <${qa} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${ho} s=${t} />`}
    <section class="group"><${Na} s=${t} waterers=${u} /></section>
    <section class="group"><${mo} s=${t} /></section>
    <section class="group"><${Ta} earned=${Fa(t,f)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>xa("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${T.social}`}>${v.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${t.quits.map(k=>{let m=Q(k).getTime(),w=Math.floor((f-m)/864e5);return e`<${O} key=${k.id} icon=${e`<${Et} q=${k} />`} tint=${k.color} title=${k.label}
          detail=${m>f?"Quit day soon":$o(w,"day")} chevron onClick=${()=>Ut(k.id)} />`})}
      ${t.quits.length<gt.length&&e`<${O} icon=${v.plus()} tint=${T.tools} title="Add something to quit" chevron onClick=${Qt} />`}
    <//>

    <${E} header="Staying quit">
      <${O} icon=${v.heart()} tint=${T.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Yt} />
      <${O} icon=${v.mail()} tint=${T.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${va} />
      <${O} icon=${v.calendar()} tint=${T.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(k=>!k.outcome&&k.date>=W()).length||"Add"} chevron onClick=${$e} />
      ${t.quits.some(k=>k.monthly>0)&&e`<${O} icon=${v.gift()} tint=${T.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${Ae} />`}
    <//>

    <${E} header="Health">
      ${d.length>0&&e`<${O} icon=${v.pulse()} tint=${T.health} title="Recovery timeline" chevron onClick=${()=>Vt(d[0].id)} />`}
      <${O} icon=${v.person()} tint=${T.health} title="Body" chevron onClick=${fo}
        detail=${e`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${h.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${O} icon=${v.users()} tint=${T.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${La} />    <//>


    <${E} header="Settings">
      <${O} icon=${v.bell()} tint=${T.settings} title="Notifications" detail=${Ue()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${go} />
      <${O} icon=${v.shield()} tint=${T.settings} title="Your data & privacy" chevron onClick=${wo} />
      <${O} icon=${v.compass()} tint=${T.settings} title="Show the tour again" chevron onClick=${cn} />
      ${i.isAdmin&&e`<${O} icon=${v.sliders()} tint=${T.settings} title="Admin" chevron onClick=${lo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${Zt}</span>
      <${vo} />
    </div>
  <//>`}function vo(){let t=navigator.serviceWorker,[a,o]=g(!!t?.controller),[s,n]=g(""),[i,r]=g(!1);j(()=>{if(!t)return;let p=()=>{o(!!t.controller);try{t.controller?.postMessage("version")}catch{}},f=l=>{l.data?.swVersion&&n(String(l.data.swVersion).replace("novum-v",""))};return t.addEventListener("message",f),t.addEventListener("controllerchange",p),p(),()=>{t.removeEventListener("message",f),t.removeEventListener("controllerchange",p)}},[]);let c="novum-v106".replace("novum-v",""),h=async()=>{if(!(i||!window.__novumCheckUpdate)){D(),r(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{r(!1)}}},d=a?s&&s!==c?`Offline copy ${s}`:"Offline copy ready":"Offline copy not running";return e`<button class="tiny app-status" onClick=${h}>Version ${c} · ${d}<br />${i?"Checking…":"Tap to check for updates"}</button>`}function fo(){x(t=>e`<${bo} close=${t} />`,{tall:!0})}function bo({close:t}){let o=bn().profile,s=kt(o),n=se(s,o.heightCm),i=Le(n),r=Oe(o),c=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return e`
    <${M} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${O} icon=${v.ruler()} tint=${T.health} title="Age and height" detail=${`${r??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${Co} />
        <${O} icon=${v.scale()} tint=${T.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${fs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function go(){x(t=>e`<${yo} close=${t} />`,{tall:!0})}function yo({close:t}){let a=bn();return e`
    <${M} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Ro} s=${a} header=${null} /></div>`}function wo(){x(t=>e`<${ko} close=${t} />`,{tall:!0})}function ko({close:t}){let a=bt(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),r="";try{let c=JSON.parse(i);r=c.exportedAt?` from ${z(new Date(c.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}X({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Os(i),F("Backup restored")}catch(c){F(c.message)}}})};return e`
    <${M} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${po} />
        <${O} icon=${v.doc()} tint=${T.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${co} />
        <${O} icon=${v.star()} tint=${T.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${uo} />
      <//>
      <${E} header="Backups">
        <${O} icon=${v.share()} tint=${T.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${So} />
        <${O} icon=${v.download()} tint=${T.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${O} icon=${v.undo()} tint=${T.danger} title="Start over" danger onClick=${()=>X({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Pt(),ee(xs()),F("Fresh start")}})} />
      <//>
    </div>`}async function So(){let t=J()?.user||{},a=Is({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),o=`novum-backup-${W()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),F("Backup saved")}function Co(){x(t=>e`<${Ao} close=${t} />`)}function Ao({close:t}){let a=I().profile,[o,s]=g(a.dob||""),[n,i]=g(a.heightCm?String(a.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(o)&&Ns(o)<new Date,c=r&&+n>=100&&+n<=250,h=async()=>{if(o!==a.dob)try{await ne({dob:o})}catch(d){F(d.message);return}P(d=>{d.profile.dob=o,d.profile.heightCm=Math.round(+n)}),D(12),t()};return e`
    <${M} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${Oe({dob:o})} years old`:""}>
        <${R} label="Date of birth"><input type="date" max=${W()} value=${o} onInput=${d=>s(d.target.value)} /><//>
        <${R} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${d=>i(d.target.value)} /><//>
      <//>
    </div>`}function Do(){x(t=>e`<${Eo} close=${t} />`,{tall:!0})}function Eo({close:t}){let a=J()?.user||{},[o,s]=g({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=g(null),[r,c]=g(!1),h=Object.keys(o).some(l=>o[l].trim()!==(a[l]||"")),d=l=>$=>s({...o,[l]:$.target.value}),p=async()=>{c(!0),i(null);let l=Object.fromEntries(Object.keys(o).filter($=>o[$].trim()!==(a[$]||"")).map($=>[$,o[$].trim()]));try{await ne(l),D(15),F("Account updated"),i(null)}catch($){i({err:$.message})}c(!1)},f=()=>X({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await Mo()}});return e`
    <${M} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!h||r} onClick=${p}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?e`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?z(new Date(a.createdAt)):"–"}`}>
        <${R} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${l=>s({...o,firstName:Ge(l.target.value)})} /><//>
        <${R} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${l=>s({...o,lastName:Ge(l.target.value)})} /><//>
        <${R} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${d("username")} /><//>
        <${O} title="Email" detail=${a.email} chevron onClick=${Fo} />
      <//>
      <${E}>
        <${O} icon=${v.key()} tint=${T.settings} title="Change password" chevron onClick=${No} />
        <${O} icon=${v.phone()} tint=${T.settings} title="Logged-in devices" chevron onClick=${Bo} />
        <${O} icon=${v.logout()} tint=${T.settings} title="Log out" chevron onClick=${f} />
      <//>
      <${E} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${O} icon=${v.trash()} tint=${T.danger} title="Delete account" danger onClick=${xo} />
      <//>
    </div>`}async function Mo(){let t=J()?.user?.id;try{await _a()}catch{}try{await de()}catch{}Ve(),be(),await Us(),qe({wipe:!0}),t&&rs(t)}function Fo(){x(t=>e`<${To} close=${t} />`)}function To({close:t}){let[a,o]=g(""),[s,n]=g("email"),[i,r]=g(""),[c,h]=g(0),[d,p]=g(""),[f,l]=g(!1),$=a.trim().toLowerCase(),u=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($)&&$!==(J()?.user?.email||"").toLowerCase(),C=async w=>{await ne({email:$,emailToken:w}),D(20),F("Email updated"),t()},k=async()=>{l(!0),p("");try{(await zs($,J()?.user?.firstName)).skipped?await C():(h(Date.now()),n("code"))}catch(w){p(w.message)}l(!1)},m=async(w=i)=>{if(!(f||w.length!==6)){l(!0),p("");try{let y=await Qs($,w);await C(y.emailToken)}catch(y){p(y.message),r(""),l(!1)}}};return e`
    <${M} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${E} footer=${d?e`<span class="err">${d}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${R} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${w=>{p(""),o(w.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!u||f} onClick=${k}>${f?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${$}</b>.</p>
        <${Je} value=${i} onChange=${w=>{p(""),r(w)}} onComplete=${m} />
        ${d&&e`<p class="wiz-err">${d}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||f} onClick=${()=>m()}>${f?"Confirming…":"Confirm"}</button>
        <${Xe} sentAt=${c} onResend=${k} />`}
    </div>`}function No(){x(t=>e`<${qo} close=${t} />`)}function qo({close:t}){let[a,o]=g(""),[s,n]=g(""),[i,r]=g(""),[c,h]=g(!1),d=a&&s.length>=8,p=async()=>{h(!0),r("");try{await Js(a,s),D(15),F("Password changed"),t()}catch(f){r(f.message)}h(!1)};return e`
    <${M} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!d||c} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?e`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${R} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${f=>o(f.target.value)} /><//>
        <${R} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${f=>n(f.target.value)} /><//>
      <//>
    </div>`}function xo(){x(t=>e`<${Io} close=${t} />`)}function Io({close:t}){let[a,o]=g(""),[s,n]=g(!1),[i,r]=g(""),[c,h]=g(!1),[d,p]=g(null),[f,l]=g(""),[$,u]=g(0),C=bt();j(()=>{d&&setTimeout(()=>C.current?.focus({preventScroll:!0}),350)},[d]);let k=async()=>{let y=J()?.user?.id;Ve(),be(),Pt(),Ks(null),qe({wipe:!0}),y&&(rs(y),Zs(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},m=async(y=f)=>{if(!c){h(!0),r("");try{try{await de()}catch{}await Xs(a,y),D(20),await k()}catch(S){h(!1),l(""),r(S.message),S.data?.needsCode&&p(d||{emailHint:"your email"})}}},w=async()=>{if(!(c||!a)){h(!0),r("");try{let y=await Re(a);if(y.skipped)return h(!1),m("");p({emailHint:y.emailHint}),u(Date.now()),l("")}catch(y){r(y.message)}h(!1)}};return e`
    <${M} title="Delete account" left=${e`<button class="link" onClick=${d?()=>{p(null),r(""),l("")}:t}>${d?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${d?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${d.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ca} email=${d.emailHint} />
          <${Je} inputRef=${C} value=${f} onChange=${y=>{r(""),l(y)}} />
          <${Xe} sentAt=${$} onResend=${async()=>{try{await Re(a),u(Date.now()),l(""),F("New code sent")}catch(y){r(y.message)}}} />
          ${i&&e`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${f.length!==6||c} onClick=${()=>m()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?e`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${R} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${y=>{r(""),o(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&w()} />
            <${Sa} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${w}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function fs(){x(t=>e`<${Oo} close=${t} />`,{tall:!0})}function Oo({close:t}){let a=I(),[o,s]=g(""),[n,i]=g(W()),r=[...a.profile.weights].sort((h,d)=>d.date.localeCompare(h.date)),c=()=>{let h=parseFloat(o);h>20&&h<400&&(D(12),P(d=>{d.profile.weights=d.profile.weights.filter(p=>p.date!==n),d.profile.weights.push({date:n,kg:h})}),s(""),F("Weight logged"))};return e`
    <${M} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${R} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${kt(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${h=>s(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&c()} /><//>
        <${R} label="Date"><input type="date" value=${n} max=${W()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${c}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>e`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${z(h.date)}</span></span>
          <span class="row-detail">BMI ${se(h.kg,a.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(d=>{d.profile.weights=d.profile.weights.filter(p=>p.date!==h.date)})}>${v.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Lo=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function Bo(){x(t=>e`<${Po} close=${t} />`,{tall:!0})}function Po({close:t}){let[a,o]=g(null),[s,n]=g(""),i=async()=>{n("");try{o(await ta())}catch(d){n(d.message)}};j(()=>{i()},[]);let r=async d=>{D();try{await ea(d.id),F(`Logged out of ${d.device}`),i()}catch(p){F(p.message)}},c=()=>X({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await sa(),F("Other devices logged out"),i()}catch(d){F(d.message)}}}),h=a?a.sessions.filter(d=>!d.current).length:0;return e`
    <${M} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${ie} rows=${2} avatar />`}
      ${a&&e`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(d=>e`<div class="row" key=${d.id}>
          <span class="row-ic tinted" style="--c:${d.current?T.health:T.settings}">${/iPhone|Android|iPad/.test(d.device)?v.phone():v.laptop()}</span>
          <span class="row-main"><span class="row-title">${d.device}</span>
            <span class="row-sub">${d.current?"This device":`Last active ${Lo(d.lastSeen)}`} · since ${z(new Date(d.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!d.current&&e`<button class="link sm danger" onClick=${()=>r(d)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function Ro({s:t,header:a="Notifications"}){let o=t.notifyPrefs,[s,n]=g(Wt()),[i,r]=g(!1),[c,h]=g(""),d=u=>P(C=>{C.notifyPrefs={...C.notifyPrefs,...u}}),p=Ue(),[,f]=g(0);j(()=>{let u=()=>{document.visibilityState==="visible"&&(n(Wt()),f(C=>C+1))};return document.addEventListener("visibilitychange",u),()=>document.removeEventListener("visibilitychange",u)},[]);let l=async u=>{if(!i){h(""),r(!0);try{u?(await ka(),F("Notifications on 🔔")):(await de(),F("Notifications off"))}catch(C){h(C.message)}n(Wt()),r(!1)}},$;return p?ga()&&!ba()?$="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":fa()?ya()==="denied"&&!s.enabled?$=wa("denied"):$="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":$="This browser doesn’t support push notifications.":$="Notifications aren’t set up on the server yet.",e`<${E} header=${a} footer=${c?e`<span class="err">${c}</span>`:$}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&e`<span class="row-sub">Working…</span>`}</span>
      ${p?e`<${st} on=${s.enabled} label="Notifications" onChange=${l} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${Da()&&e`<${O} icon=${v.phone()} tint=${T.tools} title=${Aa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ea} />`}
    ${s.enabled&&p&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${st} on=${o.milestones} label="Milestones" onChange=${u=>d({milestones:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&e`<input type="time" class="time-in" value=${o.checkinAt} onChange=${u=>u.target.value&&d({checkinAt:u.target.value})} />`}
        <${st} on=${o.checkin} label="Check-in reminder" onChange=${u=>d({checkin:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&e`<input type="time" class="time-in" value=${o.habitsAt} onChange=${u=>u.target.value&&d({habitsAt:u.target.value})} />`}
        <${st} on=${o.habits} label="Habit nudges" onChange=${u=>d({habits:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&e`<input type="time" class="time-in" value=${o.recapAt} onChange=${u=>u.target.value&&d({recapAt:u.target.value})} />`}
        <${st} on=${o.recap} label="Weekly recap" onChange=${u=>d({recap:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${st} on=${o.buddies} label="Buddy notifications" onChange=${u=>d({buddies:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${st} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${u=>d({nudges:u})} />
      </div>`}
  <//>`}export{Yo as a,be as b,ge as c,ni as d,oi as e,zt as f,ii as g,ln as h,di as i,wr as j,gi as k,bs as l,Ji as m};
