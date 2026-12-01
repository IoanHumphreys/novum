import{a as ss,b as Ra,c as Na,d as Ia,e as La,f as Ba,g as zt,i as Pa,j as be,l as as,m as ja,n as Ga,r as _a,t as Ha}from"./c-QPLNTUAP.js";import{c as Wa,d as ns,e as os,f as Ya}from"./c-3J2B3QGR.js";import{f as tn}from"./c-6TWGYK36.js";import{d as en}from"./c-OA2EKRRS.js";import{d as ge,i as ve}from"./c-WPGFIA4Z.js";import{b as xa,c as Oa,d as ye,e as sn,f as we,g as Qt,j as an}from"./c-D3KBSBPF.js";import{a as is,e as Ka,g as Ua,h as za,i as Mt,m as Qa,n as Va,o as rs,p as Lt,q as Ja,u as Xa,v as Za}from"./c-5XTJ6DVP.js";import{a as U,b as rt,c as Nt,d as gt,e as Xe,f as Ze,g as he,h as me,i as Ea,j as ts,k as fe,l as It,m as at,n as es,p as Ta,q as Fa,t as vt,u as qa}from"./c-QCCIST7R.js";import{A as ga,B as va,C as ya,F as Ue,H as wa,X as ze,aa as ka,ba as Sa,c as st,ca as Ca,d as da,f as He,fa as Qe,j as ua,k as pa,q as $a,r as ha,s as ue,t as ma,u as Ke,v as fa,z as ba}from"./c-HMICKZE2.js";import{a as Ma,b as Rt,c as bt}from"./c-XUE77RUI.js";import{$ as Zs,A as zs,Aa as Ve,Ba as M,Ca as Z,Da as b,F as Be,Fa as At,G as St,Ga as Aa,H as W,Ha as N,I as Qs,Ia as Dt,J as Ht,K as Kt,Ka as F,L as ct,La as Ut,Ma as Q,N as Vs,Na as dt,O as X,Oa as T,P as H,Pa as B,Q as mt,Qa as _,R as Js,Ra as Je,S as L,Sa as Da,T as ft,Ta as pe,Ua as q,V as Pe,Va as $e,W as G,X as le,Xa as $t,_ as Xs,aa as et,b as w,ba as R,c as Y,ca as ta,d as Ps,da as We,e as it,ea,f as s,fa as sa,ga as nt,h as re,ha as Ye,i as _t,ia as aa,j as Ft,ja as na,k as Ws,ka as oa,l as Ys,m as lt,ma as ia,n as qt,o as js,oa as xt,p as Gs,pa as je,q as _s,qa as ce,r as Hs,ra as Ge,s as Ks,sa as de,ta as Ot,ua as ra,v as kt,va as la,w as Ie,wa as Ct,x as Us,xa as ca,y as Le,za as _e}from"./c-P3O3F2EQ.js";var us=t=>`novum.sync:${t}`,ds=new Set,Vt={state:"idle",at:0,error:""},Bt=null,Ce=null,ls=!1,ke=!1,Se=null,ps=()=>{try{return JSON.parse(localStorage.getItem(us(Bt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},$s=t=>{try{localStorage.setItem(us(Bt),JSON.stringify(t))}catch{}},cs=t=>{Vt={...Vt,...t},ds.forEach(e=>e(Vt))},on=()=>Vt,rn=t=>(ds.add(t),()=>ds.delete(t));async function nn(t){let e=await He("PUT","/data",{data:L(),baseVersion:t.version});$s({version:e.version,dirty:!1})}async function ot(){if(!(!Bt||!st())){if(ls){ke=!0;return}ls=!0,cs({state:"syncing"});try{let t=ps(),e=await He("GET","/data");if(e.version>t.version){let n=L();!t.dirty||(e.data?.savedAt||0)>=(n.savedAt||0)?(le(e.data,{remote:!0}),t={version:e.version,dirty:!1},$s(t)):(t={version:e.version,dirty:!0},await nn(t))}else(t.dirty||e.version===0)&&await nn({...t,version:e.version});cs({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?ke=!0:cs({state:t.offline?"offline":"error",error:t.message})}finally{ls=!1,ke&&(ke=!1,setTimeout(ot,300))}}}var ln=()=>{document.visibilityState==="visible"&&ot()};function xi(t){return Ae(),Bt=t,Se=ft((e,n)=>{if(n.remote)return;let a=ps();a.dirty||$s({...a,dirty:!0}),clearTimeout(Ce),Ce=setTimeout(ot,2e3)}),window.addEventListener("online",ot),document.addEventListener("visibilitychange",ln),ot()}function Ae(){Se&&Se(),Se=null,clearTimeout(Ce),window.removeEventListener("online",ot),document.removeEventListener("visibilitychange",ln),Bt=null,Vt={state:"idle",at:0,error:""}}async function cn(){clearTimeout(Ce),Bt&&ps().dirty&&await ot()}function hs(t){try{localStorage.removeItem(us(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var Kn=$t(()=>import("./c-56YNXA6R.js"),"openRecap"),De=t=>t.length?t.reduce((e,n)=>e+n,0)/t.length:null;function Un(t,e=Date.now()){let a=(v,g,m)=>v>=e-g*864e5&&v<e-m*864e5,o=[],r=(t.fitness?.workouts||[]).filter(v=>a(v.start,30,0)).length,i=(t.fitness?.workouts||[]).filter(v=>a(v.start,60,30)).length;(r||i)&&o.push({w:3,t:r>i?`${r} ${r===1?"workout":"workouts"} in the last 30 days, up from ${i}. That’s momentum.`:r===i?`${r} ${r===1?"workout":"workouts"} this month, steady with last month.`:`${r} ${r===1?"workout":"workouts"} this month, down from ${i}. One session this week gets you back on track.`});let c=(t.cravings||[]).filter(v=>v.beaten&&a(v.t,30,0)).length;c&&o.push({w:4,t:`You rode out ${c} ${c===1?"craving":"cravings"} this month. Each one makes the next a little weaker.`});let $=(v,g)=>Object.entries(t.checkins||{}).filter(([m])=>{let k=new Date(`${m}T12:00:00`).getTime();return a(k,v,g)}).map(([,m])=>m),d=De($(7,0).map(v=>v.mood).filter(Boolean)),u=De($(28,7).map(v=>v.mood).filter(Boolean));d!=null&&u!=null&&Math.abs(d-u)>=.4&&o.push({w:5,t:d>u?"Your mood’s been brighter this week than the weeks before.":"Your mood’s dipped this week. Go easy on yourself, and lean on SOS if cravings spike."});let f=De($(7,0).map(v=>v.sleep).filter(Boolean)),l=De($(28,7).map(v=>v.sleep).filter(Boolean));f!=null&&l!=null&&Math.abs(f-l)>=.5&&o.push({w:2,t:f>l?"You’re sleeping better than you were.":"Sleep’s been rougher lately. It tends to bring cravings with it."});let p=[...t.quits||[]].sort((v,g)=>R(g,e)-R(v,e))[0];if(p){let v=Math.floor(R(p,e)/864e5);v>=1&&o.push({w:1,t:`${v} ${v===1?"day":"days"} ${p.label.toLowerCase()} free and counting.`})}let h=$(30,0).length;return!o.length&&h&&o.push({w:0,t:`${h} check-in${h===1?"":"s"} this month. Keep going and I’ll start spotting patterns.`}),o.sort((v,g)=>g.w-v.w).slice(0,2).map(v=>v.t)}function zn({s:t}){let e=Un(t);return s`<div class="card ai-card rt">
    <div class="ai-k">${b.sparkle()} Renu’s take · last 30 days</div>
    ${e.length?e.map((n,a)=>s`<p class="rt-line" key=${a} style=${`--i:${a}`}>${n}</p>`):s`<p class="rt-line">Check in, log a workout or ride out a craving, and I’ll sum up how you’re doing here.</p>`}
    ${an()&&t.bot?.agreedAt&&!t.bot?.blocked&&s`<button class="rt-go" onClick=${()=>{M(8),Dt(),location.hash="#bot"}}>Talk It Through with Renu ${b.chevron()}</button>`}
  </div>`}function Me(){N(t=>s`<${F} title="Progress" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Qn} /></div>`,{tall:!0})}function Qn(){let[t,e]=w(L());return Y(()=>ft(e),[]),s`<${Vn} s=${t} />`}function Vn({s:t}){let[e,n]=w(30),a=Date.now(),o=t.goals.filter(S=>S.period==="2027"),r=qt.map(S=>{let E=o.filter(j=>j.category===S.id);return E.length?{...S,pct:E.reduce((j,I)=>j+Ct(I,t).pct,0)/E.length,n:E.length}:null}).filter(Boolean),i=o.length?o.reduce((S,E)=>S+Ct(E,t).pct,0)/o.length:0,c=Nt.getTime(),$=a>=c?Math.min(365,Math.floor((a-c)/U)+1):0,d=Math.ceil((c-a)/U),f=t.goals.map(S=>Ct(S,t)).filter(S=>S.pct>=1).length,l=t.goals.filter(S=>S.type==="habit").reduce((S,E)=>Math.max(S,Ot(E).value),0),p=t.quits.reduce((S,E)=>S+nt(E,R(E,a)),0),h=Array.from({length:e},(S,E)=>W(ct(new Date,E-e+1))),v=h.map(S=>t.checkins[S]?.mood??null),g=t.quits.map(S=>({name:S.label,color:t.quits.length===1?"ai":S.color,values:h.map(E=>t.checkins[E]?.[S.id]??null)})),m=(()=>{let S=v.filter(J=>J!=null);if(S.length<3)return null;let E=S.reduce((J,pt)=>J+pt,0)/S.length,j=Array.from({length:e},(J,pt)=>t.checkins[W(ct(new Date,pt-2*e+1))]?.mood).filter(J=>J!=null),I=J=>(kt[Math.round(J)-1]?.l||"").toLowerCase();if(j.length<3)return`Your mood has averaged ${I(E)} over these ${e} days.`;let z=j.reduce((J,pt)=>J+pt,0)/j.length;return Math.abs(E-z)<.25?`Your mood has held steady around ${I(E)}.`:E>z?`Your mood is up on the ${e} days before, averaging ${I(E)}.`:`Your mood is a little lower than the ${e} days before. Go gently.`})(),k=(()=>{let S=Object.keys(t.checkins).sort().filter(pt=>t.quits.some(ie=>t.checkins[pt][ie.id]!=null));if(S.length<6)return null;let E=pt=>{let ie=pt.flatMap(Ne=>t.quits.map(Gt=>t.checkins[Ne][Gt.id]).filter(Gt=>Gt!=null));return ie.reduce((Ne,Gt)=>Ne+Gt,0)/ie.length},j=Math.min(7,Math.floor(S.length/2)),I=E(S.slice(0,j)),z=E(S.slice(-j));if(I===0)return null;let J=Math.round((z-I)/I*100);return J<0?`Cravings are down ${-J}% compared with your first check-ins.`:J>0?`Cravings are up ${J}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};t.cravings.forEach(S=>(S.triggers||[]).forEach(E=>{y[E]=(y[E]||0)+1}));let A=Object.entries(y).sort((S,E)=>E[1]-S[1]).slice(0,6),D=Array(24).fill(0);t.cravings.forEach(S=>{D[new Date(S.t).getHours()]++});let O=D.indexOf(Math.max(...D)),K=`${rt(O)}:00–${rt((O+1)%24)}:00`,tt=new Set([...Object.keys(t.checkins),...t.goals.flatMap(S=>S.ticks||[])]),C=Array.from({length:12},(S,E)=>{let j=new Date(2027,E+1,0).getDate(),I=0;for(let z=1;z<=j;z++)tt.has(`2027-${rt(E+1)}-${rt(z)}`)&&I++;return{m:E,pct:I/j,future:new Date(2027,E,1)>a}});return s`<div class="prog-sheet">
    <${zn} s=${t} />
    <${en} s=${t} />
    ${t.quits.length>0&&s`<button class="card rc-card tap" onClick=${Kn}>
      <span class="row-ic tinted" style="--c:#AEB6C6">${b.calendar()}</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${b.chevron()}</span>
    </button>`}
    ${o.length>0&&s`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${Aa} size=${150} stroke=${14} gap=${3} rings=${r.slice(0,5).map(S=>({pct:S.pct,color:S.color}))}>
            <div class="gl-c"><b>${Math.round(i*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${r.map(S=>s`<div class="gl-li"><i style="background:${S.color}"></i><span>${S.label}</span><b>${Math.round(S.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${$?`Day ${$} of 365`:`2027 starts in ${d} day${d===1?"":"s"}`}</span><span>${Math.round($/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${$/365*100}%"></i></div>
        </div>
        <div class="months">${C.map(S=>s`<div class="mo ${S.future?"future":""}" title=${`${Math.round(S.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(S.future?0:4,S.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[S.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Xn} items=${[...t.quits.map(S=>({k:S.id,q:S,c:S.color,l:`${S.label} free`,v:Math.floor(R(S,a)/U),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:H(p,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${f}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(S=>S.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((S,E)=>S+(E.secs||0),0)/60),u:"min"}]:[]]} />

    <${tn} s=${t} />

    <div class="pad-x mt16"><${Q} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${e} onChange=${n} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Je} keys=${h} series=${[{name:"Mood",color:"ai",values:v}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${S=>kt[Math.round(S)-1]?.l??S} height=${170} />
        ${m&&s`<p class="insight">${m}</p>`}
      </div>
    </section>

    ${g.length>0&&s`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${g.length>1&&s`<${Da} series=${g} />`}
        <${Je} keys=${h} series=${g} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${k&&s`<p class="insight">${k}</p>`}
      </div>
    </section>`}

    <${Zn} s=${t} />
  </div>`}var dn=!1,un=({x:t})=>s`<span class="row-ic tinted st-ic" style="--c:#AEB6C6">${t.q?s`<${vt} q=${t.q} />`:Rt({icon:t.i})?.s()}</span>`,pn=({x:t})=>s`<b>${t.v}${t.u&&s`<em>${t.u}</em>`}</b>`,Jn=({x:t,i:e})=>s`<div class="st-item" style=${`--i:${e}`}><${un} x=${t} /><span class="st-t"><${pn} x=${t} /><small>${t.l}</small></span></div>`;function Xn({items:t}){let[e,n]=w(dn),a=t.slice(0,3),o=t.slice(3);return s`<section class="group">
    <div class="card st-card ${e?"open":""}">
      <button class="st-head" aria-expanded=${e} onClick=${()=>{o.length&&(M(),dn=!e,n(!e))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&s`<span class="st-more">${e?"Show less":`${o.length} more`}<span class="st-chev">${b.chevron()}</span></span>`}</span>
        <span class="st-top">${a.map(i=>s`<span key=${i.k} class="st-big"><${un} x=${i} /><${pn} x=${i} /><small>${i.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&s`<div class="st-fold" aria-hidden=${!e}><div class="st-fold-in">
        <div class="st-grid">${o.map((i,c)=>s`<${Jn} key=${i.k} x=${i} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var ms=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],fs=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Zn({s:t}){let e=[...t.cravings.map(p=>new Date(p.t)),...t.quits.flatMap(p=>(p.resets||[]).map(h=>Ht(h.to)))],n=Array.from({length:7},()=>Array(6).fill(0));e.forEach(p=>{n[(p.getDay()+6)%7][Math.floor(p.getHours()/4)]++});let a=Math.max(1,...n.flat()),o=null;n.forEach((p,h)=>p.forEach((v,g)=>{v&&(!o||v>o.n)&&(o={n:v,w:h,b:g})}));let r={};t.cravings.forEach(p=>(p.triggers||[]).forEach(h=>{r[h]=(r[h]||0)+1})),t.quits.forEach(p=>(p.resets||[]).forEach(h=>(h.triggers||[]).forEach(v=>{r[v]=(r[v]||0)+1})));let i=Object.entries(r).sort((p,h)=>h[1]-p[1]).slice(0,6),c={};e.forEach(p=>{let h=W(p);c[h]=(c[h]||0)+1});let $=Ta.map((p,h)=>{let v=Object.entries(t.checkins).filter(([,k])=>k.sleep===h+1),g=v.flatMap(([,k])=>t.quits.map(y=>k[y.id]).filter(y=>typeof y=="number")),m=v.reduce((k,[y])=>k+(c[y]||0),0);return{l:p,i:h,days:v.length,perDay:v.length?m/v.length:0,score:g.length?g.reduce((k,y)=>k+y,0)/g.length:null}}).filter(p=>p.days>0),d=$.length>=2,u=Math.max(0,...$.map(p=>p.perDay)),f=$.reduce((p,h)=>h.perDay>(p?.perDay??0)?h:p,null),l=d?u===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][f.i]} night. ${f.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return e.length<3&&!i.length&&!d?null:s`
    ${e.length>=3&&s`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${ms.map(p=>s`<span class="heat-h" key=${p}>${p}</span>`)}
          ${n.map((p,h)=>s`<span class="heat-w" key=${"w"+h}>${fs[h]}</span>${p.map((v,g)=>s`<i key=${h+"-"+g} title=${`${fs[h]} ${ms[g]}: ${v}`}
            style=${`--a:${v?.18+v/a*.82:0}`} class=${v?"on":""}>${v||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${fs[o.w]} ${ms[o.b]}. Plan something for then.`:""} From ${e.length} craving${e.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${i.length>0&&s`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${i.map(([p,h])=>s`<div class="bar-row" key=${p}>
          <span class="bar-l">${p}</span>
          <span class="bar-t"><i style="width:${h/i[0][1]*100}%"></i></span>
          <b>${h}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${d&&s`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${$.map(p=>s`<div class="sl-row" key=${p.l} style=${`--c:${Fa[p.i]}`}>
          <span class="sl-ic">${Rt({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${p.l} night</span><span class="sl-v"><b>${+p.perDay.toFixed(1)}</b> craving${p.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${u?Math.max(3,p.perDay/u*100):3}%`}></i></span>
            <small>${p.days} day${p.days===1?"":"s"} logged${p.score!=null?` · check-in craving ${+p.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var ys=()=>{let t=st()?.user?.id;return t?`novum.activity.${t}`:""};function to(){try{let t=JSON.parse(localStorage.getItem(ys())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function bn(t){try{ys()&&localStorage.setItem(ys(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var gn=()=>{let t=to();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},P=gn(),Xt=new Set,te=0,Jt=null,Ee=new Set,Wt=()=>Ee.forEach(t=>t(P));function ut(){return Jt||(P={...P,refreshing:!0},Wt(),Jt=(async()=>{try{let t=await ka(),e=t.items.filter(n=>!Xt.has(n.id));P={...t,items:e,unread:e.filter(n=>!n.read).length,loaded:!0,error:""},te=Date.now(),bn(P)}catch(t){P={...P,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return P={...P,refreshing:!1},Jt=null,Wt(),P})(),Jt)}function Xi(){P={items:[],unread:0,loaded:!1},te=0,Pt=null,Wt()}function Zi(){P=gn(),te=0,Pt=null,Wt()}var vn=45e3,Fe=null,yn=()=>{document.visibilityState==="visible"&&Date.now()-te>5e3&&ut()};function eo(){Fe||(Fe=setInterval(()=>{document.visibilityState==="visible"&&ut()},vn),document.addEventListener("visibilitychange",yn))}function so(){clearInterval(Fe),Fe=null,document.removeEventListener("visibilitychange",yn)}function ee(){let[t,e]=w(P);return Y(()=>(Ee.add(e),eo(),Date.now()-te>vn&&ut(),()=>{Ee.delete(e),Ee.size||so()}),[]),t}var Pt=null,ws=!1;function tr(){let t=ee(),[e,n]=w(null);if(Y(()=>{if(!t.loaded||t.error)return;if(Pt===null){Pt=new Set(t.items.map(i=>i.id));return}let r=t.items.filter(i=>!Pt.has(i.id)&&!i.read);t.items.forEach(i=>Pt.add(i.id)),r.length&&!ws&&(M(12),n({x:r[0],more:r.length-1,at:Date.now()}))},[t.items]),Y(()=>{if(!e)return;let r=setTimeout(()=>n(null),6e3);return()=>clearTimeout(r)},[e]),!e)return null;let{x:a,more:o}=e;return s`<button class="act-pop" key=${e.at} role="status" onClick=${()=>{M(),n(null),Mn()}}>
    <${Mt} a=${a.who.avatar} name=${a.who.firstName} size=${38} />
    <span class="act-pop-t">${Dn(a)}${o>0&&s` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${r=>{r.stopPropagation(),n(null)}}>${b.plus()}</span>
  </button>`}function wn(){let t=ee();return s`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${Mn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&s`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var bs=(t,e)=>{let n=Math.floor((e-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let a=Math.floor(n/60);if(a<24)return`${a}h ago`;let o=Math.floor(a/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},ao={kind:"water",e:"💧",l:"Watered your garden"},kn=t=>t.data?.kind==="water"?ao:Le.find(e=>e.kind===t.data?.kind)||Le[0],Sn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},Cn=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function An(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:Cn(t)?{ic:"pound",c:"#30D158"}:Sn[t.kind]||{ic:"bell",c:"#3B9BFF"}}var no=({x:t})=>{let e=An(t);return s`<i class="act-kind" style=${`--c:${e.c}`} aria-hidden="true">${b[e.ic]()}</i>`};function Dn(t){let e=s`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return s`${e} watered your garden 💧`;let n=kn(t);return s`${e} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return s`${e} wants to be buddies`;case"buddy_accepted":return s`You and ${e} are now buddies`;case"follow":return s`${e} started following you`;case"follow_request":return s`${e} wants to follow you`;case"follow_accepted":return s`${e} accepted your follow request`;case"sos":return s`${e} was having a craving and asked for support`;case"milestone":return s`${e} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return s`${e}`}}function oo(t){let e=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return e.length===1?s`<b>${e[0]}</b>`:e.length===2?s`<b>${e[0]}</b> and <b>${e[1]}</b>`:s`<b>${e[0]}</b>, <b>${e[1]}</b> and ${e.length-2} other${e.length===3?"":"s"}`}function io(t,e){let n=new Date(e);n.setHours(0,0,0,0);let a=n.getTime();return t>=a?"Today":t>=a-864e5?"Yesterday":t>=a-6*864e5?"This week":"Earlier"}var ro={cheer:1,follow:1};function lo(t,e){let n=[];for(let a of t){let o=io(a.at,e);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(a)}for(let a of n){let o=[],r={};for(let i of a.rows)ro[i.kind]&&a.rows.filter(c=>c.kind===i.kind).length>=2?(r[i.kind]||(r[i.kind]={group:!0,kind:i.kind,id:`g:${a.b}:${i.kind}`,items:[],at:i.at},o.push(r[i.kind])),r[i.kind].items.push(i)):o.push(i);a.rows=o}return n}var co=t=>t.filter(e=>!e.read).length;function Zt(t){P={...P,items:t,unread:co(t)},bn(P),Wt()}var $n=4500;function Te(t,e){let n=P.items.filter(i=>t.includes(i.id));if(!n.length)return;t.forEach(i=>Xt.add(i)),Zt(P.items.filter(i=>!t.includes(i.id)));let a=!1,o=!P.items.length&&t.length>1,r=Math.max(...n.map(i=>i.at));q(e,{ms:$n,action:{label:"Undo",onClick:()=>{a=!0,t.forEach(i=>Xt.delete(i)),Zt([...P.items,...n].sort((i,c)=>c.at-i.at))}}}),setTimeout(async()=>{if(!a){try{await(o?Qe(null,r):Promise.all(t.map(i=>Qe(i))))}catch(i){t.forEach(c=>Xt.delete(c)),Zt([...P.items,...n].sort((c,$)=>$.at-c.at)),q(i.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(i=>Xt.delete(i))}},$n+200)}function uo(){at({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{M(15),Te(P.items.map(t=>t.id),"All cleared")}})}async function gs(t){let e=P.items.filter(a=>t.includes(a.id));if(!e.length)return;let n=e.every(a=>a.read);M(10),Zt(P.items.map(a=>t.includes(a.id)?{...a,read:!n}:a));try{await Promise.all(t.map(a=>Ca(a,n)))}catch(a){Zt(P.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),q(a.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var hn=88;function vs({onClear:t,onToggle:e,unread:n,children:a}){let[o,r]=w(0),[i,c]=w(!1),[$,d]=w(!1),u=it(null),f=it(0),l=k=>{f.current=k,r(k)},p=()=>{M(12),d(!0),setTimeout(t,260)},h=()=>{l(0),e()},v=k=>{let y=k.touches[0];u.current={x:y.clientX,y:y.clientY,base:f.current,dir:null}},g=k=>{let y=u.current;if(!y)return;let A=k.touches[0],D=A.clientX-y.x,O=A.clientY-y.y;y.dir||(Math.abs(D)>8&&Math.abs(D)>Math.abs(O)?(y.dir="h",c(!0)):Math.abs(O)>8&&(y.dir="v")),y.dir==="h"&&l(Math.max(-220,Math.min(140,y.base+D)))},m=()=>{let k=u.current;u.current=null,c(!1),!(!k||k.dir!=="h")&&(f.current>70?h():f.current<-160?p():l(f.current<-hn/2?-hn:0))};return s`<div class="act-swipe ${$?"gone":""} ${o<0||i?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${p}>Clear</button>
    <div class="act-slide ${i?"drag":""}" style=${`transform:translateX(${$?-420:o}px)`}
      onTouchStart=${v} onTouchMove=${g} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${k=>{f.current&&(k.stopPropagation(),k.preventDefault(),l(0))}}>
      ${a}
    </div>
  </div>`}var mn=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function Mn(){N(t=>s`<${po} close=${t} />`,{tall:!0})}function po({close:t}){let e=ee(),n=Z(6e4),[a,o]=w({}),[r,i]=w("all"),[c,$]=w({});Y(()=>(ws=!0,()=>{ws=!1}),[]),Y(()=>{ut().then(m=>{m.unread&&Sa().then(()=>{P={...P,unread:0},Wt()}).catch(()=>{})})},[]);let d=async(m,k,y)=>{M(10);try{await k(),o(A=>({...A,[m.id]:y})),q(y),Lt()}catch(A){q(A.message),A.queued&&o(D=>({...D,[m.id]:"Will send when you’re back online"}))}},u=e.items.filter(m=>r==="all"||Sn[m.kind]?.f===r),f=lo(u,n),l=m=>a[m.id]?s`<div class="act-done">✓ ${a[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?s`<${is} who=${m.who} small class="act-cheers"
        onSent=${(k,y)=>o(A=>({...A,[m.id]:y?"Will send when you’re back online":`Sent ${k.e} ${k.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?s`<button class="act-chip" onClick=${()=>d(m,()=>wa(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?s`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Ue(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Ue(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?s`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>ze(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>ze(m.who.username,!1),"Declined")}>Decline</button></div>`:null,p=m=>s`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>rs(m.who.username)}>
      <${Mt} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${no} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${Dn(m)}</div>
      ${l(m)}
    </div>
    <span class="act-side"><span class="act-when">${bs(m.at,n)}</span>${!m.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,h=m=>{let k=Cn(m);return s`<div class="act-ms-card ${k?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>rs(m.who.username)}><${Mt} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${bs(m.at,n)}</span>${!m.read&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${An(m).c}`} aria-hidden="true">${k?b.pound():b.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${a[m.id]?s`<div class="act-done">✓ ${a[m.id]}</div>`:m.who.buddy&&s`<${is} who=${m.who} small class="ms-cheers"
          onSent=${(y,A)=>o(D=>({...D,[m.id]:A?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`}
    </div>`},v=m=>{let k=c[m.id],y=m.items.some(D=>!D.read),A=[...new Set(m.items.map(D=>m.kind==="cheer"?kn(D).e:"👤"))].slice(0,3).join("");return s`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${k?"open":""}" aria-expanded=${!!k} onClick=${()=>{M(),$(D=>({...D,[m.id]:!D[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(D=>[D.who.username,D])).values()].slice(0,3).map((D,O)=>s`<span class="stack-av" key=${D.id} style=${`z-index:${3-O}`}><${Mt} a=${D.who.avatar} name=${D.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${oo(m.items)} ${m.kind==="cheer"?s`sent you ${m.items.length} cheers ${A}`:s`started following you`}</span>
          <span class="act-more">${k?"Hide":`Show all ${m.items.length}`}${b.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${bs(m.items[0].at,n)}</span>${y&&s`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${k&&s`<div class="stack-list">${m.items.map(D=>s`<${vs} key=${D.id} unread=${!D.read} onClear=${()=>Te([D.id],"Cleared")} onToggle=${()=>gs([D.id])}>${p(D)}<//>`)}</div>`}
    </div>`},g=m=>m.rows.reduce((k,y)=>k+(y.group?y.items.filter(A=>!A.read).length:y.read?0:1),0);return s`
    <${F} title="Activity"
      left=${e.items.length>0?s`<button class="link act-clear-all" onClick=${uo}>Clear all</button>`:null}
      right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${e.items.length>0&&s`<div class="act-filter"><${Q} small options=${mn} value=${r} onChange=${i} /></div>`}
      ${e.error&&e.items.length>0&&s`<div class="act-stale" role="status">
        <span class="act-stale-t">${b.wifiOff()} ${e.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${e.refreshing} onClick=${()=>{M(),ut()}}>${e.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${e.loaded?e.error&&e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${b.wifiOff()}</div><b>${e.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${e.refreshing} onClick=${()=>{M(),ut()}}>${e.refreshing?"Trying…":"Try Again"}</button></div>`:e.items.length===0?s`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${b.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:u.length===0?s`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${mn.find(m=>m.value===r).label.toLowerCase()} in the last 60 days.</p></div>`:f.map(m=>s`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${g(m)>0&&s`<small>${g(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(k=>k.group?s`<${vs} key=${k.id} unread=${k.items.some(y=>!y.read)} onClear=${()=>Te(k.items.map(y=>y.id),`Cleared ${k.items.length}`)} onToggle=${()=>gs(k.items.map(y=>y.id))}>${v(k)}<//>`:s`<${vs} key=${k.id} unread=${!k.read} onClear=${()=>Te([k.id],"Cleared")} onToggle=${()=>gs([k.id])}>${k.kind==="milestone"?h(k):p(k)}<//>`)}
          </div>
        </section>`):s`<${$e} rows=${5} avatar />`}
      ${e.items.length>0&&s`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Yt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],ks=new Set,Ss=!1;function En(){Ss=!0,ks.forEach(t=>t(!0))}function nr({s:t,go:e}){let[n,a]=w(!t.tourDone||Ss),[o,r]=w(0),[i,c]=w(null);if(Y(()=>{let l=p=>{r(0),a(p)};return ks.add(l),()=>ks.delete(l)},[]),Y(()=>{n&&e(Yt[o].tab,{quiet:!0})},[n,o]),Ps(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let p=document.querySelector(`.tabbar .tab[data-tab="${Yt[o].tab}"]`);if(p){let h=p.getBoundingClientRect();c(h.left+h.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let $=Yt[o],d=o===Yt.length-1,u=()=>{M(15),Ss=!1,a(!1),e("home",{quiet:!0}),L().tourDone||G(l=>{l.tourDone=!0})},f=()=>{M(),d?u():r(o+1)};return s`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${f}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${$.e}</span><span class="tour-step">${o+1} of ${Yt.length}</span>
        ${!d&&s`<button class="link sm tour-skip" onClick=${u}>Skip</button>`}</div>
      <h3 class="tour-t">${$.t}</h3>
      <p class="tour-d">${$.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Yt.map((l,p)=>s`<i class=${p===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&s`<button class="btn btn-plain sm" onClick=${()=>{M(),r(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${f}>${d?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${i!=null&&s`<i class="tour-arrow" key=${"a"+o} style=${`left:${i}px`}></i>`}
  </div>`}function $r({s:t}){let[e,n]=w("active"),o=t.goals.map(r=>({g:r,p:Ct(r,t)})).filter(({p:r})=>e==="done"?r.pct>=1:e==="active"?r.pct<1:!0);return s`
    <button class="card ny-mini tap" onClick=${qe}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${b.chevron()}</span>
    </button>

    ${t.goals.length===0?s`<${pe} icon=${b.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${s`<div class="empty-actions"><button class="btn btn-primary" onClick=${qe}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>As()}>Create Your Own</button></div>`} />`:s`
      <div class="pad-x mb12"><${Q} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${e} onChange=${n} /></div>
      ${o.length===0&&s`<p class="muted center pad">${e==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${qt.map(r=>{let i=o.filter(({g:c})=>c.category===r.id);return i.length?s`<${T} key=${r.id} header=${r.label}>
          ${i.map(({g:c,p:$})=>s`<${$o} key=${c.id} g=${c} p=${$} />`)}
        <//>`:null})}`}`}function $o({g:t,p:e}){let n=(t.ticks||[]).includes(W());return s`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>Tn(t.id)}>
    <${At} pct=${e.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${bt} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${_e(t)?`Counts from ${X(de(t).start,{day:"numeric",month:"short"})}`:e.label} · ${ts(t)}</span>
    </span>
    ${t.type==="habit"?s`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${a=>{a.stopPropagation(),It(t.id)}}>${b.check()}</button>`:s`<span class="row-detail">${Math.round(e.pct*100)}%</span><span class="row-chev">${b.chevron()}</span>`}
  </div>`}function Tn(t){N(e=>s`<${ho} id=${t} close=${e} />`,{tall:!0})}function ho({id:t,close:e}){let n=L(),a=n.goals.find(l=>l.id===t),[o,r]=w("");if(!a)return s`<${F} title="Goal" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let i=Ct(a,n),c=js(a.category),$=W(),d=()=>at({title:"Delete goal",text:`Delete “${a.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{e(),G(l=>{l.goals=l.goals.filter(p=>p.id!==t)}),q("Goal deleted")}}),u=()=>{let l=parseFloat(o);Number.isNaN(l)||(M(12),G(p=>{let h=p.goals.find(v=>v.id===t);h.entries=[...h.entries||[],{id:mt(),date:$,value:l}]}),r(""))},f=null;if(a.type==="habit"){let l=(a.ticks||[]).includes($),p=Ot(a),h=la(a),v=h.filter(y=>y.done).length,g=Vs(new Date),m=Array.from({length:12},(y,A)=>ct(g,-7*(11-A))),k=new Set(a.ticks||[]);f=s`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${a.color}" onClick=${()=>It(t)}>
        ${l?s`${b.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${p.value}</b><span>${p.unit} streak</span></div>
        ${a.perWeek>=7?s`<div><b>${ra(a)}</b><span>best streak</span></div>`:s`<div><b>${v}/${a.perWeek}</b><span>this week</span></div>`}
        <div><b>${(a.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${h.map((y,A)=>s`<button class="wd ${y.done?"on":""} ${y.key===$?"today":""}" style="--c:${a.color}"
          disabled=${y.key>$} onClick=${()=>It(t,y.key)}><span>${"MTWTFSS"[A]}</span><i>${y.done?b.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${a.color}">
          ${m.map(y=>s`<div class="heat-col">${Array.from({length:7},(A,D)=>{let O=W(ct(y,D));return s`<i class="${k.has(O)?"on":""} ${O>$?"future":""}" title=${X(O)}></i>`})}</div>`)}
        </div>
      </div>`}else if(a.type==="numeric"&&a.auto==="money")f=s`<div class="card pad info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${X(de(a).start)}.</div>`;else if(a.type==="numeric"&&a.auto==="weight")f=s`<div class="card pad info">Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${Cs}>Log Weight</button>`;else if(a.type==="numeric"){let l=[...a.entries||[]].reverse();f=s`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${a.mode==="level"?`New value${a.unit?" ("+a.unit+")":""}`:a.unit==="£"?"Amount you saved (£)":`Add amount${a.unit?" ("+a.unit+")":""}`}
          value=${o} onInput=${p=>r(p.target.value)} onKeyDown=${p=>p.key==="Enter"&&u()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${u}>${a.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&s`<${T} header="History">
        ${l.slice(0,30).map(p=>s`<div class="row" key=${p.id}>
          <span class="row-main"><span class="row-title">${a.mode==="level"?"":"+"}${p.value}${a.unit?" "+a.unit:""}</span><span class="row-sub">${X(p.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>G(h=>{let v=h.goals.find(g=>g.id===t);v.entries=v.entries.filter(g=>g.id!==p.id)})}>${b.trash()}</button>
        </div>`)}
      <//>`}`}else if(a.type==="quit"){let l=n.quits.find(p=>p.id===a.quitId)||n.quits[0];f=s`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${a.period==="2027"?`from ${X(ca(a,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else f=s`<button class="btn block big ${a.done?"btn-done":"btn-primary"}" style="--c:${a.color}"
      onClick=${()=>{M(15),G(l=>{let p=l.goals.find(h=>h.id===t);p.done=!p.done,p.doneDate=p.done?$:null}),a.done||q("Milestone complete")}}>
      ${a.done?s`${b.check()} Completed`:"Mark as Complete"}</button>`;return s`
    <${F} left=${s`<button class="link" onClick=${()=>As(a)}>Edit</button>`}
      right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${At} pct=${i.pct} size=${168} stroke=${18} color=${a.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${a.color}`}><${bt} g=${a} /></span><b>${Math.round(i.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${a.name}</h2>
        <div class="dh-label">${i.label} <span class="muted">${i.sub}</span></div>
        ${_e(a)&&s`<div class="dh-note">Counts from ${X(de(a).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${fe(a)}</span><span class="chip">${ts(a)}</span></div>
      </div>
      ${f}
      <button class="btn btn-plain danger block mt16" onClick=${d}>Delete Goal</button>
    </div>`}function As(t){N(e=>s`<${mo} goal=${t} close=${e} />`,{tall:!0})}function mo({goal:t={},close:e}){let n=!!t.id,[a,o]=w(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:L().quits[0]?.id||"",...t})),r=l=>o(p=>({...p,...l})),i=L(),c=a.auto==="weight"?"weight":a.mode==="level"?"level":a.unit==="£"?"money":"sum",$=l=>r(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:a.startValue===""?+(xt(i.profile)||0).toFixed(1):a.startValue}:{auto:"",mode:l,unit:a.auto||a.unit==="£"?"":a.unit}),d=a.type!=="numeric"||a.target!==""&&!Number.isNaN(parseFloat(a.target)),u=a.name.trim()&&d&&(a.period==="2027"||a.end),f=()=>{if(!u)return;M(15);let l={...a,name:a.name.trim(),target:a.target===""?"":parseFloat(a.target),startValue:a.startValue===""?"":parseFloat(a.startValue)};G(p=>{if(n){let h=p.goals.findIndex(v=>v.id===t.id);h>=0&&(p.goals[h]={...p.goals[h],...l})}else p.goals.push({ticks:[],entries:[],...l,id:mt(),start:W(),createdAt:new Date().toISOString()})}),e(),q(n?"Goal updated":"Goal added")};return s`
    <${F} title=${n?"Edit goal":"New goal"}
      left=${s`<button class="link" onClick=${e}>Cancel</button>`}
      right=${s`<button class="link b" disabled=${!u} onClick=${f}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${a.color}"><${bt} g=${a} /></div>
        <input class="eh-name" placeholder="Goal name" value=${a.name} onInput=${l=>r({name:l.target.value})} maxlength="60" />
      </div>

      <${T} header="Icon">
        <div class="icon-grid" style=${`--c:${a.color}`}>${Ma.map(l=>s`<button key=${l.k} class="gi-btn ${Rt(a)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${Rt(a)?.k===l.k} onClick=${()=>{M(),r({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${T} header="Colour">
        <div class="swatches">${Gs.map(l=>s`<button class="sw ${a.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{M(),r({color:l})}}></button>`)}</div>
      <//>
      <${T} header="Category">
        <div class="chip-row">${qt.map(l=>s`<button class="chip big ${a.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{M(),r({category:l.id})}}>${l.label}</button>`)}</div>
      <//>

      <${T} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[a.type]}>
        <div class="pad"><${Q} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...L().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${a.type} onChange=${l=>r({type:l})} /></div>
        ${a.type==="habit"&&s`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${a.perWeek>=7?"Every day":`${a.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${a.perWeek<=1} onClick=${()=>{M(),r({perWeek:Math.max(1,a.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${a.perWeek>=7} onClick=${()=>{M(),r({perWeek:Math.min(7,a.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${a.type==="habit"&&s`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${a.remindAt?a.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${a.remindAt&&s`<input type="time" class="time-in" value=${a.remindAt} onChange=${l=>l.target.value&&r({remindAt:l.target.value})} />`}
          <${dt} on=${!!a.remindAt} label="Reminder" onChange=${l=>r({remindAt:l?"18:00":""})} />
        </div>`}
        ${a.type==="numeric"&&s`
          <div class="pad"><${Q} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${$} /></div>
          ${!a.auto&&c!=="money"&&s`<${_} label="Unit"><input placeholder="km, books, hours…" value=${a.unit} onInput=${l=>r({unit:l.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&s`<${_} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${a.startValue} onInput=${l=>r({startValue:l.target.value})} /><//>`}
          <${_} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${a.target} onInput=${l=>r({target:l.target.value})} /><//>
`}
        ${a.type==="quit"&&s`<div class="pad"><${Q} options=${i.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${a.quitId} onChange=${l=>r({quitId:l})} /></div>`}
      <//>

      <${T} header="Deadline">
        <div class="pad"><${Q} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${a.period} onChange=${l=>r({period:l})} /></div>
        ${a.period==="date"&&s`<${_} label="Finish by"><input type="date" value=${a.end} min=${W()} onInput=${l=>r({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!u} onClick=${f}>${n?b.check():b.plus()} ${n?"Save Changes":"Add Goal"}</button>
    </div>`}function qe(){N(t=>s`<${fo} close=${t} />`,{tall:!0})}function fo({close:t}){let e=L(),n=Math.ceil((Nt-Date.now())/U),a=new Set(e.goals.map(c=>c.preset).filter(Boolean)),o=c=>{M(15),G($=>$.goals.push({ticks:[],entries:[],...c.make($),preset:c.key,id:mt(),start:W(),createdAt:new Date().toISOString()})),q("Added to your goals")},r=c=>{let $=L().goals.find(u=>u.preset===c.key);if(!$)return;let d=()=>{M(10),G(u=>{u.goals=u.goals.filter(f=>f.preset!==c.key)}),q("Removed from your goals")};($.ticks||[]).length||($.entries||[]).length||$.done?at({title:"Remove goal",text:`Remove “${$.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:d}):d()},i=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return s`
    <${F} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${qt.map(c=>{let $=[..._s(e),...Hs].filter(d=>d.make(e).category===c.id);return $.length?s`<${T} key=${c.id} header=${c.label}>
          ${$.map(d=>{let u=d.make(e),f=a.has(d.key),l=e.goals.find(p=>p.preset===d.key);return s`<div class="row tap" key=${d.key} role="button" onClick=${()=>l?Tn(l.id):As({...u,preset:d.key})}>
              <span class="row-ic tinted" style=${`--c:${u.color}`}><${bt} g=${u} /></span>
              <span class="row-main"><span class="row-title">${u.name}</span><span class="row-sub">${i(u)}</span></span>
              <button class="add-pill ${f?"on":""}" aria-pressed=${f} aria-label=${f?`Remove ${u.name}`:`Add ${u.name}`}
                onClick=${p=>{p.stopPropagation(),f?r(d):o(d)}}>${f?b.check():b.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var xe=t=>{let e=t.trim();return e&&e[0].toUpperCase()+e.slice(1)},Ds=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],bo=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function Fn({emoji:t,color:e,onEmoji:n,onColor:a}){let o=Ds.includes(t)?Ds:[t,...Ds];return s`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${o.map(r=>s`<button key=${r} role="radio" aria-checked=${r===t} class="ql-e ${r===t?"on":""}" style="--c:${e}" onClick=${()=>{M(6),n(r)}}>${r}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${bo.map(r=>s`<button key=${r} role="radio" aria-checked=${r===e} aria-label=${r} class="ql-c ${r===e?"on":""}" style="--c:${r}" onClick=${()=>{M(6),a(r)}}></button>`)}
    </div>
  </div>`}function se(){N(t=>s`<${go} close=${t} />`,{tall:!0})}function go({close:t}){let e=L(),n=new Set(e.quits.map(D=>D.kind)),a=Ft.filter(D=>D.custom||!n.has(D.kind)),[o,r]=w(null),[i,c]=w(""),[$,d]=w(Kt(new Date)),[u,f]=w(""),[l,p]=w("month"),[h,v]=w("✨"),[g,m]=w("#5AC8FA"),k=o?Ws(o):null,y=o&&$&&(o!=="other"||i.trim()),A=()=>{M(15),G(D=>D.quits.push({id:o==="other"&&n.has("other")?`other-${mt()}`:o,kind:o,label:o==="other"?xe(i).slice(0,24):k.label,emoji:o==="other"?h:k.emoji,color:o==="other"?g:k.color,start:$,monthly:We(parseFloat(u)||0,l),costPer:l,best:0,resets:[]})),t(),q(`${o==="other"?xe(i):k.label} added`)};return s`
    <${F} title="Add something to quit" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!y} onClick=${A}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${a.map(D=>s`<button class="pick ${o===D.kind?"on":""}" style="--c:${D.color}" onClick=${()=>{M(),r(D.kind)}}>
          <span class="pick-e">${D.emoji}</span><span class="pick-l">${D.label}</span><span class="pick-tick">${b.check()}</span></button>`)}
      </div>
      ${o&&s`
        <${T} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${o==="other"&&s`<${_} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${i} onInput=${D=>c(D.target.value)} /><//>`}
          <${_} label="Quit at"><input type="datetime-local" value=${$} onInput=${D=>d(D.target.value)} /><//>
          <${es} value=${u} per=${l} onValue=${f} onPer=${p} />
        <//>
        ${o==="other"&&s`<${T} header="Icon and colour" footer="You can change these later in Edit details.">
          <${Fn} emoji=${h} color=${g} onEmoji=${v} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${A}>Add</button>`}
    </div>`}function ae(t){N(e=>s`<${yo} id=${t} close=${e} />`,{tall:!0})}function vo(t){N(e=>s`<${wo} id=${t} close=${e} />`,{tall:!0})}function yo({id:t,close:e}){let[n,a]=w(L());Y(()=>ft(a),[]);let o=Z(3e4),r=n.quits.find(h=>h.id===t);if(!r)return s`<${F} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let i=R(r,o),c=i/U,$=et(r).getTime()>o,d=he(c),u=Math.max(r.best||0,i),f=nt(r,i),l=Math.floor(i%U/36e5),p=(h,v,g)=>s`<button class="qv-act" onClick=${g}><span style=${`--c:${r.color}`}>${h}</span><small>${v}</small></button>`;return s`
    <${F} title=${`${r.emoji} ${r.label}`} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${r.color}`}>
        <${At} pct=${$?0:d.pct} size=${188} stroke=${14} color=${r.color}>
          <div class="qv-in">
            ${$?s`<b>${gt(-c)}</b><span>until you start</span>`:s`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!$&&d.next&&s`<p class="qv-next">${gt(d.next.days-c)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(u/U)}</b><span>best run</span></div>
        <div><b>${H(f,0)}</b><span>saved</span></div>
        <div><b>${(r.resets||[]).length}</b><span>restart${(r.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(r.resets||[]).length>0&&r.monthly>0&&s`<p class="muted center tiny">Saved overall, slips included: <b>${H(oa(r),0)}</b></p>`}
      <div class="qv-acts">
        ${!$&&p(b.share(),"Share",()=>ve(ge([r],c,f)))}
        ${lt(r)&&p(b.pulse(),"Timeline",()=>ne(t))}
        ${!$&&p(b.undo(),"I slipped",()=>{e(),setTimeout(()=>Ms(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>vo(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${X(et(r),{day:"numeric",month:"short"})} · ${sa(r)} · ${St(r)} min a day</span></span>
        <span class="row-chev">${b.chevron()}</span>
      </button>
    </div>`}function wo({id:t,close:e}){let a=L().quits.find(K=>K.id===t),[o,r]=w(a?.start||""),[i,c]=w(ea(a)),[$,d]=w(a?.costPer||"month"),[u,f]=w(String(a?St(a):20)),[l,p]=w(a?.emoji||"✨"),[h,v]=w(a?.color||"#5AC8FA"),[g,m]=w(a?.label||"");if(!a)return s`<${F} title="Removed" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let k=Kt(ct(new Date,60)),y=a.kind==="other",A=o&&!Number.isNaN(Ht(o).getTime())&&o<=k&&!(parseFloat(i)<0)&&(!y||g.trim()),D=()=>{A&&(M(12),G(K=>{let tt=K.quits.find(S=>S.id===t);tt.start=o,tt.emoji=l,tt.color=h,y&&(tt.label=xe(g).slice(0,24)),tt.monthly=We(parseFloat(i)||0,$),tt.costPer=$;let C=parseFloat(u);Number.isFinite(C)&&C>=0&&(tt.minutes=Math.min(1440,C))}),e())},O=()=>at({title:`Remove ${a.label}`,danger:!0,text:`This removes the ${a.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Dt(),G(K=>{K.quits=K.quits.filter(tt=>tt.id!==t)}),q(`${a.label} removed`)}});return s`
    <${F} title="Edit details" left=${s`<button class="link" onClick=${e}>Cancel</button>`} right=${s`<button class="link b" disabled=${!A} onClick=${D}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${h}">${l}</span><b>${y&&xe(g)||a.label}</b></div>
      ${y&&s`<${T} header="Name"><${_} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${g} onInput=${K=>m(K.target.value)} /><//><//>`}
      <${T} header="Icon and colour">
        <${Fn} emoji=${l} color=${h} onEmoji=${p} onColor=${v} />
      <//>
      <${T} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${_} label="Quit at"><input type="datetime-local" value=${o} max=${k} onInput=${K=>r(K.target.value)} /><//>
      <//>
      <${T} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${es} value=${i} per=${$} onValue=${c} onPer=${d} />
      <//>
      <${T} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Be[a.kind]?` Usually ${Be[a.kind]} minutes for ${a.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${_} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${u} onInput=${K=>f(K.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${O}>Remove ${a.label} from Renuvia</button>
    </div>`}function ne(t){N(e=>s`<${ko} initial=${t} close=${e} />`,{tall:!0})}function ko({initial:t,close:e}){let a=L().quits.filter(u=>lt(u)),[o,r]=w(t),i=a.find(u=>u.id===o)||a[0];if(!i)return s`<${F} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />`;let c=R(i)/36e5,$=lt(i)||[],d=u=>u===0?"Before you start":u<1?`${Math.round(u*60)} minutes`:u<48?`${u} hours`:u<336?`${Math.round(u/24)} days`:u<1440?`${Math.round(u/168)} weeks`:u<8760?`${Math.round(u/730)} months`:"1 year";return s`
    <${F} title="Recovery timeline" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a.length>1&&s`<div class="pad-b"><${Q} small=${a.length>3} options=${a.map(u=>({value:u.id,label:`${u.emoji} ${u.label}`}))} value=${i.id} onChange=${r} /></div>`}
      <ol class="timeline" style="--c:${i.color}">
        ${$.map(u=>{let f=c>=u.h;return s`<li class=${f?"done":""}>
            <span class="tl-dot">${f?b.check():""}</span>
            <div class="tl-when">${d(u.h)} · ${u.area}${f?"":s` <em>in ${gt((u.h-c)/24)}</em>`}</div>
            <div class="tl-title">${u.title}</div>
            <div class="tl-text">${u.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ys}</p>
    </div>`}function Ms(t){N(e=>s`<${So} id=${t} close=${e} />`,{tall:!0})}function So({id:t,close:e}){let n=L(),a=n.quits.filter(C=>et(C)<=new Date),[o,r]=w(t&&a.some(C=>C.id===t)?t:a[0]?.id),[i,c]=w("now"),[$,d]=w(Kt(new Date)),[u,f]=w([]),[l,p]=w(""),[h,v]=w(null),g=n.quits.find(C=>C.id===o);if(!g)return s`<${F} title="Slipped up" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(h)return s`
    <${F} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${g.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(h.best/U)}</b><span>best run (days)</span></div>
        <div><b>${H(h.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{e(),setTimeout(we,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${e}>I’m Okay</button>
    </div>`;let m=i==="now"?new Date:Ht($),k=i==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=et(g),y=Math.max(0,(k?m:new Date)-et(g)),A=Math.max(g.best||0,y),D=na(g)-R(g),O=nt(g,D+y),K=C=>{M(6),f(u.includes(C)?u.filter(S=>S!==C):[...u,C])},tt=()=>{k&&(aa(g.id,{at:m,triggers:u,note:l.trim()}),M(15),v({best:A,life:O}))};return s`
    <${F} title="Slipped up" left=${s`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${a.length>1&&s`<${T} header="Which one">
        <div class="pad"><${Q} options=${a.map(C=>({value:C.id,label:`${C.emoji} ${C.label}`}))} value=${o} onChange=${r} /></div>
      <//>`}
      <${T} header="When" footer=${k?"":s`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${Q} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${i} onChange=${c} /></div>
        ${i==="earlier"&&s`<${_} label="At"><input type="datetime-local" value=${$} max=${Kt(new Date)} onInput=${C=>d(C.target.value)} /><//>`}
      <//>
      <${T} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Ks.map(C=>s`<button class="chip big ${u.includes(C)?"on":""}" aria-pressed=${u.includes(C)} onClick=${()=>K(C)}>${C}</button>`)}</div>
      <//>
      <${T} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${C=>p(C.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(A/U)} day${Math.floor(A/U)===1?"":"s"}</b> stays on record.</span></div>
        ${g.monthly>0&&s`<div><span>💷</span><span>You’ve still saved <b>${H(O,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!k} onClick=${tt}>Restart My Counter</button>
    </div>`}var Et=864e5;function qn({s:t}){let[e,n]=w(0),a=zs(t.quits);if(!a.length)return null;let o=new Date,r=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/Et),i=a[(r*7+e)%a.length];return s`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${e?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{M(),n(e+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${i.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${b.sparkle()}</span><p class="tip-t">${i.t}</p></div>
    </div>
  </section>`}var Co=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Ao(t,e,n=Date.now()){let a=n+e*Et,o=t.quits.reduce((u,f)=>u+nt(f,R(f,n)),0),r=t.quits.reduce((u,f)=>u+nt(f,R(f,a)),0),i=[],c=[];for(let u of t.quits){let f=R(u,n),l=R(u,a);for(let h of lt(u)||[])h.h*36e5>f&&h.h*36e5<=l&&i.push({q:u,x:h});let p=_t.filter(h=>h.days*Et>f&&h.days*Et<=l).pop();p&&c.push({q:u,m:p,days:Math.floor(l/Et)})}let $=[...t.wishlist].sort((u,f)=>u.price-f.price).filter(u=>u.price>o&&u.price<=r),d=Math.max(0,...t.quits.map(u=>Math.floor(R(u,a)/Et)));return{at:a,savedNow:o,savedThen:r,gain:r-o,unlocks:i,milestones:c,wishes:$,days:d}}function xn({s:t}){let e=Z(6e4),[n,a]=w(182);if(!t.quits.length)return null;let o=Ao(t,n,e),r=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),i=o.unlocks.slice(-4);return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${Q} small options=${Co} value=${n} onChange=${a} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${r}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${o.savedThen>0&&s`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${b.pound()}</span>Saved</span><b>${H(o.savedThen,0)}</b><small>+${H(o.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${b.calendar()}</span>Free for</span><b>${o.days} days</b><small>${o.milestones.length?`${o.milestones[o.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${i.length>0&&s`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${i.map(({q:c,x:$})=>s`<div class="fy-row" key=${c.id+$.h}>
          <span class="fy-dot" style="--c:${c.color}"></span>
          <span class="fy-main"><b>${$.title}</b><span>${$.text}</span></span>
        </div>`)}
        ${o.unlocks.length>i.length&&s`<div class="fy-more">and ${o.unlocks.length-i.length} more changes before that</div>`}
      </div>`}
      ${o.wishes.length>0&&s`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${b.gift()}</span><span>Enough for <b>${o.wishes[o.wishes.length-1].name}</b>${o.wishes.length>1?` and ${o.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function On(t,e=Date.now()){let n=t.quits.reduce((o,r)=>o+R(r,e)/Et*St(r),0),a=t.quits.filter(o=>et(o).getTime()<=e).reduce((o,r)=>o+St(r),0);return{hours:n/60,perDay:a}}var Rn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function Nn(){M(),N(t=>s`<${Do} close=${t} />`)}function Do({close:t}){let e=L(),[n,a]=w(Object.fromEntries(e.quits.map(r=>[r.id,String(St(r))]))),o=()=>{M(12),G(r=>{r.quits.forEach(i=>{let c=parseFloat(n[i.id]);Number.isFinite(c)&&c>=0&&(i.minutes=Math.min(1440,c))})}),t()};return s`
    <${F} title="Time it took" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${e.quits.map(r=>s`<label class="field" key=${r.id}><span class="field-l">${r.emoji} ${r.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[r.id]} onInput=${i=>a({...n,[r.id]:i.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var wt=null;async function Es(t){try{t&&!wt&&navigator.wakeLock?(wt=await navigator.wakeLock.request("screen"),wt.addEventListener?.("release",()=>{wt=null})):!t&&wt&&(await wt.release(),wt=null)}catch{wt=null}}var Mo="renuvia-dayone",Ts=null,Eo=()=>Ts||(Ts=new Promise((t,e)=>{let n=indexedDB.open(Mo,1);n.onupgradeneeded=()=>{n.result.createObjectStore("full",{keyPath:"key"}),n.result.createObjectStore("thumbs",{keyPath:"key"})},n.onsuccess=()=>t(n.result),n.onerror=()=>{Ts=null,e(n.error)}}));function oe(t,e,n){return Eo().then(a=>new Promise((o,r)=>{let i=a.transaction(t,e),c=n(...[].concat(t).map($=>i.objectStore($)));i.oncomplete=()=>o(c&&"result"in c?c.result:c),i.onerror=()=>r(i.error),i.onabort=()=>r(i.error)}))}var Fs=()=>st()?.user?.id||"local",Os=t=>`${Fs()}:${t}`,qs=()=>IDBKeyRange.bound(`${Fs()}:`,`${Fs()}:￿`),xs=new Set,Rs=()=>xs.forEach(t=>t());function Ns(){let[t,e]=w(null);return Y(()=>{let n=!0,a=()=>To().then(o=>n&&e(o)).catch(()=>n&&e([]));return a(),xs.add(a),()=>{n=!1,xs.delete(a)}},[]),t}var To=()=>oe("thumbs","readonly",t=>t.getAll(qs())).then(t=>(t||[]).sort((e,n)=>e.day<n.day?-1:1)),In=t=>oe("full","readonly",e=>e.get(Os(t))),Ln=()=>typeof indexedDB<"u";async function Fo(t){let e=await createImageBitmap(t),n=(c,$,d,u,f,l)=>{let p=document.createElement("canvas");return p.width=c,p.height=$,p.getContext("2d").drawImage(e,d,u,f,l,0,0,c,$),new Promise(h=>p.toBlob(h,"image/jpeg",.84))},a=Math.min(1,1600/Math.max(e.width,e.height)),o=await n(Math.round(e.width*a),Math.round(e.height*a),0,0,e.width,e.height),r=Math.min(e.width,e.height),i=await n(240,240,(e.width-r)/2,(e.height-r)/2,r,r);return e.close?.(),{full:o,thumb:i}}async function qo(t,e){let{full:n,thumb:a}=await Fo(e),o=Os(t),r=Date.now();await oe(["full","thumbs"],"readwrite",(i,c)=>{i.put({key:o,day:t,blob:n,at:r}),c.put({key:o,day:t,thumb:a,at:r})}),Rs()}async function xo(t){let e=Os(t);await oe(["full","thumbs"],"readwrite",(n,a)=>{n.delete(e),a.delete(e)}),Rs()}async function Is(){if(Ln())try{await oe(["full","thumbs"],"readwrite",(t,e)=>{t.delete(qs()),e.delete(qs())}),Rs()}catch{}}var Bn=t=>{let[e,n]=w("");return Y(()=>{if(!t){n("");return}let a=URL.createObjectURL(t);return n(a),()=>URL.revokeObjectURL(a)},[t]),e},Ls=({blob:t,cls:e=""})=>{let n=Bn(t);return n?s`<img class=${e} src=${n} alt="" />`:s`<span class=${e}></span>`},Tt=(t,e={weekday:"long",day:"numeric",month:"long"})=>X(t,e),ht=()=>W();function Oo(t){let e=it(null);return[s`<input ref=${e} type="file" accept="image/*" hidden onChange=${a=>{let o=a.target.files?.[0];a.target.value="",o&&t(o)}} />`,()=>e.current?.click()]}async function Ro(t,e){try{await qo(t,e),M(15),q(t===ht()?"Today’s photo saved":`Saved for ${Tt(t,{day:"numeric",month:"short"})}`)}catch{q("Couldn’t save that photo. Try another one")}}function Pn(){let t=Ns();if(!Ln())return null;let e=t?.find(a=>a.day===ht()),n=t?.length||0;return s`<button class="card dayone-card tap" onClick=${No}>
    ${e?s`<${Ls} blob=${e.thumb} cls="d1-ic" />`:s`<span class="row-ic tinted d1-ic" style="--c:#AEB6C6">${b.camera()}</span>`}
    <span class="cc-main"><b>Day One</b>
      <span>${e?`Today’s photo saved · ${n} ${n===1?"day":"days"} so far`:"Add today’s photo"}</span></span>
    <span class="row-chev">${b.chevron()}</span>
  </button>`}function No(){M(8),N(t=>s`<${Io} close=${t} />`,{tall:!0})}function Io({close:t}){let e=Ns(),n=it(ht()),[a,o]=Oo(l=>Ro(n.current,l)),r=Object.fromEntries((e||[]).map(l=>[l.day,l])),i=r[ht()],c=new Date().getFullYear(),$=(e||[]).filter(l=>l.day.startsWith(String(c))).length,d=l=>{n.current=l,o()},u=new Date().getMonth(),f=[...new Set([u,...(e||[]).filter(l=>l.day.startsWith(String(c))).map(l=>+l.day.slice(5,7)-1)])].sort((l,p)=>p-l);return s`
    <${F} title="Day One" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body d1">
      ${a}
      <p class="d1-lede">Your year, seen through your eyes.</p>
      <p class="d1-sub">One photo a day: your walk, the gym, a sunrise. Photos from smart glasses work too, once they’re in your camera roll.</p>
      ${i?s`<div class="d1-today"><${Ls} blob=${i.thumb} cls="d1-today-img" />
          <div><b>Today</b><span>${Tt(ht())}</span>
            <div class="d1-today-btns"><button class="link sm b" onClick=${()=>d(ht())}>Replace</button><button class="link sm" onClick=${()=>Wn(ht())}>View</button></div></div></div>`:s`<button class="btn btn-primary block big" onClick=${()=>d(ht())}>${b.camera()} Add Today’s Photo</button>`}
      <button class="btn btn-tinted block" disabled=${$<3} onClick=${()=>Po(c)}>Make Time-Lapse</button>
      ${$<3&&s`<p class="d1-note">Add photos on ${3-$} more ${3-$===1?"day":"days"} to make your first time-lapse.</p>`}
      ${f.map(l=>s`<${Lo} key=${l} year=${c} month=${l} byDay=${r} onAdd=${d} />`)}
      <p class="d1-foot">Photos stay on this phone only. They aren’t uploaded to Renuvia or included in backups, and removing Renuvia from your phone removes them.</p>
    </div>`}function Lo({year:t,month:e,byDay:n,onAdd:a}){let o=new Date(t,e,1),r=new Date(t,e+1,0).getDate(),i=(o.getDay()+6)%7,c=ht();return s`<section class="d1-month">
    <h3>${o.toLocaleDateString("en-GB",{month:"long"})}</h3>
    <div class="d1-grid">
      ${["M","T","W","T","F","S","S"].map(($,d)=>s`<span class="d1-wd" key=${`w${d}`}>${$}</span>`)}
      ${[...Array(i)].map(($,d)=>s`<span key=${`l${d}`}></span>`)}
      ${[...Array(r)].map(($,d)=>{let u=W(new Date(t,e,d+1)),f=n[u],l=u>c;return f?s`<button class="d1-day has" key=${u} aria-label=${Tt(u)} onClick=${()=>Wn(u)}><${Ls} blob=${f.thumb} /></button>`:s`<button class="d1-day ${u===c?"today":""}" key=${u} disabled=${l} aria-label=${`Add a photo for ${Tt(u)}`} onClick=${()=>a(u)}>${d+1}</button>`})}
    </div>
  </section>`}function Wn(t){N(e=>s`<${Bo} day=${t} close=${e} />`,{tall:!0})}function Bo({day:t,close:e}){let[n,a]=w(null);Y(()=>{In(t).then(a).catch(()=>{})},[t]);let o=Bn(n?.blob),r=()=>at({title:"Remove this photo?",text:`The photo for ${Tt(t)} will be removed from this phone.`,confirm:"Remove Photo",onConfirm:async()=>{await xo(t),e(),q("Photo removed")}});return s`
    <${F} title=${Tt(t,{day:"numeric",month:"long"})} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body d1-photo">
      ${o?s`<img src=${o} alt=${`Your photo for ${Tt(t)}`} />`:s`<div class="d1-photo-wait"></div>`}
      <button class="btn btn-plain danger block" onClick=${r}>Remove Photo</button>
    </div>`}var jt=1080,V=1920;function Po(t){N(e=>s`<${jo} year=${t} close=${e} />`,{tall:!0})}var Yn=()=>typeof MediaRecorder>"u"?"":["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"].find(t=>MediaRecorder.isTypeSupported?.(t))||"",Wo=()=>!!Yn()&&!!HTMLCanvasElement.prototype.captureStream,jn=t=>Math.min(.6,Math.max(.15,25/Math.max(1,t)));function Yo(t,e){let n=new Date(e,0,1).getTime(),a=[...t.quits||[]].sort((o,r)=>R(r)-R(o))[0];return{days:a?Math.floor(R(a)/864e5):null,label:a?`days ${a.label.toLowerCase()} free`:"",workouts:(t.fitness?.workouts||[]).filter(o=>o.start>=n).length,beaten:(t.cravings||[]).filter(o=>o.beaten&&o.t>=n).length}}function jo({year:t,close:e}){let[n,a]=w("ready"),[o,r]=w(0),[i,c]=w(null),$=it(null),d=it(!1),f=(Ns()||[]).filter(g=>g.day.startsWith(String(t))),l=Math.round(2.2+f.length*jn(f.length)+3);Y(()=>()=>{d.current=!0,Es(!1),i?.url&&URL.revokeObjectURL(i.url)},[]);let p=async()=>{M(12),a("making"),r(0),d.current=!1,Es(!0);try{let g=await Go($.current,f.map(m=>m.day),Yo(L(),t),t,r,()=>d.current);if(!g)return;c({...g,url:URL.createObjectURL(g.blob)}),a("done"),M([20,40,30])}catch(g){console.warn(g),a("failed")}finally{Es(!1)}},h=()=>`renuvia-day-one-${t}.${i.type.includes("mp4")?"mp4":"webm"}`,v=async()=>{M(8);let g=new File([i.blob],h(),{type:i.type.split(";")[0]});if(navigator.canShare?.({files:[g]})){try{await navigator.share({files:[g],title:"My year, seen through my eyes"})}catch{}return}Object.assign(document.createElement("a"),{href:i.url,download:h()}).click()};return s`
    <${F} title="Time-lapse" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body d1-tl">
      <div class="d1-tl-stage"><canvas ref=${$} width=${jt} height=${V} class=${n==="done"?"hidden":""}></canvas>
        ${n==="done"&&s`<video src=${i.url} controls playsinline autoplay muted loop></video>`}</div>
      ${n==="ready"&&s`
        <p class="d1-tl-t">${f.length} days in ${t} · about ${l} seconds</p>
        ${Wo()?s`<button class="btn btn-primary block big" onClick=${p}>Make My Time-Lapse</button>
          <p class="d1-note">Keep Renuvia open while it’s made. It takes about as long as the video.</p>`:s`<p class="d1-note">This browser can’t make videos. Try it in Safari on your iPhone.</p>`}`}
      ${n==="making"&&s`<div class="d1-prog"><i style=${`width:${Math.round(o*100)}%`}></i></div><p class="d1-note">Making your time-lapse… ${Math.round(o*100)}%</p>`}
      ${n==="done"&&s`<button class="btn btn-primary block big" onClick=${v}>${b.share()} Share or Save</button>`}
      ${n==="failed"&&s`<p class="d1-note">Something went wrong making the video. Try again.</p><button class="btn btn-tinted block" onClick=${p}>Try Again</button>`}
    </div>`}async function Go(t,e,n,a,o,r){let i=t.getContext("2d"),c=jn(e.length),$=2.2,u=$+e.length*c+3,f=Yn(),l=t.captureStream(30),p=new MediaRecorder(l,{mimeType:f,videoBitsPerSecond:8e6}),h=[];p.ondataavailable=C=>{C.data?.size&&h.push(C.data)};let v=new Promise(C=>{p.onstop=C}),g=new Map,m=async C=>{if(C<0||C>=e.length||g.has(C))return;g.set(C,null);let S=await In(e[C]);S?.blob&&g.set(C,await createImageBitmap(S.blob))};for(let C=0;C<6;C++)await m(C);let k=()=>{let C=i.createLinearGradient(0,0,0,V);C.addColorStop(0,"#0d1a33"),C.addColorStop(1,"#04060b"),i.fillStyle=C,i.fillRect(0,0,jt,V)},y=(C,S,E,j=700,I="#fff",z=0)=>{i.fillStyle=I,i.font=`${j} ${E}px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif`,i.textAlign="center","letterSpacing"in i&&(i.letterSpacing=`${z}px`),i.fillText(C,jt/2,S),"letterSpacing"in i&&(i.letterSpacing="0px")},A=(C,S=1)=>{i.globalAlpha=S,y("RENUVIA",C,40,700,"rgba(255,255,255,0.9)",14),i.globalAlpha=1},D=(C,S)=>{let E=Math.max(jt/C.width,V/C.height)*S,j=C.width*E,I=C.height*E;i.drawImage(C,(jt-j)/2,(V-I)/2,j,I)},O=C=>{let S=i.createLinearGradient(0,V-420,0,V);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,"rgba(0,0,0,0.55)"),i.fillStyle=S,i.fillRect(0,V-420,jt,420),i.textAlign="left",i.fillStyle="#fff",i.font='700 64px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif',i.fillText(new Date(`${e[C]}T12:00:00`).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),80,V-150),i.font='500 40px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif',i.fillStyle="rgba(255,255,255,0.75)",i.fillText(`Day ${C+1}`,80,V-92)},K=C=>{if(C<$){k();let z=Math.min(1,C/.6);i.globalAlpha=z,y("Your year,",V/2-40,104),y("seen through your eyes.",V/2+80,72,600,"rgba(255,255,255,0.85)"),i.globalAlpha=1,A(V-160,z),y(String(a),200,44,600,"rgba(255,255,255,0.6)");return}let S=C-$,E=Math.floor(S/c);if(E<e.length){let z=g.get(E),J=(S-E*c)/c;z&&(k(),D(z,1.04-.04*J)),O(E),A(200,.85);return}let j=C-$-e.length*c;k(),i.globalAlpha=Math.min(1,j/.5),y(`${e.length} ${e.length===1?"day":"days"}`,V/2-260,120),y("seen through your eyes",V/2-170,52,600,"rgba(255,255,255,0.8)");let I=V/2;n.days!=null&&(y(String(n.days),I,96),y(n.label,I+62,44,500,"rgba(255,255,255,0.7)"),I+=200),n.workouts&&(y(String(n.workouts),I,96),y(n.workouts===1?"workout":"workouts",I+62,44,500,"rgba(255,255,255,0.7)"),I+=200),A(V-200),y("Turn intentions into transformation.",V-130,36,500,"rgba(255,255,255,0.6)"),i.globalAlpha=1};K(0),p.start(500);let tt=performance.now();return await new Promise(C=>{let S=()=>{if(r()){C();return}let E=(performance.now()-tt)/1e3;if(E>=u){C();return}let j=Math.floor((E-$)/c);for(let I=Math.max(0,j);I<j+6;I++)m(I);for(let[I,z]of g)I<j-1&&z&&(z.close?.(),g.delete(I));K(E),o(E/u),requestAnimationFrame(S)};requestAnimationFrame(S)}),p.stop(),await v,l.getTracks().forEach(C=>C.stop()),g.forEach(C=>C?.close?.()),r()?null:(o(1),{blob:new Blob(h,{type:f}),type:f})}var _o=$t(()=>import("./c-2MRD76VF.js"),"startWorkout"),Ho=$t(()=>import("./c-2MRD76VF.js"),"openLogger");function Bs(t){let e=Date.now(),n=Math.min(...t.map(a=>R(a,e)/U));ve(ge(t,n,t.reduce((a,o)=>a+nt(o,R(o,e)),0)))}function Ko(t){let e=Date.now(),n=o=>Math.floor(R(o,e)/U),a=Math.floor(Math.min(...t.map(o=>R(o,e)))/U);N(o=>s`<${F} title="Share a streak" right=${s`<button class="link b" onClick=${o}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(r=>s`<button class="row tap" key=${r.id} onClick=${()=>{o(),setTimeout(()=>Bs([r]),350)}}>
          <span class="row-ic tinted" style=${`--c:${r.color}`}><${vt} q=${r} /></span>
          <span class="row-main"><span class="row-title">${r.label}</span><span class="row-sub">${n(r)} day${n(r)===1?"":"s"} free</span></span>
          <span class="row-chev">${b.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{o(),setTimeout(()=>Bs(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${b.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${a} day${a===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${b.chevron()}</span></button>
      </div>
    </div>`)}function Gn({s:t,go:e}){let n=t.fitness||{},a=n.active,o=f=>Math.max(0,...(n.workouts||[]).filter(l=>l.rid===f.id).map(l=>l.start)),r=[...n.routines||[]].sort((f,l)=>o(f)-o(l))[0],i=(n.workouts||[]).some(f=>W(new Date(f.start))===W()),[c,$,d,u]=a?[a.name,"Workout in progress","Resume",Ho]:i?["Trained today",r?`Next up: ${r.name}`:"Nice work","Open",()=>e("fitness")]:r?[r.name,`Up next · ${r.ex.length} exercise${r.ex.length===1?"":"s"}`,"Start",()=>_o(r)]:["Start training","Pick a starter plan or log a workout","Go",()=>e("fitness")];return s`<button class="card fx-home tap ${a?"live":""}" onClick=${u}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${i&&!a?b.check():b.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${$}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}var _n=new Set;function Xr({s:t,go:e}){let n=Z(6e4),a=W(),o=t.checkins[a],r=t.quits.reduce((A,D)=>A+(D.monthly||0),0),i=new Date(n).getHours(),c=i<5?"Up late":i<12?"Good morning":i<18?"Good afternoon":"Good evening",$=t.goals.filter(A=>A.type==="habit"),d=t.quits.length>0,u=d&&t.quits.every(A=>A.start===t.quits[0].start),[f,l]=w(null),p=t.quits.find(A=>A.id===f)||t.quits[0],h=p?R(p,n)/U:0,v=Math.ceil((Nt-n)/U),g=t.quits.filter(A=>lt(A)),m=t.quits.filter(A=>R(A,n)>0),k=()=>{M(),m.length===1?Bs(m):Ko(m)},y=()=>Promise.all([Promise.resolve(ot()).catch(()=>{}),Lt(),ut()]);return s`<${Ut} title="RENUVIA" brand eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${re} titleRight=${s`<${wn} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>e("profile")}><${Mt} a=${t.social?.avatar} name=${me()} size=${36} /></button><span>${c}${me()?`, ${me()}`:""}.</span></p>
    <${Ha} />

    ${!d&&s`<section class="group first"><h2 class="group-h">Training</h2><${Gn} s=${t} go=${e} /></section>`}

    <section class="group ${d?"first":""}">
      ${m.length?s`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${k}>${b.share()} Share</button></div>`:s`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?s`<div class="stack">
        ${t.quits.map(A=>s`<${Vo} key=${A.id} q=${A} />`)}
        ${t.quits.length<Ft.length&&s`<${Qo} />`}
      </div>`:s`<button class="card add-first tap" onClick=${se}>
        <span class="row-ic" style="background:#3B9BFF">${b.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${b.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>e("checkin")}>
        ${o&&o.mood?s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${b.check()}</span>
          <span class="cc-main"><b>Checked in · feeling ${kt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(A=>`${A.label} craving ${o[A.id]??"–"}/10`).join(" · ")}</span></span>`:s`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${b.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${b.chevron()}</span>
      </button>
      ${d&&s`<div class="mt8"><${Gn} s=${t} go=${e} /></div>`}
      ${$.map(A=>s`<div class="mt8" key=${A.id}><${Jo} g=${A} /></div>`)}
      <div class="mt8"><${Pn} /></div>
    </section>

    ${g.length>0&&s`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${g.map(A=>{let D=R(A,n)/36e5,O=Ea(A,D);return s`<button class="row tap body-row" onClick=${()=>ne(A.id)}>
            <span class="row-ic tinted" style="--c:${A.color}" title=${O.current?O.current.area:"Getting started"}><${qa} area=${O.current?O.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${O.current?O.current.title:"Just getting started"}</span>
              <span class="row-sub">${O.current?O.current.text:"Your first changes start within hours."}</span>
              ${O.next&&s`<span class="row-next">Next: ${O.next.title.toLowerCase()} in ${gt(O.next.h/24-D/24)}</span>`}
            </span>
            <span class="row-chev">${b.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${d&&s`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${we}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${bt} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${b.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Ms()}>
          <span class="row-ic tinted" style="--c:#30D158">${b.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${b.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ye}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${b.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${b.chevron()}</span>
        </button>
        ${t.reasons.length>0?s`<button class="sup-why" onClick=${Qt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(n/864e5)%t.reasons.length].text}”</span>
            </button>`:s`<button class="sup-why add" onClick=${Qt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${d&&s`<${sn} s=${t} />`}

    <${xa} s=${t} />

    ${d&&s`<${qn} s=${t} />`}

    <${Xa} />

    ${d&&s`<${Uo} s=${t} monthly=${r} now=${n} />`}

    ${d&&s`<${xn} s=${t} />`}

    ${d&&s`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!u&&s`<${Q} small options=${t.quits.map(A=>({value:A.id,label:A.label}))} value=${p.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${_t.map((A,D)=>{let O=h>=A.days,K=!O&&(D===0||h>=_t[D-1].days);return s`<div class="badge ${O?"got":""} ${K?"next":""}">
            <div class="badge-medal">${O?b.check():A.short}</div>
            <div class="badge-l">${A.label}</div>
            <div class="badge-s">${O?"Earned":`in ${gt(A.days-h)}`}</div>
          </div>`})}
      </div>
      ${u&&t.quits.length>1&&s`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${v>0?s`
      <button class="card ny-card tap" onClick=${qe}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${v} day${v===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:s`<button class="card ny-card tap" onClick=${Me}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function Uo({s:t,monthly:e,now:n}){let a=On(t,n);if(!(e>0)&&!a.perDay)return null;let o=a.hours>=10?Math.round(a.hours):a.hours.toFixed(1),r=t.quits.filter(c=>c.monthly>0),i=r.length>0&&r.every(c=>c.costPer==="week");return s`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${e>0&&s`<button class="wb-col tap" onClick=${Oe}>
          <span class="kicker">${b.pound()} Money</span>
          <${zo} quits=${t.quits} />
          <span class="mc-sub">${i?`${H(e/ta,0)} a week`:`${H(e,0)} a month`} · ${H(e*12,0)} a year</span>
        </button>`}
        ${a.perDay>0&&s`<button class="wb-col tap" onClick=${Nn}>
          <span class="kicker">${b.clock()} Time</span>
          <div class="mc-big">${o}<small> hrs</small></div>
          <span class="mc-sub">About ${Rn(a.perDay)} a day</span>
        </button>`}
      </div>
      ${e>0&&s`<button class="wb-wish tap" onClick=${Oe}><${Xo} s=${t} /></button>`}
    </div>
  </section>`}function zo({quits:t}){let e=Z(1e3);return s`<div class="mc-big">${H(t.reduce((n,a)=>n+nt(a,R(a,e)),0))}</div>`}function Qo(){return s`<button class="card quit-card qc-add tap" onClick=${se} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${b.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${b.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function Vo({q:t}){let e=Z(1e3),n=et(t).getTime();if(n>e){let{d:f,h:l,m:p}=Ye(n-e);return s`<button class="card quit-card tap" onClick=${()=>ae(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${vt} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${f}</b><small>${f===1?"day":"days"}</small></span><span><b>${rt(l)}</b><small>hrs</small></span><span><b>${rt(p)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${et(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let a=R(t,e),{d:o,h:r,m:i,s:c}=Ye(a),$=a/U,d=he($),u=!!d.prev&&$-d.prev.days<1&&!_n.has(`${t.id}:${d.prev.days}`);return u&&_n.add(`${t.id}:${d.prev.days}`),s`<button class="card quit-card tap" onClick=${()=>ae(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${vt} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&s`<span class="qc-saved">${H(nt(t,a))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${o}</b><small>${o===1?"day":"days"}</small></span>
        <span><b>${rt(r)}</b><small>hrs</small></span>
        <span><b>${rt(i)}</b><small>min</small></span>
        <span class="qc-sec"><b>${rt(c)}</b><small>sec</small></span>
      </div>
      <${At} pct=${d.pct} size=${70} stroke=${8} color=${t.color} live className=${u?"ring-burst":""}>
        ${d.next?s`<span class="ring-txt" aria-label=${`Next milestone ${Xe[d.next.days]}, ${Ze(d.next.days-$)} to go`}><small>next</small><b>${Xe[d.next.days]}</b><small>in ${Ze(d.next.days-$)}</small></span>`:s`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${gt(d.next.days-$)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Jo({g:t}){let e=(t.ticks||[]).includes(W()),n=Ot(t);return s`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${t.color}`}><${bt} g=${t} /></span>
    <span class="cc-main"><b>${t.name}</b>
      <span>${n.value>0?`${n.value} ${n.unit} streak`:fe(t)}</span></span>
    <button class="tick ${e?"on":""}" style="--c:${t.color}" aria-pressed=${e} aria-label=${`Mark ${t.name} done today`}
      onClick=${a=>{a.stopPropagation(),It(t.id)}}>${b.check()}</button>
  </div>`}var Re=(t,e=Date.now())=>t.quits.reduce((n,a)=>n+nt(a,R(a,e)),0);function Xo({s:t}){let e=Z(6e4),n=Re(t,e),a=[...t.wishlist].sort((i,c)=>i.price-c.price);if(!a.length)return s`<div class="wish-line add"><span class="wish-ic">${b.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let o=a.filter(i=>i.price<=n),r=a.find(i=>i.price>n);return s`<div class="wish-line">
    ${o.length>0&&s`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${r&&s`<div class="wl-next"><span>Next: ${r.emoji} ${r.name}</span><b>${Math.floor(n/r.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/r.price*100)}%"></i></div>`}
  </div>`}function Oe(){N(t=>s`<${Zo} close=${t} />`,{tall:!0})}function Zo({close:t}){let e=L(),n=Z(1e3),a=Re(e,n),[o,r]=w("🎁"),[i,c]=w(""),[$,d]=w(""),u=[...e.wishlist].sort((h,v)=>h.price-v.price),f=new Set(e.wishlist.map(h=>h.name.toLowerCase())),l=h=>{M(10),G(v=>{v.wishlist.push({id:mt(),emoji:h.emoji||"🎁",name:h.name.trim().slice(0,40),price:+h.price})})},p=i.trim()&&parseFloat($)>0;return s`
    <${F} title="What it could buy" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${H(a)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${u.length===0&&s`<${pe} icon=${b.gift()} color="#FFD60A" title="Nothing to save for yet" text="Pick something below, or add your own, and see how close your savings get you." />`}
      ${u.length>0&&s`<${T} header="Saving for">
        ${u.map(h=>{let v=Math.min(1,a/h.price);return s`<div class="row wish-row" key=${h.id}>
            <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
            <span class="row-main"><span class="row-title">${h.name}</span>
              <span class="row-sub">${v>=1?"✓ You could buy this now":`${H(h.price-a,0)} to go · ${Math.floor(v*100)}%`}</span>
              <span class="wl-bar"><i style="width:${v*100}%;${v>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${H(h.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${h.name}`} onClick=${()=>G(g=>{g.wishlist=g.wishlist.filter(m=>m.id!==h.id)})}>${b.trash()}</button>
          </div>`})}
      <//>`}
      <${T} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${o} onInput=${h=>r(h.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${i} onInput=${h=>c(h.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${$} onInput=${h=>d(h.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!p} onClick=${()=>{l({emoji:o,name:i,price:parseFloat($)}),c(""),d(""),r("🎁")}}>Add</button>
        </div>
      <//>
      ${Ie.some(h=>!f.has(h.name.toLowerCase()))&&s`<${T} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Ie.filter(h=>!f.has(h.name.toLowerCase())).map(h=>s`<button class="row tap" key=${h.name} onClick=${()=>l(h)}>
          <span class="row-ic" style="background:var(--fill-2)">${h.emoji}</span>
          <span class="row-main"><span class="row-title">${h.name}</span></span>
          <span class="row-detail">${H(h.price,0)}</span>
          <span class="add-pill">${b.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var ti=$t(()=>import("./c-LIKLC6IO.js"),"openAdmin"),ei=$t(()=>import("./c-6TTJONXH.js"),"openPrivacy"),si=$t(()=>import("./c-R52V44XM.js"),"openCredits"),x={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function ai(){let[t,e]=w(on());Y(()=>rn(e),[]),Z(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(r=>{let i=Math.round((Date.now()-r)/6e4);return i<1?"just now":i<60?`${i} min ago`:`${Math.round(i/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:b.refresh,synced:b.cloud,offline:b.wifiOff,error:b.alert,idle:b.cloud}[t.state]();return s`<${B} icon=${o} tint=${t.state==="error"?x.danger:x.settings} title="Account sync" sub=${a} onClick=${()=>{M(),ot()}} />`}function Hn(){let[t,e]=w(L());return Y(()=>ft(n=>e(n)),[]),t}var ni=(t,e)=>`${t} ${e}${t===1?"":"s"}`;function oi({s:t}){let e=Z(6e4),n=t.quits.filter(i=>et(i).getTime()<=e),a=n.length?Math.max(...n.map(i=>Math.floor(R(i,e)/864e5))):0,o=Re(t,e),r=ia(t);return s`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${H(o,0)}</b><span>saved</span></div>
    <div><b>${r}</b><span>check-in streak</span></div>
  </div>`}function ii({s:t}){let e=Array.from({length:7},(i,c)=>{let $=ct(new Date,c-6);return{d:$,mood:t.checkins[W($)]?.mood||0}}),n=e.map(i=>i.mood).filter(Boolean),a=n.length?kt[Math.round(n.reduce((i,c)=>i+c,0)/n.length)-1]:null,o=t.cravings.filter(i=>i.beaten&&i.t>Date.now()-7*864e5).length,r=[o&&`${o} ${o===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return s`<button class="card prog-card tap" onClick=${Me} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${b.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${e.map(({d:i,mood:c},$)=>s`<div key=${$} class="pc-day ${$===6?"today":""}">
      <small>${i.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${c?"has":""} style=${c?`--c:${Us[c-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function Sl({s:t}){let[e,n]=w(0),a=async()=>{await Promise.all([Promise.resolve(ot()).catch(()=>{}),ha().catch(()=>{}),Lt(),ut()]),n(g=>g+1)},o=t.profile,r=st()?.user||{},i=xt(o),c=ce(i,o.heightCm),$=Ge(c),d=t.quits.filter(g=>lt(g)),u=Ja(),f=Z(6e4),l=zt(),p=ee(),h=[...new Set(p.items.filter(g=>g.kind==="cheer"&&g.data?.kind==="water"&&f-g.at<7*864e5).map(g=>g.who.firstName))],v=s`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${bi}>${b.gear()}</button>`;return s`<${Ut} title="Profile" titleRight=${v} onRefresh=${a}>
    <${Qa} key=${e} s=${t} />
    ${t.quits.length>0&&s`<${oi} s=${t} />`}
    <section class="group"><${za} s=${t} waterers=${h} /></section>
    <section class="group"><${ii} s=${t} /></section>
    <section class="group"><${Ua} earned=${Ka(t,f)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Va("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${x.social}`}>${b.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${b.chevron()}</span>
      </button>
    </section>

    <${T} header="Your quits">
      ${t.quits.map(g=>{let m=et(g).getTime(),k=Math.floor((f-m)/864e5);return s`<${B} key=${g.id} icon=${s`<${vt} q=${g} />`} tint=${g.color} title=${g.label}
          detail=${m>f?"Quit day soon":ni(k,"day")} chevron onClick=${()=>ae(g.id)} />`})}
      ${t.quits.length<Ft.length&&s`<${B} icon=${b.plus()} tint=${x.tools} title="Add something to quit" chevron onClick=${se} />`}
    <//>

    <${T} header="Staying quit">
      <${B} icon=${b.heart()} tint=${x.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Qt} />
      <${B} icon=${b.mail()} tint=${x.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${Oa} />
      <${B} icon=${b.calendar()} tint=${x.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(g=>!g.outcome&&g.date>=W()).length||"Add"} chevron onClick=${ye} />
      ${t.quits.some(g=>g.monthly>0)&&s`<${B} icon=${b.gift()} tint=${x.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${Oe} />`}
    <//>

    <${T} header="Health">
      ${d.length>0&&s`<${B} icon=${b.pulse()} tint=${x.health} title="Recovery timeline" chevron onClick=${()=>ne(d[0].id)} />`}
      <${B} icon=${b.person()} tint=${x.health} title="Body" chevron onClick=${li}
        detail=${s`<span class="body-detail">${i?`${i.toFixed(1)} kg`:"Add weight"}${c&&s`<span class="pill sm ${$.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${T} header="Friends">
      <${B} icon=${b.users()} tint=${x.social} title="Buddies" detail=${u.loaded?u.incoming.length?`${u.incoming.length} new`:u.buddies.length||"Add":""} chevron onClick=${Za} />    <//>


    <${T} header="Settings">
      <${B} icon=${b.bell()} tint=${x.settings} title="Notifications" detail=${ss()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${di} />
      <${B} icon=${b.shield()} tint=${x.settings} title="Your data & privacy" chevron onClick=${pi} />
      <${B} icon=${b.compass()} tint=${x.settings} title="Show the tour again" chevron onClick=${En} />
      ${r.isAdmin&&s`<${B} icon=${b.sliders()} tint=${x.settings} title="Admin" chevron onClick=${ti} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${re}</span>
      <${ri} />
    </div>
  <//>`}function ri(){let t=navigator.serviceWorker,[e,n]=w(!!t?.controller),[a,o]=w(""),[r,i]=w(!1);Y(()=>{if(!t)return;let u=()=>{n(!!t.controller);try{t.controller?.postMessage("version")}catch{}},f=l=>{l.data?.swVersion&&o(String(l.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return t.addEventListener("message",f),t.addEventListener("controllerchange",u),u(),()=>{t.removeEventListener("message",f),t.removeEventListener("controllerchange",u)}},[]);let c="renuvia-v130".replace(/^(?:novum|renuvia)-v/,""),$=async()=>{if(!(r||!window.__novumCheckUpdate)){M(),i(!0);try{await window.__novumCheckUpdate(),q(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{q("Couldn’t check. Are you online?")}finally{i(!1)}}},d=e?a&&a!==c?`Offline copy ${a}`:"Offline copy ready":"Offline copy not running";return s`<button class="tiny app-status" onClick=${$}>Version ${c} · ${d}<br />${r?"Checking…":"Tap to check for updates"}</button>`}function li(){N(t=>s`<${ci} close=${t} />`,{tall:!0})}function ci({close:t}){let n=Hn().profile,a=xt(n),o=ce(a,n.heightCm),r=Ge(o),i=je(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return s`
    <${F} title="Body" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${T}>
        <${B} icon=${b.ruler()} tint=${x.health} title="Age and height" detail=${`${i??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${mi} />
        <${B} icon=${b.scale()} tint=${x.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${Cs} />
      <//>
      <${T} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${r.tone}">${r.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&s`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function di(){N(t=>s`<${ui} close=${t} />`,{tall:!0})}function ui({close:t}){let e=Hn();return s`
    <${F} title="Notifications" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Fi} s=${e} header=${null} /></div>`}function pi(){N(t=>s`<${$i} close=${t} />`,{tall:!0})}function $i({close:t}){let e=it(),n=async a=>{let o=a.target.files[0];if(a.target.value="",!o)return;let r=await o.text(),i="";try{let c=JSON.parse(r);i=c.exportedAt?` from ${X(new Date(c.exportedAt))}`:""}catch{q("That file isn’t valid JSON");return}at({title:"Restore backup",text:`Replace everything in your account with the backup${i}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{Zs(r),q("Backup restored")}catch(c){q(c.message)}}})};return s`
    <${F} title="Your data & privacy" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${T} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${ai} />
        <${B} icon=${b.doc()} tint=${x.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${ei} />
        <${B} icon=${b.star()} tint=${x.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${si} />
      <//>
      <${T} header="Backups">
        <${B} icon=${b.share()} tint=${x.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${hi} />
        <${B} icon=${b.download()} tint=${x.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>e.current.click()} />
        <input type="file" accept="application/json,.json" ref=${e} onChange=${n} hidden />
      <//>
      <${T} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${B} icon=${b.undo()} tint=${x.danger} title="Start over" danger onClick=${()=>at({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{Dt(),Is(),le(Js()),q("Fresh start")}})} />
      <//>
    </div>`}async function hi(){let t=st()?.user||{},e=Xs({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`renuvia-backup-${W()}.json`,a=new File([e],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[a]})){await navigator.share({files:[a],title:"Renuvia backup"});return}}catch(r){if(r.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),q("Backup saved")}function mi(){N(t=>s`<${fi} close=${t} />`)}function fi({close:t}){let e=L().profile,[n,a]=w(e.dob||""),[o,r]=w(e.heightCm?String(e.heightCm):""),i=/^\d{4}-\d{2}-\d{2}$/.test(n)&&Qs(n)<new Date,c=i&&+o>=100&&+o<=250,$=async()=>{if(n!==e.dob)try{await ue({dob:n})}catch(d){q(d.message);return}G(d=>{d.profile.dob=n,d.profile.heightCm=Math.round(+o)}),M(12),t()};return s`
    <${F} title="Age and height" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!c} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${T} footer=${i?`${je({dob:n})} years old`:""}>
        <${_} label="Date of birth"><input type="date" max=${W()} value=${n} onInput=${d=>a(d.target.value)} /><//>
        <${_} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${d=>r(d.target.value)} /><//>
      <//>
    </div>`}function bi(){N(t=>s`<${gi} close=${t} />`,{tall:!0})}function gi({close:t}){let e=st()?.user||{},[n,a]=w({firstName:e.firstName||"",lastName:e.lastName||"",username:e.username||""}),[o,r]=w(null),[i,c]=w(!1),$=Object.keys(n).some(l=>n[l].trim()!==(e[l]||"")),d=l=>p=>a({...n,[l]:p.target.value}),u=async()=>{c(!0),r(null);let l=Object.fromEntries(Object.keys(n).filter(p=>n[p].trim()!==(e[p]||"")).map(p=>[p,n[p].trim()]));try{await ue(l),M(15),q("Account updated"),r(null)}catch(p){r({err:p.message})}c(!1)},f=()=>at({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await vi()}});return s`
    <${F} title="Account" left=${s`<button class="link" onClick=${t}>Close</button>`} right=${s`<button class="link b" disabled=${!$||i} onClick=${u}>${i?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${T} header="Your details" footer=${o?.err?s`<span class="err">${o.err}</span>`:`Member since ${e.createdAt?X(new Date(e.createdAt)):"–"}`}>
        <${_} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${l=>a({...n,firstName:Ve(l.target.value)})} /><//>
        <${_} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${l=>a({...n,lastName:Ve(l.target.value)})} /><//>
        <${_} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${d("username")} /><//>
        <${B} title="Email" detail=${e.email} chevron onClick=${yi} />
      <//>
      <${T}>
        <${B} icon=${b.key()} tint=${x.settings} title="Change password" chevron onClick=${ki} />
        <${B} icon=${b.phone()} tint=${x.settings} title="Logged-in devices" chevron onClick=${Ei} />
        <${B} icon=${b.logout()} tint=${x.settings} title="Log out" chevron onClick=${f} />
      <//>
      <${T} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${B} icon=${b.trash()} tint=${x.danger} title="Delete account" danger onClick=${Ci} />
      <//>
    </div>`}async function vi(){let t=st()?.user?.id;try{await cn()}catch{}try{await be()}catch{}as(),Ae(),await $a(),Pe({wipe:!0}),t&&hs(t)}function yi(){N(t=>s`<${wi} close=${t} />`)}function wi({close:t}){let[e,n]=w(""),[a,o]=w("email"),[r,i]=w(""),[c,$]=w(0),[d,u]=w(""),[f,l]=w(!1),p=e.trim().toLowerCase(),h=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)&&p!==(st()?.user?.email||"").toLowerCase(),v=async k=>{await ue({email:p,emailToken:k}),M(20),q("Email updated"),t()},g=async()=>{l(!0),u("");try{(await ua(p,st()?.user?.firstName)).skipped?await v():($(Date.now()),o("code"))}catch(k){u(k.message)}l(!1)},m=async(k=r)=>{if(!(f||k.length!==6)){l(!0),u("");try{let y=await pa(p,k);await v(y.emailToken)}catch(y){u(y.message),i(""),l(!1)}}};return s`
    <${F} title="Change email" left=${s`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?s`
        <${T} footer=${d?s`<span class="err">${d}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${_} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${e} onInput=${k=>{u(""),n(k.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!h||f} onClick=${g}>${f?"Sending…":"Send Code"}</button>`:s`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${p}</b>.</p>
        <${ns} value=${r} onChange=${k=>{u(""),i(k)}} onComplete=${m} />
        ${d&&s`<p class="wiz-err">${d}</p>`}
        <button class="btn btn-primary block" disabled=${r.length!==6||f} onClick=${()=>m()}>${f?"Confirming…":"Confirm"}</button>
        <${os} sentAt=${c} onResend=${g} />`}
    </div>`}function ki(){N(t=>s`<${Si} close=${t} />`)}function Si({close:t}){let[e,n]=w(""),[a,o]=w(""),[r,i]=w(""),[c,$]=w(!1),d=e&&a.length>=8,u=async()=>{$(!0),i("");try{await ma(e,a),M(15),q("Password changed"),t()}catch(f){i(f.message)}$(!1)};return s`
    <${F} title="Change password" left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!d||c} onClick=${u}>Save</button>`} />
    <div class="sheet-body">
      <${T} footer=${r?s`<span class="err">${r}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${_} label="Current"><input type="password" autocomplete="current-password" value=${e} onInput=${f=>n(f.target.value)} /><//>
        <${_} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${f=>o(f.target.value)} /><//>
      <//>
    </div>`}function Ci(){N(t=>s`<${Ai} close=${t} />`)}function Ai({close:t}){let[e,n]=w(""),[a,o]=w(!1),[r,i]=w(""),[c,$]=w(!1),[d,u]=w(null),[f,l]=w(""),[p,h]=w(0),v=it();Y(()=>{d&&setTimeout(()=>v.current?.focus({preventScroll:!0}),350)},[d]);let g=async()=>{let y=st()?.user?.id;as(),Ae(),Dt(),da(null),Pe({wipe:!0}),y&&(hs(y),ba(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),q("Account deleted")},m=async(y=f)=>{if(!c){$(!0),i("");try{try{await be()}catch{}await fa(e,y),await Is(),M(20),await g()}catch(A){$(!1),l(""),i(A.message),A.data?.needsCode&&u(d||{emailHint:"your email"})}}},k=async()=>{if(!(c||!e)){$(!0),i("");try{let y=await Ke(e);if(y.skipped)return $(!1),m("");u({emailHint:y.emailHint}),h(Date.now()),l("")}catch(y){i(y.message)}$(!1)}};return s`
    <${F} title="Delete account" left=${s`<button class="link" onClick=${d?()=>{u(null),i(""),l("")}:t}>${d?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${d?s`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${d.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ya} email=${d.emailHint} />
          <${ns} inputRef=${v} value=${f} onChange=${y=>{i(""),l(y)}} />
          <${os} sentAt=${p} onResend=${async()=>{try{await Ke(e),h(Date.now()),l(""),q("New code sent")}catch(y){i(y.message)}}} />
          ${r&&s`<p class="auth-err center">${r}</p>`}
          <button class="btn btn-danger block" disabled=${f.length!==6||c} onClick=${()=>m()}>${c?"Deleting…":"Delete My Account"}</button>
        </div>`:s`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${T} header="Step 1 of 2 · Your password" footer=${r?s`<span class="err">${r}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${_} label="Password"><div class="tf-row"><input type=${a?"text":"password"} autocomplete="current-password" value=${e}
            onInput=${y=>{i(""),n(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&k()} />
            <${Wa} on=${a} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!e||c} onClick=${k}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function Cs(){N(t=>s`<${Di} close=${t} />`,{tall:!0})}function Di({close:t}){let e=L(),[n,a]=w(""),[o,r]=w(W()),i=[...e.profile.weights].sort(($,d)=>d.date.localeCompare($.date)),c=()=>{let $=parseFloat(n);$>20&&$<400&&(M(12),G(d=>{d.profile.weights=d.profile.weights.filter(u=>u.date!==o),d.profile.weights.push({date:o,kg:$})}),a(""),q("Weight logged"))};return s`
    <${F} title="Weight" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${T}>
        <${_} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${xt(e.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${$=>a($.target.value)} onKeyDown=${$=>$.key==="Enter"&&c()} /><//>
        <${_} label="Date"><input type="date" value=${o} max=${W()} onInput=${$=>r($.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log Weight</button>
      <${T} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${i.map($=>s`<div class="row" key=${$.date}>
          <span class="row-main"><span class="row-title">${$.kg.toFixed(1)} kg</span><span class="row-sub">${X($.date)}</span></span>
          <span class="row-detail">BMI ${ce($.kg,e.profile.heightCm).toFixed(1)}</span>
          ${i.length>1&&s`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>G(d=>{d.profile.weights=d.profile.weights.filter(u=>u.date!==$.date)})}>${b.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Mi=t=>{let e=Math.floor((Date.now()-t)/6e4);if(e<2)return"active now";if(e<60)return`${e} min ago`;let n=Math.floor(e/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let a=Math.floor(n/24);return`${a} day${a===1?"":"s"} ago`};function Ei(){N(t=>s`<${Ti} close=${t} />`,{tall:!0})}function Ti({close:t}){let[e,n]=w(null),[a,o]=w(""),r=async()=>{o("");try{n(await ga())}catch(d){o(d.message)}};Y(()=>{r()},[]);let i=async d=>{M();try{await va(d.id),q(`Logged out of ${d.device}`),r()}catch(u){q(u.message)}},c=()=>at({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ya(),q("Other devices logged out"),r()}catch(d){q(d.message)}}}),$=e?e.sessions.filter(d=>!d.current).length:0;return s`
    <${F} title="Logged-in devices" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${a&&s`<p class="auth-err center">${a}</p>`}
      ${!e&&!a&&s`<${$e} rows=${2} avatar />`}
      ${e&&s`<${T} footer=${e.trusted?`${e.trusted} device${e.trusted===1?" is":"s are"} remembered, so ${e.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${e.sessions.map(d=>s`<div class="row" key=${d.id}>
          <span class="row-ic tinted" style="--c:${d.current?x.health:x.settings}">${/iPhone|Android|iPad/.test(d.device)?b.phone():b.laptop()}</span>
          <span class="row-main"><span class="row-title">${d.device}</span>
            <span class="row-sub">${d.current?"This device":`Last active ${Mi(d.lastSeen)}`} · since ${X(new Date(d.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!d.current&&s`<button class="link sm danger" onClick=${()=>i(d)}>Log out</button>`}
        </div>`)}
      <//>
      ${$>0&&s`<button class="btn btn-plain danger block" onClick=${c}>Log Out All Other Devices</button>`}`}
    </div>`}function Fi({s:t,header:e="Notifications"}){let n=t.notifyPrefs,[a,o]=w(zt()),[r,i]=w(!1),[c,$]=w(""),d=h=>G(v=>{v.notifyPrefs={...v.notifyPrefs,...h}}),u=ss(),[,f]=w(0);Y(()=>{let h=()=>{document.visibilityState==="visible"&&(o(zt()),f(v=>v+1))};return document.addEventListener("visibilitychange",h),()=>document.removeEventListener("visibilitychange",h)},[]);let l=async h=>{if(!r){$(""),i(!0);try{h?(await Pa(),q("Notifications on 🔔")):(await be(),q("Notifications off"))}catch(v){$(v.message)}o(zt()),i(!1)}},p;return u?Ia()&&!Na()?p="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":Ra()?La()==="denied"&&!a.enabled?p=Ba("denied"):p="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":p="This browser doesn’t support push notifications.":p="Notifications aren’t set up on the server yet.",s`<${T} header=${e} footer=${c?s`<span class="err">${c}</span>`:p}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${x.tools}`}>${b.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${r&&s`<span class="row-sub">Working…</span>`}</span>
      ${u?s`<${dt} on=${a.enabled} label="Notifications" onChange=${l} />`:s`<span class="row-detail">Not set up</span>`}
    </div>
    ${Ga()&&s`<${B} icon=${b.phone()} tint=${x.tools} title=${ja().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${_a} />`}
    ${a.enabled&&u&&s`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${b.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${dt} on=${n.milestones} label="Milestones" onChange=${h=>d({milestones:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${b.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&s`<input type="time" class="time-in" value=${n.checkinAt} onChange=${h=>h.target.value&&d({checkinAt:h.target.value})} />`}
        <${dt} on=${n.checkin} label="Check-in reminder" onChange=${h=>d({checkin:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${b.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&s`<input type="time" class="time-in" value=${n.habitsAt} onChange=${h=>h.target.value&&d({habitsAt:h.target.value})} />`}
        <${dt} on=${n.habits} label="Habit nudges" onChange=${h=>d({habits:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${b.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&s`<input type="time" class="time-in" value=${n.recapAt} onChange=${h=>h.target.value&&d({recapAt:h.target.value})} />`}
        <${dt} on=${n.recap} label="Weekly recap" onChange=${h=>d({recap:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${b.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${dt} on=${n.buddies} label="Buddy notifications" onChange=${h=>d({buddies:h})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${x.tools}`}>${b.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${dt} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${h=>d({nudges:h})} />
      </div>`}
  <//>`}export{xi as a,Ae as b,Me as c,Xi as d,Zi as e,ee as f,tr as g,Mn as h,nr as i,Sl as j,$r as k,As as l,Xr as m};
