import{a as es,b as Oa,c as Ra,d as Na,e as Ia,f as La,g as Kt,i as Ba,j as fe,l as ss,m as Ya,n as ja,r as Ga,t as _a}from"./c-QCENIVW6.js";import{b as qa,c as xa,d as ve,e as en,f as ye,g as zt}from"./c-72K6SMCX.js";import{f as Za}from"./c-DFOVKB5F.js";import{d as tn}from"./c-3GIWPIM2.js";import{a as os,e as Ha,g as Ua,h as Ka,i as Ct,m as za,n as Qa,o as is,p as Nt,q as Va,u as Ja,v as Xa}from"./c-DR3TP7S6.js";import{d as be,i as ge}from"./c-ZHAG6FVI.js";import{c as Pa,d as as,e as ns,f as Wa}from"./c-WIBI566G.js";import{a as U,b as it,c as Ot,d as ft,e as Je,f as Xe,g as $e,h as he,i as Ma,j as Ze,k as me,l as Rt,m as st,n as ts,p as Ea,q as Ta,t as bt,u as Fa}from"./c-AN22LMYZ.js";import{A as ba,B as ga,C as va,F as Ue,H as ya,X as Ke,aa as wa,ba as ka,c as et,ca as Sa,d as ca,f as _e,fa as ze,j as da,k as ua,q as pa,r as $a,s as de,t as ha,u as He,v as ma,z as fa}from"./c-HMICKZE2.js";import{a as Da,b as xt,c as mt}from"./c-7FF4CQ5E.js";import{$ as Xs,A as Ks,Aa as Qe,Ba as D,Ca as J,Da as g,F as Le,Fa as kt,G as yt,Ga as Ca,H as P,Ha as O,I as zs,Ia as St,J as _t,K as Ht,Ka as T,L as dt,La as Ut,Ma as z,N as Qs,Na as lt,O as V,Oa as E,P as _,Pa as I,Q as $t,Qa as G,R as Vs,Ra as Ve,S as N,Sa as Aa,T as ht,Ta as ue,Ua as F,V as Be,Va as pe,W as j,X as re,Xa as ut,_ as Js,aa as tt,b as k,ba as x,c as B,ca as Zs,d as Bs,da as Pe,e as ot,ea as ta,f as e,fa as ea,ga as at,h as ie,ha as We,i as Gt,ia as sa,j as Mt,ja as aa,k as Ps,ka as na,l as Ws,m as rt,ma as oa,n as Et,o as Ys,oa as Ft,p as js,pa as Ye,q as Gs,qa as le,r as _s,ra as je,s as Hs,sa as ce,ta as qt,ua as ia,v as Tt,va as ra,w as Ne,wa as wt,x as Us,xa as la,y as Ie,za as Ge}from"./c-NYFOZZJ6.js";var ds=t=>`novum.sync:${t}`,cs=new Set,Qt={state:"idle",at:0,error:""},It=null,Se=null,rs=!1,we=!1,ke=null,us=()=>{try{return JSON.parse(localStorage.getItem(ds(It)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},ps=t=>{try{localStorage.setItem(ds(It),JSON.stringify(t))}catch{}},ls=t=>{Qt={...Qt,...t},cs.forEach(s=>s(Qt))},an=()=>Qt,nn=t=>(cs.add(t),()=>cs.delete(t));async function sn(t){let s=await _e("PUT","/data",{data:N(),baseVersion:t.version});ps({version:s.version,dirty:!1})}async function nt(){if(!(!It||!et())){if(rs){we=!0;return}rs=!0,ls({state:"syncing"});try{let t=us(),s=await _e("GET","/data");if(s.version>t.version){let n=N();!t.dirty||(s.data?.savedAt||0)>=(n.savedAt||0)?(re(s.data,{remote:!0}),t={version:s.version,dirty:!1},ps(t)):(t={version:s.version,dirty:!0},await sn(t))}else(t.dirty||s.version===0)&&await sn({...t,version:s.version});ls({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?we=!0:ls({state:t.offline?"offline":"error",error:t.message})}finally{rs=!1,we&&(we=!1,setTimeout(nt,300))}}}var on=()=>{document.visibilityState==="visible"&&nt()};function Fi(t){return Ce(),It=t,ke=ht((s,n)=>{if(n.remote)return;let a=us();a.dirty||ps({...a,dirty:!0}),clearTimeout(Se),Se=setTimeout(nt,2e3)}),window.addEventListener("online",nt),document.addEventListener("visibilitychange",on),nt()}function Ce(){ke&&ke(),ke=null,clearTimeout(Se),window.removeEventListener("online",nt),document.removeEventListener("visibilitychange",on),It=null,Qt={state:"idle",at:0,error:""}}async function rn(){clearTimeout(Se),It&&us().dirty&&await nt()}function $s(t){try{localStorage.removeItem(ds(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var _n=ut(()=>import("./c-MD3V4OOX.js"),"openRecap"),Ae=t=>t.length?t.reduce((s,n)=>s+n,0)/t.length:null;function Hn(t,s=Date.now()){let a=(y,v,m)=>y>=s-v*864e5&&y<s-m*864e5,o=[],r=(t.fitness?.workouts||[]).filter(y=>a(y.start,30,0)).length,i=(t.fitness?.workouts||[]).filter(y=>a(y.start,60,30)).length;(r||i)&&o.push({w:3,t:r>i?`${r} ${r===1?"workout":"workouts"} in the last 30 days, up from ${i}. That’s momentum.`:r===i?`${r} ${r===1?"workout":"workouts"} this month, steady with last month.`:`${r} ${r===1?"workout":"workouts"} this month, down from ${i}. One session this week gets you back on track.`});let c=(t.cravings||[]).filter(y=>y.beaten&&a(y.t,30,0)).length;c&&o.push({w:4,t:`You rode out ${c} ${c===1?"craving":"cravings"} this month. Each one makes the next a little weaker.`});let $=(y,v)=>Object.entries(t.checkins||{}).filter(([m])=>{let S=new Date(`${m}T12:00:00`).getTime();return a(S,y,v)}).map(([,m])=>m),d=Ae($(7,0).map(y=>y.mood).filter(Boolean)),u=Ae($(28,7).map(y=>y.mood).filter(Boolean));d!=null&&u!=null&&Math.abs(d-u)>=.4&&o.push({w:5,t:d>u?"Your mood’s been brighter this week than the weeks before.":"Your mood’s dipped this week. Go easy on yourself, and lean on SOS if cravings spike."});let b=Ae($(7,0).map(y=>y.sleep).filter(Boolean)),l=Ae($(28,7).map(y=>y.sleep).filter(Boolean));b!=null&&l!=null&&Math.abs(b-l)>=.5&&o.push({w:2,t:b>l?"You’re sleeping better than you were.":"Sleep’s been rougher lately. It tends to bring cravings with it."});let p=[...t.quits||[]].sort((y,v)=>x(v,s)-x(y,s))[0];if(p){let y=Math.floor(x(p,s)/864e5);y>=1&&o.push({w:1,t:`${y} ${y===1?"day":"days"} ${p.label.toLowerCase()} free and counting.`})}let h=$(30,0).length;return!o.length&&h&&o.push({w:0,t:`${h} check-in${h===1?"":"s"} this month. Keep going and I’ll start spotting patterns.`}),o.sort((y,v)=>v.w-y.w).slice(0,2).map(y=>y.t)}function Un({s:t}){let s=Hn(t);return e`<div class="card ai-card rt">
    <div class="ai-k">${g.sparkle()} Renu’s take · last 30 days</div>
    ${s.length?s.map((n,a)=>e`<p class="rt-line" key=${a} style=${`--i:${a}`}>${n}</p>`):e`<p class="rt-line">Check in, log a workout or ride out a craving, and I’ll sum up how you’re doing here.</p>`}
    ${t.bot?.agreedAt&&!t.bot?.blocked&&e`<button class="rt-go" onClick=${()=>{D(8),St(),location.hash="#bot"}}>Talk It Through with Renu ${g.chevron()}</button>`}
  </div>`}function De(){O(t=>e`<${T} title="Progress" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Kn} /></div>`,{tall:!0})}function Kn(){let[t,s]=k(N());return B(()=>ht(s),[]),e`<${zn} s=${t} />`}function zn({s:t}){let[s,n]=k(30),a=Date.now(),o=t.goals.filter(f=>f.period==="2027"),r=Et.map(f=>{let M=o.filter(W=>W.category===f.id);return M.length?{...f,pct:M.reduce((W,K)=>W+wt(K,t).pct,0)/M.length,n:M.length}:null}).filter(Boolean),i=o.length?o.reduce((f,M)=>f+wt(M,t).pct,0)/o.length:0,c=Ot.getTime(),$=a>=c?Math.min(365,Math.floor((a-c)/U)+1):0,d=Math.ceil((c-a)/U),b=t.goals.map(f=>wt(f,t)).filter(f=>f.pct>=1).length,l=t.goals.filter(f=>f.type==="habit").reduce((f,M)=>Math.max(f,qt(M).value),0),p=t.quits.reduce((f,M)=>f+at(M,x(M,a)),0),h=Array.from({length:s},(f,M)=>P(dt(new Date,M-s+1))),y=h.map(f=>t.checkins[f]?.mood??null),v=t.quits.map(f=>({name:f.label,color:f.color,values:h.map(M=>t.checkins[M]?.[f.id]??null)})),m=(()=>{let f=Object.keys(t.checkins).sort().filter(Yt=>t.quits.some(oe=>t.checkins[Yt][oe.id]!=null));if(f.length<6)return null;let M=Yt=>{let oe=Yt.flatMap(Re=>t.quits.map(jt=>t.checkins[Re][jt.id]).filter(jt=>jt!=null));return oe.reduce((Re,jt)=>Re+jt,0)/oe.length},W=Math.min(7,Math.floor(f.length/2)),K=M(f.slice(0,W)),Y=M(f.slice(-W));if(K===0)return null;let Z=Math.round((Y-K)/K*100);return Z<0?`Cravings are down ${-Z}% compared with your first check-ins.`:Z>0?`Cravings are up ${Z}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),S={};t.cravings.forEach(f=>(f.triggers||[]).forEach(M=>{S[M]=(S[M]||0)+1}));let w=Object.entries(S).sort((f,M)=>M[1]-f[1]).slice(0,6),C=Array(24).fill(0);t.cravings.forEach(f=>{C[new Date(f.t).getHours()]++});let A=C.indexOf(Math.max(...C)),R=`${it(A)}:00–${it((A+1)%24)}:00`,H=new Set([...Object.keys(t.checkins),...t.goals.flatMap(f=>f.ticks||[])]),X=Array.from({length:12},(f,M)=>{let W=new Date(2027,M+1,0).getDate(),K=0;for(let Y=1;Y<=W;Y++)H.has(`2027-${it(M+1)}-${it(Y)}`)&&K++;return{m:M,pct:K/W,future:new Date(2027,M,1)>a}});return e`<div class="prog-sheet">
    <${Un} s=${t} />
    <${tn} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${_n}>
      <span class="row-ic tinted" style="--c:#AEB6C6">${g.calendar()}</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>`}
    ${o.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${Ca} size=${150} stroke=${14} gap=${3} rings=${r.slice(0,5).map(f=>({pct:f.pct,color:f.color}))}>
            <div class="gl-c"><b>${Math.round(i*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${r.map(f=>e`<div class="gl-li"><i style="background:${f.color}"></i><span>${f.label}</span><b>${Math.round(f.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${$?`Day ${$} of 365`:`2027 starts in ${d} day${d===1?"":"s"}`}</span><span>${Math.round($/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${$/365*100}%"></i></div>
        </div>
        <div class="months">${X.map(f=>e`<div class="mo ${f.future?"future":""}" title=${`${Math.round(f.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(f.future?0:4,f.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[f.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Vn} items=${[...t.quits.map(f=>({k:f.id,q:f,c:f.color,l:`${f.label} free`,v:Math.floor(x(f,a)/U),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:_(p,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${b}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(f=>f.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((f,M)=>f+(M.secs||0),0)/60),u:"min"}]:[]]} />

    <${Za} s=${t} />

    <div class="pad-x mt16"><${z} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${s} onChange=${n} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Ve} keys=${h} series=${[{name:"Mood",color:"ai",values:y}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${f=>Tt[Math.round(f)-1]?.l??f} height=${170} />
      </div>
    </section>

    ${v.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${v.length>1&&e`<${Aa} series=${v} />`}
        <${Ve} keys=${h} series=${v} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${m&&e`<p class="insight">${m}</p>`}
      </div>
    </section>`}

    <${Jn} s=${t} />
  </div>`}var ln=!1,cn=({x:t})=>e`<span class="row-ic tinted st-ic" style="--c:#AEB6C6">${t.q?e`<${bt} q=${t.q} />`:xt({icon:t.i})?.s()}</span>`,dn=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,Qn=({x:t,i:s})=>e`<div class="st-item" style=${`--i:${s}`}><${cn} x=${t} /><span class="st-t"><${dn} x=${t} /><small>${t.l}</small></span></div>`;function Vn({items:t}){let[s,n]=k(ln),a=t.slice(0,3),o=t.slice(3);return e`<section class="group">
    <div class="card st-card ${s?"open":""}">
      <button class="st-head" aria-expanded=${s} onClick=${()=>{o.length&&(D(),ln=!s,n(!s))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&e`<span class="st-more">${s?"Show less":`${o.length} more`}<span class="st-chev">${g.chevron()}</span></span>`}</span>
        <span class="st-top">${a.map(i=>e`<span key=${i.k} class="st-big"><${cn} x=${i} /><${dn} x=${i} /><small>${i.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&e`<div class="st-fold" aria-hidden=${!s}><div class="st-fold-in">
        <div class="st-grid">${o.map((i,c)=>e`<${Qn} key=${i.k} x=${i} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var hs=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],ms=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Jn({s:t}){let s=[...t.cravings.map(p=>new Date(p.t)),...t.quits.flatMap(p=>(p.resets||[]).map(h=>_t(h.to)))],n=Array.from({length:7},()=>Array(6).fill(0));s.forEach(p=>{n[(p.getDay()+6)%7][Math.floor(p.getHours()/4)]++});let a=Math.max(1,...n.flat()),o=null;n.forEach((p,h)=>p.forEach((y,v)=>{y&&(!o||y>o.n)&&(o={n:y,w:h,b:v})}));let r={};t.cravings.forEach(p=>(p.triggers||[]).forEach(h=>{r[h]=(r[h]||0)+1})),t.quits.forEach(p=>(p.resets||[]).forEach(h=>(h.triggers||[]).forEach(y=>{r[y]=(r[y]||0)+1})));let i=Object.entries(r).sort((p,h)=>h[1]-p[1]).slice(0,6),c={};s.forEach(p=>{let h=P(p);c[h]=(c[h]||0)+1});let $=Ea.map((p,h)=>{let y=Object.entries(t.checkins).filter(([,S])=>S.sleep===h+1),v=y.flatMap(([,S])=>t.quits.map(w=>S[w.id]).filter(w=>typeof w=="number")),m=y.reduce((S,[w])=>S+(c[w]||0),0);return{l:p,i:h,days:y.length,perDay:y.length?m/y.length:0,score:v.length?v.reduce((S,w)=>S+w,0)/v.length:null}}).filter(p=>p.days>0),d=$.length>=2,u=Math.max(0,...$.map(p=>p.perDay)),b=$.reduce((p,h)=>h.perDay>(p?.perDay??0)?h:p,null),l=d?u===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return s.length<3&&!i.length&&!d?null:e`
    ${s.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${hs.map(p=>e`<span class="heat-h" key=${p}>${p}</span>`)}
          ${n.map((p,h)=>e`<span class="heat-w" key=${"w"+h}>${ms[h]}</span>${p.map((y,v)=>e`<i key=${h+"-"+v} title=${`${ms[h]} ${hs[v]}: ${y}`}
            style=${`--a:${y?.18+y/a*.82:0}`} class=${y?"on":""}>${y||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${ms[o.w]} ${hs[o.b]}. Plan something for then.`:""} From ${s.length} craving${s.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${i.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${i.map(([p,h])=>e`<div class="bar-row" key=${p}>
          <span class="bar-l">${p}</span>
          <span class="bar-t"><i style="width:${h/i[0][1]*100}%"></i></span>
          <b>${h}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${d&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${$.map(p=>e`<div class="sl-row" key=${p.l} style=${`--c:${Ta[p.i]}`}>
          <span class="sl-ic">${xt({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${p.l} night</span><span class="sl-v"><b>${+p.perDay.toFixed(1)}</b> craving${p.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${u?Math.max(3,p.perDay/u*100):3}%`}></i></span>
            <small>${p.days} day${p.days===1?"":"s"} logged${p.score!=null?` · check-in craving ${+p.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var vs=()=>{let t=et()?.user?.id;return t?`novum.activity.${t}`:""};function Xn(){try{let t=JSON.parse(localStorage.getItem(vs())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function mn(t){try{vs()&&localStorage.setItem(vs(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var fn=()=>{let t=Xn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},L=fn(),Jt=new Set,Zt=0,Vt=null,Me=new Set,Bt=()=>Me.forEach(t=>t(L));function ct(){return Vt||(L={...L,refreshing:!0},Bt(),Vt=(async()=>{try{let t=await wa(),s=t.items.filter(n=>!Jt.has(n.id));L={...t,items:s,unread:s.filter(n=>!n.read).length,loaded:!0,error:""},Zt=Date.now(),mn(L)}catch(t){L={...L,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return L={...L,refreshing:!1},Vt=null,Bt(),L})(),Vt)}function Qi(){L={items:[],unread:0,loaded:!1},Zt=0,Lt=null,Bt()}function Vi(){L=fn(),Zt=0,Lt=null,Bt()}var bn=45e3,Te=null,gn=()=>{document.visibilityState==="visible"&&Date.now()-Zt>5e3&&ct()};function Zn(){Te||(Te=setInterval(()=>{document.visibilityState==="visible"&&ct()},bn),document.addEventListener("visibilitychange",gn))}function to(){clearInterval(Te),Te=null,document.removeEventListener("visibilitychange",gn)}function te(){let[t,s]=k(L);return B(()=>(Me.add(s),Zn(),Date.now()-Zt>bn&&ct(),()=>{Me.delete(s),Me.size||to()}),[]),t}var Lt=null,ys=!1;function Ji(){let t=te(),[s,n]=k(null);if(B(()=>{if(!t.loaded||t.error)return;if(Lt===null){Lt=new Set(t.items.map(i=>i.id));return}let r=t.items.filter(i=>!Lt.has(i.id)&&!i.read);t.items.forEach(i=>Lt.add(i.id)),r.length&&!ys&&(D(12),n({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),B(()=>{if(!s)return;let r=setTimeout(()=>n(null),6e3);return()=>clearTimeout(r)},[s]),!s)return null;let{x:a,more:o}=s;return e`<button class="act-pop" key=${s.at} role="status" onClick=${()=>{D(),n(null),An()}}>
    <${Ct} a=${a.who.avatar} name=${a.who.firstName} size=${38} />
    <span class="act-pop-t">${Cn(a)}${o>0&&e` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),n(null)}}>${g.plus()}</span>
  </button>`}function vn(){let t=te();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${An}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var fs=(t,s)=>{let n=Math.floor((s-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let a=Math.floor(n/60);if(a<24)return`${a}h ago`;let o=Math.floor(a/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},eo={kind:"water",e:"💧",l:"Watered your garden"},yn=t=>t.data?.kind==="water"?eo:Ie.find(s=>s.kind===t.data?.kind)||Ie[0],wn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},kn=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function Sn(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:kn(t)?{ic:"pound",c:"#30D158"}:wn[t.kind]||{ic:"bell",c:"#3B9BFF"}}var so=({x:t})=>{let s=Sn(t);return e`<i class="act-kind" style=${`--c:${s.c}`} aria-hidden="true">${g[s.ic]()}</i>`};function Cn(t){let s=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${s} watered your garden 💧`;let n=yn(t);return e`${s} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${s} wants to be buddies`;case"buddy_accepted":return e`You and ${s} are now buddies`;case"follow":return e`${s} started following you`;case"follow_request":return e`${s} wants to follow you`;case"follow_accepted":return e`${s} accepted your follow request`;case"sos":return e`${s} was having a craving and asked for support`;case"milestone":return e`${s} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${s}`}}function ao(t){let s=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return s.length===1?e`<b>${s[0]}</b>`:s.length===2?e`<b>${s[0]}</b> and <b>${s[1]}</b>`:e`<b>${s[0]}</b>, <b>${s[1]}</b> and ${s.length-2} other${s.length===3?"":"s"}`}function no(t,s){let n=new Date(s);n.setHours(0,0,0,0);let a=n.getTime();return t>=a?"Today":t>=a-864e5?"Yesterday":t>=a-6*864e5?"This week":"Earlier"}var oo={cheer:1,follow:1};function io(t,s){let n=[];for(let a of t){let o=no(a.at,s);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(a)}for(let a of n){let o=[],r={};for(let i of a.rows)oo[i.kind]&&a.rows.filter(c=>c.kind===i.kind).length>=2?(r[i.kind]||(r[i.kind]={group:!0,kind:i.kind,id:`g:${a.b}:${i.kind}`,items:[],at:i.at},o.push(r[i.kind])),r[i.kind].items.push(i)):o.push(i);a.rows=o}return n}var ro=t=>t.filter(s=>!s.read).length;function Xt(t){L={...L,items:t,unread:ro(t)},mn(L),Bt()}var un=4500;function Ee(t,s){let n=L.items.filter(i=>t.includes(i.id));if(!n.length)return;t.forEach(i=>Jt.add(i)),Xt(L.items.filter(i=>!t.includes(i.id)));let a=!1,o=!L.items.length&&t.length>1,r=Math.max(...n.map(i=>i.at));F(s,{ms:un,action:{label:"Undo",onClick:()=>{a=!0,t.forEach(i=>Jt.delete(i)),Xt([...L.items,...n].sort((i,c)=>c.at-i.at))}}}),setTimeout(async()=>{if(!a){try{await(o?ze(null,r):Promise.all(t.map(i=>ze(i))))}catch(i){t.forEach(c=>Jt.delete(c)),Xt([...L.items,...n].sort((c,$)=>$.at-c.at)),F(i.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(i=>Jt.delete(i))}},un+200)}function lo(){st({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{D(15),Ee(L.items.map(t=>t.id),"All cleared")}})}async function bs(t){let s=L.items.filter(a=>t.includes(a.id));if(!s.length)return;let n=s.every(a=>a.read);D(10),Xt(L.items.map(a=>t.includes(a.id)?{...a,read:!n}:a));try{await Promise.all(t.map(a=>Sa(a,n)))}catch(a){Xt(L.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),F(a.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var pn=88;function gs({onClear:t,onToggle:s,unread:n,children:a}){let[o,r]=k(0),[i,c]=k(!1),[$,d]=k(!1),u=ot(null),b=ot(0),l=S=>{b.current=S,r(S)},p=()=>{D(12),d(!0),setTimeout(t,260)},h=()=>{l(0),s()},y=S=>{let w=S.touches[0];u.current={x:w.clientX,y:w.clientY,base:b.current,dir:null}},v=S=>{let w=u.current;if(!w)return;let C=S.touches[0],A=C.clientX-w.x,R=C.clientY-w.y;w.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(R)?(w.dir="h",c(!0)):Math.abs(R)>8&&(w.dir="v")),w.dir==="h"&&l(Math.max(-220,Math.min(140,w.base+A)))},m=()=>{let S=u.current;u.current=null,c(!1),!(!S||S.dir!=="h")&&(b.current>70?h():b.current<-160?p():l(b.current<-pn/2?-pn:0))};return e`<div class="act-swipe ${$?"gone":""} ${o<0||i?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${p}>Clear</button>
    <div class="act-slide ${i?"drag":""}" style=${`transform:translateX(${$?-420:o}px)`}
      onTouchStart=${y} onTouchMove=${v} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${S=>{b.current&&(S.stopPropagation(),S.preventDefault(),l(0))}}>
      ${a}
    </div>
  </div>`}var $n=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function An(){O(t=>e`<${co} close=${t} />`,{tall:!0})}function co({close:t}){let s=te(),n=J(6e4),[a,o]=k({}),[r,i]=k("all"),[c,$]=k({});B(()=>(ys=!0,()=>{ys=!1}),[]),B(()=>{ct().then(m=>{m.unread&&ka().then(()=>{L={...L,unread:0},Bt()}).catch(()=>{})})},[]);let d=async(m,S,w)=>{D(10);try{await S(),o(C=>({...C,[m.id]:w})),F(w),Nt()}catch(C){F(C.message),C.queued&&o(A=>({...A,[m.id]:"Will send when you’re back online"}))}},u=s.items.filter(m=>r==="all"||wn[m.kind]?.f===r),b=io(u,n),l=m=>a[m.id]?e`<div class="act-done">✓ ${a[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?e`<${os} who=${m.who} small class="act-cheers"
        onSent=${(S,w)=>o(C=>({...C,[m.id]:w?"Will send when you’re back online":`Sent ${S.e} ${S.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?e`<button class="act-chip" onClick=${()=>d(m,()=>ya(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?e`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Ue(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Ue(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Ke(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Ke(m.who.username,!1),"Declined")}>Decline</button></div>`:null,p=m=>e`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>is(m.who.username)}>
      <${Ct} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${so} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${Cn(m)}</div>
      ${l(m)}
    </div>
    <span class="act-side"><span class="act-when">${fs(m.at,n)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,h=m=>{let S=kn(m);return e`<div class="act-ms-card ${S?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>is(m.who.username)}><${Ct} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${fs(m.at,n)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${Sn(m).c}`} aria-hidden="true">${S?g.pound():g.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${a[m.id]?e`<div class="act-done">✓ ${a[m.id]}</div>`:m.who.buddy&&e`<${os} who=${m.who} small class="ms-cheers"
          onSent=${(w,C)=>o(A=>({...A,[m.id]:C?"Will send when you’re back online":`Sent ${w.e} ${w.l.toLowerCase()}`}))} />`}
    </div>`},y=m=>{let S=c[m.id],w=m.items.some(A=>!A.read),C=[...new Set(m.items.map(A=>m.kind==="cheer"?yn(A).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${w?"new":""} ${S?"open":""}" aria-expanded=${!!S} onClick=${()=>{D(),$(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,R)=>e`<span class="stack-av" key=${A.id} style=${`z-index:${3-R}`}><${Ct} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${ao(m.items)} ${m.kind==="cheer"?e`sent you ${m.items.length} cheers ${C}`:e`started following you`}</span>
          <span class="act-more">${S?"Hide":`Show all ${m.items.length}`}${g.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${fs(m.items[0].at,n)}</span>${w&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${S&&e`<div class="stack-list">${m.items.map(A=>e`<${gs} key=${A.id} unread=${!A.read} onClear=${()=>Ee([A.id],"Cleared")} onToggle=${()=>bs([A.id])}>${p(A)}<//>`)}</div>`}
    </div>`},v=m=>m.rows.reduce((S,w)=>S+(w.group?w.items.filter(C=>!C.read).length:w.read?0:1),0);return e`
    <${T} title="Activity"
      left=${s.items.length>0?e`<button class="link act-clear-all" onClick=${lo}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${s.items.length>0&&e`<div class="act-filter"><${z} small options=${$n} value=${r} onChange=${i} /></div>`}
      ${s.error&&s.items.length>0&&e`<div class="act-stale" role="status">
        <span class="act-stale-t">${g.wifiOff()} ${s.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${s.refreshing} onClick=${()=>{D(),ct()}}>${s.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${s.loaded?s.error&&s.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${g.wifiOff()}</div><b>${s.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${s.refreshing} onClick=${()=>{D(),ct()}}>${s.refreshing?"Trying…":"Try Again"}</button></div>`:s.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${g.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:u.length===0?e`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${$n.find(m=>m.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:b.map(m=>e`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${v(m)>0&&e`<small>${v(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(S=>S.group?e`<${gs} key=${S.id} unread=${S.items.some(w=>!w.read)} onClear=${()=>Ee(S.items.map(w=>w.id),`Cleared ${S.items.length}`)} onToggle=${()=>bs(S.items.map(w=>w.id))}>${y(S)}<//>`:e`<${gs} key=${S.id} unread=${!S.read} onClear=${()=>Ee([S.id],"Cleared")} onToggle=${()=>bs([S.id])}>${S.kind==="milestone"?h(S):p(S)}<//>`)}
          </div>
        </section>`):e`<${pe} rows=${5} avatar />`}
      ${s.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Pt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ws=new Set,ks=!1;function Dn(){ks=!0,ws.forEach(t=>t(!0))}function er({s:t,go:s}){let[n,a]=k(!t.tourDone||ks),[o,r]=k(0),[i,c]=k(null);if(B(()=>{let l=p=>{r(0),a(p)};return ws.add(l),()=>ws.delete(l)},[]),B(()=>{n&&s(Pt[o].tab,{quiet:!0})},[n,o]),Bs(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let p=document.querySelector(`.tabbar .tab[data-tab="${Pt[o].tab}"]`);if(p){let h=p.getBoundingClientRect();c(h.left+h.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let $=Pt[o],d=o===Pt.length-1,u=()=>{D(15),ks=!1,a(!1),s("home",{quiet:!0}),N().tourDone||j(l=>{l.tourDone=!0})},b=()=>{D(),d?u():r(o+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${$.e}</span><span class="tour-step">${o+1} of ${Pt.length}</span>
        ${!d&&e`<button class="link sm tour-skip" onClick=${u}>Skip</button>`}</div>
      <h3 class="tour-t">${$.t}</h3>
      <p class="tour-d">${$.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Pt.map((l,p)=>e`<i class=${p===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&e`<button class="btn btn-plain sm" onClick=${()=>{D(),r(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${d?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${i!=null&&e`<i class="tour-arrow" key=${"a"+o} style=${`left:${i}px`}></i>`}
  </div>`}function dr({s:t}){let[s,n]=k("active"),o=t.goals.map(r=>({g:r,p:wt(r,t)})).filter(({p:r})=>s==="done"?r.pct>=1:s==="active"?r.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Fe}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${ue} icon=${g.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Fe}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>Cs()}>Create Your Own</button></div>`} />`:e`
      <div class="pad-x mb12"><${z} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${s} onChange=${n} /></div>
      ${o.length===0&&e`<p class="muted center pad">${s==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Et.map(r=>{let i=o.filter(({g:c})=>c.category===r.id);return i.length?e`<${E} key=${r.id} header=${r.label}>
          ${i.map(({g:c,p:$})=>e`<${uo} key=${c.id} g=${c} p=${$} />`)}
        <//>`:null})}`}`}function uo({g:t,p:s}){let n=(t.ticks||[]).includes(P());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>Mn(t.id)}>
    <${kt} pct=${s.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${mt} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Ge(t)?`Counts from ${V(ce(t).start,{day:"numeric",month:"short"})}`:s.label} · ${Ze(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${a=>{a.stopPropagation(),Rt(t.id)}}>${g.check()}</button>`:e`<span class="row-detail">${Math.round(s.pct*100)}%</span><span class="row-chev">${g.chevron()}</span>`}
  </div>`}function Mn(t){O(s=>e`<${po} id=${t} close=${s} />`,{tall:!0})}function po({id:t,close:s}){let n=N(),a=n.goals.find(l=>l.id===t),[o,r]=k("");if(!a)return e`<${T} title="Goal" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let i=wt(a,n),c=Ys(a.category),$=P(),d=()=>st({title:"Delete goal",text:`Delete “${a.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{s(),j(l=>{l.goals=l.goals.filter(p=>p.id!==t)}),F("Goal deleted")}}),u=()=>{let l=parseFloat(o);Number.isNaN(l)||(D(12),j(p=>{let h=p.goals.find(y=>y.id===t);h.entries=[...h.entries||[],{id:$t(),date:$,value:l}]}),r(""))},b=null;if(a.type==="habit"){let l=(a.ticks||[]).includes($),p=qt(a),h=ra(a),y=h.filter(w=>w.done).length,v=Qs(new Date),m=Array.from({length:12},(w,C)=>dt(v,-7*(11-C))),S=new Set(a.ticks||[]);b=e`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${a.color}" onClick=${()=>Rt(t)}>
        ${l?e`${g.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${p.value}</b><span>${p.unit} streak</span></div>
        ${a.perWeek>=7?e`<div><b>${ia(a)}</b><span>best streak</span></div>`:e`<div><b>${y}/${a.perWeek}</b><span>this week</span></div>`}
        <div><b>${(a.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${h.map((w,C)=>e`<button class="wd ${w.done?"on":""} ${w.key===$?"today":""}" style="--c:${a.color}"
          disabled=${w.key>$} onClick=${()=>Rt(t,w.key)}><span>${"MTWTFSS"[C]}</span><i>${w.done?g.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${a.color}">
          ${m.map(w=>e`<div class="heat-col">${Array.from({length:7},(C,A)=>{let R=P(dt(w,A));return e`<i class="${S.has(R)?"on":""} ${R>$?"future":""}" title=${V(R)}></i>`})}</div>`)}
        </div>
      </div>`}else if(a.type==="numeric"&&a.auto==="money")b=e`<div class="card pad info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${V(ce(a).start)}.</div>`;else if(a.type==="numeric"&&a.auto==="weight")b=e`<div class="card pad info">Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${Ss}>Log Weight</button>`;else if(a.type==="numeric"){let l=[...a.entries||[]].reverse();b=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${a.mode==="level"?`New value${a.unit?" ("+a.unit+")":""}`:a.unit==="£"?"Amount you saved (£)":`Add amount${a.unit?" ("+a.unit+")":""}`}
          value=${o} onInput=${p=>r(p.target.value)} onKeyDown=${p=>p.key==="Enter"&&u()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${u}>${a.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&e`<${E} header="History">
        ${l.slice(0,30).map(p=>e`<div class="row" key=${p.id}>
          <span class="row-main"><span class="row-title">${a.mode==="level"?"":"+"}${p.value}${a.unit?" "+a.unit:""}</span><span class="row-sub">${V(p.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>j(h=>{let y=h.goals.find(v=>v.id===t);y.entries=y.entries.filter(v=>v.id!==p.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}`}else if(a.type==="quit"){let l=n.quits.find(p=>p.id===a.quitId)||n.quits[0];b=e`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${a.period==="2027"?`from ${V(la(a,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=e`<button class="btn block big ${a.done?"btn-done":"btn-primary"}" style="--c:${a.color}"
      onClick=${()=>{D(15),j(l=>{let p=l.goals.find(h=>h.id===t);p.done=!p.done,p.doneDate=p.done?$:null}),a.done||F("Milestone complete")}}>
      ${a.done?e`${g.check()} Completed`:"Mark as Complete"}</button>`;return e`
    <${T} left=${e`<button class="link" onClick=${()=>Cs(a)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${kt} pct=${i.pct} size=${168} stroke=${18} color=${a.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${a.color}`}><${mt} g=${a} /></span><b>${Math.round(i.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${a.name}</h2>
        <div class="dh-label">${i.label} <span class="muted">${i.sub}</span></div>
        ${Ge(a)&&e`<div class="dh-note">Counts from ${V(ce(a).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${me(a)}</span><span class="chip">${Ze(a)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${d}>Delete Goal</button>
    </div>`}function Cs(t){O(s=>e`<${$o} goal=${t} close=${s} />`,{tall:!0})}function $o({goal:t={},close:s}){let n=!!t.id,[a,o]=k(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:N().quits[0]?.id||"",...t})),r=l=>o(p=>({...p,...l})),i=N(),c=a.auto==="weight"?"weight":a.mode==="level"?"level":a.unit==="£"?"money":"sum",$=l=>r(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:a.startValue===""?+(Ft(i.profile)||0).toFixed(1):a.startValue}:{auto:"",mode:l,unit:a.auto||a.unit==="£"?"":a.unit}),d=a.type!=="numeric"||a.target!==""&&!Number.isNaN(parseFloat(a.target)),u=a.name.trim()&&d&&(a.period==="2027"||a.end),b=()=>{if(!u)return;D(15);let l={...a,name:a.name.trim(),target:a.target===""?"":parseFloat(a.target),startValue:a.startValue===""?"":parseFloat(a.startValue)};j(p=>{if(n){let h=p.goals.findIndex(y=>y.id===t.id);h>=0&&(p.goals[h]={...p.goals[h],...l})}else p.goals.push({ticks:[],entries:[],...l,id:$t(),start:P(),createdAt:new Date().toISOString()})}),s(),F(n?"Goal updated":"Goal added")};return e`
    <${T} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${s}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!u} onClick=${b}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${a.color}"><${mt} g=${a} /></div>
        <input class="eh-name" placeholder="Goal name" value=${a.name} onInput=${l=>r({name:l.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${a.color}`}>${Da.map(l=>e`<button key=${l.k} class="gi-btn ${xt(a)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${xt(a)?.k===l.k} onClick=${()=>{D(),r({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${js.map(l=>e`<button class="sw ${a.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{D(),r({color:l})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${Et.map(l=>e`<button class="chip big ${a.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{D(),r({category:l.id})}}>${l.label}</button>`)}</div>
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
            value=${c} onChange=${$} /></div>
          ${!a.auto&&c!=="money"&&e`<${G} label="Unit"><input placeholder="km, books, hours…" value=${a.unit} onInput=${l=>r({unit:l.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${G} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${a.startValue} onInput=${l=>r({startValue:l.target.value})} /><//>`}
          <${G} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${a.target} onInput=${l=>r({target:l.target.value})} /><//>
`}
        ${a.type==="quit"&&e`<div class="pad"><${z} options=${i.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${a.quitId} onChange=${l=>r({quitId:l})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${z} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${a.period} onChange=${l=>r({period:l})} /></div>
        ${a.period==="date"&&e`<${G} label="Finish by"><input type="date" value=${a.end} min=${P()} onInput=${l=>r({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!u} onClick=${b}>${n?g.check():g.plus()} ${n?"Save Changes":"Add Goal"}</button>
    </div>`}function Fe(){O(t=>e`<${ho} close=${t} />`,{tall:!0})}function ho({close:t}){let s=N(),n=Math.ceil((Ot-Date.now())/U),a=new Set(s.goals.map(c=>c.preset).filter(Boolean)),o=c=>{D(15),j($=>$.goals.push({ticks:[],entries:[],...c.make($),preset:c.key,id:$t(),start:P(),createdAt:new Date().toISOString()})),F("Added to your goals")},r=c=>{let $=N().goals.find(u=>u.preset===c.key);if(!$)return;let d=()=>{D(10),j(u=>{u.goals=u.goals.filter(b=>b.preset!==c.key)}),F("Removed from your goals")};($.ticks||[]).length||($.entries||[]).length||$.done?st({title:"Remove goal",text:`Remove “${$.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:d}):d()},i=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${T} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Et.map(c=>{let $=[...Gs(s),..._s].filter(d=>d.make(s).category===c.id);return $.length?e`<${E} key=${c.id} header=${c.label}>
          ${$.map(d=>{let u=d.make(s),b=a.has(d.key),l=s.goals.find(p=>p.preset===d.key);return e`<div class="row tap" key=${d.key} role="button" onClick=${()=>l?Mn(l.id):Cs({...u,preset:d.key})}>
              <span class="row-ic tinted" style=${`--c:${u.color}`}><${mt} g=${u} /></span>
              <span class="row-main"><span class="row-title">${u.name}</span><span class="row-sub">${i(u)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${u.name}`:`Add ${u.name}`}
                onClick=${p=>{p.stopPropagation(),b?r(d):o(d)}}>${b?g.check():g.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var qe=t=>{let s=t.trim();return s&&s[0].toUpperCase()+s.slice(1)},As=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],mo=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function En({emoji:t,color:s,onEmoji:n,onColor:a}){let o=As.includes(t)?As:[t,...As];return e`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${o.map(r=>e`<button key=${r} role="radio" aria-checked=${r===t} class="ql-e ${r===t?"on":""}" style="--c:${s}" onClick=${()=>{D(6),n(r)}}>${r}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${mo.map(r=>e`<button key=${r} role="radio" aria-checked=${r===s} aria-label=${r} class="ql-c ${r===s?"on":""}" style="--c:${r}" onClick=${()=>{D(6),a(r)}}></button>`)}
    </div>
  </div>`}function ee(){O(t=>e`<${fo} close=${t} />`,{tall:!0})}function fo({close:t}){let s=N(),n=new Set(s.quits.map(A=>A.kind)),a=Mt.filter(A=>A.custom||!n.has(A.kind)),[o,r]=k(null),[i,c]=k(""),[$,d]=k(Ht(new Date)),[u,b]=k(""),[l,p]=k("month"),[h,y]=k("✨"),[v,m]=k("#5AC8FA"),S=o?Ps(o):null,w=o&&$&&(o!=="other"||i.trim()),C=()=>{D(15),j(A=>A.quits.push({id:o==="other"&&n.has("other")?`other-${$t()}`:o,kind:o,label:o==="other"?qe(i).slice(0,24):S.label,emoji:o==="other"?h:S.emoji,color:o==="other"?v:S.color,start:$,monthly:Pe(parseFloat(u)||0,l),costPer:l,best:0,resets:[]})),t(),F(`${o==="other"?qe(i):S.label} added`)};return e`
    <${T} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!w} onClick=${C}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${a.map(A=>e`<button class="pick ${o===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),r(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${g.check()}</span></button>`)}
      </div>
      ${o&&e`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${o==="other"&&e`<${G} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${i} onInput=${A=>c(A.target.value)} /><//>`}
          <${G} label="Quit at"><input type="datetime-local" value=${$} onInput=${A=>d(A.target.value)} /><//>
          <${ts} value=${u} per=${l} onValue=${b} onPer=${p} />
        <//>
        ${o==="other"&&e`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${En} emoji=${h} color=${v} onEmoji=${y} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!w} onClick=${C}>Add</button>`}
    </div>`}function se(t){O(s=>e`<${go} id=${t} close=${s} />`,{tall:!0})}function bo(t){O(s=>e`<${vo} id=${t} close=${s} />`,{tall:!0})}function go({id:t,close:s}){let[n,a]=k(N());B(()=>ht(a),[]);let o=J(3e4),r=n.quits.find(h=>h.id===t);if(!r)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let i=x(r,o),c=i/U,$=tt(r).getTime()>o,d=$e(c),u=Math.max(r.best||0,i),b=at(r,i),l=Math.floor(i%U/36e5),p=(h,y,v)=>e`<button class="qv-act" onClick=${v}><span style=${`--c:${r.color}`}>${h}</span><small>${y}</small></button>`;return e`
    <${T} title=${`${r.emoji} ${r.label}`} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${kt} pct=${$?0:d.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${$?e`<b>${ft(-c)}</b><span>until you start</span>`:e`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!$&&d.next&&e`<p class="qv-next">${ft(d.next.days-c)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(u/U)}</b><span>best run</span></div>
        <div><b>${_(b,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${_(na(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!$&&p(g.share(),"Share",()=>ge(be([r],c,b)))}
        ${rt(r)&&p(g.pulse(),"Timeline",()=>ae(t))}
        ${!$&&p(g.undo(),"I slipped",()=>{s(),setTimeout(()=>Ds(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>bo(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${V(tt(r),{day:"numeric",month:"short"})} · ${ea(r)} · ${yt(r)} min a day</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </div>`}function vo({id:t,close:s}){let a=N().quits.find(H=>H.id===t),[o,r]=k(a?.start||""),[i,c]=k(ta(a)),[$,d]=k(a?.costPer||"month"),[u,b]=k(String(a?yt(a):20)),[l,p]=k(a?.emoji||"✨"),[h,y]=k(a?.color||"#5AC8FA"),[v,m]=k(a?.label||"");if(!a)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let S=Ht(dt(new Date,60)),w=a.kind==="other",C=o&&!Number.isNaN(_t(o).getTime())&&o<=S&&!(parseFloat(i)<0)&&(!w||v.trim()),A=()=>{C&&(D(12),j(H=>{let X=H.quits.find(M=>M.id===t);X.start=o,X.emoji=l,X.color=h,w&&(X.label=qe(v).slice(0,24)),X.monthly=Pe(parseFloat(i)||0,$),X.costPer=$;let f=parseFloat(u);Number.isFinite(f)&&f>=0&&(X.minutes=Math.min(1440,f))}),s())},R=()=>st({title:`Remove ${a.label}`,danger:!0,text:`This removes the ${a.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{St(),j(H=>{H.quits=H.quits.filter(X=>X.id!==t)}),F(`${a.label} removed`)}});return e`
    <${T} title="Edit details" left=${e`<button class="link" onClick=${s}>Cancel</button>`} right=${e`<button class="link b" disabled=${!C} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${h}">${l}</span><b>${w&&qe(v)||a.label}</b></div>
      ${w&&e`<${E} header="Name"><${G} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${v} onInput=${H=>m(H.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${En} emoji=${l} color=${h} onEmoji=${p} onColor=${y} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${G} label="Quit at"><input type="datetime-local" value=${o} max=${S} onInput=${H=>r(H.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${ts} value=${i} per=${$} onValue=${c} onPer=${d} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Le[a.kind]?` Usually ${Le[a.kind]} minutes for ${a.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${G} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${u} onInput=${H=>b(H.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${R}>Remove ${a.label} from Renuvia</button>
    </div>`}function ae(t){O(s=>e`<${yo} initial=${t} close=${s} />`,{tall:!0})}function yo({initial:t,close:s}){let a=N().quits.filter(u=>rt(u)),[o,r]=k(t),i=a.find(u=>u.id===o)||a[0];if(!i)return e`<${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${s}>Done</button>`} />`;let c=x(i)/36e5,$=rt(i)||[],d=u=>u===0?"Before you start":u<1?`${Math.round(u*60)} minutes`:u<48?`${u} hours`:u<336?`${Math.round(u/24)} days`:u<1440?`${Math.round(u/168)} weeks`:u<8760?`${Math.round(u/730)} months`:"1 year";return e`
    <${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      ${a.length>1&&e`<div class="pad-b"><${z} small=${a.length>3} options=${a.map(u=>({value:u.id,label:`${u.emoji} ${u.label}`}))} value=${i.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${i.color}">
        ${$.map(u=>{let b=c>=u.h;return e`<li class=${b?"done":""}>
            <span class="tl-dot">${b?g.check():""}</span>
            <div class="tl-when">${d(u.h)} · ${u.area}${b?"":e` <em>in ${ft((u.h-c)/24)}</em>`}</div>
            <div class="tl-title">${u.title}</div>
            <div class="tl-text">${u.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ws}</p>
    </div>`}function Ds(t){O(s=>e`<${wo} id=${t} close=${s} />`,{tall:!0})}function wo({id:t,close:s}){let n=N(),a=n.quits.filter(f=>tt(f)<=new Date),[o,r]=k(t&&a.some(f=>f.id===t)?t:a[0]?.id),[i,c]=k("now"),[$,d]=k(Ht(new Date)),[u,b]=k([]),[l,p]=k(""),[h,y]=k(null),v=n.quits.find(f=>f.id===o);if(!v)return e`<${T} title="Slipped up" right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(h)return e`
    <${T} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${v.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(h.best/U)}</b><span>best run (days)</span></div>
        <div><b>${_(h.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{s(),setTimeout(ye,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${s}>I’m Okay</button>
    </div>`;let m=i==="now"?new Date:_t($),S=i==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=tt(v),w=Math.max(0,(S?m:new Date)-tt(v)),C=Math.max(v.best||0,w),A=aa(v)-x(v),R=at(v,A+w),H=f=>{D(6),b(u.includes(f)?u.filter(M=>M!==f):[...u,f])},X=()=>{S&&(sa(v.id,{at:m,triggers:u,note:l.trim()}),D(15),y({best:C,life:R}))};return e`
    <${T} title="Slipped up" left=${e`<button class="link" onClick=${s}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${a.length>1&&e`<${E} header="Which one">
        <div class="pad"><${z} options=${a.map(f=>({value:f.id,label:`${f.emoji} ${f.label}`}))} value=${o} onChange=${r} /></div>
      <//>`}
      <${E} header="When" footer=${S?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${z} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${i} onChange=${c} /></div>
        ${i==="earlier"&&e`<${G} label="At"><input type="datetime-local" value=${$} max=${Ht(new Date)} onInput=${f=>d(f.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Hs.map(f=>e`<button class="chip big ${u.includes(f)?"on":""}" aria-pressed=${u.includes(f)} onClick=${()=>H(f)}>${f}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${f=>p(f.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(C/U)} day${Math.floor(C/U)===1?"":"s"}</b> stays on record.</span></div>
        ${v.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${_(R,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!S} onClick=${X}>Restart My Counter</button>
    </div>`}var At=864e5;function Tn({s:t}){let[s,n]=k(0),a=Ks(t.quits);if(!a.length)return null;let o=new Date,r=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/At),i=a[(r*7+s)%a.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${s?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),n(s+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${i.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${g.sparkle()}</span><p class="tip-t">${i.t}</p></div>
    </div>
  </section>`}var ko=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function So(t,s,n=Date.now()){let a=n+s*At,o=t.quits.reduce((u,b)=>u+at(b,x(b,n)),0),r=t.quits.reduce((u,b)=>u+at(b,x(b,a)),0),i=[],c=[];for(let u of t.quits){let b=x(u,n),l=x(u,a);for(let h of rt(u)||[])h.h*36e5>b&&h.h*36e5<=l&&i.push({q:u,x:h});let p=Gt.filter(h=>h.days*At>b&&h.days*At<=l).pop();p&&c.push({q:u,m:p,days:Math.floor(l/At)})}let $=[...t.wishlist].sort((u,b)=>u.price-b.price).filter(u=>u.price>o&&u.price<=r),d=Math.max(0,...t.quits.map(u=>Math.floor(x(u,a)/At)));return{at:a,savedNow:o,savedThen:r,gain:r-o,unlocks:i,milestones:c,wishes:$,days:d}}function Fn({s:t}){let s=J(6e4),[n,a]=k(182);if(!t.quits.length)return null;let o=So(t,n,s),r=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),i=o.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${z} small options=${ko} value=${n} onChange=${a} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${r}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${o.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${g.pound()}</span>Saved</span><b>${_(o.savedThen,0)}</b><small>+${_(o.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${g.calendar()}</span>Free for</span><b>${o.days} days</b><small>${o.milestones.length?`${o.milestones[o.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${i.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${i.map(({q:c,x:$})=>e`<div class="fy-row" key=${c.id+$.h}>
          <span class="fy-dot" style="--c:${c.color}"></span>
          <span class="fy-main"><b>${$.title}</b><span>${$.text}</span></span>
        </div>`)}
        ${o.unlocks.length>i.length&&e`<div class="fy-more">and ${o.unlocks.length-i.length} more changes before that</div>`}
      </div>`}
      ${o.wishes.length>0&&e`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${g.gift()}</span><span>Enough for <b>${o.wishes[o.wishes.length-1].name}</b>${o.wishes.length>1?` and ${o.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function qn(t,s=Date.now()){let n=t.quits.reduce((o,r)=>o+x(r,s)/At*yt(r),0),a=t.quits.filter(o=>tt(o).getTime()<=s).reduce((o,r)=>o+yt(r),0);return{hours:n/60,perDay:a}}var xn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function On(){D(),O(t=>e`<${Co} close=${t} />`)}function Co({close:t}){let s=N(),[n,a]=k(Object.fromEntries(s.quits.map(r=>[r.id,String(yt(r))]))),o=()=>{D(12),j(r=>{r.quits.forEach(i=>{let c=parseFloat(n[i.id]);Number.isFinite(c)&&c>=0&&(i.minutes=Math.min(1440,c))})}),t()};return e`
    <${T} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${s.quits.map(r=>e`<label class="field" key=${r.id}><span class="field-l">${r.emoji} ${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[r.id]} onInput=${i=>a({...n,[r.id]:i.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var vt=null;async function Ms(t){try{t&&!vt&&navigator.wakeLock?(vt=await navigator.wakeLock.request("screen"),vt.addEventListener?.("release",()=>{vt=null})):!t&&vt&&(await vt.release(),vt=null)}catch{vt=null}}var Ao="renuvia-dayone",Es=null,Do=()=>Es||(Es=new Promise((t,s)=>{let n=indexedDB.open(Ao,1);n.onupgradeneeded=()=>{n.result.createObjectStore("full",{keyPath:"key"}),n.result.createObjectStore("thumbs",{keyPath:"key"})},n.onsuccess=()=>t(n.result),n.onerror=()=>{Es=null,s(n.error)}}));function ne(t,s,n){return Do().then(a=>new Promise((o,r)=>{let i=a.transaction(t,s),c=n(...[].concat(t).map($=>i.objectStore($)));i.oncomplete=()=>o(c&&"result"in c?c.result:c),i.onerror=()=>r(i.error),i.onabort=()=>r(i.error)}))}var Ts=()=>et()?.user?.id||"local",xs=t=>`${Ts()}:${t}`,Fs=()=>IDBKeyRange.bound(`${Ts()}:`,`${Ts()}:￿`),qs=new Set,Os=()=>qs.forEach(t=>t());function Rs(){let[t,s]=k(null);return B(()=>{let n=!0,a=()=>Mo().then(o=>n&&s(o)).catch(()=>n&&s([]));return a(),qs.add(a),()=>{n=!1,qs.delete(a)}},[]),t}var Mo=()=>ne("thumbs","readonly",t=>t.getAll(Fs())).then(t=>(t||[]).sort((s,n)=>s.day<n.day?-1:1)),Rn=t=>ne("full","readonly",s=>s.get(xs(t))),Nn=()=>typeof indexedDB<"u";async function Eo(t){let s=await createImageBitmap(t),n=(c,$,d,u,b,l)=>{let p=document.createElement("canvas");return p.width=c,p.height=$,p.getContext("2d").drawImage(s,d,u,b,l,0,0,c,$),new Promise(h=>p.toBlob(h,"image/jpeg",.84))},a=Math.min(1,1600/Math.max(s.width,s.height)),o=await n(Math.round(s.width*a),Math.round(s.height*a),0,0,s.width,s.height),r=Math.min(s.width,s.height),i=await n(240,240,(s.width-r)/2,(s.height-r)/2,r,r);return s.close?.(),{full:o,thumb:i}}async function To(t,s){let{full:n,thumb:a}=await Eo(s),o=xs(t),r=Date.now();await ne(["full","thumbs"],"readwrite",(i,c)=>{i.put({key:o,day:t,blob:n,at:r}),c.put({key:o,day:t,thumb:a,at:r})}),Os()}async function Fo(t){let s=xs(t);await ne(["full","thumbs"],"readwrite",(n,a)=>{n.delete(s),a.delete(s)}),Os()}async function Ns(){if(Nn())try{await ne(["full","thumbs"],"readwrite",(t,s)=>{t.delete(Fs()),s.delete(Fs())}),Os()}catch{}}var In=t=>{let[s,n]=k("");return B(()=>{if(!t){n("");return}let a=URL.createObjectURL(t);return n(a),()=>URL.revokeObjectURL(a)},[t]),s},Is=({blob:t,cls:s=""})=>{let n=In(t);return n?e`<img class=${s} src=${n} alt="" />`:e`<span class=${s}></span>`},Dt=(t,s={weekday:"long",day:"numeric",month:"long"})=>V(t,s),pt=()=>P();function qo(t){let s=ot(null);return[e`<input ref=${s} type="file" accept="image/*" hidden onChange=${a=>{let o=a.target.files?.[0];a.target.value="",o&&t(o)}} />`,()=>s.current?.click()]}async function xo(t,s){try{await To(t,s),D(15),F(t===pt()?"Today’s photo saved":`Saved for ${Dt(t,{day:"numeric",month:"short"})}`)}catch{F("Couldn’t save that photo. Try another one")}}function Ln(){let t=Rs();if(!Nn())return null;let s=t?.find(a=>a.day===pt()),n=t?.length||0;return e`<button class="card dayone-card tap" onClick=${Oo}>
    ${s?e`<${Is} blob=${s.thumb} cls="d1-ic" />`:e`<span class="row-ic tinted d1-ic" style="--c:#AEB6C6">${g.camera()}</span>`}
    <span class="cc-main"><b>Day One</b>
      <span>${s?`Today’s photo saved · ${n} ${n===1?"day":"days"} so far`:"Add today’s photo, seen through your eyes"}</span></span>
    <span class="row-chev">${g.chevron()}</span>
  </button>`}function Oo(){D(8),O(t=>e`<${Ro} close=${t} />`,{tall:!0})}function Ro({close:t}){let s=Rs(),n=ot(pt()),[a,o]=qo(l=>xo(n.current,l)),r=Object.fromEntries((s||[]).map(l=>[l.day,l])),i=r[pt()],c=new Date().getFullYear(),$=(s||[]).filter(l=>l.day.startsWith(String(c))).length,d=l=>{n.current=l,o()},u=new Date().getMonth(),b=[...new Set([u,...(s||[]).filter(l=>l.day.startsWith(String(c))).map(l=>+l.day.slice(5,7)-1)])].sort((l,p)=>p-l);return e`
    <${T} title="Day One" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body d1">
      ${a}
      <p class="d1-lede">Your year, seen through your eyes.</p>
      <p class="d1-sub">One photo a day: your walk, the gym, a sunrise. Photos from smart glasses work too, once they’re in your camera roll.</p>
      ${i?e`<div class="d1-today"><${Is} blob=${i.thumb} cls="d1-today-img" />
          <div><b>Today</b><span>${Dt(pt())}</span>
            <div class="d1-today-btns"><button class="link sm b" onClick=${()=>d(pt())}>Replace</button><button class="link sm" onClick=${()=>Bn(pt())}>View</button></div></div></div>`:e`<button class="btn btn-primary block big" onClick=${()=>d(pt())}>${g.camera()} Add Today’s Photo</button>`}
      <button class="btn btn-tinted block" disabled=${$<3} onClick=${()=>Lo(c)}>Make Time-Lapse</button>
      ${$<3&&e`<p class="d1-note">Add photos on ${3-$} more ${3-$===1?"day":"days"} to make your first time-lapse.</p>`}
      ${b.map(l=>e`<${No} key=${l} year=${c} month=${l} byDay=${r} onAdd=${d} />`)}
      <p class="d1-foot">Photos stay on this phone only. They aren’t uploaded to Renuvia or included in backups, and removing Renuvia from your phone removes them.</p>
    </div>`}function No({year:t,month:s,byDay:n,onAdd:a}){let o=new Date(t,s,1),r=new Date(t,s+1,0).getDate(),i=(o.getDay()+6)%7,c=pt();return e`<section class="d1-month">
    <h3>${o.toLocaleDateString("en-GB",{month:"long"})}</h3>
    <div class="d1-grid">
      ${["M","T","W","T","F","S","S"].map(($,d)=>e`<span class="d1-wd" key=${`w${d}`}>${$}</span>`)}
      ${[...Array(i)].map(($,d)=>e`<span key=${`l${d}`}></span>`)}
      ${[...Array(r)].map(($,d)=>{let u=P(new Date(t,s,d+1)),b=n[u],l=u>c;return b?e`<button class="d1-day has" key=${u} aria-label=${Dt(u)} onClick=${()=>Bn(u)}><${Is} blob=${b.thumb} /></button>`:e`<button class="d1-day ${u===c?"today":""}" key=${u} disabled=${l} aria-label=${`Add a photo for ${Dt(u)}`} onClick=${()=>a(u)}>${d+1}</button>`})}
    </div>
  </section>`}function Bn(t){O(s=>e`<${Io} day=${t} close=${s} />`,{tall:!0})}function Io({day:t,close:s}){let[n,a]=k(null);B(()=>{Rn(t).then(a).catch(()=>{})},[t]);let o=In(n?.blob),r=()=>st({title:"Remove this photo?",text:`The photo for ${Dt(t)} will be removed from this phone.`,confirm:"Remove Photo",onConfirm:async()=>{await Fo(t),s(),F("Photo removed")}});return e`
    <${T} title=${Dt(t,{day:"numeric",month:"long"})} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body d1-photo">
      ${o?e`<img src=${o} alt=${`Your photo for ${Dt(t)}`} />`:e`<div class="d1-photo-wait"></div>`}
      <button class="btn btn-plain danger block" onClick=${r}>Remove Photo</button>
    </div>`}var Wt=1080,Q=1920;function Lo(t){O(s=>e`<${Wo} year=${t} close=${s} />`,{tall:!0})}var Pn=()=>typeof MediaRecorder>"u"?"":["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"].find(t=>MediaRecorder.isTypeSupported?.(t))||"",Bo=()=>!!Pn()&&!!HTMLCanvasElement.prototype.captureStream,Wn=t=>Math.min(.6,Math.max(.15,25/Math.max(1,t)));function Po(t,s){let n=new Date(s,0,1).getTime(),a=[...t.quits||[]].sort((o,r)=>x(r)-x(o))[0];return{days:a?Math.floor(x(a)/864e5):null,label:a?`days ${a.label.toLowerCase()} free`:"",workouts:(t.fitness?.workouts||[]).filter(o=>o.start>=n).length,beaten:(t.cravings||[]).filter(o=>o.beaten&&o.t>=n).length}}function Wo({year:t,close:s}){let[n,a]=k("ready"),[o,r]=k(0),[i,c]=k(null),$=ot(null),d=ot(!1),b=(Rs()||[]).filter(v=>v.day.startsWith(String(t))),l=Math.round(2.2+b.length*Wn(b.length)+3);B(()=>()=>{d.current=!0,Ms(!1),i?.url&&URL.revokeObjectURL(i.url)},[]);let p=async()=>{D(12),a("making"),r(0),d.current=!1,Ms(!0);try{let v=await Yo($.current,b.map(m=>m.day),Po(N(),t),t,r,()=>d.current);if(!v)return;c({...v,url:URL.createObjectURL(v.blob)}),a("done"),D([20,40,30])}catch(v){console.warn(v),a("failed")}finally{Ms(!1)}},h=()=>`renuvia-day-one-${t}.${i.type.includes("mp4")?"mp4":"webm"}`,y=async()=>{D(8);let v=new File([i.blob],h(),{type:i.type.split(";")[0]});if(navigator.canShare?.({files:[v]})){try{await navigator.share({files:[v],title:"My year, seen through my eyes"})}catch{}return}Object.assign(document.createElement("a"),{href:i.url,download:h()}).click()};return e`
    <${T} title="Time-lapse" right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body d1-tl">
      <div class="d1-tl-stage"><canvas ref=${$} width=${Wt} height=${Q} class=${n==="done"?"hidden":""}></canvas>
        ${n==="done"&&e`<video src=${i.url} controls playsinline autoplay muted loop></video>`}</div>
      ${n==="ready"&&e`
        <p class="d1-tl-t">${b.length} days in ${t} · about ${l} seconds</p>
        ${Bo()?e`<button class="btn btn-primary block big" onClick=${p}>Make My Time-Lapse</button>
          <p class="d1-note">Keep Renuvia open while it’s made. It takes about as long as the video.</p>`:e`<p class="d1-note">This browser can’t make videos. Try it in Safari on your iPhone.</p>`}`}
      ${n==="making"&&e`<div class="d1-prog"><i style=${`width:${Math.round(o*100)}%`}></i></div><p class="d1-note">Making your time-lapse… ${Math.round(o*100)}%</p>`}
      ${n==="done"&&e`<button class="btn btn-primary block big" onClick=${y}>${g.share()} Share or Save</button>`}
      ${n==="failed"&&e`<p class="d1-note">Something went wrong making the video. Try again.</p><button class="btn btn-tinted block" onClick=${p}>Try Again</button>`}
    </div>`}async function Yo(t,s,n,a,o,r){let i=t.getContext("2d"),c=Wn(s.length),$=2.2,u=$+s.length*c+3,b=Pn(),l=t.captureStream(30),p=new MediaRecorder(l,{mimeType:b,videoBitsPerSecond:8e6}),h=[];p.ondataavailable=f=>{f.data?.size&&h.push(f.data)};let y=new Promise(f=>{p.onstop=f}),v=new Map,m=async f=>{if(f<0||f>=s.length||v.has(f))return;v.set(f,null);let M=await Rn(s[f]);M?.blob&&v.set(f,await createImageBitmap(M.blob))};for(let f=0;f<6;f++)await m(f);let S=()=>{let f=i.createLinearGradient(0,0,0,Q);f.addColorStop(0,"#0d1a33"),f.addColorStop(1,"#04060b"),i.fillStyle=f,i.fillRect(0,0,Wt,Q)},w=(f,M,W,K=700,Y="#fff",Z=0)=>{i.fillStyle=Y,i.font=`${K} ${W}px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif`,i.textAlign="center","letterSpacing"in i&&(i.letterSpacing=`${Z}px`),i.fillText(f,Wt/2,M),"letterSpacing"in i&&(i.letterSpacing="0px")},C=(f,M=1)=>{i.globalAlpha=M,w("RENUVIA",f,40,700,"rgba(255,255,255,0.9)",14),i.globalAlpha=1},A=(f,M)=>{let W=Math.max(Wt/f.width,Q/f.height)*M,K=f.width*W,Y=f.height*W;i.drawImage(f,(Wt-K)/2,(Q-Y)/2,K,Y)},R=f=>{let M=i.createLinearGradient(0,Q-420,0,Q);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(1,"rgba(0,0,0,0.55)"),i.fillStyle=M,i.fillRect(0,Q-420,Wt,420),i.textAlign="left",i.fillStyle="#fff",i.font='700 64px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif',i.fillText(new Date(`${s[f]}T12:00:00`).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),80,Q-150),i.font='500 40px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif',i.fillStyle="rgba(255,255,255,0.75)",i.fillText(`Day ${f+1}`,80,Q-92)},H=f=>{if(f<$){S();let Z=Math.min(1,f/.6);i.globalAlpha=Z,w("Your year,",Q/2-40,104),w("seen through your eyes.",Q/2+80,72,600,"rgba(255,255,255,0.85)"),i.globalAlpha=1,C(Q-160,Z),w(String(a),200,44,600,"rgba(255,255,255,0.6)");return}let M=f-$,W=Math.floor(M/c);if(W<s.length){let Z=v.get(W),Yt=(M-W*c)/c;Z&&(S(),A(Z,1.04-.04*Yt)),R(W),C(200,.85);return}let K=f-$-s.length*c;S(),i.globalAlpha=Math.min(1,K/.5),w(`${s.length} ${s.length===1?"day":"days"}`,Q/2-260,120),w("seen through your eyes",Q/2-170,52,600,"rgba(255,255,255,0.8)");let Y=Q/2;n.days!=null&&(w(String(n.days),Y,96),w(n.label,Y+62,44,500,"rgba(255,255,255,0.7)"),Y+=200),n.workouts&&(w(String(n.workouts),Y,96),w(n.workouts===1?"workout":"workouts",Y+62,44,500,"rgba(255,255,255,0.7)"),Y+=200),C(Q-200),w("Turn intentions into transformation.",Q-130,36,500,"rgba(255,255,255,0.6)"),i.globalAlpha=1};H(0),p.start(500);let X=performance.now();return await new Promise(f=>{let M=()=>{if(r()){f();return}let W=(performance.now()-X)/1e3;if(W>=u){f();return}let K=Math.floor((W-$)/c);for(let Y=Math.max(0,K);Y<K+6;Y++)m(Y);for(let[Y,Z]of v)Y<K-1&&Z&&(Z.close?.(),v.delete(Y));H(W),o(W/u),requestAnimationFrame(M)};requestAnimationFrame(M)}),p.stop(),await y,l.getTracks().forEach(f=>f.stop()),v.forEach(f=>f?.close?.()),r()?null:(o(1),{blob:new Blob(h,{type:b}),type:b})}var jo=ut(()=>import("./c-TZSJJYAM.js"),"startWorkout"),Go=ut(()=>import("./c-TZSJJYAM.js"),"openLogger");function Ls(t){let s=Date.now(),n=Math.min(...t.map(a=>x(a,s)/U));ge(be(t,n,t.reduce((a,o)=>a+at(o,x(o,s)),0)))}function _o(t){let s=Date.now(),n=o=>Math.floor(x(o,s)/U),a=Math.floor(Math.min(...t.map(o=>x(o,s)))/U);O(o=>e`<${T} title="Share a streak" right=${e`<button class="link b" onClick=${o}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>e`<button class="row tap" key=${r.id} onClick=${()=>{o(),setTimeout(()=>Ls([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${bt} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${n(r)} day${n(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${g.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{o(),setTimeout(()=>Ls(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${g.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${a} day${a===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${g.chevron()}</span></button>
      </div>
    </div>`)}function Yn({s:t,go:s}){let n=t.fitness||{},a=n.active,o=b=>Math.max(0,...(n.workouts||[]).filter(l=>l.rid===b.id).map(l=>l.start)),r=[...n.routines||[]].sort((b,l)=>o(b)-o(l))[0],i=(n.workouts||[]).some(b=>P(new Date(b.start))===P()),[c,$,d,u]=a?[a.name,"Workout in progress","Resume",Go]:i?["Trained today",r?`Next up: ${r.name}`:"Nice work","Open",()=>s("fitness")]:r?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>jo(r)]:["Start training","Pick a starter plan or log a workout","Go",()=>s("fitness")];return e`<button class="card fx-home tap ${a?"live":""}" onClick=${u}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${i&&!a?g.check():g.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${$}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}var jn=new Set;function Qr({s:t,go:s}){let n=J(6e4),a=P(),o=t.checkins[a],r=t.quits.reduce((C,A)=>C+(A.monthly||0),0),i=new Date(n).getHours(),c=i<5?"Up late":i<12?"Good morning":i<18?"Good afternoon":"Good evening",$=t.goals.filter(C=>C.type==="habit"),d=t.quits.length>0,u=d&&t.quits.every(C=>C.start===t.quits[0].start),[b,l]=k(null),p=t.quits.find(C=>C.id===b)||t.quits[0],h=p?x(p,n)/U:0,y=Math.ceil((Ot-n)/U),v=t.quits.filter(C=>rt(C)),m=t.quits.filter(C=>x(C,n)>0),S=()=>{D(),m.length===1?Ls(m):_o(m)},w=()=>Promise.all([Promise.resolve(nt()).catch(()=>{}),Nt(),ct()]);return e`<${Ut} title="RENUVIA" brand eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${ie} titleRight=${e`<${vn} />`} onRefresh=${w}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>s("profile")}><${Ct} a=${t.social?.avatar} name=${he()} size=${36} /></button><span>${c}${he()?`, ${he()}`:""}.</span></p>
    <${_a} />

    ${!d&&e`<section class="group first"><h2 class="group-h">Training</h2><${Yn} s=${t} go=${s} /></section>`}

    <section class="group ${d?"first":""}">
      ${m.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${S}>${g.share()} Share</button></div>`:e`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?e`<div class="stack">
        ${t.quits.map(C=>e`<${zo} key=${C.id} q=${C} />`)}
        ${t.quits.length<Mt.length&&e`<${Ko} />`}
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
          <span class="cc-main"><b>Checked in · feeling ${Tt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(C=>`${C.label} craving ${o[C.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${g.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${g.chevron()}</span>
      </button>
      ${d&&e`<div class="mt8"><${Yn} s=${t} go=${s} /></div>`}
      ${$.length>0&&e`<div class="card list mt8">
        ${$.map(C=>e`<${Qo} key=${C.id} g=${C} />`)}
      </div>`}
      <div class="mt8"><${Ln} /></div>
    </section>

    ${v.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${v.map(C=>{let A=x(C,n)/36e5,R=Ma(C,A);return e`<button class="row tap body-row" onClick=${()=>ae(C.id)}>
            <span class="row-ic tinted" style="--c:${C.color}" title=${R.current?R.current.area:"Getting started"}><${Fa} area=${R.current?R.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${R.current?R.current.title:"Just getting started"}</span>
              <span class="row-sub">${R.current?R.current.text:"Your first changes start within hours."}</span>
              ${R.next&&e`<span class="row-next">Next: ${R.next.title.toLowerCase()} in ${ft(R.next.h/24-A/24)}</span>`}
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
        <button class="sup-slip" onClick=${()=>Ds()}>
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

    ${d&&e`<${en} s=${t} />`}

    <${qa} s=${t} />

    ${d&&e`<${Tn} s=${t} />`}

    <${Ja} />

    ${d&&e`<${Ho} s=${t} monthly=${r} now=${n} />`}

    ${d&&e`<${Fn} s=${t} />`}

    ${d&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!u&&e`<${z} small options=${t.quits.map(C=>({value:C.id,label:C.label}))} value=${p.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${Gt.map((C,A)=>{let R=h>=C.days,H=!R&&(A===0||h>=Gt[A-1].days);return e`<div class="badge ${R?"got":""} ${H?"next":""}">
            <div class="badge-medal">${R?g.check():C.short}</div>
            <div class="badge-l">${C.label}</div>
            <div class="badge-s">${R?"Earned":`in ${ft(C.days-h)}`}</div>
          </div>`})}
      </div>
      ${u&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${y>0?e`
      <button class="card ny-card tap" onClick=${Fe}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${y} day${y===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${De}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function Ho({s:t,monthly:s,now:n}){let a=qn(t,n);if(!(s>0)&&!a.perDay)return null;let o=a.hours>=10?Math.round(a.hours):a.hours.toFixed(1),r=t.quits.filter(c=>c.monthly>0),i=r.length>0&&r.every(c=>c.costPer==="week");return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${s>0&&e`<button class="wb-col tap" onClick=${xe}>
          <span class="kicker">${g.pound()} Money</span>
          <${Uo} quits=${t.quits} />
          <span class="mc-sub">${i?`${_(s/Zs,0)} a week`:`${_(s,0)} a month`} · ${_(s*12,0)} a year</span>
        </button>`}
        ${a.perDay>0&&e`<button class="wb-col tap" onClick=${On}>
          <span class="kicker">${g.clock()} Time</span>
          <div class="mc-big">${o}<small> hrs</small></div>
          <span class="mc-sub">About ${xn(a.perDay)} a day</span>
        </button>`}
      </div>
      ${s>0&&e`<button class="wb-wish tap" onClick=${xe}><${Vo} s=${t} /></button>`}
    </div>
  </section>`}function Uo({quits:t}){let s=J(1e3);return e`<div class="mc-big">${_(t.reduce((n,a)=>n+at(a,x(a,s)),0))}</div>`}function Ko(){return e`<button class="card quit-card qc-add tap" onClick=${ee} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${g.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${g.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function zo({q:t}){let s=J(1e3),n=tt(t).getTime();if(n>s){let{d:b,h:l,m:p}=We(n-s);return e`<button class="card quit-card tap" onClick=${()=>se(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${bt} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${b}</b><small>${b===1?"day":"days"}</small></span><span><b>${it(l)}</b><small>hrs</small></span><span><b>${it(p)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${tt(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let a=x(t,s),{d:o,h:r,m:i,s:c}=We(a),$=a/U,d=$e($),u=!!d.prev&&$-d.prev.days<1&&!jn.has(`${t.id}:${d.prev.days}`);return u&&jn.add(`${t.id}:${d.prev.days}`),e`<button class="card quit-card tap" onClick=${()=>se(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${bt} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${_(at(t,a))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${o}</b><small>${o===1?"day":"days"}</small></span>
        <span><b>${it(r)}</b><small>hrs</small></span>
        <span><b>${it(i)}</b><small>min</small></span>
        <span class="qc-sec"><b>${it(c)}</b><small>sec</small></span>
      </div>
      <${kt} pct=${d.pct} size=${70} stroke=${8} color=${t.color} live className=${u?"ring-burst":""}>
        ${d.next?e`<span class="ring-txt" aria-label=${`Next milestone ${Je[d.next.days]}, ${Xe(d.next.days-$)} to go`}><small>next</small><b>${Je[d.next.days]}</b><small>in ${Xe(d.next.days-$)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${ft(d.next.days-$)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Qo({g:t}){let s=(t.ticks||[]).includes(P()),n=qt(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${mt} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:me(t)}</span></span>
    <button class="tick ${s?"on":""}" style="--c:${t.color}" aria-pressed=${s} aria-label=${`Mark ${t.name} done today`}
      onClick=${a=>{a.stopPropagation(),Rt(t.id)}}>${g.check()}</button>
  </div>`}var Oe=(t,s=Date.now())=>t.quits.reduce((n,a)=>n+at(a,x(a,s)),0);function Vo({s:t}){let s=J(6e4),n=Oe(t,s),a=[...t.wishlist].sort((i,c)=>i.price-c.price);if(!a.length)return e`<div class="wish-line add"><span class="wish-ic">${g.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let o=a.filter(i=>i.price<=n),r=a.find(i=>i.price>n);return e`<div class="wish-line">
    ${o.length>0&&e`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${r&&e`<div class="wl-next"><span>Next: ${r.emoji} ${r.name}</span><b>${Math.floor(n/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/r.price*100)}%"></i></div>`}
  </div>`}function xe(){O(t=>e`<${Jo} close=${t} />`,{tall:!0})}function Jo({close:t}){let s=N(),n=J(1e3),a=Oe(s,n),[o,r]=k("🎁"),[i,c]=k(""),[$,d]=k(""),u=[...s.wishlist].sort((h,y)=>h.price-y.price),b=new Set(s.wishlist.map(h=>h.name.toLowerCase())),l=h=>{D(10),j(y=>{y.wishlist.push({id:$t(),emoji:h.emoji||"🎁",name:h.name.trim().slice(0,40),price:+h.price})})},p=i.trim()&&parseFloat($)>0;return e`
    <${T} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${_(a)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${u.length===0&&e`<${ue} icon=${g.gift()} color="#FFD60A" title="Nothing to save for yet" text="Pick something below, or add your own, and see how close your savings get you." />`}
      ${u.length>0&&e`<${E} header="Saving for">
        ${u.map(h=>{let y=Math.min(1,a/h.price);return e`<div class="row wish-row" key=${h.id}>
            <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
            <span class="row-main"><span class="row-title">${h.name}</span>
              <span class="row-sub">${y>=1?"✓ You could buy this now":`${_(h.price-a,0)} to go · ${Math.floor(y*100)}%`}</span>
              <span class="wl-bar"><i style="width:${y*100}%;${y>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${_(h.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${h.name}`} onClick=${()=>j(v=>{v.wishlist=v.wishlist.filter(m=>m.id!==h.id)})}>${g.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${o} onInput=${h=>r(h.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${i} onInput=${h=>c(h.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${$} onInput=${h=>d(h.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!p} onClick=${()=>{l({emoji:o,name:i,price:parseFloat($)}),c(""),d(""),r("🎁")}}>Add</button>
        </div>
      <//>
      ${Ne.some(h=>!b.has(h.name.toLowerCase()))&&e`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Ne.filter(h=>!b.has(h.name.toLowerCase())).map(h=>e`<button class="row tap" key=${h.name} onClick=${()=>l(h)}>
          <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
          <span class="row-main"><span class="row-title">${h.name}</span></span>
          <span class="row-detail">${_(h.price,0)}</span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var Xo=ut(()=>import("./c-JWCJVC7J.js"),"openAdmin"),Zo=ut(()=>import("./c-FOFBT6DC.js"),"openPrivacy"),ti=ut(()=>import("./c-3MHOEMVK.js"),"openCredits"),q={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function ei(){let[t,s]=k(an());B(()=>nn(s),[]),J(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(r=>{let i=Math.round((Date.now()-r)/6e4);return i<1?"just now":i<60?`${i} min ago`:`${Math.round(i/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:g.refresh,synced:g.cloud,offline:g.wifiOff,error:g.alert,idle:g.cloud}[t.state]();return e`<${I} icon=${o} tint=${t.state==="error"?q.danger:q.settings} title="Account sync" sub=${a} onClick=${()=>{D(),nt()}} />`}function Gn(){let[t,s]=k(N());return B(()=>ht(n=>s(n)),[]),t}var si=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function ai({s:t}){let s=J(6e4),n=t.quits.filter(i=>tt(i).getTime()<=s),a=n.length?Math.max(...n.map(i=>Math.floor(x(i,s)/864e5))):0,o=Oe(t,s),r=oa(t);return e`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${_(o,0)}</b><span>saved</span></div>
    <div><b>${r}</b><span>check-in streak</span></div>
  </div>`}function ni({s:t}){let s=Array.from({length:7},(i,c)=>{let $=dt(new Date,c-6);return{d:$,mood:t.checkins[P($)]?.mood||0}}),n=s.map(i=>i.mood).filter(Boolean),a=n.length?Tt[Math.round(n.reduce((i,c)=>i+c,0)/n.length)-1]:null,o=t.cravings.filter(i=>i.beaten&&i.t>Date.now()-7*864e5).length,r=[o&&`${o} ${o===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return e`<button class="card prog-card tap" onClick=${De} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${g.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${s.map(({d:i,mood:c},$)=>e`<div key=${$} class="pc-day ${$===6?"today":""}">
      <small>${i.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${c?"has":""} style=${c?`--c:${Us[c-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function yl({s:t}){let[s,n]=k(0),a=async()=>{await Promise.all([Promise.resolve(nt()).catch(()=>{}),$a().catch(()=>{}),Nt(),ct()]),n(v=>v+1)},o=t.profile,r=et()?.user||{},i=Ft(o),c=le(i,o.heightCm),$=je(c),d=t.quits.filter(v=>rt(v)),u=Va(),b=J(6e4),l=Kt(),p=te(),h=[...new Set(p.items.filter(v=>v.kind==="cheer"&&v.data?.kind==="water"&&b-v.at<7*864e5).map(v=>v.who.firstName))],y=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${mi}>${g.gear()}</button>`;return e`<${Ut} title="Profile" titleRight=${y} onRefresh=${a}>
    <${za} key=${s} s=${t} />
    ${t.quits.length>0&&e`<${ai} s=${t} />`}
    <section class="group"><${Ka} s=${t} waterers=${h} /></section>
    <section class="group"><${ni} s=${t} /></section>
    <section class="group"><${Ua} earned=${Ha(t,b)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Qa("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${q.social}`}>${g.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${t.quits.map(v=>{let m=tt(v).getTime(),S=Math.floor((b-m)/864e5);return e`<${I} key=${v.id} icon=${e`<${bt} q=${v} />`} tint=${v.color} title=${v.label}
          detail=${m>b?"Quit day soon":si(S,"day")} chevron onClick=${()=>se(v.id)} />`})}
      ${t.quits.length<Mt.length&&e`<${I} icon=${g.plus()} tint=${q.tools} title="Add something to quit" chevron onClick=${ee} />`}
    <//>

    <${E} header="Staying quit">
      <${I} icon=${g.heart()} tint=${q.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${zt} />
      <${I} icon=${g.mail()} tint=${q.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${xa} />
      <${I} icon=${g.calendar()} tint=${q.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(v=>!v.outcome&&v.date>=P()).length||"Add"} chevron onClick=${ve} />
      ${t.quits.some(v=>v.monthly>0)&&e`<${I} icon=${g.gift()} tint=${q.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${xe} />`}
    <//>

    <${E} header="Health">
      ${d.length>0&&e`<${I} icon=${g.pulse()} tint=${q.health} title="Recovery timeline" chevron onClick=${()=>ae(d[0].id)} />`}
      <${I} icon=${g.person()} tint=${q.health} title="Body" chevron onClick=${ii}
        detail=${e`<span class="body-detail">${i?`${i.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${$.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${I} icon=${g.users()} tint=${q.social} title="Buddies" detail=${u.loaded?u.incoming.length?`${u.incoming.length} new`:u.buddies.length||"Add":""} chevron onClick=${Xa} />    <//>


    <${E} header="Settings">
      <${I} icon=${g.bell()} tint=${q.settings} title="Notifications" detail=${es()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${li} />
      <${I} icon=${g.shield()} tint=${q.settings} title="Your data & privacy" chevron onClick=${di} />
      <${I} icon=${g.compass()} tint=${q.settings} title="Show the tour again" chevron onClick=${Dn} />
      ${r.isAdmin&&e`<${I} icon=${g.sliders()} tint=${q.settings} title="Admin" chevron onClick=${Xo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${ie}</span>
      <${oi} />
    </div>
  <//>`}function oi(){let t=navigator.serviceWorker,[s,n]=k(!!t?.controller),[a,o]=k(""),[r,i]=k(!1);B(()=>{if(!t)return;let u=()=>{n(!!t.controller);try{t.controller?.postMessage("version")}catch{}},b=l=>{l.data?.swVersion&&o(String(l.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return t.addEventListener("message",b),t.addEventListener("controllerchange",u),u(),()=>{t.removeEventListener("message",b),t.removeEventListener("controllerchange",u)}},[]);let c="renuvia-v126".replace(/^(?:novum|renuvia)-v/,""),$=async()=>{if(!(r||!window.__novumCheckUpdate)){D(),i(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{i(!1)}}},d=s?a&&a!==c?`Offline copy ${a}`:"Offline copy ready":"Offline copy not running";return e`<button class="tiny app-status" onClick=${$}>Version ${c} · ${d}<br />${r?"Checking…":"Tap to check for updates"}</button>`}function ii(){O(t=>e`<${ri} close=${t} />`,{tall:!0})}function ri({close:t}){let n=Gn().profile,a=Ft(n),o=le(a,n.heightCm),r=je(o),i=Ye(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return e`
    <${T} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${I} icon=${g.ruler()} tint=${q.health} title="Age and height" detail=${`${i??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${$i} />
        <${I} icon=${g.scale()} tint=${q.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${Ss} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${r.tone}">${r.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function li(){O(t=>e`<${ci} close=${t} />`,{tall:!0})}function ci({close:t}){let s=Gn();return e`
    <${T} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Ei} s=${s} header=${null} /></div>`}function di(){O(t=>e`<${ui} close=${t} />`,{tall:!0})}function ui({close:t}){let s=ot(),n=async a=>{let o=a.target.files[0];if(a.target.value="",!o)return;let r=await o.text(),i="";try{let c=JSON.parse(r);i=c.exportedAt?` from ${V(new Date(c.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}st({title:"Restore backup",text:`Replace everything in your account with the backup${i}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{Xs(r),F("Backup restored")}catch(c){F(c.message)}}})};return e`
    <${T} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${ei} />
        <${I} icon=${g.doc()} tint=${q.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Zo} />
        <${I} icon=${g.star()} tint=${q.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${ti} />
      <//>
      <${E} header="Backups">
        <${I} icon=${g.share()} tint=${q.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${pi} />
        <${I} icon=${g.download()} tint=${q.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>s.current.click()} />
        <input type="file" accept="application/json,.json" ref=${s} onChange=${n} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${I} icon=${g.undo()} tint=${q.danger} title="Start over" danger onClick=${()=>st({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{St(),Ns(),re(Vs()),F("Fresh start")}})} />
      <//>
    </div>`}async function pi(){let t=et()?.user||{},s=Js({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`renuvia-backup-${P()}.json`,a=new File([s],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[a]})){await navigator.share({files:[a],title:"Renuvia backup"});return}}catch(r){if(r.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),F("Backup saved")}function $i(){O(t=>e`<${hi} close=${t} />`)}function hi({close:t}){let s=N().profile,[n,a]=k(s.dob||""),[o,r]=k(s.heightCm?String(s.heightCm):""),i=/^\d{4}-\d{2}-\d{2}$/.test(n)&&zs(n)<new Date,c=i&&+o>=100&&+o<=250,$=async()=>{if(n!==s.dob)try{await de({dob:n})}catch(d){F(d.message);return}j(d=>{d.profile.dob=n,d.profile.heightCm=Math.round(+o)}),D(12),t()};return e`
    <${T} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?`${Ye({dob:n})} years old`:""}>
        <${G} label="Date of birth"><input type="date" max=${P()} value=${n} onInput=${d=>a(d.target.value)} /><//>
        <${G} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${d=>r(d.target.value)} /><//>
      <//>
    </div>`}function mi(){O(t=>e`<${fi} close=${t} />`,{tall:!0})}function fi({close:t}){let s=et()?.user||{},[n,a]=k({firstName:s.firstName||"",lastName:s.lastName||"",username:s.username||""}),[o,r]=k(null),[i,c]=k(!1),$=Object.keys(n).some(l=>n[l].trim()!==(s[l]||"")),d=l=>p=>a({...n,[l]:p.target.value}),u=async()=>{c(!0),r(null);let l=Object.fromEntries(Object.keys(n).filter(p=>n[p].trim()!==(s[p]||"")).map(p=>[p,n[p].trim()]));try{await de(l),D(15),F("Account updated"),r(null)}catch(p){r({err:p.message})}c(!1)},b=()=>st({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await bi()}});return e`
    <${T} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!$||i} onClick=${u}>${i?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${o?.err?e`<span class="err">${o.err}</span>`:`Member since ${s.createdAt?V(new Date(s.createdAt)):"–"}`}>
        <${G} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${l=>a({...n,firstName:Qe(l.target.value)})} /><//>
        <${G} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${l=>a({...n,lastName:Qe(l.target.value)})} /><//>
        <${G} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${d("username")} /><//>
        <${I} title="Email" detail=${s.email} chevron onClick=${gi} />
      <//>
      <${E}>
        <${I} icon=${g.key()} tint=${q.settings} title="Change password" chevron onClick=${yi} />
        <${I} icon=${g.phone()} tint=${q.settings} title="Logged-in devices" chevron onClick=${Di} />
        <${I} icon=${g.logout()} tint=${q.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${E} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${I} icon=${g.trash()} tint=${q.danger} title="Delete account" danger onClick=${ki} />
      <//>
    </div>`}async function bi(){let t=et()?.user?.id;try{await rn()}catch{}try{await fe()}catch{}ss(),Ce(),await pa(),Be({wipe:!0}),t&&$s(t)}function gi(){O(t=>e`<${vi} close=${t} />`)}function vi({close:t}){let[s,n]=k(""),[a,o]=k("email"),[r,i]=k(""),[c,$]=k(0),[d,u]=k(""),[b,l]=k(!1),p=s.trim().toLowerCase(),h=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)&&p!==(et()?.user?.email||"").toLowerCase(),y=async S=>{await de({email:p,emailToken:S}),D(20),F("Email updated"),t()},v=async()=>{l(!0),u("");try{(await da(p,et()?.user?.firstName)).skipped?await y():($(Date.now()),o("code"))}catch(S){u(S.message)}l(!1)},m=async(S=r)=>{if(!(b||S.length!==6)){l(!0),u("");try{let w=await ua(p,S);await y(w.emailToken)}catch(w){u(w.message),i(""),l(!1)}}};return e`
    <${T} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?e`
        <${E} footer=${d?e`<span class="err">${d}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${G} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${s} onInput=${S=>{u(""),n(S.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!h||b} onClick=${v}>${b?"Sending…":"Send Code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${p}</b>.</p>
        <${as} value=${r} onChange=${S=>{u(""),i(S)}} onComplete=${m} />
        ${d&&e`<p class="wiz-err">${d}</p>`}
        <button class="btn btn-primary block" disabled=${r.length!==6||b} onClick=${()=>m()}>${b?"Confirming…":"Confirm"}</button>
        <${ns} sentAt=${c} onResend=${v} />`}
    </div>`}function yi(){O(t=>e`<${wi} close=${t} />`)}function wi({close:t}){let[s,n]=k(""),[a,o]=k(""),[r,i]=k(""),[c,$]=k(!1),d=s&&a.length>=8,u=async()=>{$(!0),i("");try{await ha(s,a),D(15),F("Password changed"),t()}catch(b){i(b.message)}$(!1)};return e`
    <${T} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!d||c} onClick=${u}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?e`<span class="err">${r}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${G} label="Current"><input type="password" autocomplete="current-password" value=${s} onInput=${b=>n(b.target.value)} /><//>
        <${G} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${b=>o(b.target.value)} /><//>
      <//>
    </div>`}function ki(){O(t=>e`<${Si} close=${t} />`)}function Si({close:t}){let[s,n]=k(""),[a,o]=k(!1),[r,i]=k(""),[c,$]=k(!1),[d,u]=k(null),[b,l]=k(""),[p,h]=k(0),y=ot();B(()=>{d&&setTimeout(()=>y.current?.focus({preventScroll:!0}),350)},[d]);let v=async()=>{let w=et()?.user?.id;ss(),Ce(),St(),ca(null),Be({wipe:!0}),w&&($s(w),fa(w,null));try{localStorage.removeItem(`novum.push:${w}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},m=async(w=b)=>{if(!c){$(!0),i("");try{try{await fe()}catch{}await ma(s,w),await Ns(),D(20),await v()}catch(C){$(!1),l(""),i(C.message),C.data?.needsCode&&u(d||{emailHint:"your email"})}}},S=async()=>{if(!(c||!s)){$(!0),i("");try{let w=await He(s);if(w.skipped)return $(!1),m("");u({emailHint:w.emailHint}),h(Date.now()),l("")}catch(w){i(w.message)}$(!1)}};return e`
    <${T} title="Delete account" left=${e`<button class="link" onClick=${d?()=>{u(null),i(""),l("")}:t}>${d?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${d?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${d.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Wa} email=${d.emailHint} />
          <${as} inputRef=${y} value=${b} onChange=${w=>{i(""),l(w)}} />
          <${ns} sentAt=${p} onResend=${async()=>{try{await He(s),h(Date.now()),l(""),F("New code sent")}catch(w){i(w.message)}}} />
          ${r&&e`<p class="auth-err center">${r}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||c} onClick=${()=>m()}>${c?"Deleting…":"Delete My Account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${r?e`<span class="err">${r}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${G} label="Password"><div class="tf-row"><input type=${a?"text":"password"} autocomplete="current-password" value=${s}
            onInput=${w=>{i(""),n(w.target.value)}} onKeyDown=${w=>w.key==="Enter"&&S()} />
            <${Pa} on=${a} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!s||c} onClick=${S}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function Ss(){O(t=>e`<${Ci} close=${t} />`,{tall:!0})}function Ci({close:t}){let s=N(),[n,a]=k(""),[o,r]=k(P()),i=[...s.profile.weights].sort(($,d)=>d.date.localeCompare($.date)),c=()=>{let $=parseFloat(n);$>20&&$<400&&(D(12),j(d=>{d.profile.weights=d.profile.weights.filter(u=>u.date!==o),d.profile.weights.push({date:o,kg:$})}),a(""),F("Weight logged"))};return e`
    <${T} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${G} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${Ft(s.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${$=>a($.target.value)} onKeyDown=${$=>$.key==="Enter"&&c()} /><//>
        <${G} label="Date"><input type="date" value=${o} max=${P()} onInput=${$=>r($.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log Weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${i.map($=>e`<div class="row" key=${$.date}>
          <span class="row-main"><span class="row-title">${$.kg.toFixed(1)} kg</span><span class="row-sub">${V($.date)}</span></span>
          <span class="row-detail">BMI ${le($.kg,s.profile.heightCm).toFixed(1)}</span>
          ${i.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>j(d=>{d.profile.weights=d.profile.weights.filter(u=>u.date!==$.date)})}>${g.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Ai=t=>{let s=Math.floor((Date.now()-t)/6e4);if(s<2)return"active now";if(s<60)return`${s} min ago`;let n=Math.floor(s/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let a=Math.floor(n/24);return`${a} day${a===1?"":"s"} ago`};function Di(){O(t=>e`<${Mi} close=${t} />`,{tall:!0})}function Mi({close:t}){let[s,n]=k(null),[a,o]=k(""),r=async()=>{o("");try{n(await ba())}catch(d){o(d.message)}};B(()=>{r()},[]);let i=async d=>{D();try{await ga(d.id),F(`Logged out of ${d.device}`),r()}catch(u){F(u.message)}},c=()=>st({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await va(),F("Other devices logged out"),r()}catch(d){F(d.message)}}}),$=s?s.sessions.filter(d=>!d.current).length:0;return e`
    <${T} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${a&&e`<p class="auth-err center">${a}</p>`}
      ${!s&&!a&&e`<${pe} rows=${2} avatar />`}
      ${s&&e`<${E} footer=${s.trusted?`${s.trusted} device${s.trusted===1?" is":"s are"} remembered, so ${s.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${s.sessions.map(d=>e`<div class="row" key=${d.id}>
          <span class="row-ic tinted" style="--c:${d.current?q.health:q.settings}">${/iPhone|Android|iPad/.test(d.device)?g.phone():g.laptop()}</span>
          <span class="row-main"><span class="row-title">${d.device}</span>
            <span class="row-sub">${d.current?"This device":`Last active ${Ai(d.lastSeen)}`} · since ${V(new Date(d.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!d.current&&e`<button class="link sm danger" onClick=${()=>i(d)}>Log out</button>`}
        </div>`)}
      <//>
      ${$>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log Out All Other Devices</button>`}`}
    </div>`}function Ei({s:t,header:s="Notifications"}){let n=t.notifyPrefs,[a,o]=k(Kt()),[r,i]=k(!1),[c,$]=k(""),d=h=>j(y=>{y.notifyPrefs={...y.notifyPrefs,...h}}),u=es(),[,b]=k(0);B(()=>{let h=()=>{document.visibilityState==="visible"&&(o(Kt()),b(y=>y+1))};return document.addEventListener("visibilitychange",h),()=>document.removeEventListener("visibilitychange",h)},[]);let l=async h=>{if(!r){$(""),i(!0);try{h?(await Ba(),F("Notifications on 🔔")):(await fe(),F("Notifications off"))}catch(y){$(y.message)}o(Kt()),i(!1)}},p;return u?Na()&&!Ra()?p="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":Oa()?Ia()==="denied"&&!a.enabled?p=La("denied"):p="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":p="This browser doesn’t support push notifications.":p="Notifications aren’t set up on the server yet.",e`<${E} header=${s} footer=${c?e`<span class="err">${c}</span>`:p}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${q.tools}`}>${g.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${r&&e`<span class="row-sub">Working…</span>`}</span>
      ${u?e`<${lt} on=${a.enabled} label="Notifications" onChange=${l} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${ja()&&e`<${I} icon=${g.phone()} tint=${q.tools} title=${Ya().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ga} />`}
    ${a.enabled&&u&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${g.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${lt} on=${n.milestones} label="Milestones" onChange=${h=>d({milestones:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${g.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&e`<input type="time" class="time-in" value=${n.checkinAt} onChange=${h=>h.target.value&&d({checkinAt:h.target.value})} />`}
        <${lt} on=${n.checkin} label="Check-in reminder" onChange=${h=>d({checkin:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${g.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&e`<input type="time" class="time-in" value=${n.habitsAt} onChange=${h=>h.target.value&&d({habitsAt:h.target.value})} />`}
        <${lt} on=${n.habits} label="Habit nudges" onChange=${h=>d({habits:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${g.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&e`<input type="time" class="time-in" value=${n.recapAt} onChange=${h=>h.target.value&&d({recapAt:h.target.value})} />`}
        <${lt} on=${n.recap} label="Weekly recap" onChange=${h=>d({recap:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${g.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${lt} on=${n.buddies} label="Buddy notifications" onChange=${h=>d({buddies:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${g.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${lt} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${h=>d({nudges:h})} />
      </div>`}
  <//>`}export{Fi as a,Ce as b,De as c,Qi as d,Vi as e,te as f,Ji as g,An as h,er as i,yl as j,dr as k,Cs as l,Qr as m};
