import{a as dt,c as Oa,e as ut,f as Re}from"./c-OI4ULWRX.js";import{a as zt,b as $a,c as ha,d as ma,e as ba,f as va,g as Be,i as fa,j as lt,l as _t,m as wa,n as ka,r as Sa,t as Ca}from"./c-5H7XMIJR.js";import{b as ua,d as pa}from"./c-NXGPDV3H.js";import{f as Ia}from"./c-T6NNJHM6.js";import{a as xa,b as De,c as me}from"./c-YCTPD2QC.js";import{d as La}from"./c-NCEYHECR.js";import{a as Vt,e as Aa,g as Da,h as Ea,i as he,m as Ma,n as Ta,o as Jt,p as Ae,q as Na,u as Fa,v as qa}from"./c-4AZVAJKP.js";import{d as rt,j as ct}from"./c-72GZ3ZNN.js";import{a as Y,b as ee,c as Se,d as de,e as Yt,f as Gt,g as nt,h as ot,i as la,j as ra,k as Ht,l as it,m as Ce,n as X,o as Kt,q as ca,r as da}from"./c-YTNWWML2.js";import{c as ga,d as Qt,e as Ut,f as ya}from"./c-4T3FKOB5.js";import{A as Js,B as Xs,C as Zs,F as Pt,H as ea,X as Bt,aa as ta,ba as sa,c as J,ca as aa,d as Gs,f as Lt,fa as Rt,j as Hs,k as Ks,q as zs,r as _s,s as st,t as Qs,u as Ot,v as Us,z as Vs}from"./c-SJ7VJMHM.js";import{$ as qs,A as Es,Aa as Wt,Ba as D,Ca as z,Da as b,F as Mt,Fa as $e,G as ue,Ga as na,H as W,Ha as q,I as Ms,Ia as Oe,J as Ie,K as Le,Ka as T,L as oe,La as Pe,Ma as H,N as Ts,Na as se,O as _,Oa as E,P as j,Pa as I,Q as re,Qa as R,R as Ns,Ra as jt,S as x,Sa as oa,T as ce,Ta as ia,Ua as F,V as Tt,Va as at,W as B,X as Ze,Xa as ie,_ as Fs,aa as Q,b as w,ba as L,c as G,ca as xs,d as gs,da as Nt,e as fe,ea as Is,f as t,fa as Ls,ga as V,h as Je,ha as Ft,i as Xe,ia as Os,j as ge,ja as Ps,k as ys,ka as Bs,l as ws,m as te,ma as Rs,n as ye,o as ks,oa as we,p as Ss,pa as qt,q as Cs,qa as et,r as As,ra as xt,s as Ds,sa as tt,ta as ke,ua as Ws,v as xe,va as js,w as Dt,wa as pe,xa as Ys,y as Et,za as It}from"./c-FEBJF6YK.js";var ts=e=>`novum.sync:${e}`,es=new Set,We={state:"idle",at:0,error:""},Ee=null,ht=null,Xt=!1,pt=!1,$t=null,ss=()=>{try{return JSON.parse(localStorage.getItem(ts(Ee)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},as=e=>{try{localStorage.setItem(ts(Ee),JSON.stringify(e))}catch{}},Zt=e=>{We={...We,...e},es.forEach(a=>a(We))},Ba=()=>We,Ra=e=>(es.add(e),()=>es.delete(e));async function Pa(e){let a=await Lt("PUT","/data",{data:x(),baseVersion:e.version});as({version:a.version,dirty:!1})}async function Z(){if(!(!Ee||!J())){if(Xt){pt=!0;return}Xt=!0,Zt({state:"syncing"});try{let e=ss(),a=await Lt("GET","/data");if(a.version>e.version){let o=x();!e.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(Ze(a.data,{remote:!0}),e={version:a.version,dirty:!1},as(e)):(e={version:a.version,dirty:!0},await Pa(e))}else(e.dirty||a.version===0)&&await Pa({...e,version:a.version});Zt({state:"synced",at:Date.now(),error:""})}catch(e){e.status===409?pt=!0:Zt({state:e.offline?"offline":"error",error:e.message})}finally{Xt=!1,pt&&(pt=!1,setTimeout(Z,300))}}}var Wa=()=>{document.visibilityState==="visible"&&Z()};function Po(e){return mt(),Ee=e,$t=ce((a,o)=>{if(o.remote)return;let s=ss();s.dirty||as({...s,dirty:!0}),clearTimeout(ht),ht=setTimeout(Z,2e3)}),window.addEventListener("online",Z),document.addEventListener("visibilitychange",Wa),Z()}function mt(){$t&&$t(),$t=null,clearTimeout(ht),window.removeEventListener("online",Z),document.removeEventListener("visibilitychange",Wa),Ee=null,We={state:"idle",at:0,error:""}}async function ja(){clearTimeout(ht),Ee&&ss().dirty&&await Z()}function ns(e){try{localStorage.removeItem(ts(e)),localStorage.removeItem(`novum.activity.${e}`)}catch{}}var bn=ie(()=>import("./c-Y6ZTKOSO.js"),"openRecap");function bt(){q(e=>t`<${T} title="Progress" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${vn} /></div>`,{tall:!0})}function vn(){let[e,a]=w(x());return G(()=>ce(a),[]),t`<${fn} s=${e} />`}function fn({s:e}){let[a,o]=w(30),s=Date.now(),n=e.goals.filter(f=>f.period==="2027"),i=ye.map(f=>{let N=n.filter(ne=>ne.category===f.id);return N.length?{...f,pct:N.reduce((ne,le)=>ne+pe(le,e).pct,0)/N.length,n:N.length}:null}).filter(Boolean),l=n.length?n.reduce((f,N)=>f+pe(N,e).pct,0)/n.length:0,p=Se.getTime(),m=s>=p?Math.min(365,Math.floor((s-p)/Y)+1):0,c=Math.ceil((p-s)/Y),v=e.goals.map(f=>pe(f,e)).filter(f=>f.pct>=1).length,r=e.goals.filter(f=>f.type==="habit").reduce((f,N)=>Math.max(f,ke(N).value),0),u=e.quits.reduce((f,N)=>f+V(N,L(N,s)),0),d=Array.from({length:a},(f,N)=>W(oe(new Date,N-a+1))),C=d.map(f=>e.checkins[f]?.mood??null),k=e.quits.map(f=>({name:f.label,color:f.color,values:d.map(N=>e.checkins[N]?.[f.id]??null)})),h=(()=>{let f=Object.keys(e.checkins).sort().filter(Ct=>e.quits.some(Ve=>e.checkins[Ct][Ve.id]!=null));if(f.length<6)return null;let N=Ct=>{let Ve=Ct.flatMap(At=>e.quits.map(qe=>e.checkins[At][qe.id]).filter(qe=>qe!=null));return Ve.reduce((At,qe)=>At+qe,0)/Ve.length},ne=Math.min(7,Math.floor(f.length/2)),le=N(f.slice(0,ne)),Fe=N(f.slice(-ne));if(le===0)return null;let Ue=Math.round((Fe-le)/le*100);return Ue<0?`Cravings are down ${-Ue}% compared with your first check-ins.`:Ue>0?`Cravings are up ${Ue}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};e.cravings.forEach(f=>(f.triggers||[]).forEach(N=>{y[N]=(y[N]||0)+1}));let g=Object.entries(y).sort((f,N)=>N[1]-f[1]).slice(0,6),S=Array(24).fill(0);e.cravings.forEach(f=>{S[new Date(f.t).getHours()]++});let A=S.indexOf(Math.max(...S)),P=`${ee(A)}:00–${ee((A+1)%24)}:00`,K=new Set([...Object.keys(e.checkins),...e.goals.flatMap(f=>f.ticks||[])]),U=Array.from({length:12},(f,N)=>{let ne=new Date(2027,N+1,0).getDate(),le=0;for(let Fe=1;Fe<=ne;Fe++)K.has(`2027-${ee(N+1)}-${ee(Fe)}`)&&le++;return{m:N,pct:le/ne,future:new Date(2027,N,1)>s}});return t`<div class="prog-sheet">
    <${La} s=${e} />
    ${e.quits.length>0&&t`<button class="card rc-card tap" onClick=${bn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${b.chevron()}</span>
    </button>`}
    ${n.length>0&&t`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${na} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(f=>({pct:f.pct,color:f.color}))}>
            <div class="gl-c"><b>${Math.round(l*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(f=>t`<div class="gl-li"><i style="background:${f.color}"></i><span>${f.label}</span><b>${Math.round(f.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${m?`Day ${m} of 365`:`2027 starts in ${c} day${c===1?"":"s"}`}</span><span>${Math.round(m/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${m/365*100}%"></i></div>
        </div>
        <div class="months">${U.map(f=>t`<div class="mo ${f.future?"future":""}" title=${`${Math.round(f.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(f.future?0:4,f.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[f.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${yn} items=${[...e.quits.map(f=>({k:f.id,e:f.emoji,c:f.color,l:`${f.label} free`,v:Math.floor(L(f,s)/Y),u:"days"})),...e.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:j(u,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(e.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(e.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${v}/${e.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:r,u:r===1?"day":"days"},...e.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:e.cravings.filter(f=>f.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(e.cravings.reduce((f,N)=>f+(N.secs||0),0)/60),u:"min"}]:[]]} />

    <${Ia} s=${e} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${jt} keys=${d} series=${[{name:"Mood",color:"#5AC8FA",values:C}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${f=>xe[Math.round(f)-1]?.e??f} height=${170} />
      </div>
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&t`<${oa} series=${k} />`}
        <${jt} keys=${d} series=${k} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${h&&t`<p class="insight">${h}</p>`}
      </div>
    </section>`}

    <${wn} s=${e} />
  </div>`}var Ya=!1,Ga=({x:e})=>t`<span class="row-ic tinted st-ic" style=${`--c:${e.c}`}>${e.i?De({icon:e.i})?.s():e.e}</span>`,Ha=({x:e})=>t`<b>${e.v}${e.u&&t`<em>${e.u}</em>`}</b>`,gn=({x:e,i:a})=>t`<div class="st-item" style=${`--i:${a}`}><${Ga} x=${e} /><span class="st-t"><${Ha} x=${e} /><small>${e.l}</small></span></div>`;function yn({items:e}){let[a,o]=w(Ya),s=e.slice(0,3),n=e.slice(3);return t`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),Ya=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&t`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${b.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(l=>t`<span key=${l.k} class="st-big"><${Ga} x=${l} /><${Ha} x=${l} /><small>${l.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&t`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((l,p)=>t`<${gn} key=${l.k} x=${l} i=${p} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var os=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],is=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function wn({s:e}){let a=[...e.cravings.map(u=>new Date(u.t)),...e.quits.flatMap(u=>(u.resets||[]).map(d=>Ie(d.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach(u=>{o[(u.getDay()+6)%7][Math.floor(u.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach((u,d)=>u.forEach((C,k)=>{C&&(!n||C>n.n)&&(n={n:C,w:d,b:k})}));let i={};e.cravings.forEach(u=>(u.triggers||[]).forEach(d=>{i[d]=(i[d]||0)+1})),e.quits.forEach(u=>(u.resets||[]).forEach(d=>(d.triggers||[]).forEach(C=>{i[C]=(i[C]||0)+1})));let l=Object.entries(i).sort((u,d)=>d[1]-u[1]).slice(0,6),p={};a.forEach(u=>{let d=W(u);p[d]=(p[d]||0)+1});let m=ca.map((u,d)=>{let C=Object.entries(e.checkins).filter(([,y])=>y.sleep===d+1),k=C.flatMap(([,y])=>e.quits.map(g=>y[g.id]).filter(g=>typeof g=="number")),h=C.reduce((y,[g])=>y+(p[g]||0),0);return{l:u,i:d,days:C.length,perDay:C.length?h/C.length:0,score:k.length?k.reduce((y,g)=>y+g,0)/k.length:null}}).filter(u=>u.days>0),c=m.length>=2,$=Math.max(0,...m.map(u=>u.perDay)),v=m.reduce((u,d)=>d.perDay>(u?.perDay??0)?d:u,null),r=c?$===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][v.i]} night. ${v.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!l.length&&!c?null:t`
    ${a.length>=3&&t`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${os.map(u=>t`<span class="heat-h" key=${u}>${u}</span>`)}
          ${o.map((u,d)=>t`<span class="heat-w" key=${"w"+d}>${is[d]}</span>${u.map((C,k)=>t`<i key=${d+"-"+k} title=${`${is[d]} ${os[k]}: ${C}`}
            style=${`--a:${C?.18+C/s*.82:0}`} class=${C?"on":""}>${C||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${is[n.w]} ${os[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${l.length>0&&t`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${l.map(([u,d])=>t`<div class="bar-row" key=${u}>
          <span class="bar-l">${u}</span>
          <span class="bar-t"><i style="width:${d/l[0][1]*100}%"></i></span>
          <b>${d}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${c&&t`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${m.map(u=>t`<div class="sl-row" key=${u.l} style=${`--c:${da[u.i]}`}>
          <span class="sl-ic">${De({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${u.l} night</span><span class="sl-v"><b>${+u.perDay.toFixed(1)}</b> craving${u.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${$?Math.max(3,u.perDay/$*100):3}%`}></i></span>
            <small>${u.days} day${u.days===1?"":"s"} logged${u.score!=null?` · check-in craving ${+u.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${r}</p>
      </div>
    </section>`}`}var ds=()=>{let e=J()?.user?.id;return e?`novum.activity.${e}`:""};function Sn(){try{let e=JSON.parse(localStorage.getItem(ds())||"null");return e&&Array.isArray(e.items)?e:null}catch{return null}}function Qa(e){try{ds()&&localStorage.setItem(ds(),JSON.stringify({items:e.items,unread:e.unread,at:Date.now()}))}catch{}}var Ua=()=>{let e=Sn();return e?{items:e.items,unread:e.unread,loaded:!0,cachedAt:e.at}:{items:[],unread:0,loaded:!1}},O=Ua(),Ye=new Set,He=0,je=null,vt=new Set,Te=()=>vt.forEach(e=>e(O));function ae(){return je||(O={...O,refreshing:!0},Te(),je=(async()=>{try{let e=await ta(),a=e.items.filter(o=>!Ye.has(o.id));O={...e,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},He=Date.now(),Qa(O)}catch(e){O={...O,loaded:!0,error:e.offline?"You’re offline.":"Couldn’t load your activity right now."}}return O={...O,refreshing:!1},je=null,Te(),O})(),je)}function ei(){O={items:[],unread:0,loaded:!1},He=0,Me=null,Te()}function ti(){O=Ua(),He=0,Me=null,Te()}var Va=45e3,gt=null,Ja=()=>{document.visibilityState==="visible"&&Date.now()-He>5e3&&ae()};function Cn(){gt||(gt=setInterval(()=>{document.visibilityState==="visible"&&ae()},Va),document.addEventListener("visibilitychange",Ja))}function An(){clearInterval(gt),gt=null,document.removeEventListener("visibilitychange",Ja)}function Ke(){let[e,a]=w(O);return G(()=>(vt.add(a),Cn(),Date.now()-He>Va&&ae(),()=>{vt.delete(a),vt.size||An()}),[]),e}var Me=null,us=!1;function si(){let e=Ke(),[a,o]=w(null);if(G(()=>{if(!e.loaded||e.error)return;if(Me===null){Me=new Set(e.items.map(l=>l.id));return}let i=e.items.filter(l=>!Me.has(l.id)&&!l.read);e.items.forEach(l=>Me.add(l.id)),i.length&&!us&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[e.items]),G(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return t`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),nn()}}>
    <${he} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${an(s)}${n>0&&t` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${b.plus()}</span>
  </button>`}function Xa(){let e=Ke();return t`<button class="icon-btn bell" aria-label=${`Activity${e.unread?`, ${e.unread} new`:""}`} onClick=${nn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${e.unread>0&&t`<i class="bell-dot">${e.unread>9?"9+":e.unread}</i>`}
  </button>`}var ls=(e,a)=>{let o=Math.floor((a-e)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Dn={kind:"water",e:"💧",l:"Watered your garden"},Za=e=>e.data?.kind==="water"?Dn:Et.find(a=>a.kind===e.data?.kind)||Et[0],en={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},tn=e=>e.kind==="milestone"&&e.data?.emoji==="💷";function sn(e){return e.kind==="cheer"&&e.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:tn(e)?{ic:"pound",c:"#30D158"}:en[e.kind]||{ic:"bell",c:"#3B9BFF"}}var En=({x:e})=>{let a=sn(e);return t`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${b[a.ic]()}</i>`};function an(e){let a=t`<b>${e.who.firstName}</b>`;switch(e.kind){case"cheer":{if(e.data?.kind==="water")return t`${a} watered your garden 💧`;let o=Za(e);return t`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return t`${a} wants to be buddies`;case"buddy_accepted":return t`You and ${a} are now buddies`;case"follow":return t`${a} started following you`;case"follow_request":return t`${a} wants to follow you`;case"follow_accepted":return t`${a} accepted your follow request`;case"sos":return t`${a} was having a craving and asked for support`;case"milestone":return t`${a} hit <b class="act-hl">${e.data.label}</b> ${e.data.quit}`;default:return t`${a}`}}function Mn(e){let a=[...new Map(e.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?t`<b>${a[0]}</b>`:a.length===2?t`<b>${a[0]}</b> and <b>${a[1]}</b>`:t`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Tn(e,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return e>=s?"Today":e>=s-864e5?"Yesterday":e>=s-6*864e5?"This week":"Earlier"}var Nn={cheer:1,follow:1};function Fn(e,a){let o=[];for(let s of e){let n=Tn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let l of s.rows)Nn[l.kind]&&s.rows.filter(p=>p.kind===l.kind).length>=2?(i[l.kind]||(i[l.kind]={group:!0,kind:l.kind,id:`g:${s.b}:${l.kind}`,items:[],at:l.at},n.push(i[l.kind])),i[l.kind].items.push(l)):n.push(l);s.rows=n}return o}var qn=e=>e.filter(a=>!a.read).length;function Ge(e){O={...O,items:e,unread:qn(e)},Qa(O),Te()}var Ka=4500;function ft(e,a){let o=O.items.filter(l=>e.includes(l.id));if(!o.length)return;e.forEach(l=>Ye.add(l)),Ge(O.items.filter(l=>!e.includes(l.id)));let s=!1,n=!O.items.length&&e.length>1,i=Math.max(...o.map(l=>l.at));F(a,{ms:Ka,action:{label:"Undo",onClick:()=>{s=!0,e.forEach(l=>Ye.delete(l)),Ge([...O.items,...o].sort((l,p)=>p.at-l.at))}}}),setTimeout(async()=>{if(!s){try{await(n?Rt(null,i):Promise.all(e.map(l=>Rt(l))))}catch(l){e.forEach(p=>Ye.delete(p)),Ge([...O.items,...o].sort((p,m)=>m.at-p.at)),F(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}e.forEach(l=>Ye.delete(l))}},Ka+200)}function xn(){X({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),ft(O.items.map(e=>e.id),"All cleared")}})}async function rs(e){let a=O.items.filter(s=>e.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),Ge(O.items.map(s=>e.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(e.map(s=>aa(s,o)))}catch(s){Ge(O.items.map(n=>e.includes(n.id)?{...n,read:o}:n)),F(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var za=88;function cs({onClear:e,onToggle:a,unread:o,children:s}){let[n,i]=w(0),[l,p]=w(!1),[m,c]=w(!1),$=fe(null),v=fe(0),r=y=>{v.current=y,i(y)},u=()=>{D(12),c(!0),setTimeout(e,260)},d=()=>{r(0),a()},C=y=>{let g=y.touches[0];$.current={x:g.clientX,y:g.clientY,base:v.current,dir:null}},k=y=>{let g=$.current;if(!g)return;let S=y.touches[0],A=S.clientX-g.x,P=S.clientY-g.y;g.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(P)?(g.dir="h",p(!0)):Math.abs(P)>8&&(g.dir="v")),g.dir==="h"&&r(Math.max(-220,Math.min(140,g.base+A)))},h=()=>{let y=$.current;$.current=null,p(!1),!(!y||y.dir!=="h")&&(v.current>70?d():v.current<-160?u():r(v.current<-za/2?-za:0))};return t`<div class="act-swipe ${m?"gone":""} ${n<0||l?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${u}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${m?-420:n}px)`}
      onTouchStart=${C} onTouchMove=${k} onTouchEnd=${h} onTouchCancel=${h}
      onClickCapture=${y=>{v.current&&(y.stopPropagation(),y.preventDefault(),r(0))}}>
      ${s}
    </div>
  </div>`}var _a=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function nn(){q(e=>t`<${In} close=${e} />`,{tall:!0})}function In({close:e}){let a=Ke(),o=z(6e4),[s,n]=w({}),[i,l]=w("all"),[p,m]=w({});G(()=>(us=!0,()=>{us=!1}),[]),G(()=>{ae().then(h=>{h.unread&&sa().then(()=>{O={...O,unread:0},Te()}).catch(()=>{})})},[]);let c=async(h,y,g)=>{D(10);try{await y(),n(S=>({...S,[h.id]:g})),F(g),Ae()}catch(S){F(S.message),S.queued&&n(A=>({...A,[h.id]:"Will send when you’re back online"}))}},$=a.items.filter(h=>i==="all"||en[h.kind]?.f===i),v=Fn($,o),r=h=>s[h.id]?t`<div class="act-done">✓ ${s[h.id]}</div>`:h.kind==="sos"&&h.who.buddy?t`<${Vt} who=${h.who} small class="act-cheers"
        onSent=${(y,g)=>n(S=>({...S,[h.id]:g?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`:h.kind==="cheer"&&h.who.buddy?t`<button class="act-chip" onClick=${()=>c(h,()=>ea(h.who.username,"heart"),`Sent 💙 back to ${h.who.firstName}`)}>💙 Send one back</button>`:(h.kind==="buddy_request"||h.kind==="follow_request")&&h.state&&h.state!=="pending"?h.state==="accepted"?t`<div class="act-done">✓ Accepted</div>`:null:h.kind==="buddy_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>c(h,()=>Pt(h.who.username,!0),`You and ${h.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>c(h,()=>Pt(h.who.username,!1),"Declined")}>Decline</button></div>`:h.kind==="follow_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>c(h,()=>Bt(h.who.username,!0),`${h.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>c(h,()=>Bt(h.who.username,!1),"Declined")}>Decline</button></div>`:null,u=h=>t`<div class="act-item ${h.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${h.who.firstName}’s profile`} onClick=${()=>Jt(h.who.username)}>
      <${he} a=${h.who.avatar} name=${h.who.firstName} size=${44} />
      <${En} x=${h} />
    </button>
    <div class="act-main">
      <div class="act-t">${an(h)}</div>
      ${r(h)}
    </div>
    <span class="act-side"><span class="act-when">${ls(h.at,o)}</span>${!h.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,d=h=>{let y=tn(h);return t`<div class="act-ms-card ${y?"money":""} ${h.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${h.who.firstName}’s profile`} onClick=${()=>Jt(h.who.username)}><${he} a=${h.who.avatar} name=${h.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${h.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ls(h.at,o)}</span>${!h.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${sn(h).c}`} aria-hidden="true">${y?b.pound():b.medal()}</div>
      <div class="ms-big">${h.data.label}</div>
      <div class="ms-sub">${h.data.quit}</div>
      ${s[h.id]?t`<div class="act-done">✓ ${s[h.id]}</div>`:h.who.buddy&&t`<${Vt} who=${h.who} small class="ms-cheers"
          onSent=${(g,S)=>n(A=>({...A,[h.id]:S?"Will send when you’re back online":`Sent ${g.e} ${g.l.toLowerCase()}`}))} />`}
    </div>`},C=h=>{let y=p[h.id],g=h.items.some(A=>!A.read),S=[...new Set(h.items.map(A=>h.kind==="cheer"?Za(A).e:"👤"))].slice(0,3).join("");return t`<div class="act-group-row">
      <button class="act-item act-stack ${g?"new":""} ${y?"open":""}" aria-expanded=${!!y} onClick=${()=>{D(),m(A=>({...A,[h.id]:!A[h.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(h.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,P)=>t`<span class="stack-av" key=${A.id} style=${`z-index:${3-P}`}><${he} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Mn(h.items)} ${h.kind==="cheer"?t`sent you ${h.items.length} cheers ${S}`:t`started following you`}</span>
          <span class="act-more">${y?"Hide":`Show all ${h.items.length}`}${b.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ls(h.items[0].at,o)}</span>${g&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${y&&t`<div class="stack-list">${h.items.map(A=>t`<${cs} key=${A.id} unread=${!A.read} onClear=${()=>ft([A.id],"Cleared")} onToggle=${()=>rs([A.id])}>${u(A)}<//>`)}</div>`}
    </div>`},k=h=>h.rows.reduce((y,g)=>y+(g.group?g.items.filter(S=>!S.read).length:g.read?0:1),0);return t`
    <${T} title="Activity"
      left=${a.items.length>0?t`<button class="link act-clear-all" onClick=${xn}>Clear all</button>`:null}
      right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&t`<div class="act-filter"><${H} small options=${_a} value=${i} onChange=${l} /></div>`}
      ${a.error&&a.items.length>0&&t`<div class="act-stale" role="status">
        <span class="act-stale-t">${b.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${b.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${b.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:$.length===0?t`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${_a.find(h=>h.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:v.map(h=>t`<section class="act-group" key=${h.b}>
          <h3 class="act-gh"><span>${h.b}</span>${k(h)>0&&t`<small>${k(h)} new</small>`}</h3>
          <div class="act-card">
            ${h.rows.map(y=>y.group?t`<${cs} key=${y.id} unread=${y.items.some(g=>!g.read)} onClear=${()=>ft(y.items.map(g=>g.id),`Cleared ${y.items.length}`)} onToggle=${()=>rs(y.items.map(g=>g.id))}>${C(y)}<//>`:t`<${cs} key=${y.id} unread=${!y.read} onClear=${()=>ft([y.id],"Cleared")} onToggle=${()=>rs([y.id])}>${y.kind==="milestone"?d(y):u(y)}<//>`)}
          </div>
        </section>`):t`<${at} rows=${5} avatar />`}
      ${a.items.length>0&&t`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Ne=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"bot",e:"💬",t:"Nova",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. You can change its look and name."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ps=new Set,$s=!1;function on(){$s=!0,ps.forEach(e=>e(!0))}function ii({s:e,go:a}){let[o,s]=w(!e.tourDone||$s),[n,i]=w(0),[l,p]=w(null);if(G(()=>{let r=u=>{i(0),s(u)};return ps.add(r),()=>ps.delete(r)},[]),G(()=>{o&&a(Ne[n].tab,{quiet:!0})},[o,n]),gs(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let r=()=>{let u=document.querySelector(`.tabbar .tab[data-tab="${Ne[n].tab}"]`);if(u){let d=u.getBoundingClientRect();p(d.left+d.width/2)}};return r(),window.addEventListener("resize",r),()=>{window.removeEventListener("resize",r),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let m=Ne[n],c=n===Ne.length-1,$=()=>{D(15),$s=!1,s(!1),a("home",{quiet:!0}),x().tourDone||B(r=>{r.tourDone=!0})},v=()=>{D(),c?$():i(n+1)};return t`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${v}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${m.e}</span><span class="tour-step">${n+1} of ${Ne.length}</span>
        ${!c&&t`<button class="link sm tour-skip" onClick=${$}>Skip</button>`}</div>
      <h3 class="tour-t">${m.t}</h3>
      <p class="tour-d">${m.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Ne.map((r,u)=>t`<i class=${u===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&t`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${v}>${c?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&t`<i class="tour-arrow" key=${"a"+n} style=${`left:${l}px`}></i>`}
  </div>`}function mi({s:e}){let[a,o]=w("active"),n=e.goals.map(i=>({g:i,p:pe(i,e)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return t`
    <button class="card ny-mini tap" onClick=${yt}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${b.chevron()}</span>
    </button>

    ${e.goals.length===0?t`<${ia} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${t`<div class="empty-actions"><button class="btn btn-primary" onClick=${yt}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>ms()}>Create your own</button></div>`} />`:t`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&t`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${ye.map(i=>{let l=n.filter(({g:p})=>p.category===i.id);return l.length?t`<${E} key=${i.id} header=${i.label}>
          ${l.map(({g:p,p:m})=>t`<${Ln} key=${p.id} g=${p} p=${m} />`)}
        <//>`:null})}`}`}function Ln({g:e,p:a}){let o=(e.ticks||[]).includes(W());return t`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>ln(e.id)}>
    <${$e} pct=${a.pct} size=${46} stroke=${5} color=${e.color}><span class="ring-emoji ring-gi" style=${`color:${e.color}`}><${me} g=${e} /></span><//>
    <span class="row-main">
      <span class="row-title">${e.name}</span>
      <span class="row-sub">${It(e)?`Counts from ${_(tt(e).start,{day:"numeric",month:"short"})}`:a.label} · ${Ht(e)}</span>
    </span>
    ${e.type==="habit"?t`<button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Ce(e.id)}}>${b.check()}</button>`:t`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${b.chevron()}</span>`}
  </div>`}function ln(e){q(a=>t`<${On} id=${e} close=${a} />`,{tall:!0})}function On({id:e,close:a}){let o=x(),s=o.goals.find(r=>r.id===e),[n,i]=w("");if(!s)return t`<${T} title="Goal" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let l=pe(s,o),p=ks(s.category),m=W(),c=()=>X({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),B(r=>{r.goals=r.goals.filter(u=>u.id!==e)}),F("Goal deleted")}}),$=()=>{let r=parseFloat(n);Number.isNaN(r)||(D(12),B(u=>{let d=u.goals.find(C=>C.id===e);d.entries=[...d.entries||[],{id:re(),date:m,value:r}]}),i(""))},v=null;if(s.type==="habit"){let r=(s.ticks||[]).includes(m),u=ke(s),d=js(s),C=d.filter(g=>g.done).length,k=Ts(new Date),h=Array.from({length:12},(g,S)=>oe(k,-7*(11-S))),y=new Set(s.ticks||[]);v=t`
      <button class="btn block big ${r?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Ce(e)}>
        ${r?t`${b.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${u.value}</b><span>${u.unit} streak</span></div>
        ${s.perWeek>=7?t`<div><b>${Ws(s)}</b><span>best streak</span></div>`:t`<div><b>${C}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${d.map((g,S)=>t`<button class="wd ${g.done?"on":""} ${g.key===m?"today":""}" style="--c:${s.color}"
          disabled=${g.key>m} onClick=${()=>Ce(e,g.key)}><span>${"MTWTFSS"[S]}</span><i>${g.done?b.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${h.map(g=>t`<div class="heat-col">${Array.from({length:7},(S,A)=>{let P=W(oe(g,A));return t`<i class="${y.has(P)?"on":""} ${P>m?"future":""}" title=${_(P)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")v=t`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${_(tt(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")v=t`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${hs}>Log weight</button>`;else if(s.type==="numeric"){let r=[...s.entries||[]].reverse();v=t`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${u=>i(u.target.value)} onKeyDown=${u=>u.key==="Enter"&&$()} />
        <button class="btn btn-primary sm" disabled=${n===""} onClick=${$}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${r.length>0&&t`<${E} header="History">
        ${r.slice(0,30).map(u=>t`<div class="row" key=${u.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${u.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${_(u.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>B(d=>{let C=d.goals.find(k=>k.id===e);C.entries=C.entries.filter(k=>k.id!==u.id)})}>${b.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let r=o.quits.find(u=>u.id===s.quitId)||o.quits[0];v=t`<div class="card pad info">${r.emoji} Linked to your ${r.label.toLowerCase()} counter. Every day you stay ${r.label} free ${s.period==="2027"?`from ${_(Ys(s,r))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else v=t`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),B(r=>{let u=r.goals.find(d=>d.id===e);u.done=!u.done,u.doneDate=u.done?m:null}),s.done||F("Milestone complete 🎉")}}>
      ${s.done?t`${b.check()} Completed`:"Mark as complete"}</button>`;return t`
    <${T} left=${t`<button class="link" onClick=${()=>ms(s)}>Edit</button>`}
      right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${$e} pct=${l.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${me} g=${s} /></span><b>${Math.round(l.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${l.label} <span class="muted">${l.sub}</span></div>
        ${It(s)&&t`<div class="dh-note">Counts from ${_(tt(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${p.color}">${p.label}</span><span class="chip">${it(s)}</span><span class="chip">${Ht(s)}</span></div>
      </div>
      ${v}
      <button class="btn btn-plain danger block mt16" onClick=${c}>Delete goal</button>
    </div>`}function ms(e){q(a=>t`<${Pn} goal=${e} close=${a} />`,{tall:!0})}function Pn({goal:e={},close:a}){let o=!!e.id,[s,n]=w(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:x().quits[0]?.id||"",...e})),i=r=>n(u=>({...u,...r})),l=x(),p=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",m=r=>i(r==="money"?{auto:"",unit:"£",mode:"sum"}:r==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(we(l.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:r,unit:s.auto||s.unit==="£"?"":s.unit}),c=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),$=s.name.trim()&&c&&(s.period==="2027"||s.end),v=()=>{if(!$)return;D(15);let r={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};B(u=>{if(o){let d=u.goals.findIndex(C=>C.id===e.id);d>=0&&(u.goals[d]={...u.goals[d],...r})}else u.goals.push({ticks:[],entries:[],...r,id:re(),start:W(),createdAt:new Date().toISOString()})}),a(),F(o?"Goal updated":"Goal added")};return t`
    <${T} title=${o?"Edit goal":"New goal"}
      left=${t`<button class="link" onClick=${a}>Cancel</button>`}
      right=${t`<button class="link b" disabled=${!$} onClick=${v}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${me} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${r=>i({name:r.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${xa.map(r=>t`<button key=${r.k} class="gi-btn ${De(s)?.k===r.k?"on":""}" aria-label=${r.l} aria-pressed=${De(s)?.k===r.k} onClick=${()=>{D(),i({icon:r.k,emoji:r.e})}}>${r.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Ss.map(r=>t`<button class="sw ${s.color===r?"on":""}" style="--c:${r}" aria-label=${r} onClick=${()=>{D(),i({color:r})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${ye.map(r=>t`<button class="chip big ${s.category===r.id?"on":""}" style="--c:${r.color}" onClick=${()=>{D(),i({category:r.id})}}>${r.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...x().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${r=>i({type:r})} /></div>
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
          ${s.remindAt&&t`<input type="time" class="time-in" value=${s.remindAt} onChange=${r=>r.target.value&&i({remindAt:r.target.value})} />`}
          <${se} on=${!!s.remindAt} label="Reminder" onChange=${r=>i({remindAt:r?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&t`
          <div class="pad"><${H} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${p} onChange=${m} /></div>
          ${!s.auto&&p!=="money"&&t`<${R} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${r=>i({unit:r.target.value})} /><//>`}
          ${(p==="level"||p==="weight")&&t`<${R} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${r=>i({startValue:r.target.value})} /><//>`}
          <${R} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${p==="money"?"1000":"100"} value=${s.target} onInput=${r=>i({target:r.target.value})} /><//>
`}
        ${s.type==="quit"&&t`<div class="pad"><${H} options=${l.quits.map(r=>({value:r.id,label:`${r.emoji} ${r.label}`}))} value=${s.quitId} onChange=${r=>i({quitId:r})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${r=>i({period:r})} /></div>
        ${s.period==="date"&&t`<${R} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${r=>i({end:r.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!$} onClick=${v}>${o?b.check():b.plus()} ${o?"Save changes":"Add goal"}</button>
    </div>`}function yt(){q(e=>t`<${Bn} close=${e} />`,{tall:!0})}function Bn({close:e}){let a=x(),o=Math.ceil((Se-Date.now())/Y),s=new Set(a.goals.map(p=>p.preset).filter(Boolean)),n=p=>{D(15),B(m=>m.goals.push({ticks:[],entries:[],...p.make(m),preset:p.key,id:re(),start:W(),createdAt:new Date().toISOString()})),F("Added to your goals")},i=p=>{let m=x().goals.find($=>$.preset===p.key);if(!m)return;let c=()=>{D(10),B($=>{$.goals=$.goals.filter(v=>v.preset!==p.key)}),F("Removed from your goals")};(m.ticks||[]).length||(m.entries||[]).length||m.done?X({title:"Remove goal",text:`Remove “${m.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:c}):c()},l=p=>p.type==="habit"?`${p.perWeek>=7?"Daily":p.perWeek+"× a week"} habit`:p.type==="numeric"?p.unit==="£"?`Log what you save · target £${Number(p.target).toLocaleString("en-GB")}`:p.auto==="weight"?`Target ${p.target} kg · edit to suit you`:`Target · ${p.target} ${p.unit}`:p.type==="quit"?"Linked to your quit counter":"One-off milestone";return t`
    <${T} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${ye.map(p=>{let m=[...Cs(a),...As].filter(c=>c.make(a).category===p.id);return m.length?t`<${E} key=${p.id} header=${p.label}>
          ${m.map(c=>{let $=c.make(a),v=s.has(c.key),r=a.goals.find(u=>u.preset===c.key);return t`<div class="row tap" key=${c.key} role="button" onClick=${()=>r?ln(r.id):ms({...$,preset:c.key})}>
              <span class="row-ic tinted" style=${`--c:${$.color}`}><${me} g=${$} /></span>
              <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${l($)}</span></span>
              <button class="add-pill ${v?"on":""}" aria-pressed=${v} aria-label=${v?`Remove ${$.name}`:`Add ${$.name}`}
                onClick=${u=>{u.stopPropagation(),v?i(c):n(c)}}>${v?b.check():b.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var wt=e=>{let a=e.trim();return a&&a[0].toUpperCase()+a.slice(1)},bs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],Rn=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function rn({emoji:e,color:a,onEmoji:o,onColor:s}){let n=bs.includes(e)?bs:[e,...bs];return t`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>t`<button key=${i} role="radio" aria-checked=${i===e} class="ql-e ${i===e?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${Rn.map(i=>t`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function ze(){q(e=>t`<${Wn} close=${e} />`,{tall:!0})}function Wn({close:e}){let a=x(),o=new Set(a.quits.map(A=>A.kind)),s=ge.filter(A=>A.custom||!o.has(A.kind)),[n,i]=w(null),[l,p]=w(""),[m,c]=w(Le(new Date)),[$,v]=w(""),[r,u]=w("month"),[d,C]=w("✨"),[k,h]=w("#5AC8FA"),y=n?ys(n):null,g=n&&m&&(n!=="other"||l.trim()),S=()=>{D(15),B(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${re()}`:n,kind:n,label:n==="other"?wt(l).slice(0,24):y.label,emoji:n==="other"?d:y.emoji,color:n==="other"?k:y.color,start:m,monthly:Nt(parseFloat($)||0,r),costPer:r,best:0,resets:[]})),e(),F(`${n==="other"?wt(l):y.label} added`)};return t`
    <${T} title="Add something to quit" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!g} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>t`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${b.check()}</span></button>`)}
      </div>
      ${n&&t`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${n==="other"&&t`<${R} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${A=>p(A.target.value)} /><//>`}
          <${R} label="Quit at"><input type="datetime-local" value=${m} onInput=${A=>c(A.target.value)} /><//>
          <${Kt} value=${$} per=${r} onValue=${v} onPer=${u} />
        <//>
        ${n==="other"&&t`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${rn} emoji=${d} color=${k} onEmoji=${C} onColor=${h} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!g} onClick=${S}>Add</button>`}
    </div>`}function _e(e){q(a=>t`<${Yn} id=${e} close=${a} />`,{tall:!0})}function jn(e){q(a=>t`<${Gn} id=${e} close=${a} />`,{tall:!0})}function Yn({id:e,close:a}){let[o,s]=w(x());G(()=>ce(s),[]);let n=z(3e4),i=o.quits.find(d=>d.id===e);if(!i)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let l=L(i,n),p=l/Y,m=Q(i).getTime()>n,c=nt(p),$=Math.max(i.best||0,l),v=V(i,l),r=Math.floor(l%Y/36e5),u=(d,C,k)=>t`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${d}</span><small>${C}</small></button>`;return t`
    <${T} title=${`${i.emoji} ${i.label}`} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${$e} pct=${m?0:c.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${m?t`<b>${de(-p)}</b><span>until you start</span>`:t`<b>${Math.floor(p)}</b><span>${Math.floor(p)===1?"day":"days"} free</span><small>+ ${r} hr${r===1?"":"s"}</small>`}
          </div>
        <//>
        ${!m&&c.next&&t`<p class="qv-next">${de(c.next.days-p)} to <b>${c.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor($/Y)}</b><span>best run</span></div>
        <div><b>${j(v,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&t`<p class="muted center tiny">Saved overall, slips included: <b>${j(Bs(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!m&&u(b.share(),"Share",()=>ct(rt([i],p,v)))}
        ${te(i)&&u(b.pulse(),"Timeline",()=>Qe(e))}
        ${!m&&u(b.undo(),"I slipped",()=>{a(),setTimeout(()=>vs(e),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>jn(e)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${_(Q(i),{day:"numeric",month:"short"})} · ${Ls(i)} · ${ue(i)} min a day</span></span>
        <span class="row-chev">${b.chevron()}</span>
      </button>
    </div>`}function Gn({id:e,close:a}){let s=x().quits.find(K=>K.id===e),[n,i]=w(s?.start||""),[l,p]=w(Is(s)),[m,c]=w(s?.costPer||"month"),[$,v]=w(String(s?ue(s):20)),[r,u]=w(s?.emoji||"✨"),[d,C]=w(s?.color||"#5AC8FA"),[k,h]=w(s?.label||"");if(!s)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let y=Le(oe(new Date,60)),g=s.kind==="other",S=n&&!Number.isNaN(Ie(n).getTime())&&n<=y&&!(parseFloat(l)<0)&&(!g||k.trim()),A=()=>{S&&(D(12),B(K=>{let U=K.quits.find(N=>N.id===e);U.start=n,U.emoji=r,U.color=d,g&&(U.label=wt(k).slice(0,24)),U.monthly=Nt(parseFloat(l)||0,m),U.costPer=m;let f=parseFloat($);Number.isFinite(f)&&f>=0&&(U.minutes=Math.min(1440,f))}),a())},P=()=>X({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Oe(),B(K=>{K.quits=K.quits.filter(U=>U.id!==e)}),F(`${s.label} removed`)}});return t`
    <${T} title="Edit details" left=${t`<button class="link" onClick=${a}>Cancel</button>`} right=${t`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${d}">${r}</span><b>${g&&wt(k)||s.label}</b></div>
      ${g&&t`<${E} header="Name"><${R} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${K=>h(K.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${rn} emoji=${r} color=${d} onEmoji=${u} onColor=${C} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${R} label="Quit at"><input type="datetime-local" value=${n} max=${y} onInput=${K=>i(K.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Kt} value=${l} per=${m} onValue=${p} onPer=${c} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Mt[s.kind]?` Usually ${Mt[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${R} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${$} onInput=${K=>v(K.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${P}>Remove ${s.label} from Novum</button>
    </div>`}function Qe(e){q(a=>t`<${Hn} initial=${e} close=${a} />`,{tall:!0})}function Hn({initial:e,close:a}){let s=x().quits.filter($=>te($)),[n,i]=w(e),l=s.find($=>$.id===n)||s[0];if(!l)return t`<${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let p=L(l)/36e5,m=te(l)||[],c=$=>$===0?"Before you start":$<1?`${Math.round($*60)} minutes`:$<48?`${$} hours`:$<336?`${Math.round($/24)} days`:$<1440?`${Math.round($/168)} weeks`:$<8760?`${Math.round($/730)} months`:"1 year";return t`
    <${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&t`<div class="pad-b"><${H} small=${s.length>3} options=${s.map($=>({value:$.id,label:`${$.emoji} ${$.label}`}))} value=${l.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${m.map($=>{let v=p>=$.h;return t`<li class=${v?"done":""}>
            <span class="tl-dot">${v?b.check():""}</span>
            <div class="tl-when">${c($.h)} · ${$.area}${v?"":t` <em>in ${de(($.h-p)/24)}</em>`}</div>
            <div class="tl-title">${$.title}</div>
            <div class="tl-text">${$.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${ws}</p>
    </div>`}function vs(e){q(a=>t`<${Kn} id=${e} close=${a} />`,{tall:!0})}function Kn({id:e,close:a}){let o=x(),s=o.quits.filter(f=>Q(f)<=new Date),[n,i]=w(e&&s.some(f=>f.id===e)?e:s[0]?.id),[l,p]=w("now"),[m,c]=w(Le(new Date)),[$,v]=w([]),[r,u]=w(""),[d,C]=w(null),k=o.quits.find(f=>f.id===n);if(!k)return t`<${T} title="Slipped up" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(d)return t`
    <${T} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(d.best/Y)}</b><span>best run (days)</span></div>
        <div><b>${j(d.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(ut,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let h=l==="now"?new Date:Ie(m),y=l==="now"||!Number.isNaN(h.getTime())&&h<=new Date&&h>=Q(k),g=Math.max(0,(y?h:new Date)-Q(k)),S=Math.max(k.best||0,g),A=Ps(k)-L(k),P=V(k,A+g),K=f=>{D(6),v($.includes(f)?$.filter(N=>N!==f):[...$,f])},U=()=>{y&&(Os(k.id,{at:h,triggers:$,note:r.trim()}),D(15),C({best:S,life:P}))};return t`
    <${T} title="Slipped up" left=${t`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&t`<${E} header="Which one">
        <div class="pad"><${H} options=${s.map(f=>({value:f.id,label:`${f.emoji} ${f.label}`}))} value=${n} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${y?"":t`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${p} /></div>
        ${l==="earlier"&&t`<${R} label="At"><input type="datetime-local" value=${m} max=${Le(new Date)} onInput=${f=>c(f.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Ds.map(f=>t`<button class="chip big ${$.includes(f)?"on":""}" aria-pressed=${$.includes(f)} onClick=${()=>K(f)}>${f}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${r} onInput=${f=>u(f.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/Y)} day${Math.floor(S/Y)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&t`<div><span>💷</span><span>You’ve still saved <b>${j(P,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!y} onClick=${U}>Restart my counter</button>
    </div>`}var ve=864e5;function cn({s:e}){let[a,o]=w(0),s=Es(e.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/ve),l=s[(i*7+a)%s.length];return t`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="tip-e" aria-hidden="true">${l.e}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var zn=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function _n(e,a,o=Date.now()){let s=o+a*ve,n=e.quits.reduce(($,v)=>$+V(v,L(v,o)),0),i=e.quits.reduce(($,v)=>$+V(v,L(v,s)),0),l=[],p=[];for(let $ of e.quits){let v=L($,o),r=L($,s);for(let d of te($)||[])d.h*36e5>v&&d.h*36e5<=r&&l.push({q:$,x:d});let u=Xe.filter(d=>d.days*ve>v&&d.days*ve<=r).pop();u&&p.push({q:$,m:u,days:Math.floor(r/ve)})}let m=[...e.wishlist].sort(($,v)=>$.price-v.price).filter($=>$.price>n&&$.price<=i),c=Math.max(0,...e.quits.map($=>Math.floor(L($,s)/ve)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:l,milestones:p,wishes:m,days:c}}function dn({s:e}){let a=z(6e4),[o,s]=w(182);if(!e.quits.length)return null;let n=_n(e,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=n.unlocks.slice(-4);return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${zn} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&t`<div class="fy-stat fy-saved"><span class="fy-k">💷 Saved</span><b>${j(n.savedThen,0)}</b><small>+${j(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k">🗓️ Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&t`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:p,x:m})=>t`<div class="fy-row" key=${p.id+m.h}>
          <span class="fy-ic tint-ic" style="--c:${p.color}">${p.emoji}</span>
          <span class="fy-main"><b>${m.title}</b><span>${m.text}</span></span>
        </div>`)}
        ${n.unlocks.length>l.length&&t`<div class="fy-more">and ${n.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&t`<div class="fy-wish">🎁 Enough for ${n.wishes[n.wishes.length-1].emoji} <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function un(e,a=Date.now()){let o=e.quits.reduce((n,i)=>n+L(i,a)/ve*ue(i),0),s=e.quits.filter(n=>Q(n).getTime()<=a).reduce((n,i)=>n+ue(i),0);return{hours:o/60,perDay:s}}var pn=e=>e>=60?`${Math.floor(e/60)}h${e%60?` ${Math.round(e%60)}m`:""}`:`${Math.round(e)} min`;function $n(){D(),q(e=>t`<${Qn} close=${e} />`)}function Qn({close:e}){let a=x(),[o,s]=w(Object.fromEntries(a.quits.map(i=>[i.id,String(ue(i))]))),n=()=>{D(12),B(i=>{i.quits.forEach(l=>{let p=parseFloat(o[l.id]);Number.isFinite(p)&&p>=0&&(l.minutes=Math.min(1440,p))})}),e()};return t`
    <${T} title="Time it took" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>t`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${l=>s({...o,[i.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Un=ie(()=>import("./c-C5SY2AT3.js"),"startWorkout"),Vn=ie(()=>import("./c-C5SY2AT3.js"),"openLogger");function fs(e){let a=Date.now(),o=Math.min(...e.map(s=>L(s,a)/Y));ct(rt(e,o,e.reduce((s,n)=>s+V(n,L(n,a)),0)))}function Jn(e){let a=Date.now(),o=n=>Math.floor(L(n,a)/Y),s=Math.floor(Math.min(...e.map(n=>L(n,a)))/Y);q(n=>t`<${T} title="Share a streak" right=${t`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${e.map(i=>t`<button class="row tap" key=${i.id} onClick=${()=>{n(),setTimeout(()=>fs([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}>${i.emoji}</span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${o(i)} day${o(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${b.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>fs(e),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${b.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${b.chevron()}</span></button>
      </div>
    </div>`)}function hn({s:e,go:a}){let o=e.fitness||{},s=o.active,n=v=>Math.max(0,...(o.workouts||[]).filter(r=>r.rid===v.id).map(r=>r.start)),i=[...o.routines||[]].sort((v,r)=>n(v)-n(r))[0],l=(o.workouts||[]).some(v=>W(new Date(v.start))===W()),[p,m,c,$]=s?[s.name,"Workout in progress","Resume",Vn]:l?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>Un(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return t`<button class="card fx-home tap ${s?"live":""}" onClick=${$}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!s?b.check():b.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${p}</span><span class="row-sub">${m}</span></span>
    <span class="btn btn-tinted sm">${c}</span>
  </button>`}function _i({s:e,go:a}){let o=z(6e4),s=W(),n=e.checkins[s],i=e.quits.reduce((S,A)=>S+(A.monthly||0),0),l=new Date(o).getHours(),p=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",m=e.goals.filter(S=>S.type==="habit"),c=e.quits.length>0,$=c&&e.quits.every(S=>S.start===e.quits[0].start),[v,r]=w(null),u=e.quits.find(S=>S.id===v)||e.quits[0],d=u?L(u,o)/Y:0,C=Math.ceil((Se-o)/Y),k=e.quits.filter(S=>te(S)),h=e.quits.filter(S=>L(S,o)>0),y=()=>{D(),h.length===1?fs(h):Jn(h)},g=()=>Promise.all([Promise.resolve(Z()).catch(()=>{}),Ae(),ae()]);return t`<${Pe} title="Novum" eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Je} titleRight=${t`<${Xa} />`} onRefresh=${g}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${he} a=${e.social?.avatar} name=${ot()} size=${36} /></button><span>${p}${ot()?`, ${ot()}`:""}.</span></p>
    <${Ca} />

    ${!c&&t`<section class="group first"><h2 class="group-h">Training</h2><${hn} s=${e} go=${a} /></section>`}

    <section class="group ${c?"first":""}">
      ${h.length?t`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${y}>${b.share()} Share</button></div>`:t`<h2 class="group-h">${c?"Your streaks":"Get started"}</h2>`}
      ${c?t`<div class="stack">
        ${e.quits.map(S=>t`<${to} key=${S.id} q=${S} />`)}
        ${e.quits.length<ge.length&&t`<${eo} />`}
      </div>`:t`<button class="card add-first tap" onClick=${ze}>
        <span class="row-ic" style="background:#3B9BFF">${b.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${b.chevron()}</span>
      </button>`}
    </section>

    ${c&&t`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ut}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${b.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>vs()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${b.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${dt}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${b.chevron()}</span>
        </button>
        ${e.reasons.length>0?t`<button class="sup-why" onClick=${Re}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${e.reasons[Math.floor(o/864e5)%e.reasons.length].text}”</span>
            </button>`:t`<button class="sup-why add" onClick=${Re}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    <${ua} s=${e} />

    ${c&&t`<${Oa} s=${e} />`}

    ${c&&t`<${cn} s=${e} />`}

    <${Fa} />

    ${c&&t`<${Xn} s=${e} monthly=${i} now=${o} />`}

    ${c&&t`<${dn} s=${e} />`}

    ${c&&t`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!$&&t`<${H} small options=${e.quits.map(S=>({value:S.id,label:S.label}))} value=${u.id} onChange=${r} />`}
      </div>
      <div class="badges">
        ${Xe.map(S=>{let A=d>=S.days;return t`<div class="badge ${A?"got":""}">
            <div class="badge-medal">${A?b.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${A?"Earned":`in ${de(S.days-d)}`}</div>
          </div>`})}
      </div>
      ${$&&e.quits.length>1&&t`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${n&&n.mood?t`
          <span class="cc-emoji">${xe[n.mood-1].e}</span>
          <span class="cc-main"><b>Checked in · feeling ${xe[n.mood-1].l.toLowerCase()}</b>
            <span>${e.quits.map(S=>`${S.label} craving ${n[S.id]??"–"}/10`).join(" · ")}</span></span>`:t`
          <span class="cc-emoji pulse">✍️</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${b.chevron()}</span>
      </button>
      ${c&&t`<div class="mt8"><${hn} s=${e} go=${a} /></div>`}
      ${m.length>0&&t`<div class="card list mt8">
        ${m.map(S=>t`<${so} key=${S.id} g=${S} />`)}
      </div>`}
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let A=L(S,o)/36e5,P=ra(S,A);return t`<button class="row tap body-row" onClick=${()=>Qe(S.id)}>
            <span class="row-ic tint-ic" style="--c:${S.color}" title=${P.current?P.current.area:"Getting started"}>${P.current?la(P.current.area):"🌱"}</span>
            <span class="row-main">
              <span class="row-title">${P.current?P.current.title:"Just getting started"}</span>
              <span class="row-sub">${P.current?P.current.text:"Your first changes start within hours."}</span>
              ${P.next&&t`<span class="row-next">Next: ${P.next.title.toLowerCase()} in ${de(P.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${b.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${C>0?t`
      <button class="card ny-card tap" onClick=${yt}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${C} day${C===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:t`<button class="card ny-card tap" onClick=${bt}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function Xn({s:e,monthly:a,now:o}){let s=un(e,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=e.quits.filter(p=>p.monthly>0),l=i.length>0&&i.every(p=>p.costPer==="week");return t`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&t`<button class="wb-col tap" onClick=${kt}>
          <span class="kicker">${b.pound()} Money</span>
          <${Zn} quits=${e.quits} />
          <span class="mc-sub">${l?`${j(a/xs,0)} a week`:`${j(a,0)} a month`} · ${j(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&t`<button class="wb-col tap" onClick=${$n}>
          <span class="kicker">${b.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${pn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&t`<button class="wb-wish tap" onClick=${kt}><${ao} s=${e} /></button>`}
    </div>
  </section>`}function Zn({quits:e}){let a=z(1e3);return t`<div class="mc-big">${j(e.reduce((o,s)=>o+V(s,L(s,a)),0))}</div>`}function eo(){return t`<button class="card quit-card qc-add tap" onClick=${ze} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${b.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${b.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function to({q:e}){let a=z(1e3),o=Q(e).getTime();if(o>a){let{d:$,h:v,m:r}=Ft(o-a);return t`<button class="card quit-card tap" onClick=${()=>_e(e.id)} style="--qc:${e.color}">
      <div class="qc-head"><span class="qc-emoji">${e.emoji}</span><span class="qc-label">${e.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${$}</b><small>${$===1?"day":"days"}</small></span><span><b>${ee(v)}</b><small>hrs</small></span><span><b>${ee(r)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Q(e).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=L(e,a),{d:n,h:i,m:l,s:p}=Ft(s),m=s/Y,c=nt(m);return t`<button class="card quit-card tap" onClick=${()=>_e(e.id)} style="--qc:${e.color}">
    <div class="qc-head"><span class="qc-emoji">${e.emoji}</span><span class="qc-label">${e.label} free</span>
      ${e.monthly>0&&t`<span class="qc-saved">${j(V(e,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ee(i)}</b><small>hrs</small></span>
        <span><b>${ee(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ee(p)}</b><small>sec</small></span>
      </div>
      <${$e} pct=${c.pct} size=${70} stroke=${8} color=${e.color}>
        ${c.next?t`<span class="ring-txt" aria-label=${`Next milestone ${Yt[c.next.days]}, ${Gt(c.next.days-m)} to go`}><small>next</small><b>${Yt[c.next.days]}</b><small>in ${Gt(c.next.days-m)}</small></span>`:t`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${c.next?`Next milestone: ${c.next.label}, in ${de(c.next.days-m)}`:"Every milestone earned. Legend."}</div>
  </button>`}function so({g:e}){let a=(e.ticks||[]).includes(W()),o=ke(e);return t`<div class="row">
    <span class="row-ic tinted" style=${`--c:${e.color}`}><${me} g=${e} /></span>
    <span class="row-main"><span class="row-title">${e.name}</span>
      <span class="row-sub">${o.value>0?`🔥 ${o.value} ${o.unit} streak`:it(e)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${e.color}" aria-pressed=${a} aria-label=${`Mark ${e.name} done today`}
      onClick=${s=>{s.stopPropagation(),Ce(e.id)}}>${b.check()}</button>
  </div>`}var St=(e,a=Date.now())=>e.quits.reduce((o,s)=>o+V(s,L(s,a)),0);function ao({s:e}){let a=z(6e4),o=St(e,a),s=[...e.wishlist].sort((l,p)=>l.price-p.price);if(!s.length)return t`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(l=>l.price<=o),i=s.find(l=>l.price>o);return t`<div class="wish-line">
    ${n.length>0&&t`<div class="wl-got">✓ That’s ${n[n.length-1].emoji} ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&t`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function kt(){q(e=>t`<${no} close=${e} />`,{tall:!0})}function no({close:e}){let a=x(),o=z(1e3),s=St(a,o),[n,i]=w("🎁"),[l,p]=w(""),[m,c]=w(""),$=[...a.wishlist].sort((d,C)=>d.price-C.price),v=new Set(a.wishlist.map(d=>d.name.toLowerCase())),r=d=>{D(10),B(C=>{C.wishlist.push({id:re(),emoji:d.emoji||"🎁",name:d.name.trim().slice(0,40),price:+d.price})})},u=l.trim()&&parseFloat(m)>0;return t`
    <${T} title="What it could buy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${j(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${$.length>0&&t`<${E} header="Saving for">
        ${$.map(d=>{let C=Math.min(1,s/d.price);return t`<div class="row wish-row" key=${d.id}>
            <span class="row-ic" style="background:var(--fill-2)">${d.emoji}</span>
            <span class="row-main"><span class="row-title">${d.name}</span>
              <span class="row-sub">${C>=1?"✓ You could buy this now":`${j(d.price-s,0)} to go · ${Math.floor(C*100)}%`}</span>
              <span class="wl-bar"><i style="width:${C*100}%;${C>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${j(d.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${d.name}`} onClick=${()=>B(k=>{k.wishlist=k.wishlist.filter(h=>h.id!==d.id)})}>${b.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${n} onInput=${d=>i(d.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${d=>p(d.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${m} onInput=${d=>c(d.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!u} onClick=${()=>{r({emoji:n,name:l,price:parseFloat(m)}),p(""),c(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Dt.some(d=>!v.has(d.name.toLowerCase()))&&t`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Dt.filter(d=>!v.has(d.name.toLowerCase())).map(d=>t`<button class="row tap" key=${d.name} onClick=${()=>r(d)}>
          <span class="row-ic" style="background:var(--fill-2)">${d.emoji}</span>
          <span class="row-main"><span class="row-title">${d.name}</span></span>
          <span class="row-detail">${j(d.price,0)}</span>
          <span class="add-pill">${b.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var oo=ie(()=>import("./c-IKQMCFCX.js"),"openAdmin"),io=ie(()=>import("./c-3J4AWZVI.js"),"openPrivacy"),lo=ie(()=>import("./c-L7ZVGJDC.js"),"openCredits"),M={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function ro(){let[e,a]=w(Ba());G(()=>Ra(a),[]),z(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let l=Math.round((Date.now()-i)/6e4);return l<1?"just now":l<60?`${l} min ago`:`${Math.round(l/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],n={syncing:b.refresh,synced:b.cloud,offline:b.wifiOff,error:b.alert,idle:b.cloud}[e.state]();return t`<${I} icon=${n} tint=${e.state==="error"?M.danger:M.settings} title="Account sync" sub=${s} onClick=${()=>{D(),Z()}} />`}function mn(){let[e,a]=w(x());return G(()=>ce(o=>a(o)),[]),e}var co=(e,a)=>`${e} ${a}${e===1?"":"s"}`;function uo({s:e}){let a=z(6e4),o=e.quits.filter(l=>Q(l).getTime()<=a),s=o.length?Math.max(...o.map(l=>Math.floor(L(l,a)/864e5))):0,n=St(e,a),i=Rs(e);return t`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${j(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function po({s:e}){let a=Array.from({length:14},(s,n)=>e.checkins[W(oe(new Date,n-13))]?.mood??null),o=a.filter(s=>s!=null);return t`<button class="card find-card prog-card tap" onClick=${bt}>
    <span class="row-ic tinted find-ic" style=${`--c:${M.health}`}>${b.progress()}</span>
    <span class="row-main"><span class="row-title">Progress</span><span class="row-sub">Rewind, your week, charts and craving patterns</span></span>
    ${o.length>=3&&t`<span class="prog-spark" aria-hidden="true">${a.map(s=>t`<i class=${s==null?"off":""} style=${`height:${s==null?12:20+s*16}%`}></i>`)}</span>`}
    <span class="row-chev">${b.chevron()}</span>
  </button>`}function vl({s:e}){let[a,o]=w(0),s=async()=>{await Promise.all([Promise.resolve(Z()).catch(()=>{}),_s().catch(()=>{}),Ae(),ae()]),o(k=>k+1)},n=e.profile,i=J()?.user||{},l=we(n),p=et(l,n.heightCm),m=xt(p),c=e.quits.filter(k=>te(k)),$=Na(),v=z(6e4),r=Be(),u=Ke(),d=[...new Set(u.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&v-k.at<7*864e5).map(k=>k.who.firstName))],C=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${ko}>${b.gear()}</button>`;return t`<${Pe} title="Profile" titleRight=${C} onRefresh=${s}>
    <${Ma} key=${a} s=${e} />
    ${e.quits.length>0&&t`<${uo} s=${e} />`}
    <section class="group"><${po} s=${e} /></section>
    <section class="group"><${Ea} s=${e} waterers=${d} /></section>
    <section class="group"><${Da} earned=${Aa(e,v)} mine s=${e} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Ta("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${M.social}`}>${b.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search by name or @username, or browse public profiles</span></span>
        <span class="row-chev">${b.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${e.quits.map(k=>{let h=Q(k).getTime(),y=Math.floor((v-h)/864e5);return t`<${I} key=${k.id} icon=${k.emoji} tint=${k.color} title=${k.label}
          detail=${h>v?"Quit day soon":co(y,"day")} chevron onClick=${()=>_e(k.id)} />`})}
      ${e.quits.length<ge.length&&t`<${I} icon=${b.plus()} tint=${M.tools} title="Add something to quit" chevron onClick=${ze} />`}
    <//>

    <${E} header="Staying quit">
      <${I} icon=${b.heart()} tint=${M.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${Re} />
      <${I} icon=${b.mail()} tint=${M.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${pa} />
      <${I} icon=${b.calendar()} tint=${M.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(k=>!k.outcome&&k.date>=W()).length||"Add"} chevron onClick=${dt} />
      ${e.quits.some(k=>k.monthly>0)&&t`<${I} icon=${b.gift()} tint=${M.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${kt} />`}
    <//>

    <${E} header="Health">
      ${c.length>0&&t`<${I} icon=${b.pulse()} tint=${M.health} title="Recovery timeline" chevron onClick=${()=>Qe(c[0].id)} />`}
      <${I} icon=${b.person()} tint=${M.health} title="Body" chevron onClick=${$o}
        detail=${t`<span class="body-detail">${l?`${l.toFixed(1)} kg`:"Add weight"}${p&&t`<span class="pill sm ${m.tone}">BMI ${p.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${I} icon=${b.users()} tint=${M.social} title="Buddies" detail=${$.loaded?$.incoming.length?`${$.incoming.length} new`:$.buddies.length||"Add":""} chevron onClick=${qa} />    <//>


    <${E} header="Settings">
      <${I} icon=${b.bell()} tint=${M.settings} title="Notifications" detail=${zt()?r.enabled?"On":"Off":"Not set up"} chevron onClick=${mo} />
      <${I} icon=${b.shield()} tint=${M.settings} title="Your data & privacy" chevron onClick=${vo} />
      <${I} icon=${b.compass()} tint=${M.settings} title="Show the tour again" chevron onClick=${on} />
      ${i.isAdmin&&t`<${I} icon=${b.sliders()} tint=${M.settings} title="Admin" chevron onClick=${oo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${Je}</span>
      <span class="tiny">Version 2.0</span>
    </div>
  <//>`}function $o(){q(e=>t`<${ho} close=${e} />`,{tall:!0})}function ho({close:e}){let o=mn().profile,s=we(o),n=et(s,o.heightCm),i=xt(n),l=qt(o),p=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return t`
    <${T} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${I} icon=${b.ruler()} tint=${M.health} title="Age and height" detail=${`${l??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${yo} />
        <${I} icon=${b.scale()} tint=${M.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${hs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&t`<b style="left:${p}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function mo(){q(e=>t`<${bo} close=${e} />`,{tall:!0})}function bo({close:e}){let a=mn();return t`
    <${T} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${Lo} s=${a} header=${null} /></div>`}function vo(){q(e=>t`<${fo} close=${e} />`,{tall:!0})}function fo({close:e}){let a=fe(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),l="";try{let p=JSON.parse(i);l=p.exportedAt?` from ${_(new Date(p.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}X({title:"Restore backup",text:`Replace everything in your account with the backup${l}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{qs(i),F("Backup restored")}catch(p){F(p.message)}}})};return t`
    <${T} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${ro} />
        <${I} icon=${b.doc()} tint=${M.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${io} />
        <${I} icon=${b.star()} tint=${M.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${lo} />
      <//>
      <${E} header="Backups">
        <${I} icon=${b.share()} tint=${M.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${go} />
        <${I} icon=${b.download()} tint=${M.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${I} icon=${b.undo()} tint=${M.danger} title="Start over" danger onClick=${()=>X({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Oe(),Ze(Ns()),F("Fresh start")}})} />
      <//>
    </div>`}async function go(){let e=J()?.user||{},a=Fs({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""}),o=`novum-backup-${W()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),F("Backup saved")}function yo(){q(e=>t`<${wo} close=${e} />`)}function wo({close:e}){let a=x().profile,[o,s]=w(a.dob||""),[n,i]=w(a.heightCm?String(a.heightCm):""),l=/^\d{4}-\d{2}-\d{2}$/.test(o)&&Ms(o)<new Date,p=l&&+n>=100&&+n<=250,m=async()=>{if(o!==a.dob)try{await st({dob:o})}catch(c){F(c.message);return}B(c=>{c.profile.dob=o,c.profile.heightCm=Math.round(+n)}),D(12),e()};return t`
    <${T} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!p} onClick=${m}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${l?`${qt({dob:o})} years old`:""}>
        <${R} label="Date of birth"><input type="date" max=${W()} value=${o} onInput=${c=>s(c.target.value)} /><//>
        <${R} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${c=>i(c.target.value)} /><//>
      <//>
    </div>`}function ko(){q(e=>t`<${So} close=${e} />`,{tall:!0})}function So({close:e}){let a=J()?.user||{},[o,s]=w({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=w(null),[l,p]=w(!1),m=Object.keys(o).some(r=>o[r].trim()!==(a[r]||"")),c=r=>u=>s({...o,[r]:u.target.value}),$=async()=>{p(!0),i(null);let r=Object.fromEntries(Object.keys(o).filter(u=>o[u].trim()!==(a[u]||"")).map(u=>[u,o[u].trim()]));try{await st(r),D(15),F("Account updated"),i(null)}catch(u){i({err:u.message})}p(!1)},v=()=>X({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Co()}});return t`
    <${T} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!m||l} onClick=${$}>${l?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?t`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?_(new Date(a.createdAt)):"–"}`}>
        <${R} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${r=>s({...o,firstName:Wt(r.target.value)})} /><//>
        <${R} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${r=>s({...o,lastName:Wt(r.target.value)})} /><//>
        <${R} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${c("username")} /><//>
        <${I} title="Email" detail=${a.email} chevron onClick=${Ao} />
      <//>
      <${E}>
        <${I} icon=${b.key()} tint=${M.settings} title="Change password" chevron onClick=${Eo} />
        <${I} icon=${b.phone()} tint=${M.settings} title="Logged-in devices" chevron onClick=${xo} />
        <${I} icon=${b.logout()} tint=${M.settings} title="Log out" chevron onClick=${v} />
      <//>
      <${E} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${I} icon=${b.trash()} tint=${M.danger} title="Delete account" danger onClick=${To} />
      <//>
    </div>`}async function Co(){let e=J()?.user?.id;try{await ja()}catch{}try{await lt()}catch{}_t(),mt(),await zs(),Tt({wipe:!0}),e&&ns(e)}function Ao(){q(e=>t`<${Do} close=${e} />`)}function Do({close:e}){let[a,o]=w(""),[s,n]=w("email"),[i,l]=w(""),[p,m]=w(0),[c,$]=w(""),[v,r]=w(!1),u=a.trim().toLowerCase(),d=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(u)&&u!==(J()?.user?.email||"").toLowerCase(),C=async y=>{await st({email:u,emailToken:y}),D(20),F("Email updated"),e()},k=async()=>{r(!0),$("");try{(await Hs(u,J()?.user?.firstName)).skipped?await C():(m(Date.now()),n("code"))}catch(y){$(y.message)}r(!1)},h=async(y=i)=>{if(!(v||y.length!==6)){r(!0),$("");try{let g=await Ks(u,y);await C(g.emailToken)}catch(g){$(g.message),l(""),r(!1)}}};return t`
    <${T} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?t`
        <${E} footer=${c?t`<span class="err">${c}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${R} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${y=>{$(""),o(y.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!d||v} onClick=${k}>${v?"Sending…":"Send code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${u}</b>.</p>
        <${Qt} value=${i} onChange=${y=>{$(""),l(y)}} onComplete=${h} />
        ${c&&t`<p class="wiz-err">${c}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||v} onClick=${()=>h()}>${v?"Confirming…":"Confirm"}</button>
        <${Ut} sentAt=${p} onResend=${k} />`}
    </div>`}function Eo(){q(e=>t`<${Mo} close=${e} />`)}function Mo({close:e}){let[a,o]=w(""),[s,n]=w(""),[i,l]=w(""),[p,m]=w(!1),c=a&&s.length>=8,$=async()=>{m(!0),l("");try{await Qs(a,s),D(15),F("Password changed"),e()}catch(v){l(v.message)}m(!1)};return t`
    <${T} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!c||p} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?t`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${R} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${v=>o(v.target.value)} /><//>
        <${R} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${v=>n(v.target.value)} /><//>
      <//>
    </div>`}function To(){q(e=>t`<${No} close=${e} />`)}function No({close:e}){let[a,o]=w(""),[s,n]=w(!1),[i,l]=w(""),[p,m]=w(!1),[c,$]=w(null),[v,r]=w(""),[u,d]=w(0),C=fe();G(()=>{c&&setTimeout(()=>C.current?.focus({preventScroll:!0}),350)},[c]);let k=async()=>{let g=J()?.user?.id;_t(),mt(),Oe(),Gs(null),Tt({wipe:!0}),g&&(ns(g),Vs(g,null));try{localStorage.removeItem(`novum.push:${g}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},h=async(g=v)=>{if(!p){m(!0),l("");try{try{await lt()}catch{}await Us(a,g),D(20),await k()}catch(S){m(!1),r(""),l(S.message),S.data?.needsCode&&$(c||{emailHint:"your email"})}}},y=async()=>{if(!(p||!a)){m(!0),l("");try{let g=await Ot(a);if(g.skipped)return m(!1),h("");$({emailHint:g.emailHint}),d(Date.now()),r("")}catch(g){l(g.message)}m(!1)}};return t`
    <${T} title="Delete account" left=${t`<button class="link" onClick=${c?()=>{$(null),l(""),r("")}:e}>${c?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${c?t`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${c.emailHint}</b>. Enter it to delete your account for good.</p>
          <${ya} email=${c.emailHint} />
          <${Qt} inputRef=${C} value=${v} onChange=${g=>{l(""),r(g)}} />
          <${Ut} sentAt=${u} onResend=${async()=>{try{await Ot(a),d(Date.now()),r(""),F("New code sent")}catch(g){l(g.message)}}} />
          ${i&&t`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${v.length!==6||p} onClick=${()=>h()}>${p?"Deleting…":"Delete my account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?t`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${R} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${g=>{l(""),o(g.target.value)}} onKeyDown=${g=>g.key==="Enter"&&y()} />
            <${ga} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||p} onClick=${y}>${p?"Checking…":"Continue"}</button>`}
    </div>`}function hs(){q(e=>t`<${Fo} close=${e} />`,{tall:!0})}function Fo({close:e}){let a=x(),[o,s]=w(""),[n,i]=w(W()),l=[...a.profile.weights].sort((m,c)=>c.date.localeCompare(m.date)),p=()=>{let m=parseFloat(o);m>20&&m<400&&(D(12),B(c=>{c.profile.weights=c.profile.weights.filter($=>$.date!==n),c.profile.weights.push({date:n,kg:m})}),s(""),F("Weight logged"))};return t`
    <${T} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${R} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${we(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${m=>s(m.target.value)} onKeyDown=${m=>m.key==="Enter"&&p()} /><//>
        <${R} label="Date"><input type="date" value=${n} max=${W()} onInput=${m=>i(m.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${p}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${l.map(m=>t`<div class="row" key=${m.date}>
          <span class="row-main"><span class="row-title">${m.kg.toFixed(1)} kg</span><span class="row-sub">${_(m.date)}</span></span>
          <span class="row-detail">BMI ${et(m.kg,a.profile.heightCm).toFixed(1)}</span>
          ${l.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>B(c=>{c.profile.weights=c.profile.weights.filter($=>$.date!==m.date)})}>${b.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var qo=e=>{let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function xo(){q(e=>t`<${Io} close=${e} />`,{tall:!0})}function Io({close:e}){let[a,o]=w(null),[s,n]=w(""),i=async()=>{n("");try{o(await Js())}catch(c){n(c.message)}};G(()=>{i()},[]);let l=async c=>{D();try{await Xs(c.id),F(`Logged out of ${c.device}`),i()}catch($){F($.message)}},p=()=>X({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await Zs(),F("Other devices logged out"),i()}catch(c){F(c.message)}}}),m=a?a.sessions.filter(c=>!c.current).length:0;return t`
    <${T} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&t`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&t`<${at} rows=${2} avatar />`}
      ${a&&t`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(c=>t`<div class="row" key=${c.id}>
          <span class="row-ic tinted" style="--c:${c.current?M.health:M.settings}">${/iPhone|Android|iPad/.test(c.device)?b.phone():b.laptop()}</span>
          <span class="row-main"><span class="row-title">${c.device}</span>
            <span class="row-sub">${c.current?"This device":`Last active ${qo(c.lastSeen)}`} · since ${_(new Date(c.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!c.current&&t`<button class="link sm danger" onClick=${()=>l(c)}>Log out</button>`}
        </div>`)}
      <//>
      ${m>0&&t`<button class="btn btn-plain danger block" onClick=${p}>Log out all other devices</button>`}`}
    </div>`}function Lo({s:e,header:a="Notifications"}){let o=e.notifyPrefs,[s,n]=w(Be()),[i,l]=w(!1),[p,m]=w(""),c=d=>B(C=>{C.notifyPrefs={...C.notifyPrefs,...d}}),$=zt(),[,v]=w(0);G(()=>{let d=()=>{document.visibilityState==="visible"&&(n(Be()),v(C=>C+1))};return document.addEventListener("visibilitychange",d),()=>document.removeEventListener("visibilitychange",d)},[]);let r=async d=>{if(!i){m(""),l(!0);try{d?(await fa(),F("Notifications on 🔔")):(await lt(),F("Notifications off"))}catch(C){m(C.message)}n(Be()),l(!1)}},u;return $?ma()&&!ha()?u="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":$a()?ba()==="denied"&&!s.enabled?u=va("denied"):u="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":u="This browser doesn’t support push notifications.":u="Notifications aren’t set up on the server yet.",t`<${E} header=${a} footer=${p?t`<span class="err">${p}</span>`:u}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${M.tools}`}>${b.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&t`<span class="row-sub">Working…</span>`}</span>
      ${$?t`<${se} on=${s.enabled} label="Notifications" onChange=${r} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${ka()&&t`<${I} icon=${b.phone()} tint=${M.tools} title=${wa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Sa} />`}
    ${s.enabled&&$&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${M.tools}`}>${b.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${se} on=${o.milestones} label="Milestones" onChange=${d=>c({milestones:d})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${M.tools}`}>${b.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&t`<input type="time" class="time-in" value=${o.checkinAt} onChange=${d=>d.target.value&&c({checkinAt:d.target.value})} />`}
        <${se} on=${o.checkin} label="Check-in reminder" onChange=${d=>c({checkin:d})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${M.tools}`}>${b.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&t`<input type="time" class="time-in" value=${o.habitsAt} onChange=${d=>d.target.value&&c({habitsAt:d.target.value})} />`}
        <${se} on=${o.habits} label="Habit nudges" onChange=${d=>c({habits:d})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${M.tools}`}>${b.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&t`<input type="time" class="time-in" value=${o.recapAt} onChange=${d=>d.target.value&&c({recapAt:d.target.value})} />`}
        <${se} on=${o.recap} label="Weekly recap" onChange=${d=>c({recap:d})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${M.tools}`}>${b.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${se} on=${o.buddies} label="Buddy notifications" onChange=${d=>c({buddies:d})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${M.tools}`}>${b.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${se} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${d=>c({nudges:d})} />
      </div>`}
  <//>`}export{Po as a,mt as b,bt as c,ei as d,ti as e,Ke as f,si as g,nn as h,ii as i,vl as j,mi as k,ms as l,_i as m};
