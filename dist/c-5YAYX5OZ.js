import{a as ve,c as tn,d as ye,e as zt}from"./c-WUAWDEZJ.js";import{a as ts,b as qa,c as Oa,d as Ra,e as Na,f as Ia,g as Kt,i as La,j as fe,l as es,m as Wa,n as ja,r as Ya,t as Ga}from"./c-I4BQ5F2M.js";import{b as Fa,d as xa}from"./c-RWSITPUQ.js";import{f as Xa}from"./c-KMOE27D3.js";import{d as Za}from"./c-IH7QN5BG.js";import{a as ns,e as _a,g as Ha,h as Ua,i as kt,m as Ka,n as za,o as os,p as Rt,q as Qa,u as Va,v as Ja}from"./c-SIV2EWS6.js";import{d as be,i as ge}from"./c-F3AIC4OF.js";import{c as Pa,d as ss,e as as,f as Ba}from"./c-2D3BTUQB.js";import{a as U,b as it,c as xt,d as ft,e as Ve,f as Je,g as $e,h as he,i as Da,j as Xe,k as me,l as qt,m as st,n as Ze,p as Ma,q as Ea,t as Ot,u as Ta}from"./c-5SFIYHNO.js";import{A as fa,B as ba,C as ga,F as He,H as va,X as Ue,aa as ya,ba as wa,c as et,ca as ka,d as la,f as Ge,fa as Ke,j as ca,k as da,q as ua,r as pa,s as de,t as $a,u as _e,v as ha,z as ma}from"./c-HMICKZE2.js";import{a as Aa,b as Ft,c as mt}from"./c-FZ7FCHZU.js";import{$ as Js,A as Us,Aa as ze,Ba as D,Ca as J,Da as g,F as Ie,Fa as wt,G as vt,Ga as Sa,H as B,Ha as q,I as Ks,Ia as Ht,J as Gt,K as _t,Ka as T,L as dt,La as Ut,Ma as z,N as zs,Na as lt,O as V,Oa as E,P as _,Pa as I,Q as $t,Qa as G,R as Qs,Ra as Qe,S as N,Sa as Ca,T as ht,Ta as ue,Ua as F,V as Le,Va as pe,W as Y,X as re,Xa as ut,_ as Vs,aa as tt,b as w,ba as R,c as P,ca as Xs,d as Ls,da as Pe,e as ot,ea as Zs,f as e,fa as ta,ga as at,h as ie,ha as Be,i as Yt,ia as ea,j as At,ja as sa,k as Ps,ka as aa,l as Bs,m as rt,ma as na,n as Dt,o as Ws,oa as Et,p as js,pa as We,q as Ys,qa as le,r as Gs,ra as je,s as _s,sa as ce,ta as Tt,ua as oa,v as Mt,va as ia,w as Re,wa as yt,x as Hs,xa as ra,y as Ne,za as Ye}from"./c-ODXY7OLM.js";var cs=t=>`novum.sync:${t}`,ls=new Set,Qt={state:"idle",at:0,error:""},Nt=null,Se=null,is=!1,we=!1,ke=null,ds=()=>{try{return JSON.parse(localStorage.getItem(cs(Nt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},us=t=>{try{localStorage.setItem(cs(Nt),JSON.stringify(t))}catch{}},rs=t=>{Qt={...Qt,...t},ls.forEach(s=>s(Qt))},sn=()=>Qt,an=t=>(ls.add(t),()=>ls.delete(t));async function en(t){let s=await Ge("PUT","/data",{data:N(),baseVersion:t.version});us({version:s.version,dirty:!1})}async function nt(){if(!(!Nt||!et())){if(is){we=!0;return}is=!0,rs({state:"syncing"});try{let t=ds(),s=await Ge("GET","/data");if(s.version>t.version){let n=N();!t.dirty||(s.data?.savedAt||0)>=(n.savedAt||0)?(re(s.data,{remote:!0}),t={version:s.version,dirty:!1},us(t)):(t={version:s.version,dirty:!0},await en(t))}else(t.dirty||s.version===0)&&await en({...t,version:s.version});rs({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?we=!0:rs({state:t.offline?"offline":"error",error:t.message})}finally{is=!1,we&&(we=!1,setTimeout(nt,300))}}}var nn=()=>{document.visibilityState==="visible"&&nt()};function Mi(t){return Ce(),Nt=t,ke=ht((s,n)=>{if(n.remote)return;let a=ds();a.dirty||us({...a,dirty:!0}),clearTimeout(Se),Se=setTimeout(nt,2e3)}),window.addEventListener("online",nt),document.addEventListener("visibilitychange",nn),nt()}function Ce(){ke&&ke(),ke=null,clearTimeout(Se),window.removeEventListener("online",nt),document.removeEventListener("visibilitychange",nn),Nt=null,Qt={state:"idle",at:0,error:""}}async function on(){clearTimeout(Se),Nt&&ds().dirty&&await nt()}function ps(t){try{localStorage.removeItem(cs(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var Gn=ut(()=>import("./c-BXSZIWWA.js"),"openRecap");function Ae(){q(t=>e`<${T} title="Progress" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${_n} /></div>`,{tall:!0})}function _n(){let[t,s]=w(N());return P(()=>ht(s),[]),e`<${Hn} s=${t} />`}function Hn({s:t}){let[s,n]=w(30),a=Date.now(),o=t.goals.filter(m=>m.period==="2027"),r=Dt.map(m=>{let M=o.filter(W=>W.category===m.id);return M.length?{...m,pct:M.reduce((W,K)=>W+yt(K,t).pct,0)/M.length,n:M.length}:null}).filter(Boolean),i=o.length?o.reduce((m,M)=>m+yt(M,t).pct,0)/o.length:0,c=xt.getTime(),h=a>=c?Math.min(365,Math.floor((a-c)/U)+1):0,d=Math.ceil((c-a)/U),b=t.goals.map(m=>yt(m,t)).filter(m=>m.pct>=1).length,l=t.goals.filter(m=>m.type==="habit").reduce((m,M)=>Math.max(m,Tt(M).value),0),p=t.quits.reduce((m,M)=>m+at(M,R(M,a)),0),$=Array.from({length:s},(m,M)=>B(dt(new Date,M-s+1))),C=$.map(m=>t.checkins[m]?.mood??null),y=t.quits.map(m=>({name:m.label,color:m.color,values:$.map(M=>t.checkins[M]?.[m.id]??null)})),f=(()=>{let m=Object.keys(t.checkins).sort().filter(Wt=>t.quits.some(oe=>t.checkins[Wt][oe.id]!=null));if(m.length<6)return null;let M=Wt=>{let oe=Wt.flatMap(Oe=>t.quits.map(jt=>t.checkins[Oe][jt.id]).filter(jt=>jt!=null));return oe.reduce((Oe,jt)=>Oe+jt,0)/oe.length},W=Math.min(7,Math.floor(m.length/2)),K=M(m.slice(0,W)),j=M(m.slice(-W));if(K===0)return null;let Z=Math.round((j-K)/K*100);return Z<0?`Cravings are down ${-Z}% compared with your first check-ins.`:Z>0?`Cravings are up ${Z}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),k={};t.cravings.forEach(m=>(m.triggers||[]).forEach(M=>{k[M]=(k[M]||0)+1}));let v=Object.entries(k).sort((m,M)=>M[1]-m[1]).slice(0,6),S=Array(24).fill(0);t.cravings.forEach(m=>{S[new Date(m.t).getHours()]++});let A=S.indexOf(Math.max(...S)),O=`${it(A)}:00–${it((A+1)%24)}:00`,H=new Set([...Object.keys(t.checkins),...t.goals.flatMap(m=>m.ticks||[])]),X=Array.from({length:12},(m,M)=>{let W=new Date(2027,M+1,0).getDate(),K=0;for(let j=1;j<=W;j++)H.has(`2027-${it(M+1)}-${it(j)}`)&&K++;return{m:M,pct:K/W,future:new Date(2027,M,1)>a}});return e`<div class="prog-sheet">
    <${Za} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${Gn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>`}
    ${o.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${Sa} size=${150} stroke=${14} gap=${3} rings=${r.slice(0,5).map(m=>({pct:m.pct,color:m.color}))}>
            <div class="gl-c"><b>${Math.round(i*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${r.map(m=>e`<div class="gl-li"><i style="background:${m.color}"></i><span>${m.label}</span><b>${Math.round(m.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${d} day${d===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${X.map(m=>e`<div class="mo ${m.future?"future":""}" title=${`${Math.round(m.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(m.future?0:4,m.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[m.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Kn} items=${[...t.quits.map(m=>({k:m.id,e:m.emoji,c:m.color,l:`${m.label} free`,v:Math.floor(R(m,a)/U),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:_(p,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${b}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(m=>m.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((m,M)=>m+(M.secs||0),0)/60),u:"min"}]:[]]} />

    <${Xa} s=${t} />

    <div class="pad-x mt16"><${z} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${s} onChange=${n} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Qe} keys=${$} series=${[{name:"Mood",color:"#5AC8FA",values:C}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${m=>Mt[Math.round(m)-1]?.e??m} height=${170} />
      </div>
    </section>

    ${y.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${y.length>1&&e`<${Ca} series=${y} />`}
        <${Qe} keys=${$} series=${y} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${f&&e`<p class="insight">${f}</p>`}
      </div>
    </section>`}

    <${zn} s=${t} />
  </div>`}var rn=!1,ln=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Ft({icon:t.i})?.s():t.e}</span>`,cn=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,Un=({x:t,i:s})=>e`<div class="st-item" style=${`--i:${s}`}><${ln} x=${t} /><span class="st-t"><${cn} x=${t} /><small>${t.l}</small></span></div>`;function Kn({items:t}){let[s,n]=w(rn),a=t.slice(0,3),o=t.slice(3);return e`<section class="group">
    <div class="card st-card ${s?"open":""}">
      <button class="st-head" aria-expanded=${s} onClick=${()=>{o.length&&(D(),rn=!s,n(!s))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&e`<span class="st-more">${s?"Show less":`${o.length} more`}<span class="st-chev">${g.chevron()}</span></span>`}</span>
        <span class="st-top">${a.map(i=>e`<span key=${i.k} class="st-big"><${ln} x=${i} /><${cn} x=${i} /><small>${i.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&e`<div class="st-fold" aria-hidden=${!s}><div class="st-fold-in">
        <div class="st-grid">${o.map((i,c)=>e`<${Un} key=${i.k} x=${i} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var $s=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],hs=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function zn({s:t}){let s=[...t.cravings.map(p=>new Date(p.t)),...t.quits.flatMap(p=>(p.resets||[]).map($=>Gt($.to)))],n=Array.from({length:7},()=>Array(6).fill(0));s.forEach(p=>{n[(p.getDay()+6)%7][Math.floor(p.getHours()/4)]++});let a=Math.max(1,...n.flat()),o=null;n.forEach((p,$)=>p.forEach((C,y)=>{C&&(!o||C>o.n)&&(o={n:C,w:$,b:y})}));let r={};t.cravings.forEach(p=>(p.triggers||[]).forEach($=>{r[$]=(r[$]||0)+1})),t.quits.forEach(p=>(p.resets||[]).forEach($=>($.triggers||[]).forEach(C=>{r[C]=(r[C]||0)+1})));let i=Object.entries(r).sort((p,$)=>$[1]-p[1]).slice(0,6),c={};s.forEach(p=>{let $=B(p);c[$]=(c[$]||0)+1});let h=Ma.map((p,$)=>{let C=Object.entries(t.checkins).filter(([,k])=>k.sleep===$+1),y=C.flatMap(([,k])=>t.quits.map(v=>k[v.id]).filter(v=>typeof v=="number")),f=C.reduce((k,[v])=>k+(c[v]||0),0);return{l:p,i:$,days:C.length,perDay:C.length?f/C.length:0,score:y.length?y.reduce((k,v)=>k+v,0)/y.length:null}}).filter(p=>p.days>0),d=h.length>=2,u=Math.max(0,...h.map(p=>p.perDay)),b=h.reduce((p,$)=>$.perDay>(p?.perDay??0)?$:p,null),l=d?u===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return s.length<3&&!i.length&&!d?null:e`
    ${s.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${$s.map(p=>e`<span class="heat-h" key=${p}>${p}</span>`)}
          ${n.map((p,$)=>e`<span class="heat-w" key=${"w"+$}>${hs[$]}</span>${p.map((C,y)=>e`<i key=${$+"-"+y} title=${`${hs[$]} ${$s[y]}: ${C}`}
            style=${`--a:${C?.18+C/a*.82:0}`} class=${C?"on":""}>${C||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${hs[o.w]} ${$s[o.b]}. Plan something for then.`:""} From ${s.length} craving${s.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${i.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${i.map(([p,$])=>e`<div class="bar-row" key=${p}>
          <span class="bar-l">${p}</span>
          <span class="bar-t"><i style="width:${$/i[0][1]*100}%"></i></span>
          <b>${$}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${d&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map(p=>e`<div class="sl-row" key=${p.l} style=${`--c:${Ea[p.i]}`}>
          <span class="sl-ic">${Ft({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${p.l} night</span><span class="sl-v"><b>${+p.perDay.toFixed(1)}</b> craving${p.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${u?Math.max(3,p.perDay/u*100):3}%`}></i></span>
            <small>${p.days} day${p.days===1?"":"s"} logged${p.score!=null?` · check-in craving ${+p.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var gs=()=>{let t=et()?.user?.id;return t?`novum.activity.${t}`:""};function Qn(){try{let t=JSON.parse(localStorage.getItem(gs())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function hn(t){try{gs()&&localStorage.setItem(gs(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var mn=()=>{let t=Qn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},L=mn(),Jt=new Set,Zt=0,Vt=null,De=new Set,Lt=()=>De.forEach(t=>t(L));function ct(){return Vt||(L={...L,refreshing:!0},Lt(),Vt=(async()=>{try{let t=await ya(),s=t.items.filter(n=>!Jt.has(n.id));L={...t,items:s,unread:s.filter(n=>!n.read).length,loaded:!0,error:""},Zt=Date.now(),hn(L)}catch(t){L={...L,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return L={...L,refreshing:!1},Vt=null,Lt(),L})(),Vt)}function _i(){L={items:[],unread:0,loaded:!1},Zt=0,It=null,Lt()}function Hi(){L=mn(),Zt=0,It=null,Lt()}var fn=45e3,Ee=null,bn=()=>{document.visibilityState==="visible"&&Date.now()-Zt>5e3&&ct()};function Vn(){Ee||(Ee=setInterval(()=>{document.visibilityState==="visible"&&ct()},fn),document.addEventListener("visibilitychange",bn))}function Jn(){clearInterval(Ee),Ee=null,document.removeEventListener("visibilitychange",bn)}function te(){let[t,s]=w(L);return P(()=>(De.add(s),Vn(),Date.now()-Zt>fn&&ct(),()=>{De.delete(s),De.size||Jn()}),[]),t}var It=null,vs=!1;function Ui(){let t=te(),[s,n]=w(null);if(P(()=>{if(!t.loaded||t.error)return;if(It===null){It=new Set(t.items.map(i=>i.id));return}let r=t.items.filter(i=>!It.has(i.id)&&!i.read);t.items.forEach(i=>It.add(i.id)),r.length&&!vs&&(D(12),n({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),P(()=>{if(!s)return;let r=setTimeout(()=>n(null),6e3);return()=>clearTimeout(r)},[s]),!s)return null;let{x:a,more:o}=s;return e`<button class="act-pop" key=${s.at} role="status" onClick=${()=>{D(),n(null),Cn()}}>
    <${kt} a=${a.who.avatar} name=${a.who.firstName} size=${38} />
    <span class="act-pop-t">${Sn(a)}${o>0&&e` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),n(null)}}>${g.plus()}</span>
  </button>`}function gn(){let t=te();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${Cn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var ms=(t,s)=>{let n=Math.floor((s-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let a=Math.floor(n/60);if(a<24)return`${a}h ago`;let o=Math.floor(a/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Xn={kind:"water",e:"💧",l:"Watered your garden"},vn=t=>t.data?.kind==="water"?Xn:Ne.find(s=>s.kind===t.data?.kind)||Ne[0],yn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},wn=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function kn(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:wn(t)?{ic:"pound",c:"#30D158"}:yn[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Zn=({x:t})=>{let s=kn(t);return e`<i class="act-kind" style=${`--c:${s.c}`} aria-hidden="true">${g[s.ic]()}</i>`};function Sn(t){let s=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${s} watered your garden 💧`;let n=vn(t);return e`${s} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${s} wants to be buddies`;case"buddy_accepted":return e`You and ${s} are now buddies`;case"follow":return e`${s} started following you`;case"follow_request":return e`${s} wants to follow you`;case"follow_accepted":return e`${s} accepted your follow request`;case"sos":return e`${s} was having a craving and asked for support`;case"milestone":return e`${s} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${s}`}}function to(t){let s=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return s.length===1?e`<b>${s[0]}</b>`:s.length===2?e`<b>${s[0]}</b> and <b>${s[1]}</b>`:e`<b>${s[0]}</b>, <b>${s[1]}</b> and ${s.length-2} other${s.length===3?"":"s"}`}function eo(t,s){let n=new Date(s);n.setHours(0,0,0,0);let a=n.getTime();return t>=a?"Today":t>=a-864e5?"Yesterday":t>=a-6*864e5?"This week":"Earlier"}var so={cheer:1,follow:1};function ao(t,s){let n=[];for(let a of t){let o=eo(a.at,s);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(a)}for(let a of n){let o=[],r={};for(let i of a.rows)so[i.kind]&&a.rows.filter(c=>c.kind===i.kind).length>=2?(r[i.kind]||(r[i.kind]={group:!0,kind:i.kind,id:`g:${a.b}:${i.kind}`,items:[],at:i.at},o.push(r[i.kind])),r[i.kind].items.push(i)):o.push(i);a.rows=o}return n}var no=t=>t.filter(s=>!s.read).length;function Xt(t){L={...L,items:t,unread:no(t)},hn(L),Lt()}var dn=4500;function Me(t,s){let n=L.items.filter(i=>t.includes(i.id));if(!n.length)return;t.forEach(i=>Jt.add(i)),Xt(L.items.filter(i=>!t.includes(i.id)));let a=!1,o=!L.items.length&&t.length>1,r=Math.max(...n.map(i=>i.at));F(s,{ms:dn,action:{label:"Undo",onClick:()=>{a=!0,t.forEach(i=>Jt.delete(i)),Xt([...L.items,...n].sort((i,c)=>c.at-i.at))}}}),setTimeout(async()=>{if(!a){try{await(o?Ke(null,r):Promise.all(t.map(i=>Ke(i))))}catch(i){t.forEach(c=>Jt.delete(c)),Xt([...L.items,...n].sort((c,h)=>h.at-c.at)),F(i.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(i=>Jt.delete(i))}},dn+200)}function oo(){st({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{D(15),Me(L.items.map(t=>t.id),"All cleared")}})}async function fs(t){let s=L.items.filter(a=>t.includes(a.id));if(!s.length)return;let n=s.every(a=>a.read);D(10),Xt(L.items.map(a=>t.includes(a.id)?{...a,read:!n}:a));try{await Promise.all(t.map(a=>ka(a,n)))}catch(a){Xt(L.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),F(a.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var un=88;function bs({onClear:t,onToggle:s,unread:n,children:a}){let[o,r]=w(0),[i,c]=w(!1),[h,d]=w(!1),u=ot(null),b=ot(0),l=k=>{b.current=k,r(k)},p=()=>{D(12),d(!0),setTimeout(t,260)},$=()=>{l(0),s()},C=k=>{let v=k.touches[0];u.current={x:v.clientX,y:v.clientY,base:b.current,dir:null}},y=k=>{let v=u.current;if(!v)return;let S=k.touches[0],A=S.clientX-v.x,O=S.clientY-v.y;v.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(O)?(v.dir="h",c(!0)):Math.abs(O)>8&&(v.dir="v")),v.dir==="h"&&l(Math.max(-220,Math.min(140,v.base+A)))},f=()=>{let k=u.current;u.current=null,c(!1),!(!k||k.dir!=="h")&&(b.current>70?$():b.current<-160?p():l(b.current<-un/2?-un:0))};return e`<div class="act-swipe ${h?"gone":""} ${o<0||i?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${p}>Clear</button>
    <div class="act-slide ${i?"drag":""}" style=${`transform:translateX(${h?-420:o}px)`}
      onTouchStart=${C} onTouchMove=${y} onTouchEnd=${f} onTouchCancel=${f}
      onClickCapture=${k=>{b.current&&(k.stopPropagation(),k.preventDefault(),l(0))}}>
      ${a}
    </div>
  </div>`}var pn=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function Cn(){q(t=>e`<${io} close=${t} />`,{tall:!0})}function io({close:t}){let s=te(),n=J(6e4),[a,o]=w({}),[r,i]=w("all"),[c,h]=w({});P(()=>(vs=!0,()=>{vs=!1}),[]),P(()=>{ct().then(f=>{f.unread&&wa().then(()=>{L={...L,unread:0},Lt()}).catch(()=>{})})},[]);let d=async(f,k,v)=>{D(10);try{await k(),o(S=>({...S,[f.id]:v})),F(v),Rt()}catch(S){F(S.message),S.queued&&o(A=>({...A,[f.id]:"Will send when you’re back online"}))}},u=s.items.filter(f=>r==="all"||yn[f.kind]?.f===r),b=ao(u,n),l=f=>a[f.id]?e`<div class="act-done">✓ ${a[f.id]}</div>`:f.kind==="sos"&&f.who.buddy?e`<${ns} who=${f.who} small class="act-cheers"
        onSent=${(k,v)=>o(S=>({...S,[f.id]:v?"Will send when you’re back online":`Sent ${k.e} ${k.l.toLowerCase()}`}))} />`:f.kind==="cheer"&&f.who.buddy?e`<button class="act-chip" onClick=${()=>d(f,()=>va(f.who.username,"heart"),`Sent 💙 back to ${f.who.firstName}`)}>💙 Send one back</button>`:(f.kind==="buddy_request"||f.kind==="follow_request")&&f.state&&f.state!=="pending"?f.state==="accepted"?e`<div class="act-done">✓ Accepted</div>`:null:f.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(f,()=>He(f.who.username,!0),`You and ${f.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(f,()=>He(f.who.username,!1),"Declined")}>Decline</button></div>`:f.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(f,()=>Ue(f.who.username,!0),`${f.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(f,()=>Ue(f.who.username,!1),"Declined")}>Decline</button></div>`:null,p=f=>e`<div class="act-item ${f.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${f.who.firstName}’s profile`} onClick=${()=>os(f.who.username)}>
      <${kt} a=${f.who.avatar} name=${f.who.firstName} size=${44} />
      <${Zn} x=${f} />
    </button>
    <div class="act-main">
      <div class="act-t">${Sn(f)}</div>
      ${l(f)}
    </div>
    <span class="act-side"><span class="act-when">${ms(f.at,n)}</span>${!f.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,$=f=>{let k=wn(f);return e`<div class="act-ms-card ${k?"money":""} ${f.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${f.who.firstName}’s profile`} onClick=${()=>os(f.who.username)}><${kt} a=${f.who.avatar} name=${f.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${f.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ms(f.at,n)}</span>${!f.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${kn(f).c}`} aria-hidden="true">${k?g.pound():g.medal()}</div>
      <div class="ms-big">${f.data.label}</div>
      <div class="ms-sub">${f.data.quit}</div>
      ${a[f.id]?e`<div class="act-done">✓ ${a[f.id]}</div>`:f.who.buddy&&e`<${ns} who=${f.who} small class="ms-cheers"
          onSent=${(v,S)=>o(A=>({...A,[f.id]:S?"Will send when you’re back online":`Sent ${v.e} ${v.l.toLowerCase()}`}))} />`}
    </div>`},C=f=>{let k=c[f.id],v=f.items.some(A=>!A.read),S=[...new Set(f.items.map(A=>f.kind==="cheer"?vn(A).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${v?"new":""} ${k?"open":""}" aria-expanded=${!!k} onClick=${()=>{D(),h(A=>({...A,[f.id]:!A[f.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(f.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,O)=>e`<span class="stack-av" key=${A.id} style=${`z-index:${3-O}`}><${kt} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${to(f.items)} ${f.kind==="cheer"?e`sent you ${f.items.length} cheers ${S}`:e`started following you`}</span>
          <span class="act-more">${k?"Hide":`Show all ${f.items.length}`}${g.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ms(f.items[0].at,n)}</span>${v&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${k&&e`<div class="stack-list">${f.items.map(A=>e`<${bs} key=${A.id} unread=${!A.read} onClear=${()=>Me([A.id],"Cleared")} onToggle=${()=>fs([A.id])}>${p(A)}<//>`)}</div>`}
    </div>`},y=f=>f.rows.reduce((k,v)=>k+(v.group?v.items.filter(S=>!S.read).length:v.read?0:1),0);return e`
    <${T} title="Activity"
      left=${s.items.length>0?e`<button class="link act-clear-all" onClick=${oo}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${s.items.length>0&&e`<div class="act-filter"><${z} small options=${pn} value=${r} onChange=${i} /></div>`}
      ${s.error&&s.items.length>0&&e`<div class="act-stale" role="status">
        <span class="act-stale-t">${g.wifiOff()} ${s.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${s.refreshing} onClick=${()=>{D(),ct()}}>${s.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${s.loaded?s.error&&s.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${g.wifiOff()}</div><b>${s.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${s.refreshing} onClick=${()=>{D(),ct()}}>${s.refreshing?"Trying…":"Try Again"}</button></div>`:s.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${g.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:u.length===0?e`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${pn.find(f=>f.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:b.map(f=>e`<section class="act-group" key=${f.b}>
          <h3 class="act-gh"><span>${f.b}</span>${y(f)>0&&e`<small>${y(f)} new</small>`}</h3>
          <div class="act-card">
            ${f.rows.map(k=>k.group?e`<${bs} key=${k.id} unread=${k.items.some(v=>!v.read)} onClear=${()=>Me(k.items.map(v=>v.id),`Cleared ${k.items.length}`)} onToggle=${()=>fs(k.items.map(v=>v.id))}>${C(k)}<//>`:e`<${bs} key=${k.id} unread=${!k.read} onClear=${()=>Me([k.id],"Cleared")} onToggle=${()=>fs([k.id])}>${k.kind==="milestone"?$(k):p(k)}<//>`)}
          </div>
        </section>`):e`<${pe} rows=${5} avatar />`}
      ${s.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Pt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ys=new Set,ws=!1;function An(){ws=!0,ys.forEach(t=>t(!0))}function Vi({s:t,go:s}){let[n,a]=w(!t.tourDone||ws),[o,r]=w(0),[i,c]=w(null);if(P(()=>{let l=p=>{r(0),a(p)};return ys.add(l),()=>ys.delete(l)},[]),P(()=>{n&&s(Pt[o].tab,{quiet:!0})},[n,o]),Ls(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let p=document.querySelector(`.tabbar .tab[data-tab="${Pt[o].tab}"]`);if(p){let $=p.getBoundingClientRect();c($.left+$.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let h=Pt[o],d=o===Pt.length-1,u=()=>{D(15),ws=!1,a(!1),s("home",{quiet:!0}),N().tourDone||Y(l=>{l.tourDone=!0})},b=()=>{D(),d?u():r(o+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${o+1} of ${Pt.length}</span>
        ${!d&&e`<button class="link sm tour-skip" onClick=${u}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Pt.map((l,p)=>e`<i class=${p===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&e`<button class="btn btn-plain sm" onClick=${()=>{D(),r(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${d?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${i!=null&&e`<i class="tour-arrow" key=${"a"+o} style=${`left:${i}px`}></i>`}
  </div>`}function or({s:t}){let[s,n]=w("active"),o=t.goals.map(r=>({g:r,p:yt(r,t)})).filter(({p:r})=>s==="done"?r.pct>=1:s==="active"?r.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Te}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${ue} icon=${g.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Te}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>Ss()}>Create Your Own</button></div>`} />`:e`
      <div class="pad-x mb12"><${z} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${s} onChange=${n} /></div>
      ${o.length===0&&e`<p class="muted center pad">${s==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Dt.map(r=>{let i=o.filter(({g:c})=>c.category===r.id);return i.length?e`<${E} key=${r.id} header=${r.label}>
          ${i.map(({g:c,p:h})=>e`<${ro} key=${c.id} g=${c} p=${h} />`)}
        <//>`:null})}`}`}function ro({g:t,p:s}){let n=(t.ticks||[]).includes(B());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>Dn(t.id)}>
    <${wt} pct=${s.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${mt} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Ye(t)?`Counts from ${V(ce(t).start,{day:"numeric",month:"short"})}`:s.label} · ${Xe(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${a=>{a.stopPropagation(),qt(t.id)}}>${g.check()}</button>`:e`<span class="row-detail">${Math.round(s.pct*100)}%</span><span class="row-chev">${g.chevron()}</span>`}
  </div>`}function Dn(t){q(s=>e`<${lo} id=${t} close=${s} />`,{tall:!0})}function lo({id:t,close:s}){let n=N(),a=n.goals.find(l=>l.id===t),[o,r]=w("");if(!a)return e`<${T} title="Goal" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let i=yt(a,n),c=Ws(a.category),h=B(),d=()=>st({title:"Delete goal",text:`Delete “${a.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{s(),Y(l=>{l.goals=l.goals.filter(p=>p.id!==t)}),F("Goal deleted")}}),u=()=>{let l=parseFloat(o);Number.isNaN(l)||(D(12),Y(p=>{let $=p.goals.find(C=>C.id===t);$.entries=[...$.entries||[],{id:$t(),date:h,value:l}]}),r(""))},b=null;if(a.type==="habit"){let l=(a.ticks||[]).includes(h),p=Tt(a),$=ia(a),C=$.filter(v=>v.done).length,y=zs(new Date),f=Array.from({length:12},(v,S)=>dt(y,-7*(11-S))),k=new Set(a.ticks||[]);b=e`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${a.color}" onClick=${()=>qt(t)}>
        ${l?e`${g.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${p.value}</b><span>${p.unit} streak</span></div>
        ${a.perWeek>=7?e`<div><b>${oa(a)}</b><span>best streak</span></div>`:e`<div><b>${C}/${a.perWeek}</b><span>this week</span></div>`}
        <div><b>${(a.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${$.map((v,S)=>e`<button class="wd ${v.done?"on":""} ${v.key===h?"today":""}" style="--c:${a.color}"
          disabled=${v.key>h} onClick=${()=>qt(t,v.key)}><span>${"MTWTFSS"[S]}</span><i>${v.done?g.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${a.color}">
          ${f.map(v=>e`<div class="heat-col">${Array.from({length:7},(S,A)=>{let O=B(dt(v,A));return e`<i class="${k.has(O)?"on":""} ${O>h?"future":""}" title=${V(O)}></i>`})}</div>`)}
        </div>
      </div>`}else if(a.type==="numeric"&&a.auto==="money")b=e`<div class="card pad info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${V(ce(a).start)}.</div>`;else if(a.type==="numeric"&&a.auto==="weight")b=e`<div class="card pad info">Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${ks}>Log Weight</button>`;else if(a.type==="numeric"){let l=[...a.entries||[]].reverse();b=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${a.mode==="level"?`New value${a.unit?" ("+a.unit+")":""}`:a.unit==="£"?"Amount you saved (£)":`Add amount${a.unit?" ("+a.unit+")":""}`}
          value=${o} onInput=${p=>r(p.target.value)} onKeyDown=${p=>p.key==="Enter"&&u()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${u}>${a.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&e`<${E} header="History">
        ${l.slice(0,30).map(p=>e`<div class="row" key=${p.id}>
          <span class="row-main"><span class="row-title">${a.mode==="level"?"":"+"}${p.value}${a.unit?" "+a.unit:""}</span><span class="row-sub">${V(p.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>Y($=>{let C=$.goals.find(y=>y.id===t);C.entries=C.entries.filter(y=>y.id!==p.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}`}else if(a.type==="quit"){let l=n.quits.find(p=>p.id===a.quitId)||n.quits[0];b=e`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${a.period==="2027"?`from ${V(ra(a,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=e`<button class="btn block big ${a.done?"btn-done":"btn-primary"}" style="--c:${a.color}"
      onClick=${()=>{D(15),Y(l=>{let p=l.goals.find($=>$.id===t);p.done=!p.done,p.doneDate=p.done?h:null}),a.done||F("Milestone complete")}}>
      ${a.done?e`${g.check()} Completed`:"Mark as Complete"}</button>`;return e`
    <${T} left=${e`<button class="link" onClick=${()=>Ss(a)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${wt} pct=${i.pct} size=${168} stroke=${18} color=${a.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${a.color}`}><${mt} g=${a} /></span><b>${Math.round(i.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${a.name}</h2>
        <div class="dh-label">${i.label} <span class="muted">${i.sub}</span></div>
        ${Ye(a)&&e`<div class="dh-note">Counts from ${V(ce(a).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${me(a)}</span><span class="chip">${Xe(a)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${d}>Delete Goal</button>
    </div>`}function Ss(t){q(s=>e`<${co} goal=${t} close=${s} />`,{tall:!0})}function co({goal:t={},close:s}){let n=!!t.id,[a,o]=w(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:N().quits[0]?.id||"",...t})),r=l=>o(p=>({...p,...l})),i=N(),c=a.auto==="weight"?"weight":a.mode==="level"?"level":a.unit==="£"?"money":"sum",h=l=>r(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:a.startValue===""?+(Et(i.profile)||0).toFixed(1):a.startValue}:{auto:"",mode:l,unit:a.auto||a.unit==="£"?"":a.unit}),d=a.type!=="numeric"||a.target!==""&&!Number.isNaN(parseFloat(a.target)),u=a.name.trim()&&d&&(a.period==="2027"||a.end),b=()=>{if(!u)return;D(15);let l={...a,name:a.name.trim(),target:a.target===""?"":parseFloat(a.target),startValue:a.startValue===""?"":parseFloat(a.startValue)};Y(p=>{if(n){let $=p.goals.findIndex(C=>C.id===t.id);$>=0&&(p.goals[$]={...p.goals[$],...l})}else p.goals.push({ticks:[],entries:[],...l,id:$t(),start:B(),createdAt:new Date().toISOString()})}),s(),F(n?"Goal updated":"Goal added")};return e`
    <${T} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${s}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!u} onClick=${b}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${a.color}"><${mt} g=${a} /></div>
        <input class="eh-name" placeholder="Goal name" value=${a.name} onInput=${l=>r({name:l.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${a.color}`}>${Aa.map(l=>e`<button key=${l.k} class="gi-btn ${Ft(a)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${Ft(a)?.k===l.k} onClick=${()=>{D(),r({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${js.map(l=>e`<button class="sw ${a.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{D(),r({color:l})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${Dt.map(l=>e`<button class="chip big ${a.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{D(),r({category:l.id})}}>${l.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[a.type]}>
        <div class="pad"><${z} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...N().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${a.type} onChange=${l=>r({type:l})} /></div>
        ${a.type==="habit"&&e`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${a.perWeek>=7?"Every day":`${a.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${a.perWeek<=1} onClick=${()=>{D(),r({perWeek:Math.max(1,a.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${a.perWeek>=7} onClick=${()=>{D(),r({perWeek:Math.min(7,a.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${a.type==="habit"&&e`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${a.remindAt?a.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${a.remindAt&&e`<input type="time" class="time-in" value=${a.remindAt} onChange=${l=>l.target.value&&r({remindAt:l.target.value})} />`}
          <${lt} on=${!!a.remindAt} label="Reminder" onChange=${l=>r({remindAt:l?"18:00":""})} />
        </div>`}
        ${a.type==="numeric"&&e`
          <div class="pad"><${z} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${h} /></div>
          ${!a.auto&&c!=="money"&&e`<${G} label="Unit"><input placeholder="km, books, hours…" value=${a.unit} onInput=${l=>r({unit:l.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${G} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${a.startValue} onInput=${l=>r({startValue:l.target.value})} /><//>`}
          <${G} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${a.target} onInput=${l=>r({target:l.target.value})} /><//>
`}
        ${a.type==="quit"&&e`<div class="pad"><${z} options=${i.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${a.quitId} onChange=${l=>r({quitId:l})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${z} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${a.period} onChange=${l=>r({period:l})} /></div>
        ${a.period==="date"&&e`<${G} label="Finish by"><input type="date" value=${a.end} min=${B()} onInput=${l=>r({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!u} onClick=${b}>${n?g.check():g.plus()} ${n?"Save Changes":"Add Goal"}</button>
    </div>`}function Te(){q(t=>e`<${uo} close=${t} />`,{tall:!0})}function uo({close:t}){let s=N(),n=Math.ceil((xt-Date.now())/U),a=new Set(s.goals.map(c=>c.preset).filter(Boolean)),o=c=>{D(15),Y(h=>h.goals.push({ticks:[],entries:[],...c.make(h),preset:c.key,id:$t(),start:B(),createdAt:new Date().toISOString()})),F("Added to your goals")},r=c=>{let h=N().goals.find(u=>u.preset===c.key);if(!h)return;let d=()=>{D(10),Y(u=>{u.goals=u.goals.filter(b=>b.preset!==c.key)}),F("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?st({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:d}):d()},i=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${T} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Dt.map(c=>{let h=[...Ys(s),...Gs].filter(d=>d.make(s).category===c.id);return h.length?e`<${E} key=${c.id} header=${c.label}>
          ${h.map(d=>{let u=d.make(s),b=a.has(d.key),l=s.goals.find(p=>p.preset===d.key);return e`<div class="row tap" key=${d.key} role="button" onClick=${()=>l?Dn(l.id):Ss({...u,preset:d.key})}>
              <span class="row-ic tinted" style=${`--c:${u.color}`}><${mt} g=${u} /></span>
              <span class="row-main"><span class="row-title">${u.name}</span><span class="row-sub">${i(u)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${u.name}`:`Add ${u.name}`}
                onClick=${p=>{p.stopPropagation(),b?r(d):o(d)}}>${b?g.check():g.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Fe=t=>{let s=t.trim();return s&&s[0].toUpperCase()+s.slice(1)},Cs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],po=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function Mn({emoji:t,color:s,onEmoji:n,onColor:a}){let o=Cs.includes(t)?Cs:[t,...Cs];return e`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${o.map(r=>e`<button key=${r} role="radio" aria-checked=${r===t} class="ql-e ${r===t?"on":""}" style="--c:${s}" onClick=${()=>{D(6),n(r)}}>${r}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${po.map(r=>e`<button key=${r} role="radio" aria-checked=${r===s} aria-label=${r} class="ql-c ${r===s?"on":""}" style="--c:${r}" onClick=${()=>{D(6),a(r)}}></button>`)}
    </div>
  </div>`}function ee(){q(t=>e`<${$o} close=${t} />`,{tall:!0})}function $o({close:t}){let s=N(),n=new Set(s.quits.map(A=>A.kind)),a=At.filter(A=>A.custom||!n.has(A.kind)),[o,r]=w(null),[i,c]=w(""),[h,d]=w(_t(new Date)),[u,b]=w(""),[l,p]=w("month"),[$,C]=w("✨"),[y,f]=w("#5AC8FA"),k=o?Ps(o):null,v=o&&h&&(o!=="other"||i.trim()),S=()=>{D(15),Y(A=>A.quits.push({id:o==="other"&&n.has("other")?`other-${$t()}`:o,kind:o,label:o==="other"?Fe(i).slice(0,24):k.label,emoji:o==="other"?$:k.emoji,color:o==="other"?y:k.color,start:h,monthly:Pe(parseFloat(u)||0,l),costPer:l,best:0,resets:[]})),t(),F(`${o==="other"?Fe(i):k.label} added`)};return e`
    <${T} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!v} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${a.map(A=>e`<button class="pick ${o===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),r(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${g.check()}</span></button>`)}
      </div>
      ${o&&e`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${o==="other"&&e`<${G} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${i} onInput=${A=>c(A.target.value)} /><//>`}
          <${G} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>d(A.target.value)} /><//>
          <${Ze} value=${u} per=${l} onValue=${b} onPer=${p} />
        <//>
        ${o==="other"&&e`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${Mn} emoji=${$} color=${y} onEmoji=${C} onColor=${f} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!v} onClick=${S}>Add</button>`}
    </div>`}function se(t){q(s=>e`<${mo} id=${t} close=${s} />`,{tall:!0})}function ho(t){q(s=>e`<${fo} id=${t} close=${s} />`,{tall:!0})}function mo({id:t,close:s}){let[n,a]=w(N());P(()=>ht(a),[]);let o=J(3e4),r=n.quits.find($=>$.id===t);if(!r)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let i=R(r,o),c=i/U,h=tt(r).getTime()>o,d=$e(c),u=Math.max(r.best||0,i),b=at(r,i),l=Math.floor(i%U/36e5),p=($,C,y)=>e`<button class="qv-act" onClick=${y}><span style=${`--c:${r.color}`}>${$}</span><small>${C}</small></button>`;return e`
    <${T} title=${`${r.emoji} ${r.label}`} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${wt} pct=${h?0:d.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${h?e`<b>${ft(-c)}</b><span>until you start</span>`:e`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&d.next&&e`<p class="qv-next">${ft(d.next.days-c)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(u/U)}</b><span>best run</span></div>
        <div><b>${_(b,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${_(aa(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&p(g.share(),"Share",()=>ge(be([r],c,b)))}
        ${rt(r)&&p(g.pulse(),"Timeline",()=>ae(t))}
        ${!h&&p(g.undo(),"I slipped",()=>{s(),setTimeout(()=>As(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>ho(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${V(tt(r),{day:"numeric",month:"short"})} · ${ta(r)} · ${vt(r)} min a day</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </div>`}function fo({id:t,close:s}){let a=N().quits.find(H=>H.id===t),[o,r]=w(a?.start||""),[i,c]=w(Zs(a)),[h,d]=w(a?.costPer||"month"),[u,b]=w(String(a?vt(a):20)),[l,p]=w(a?.emoji||"✨"),[$,C]=w(a?.color||"#5AC8FA"),[y,f]=w(a?.label||"");if(!a)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let k=_t(dt(new Date,60)),v=a.kind==="other",S=o&&!Number.isNaN(Gt(o).getTime())&&o<=k&&!(parseFloat(i)<0)&&(!v||y.trim()),A=()=>{S&&(D(12),Y(H=>{let X=H.quits.find(M=>M.id===t);X.start=o,X.emoji=l,X.color=$,v&&(X.label=Fe(y).slice(0,24)),X.monthly=Pe(parseFloat(i)||0,h),X.costPer=h;let m=parseFloat(u);Number.isFinite(m)&&m>=0&&(X.minutes=Math.min(1440,m))}),s())},O=()=>st({title:`Remove ${a.label}`,danger:!0,text:`This removes the ${a.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Ht(),Y(H=>{H.quits=H.quits.filter(X=>X.id!==t)}),F(`${a.label} removed`)}});return e`
    <${T} title="Edit details" left=${e`<button class="link" onClick=${s}>Cancel</button>`} right=${e`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${$}">${l}</span><b>${v&&Fe(y)||a.label}</b></div>
      ${v&&e`<${E} header="Name"><${G} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${y} onInput=${H=>f(H.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${Mn} emoji=${l} color=${$} onEmoji=${p} onColor=${C} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${G} label="Quit at"><input type="datetime-local" value=${o} max=${k} onInput=${H=>r(H.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Ze} value=${i} per=${h} onValue=${c} onPer=${d} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Ie[a.kind]?` Usually ${Ie[a.kind]} minutes for ${a.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${G} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${u} onInput=${H=>b(H.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${O}>Remove ${a.label} from Renuvia</button>
    </div>`}function ae(t){q(s=>e`<${bo} initial=${t} close=${s} />`,{tall:!0})}function bo({initial:t,close:s}){let a=N().quits.filter(u=>rt(u)),[o,r]=w(t),i=a.find(u=>u.id===o)||a[0];if(!i)return e`<${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let c=R(i)/36e5,h=rt(i)||[],d=u=>u===0?"Before you start":u<1?`${Math.round(u*60)} minutes`:u<48?`${u} hours`:u<336?`${Math.round(u/24)} days`:u<1440?`${Math.round(u/168)} weeks`:u<8760?`${Math.round(u/730)} months`:"1 year";return e`
    <${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      ${a.length>1&&e`<div class="pad-b"><${z} small=${a.length>3} options=${a.map(u=>({value:u.id,label:`${u.emoji} ${u.label}`}))} value=${i.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${i.color}">
        ${h.map(u=>{let b=c>=u.h;return e`<li class=${b?"done":""}>
            <span class="tl-dot">${b?g.check():""}</span>
            <div class="tl-when">${d(u.h)} · ${u.area}${b?"":e` <em>in ${ft((u.h-c)/24)}</em>`}</div>
            <div class="tl-title">${u.title}</div>
            <div class="tl-text">${u.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Bs}</p>
    </div>`}function As(t){q(s=>e`<${go} id=${t} close=${s} />`,{tall:!0})}function go({id:t,close:s}){let n=N(),a=n.quits.filter(m=>tt(m)<=new Date),[o,r]=w(t&&a.some(m=>m.id===t)?t:a[0]?.id),[i,c]=w("now"),[h,d]=w(_t(new Date)),[u,b]=w([]),[l,p]=w(""),[$,C]=w(null),y=n.quits.find(m=>m.id===o);if(!y)return e`<${T} title="Slipped up" right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if($)return e`
    <${T} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${y.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor($.best/U)}</b><span>best run (days)</span></div>
        <div><b>${_($.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{s(),setTimeout(ye,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${s}>I’m Okay</button>
    </div>`;let f=i==="now"?new Date:Gt(h),k=i==="now"||!Number.isNaN(f.getTime())&&f<=new Date&&f>=tt(y),v=Math.max(0,(k?f:new Date)-tt(y)),S=Math.max(y.best||0,v),A=sa(y)-R(y),O=at(y,A+v),H=m=>{D(6),b(u.includes(m)?u.filter(M=>M!==m):[...u,m])},X=()=>{k&&(ea(y.id,{at:f,triggers:u,note:l.trim()}),D(15),C({best:S,life:O}))};return e`
    <${T} title="Slipped up" left=${e`<button class="link" onClick=${s}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${a.length>1&&e`<${E} header="Which one">
        <div class="pad"><${z} options=${a.map(m=>({value:m.id,label:`${m.emoji} ${m.label}`}))} value=${o} onChange=${r} /></div>
      <//>`}
      <${E} header="When" footer=${k?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${z} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${i} onChange=${c} /></div>
        ${i==="earlier"&&e`<${G} label="At"><input type="datetime-local" value=${h} max=${_t(new Date)} onInput=${m=>d(m.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${_s.map(m=>e`<button class="chip big ${u.includes(m)?"on":""}" aria-pressed=${u.includes(m)} onClick=${()=>H(m)}>${m}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${m=>p(m.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/U)} day${Math.floor(S/U)===1?"":"s"}</b> stays on record.</span></div>
        ${y.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${_(O,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!k} onClick=${X}>Restart My Counter</button>
    </div>`}var St=864e5;function En({s:t}){let[s,n]=w(0),a=Us(t.quits);if(!a.length)return null;let o=new Date,r=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/St),i=a[(r*7+s)%a.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${s?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),n(s+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${i.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${g.sparkle()}</span><p class="tip-t">${i.t}</p></div>
    </div>
  </section>`}var vo=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function yo(t,s,n=Date.now()){let a=n+s*St,o=t.quits.reduce((u,b)=>u+at(b,R(b,n)),0),r=t.quits.reduce((u,b)=>u+at(b,R(b,a)),0),i=[],c=[];for(let u of t.quits){let b=R(u,n),l=R(u,a);for(let $ of rt(u)||[])$.h*36e5>b&&$.h*36e5<=l&&i.push({q:u,x:$});let p=Yt.filter($=>$.days*St>b&&$.days*St<=l).pop();p&&c.push({q:u,m:p,days:Math.floor(l/St)})}let h=[...t.wishlist].sort((u,b)=>u.price-b.price).filter(u=>u.price>o&&u.price<=r),d=Math.max(0,...t.quits.map(u=>Math.floor(R(u,a)/St)));return{at:a,savedNow:o,savedThen:r,gain:r-o,unlocks:i,milestones:c,wishes:h,days:d}}function Tn({s:t}){let s=J(6e4),[n,a]=w(182);if(!t.quits.length)return null;let o=yo(t,n,s),r=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),i=o.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${z} small options=${vo} value=${n} onChange=${a} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${r}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${o.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${g.pound()}</span>Saved</span><b>${_(o.savedThen,0)}</b><small>+${_(o.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${g.calendar()}</span>Free for</span><b>${o.days} days</b><small>${o.milestones.length?`${o.milestones[o.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${i.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${i.map(({q:c,x:h})=>e`<div class="fy-row" key=${c.id+h.h}>
          <span class="fy-dot" style="--c:${c.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${o.unlocks.length>i.length&&e`<div class="fy-more">and ${o.unlocks.length-i.length} more changes before that</div>`}
      </div>`}
      ${o.wishes.length>0&&e`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${g.gift()}</span><span>Enough for <b>${o.wishes[o.wishes.length-1].name}</b>${o.wishes.length>1?` and ${o.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function Fn(t,s=Date.now()){let n=t.quits.reduce((o,r)=>o+R(r,s)/St*vt(r),0),a=t.quits.filter(o=>tt(o).getTime()<=s).reduce((o,r)=>o+vt(r),0);return{hours:n/60,perDay:a}}var xn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function qn(){D(),q(t=>e`<${wo} close=${t} />`)}function wo({close:t}){let s=N(),[n,a]=w(Object.fromEntries(s.quits.map(r=>[r.id,String(vt(r))]))),o=()=>{D(12),Y(r=>{r.quits.forEach(i=>{let c=parseFloat(n[i.id]);Number.isFinite(c)&&c>=0&&(i.minutes=Math.min(1440,c))})}),t()};return e`
    <${T} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${s.quits.map(r=>e`<label class="field" key=${r.id}><span class="field-l">${r.emoji} ${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[r.id]} onInput=${i=>a({...n,[r.id]:i.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var gt=null;async function Ds(t){try{t&&!gt&&navigator.wakeLock?(gt=await navigator.wakeLock.request("screen"),gt.addEventListener?.("release",()=>{gt=null})):!t&&gt&&(await gt.release(),gt=null)}catch{gt=null}}var ko="renuvia-dayone",Ms=null,So=()=>Ms||(Ms=new Promise((t,s)=>{let n=indexedDB.open(ko,1);n.onupgradeneeded=()=>{n.result.createObjectStore("full",{keyPath:"key"}),n.result.createObjectStore("thumbs",{keyPath:"key"})},n.onsuccess=()=>t(n.result),n.onerror=()=>{Ms=null,s(n.error)}}));function ne(t,s,n){return So().then(a=>new Promise((o,r)=>{let i=a.transaction(t,s),c=n(...[].concat(t).map(h=>i.objectStore(h)));i.oncomplete=()=>o(c&&"result"in c?c.result:c),i.onerror=()=>r(i.error),i.onabort=()=>r(i.error)}))}var Es=()=>et()?.user?.id||"local",xs=t=>`${Es()}:${t}`,Ts=()=>IDBKeyRange.bound(`${Es()}:`,`${Es()}:￿`),Fs=new Set,qs=()=>Fs.forEach(t=>t());function Os(){let[t,s]=w(null);return P(()=>{let n=!0,a=()=>Co().then(o=>n&&s(o)).catch(()=>n&&s([]));return a(),Fs.add(a),()=>{n=!1,Fs.delete(a)}},[]),t}var Co=()=>ne("thumbs","readonly",t=>t.getAll(Ts())).then(t=>(t||[]).sort((s,n)=>s.day<n.day?-1:1)),On=t=>ne("full","readonly",s=>s.get(xs(t))),Rn=()=>typeof indexedDB<"u";async function Ao(t){let s=await createImageBitmap(t),n=(c,h,d,u,b,l)=>{let p=document.createElement("canvas");return p.width=c,p.height=h,p.getContext("2d").drawImage(s,d,u,b,l,0,0,c,h),new Promise($=>p.toBlob($,"image/jpeg",.84))},a=Math.min(1,1600/Math.max(s.width,s.height)),o=await n(Math.round(s.width*a),Math.round(s.height*a),0,0,s.width,s.height),r=Math.min(s.width,s.height),i=await n(240,240,(s.width-r)/2,(s.height-r)/2,r,r);return s.close?.(),{full:o,thumb:i}}async function Do(t,s){let{full:n,thumb:a}=await Ao(s),o=xs(t),r=Date.now();await ne(["full","thumbs"],"readwrite",(i,c)=>{i.put({key:o,day:t,blob:n,at:r}),c.put({key:o,day:t,thumb:a,at:r})}),qs()}async function Mo(t){let s=xs(t);await ne(["full","thumbs"],"readwrite",(n,a)=>{n.delete(s),a.delete(s)}),qs()}async function Rs(){if(Rn())try{await ne(["full","thumbs"],"readwrite",(t,s)=>{t.delete(Ts()),s.delete(Ts())}),qs()}catch{}}var Nn=t=>{let[s,n]=w("");return P(()=>{if(!t){n("");return}let a=URL.createObjectURL(t);return n(a),()=>URL.revokeObjectURL(a)},[t]),s},Ns=({blob:t,cls:s=""})=>{let n=Nn(t);return n?e`<img class=${s} src=${n} alt="" />`:e`<span class=${s}></span>`},Ct=(t,s={weekday:"long",day:"numeric",month:"long"})=>V(t,s),pt=()=>B();function Eo(t){let s=ot(null);return[e`<input ref=${s} type="file" accept="image/*" hidden onChange=${a=>{let o=a.target.files?.[0];a.target.value="",o&&t(o)}} />`,()=>s.current?.click()]}async function To(t,s){try{await Do(t,s),D(15),F(t===pt()?"Today’s photo saved":`Saved for ${Ct(t,{day:"numeric",month:"short"})}`)}catch{F("Couldn’t save that photo. Try another one")}}function In(){let t=Os();if(!Rn())return null;let s=t?.find(a=>a.day===pt()),n=t?.length||0;return e`<button class="card dayone-card tap" onClick=${Fo}>
    ${s?e`<${Ns} blob=${s.thumb} cls="d1-ic" />`:e`<span class="row-ic tinted d1-ic" style="--c:#AEB6C6">${g.camera()}</span>`}
    <span class="cc-main"><b>Day One</b>
      <span>${s?`Today’s photo saved · ${n} ${n===1?"day":"days"} so far`:"Add today’s photo, seen through your eyes"}</span></span>
    <span class="row-chev">${g.chevron()}</span>
  </button>`}function Fo(){D(8),q(t=>e`<${xo} close=${t} />`,{tall:!0})}function xo({close:t}){let s=Os(),n=ot(pt()),[a,o]=Eo(l=>To(n.current,l)),r=Object.fromEntries((s||[]).map(l=>[l.day,l])),i=r[pt()],c=new Date().getFullYear(),h=(s||[]).filter(l=>l.day.startsWith(String(c))).length,d=l=>{n.current=l,o()},u=new Date().getMonth(),b=[...new Set([u,...(s||[]).filter(l=>l.day.startsWith(String(c))).map(l=>+l.day.slice(5,7)-1)])].sort((l,p)=>p-l);return e`
    <${T} title="Day One" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body d1">
      ${a}
      <p class="d1-lede">Your year, seen through your eyes.</p>
      <p class="d1-sub">One photo a day: your walk, the gym, a sunrise. Photos from smart glasses work too, once they’re in your camera roll.</p>
      ${i?e`<div class="d1-today"><${Ns} blob=${i.thumb} cls="d1-today-img" />
          <div><b>Today</b><span>${Ct(pt())}</span>
            <div class="d1-today-btns"><button class="link sm b" onClick=${()=>d(pt())}>Replace</button><button class="link sm" onClick=${()=>Ln(pt())}>View</button></div></div></div>`:e`<button class="btn btn-primary block big" onClick=${()=>d(pt())}>${g.camera()} Add Today’s Photo</button>`}
      <button class="btn btn-tinted block" disabled=${h<3} onClick=${()=>Ro(c)}>Make Time-Lapse</button>
      ${h<3&&e`<p class="d1-note">Add photos on ${3-h} more ${3-h===1?"day":"days"} to make your first time-lapse.</p>`}
      ${b.map(l=>e`<${qo} key=${l} year=${c} month=${l} byDay=${r} onAdd=${d} />`)}
      <p class="d1-foot">Photos stay on this phone only. They aren’t uploaded to Renuvia or included in backups, and removing Renuvia from your phone removes them.</p>
    </div>`}function qo({year:t,month:s,byDay:n,onAdd:a}){let o=new Date(t,s,1),r=new Date(t,s+1,0).getDate(),i=(o.getDay()+6)%7,c=pt();return e`<section class="d1-month">
    <h3>${o.toLocaleDateString("en-GB",{month:"long"})}</h3>
    <div class="d1-grid">
      ${["M","T","W","T","F","S","S"].map((h,d)=>e`<span class="d1-wd" key=${`w${d}`}>${h}</span>`)}
      ${[...Array(i)].map((h,d)=>e`<span key=${`l${d}`}></span>`)}
      ${[...Array(r)].map((h,d)=>{let u=B(new Date(t,s,d+1)),b=n[u],l=u>c;return b?e`<button class="d1-day has" key=${u} aria-label=${Ct(u)} onClick=${()=>Ln(u)}><${Ns} blob=${b.thumb} /></button>`:e`<button class="d1-day ${u===c?"today":""}" key=${u} disabled=${l} aria-label=${`Add a photo for ${Ct(u)}`} onClick=${()=>a(u)}>${d+1}</button>`})}
    </div>
  </section>`}function Ln(t){q(s=>e`<${Oo} day=${t} close=${s} />`,{tall:!0})}function Oo({day:t,close:s}){let[n,a]=w(null);P(()=>{On(t).then(a).catch(()=>{})},[t]);let o=Nn(n?.blob),r=()=>st({title:"Remove this photo?",text:`The photo for ${Ct(t)} will be removed from this phone.`,confirm:"Remove Photo",onConfirm:async()=>{await Mo(t),s(),F("Photo removed")}});return e`
    <${T} title=${Ct(t,{day:"numeric",month:"long"})} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body d1-photo">
      ${o?e`<img src=${o} alt=${`Your photo for ${Ct(t)}`} />`:e`<div class="d1-photo-wait"></div>`}
      <button class="btn btn-plain danger block" onClick=${r}>Remove Photo</button>
    </div>`}var Bt=1080,Q=1920;function Ro(t){q(s=>e`<${Lo} year=${t} close=${s} />`,{tall:!0})}var Pn=()=>typeof MediaRecorder>"u"?"":["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"].find(t=>MediaRecorder.isTypeSupported?.(t))||"",No=()=>!!Pn()&&!!HTMLCanvasElement.prototype.captureStream,Bn=t=>Math.min(.6,Math.max(.15,25/Math.max(1,t)));function Io(t,s){let n=new Date(s,0,1).getTime(),a=[...t.quits||[]].sort((o,r)=>R(r)-R(o))[0];return{days:a?Math.floor(R(a)/864e5):null,label:a?`days ${a.label.toLowerCase()} free`:"",workouts:(t.fitness?.workouts||[]).filter(o=>o.start>=n).length,beaten:(t.cravings||[]).filter(o=>o.beaten&&o.t>=n).length}}function Lo({year:t,close:s}){let[n,a]=w("ready"),[o,r]=w(0),[i,c]=w(null),h=ot(null),d=ot(!1),b=(Os()||[]).filter(y=>y.day.startsWith(String(t))),l=Math.round(2.2+b.length*Bn(b.length)+3);P(()=>()=>{d.current=!0,Ds(!1),i?.url&&URL.revokeObjectURL(i.url)},[]);let p=async()=>{D(12),a("making"),r(0),d.current=!1,Ds(!0);try{let y=await Po(h.current,b.map(f=>f.day),Io(N(),t),t,r,()=>d.current);if(!y)return;c({...y,url:URL.createObjectURL(y.blob)}),a("done"),D([20,40,30])}catch(y){console.warn(y),a("failed")}finally{Ds(!1)}},$=()=>`renuvia-day-one-${t}.${i.type.includes("mp4")?"mp4":"webm"}`,C=async()=>{D(8);let y=new File([i.blob],$(),{type:i.type.split(";")[0]});if(navigator.canShare?.({files:[y]})){try{await navigator.share({files:[y],title:"My year, seen through my eyes"})}catch{}return}Object.assign(document.createElement("a"),{href:i.url,download:$()}).click()};return e`
    <${T} title="Time-lapse" right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body d1-tl">
      <div class="d1-tl-stage"><canvas ref=${h} width=${Bt} height=${Q} class=${n==="done"?"hidden":""}></canvas>
        ${n==="done"&&e`<video src=${i.url} controls playsinline autoplay muted loop></video>`}</div>
      ${n==="ready"&&e`
        <p class="d1-tl-t">${b.length} days in ${t} · about ${l} seconds</p>
        ${No()?e`<button class="btn btn-primary block big" onClick=${p}>Make My Time-Lapse</button>
          <p class="d1-note">Keep Renuvia open while it’s made. It takes about as long as the video.</p>`:e`<p class="d1-note">This browser can’t make videos. Try it in Safari on your iPhone.</p>`}`}
      ${n==="making"&&e`<div class="d1-prog"><i style=${`width:${Math.round(o*100)}%`}></i></div><p class="d1-note">Making your time-lapse… ${Math.round(o*100)}%</p>`}
      ${n==="done"&&e`<button class="btn btn-primary block big" onClick=${C}>${g.share()} Share or Save</button>`}
      ${n==="failed"&&e`<p class="d1-note">Something went wrong making the video. Try again.</p><button class="btn btn-tinted block" onClick=${p}>Try Again</button>`}
    </div>`}async function Po(t,s,n,a,o,r){let i=t.getContext("2d"),c=Bn(s.length),h=2.2,u=h+s.length*c+3,b=Pn(),l=t.captureStream(30),p=new MediaRecorder(l,{mimeType:b,videoBitsPerSecond:8e6}),$=[];p.ondataavailable=m=>{m.data?.size&&$.push(m.data)};let C=new Promise(m=>{p.onstop=m}),y=new Map,f=async m=>{if(m<0||m>=s.length||y.has(m))return;y.set(m,null);let M=await On(s[m]);M?.blob&&y.set(m,await createImageBitmap(M.blob))};for(let m=0;m<6;m++)await f(m);let k=()=>{let m=i.createLinearGradient(0,0,0,Q);m.addColorStop(0,"#0d1a33"),m.addColorStop(1,"#04060b"),i.fillStyle=m,i.fillRect(0,0,Bt,Q)},v=(m,M,W,K=700,j="#fff",Z=0)=>{i.fillStyle=j,i.font=`${K} ${W}px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif`,i.textAlign="center","letterSpacing"in i&&(i.letterSpacing=`${Z}px`),i.fillText(m,Bt/2,M),"letterSpacing"in i&&(i.letterSpacing="0px")},S=(m,M=1)=>{i.globalAlpha=M,v("RENUVIA",m,40,700,"rgba(255,255,255,0.9)",14),i.globalAlpha=1},A=(m,M)=>{let W=Math.max(Bt/m.width,Q/m.height)*M,K=m.width*W,j=m.height*W;i.drawImage(m,(Bt-K)/2,(Q-j)/2,K,j)},O=m=>{let M=i.createLinearGradient(0,Q-420,0,Q);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(1,"rgba(0,0,0,0.55)"),i.fillStyle=M,i.fillRect(0,Q-420,Bt,420),i.textAlign="left",i.fillStyle="#fff",i.font='700 64px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif',i.fillText(new Date(`${s[m]}T12:00:00`).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),80,Q-150),i.font='500 40px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif',i.fillStyle="rgba(255,255,255,0.75)",i.fillText(`Day ${m+1}`,80,Q-92)},H=m=>{if(m<h){k();let Z=Math.min(1,m/.6);i.globalAlpha=Z,v("Your year,",Q/2-40,104),v("seen through your eyes.",Q/2+80,72,600,"rgba(255,255,255,0.85)"),i.globalAlpha=1,S(Q-160,Z),v(String(a),200,44,600,"rgba(255,255,255,0.6)");return}let M=m-h,W=Math.floor(M/c);if(W<s.length){let Z=y.get(W),Wt=(M-W*c)/c;Z&&(k(),A(Z,1.04-.04*Wt)),O(W),S(200,.85);return}let K=m-h-s.length*c;k(),i.globalAlpha=Math.min(1,K/.5),v(`${s.length} ${s.length===1?"day":"days"}`,Q/2-260,120),v("seen through your eyes",Q/2-170,52,600,"rgba(255,255,255,0.8)");let j=Q/2;n.days!=null&&(v(String(n.days),j,96),v(n.label,j+62,44,500,"rgba(255,255,255,0.7)"),j+=200),n.workouts&&(v(String(n.workouts),j,96),v(n.workouts===1?"workout":"workouts",j+62,44,500,"rgba(255,255,255,0.7)"),j+=200),S(Q-200),v("Turn intentions into transformation.",Q-130,36,500,"rgba(255,255,255,0.6)"),i.globalAlpha=1};H(0),p.start(500);let X=performance.now();return await new Promise(m=>{let M=()=>{if(r()){m();return}let W=(performance.now()-X)/1e3;if(W>=u){m();return}let K=Math.floor((W-h)/c);for(let j=Math.max(0,K);j<K+6;j++)f(j);for(let[j,Z]of y)j<K-1&&Z&&(Z.close?.(),y.delete(j));H(W),o(W/u),requestAnimationFrame(M)};requestAnimationFrame(M)}),p.stop(),await C,l.getTracks().forEach(m=>m.stop()),y.forEach(m=>m?.close?.()),r()?null:(o(1),{blob:new Blob($,{type:b}),type:b})}var Bo=ut(()=>import("./c-V2FVIPID.js"),"startWorkout"),Wo=ut(()=>import("./c-V2FVIPID.js"),"openLogger");function Is(t){let s=Date.now(),n=Math.min(...t.map(a=>R(a,s)/U));ge(be(t,n,t.reduce((a,o)=>a+at(o,R(o,s)),0)))}function jo(t){let s=Date.now(),n=o=>Math.floor(R(o,s)/U),a=Math.floor(Math.min(...t.map(o=>R(o,s)))/U);q(o=>e`<${T} title="Share a streak" right=${e`<button class="link b" onClick=${o}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>e`<button class="row tap" key=${r.id} onClick=${()=>{o(),setTimeout(()=>Is([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${Ot} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${n(r)} day${n(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${g.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{o(),setTimeout(()=>Is(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${g.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${a} day${a===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${g.chevron()}</span></button>
      </div>
    </div>`)}function Wn({s:t,go:s}){let n=t.fitness||{},a=n.active,o=b=>Math.max(0,...(n.workouts||[]).filter(l=>l.rid===b.id).map(l=>l.start)),r=[...n.routines||[]].sort((b,l)=>o(b)-o(l))[0],i=(n.workouts||[]).some(b=>B(new Date(b.start))===B()),[c,h,d,u]=a?[a.name,"Workout in progress","Resume",Wo]:i?["Trained today",r?`Next up: ${r.name}`:"Nice work","Open",()=>s("fitness")]:r?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>Bo(r)]:["Start training","Pick a starter plan or log a workout","Go",()=>s("fitness")];return e`<button class="card fx-home tap ${a?"live":""}" onClick=${u}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${i&&!a?g.check():g.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}var jn=new Set;function _r({s:t,go:s}){let n=J(6e4),a=B(),o=t.checkins[a],r=t.quits.reduce((S,A)=>S+(A.monthly||0),0),i=new Date(n).getHours(),c=i<5?"Up late":i<12?"Good morning":i<18?"Good afternoon":"Good evening",h=t.goals.filter(S=>S.type==="habit"),d=t.quits.length>0,u=d&&t.quits.every(S=>S.start===t.quits[0].start),[b,l]=w(null),p=t.quits.find(S=>S.id===b)||t.quits[0],$=p?R(p,n)/U:0,C=Math.ceil((xt-n)/U),y=t.quits.filter(S=>rt(S)),f=t.quits.filter(S=>R(S,n)>0),k=()=>{D(),f.length===1?Is(f):jo(f)},v=()=>Promise.all([Promise.resolve(nt()).catch(()=>{}),Rt(),ct()]);return e`<${Ut} title="RENUVIA" brand eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${ie} titleRight=${e`<${gn} />`} onRefresh=${v}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>s("profile")}><${kt} a=${t.social?.avatar} name=${he()} size=${36} /></button><span>${c}${he()?`, ${he()}`:""}.</span></p>
    <${Ga} />

    ${!d&&e`<section class="group first"><h2 class="group-h">Training</h2><${Wn} s=${t} go=${s} /></section>`}

    <section class="group ${d?"first":""}">
      ${f.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${k}>${g.share()} Share</button></div>`:e`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?e`<div class="stack">
        ${t.quits.map(S=>e`<${Ho} key=${S.id} q=${S} />`)}
        ${t.quits.length<At.length&&e`<${_o} />`}
      </div>`:e`<button class="card add-first tap" onClick=${ee}>
        <span class="row-ic" style="background:#3B9BFF">${g.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>s("checkin")}>
        ${o&&o.mood?e`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${g.check()}</span>
          <span class="cc-main"><b>Checked in · feeling ${Mt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(S=>`${S.label} craving ${o[S.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${g.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${g.chevron()}</span>
      </button>
      ${d&&e`<div class="mt8"><${Wn} s=${t} go=${s} /></div>`}
      ${h.length>0&&e`<div class="card list mt8">
        ${h.map(S=>e`<${Uo} key=${S.id} g=${S} />`)}
      </div>`}
      <div class="mt8"><${In} /></div>
    </section>

    ${y.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${y.map(S=>{let A=R(S,n)/36e5,O=Da(S,A);return e`<button class="row tap body-row" onClick=${()=>ae(S.id)}>
            <span class="row-ic tinted" style="--c:${S.color}" title=${O.current?O.current.area:"Getting started"}><${Ta} area=${O.current?O.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${O.current?O.current.title:"Just getting started"}</span>
              <span class="row-sub">${O.current?O.current.text:"Your first changes start within hours."}</span>
              ${O.next&&e`<span class="row-next">Next: ${O.next.title.toLowerCase()} in ${ft(O.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${g.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${d&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ye}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${mt} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>As()}>
          <span class="row-ic tinted" style="--c:#30D158">${g.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ve}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${g.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${zt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(n/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${zt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${d&&e`<${tn} s=${t} />`}

    <${Fa} s=${t} />

    ${d&&e`<${En} s=${t} />`}

    <${Va} />

    ${d&&e`<${Yo} s=${t} monthly=${r} now=${n} />`}

    ${d&&e`<${Tn} s=${t} />`}

    ${d&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!u&&e`<${z} small options=${t.quits.map(S=>({value:S.id,label:S.label}))} value=${p.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${Yt.map((S,A)=>{let O=$>=S.days,H=!O&&(A===0||$>=Yt[A-1].days);return e`<div class="badge ${O?"got":""} ${H?"next":""}">
            <div class="badge-medal">${O?g.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${O?"Earned":`in ${ft(S.days-$)}`}</div>
          </div>`})}
      </div>
      ${u&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${C>0?e`
      <button class="card ny-card tap" onClick=${Te}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${C} day${C===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${Ae}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function Yo({s:t,monthly:s,now:n}){let a=Fn(t,n);if(!(s>0)&&!a.perDay)return null;let o=a.hours>=10?Math.round(a.hours):a.hours.toFixed(1),r=t.quits.filter(c=>c.monthly>0),i=r.length>0&&r.every(c=>c.costPer==="week");return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${s>0&&e`<button class="wb-col tap" onClick=${xe}>
          <span class="kicker">${g.pound()} Money</span>
          <${Go} quits=${t.quits} />
          <span class="mc-sub">${i?`${_(s/Xs,0)} a week`:`${_(s,0)} a month`} · ${_(s*12,0)} a year</span>
        </button>`}
        ${a.perDay>0&&e`<button class="wb-col tap" onClick=${qn}>
          <span class="kicker">${g.clock()} Time</span>
          <div class="mc-big">${o}<small> hrs</small></div>
          <span class="mc-sub">About ${xn(a.perDay)} a day</span>
        </button>`}
      </div>
      ${s>0&&e`<button class="wb-wish tap" onClick=${xe}><${Ko} s=${t} /></button>`}
    </div>
  </section>`}function Go({quits:t}){let s=J(1e3);return e`<div class="mc-big">${_(t.reduce((n,a)=>n+at(a,R(a,s)),0))}</div>`}function _o(){return e`<button class="card quit-card qc-add tap" onClick=${ee} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${g.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${g.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function Ho({q:t}){let s=J(1e3),n=tt(t).getTime();if(n>s){let{d:b,h:l,m:p}=Be(n-s);return e`<button class="card quit-card tap" onClick=${()=>se(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Ot} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${b}</b><small>${b===1?"day":"days"}</small></span><span><b>${it(l)}</b><small>hrs</small></span><span><b>${it(p)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${tt(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let a=R(t,s),{d:o,h:r,m:i,s:c}=Be(a),h=a/U,d=$e(h),u=!!d.prev&&h-d.prev.days<1&&!jn.has(`${t.id}:${d.prev.days}`);return u&&jn.add(`${t.id}:${d.prev.days}`),e`<button class="card quit-card tap" onClick=${()=>se(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Ot} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${_(at(t,a))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${o}</b><small>${o===1?"day":"days"}</small></span>
        <span><b>${it(r)}</b><small>hrs</small></span>
        <span><b>${it(i)}</b><small>min</small></span>
        <span class="qc-sec"><b>${it(c)}</b><small>sec</small></span>
      </div>
      <${wt} pct=${d.pct} size=${70} stroke=${8} color=${t.color} live className=${u?"ring-burst":""}>
        ${d.next?e`<span class="ring-txt" aria-label=${`Next milestone ${Ve[d.next.days]}, ${Je(d.next.days-h)} to go`}><small>next</small><b>${Ve[d.next.days]}</b><small>in ${Je(d.next.days-h)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${ft(d.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Uo({g:t}){let s=(t.ticks||[]).includes(B()),n=Tt(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${mt} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:me(t)}</span></span>
    <button class="tick ${s?"on":""}" style="--c:${t.color}" aria-pressed=${s} aria-label=${`Mark ${t.name} done today`}
      onClick=${a=>{a.stopPropagation(),qt(t.id)}}>${g.check()}</button>
  </div>`}var qe=(t,s=Date.now())=>t.quits.reduce((n,a)=>n+at(a,R(a,s)),0);function Ko({s:t}){let s=J(6e4),n=qe(t,s),a=[...t.wishlist].sort((i,c)=>i.price-c.price);if(!a.length)return e`<div class="wish-line add"><span class="wish-ic">${g.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let o=a.filter(i=>i.price<=n),r=a.find(i=>i.price>n);return e`<div class="wish-line">
    ${o.length>0&&e`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${r&&e`<div class="wl-next"><span>Next: ${r.emoji} ${r.name}</span><b>${Math.floor(n/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/r.price*100)}%"></i></div>`}
  </div>`}function xe(){q(t=>e`<${zo} close=${t} />`,{tall:!0})}function zo({close:t}){let s=N(),n=J(1e3),a=qe(s,n),[o,r]=w("🎁"),[i,c]=w(""),[h,d]=w(""),u=[...s.wishlist].sort(($,C)=>$.price-C.price),b=new Set(s.wishlist.map($=>$.name.toLowerCase())),l=$=>{D(10),Y(C=>{C.wishlist.push({id:$t(),emoji:$.emoji||"🎁",name:$.name.trim().slice(0,40),price:+$.price})})},p=i.trim()&&parseFloat(h)>0;return e`
    <${T} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${_(a)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${u.length===0&&e`<${ue} icon=${g.gift()} color="#FFD60A" title="Nothing to save for yet" text="Pick something below, or add your own, and see how close your savings get you." />`}
      ${u.length>0&&e`<${E} header="Saving for">
        ${u.map($=>{let C=Math.min(1,a/$.price);return e`<div class="row wish-row" key=${$.id}>
            <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
            <span class="row-main"><span class="row-title">${$.name}</span>
              <span class="row-sub">${C>=1?"✓ You could buy this now":`${_($.price-a,0)} to go · ${Math.floor(C*100)}%`}</span>
              <span class="wl-bar"><i style="width:${C*100}%;${C>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${_($.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${$.name}`} onClick=${()=>Y(y=>{y.wishlist=y.wishlist.filter(f=>f.id!==$.id)})}>${g.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${o} onInput=${$=>r($.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${i} onInput=${$=>c($.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${$=>d($.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!p} onClick=${()=>{l({emoji:o,name:i,price:parseFloat(h)}),c(""),d(""),r("🎁")}}>Add</button>
        </div>
      <//>
      ${Re.some($=>!b.has($.name.toLowerCase()))&&e`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Re.filter($=>!b.has($.name.toLowerCase())).map($=>e`<button class="row tap" key=${$.name} onClick=${()=>l($)}>
          <span class="row-ic" style="background:var(--fill-2)">${$.emoji}</span>
          <span class="row-main"><span class="row-title">${$.name}</span></span>
          <span class="row-detail">${_($.price,0)}</span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var Qo=ut(()=>import("./c-4QGTFAXB.js"),"openAdmin"),Vo=ut(()=>import("./c-BBVIVQG2.js"),"openPrivacy"),Jo=ut(()=>import("./c-Q7RUPUT6.js"),"openCredits"),x={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function Xo(){let[t,s]=w(sn());P(()=>an(s),[]),J(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(r=>{let i=Math.round((Date.now()-r)/6e4);return i<1?"just now":i<60?`${i} min ago`:`${Math.round(i/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:g.refresh,synced:g.cloud,offline:g.wifiOff,error:g.alert,idle:g.cloud}[t.state]();return e`<${I} icon=${o} tint=${t.state==="error"?x.danger:x.settings} title="Account sync" sub=${a} onClick=${()=>{D(),nt()}} />`}function Yn(){let[t,s]=w(N());return P(()=>ht(n=>s(n)),[]),t}var Zo=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function ti({s:t}){let s=J(6e4),n=t.quits.filter(i=>tt(i).getTime()<=s),a=n.length?Math.max(...n.map(i=>Math.floor(R(i,s)/864e5))):0,o=qe(t,s),r=na(t);return e`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${_(o,0)}</b><span>saved</span></div>
    <div><b>${r}</b><span>check-in streak</span></div>
  </div>`}function ei({s:t}){let s=Array.from({length:7},(i,c)=>{let h=dt(new Date,c-6);return{d:h,mood:t.checkins[B(h)]?.mood||0}}),n=s.map(i=>i.mood).filter(Boolean),a=n.length?Mt[Math.round(n.reduce((i,c)=>i+c,0)/n.length)-1]:null,o=t.cravings.filter(i=>i.beaten&&i.t>Date.now()-7*864e5).length,r=[o&&`${o} ${o===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return e`<button class="card prog-card tap" onClick=${Ae} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${g.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${s.map(({d:i,mood:c},h)=>e`<div key=${h} class="pc-day ${h===6?"today":""}">
      <small>${i.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${c?"has":""} style=${c?`--c:${Hs[c-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function ml({s:t}){let[s,n]=w(0),a=async()=>{await Promise.all([Promise.resolve(nt()).catch(()=>{}),pa().catch(()=>{}),Rt(),ct()]),n(y=>y+1)},o=t.profile,r=et()?.user||{},i=Et(o),c=le(i,o.heightCm),h=je(c),d=t.quits.filter(y=>rt(y)),u=Qa(),b=J(6e4),l=Kt(),p=te(),$=[...new Set(p.items.filter(y=>y.kind==="cheer"&&y.data?.kind==="water"&&b-y.at<7*864e5).map(y=>y.who.firstName))],C=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${pi}>${g.gear()}</button>`;return e`<${Ut} title="Profile" titleRight=${C} onRefresh=${a}>
    <${Ka} key=${s} s=${t} />
    ${t.quits.length>0&&e`<${ti} s=${t} />`}
    <section class="group"><${Ua} s=${t} waterers=${$} /></section>
    <section class="group"><${ei} s=${t} /></section>
    <section class="group"><${Ha} earned=${_a(t,b)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>za("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${x.social}`}>${g.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${t.quits.map(y=>{let f=tt(y).getTime(),k=Math.floor((b-f)/864e5);return e`<${I} key=${y.id} icon=${e`<${Ot} q=${y} />`} tint=${y.color} title=${y.label}
          detail=${f>b?"Quit day soon":Zo(k,"day")} chevron onClick=${()=>se(y.id)} />`})}
      ${t.quits.length<At.length&&e`<${I} icon=${g.plus()} tint=${x.tools} title="Add something to quit" chevron onClick=${ee} />`}
    <//>

    <${E} header="Staying quit">
      <${I} icon=${g.heart()} tint=${x.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${zt} />
      <${I} icon=${g.mail()} tint=${x.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${xa} />
      <${I} icon=${g.calendar()} tint=${x.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(y=>!y.outcome&&y.date>=B()).length||"Add"} chevron onClick=${ve} />
      ${t.quits.some(y=>y.monthly>0)&&e`<${I} icon=${g.gift()} tint=${x.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${xe} />`}
    <//>

    <${E} header="Health">
      ${d.length>0&&e`<${I} icon=${g.pulse()} tint=${x.health} title="Recovery timeline" chevron onClick=${()=>ae(d[0].id)} />`}
      <${I} icon=${g.person()} tint=${x.health} title="Body" chevron onClick=${ai}
        detail=${e`<span class="body-detail">${i?`${i.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${h.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${I} icon=${g.users()} tint=${x.social} title="Buddies" detail=${u.loaded?u.incoming.length?`${u.incoming.length} new`:u.buddies.length||"Add":""} chevron onClick=${Ja} />    <//>


    <${E} header="Settings">
      <${I} icon=${g.bell()} tint=${x.settings} title="Notifications" detail=${ts()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${oi} />
      <${I} icon=${g.shield()} tint=${x.settings} title="Your data & privacy" chevron onClick=${ri} />
      <${I} icon=${g.compass()} tint=${x.settings} title="Show the tour again" chevron onClick=${An} />
      ${r.isAdmin&&e`<${I} icon=${g.sliders()} tint=${x.settings} title="Admin" chevron onClick=${Qo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${ie}</span>
      <${si} />
    </div>
  <//>`}function si(){let t=navigator.serviceWorker,[s,n]=w(!!t?.controller),[a,o]=w(""),[r,i]=w(!1);P(()=>{if(!t)return;let u=()=>{n(!!t.controller);try{t.controller?.postMessage("version")}catch{}},b=l=>{l.data?.swVersion&&o(String(l.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return t.addEventListener("message",b),t.addEventListener("controllerchange",u),u(),()=>{t.removeEventListener("message",b),t.removeEventListener("controllerchange",u)}},[]);let c="renuvia-v125".replace(/^(?:novum|renuvia)-v/,""),h=async()=>{if(!(r||!window.__novumCheckUpdate)){D(),i(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{i(!1)}}},d=s?a&&a!==c?`Offline copy ${a}`:"Offline copy ready":"Offline copy not running";return e`<button class="tiny app-status" onClick=${h}>Version ${c} · ${d}<br />${r?"Checking…":"Tap to check for updates"}</button>`}function ai(){q(t=>e`<${ni} close=${t} />`,{tall:!0})}function ni({close:t}){let n=Yn().profile,a=Et(n),o=le(a,n.heightCm),r=je(o),i=We(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return e`
    <${T} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${I} icon=${g.ruler()} tint=${x.health} title="Age and height" detail=${`${i??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${di} />
        <${I} icon=${g.scale()} tint=${x.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${ks} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${r.tone}">${r.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function oi(){q(t=>e`<${ii} close=${t} />`,{tall:!0})}function ii({close:t}){let s=Yn();return e`
    <${T} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Ai} s=${s} header=${null} /></div>`}function ri(){q(t=>e`<${li} close=${t} />`,{tall:!0})}function li({close:t}){let s=ot(),n=async a=>{let o=a.target.files[0];if(a.target.value="",!o)return;let r=await o.text(),i="";try{let c=JSON.parse(r);i=c.exportedAt?` from ${V(new Date(c.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}st({title:"Restore backup",text:`Replace everything in your account with the backup${i}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{Js(r),F("Backup restored")}catch(c){F(c.message)}}})};return e`
    <${T} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${Xo} />
        <${I} icon=${g.doc()} tint=${x.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Vo} />
        <${I} icon=${g.star()} tint=${x.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${Jo} />
      <//>
      <${E} header="Backups">
        <${I} icon=${g.share()} tint=${x.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${ci} />
        <${I} icon=${g.download()} tint=${x.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>s.current.click()} />
        <input type="file" accept="application/json,.json" ref=${s} onChange=${n} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${I} icon=${g.undo()} tint=${x.danger} title="Start over" danger onClick=${()=>st({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{Ht(),Rs(),re(Qs()),F("Fresh start")}})} />
      <//>
    </div>`}async function ci(){let t=et()?.user||{},s=Vs({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`renuvia-backup-${B()}.json`,a=new File([s],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[a]})){await navigator.share({files:[a],title:"Renuvia backup"});return}}catch(r){if(r.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),F("Backup saved")}function di(){q(t=>e`<${ui} close=${t} />`)}function ui({close:t}){let s=N().profile,[n,a]=w(s.dob||""),[o,r]=w(s.heightCm?String(s.heightCm):""),i=/^\d{4}-\d{2}-\d{2}$/.test(n)&&Ks(n)<new Date,c=i&&+o>=100&&+o<=250,h=async()=>{if(n!==s.dob)try{await de({dob:n})}catch(d){F(d.message);return}Y(d=>{d.profile.dob=n,d.profile.heightCm=Math.round(+o)}),D(12),t()};return e`
    <${T} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?`${We({dob:n})} years old`:""}>
        <${G} label="Date of birth"><input type="date" max=${B()} value=${n} onInput=${d=>a(d.target.value)} /><//>
        <${G} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${d=>r(d.target.value)} /><//>
      <//>
    </div>`}function pi(){q(t=>e`<${$i} close=${t} />`,{tall:!0})}function $i({close:t}){let s=et()?.user||{},[n,a]=w({firstName:s.firstName||"",lastName:s.lastName||"",username:s.username||""}),[o,r]=w(null),[i,c]=w(!1),h=Object.keys(n).some(l=>n[l].trim()!==(s[l]||"")),d=l=>p=>a({...n,[l]:p.target.value}),u=async()=>{c(!0),r(null);let l=Object.fromEntries(Object.keys(n).filter(p=>n[p].trim()!==(s[p]||"")).map(p=>[p,n[p].trim()]));try{await de(l),D(15),F("Account updated"),r(null)}catch(p){r({err:p.message})}c(!1)},b=()=>st({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await hi()}});return e`
    <${T} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!h||i} onClick=${u}>${i?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${o?.err?e`<span class="err">${o.err}</span>`:`Member since ${s.createdAt?V(new Date(s.createdAt)):"–"}`}>
        <${G} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${l=>a({...n,firstName:ze(l.target.value)})} /><//>
        <${G} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${l=>a({...n,lastName:ze(l.target.value)})} /><//>
        <${G} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${d("username")} /><//>
        <${I} title="Email" detail=${s.email} chevron onClick=${mi} />
      <//>
      <${E}>
        <${I} icon=${g.key()} tint=${x.settings} title="Change password" chevron onClick=${bi} />
        <${I} icon=${g.phone()} tint=${x.settings} title="Logged-in devices" chevron onClick=${Si} />
        <${I} icon=${g.logout()} tint=${x.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${E} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${I} icon=${g.trash()} tint=${x.danger} title="Delete account" danger onClick=${vi} />
      <//>
    </div>`}async function hi(){let t=et()?.user?.id;try{await on()}catch{}try{await fe()}catch{}es(),Ce(),await ua(),Le({wipe:!0}),t&&ps(t)}function mi(){q(t=>e`<${fi} close=${t} />`)}function fi({close:t}){let[s,n]=w(""),[a,o]=w("email"),[r,i]=w(""),[c,h]=w(0),[d,u]=w(""),[b,l]=w(!1),p=s.trim().toLowerCase(),$=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)&&p!==(et()?.user?.email||"").toLowerCase(),C=async k=>{await de({email:p,emailToken:k}),D(20),F("Email updated"),t()},y=async()=>{l(!0),u("");try{(await ca(p,et()?.user?.firstName)).skipped?await C():(h(Date.now()),o("code"))}catch(k){u(k.message)}l(!1)},f=async(k=r)=>{if(!(b||k.length!==6)){l(!0),u("");try{let v=await da(p,k);await C(v.emailToken)}catch(v){u(v.message),i(""),l(!1)}}};return e`
    <${T} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?e`
        <${E} footer=${d?e`<span class="err">${d}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${G} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${s} onInput=${k=>{u(""),n(k.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!$||b} onClick=${y}>${b?"Sending…":"Send Code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${p}</b>.</p>
        <${ss} value=${r} onChange=${k=>{u(""),i(k)}} onComplete=${f} />
        ${d&&e`<p class="wiz-err">${d}</p>`}
        <button class="btn btn-primary block" disabled=${r.length!==6||b} onClick=${()=>f()}>${b?"Confirming…":"Confirm"}</button>
        <${as} sentAt=${c} onResend=${y} />`}
    </div>`}function bi(){q(t=>e`<${gi} close=${t} />`)}function gi({close:t}){let[s,n]=w(""),[a,o]=w(""),[r,i]=w(""),[c,h]=w(!1),d=s&&a.length>=8,u=async()=>{h(!0),i("");try{await $a(s,a),D(15),F("Password changed"),t()}catch(b){i(b.message)}h(!1)};return e`
    <${T} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!d||c} onClick=${u}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?e`<span class="err">${r}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${G} label="Current"><input type="password" autocomplete="current-password" value=${s} onInput=${b=>n(b.target.value)} /><//>
        <${G} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${b=>o(b.target.value)} /><//>
      <//>
    </div>`}function vi(){q(t=>e`<${yi} close=${t} />`)}function yi({close:t}){let[s,n]=w(""),[a,o]=w(!1),[r,i]=w(""),[c,h]=w(!1),[d,u]=w(null),[b,l]=w(""),[p,$]=w(0),C=ot();P(()=>{d&&setTimeout(()=>C.current?.focus({preventScroll:!0}),350)},[d]);let y=async()=>{let v=et()?.user?.id;es(),Ce(),Ht(),la(null),Le({wipe:!0}),v&&(ps(v),ma(v,null));try{localStorage.removeItem(`novum.push:${v}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},f=async(v=b)=>{if(!c){h(!0),i("");try{try{await fe()}catch{}await ha(s,v),await Rs(),D(20),await y()}catch(S){h(!1),l(""),i(S.message),S.data?.needsCode&&u(d||{emailHint:"your email"})}}},k=async()=>{if(!(c||!s)){h(!0),i("");try{let v=await _e(s);if(v.skipped)return h(!1),f("");u({emailHint:v.emailHint}),$(Date.now()),l("")}catch(v){i(v.message)}h(!1)}};return e`
    <${T} title="Delete account" left=${e`<button class="link" onClick=${d?()=>{u(null),i(""),l("")}:t}>${d?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${d?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${d.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ba} email=${d.emailHint} />
          <${ss} inputRef=${C} value=${b} onChange=${v=>{i(""),l(v)}} />
          <${as} sentAt=${p} onResend=${async()=>{try{await _e(s),$(Date.now()),l(""),F("New code sent")}catch(v){i(v.message)}}} />
          ${r&&e`<p class="auth-err center">${r}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||c} onClick=${()=>f()}>${c?"Deleting…":"Delete My Account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${r?e`<span class="err">${r}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${G} label="Password"><div class="tf-row"><input type=${a?"text":"password"} autocomplete="current-password" value=${s}
            onInput=${v=>{i(""),n(v.target.value)}} onKeyDown=${v=>v.key==="Enter"&&k()} />
            <${Pa} on=${a} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!s||c} onClick=${k}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function ks(){q(t=>e`<${wi} close=${t} />`,{tall:!0})}function wi({close:t}){let s=N(),[n,a]=w(""),[o,r]=w(B()),i=[...s.profile.weights].sort((h,d)=>d.date.localeCompare(h.date)),c=()=>{let h=parseFloat(n);h>20&&h<400&&(D(12),Y(d=>{d.profile.weights=d.profile.weights.filter(u=>u.date!==o),d.profile.weights.push({date:o,kg:h})}),a(""),F("Weight logged"))};return e`
    <${T} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${G} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${Et(s.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${h=>a(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&c()} /><//>
        <${G} label="Date"><input type="date" value=${o} max=${B()} onInput=${h=>r(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log Weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${i.map(h=>e`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${V(h.date)}</span></span>
          <span class="row-detail">BMI ${le(h.kg,s.profile.heightCm).toFixed(1)}</span>
          ${i.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>Y(d=>{d.profile.weights=d.profile.weights.filter(u=>u.date!==h.date)})}>${g.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var ki=t=>{let s=Math.floor((Date.now()-t)/6e4);if(s<2)return"active now";if(s<60)return`${s} min ago`;let n=Math.floor(s/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let a=Math.floor(n/24);return`${a} day${a===1?"":"s"} ago`};function Si(){q(t=>e`<${Ci} close=${t} />`,{tall:!0})}function Ci({close:t}){let[s,n]=w(null),[a,o]=w(""),r=async()=>{o("");try{n(await fa())}catch(d){o(d.message)}};P(()=>{r()},[]);let i=async d=>{D();try{await ba(d.id),F(`Logged out of ${d.device}`),r()}catch(u){F(u.message)}},c=()=>st({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ga(),F("Other devices logged out"),r()}catch(d){F(d.message)}}}),h=s?s.sessions.filter(d=>!d.current).length:0;return e`
    <${T} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${a&&e`<p class="auth-err center">${a}</p>`}
      ${!s&&!a&&e`<${pe} rows=${2} avatar />`}
      ${s&&e`<${E} footer=${s.trusted?`${s.trusted} device${s.trusted===1?" is":"s are"} remembered, so ${s.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${s.sessions.map(d=>e`<div class="row" key=${d.id}>
          <span class="row-ic tinted" style="--c:${d.current?x.health:x.settings}">${/iPhone|Android|iPad/.test(d.device)?g.phone():g.laptop()}</span>
          <span class="row-main"><span class="row-title">${d.device}</span>
            <span class="row-sub">${d.current?"This device":`Last active ${ki(d.lastSeen)}`} · since ${V(new Date(d.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!d.current&&e`<button class="link sm danger" onClick=${()=>i(d)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log Out All Other Devices</button>`}`}
    </div>`}function Ai({s:t,header:s="Notifications"}){let n=t.notifyPrefs,[a,o]=w(Kt()),[r,i]=w(!1),[c,h]=w(""),d=$=>Y(C=>{C.notifyPrefs={...C.notifyPrefs,...$}}),u=ts(),[,b]=w(0);P(()=>{let $=()=>{document.visibilityState==="visible"&&(o(Kt()),b(C=>C+1))};return document.addEventListener("visibilitychange",$),()=>document.removeEventListener("visibilitychange",$)},[]);let l=async $=>{if(!r){h(""),i(!0);try{$?(await La(),F("Notifications on 🔔")):(await fe(),F("Notifications off"))}catch(C){h(C.message)}o(Kt()),i(!1)}},p;return u?Ra()&&!Oa()?p="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":qa()?Na()==="denied"&&!a.enabled?p=Ia("denied"):p="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":p="This browser doesn’t support push notifications.":p="Notifications aren’t set up on the server yet.",e`<${E} header=${s} footer=${c?e`<span class="err">${c}</span>`:p}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${r&&e`<span class="row-sub">Working…</span>`}</span>
      ${u?e`<${lt} on=${a.enabled} label="Notifications" onChange=${l} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${ja()&&e`<${I} icon=${g.phone()} tint=${x.tools} title=${Wa().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ya} />`}
    ${a.enabled&&u&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${lt} on=${n.milestones} label="Milestones" onChange=${$=>d({milestones:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&e`<input type="time" class="time-in" value=${n.checkinAt} onChange=${$=>$.target.value&&d({checkinAt:$.target.value})} />`}
        <${lt} on=${n.checkin} label="Check-in reminder" onChange=${$=>d({checkin:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&e`<input type="time" class="time-in" value=${n.habitsAt} onChange=${$=>$.target.value&&d({habitsAt:$.target.value})} />`}
        <${lt} on=${n.habits} label="Habit nudges" onChange=${$=>d({habits:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&e`<input type="time" class="time-in" value=${n.recapAt} onChange=${$=>$.target.value&&d({recapAt:$.target.value})} />`}
        <${lt} on=${n.recap} label="Weekly recap" onChange=${$=>d({recap:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${lt} on=${n.buddies} label="Buddy notifications" onChange=${$=>d({buddies:$})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${g.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${lt} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${$=>d({nudges:$})} />
      </div>`}
  <//>`}export{Mi as a,Ce as b,Ae as c,_i as d,Hi as e,te as f,Ui as g,Cn as h,Vi as i,ml as j,or as k,Ss as l,_r as m};
