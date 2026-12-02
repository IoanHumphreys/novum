/*r1*/
import{a as Ut,b as ya,c as wa,d as ka,e as Sa,f as Ca,g as je,i as Aa,j as dt,l as Vt,m as Ma,n as Ta,r as Fa,t as qa}from"./c-UZ7D4YRF.js";import{c as Da,d as Jt,e as Xt,f as Ea}from"./c-HCTMSN4D.js";import{f as Wa}from"./c-UJIU4ZL4.js";import{d as Ya}from"./c-UXWIWYLM.js";import{d as ut,i as pt}from"./c-YAKBDQ5T.js";import{b as ba,c as va,d as $t,e as Ga,f as ht,g as _e,j as ja}from"./c-57NMD6XM.js";import{a as Zt,e as Na,g as Oa,h as xa,i as ke,m as Ia,n as Ba,o as es,p as Ie,q as Ra,u as La,v as Pa}from"./c-XNALPN63.js";import{a as _,b as ne,c as Oe,d as me,e as Ht,f as Kt,g as rt,h as lt,i as ha,j as zt,k as ct,l as xe,m as se,n as Qt,p as ma,q as fa,t as fe,u as ga}from"./c-APB5HJHP.js";import{A as aa,B as na,C as oa,F as Wt,H as ia,X as Yt,aa as ra,ba as la,c as J,ca,d as Us,f as Lt,fa as Gt,j as Vs,k as Js,q as Xs,r as Zs,s as ot,t as ea,u as Pt,v as ta,z as sa}from"./c-RS3LBM5N.js";import{a as $a,b as Ne,c as he}from"./c-YJZN7WQY.js";import{$ as Ls,A as Os,Aa as jt,Ba as D,Ca as z,Da as f,F as qt,Fa as ye,G as be,Ga as da,H as G,Ha as x,I as xs,Ia as we,J as We,K as Ye,Ka as T,L as ie,La as Ge,Ma as H,N as Is,Na as le,O as U,Oa as E,P,Pa as R,Q as $e,Qa as Y,R as Bs,Ra as _t,S as B,Sa as ua,T as re,Ta as pa,Ua as F,V as Nt,Va as it,W,X as st,Xa as ue,_ as Rs,aa as V,b as w,ba as O,c as j,ca as Ps,d as Cs,da as Ot,e as De,ea as Ws,f as t,fa as Ys,ga as ee,h as tt,ha as xt,i as Ee,ia as Gs,j as Me,ja as js,k as As,ka as _s,l as Ds,m as oe,ma as Hs,n as Te,o as Es,oa as Fe,p as Ms,pa as It,q as Ts,qa as at,r as Fs,ra as Bt,s as qs,sa as nt,ta as qe,ua as Ks,v as ge,va as zs,w as Tt,wa as ve,x as Ns,xa as Qs,y as Ft,za as Rt}from"./c-SD3PW4FJ.js";var ns=e=>`novum.sync:${e}`,as=new Set,He={state:"idle",at:0,error:""},Ce=null,gt=null,ts=!1,mt=!1,ft=null,os=()=>{try{return JSON.parse(localStorage.getItem(ns(Ce)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},is=e=>{try{localStorage.setItem(ns(Ce),JSON.stringify(e))}catch{}},ss=e=>{He={...He,...e},as.forEach(a=>a(He))},Ha=()=>He,Ka=e=>(as.add(e),()=>as.delete(e)),qn=1e6,za=()=>`renuvia.dataSize:${Ce}`,rs=()=>{try{return Number(localStorage.getItem(za()))||0}catch{return 0}};async function _a(e){let a=B();try{localStorage.setItem(za(),String(JSON.stringify(a).length/qn))}catch{}let o=await Lt("PUT","/data",{data:a,baseVersion:e.version});is({version:o.version,dirty:!1})}async function ae(){if(!(!Ce||!J())){if(ts){mt=!0;return}ts=!0,ss({state:"syncing"});try{let e=os(),a=await Lt("GET","/data");if(a.version>e.version){let o=B();!e.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(st(a.data,{remote:!0}),e={version:a.version,dirty:!1},is(e)):(e={version:a.version,dirty:!0},await _a(e))}else(e.dirty||a.version===0)&&await _a({...e,version:a.version});ss({state:"synced",at:Date.now(),error:""})}catch(e){e.status===409?mt=!0:ss({state:e.offline?"offline":"error",error:e.message})}finally{ts=!1,mt&&(mt=!1,setTimeout(ae,300))}}}var Qa=()=>{document.visibilityState==="visible"&&ae()};function ni(e){return bt(),Ce=e,ft=re((a,o)=>{if(o.remote)return;let s=os();s.dirty||is({...s,dirty:!0}),clearTimeout(gt),gt=setTimeout(ae,2e3)}),window.addEventListener("online",ae),document.addEventListener("visibilitychange",Qa),ae()}function bt(){ft&&ft(),ft=null,clearTimeout(gt),window.removeEventListener("online",ae),document.removeEventListener("visibilitychange",Qa),Ce=null,He={state:"idle",at:0,error:""}}async function Ua(){clearTimeout(gt),Ce&&os().dirty&&await ae()}function ls(e){try{localStorage.removeItem(ns(e)),localStorage.removeItem(`novum.activity.${e}`)}catch{}}var Nn=ue(()=>import("./c-5QGMVOPK.js"),"openRecap"),vt=e=>e.length?e.reduce((a,o)=>a+o,0)/e.length:null;function On(e,a=Date.now()){let s=(v,k,c)=>v>=a-k*864e5&&v<a-c*864e5,n=[],i=(e.fitness?.workouts||[]).filter(v=>s(v.start,30,0)).length,r=(e.fitness?.workouts||[]).filter(v=>s(v.start,60,30)).length;(i||r)&&n.push({w:3,t:i>r?`${i} ${i===1?"workout":"workouts"} in the last 30 days, up from ${r}. That’s momentum.`:i===r?`${i} ${i===1?"workout":"workouts"} this month, steady with last month.`:`${i} ${i===1?"workout":"workouts"} this month, down from ${r}. One session this week gets you back on track.`});let u=(e.cravings||[]).filter(v=>v.beaten&&s(v.t,30,0)).length;u&&n.push({w:4,t:`You rode out ${u} ${u===1?"craving":"cravings"} this month. Each one makes the next a little weaker.`});let h=(v,k)=>Object.entries(e.checkins||{}).filter(([c])=>{let b=new Date(`${c}T12:00:00`).getTime();return s(b,v,k)}).map(([,c])=>c),l=vt(h(7,0).map(v=>v.mood).filter(Boolean)),p=vt(h(28,7).map(v=>v.mood).filter(Boolean));l!=null&&p!=null&&Math.abs(l-p)>=.4&&n.push({w:5,t:l>p?"Your mood’s been brighter this week than the weeks before.":"Your mood’s dipped this week. Go easy on yourself, and lean on SOS if cravings spike."});let g=vt(h(7,0).map(v=>v.sleep).filter(Boolean)),d=vt(h(28,7).map(v=>v.sleep).filter(Boolean));g!=null&&d!=null&&Math.abs(g-d)>=.5&&n.push({w:2,t:g>d?"You’re sleeping better than you were.":"Sleep’s been rougher lately. It tends to bring cravings with it."});let $=[...e.quits||[]].sort((v,k)=>O(k,a)-O(v,a))[0];if($){let v=Math.floor(O($,a)/864e5);v>=1&&n.push({w:1,t:`${v} ${v===1?"day":"days"} ${$.label.toLowerCase()} free and counting.`})}let m=h(30,0).length;return!n.length&&m&&n.push({w:0,t:`${m} check-in${m===1?"":"s"} this month. Keep going and I’ll start spotting patterns.`}),n.sort((v,k)=>k.w-v.w).slice(0,2).map(v=>v.t)}function xn({s:e}){let a=On(e);return t`<div class="card ai-card rt">
    <div class="ai-k">${f.sparkle()} Renu’s take · last 30 days</div>
    ${a.length?a.map((o,s)=>t`<p class="rt-line" key=${s} style=${`--i:${s}`}>${o}</p>`):t`<p class="rt-line">Check in, log a workout or ride out a craving, and I’ll sum up how you’re doing here.</p>`}
    ${ja()&&e.bot?.agreedAt&&!e.bot?.blocked&&t`<button class="rt-go" onClick=${()=>{D(8),we(),location.hash="#bot"}}>Talk It Through with Renu ${f.chevron()}</button>`}
  </div>`}function yt(){x(e=>t`<${T} title="Progress" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${In} /></div>`,{tall:!0})}function In(){let[e,a]=w(B());return j(()=>re(a),[]),t`<${Bn} s=${e} />`}function Bn({s:e}){let[a,o]=w(30),s=Date.now(),n=e.goals.filter(C=>C.period==="2027"),i=Te.map(C=>{let M=n.filter(Z=>Z.category===C.id);return M.length?{...C,pct:M.reduce((Z,te)=>Z+ve(te,e).pct,0)/M.length,n:M.length}:null}).filter(Boolean),r=n.length?n.reduce((C,M)=>C+ve(M,e).pct,0)/n.length:0,u=Oe.getTime(),h=s>=u?Math.min(365,Math.floor((s-u)/_)+1):0,l=Math.ceil((u-s)/_),g=e.goals.map(C=>ve(C,e)).filter(C=>C.pct>=1).length,d=e.goals.filter(C=>C.type==="habit").reduce((C,M)=>Math.max(C,qe(M).value),0),$=e.quits.reduce((C,M)=>C+ee(M,O(M,s)),0),m=Array.from({length:a},(C,M)=>G(ie(new Date,M-a+1))),v=m.map(C=>e.checkins[C]?.mood??null),k=e.quits.map(C=>({name:C.label,color:e.quits.length===1?"ai":C.color,values:m.map(M=>e.checkins[M]?.[C.id]??null)})),c=(()=>{let C=v.filter(Q=>Q!=null);if(C.length<3)return null;let M=C.reduce((Q,de)=>Q+de,0)/C.length,Z=Array.from({length:a},(Q,de)=>e.checkins[G(ie(new Date,de-2*a+1))]?.mood).filter(Q=>Q!=null),te=Q=>(ge[Math.round(Q)-1]?.l||"").toLowerCase();if(Z.length<3)return`Your mood has averaged ${te(M)} over these ${a} days.`;let pe=Z.reduce((Q,de)=>Q+de,0)/Z.length;return Math.abs(M-pe)<.25?`Your mood has held steady around ${te(M)}.`:M>pe?`Your mood is up on the ${a} days before, averaging ${te(M)}.`:`Your mood is a little lower than the ${a} days before. Go gently.`})(),b=(()=>{let C=Object.keys(e.checkins).sort().filter(de=>e.quits.some(et=>e.checkins[de][et.id]!=null));if(C.length<6)return null;let M=de=>{let et=de.flatMap(Mt=>e.quits.map(Pe=>e.checkins[Mt][Pe.id]).filter(Pe=>Pe!=null));return et.reduce((Mt,Pe)=>Mt+Pe,0)/et.length},Z=Math.min(7,Math.floor(C.length/2)),te=M(C.slice(0,Z)),pe=M(C.slice(-Z));if(te===0)return null;let Q=Math.round((pe-te)/te*100);return Q<0?`Cravings are down ${-Q}% compared with your first check-ins.`:Q>0?`Cravings are up ${Q}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};e.cravings.forEach(C=>(C.triggers||[]).forEach(M=>{y[M]=(y[M]||0)+1}));let S=Object.entries(y).sort((C,M)=>M[1]-C[1]).slice(0,6),A=Array(24).fill(0);e.cravings.forEach(C=>{A[new Date(C.t).getHours()]++});let N=A.indexOf(Math.max(...A)),K=`${ne(N)}:00–${ne((N+1)%24)}:00`,X=new Set([...Object.keys(e.checkins),...e.goals.flatMap(C=>C.ticks||[])]),I=Array.from({length:12},(C,M)=>{let Z=new Date(2027,M+1,0).getDate(),te=0;for(let pe=1;pe<=Z;pe++)X.has(`2027-${ne(M+1)}-${ne(pe)}`)&&te++;return{m:M,pct:te/Z,future:new Date(2027,M,1)>s}});return t`<div class="prog-sheet">
    <${xn} s=${e} />
    <${Ya} s=${e} />
    ${e.quits.length>0&&t`<button class="card rc-card tap" onClick=${Nn}>
      <span class="row-ic tinted" style="--c:#AEB6C6">${f.calendar()}</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>`}
    ${n.length>0&&t`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${da} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(C=>({pct:C.pct,color:C.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(C=>t`<div class="gl-li"><i style="background:${C.color}"></i><span>${C.label}</span><b>${Math.round(C.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${l} day${l===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${I.map(C=>t`<div class="mo ${C.future?"future":""}" title=${`${Math.round(C.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(C.future?0:4,C.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[C.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Ln} items=${[...e.quits.map(C=>({k:C.id,q:C,c:C.color,l:`${C.label} free`,v:Math.floor(O(C,s)/_),u:"days"})),...e.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:P($,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(e.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(e.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${g}/${e.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:d,u:d===1?"day":"days"},...e.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:e.cravings.filter(C=>C.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(e.cravings.reduce((C,M)=>C+(M.secs||0),0)/60),u:"min"}]:[]]} />

    <${Wa} s=${e} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${_t} keys=${m} series=${[{name:"Mood",color:"ai",values:v}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${C=>ge[Math.round(C)-1]?.l??C} height=${170} />
        ${c&&t`<p class="insight">${c}</p>`}
      </div>
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&t`<${ua} series=${k} />`}
        <${_t} keys=${m} series=${k} ends=${k.length<2} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${b&&t`<p class="insight">${b}</p>`}
      </div>
    </section>`}

    <${Pn} s=${e} />
  </div>`}var Va=!1,Ja=({x:e})=>t`<span class="row-ic tinted st-ic" style="--c:#AEB6C6">${e.q?t`<${fe} q=${e.q} />`:Ne({icon:e.i})?.s()}</span>`,Xa=({x:e})=>t`<b>${e.v}${e.u&&t`<em>${e.u}</em>`}</b>`,Rn=({x:e,i:a})=>t`<div class="st-item" style=${`--i:${a}`}><${Ja} x=${e} /><span class="st-t"><${Xa} x=${e} /><small>${e.l}</small></span></div>`;function Ln({items:e}){let[a,o]=w(Va),s=e.slice(0,3),n=e.slice(3);return t`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),Va=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&t`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${f.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(r=>t`<span key=${r.k} class="st-big"><${Ja} x=${r} /><${Xa} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&t`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((r,u)=>t`<${Rn} key=${r.k} x=${r} i=${u} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var cs=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],ds=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Pn({s:e}){let a=[...e.cravings.map($=>new Date($.t)),...e.quits.flatMap($=>($.resets||[]).map(m=>We(m.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach($=>{o[($.getDay()+6)%7][Math.floor($.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach(($,m)=>$.forEach((v,k)=>{v&&(!n||v>n.n)&&(n={n:v,w:m,b:k})}));let i={};e.cravings.forEach($=>($.triggers||[]).forEach(m=>{i[m]=(i[m]||0)+1})),e.quits.forEach($=>($.resets||[]).forEach(m=>(m.triggers||[]).forEach(v=>{i[v]=(i[v]||0)+1})));let r=Object.entries(i).sort(($,m)=>m[1]-$[1]).slice(0,6),u={};a.forEach($=>{let m=G($);u[m]=(u[m]||0)+1});let h=ma.map(($,m)=>{let v=Object.entries(e.checkins).filter(([,b])=>b.sleep===m+1),k=v.flatMap(([,b])=>e.quits.map(y=>b[y.id]).filter(y=>typeof y=="number")),c=v.reduce((b,[y])=>b+(u[y]||0),0);return{l:$,i:m,days:v.length,perDay:v.length?c/v.length:0,score:k.length?k.reduce((b,y)=>b+y,0)/k.length:null}}).filter($=>$.days>0),l=h.length>=2,p=Math.max(0,...h.map($=>$.perDay)),g=h.reduce(($,m)=>m.perDay>($?.perDay??0)?m:$,null),d=l?p===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][g.i]} night. ${g.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!r.length&&!l?null:t`
    ${a.length>=3&&t`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${cs.map($=>t`<span class="heat-h" key=${$}>${$}</span>`)}
          ${o.map(($,m)=>t`<span class="heat-w" key=${"w"+m}>${ds[m]}</span>${$.map((v,k)=>t`<i key=${m+"-"+k} title=${`${ds[m]} ${cs[k]}: ${v}`}
            style=${`--a:${v?.18+v/s*.82:0}`} class=${v?"on":""}>${v||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${ds[n.w]} ${cs[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${r.length>0&&t`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${r.map(([$,m])=>t`<div class="bar-row" key=${$}>
          <span class="bar-l">${$}</span>
          <span class="bar-t"><i style="width:${m/r[0][1]*100}%"></i></span>
          <b>${m}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${l&&t`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map($=>t`<div class="sl-row" key=${$.l} style=${`--c:${fa[$.i]}`}>
          <span class="sl-ic">${Ne({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${$.l} night</span><span class="sl-v"><b>${+$.perDay.toFixed(1)}</b> craving${$.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${p?Math.max(3,$.perDay/p*100):3}%`}></i></span>
            <small>${$.days} day${$.days===1?"":"s"} logged${$.score!=null?` · check-in craving ${+$.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${d}</p>
      </div>
    </section>`}`}var hs=()=>{let e=J()?.user?.id;return e?`novum.activity.${e}`:""};function Wn(){try{let e=JSON.parse(localStorage.getItem(hs())||"null");return e&&Array.isArray(e.items)?e:null}catch{return null}}function an(e){try{hs()&&localStorage.setItem(hs(),JSON.stringify({items:e.items,unread:e.unread,at:Date.now()}))}catch{}}var nn=()=>{let e=Wn();return e?{items:e.items,unread:e.unread,loaded:!0,cachedAt:e.at}:{items:[],unread:0,loaded:!1}},L=nn(),ze=new Set,Ue=0,Ke=null,wt=new Set,Re=()=>wt.forEach(e=>e(L));function ce(){return Ke||(L={...L,refreshing:!0},Re(),Ke=(async()=>{try{let e=await ra(),a=e.items.filter(o=>!ze.has(o.id));L={...e,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},Ue=Date.now(),an(L)}catch(e){L={...L,loaded:!0,error:e.offline?"You’re offline.":"Couldn’t load your activity right now."}}return L={...L,refreshing:!1},Ke=null,Re(),L})(),Ke)}function Ci(){L={items:[],unread:0,loaded:!1},Ue=0,Be=null,Re()}function Ai(){L=nn(),Ue=0,Be=null,Re()}var on=45e3,St=null,rn=()=>{document.visibilityState==="visible"&&Date.now()-Ue>5e3&&ce()};function Yn(){St||(St=setInterval(()=>{document.visibilityState==="visible"&&ce()},on),document.addEventListener("visibilitychange",rn))}function Gn(){clearInterval(St),St=null,document.removeEventListener("visibilitychange",rn)}function Ve(){let[e,a]=w(L);return j(()=>(wt.add(a),Yn(),Date.now()-Ue>on&&ce(),()=>{wt.delete(a),wt.size||Gn()}),[]),e}var Be=null,ms=!1;function Di(){let e=Ve(),[a,o]=w(null);if(j(()=>{if(!e.loaded||e.error)return;if(Be===null){Be=new Set(e.items.map(r=>r.id));return}let i=e.items.filter(r=>!Be.has(r.id)&&!r.read);e.items.forEach(r=>Be.add(r.id)),i.length&&!ms&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[e.items]),j(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return t`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),hn()}}>
    <${ke} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${$n(s)}${n>0&&t` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${f.plus()}</span>
  </button>`}function ln(){let e=Ve();return t`<button class="icon-btn bell" aria-label=${`Activity${e.unread?`, ${e.unread} new`:""}`} onClick=${hn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${e.unread>0&&t`<i class="bell-dot">${e.unread>9?"9+":e.unread}</i>`}
  </button>`}var us=(e,a)=>{let o=Math.floor((a-e)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},jn={kind:"water",e:"💧",l:"Watered your garden"},cn=e=>e.data?.kind==="water"?jn:Ft.find(a=>a.kind===e.data?.kind)||Ft[0],dn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},un=e=>e.kind==="milestone"&&e.data?.emoji==="💷";function pn(e){return e.kind==="cheer"&&e.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:un(e)?{ic:"pound",c:"#30D158"}:dn[e.kind]||{ic:"bell",c:"#3B9BFF"}}var _n=({x:e})=>{let a=pn(e);return t`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${f[a.ic]()}</i>`};function $n(e){let a=t`<b>${e.who.firstName}</b>`;switch(e.kind){case"cheer":{if(e.data?.kind==="water")return t`${a} watered your garden 💧`;let o=cn(e);return t`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return t`${a} wants to be buddies`;case"buddy_accepted":return t`You and ${a} are now buddies`;case"follow":return t`${a} started following you`;case"follow_request":return t`${a} wants to follow you`;case"follow_accepted":return t`${a} accepted your follow request`;case"sos":return t`${a} was having a craving and asked for support`;case"milestone":return t`${a} hit <b class="act-hl">${e.data.label}</b> ${e.data.quit}`;default:return t`${a}`}}function Hn(e){let a=[...new Map(e.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?t`<b>${a[0]}</b>`:a.length===2?t`<b>${a[0]}</b> and <b>${a[1]}</b>`:t`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Kn(e,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return e>=s?"Today":e>=s-864e5?"Yesterday":e>=s-6*864e5?"This week":"Earlier"}var zn={cheer:1,follow:1};function Qn(e,a){let o=[];for(let s of e){let n=Kn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let r of s.rows)zn[r.kind]&&s.rows.filter(u=>u.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${s.b}:${r.kind}`,items:[],at:r.at},n.push(i[r.kind])),i[r.kind].items.push(r)):n.push(r);s.rows=n}return o}var Un=e=>e.filter(a=>!a.read).length;function Qe(e){L={...L,items:e,unread:Un(e)},an(L),Re()}var Za=4500;function kt(e,a){let o=L.items.filter(r=>e.includes(r.id));if(!o.length)return;e.forEach(r=>ze.add(r)),Qe(L.items.filter(r=>!e.includes(r.id)));let s=!1,n=!L.items.length&&e.length>1,i=Math.max(...o.map(r=>r.at));F(a,{ms:Za,action:{label:"Undo",onClick:()=>{s=!0,e.forEach(r=>ze.delete(r)),Qe([...L.items,...o].sort((r,u)=>u.at-r.at))}}}),setTimeout(async()=>{if(!s){try{await(n?Gt(null,i):Promise.all(e.map(r=>Gt(r))))}catch(r){e.forEach(u=>ze.delete(u)),Qe([...L.items,...o].sort((u,h)=>h.at-u.at)),F(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}e.forEach(r=>ze.delete(r))}},Za+200)}function Vn(){se({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{D(15),kt(L.items.map(e=>e.id),"All cleared")}})}async function ps(e){let a=L.items.filter(s=>e.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),Qe(L.items.map(s=>e.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(e.map(s=>ca(s,o)))}catch(s){Qe(L.items.map(n=>e.includes(n.id)?{...n,read:o}:n)),F(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var en=88;function $s({onClear:e,onToggle:a,unread:o,children:s}){let[n,i]=w(0),[r,u]=w(!1),[h,l]=w(!1),p=De(null),g=De(0),d=b=>{g.current=b,i(b)},$=()=>{D(12),l(!0),setTimeout(e,260)},m=()=>{d(0),a()},v=b=>{let y=b.touches[0];p.current={x:y.clientX,y:y.clientY,base:g.current,dir:null}},k=b=>{let y=p.current;if(!y)return;let S=b.touches[0],A=S.clientX-y.x,N=S.clientY-y.y;y.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(N)?(y.dir="h",u(!0)):Math.abs(N)>8&&(y.dir="v")),y.dir==="h"&&d(Math.max(-220,Math.min(140,y.base+A)))},c=()=>{let b=p.current;p.current=null,u(!1),!(!b||b.dir!=="h")&&(g.current>70?m():g.current<-160?$():d(g.current<-en/2?-en:0))};return t`<div class="act-swipe ${h?"gone":""} ${n<0||r?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${$}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:n}px)`}
      onTouchStart=${v} onTouchMove=${k} onTouchEnd=${c} onTouchCancel=${c}
      onClickCapture=${b=>{g.current&&(b.stopPropagation(),b.preventDefault(),d(0))}}>
      ${s}
    </div>
  </div>`}var tn=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function hn(){x(e=>t`<${Jn} close=${e} />`,{tall:!0})}function Jn({close:e}){let a=Ve(),o=z(6e4),[s,n]=w({}),[i,r]=w("all"),[u,h]=w({});j(()=>(ms=!0,()=>{ms=!1}),[]),j(()=>{ce().then(c=>{c.unread&&la().then(()=>{L={...L,unread:0},Re()}).catch(()=>{})})},[]);let l=async(c,b,y)=>{D(10);try{await b(),n(S=>({...S,[c.id]:y})),F(y),Ie()}catch(S){F(S.message),S.queued&&n(A=>({...A,[c.id]:"Will send when you’re back online"}))}},p=a.items.filter(c=>i==="all"||dn[c.kind]?.f===i),g=Qn(p,o),d=c=>s[c.id]?t`<div class="act-done">✓ ${s[c.id]}</div>`:c.kind==="sos"&&c.who.buddy?t`<${Zt} who=${c.who} small class="act-cheers"
        onSent=${(b,y)=>n(S=>({...S,[c.id]:y?"Will send when you’re back online":`Sent ${b.e} ${b.l.toLowerCase()}`}))} />`:c.kind==="cheer"&&c.who.buddy?t`<button class="act-chip" onClick=${()=>l(c,()=>ia(c.who.username,"heart"),`Sent 💙 back to ${c.who.firstName}`)}>💙 Send one back</button>`:(c.kind==="buddy_request"||c.kind==="follow_request")&&c.state&&c.state!=="pending"?c.state==="accepted"?t`<div class="act-done">✓ Accepted</div>`:null:c.kind==="buddy_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>l(c,()=>Wt(c.who.username,!0),`You and ${c.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>l(c,()=>Wt(c.who.username,!1),"Declined")}>Decline</button></div>`:c.kind==="follow_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>l(c,()=>Yt(c.who.username,!0),`${c.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>l(c,()=>Yt(c.who.username,!1),"Declined")}>Decline</button></div>`:null,$=c=>t`<div class="act-item ${c.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${c.who.firstName}’s profile`} onClick=${()=>es(c.who.username)}>
      <${ke} a=${c.who.avatar} name=${c.who.firstName} size=${44} />
      <${_n} x=${c} />
    </button>
    <div class="act-main">
      <div class="act-t">${$n(c)}</div>
      ${d(c)}
    </div>
    <span class="act-side"><span class="act-when">${us(c.at,o)}</span>${!c.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,m=c=>{let b=un(c);return t`<div class="act-ms-card ${b?"money":""} ${c.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${c.who.firstName}’s profile`} onClick=${()=>es(c.who.username)}><${ke} a=${c.who.avatar} name=${c.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${c.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${us(c.at,o)}</span>${!c.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${pn(c).c}`} aria-hidden="true">${b?f.pound():f.medal()}</div>
      <div class="ms-big">${c.data.label}</div>
      <div class="ms-sub">${c.data.quit}</div>
      ${s[c.id]?t`<div class="act-done">✓ ${s[c.id]}</div>`:c.who.buddy&&t`<${Zt} who=${c.who} small class="ms-cheers"
          onSent=${(y,S)=>n(A=>({...A,[c.id]:S?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`}
    </div>`},v=c=>{let b=u[c.id],y=c.items.some(A=>!A.read),S=[...new Set(c.items.map(A=>c.kind==="cheer"?cn(A).e:"👤"))].slice(0,3).join("");return t`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${b?"open":""}" aria-expanded=${!!b} onClick=${()=>{D(),h(A=>({...A,[c.id]:!A[c.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(c.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,N)=>t`<span class="stack-av" key=${A.id} style=${`z-index:${3-N}`}><${ke} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Hn(c.items)} ${c.kind==="cheer"?t`sent you ${c.items.length} cheers ${S}`:t`started following you`}</span>
          <span class="act-more">${b?"Hide":`Show all ${c.items.length}`}${f.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${us(c.items[0].at,o)}</span>${y&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${b&&t`<div class="stack-list">${c.items.map(A=>t`<${$s} key=${A.id} unread=${!A.read} onClear=${()=>kt([A.id],"Cleared")} onToggle=${()=>ps([A.id])}>${$(A)}<//>`)}</div>`}
    </div>`},k=c=>c.rows.reduce((b,y)=>b+(y.group?y.items.filter(S=>!S.read).length:y.read?0:1),0);return t`
    <${T} title="Activity"
      left=${a.items.length>0?t`<button class="link act-clear-all" onClick=${Vn}>Clear all</button>`:null}
      right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&t`<div class="act-filter"><${H} small options=${tn} value=${i} onChange=${r} /></div>`}
      ${a.error&&a.items.length>0&&t`<div class="act-stale" role="status">
        <span class="act-stale-t">${f.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),ce()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${f.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),ce()}}>${a.refreshing?"Trying…":"Try Again"}</button></div>`:a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${f.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:p.length===0?t`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${tn.find(c=>c.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:g.map(c=>t`<section class="act-group" key=${c.b}>
          <h3 class="act-gh"><span>${c.b}</span>${k(c)>0&&t`<small>${k(c)} new</small>`}</h3>
          <div class="act-card">
            ${c.rows.map(b=>b.group?t`<${$s} key=${b.id} unread=${b.items.some(y=>!y.read)} onClear=${()=>kt(b.items.map(y=>y.id),`Cleared ${b.items.length}`)} onToggle=${()=>ps(b.items.map(y=>y.id))}>${v(b)}<//>`:t`<${$s} key=${b.id} unread=${!b.read} onClear=${()=>kt([b.id],"Cleared")} onToggle=${()=>ps([b.id])}>${b.kind==="milestone"?m(b):$(b)}<//>`)}
          </div>
        </section>`):t`<${it} rows=${5} avatar />`}
      ${a.items.length>0&&t`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Le=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],fs=new Set,gs=!1;function mn(){gs=!0,fs.forEach(e=>e(!0))}function Fi({s:e,go:a}){let[o,s]=w(!e.tourDone||gs),[n,i]=w(0),[r,u]=w(null);if(j(()=>{let d=$=>{i(0),s($)};return fs.add(d),()=>fs.delete(d)},[]),j(()=>{o&&a(Le[n].tab,{quiet:!0})},[o,n]),Cs(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let d=()=>{let $=document.querySelector(`.tabbar .tab[data-tab="${Le[n].tab}"]`);if($){let m=$.getBoundingClientRect();u(m.left+m.width/2)}};return d(),window.addEventListener("resize",d),()=>{window.removeEventListener("resize",d),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let h=Le[n],l=n===Le.length-1,p=()=>{D(15),gs=!1,s(!1),a("home",{quiet:!0}),B().tourDone||W(d=>{d.tourDone=!0})},g=()=>{D(),l?p():i(n+1)};return t`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${g}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${n+1} of ${Le.length}</span>
        ${!l&&t`<button class="link sm tour-skip" onClick=${p}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Le.map((d,$)=>t`<i class=${$===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&t`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${g}>${l?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&t`<i class="tour-arrow" key=${"a"+n} style=${`left:${r}px`}></i>`}
  </div>`}function Pi({s:e}){let[a,o]=w("active"),n=e.goals.map(i=>({g:i,p:ve(i,e)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return t`
    <button class="card ny-mini tap" onClick=${Ct}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>

    ${e.goals.length===0?t`<${pa} icon=${f.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${t`<div class="empty-actions"><button class="btn btn-primary" onClick=${Ct}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>vs()}>Create Your Own</button></div>`} />`:t`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&t`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Te.map(i=>{let r=n.filter(({g:u})=>u.category===i.id);return r.length?t`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:u,p:h})=>t`<${Xn} key=${u.id} g=${u} p=${h} />`)}
        <//>`:null})}`}`}function Xn({g:e,p:a}){let o=(e.ticks||[]).includes(G());return t`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>fn(e.id)}>
    <${ye} pct=${a.pct} size=${46} stroke=${5} color=${e.color}><span class="ring-emoji ring-gi" style=${`color:${e.color}`}><${he} g=${e} /></span><//>
    <span class="row-main">
      <span class="row-title">${e.name}</span>
      <span class="row-sub">${Rt(e)?`Counts from ${U(nt(e).start,{day:"numeric",month:"short"})}`:a.label} · ${zt(e)}</span>
    </span>
    ${e.type==="habit"?t`<button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),xe(e.id)}}>${f.check()}</button>`:t`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${f.chevron()}</span>`}
  </div>`}function fn(e){x(a=>t`<${Zn} id=${e} close=${a} />`,{tall:!0})}function Zn({id:e,close:a}){let o=B(),s=o.goals.find(d=>d.id===e),[n,i]=w("");if(!s)return t`<${T} title="Goal" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=ve(s,o),u=Es(s.category),h=G(),l=()=>se({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{a(),W(d=>{d.goals=d.goals.filter($=>$.id!==e)}),F("Goal deleted")}}),p=()=>{let d=parseFloat(n);Number.isNaN(d)||(D(12),W($=>{let m=$.goals.find(v=>v.id===e);m.entries=[...m.entries||[],{id:$e(),date:h,value:d}]}),i(""))},g=null;if(s.type==="habit"){let d=(s.ticks||[]).includes(h),$=qe(s),m=zs(s),v=m.filter(y=>y.done).length,k=Is(new Date),c=Array.from({length:12},(y,S)=>ie(k,-7*(11-S))),b=new Set(s.ticks||[]);g=t`
      <button class=${`btn block big dh-main ${d?"on":""}`} onClick=${()=>xe(e)}>
        ${d?t`${f.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${$.value}</b><span>${$.unit} streak</span></div>
        ${s.perWeek>=7?t`<div><b>${Ks(s)}</b><span>best streak</span></div>`:t`<div><b>${v}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${m.map((y,S)=>t`<button class="wd ${y.done?"on":""} ${y.key===h?"today":""}" style="--c:${s.color}"
          disabled=${y.key>h} onClick=${()=>xe(e,y.key)}><span>${"MTWTFSS"[S]}</span><i>${y.done?f.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${c.map(y=>t`<div class="heat-col">${Array.from({length:7},(S,A)=>{let N=G(ie(y,A));return t`<i class="${b.has(N)?"on":""} ${N>h?"future":""}" title=${U(N)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")g=t`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${U(nt(s).start)}.</p>`;else if(s.type==="numeric"&&s.auto==="weight")g=t`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${bs}>Log Weight</button>`;else if(s.type==="numeric"){let d=[...s.entries||[]].reverse();g=t`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${$=>i($.target.value)} onKeyDown=${$=>$.key==="Enter"&&p()} />
        <button class="btn sm dh-add" disabled=${n===""} onClick=${p}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${d.length>0&&t`<${E} header="History">
        ${d.slice(0,30).map($=>t`<div class="row" key=${$.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${$.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${U($.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>W(m=>{let v=m.goals.find(k=>k.id===e);v.entries=v.entries.filter(k=>k.id!==$.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let d=o.quits.find($=>$.id===s.quitId)||o.quits[0];g=t`<p class="dh-info">Linked to your ${d.label.toLowerCase()} counter. Every day you stay ${d.label} free ${s.period==="2027"?`from ${U(Qs(s,d))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</p>`}else g=t`<button class=${`btn block big dh-main ${s.done?"on":""}`}
      onClick=${()=>{D(15),W(d=>{let $=d.goals.find(m=>m.id===e);$.done=!$.done,$.doneDate=$.done?h:null}),s.done||F("Milestone complete")}}>
      ${s.done?t`${f.check()} Completed`:"Mark as Complete"}</button>`;return t`
    <${T} left=${t`<button class="link" onClick=${()=>vs(s)}>Edit</button>`}
      right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${ye} pct=${r.pct} size=${150} stroke=${8} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${he} g=${s} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Rt(s)&&t`<div class="dh-note">Counts from ${U(nt(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${u.label} · ${ct(s)} · ${zt(s)}</div>
      </div>
      ${g}
      <button class="fx-discard" onClick=${l}>Delete Goal</button>
    </div>`}function vs(e){x(a=>t`<${eo} goal=${e} close=${a} />`,{tall:!0})}function eo({goal:e={},close:a}){let o=!!e.id,[s,n]=w(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:B().quits[0]?.id||"",...e})),i=d=>n($=>({...$,...d})),r=B(),u=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",h=d=>i(d==="money"?{auto:"",unit:"£",mode:"sum"}:d==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(Fe(r.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:d,unit:s.auto||s.unit==="£"?"":s.unit}),l=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),p=s.name.trim()&&l&&(s.period==="2027"||s.end),g=()=>{if(!p)return;D(15);let d={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};W($=>{if(o){let m=$.goals.findIndex(v=>v.id===e.id);m>=0&&($.goals[m]={...$.goals[m],...d})}else $.goals.push({ticks:[],entries:[],...d,id:$e(),start:G(),createdAt:new Date().toISOString()})}),a(),F(o?"Goal updated":"Goal added")};return t`
    <${T} title=${o?"Edit goal":"New goal"}
      left=${t`<button class="link" onClick=${a}>Cancel</button>`}
      right=${t`<button class="link b" disabled=${!p} onClick=${g}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${he} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${d=>i({name:d.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${$a.map(d=>t`<button key=${d.k} class="gi-btn ${Ne(s)?.k===d.k?"on":""}" aria-label=${d.l} aria-pressed=${Ne(s)?.k===d.k} onClick=${()=>{D(),i({icon:d.k,emoji:d.e})}}>${d.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Ms.map(d=>t`<button class="sw ${s.color===d?"on":""}" style="--c:${d}" aria-label=${d} onClick=${()=>{D(),i({color:d})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${Te.map(d=>t`<button class="chip big ${s.category===d.id?"on":""}" style="--c:${d.color}" onClick=${()=>{D(),i({category:d.id})}}>${d.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...B().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${d=>i({type:d})} /></div>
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
          ${s.remindAt&&t`<input type="time" class="time-in" value=${s.remindAt} onChange=${d=>d.target.value&&i({remindAt:d.target.value})} />`}
          <${le} on=${!!s.remindAt} label="Reminder" onChange=${d=>i({remindAt:d?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&t`
          <div class="pad"><${H} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${u} onChange=${h} /></div>
          ${!s.auto&&u!=="money"&&t`<${Y} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${d=>i({unit:d.target.value})} /><//>`}
          ${(u==="level"||u==="weight")&&t`<${Y} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${d=>i({startValue:d.target.value})} /><//>`}
          <${Y} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${u==="money"?"1000":"100"} value=${s.target} onInput=${d=>i({target:d.target.value})} /><//>
`}
        ${s.type==="quit"&&t`<div class="pad"><${H} options=${r.quits.map(d=>({value:d.id,label:`${d.emoji} ${d.label}`}))} value=${s.quitId} onChange=${d=>i({quitId:d})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${d=>i({period:d})} /></div>
        ${s.period==="date"&&t`<${Y} label="Finish by"><input type="date" value=${s.end} min=${G()} onInput=${d=>i({end:d.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!p} onClick=${g}>${o?f.check():f.plus()} ${o?"Save Changes":"Add Goal"}</button>
    </div>`}function Ct(){x(e=>t`<${to} close=${e} />`,{tall:!0})}function to({close:e}){let a=B(),o=Math.ceil((Oe-Date.now())/_),s=new Set(a.goals.map(u=>u.preset).filter(Boolean)),n=u=>{D(15),W(h=>h.goals.push({ticks:[],entries:[],...u.make(h),preset:u.key,id:$e(),start:G(),createdAt:new Date().toISOString()})),F("Added to your goals")},i=u=>{let h=B().goals.find(p=>p.preset===u.key);if(!h)return;let l=()=>{D(10),W(p=>{p.goals=p.goals.filter(g=>g.preset!==u.key)}),F("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?se({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:l}):l()},r=u=>u.type==="habit"?`${u.perWeek>=7?"Daily":u.perWeek+"× a week"} habit`:u.type==="numeric"?u.unit==="£"?`Log what you save · target £${Number(u.target).toLocaleString("en-GB")}`:u.auto==="weight"?`Target ${u.target} kg · edit to suit you`:`Target · ${u.target} ${u.unit}`:u.type==="quit"?"Linked to your quit counter":"One-off milestone";return t`
    <${T} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Te.map(u=>{let h=[...Ts(a),...Fs].filter(l=>l.make(a).category===u.id);return h.length?t`<${E} key=${u.id} header=${u.label}>
          ${h.map(l=>{let p=l.make(a),g=s.has(l.key),d=a.goals.find($=>$.preset===l.key);return t`<div class="row tap" key=${l.key} role="button" onClick=${()=>d?fn(d.id):vs({...p,preset:l.key})}>
              <span class="row-ic tinted" style=${`--c:${p.color}`}><${he} g=${p} /></span>
              <span class="row-main"><span class="row-title">${p.name}</span><span class="row-sub">${r(p)}</span></span>
              <button class="add-pill ${g?"on":""}" aria-pressed=${g} aria-label=${g?`Remove ${p.name}`:`Add ${p.name}`}
                onClick=${$=>{$.stopPropagation(),g?i(l):n(l)}}>${g?f.check():f.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var At=e=>{let a=e.trim();return a&&a[0].toUpperCase()+a.slice(1)},ys=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],so=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function gn({emoji:e,color:a,onEmoji:o,onColor:s}){let n=ys.includes(e)?ys:[e,...ys];return t`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>t`<button key=${i} role="radio" aria-checked=${i===e} class="ql-e ${i===e?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${so.map(i=>t`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function Je(){x(e=>t`<${ao} close=${e} />`,{tall:!0})}function ao({close:e}){let a=B(),o=new Set(a.quits.map(A=>A.kind)),s=Me.filter(A=>A.custom||!o.has(A.kind)),[n,i]=w(null),[r,u]=w(""),[h,l]=w(Ye(new Date)),[p,g]=w(""),[d,$]=w("month"),[m,v]=w("✨"),[k,c]=w("#5AC8FA"),b=n?As(n):null,y=n&&h&&(n!=="other"||r.trim()),S=()=>{D(15),W(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${$e()}`:n,kind:n,label:n==="other"?At(r).slice(0,24):b.label,emoji:n==="other"?m:b.emoji,color:n==="other"?k:b.color,start:h,monthly:Ot(parseFloat(p)||0,d),costPer:d,best:0,resets:[]})),e(),F(`${n==="other"?At(r):b.label} added`)};return t`
    <${T} title="Add something to quit" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!y} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>t`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${f.check()}</span></button>`)}
      </div>
      ${n&&t`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${n==="other"&&t`<${Y} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>u(A.target.value)} /><//>`}
          <${Y} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>l(A.target.value)} /><//>
          <${Qt} value=${p} per=${d} onValue=${g} onPer=${$} />
        <//>
        ${n==="other"&&t`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${gn} emoji=${m} color=${k} onEmoji=${v} onColor=${c} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${S}>Add</button>`}
    </div>`}function Xe(e){x(a=>t`<${oo} id=${e} close=${a} />`,{tall:!0})}function no(e){x(a=>t`<${io} id=${e} close=${a} />`,{tall:!0})}function oo({id:e,close:a}){let[o,s]=w(B());j(()=>re(s),[]);let n=z(3e4),i=o.quits.find(m=>m.id===e);if(!i)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=O(i,n),u=r/_,h=V(i).getTime()>n,l=rt(u),p=Math.max(i.best||0,r),g=ee(i,r),d=Math.floor(r%_/36e5),$=(m,v,k)=>t`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${m}</span><small>${v}</small></button>`;return t`
    <${T} title=${`${i.emoji} ${i.label}`} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${ye} pct=${h?0:l.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?t`<b>${me(-u)}</b><span>until you start</span>`:t`<b>${Math.floor(u)}</b><span>${Math.floor(u)===1?"day":"days"} free</span><small>+ ${d} hr${d===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&l.next&&t`<p class="qv-next">${me(l.next.days-u)} to <b>${l.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(p/_)}</b><span>best run</span></div>
        <div><b>${P(g,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&t`<p class="muted center tiny">Saved overall, slips included: <b>${P(_s(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&$(f.share(),"Share",()=>pt(ut([i],u,g)))}
        ${oe(i)&&$(f.pulse(),"Timeline",()=>Ze(e))}
        ${!h&&$(f.undo(),"I slipped",()=>{a(),setTimeout(()=>ws(e),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>no(e)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${U(V(i),{day:"numeric",month:"short"})} · ${Ys(i)} · ${be(i)} min a day</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </div>`}function io({id:e,close:a}){let s=B().quits.find(K=>K.id===e),[n,i]=w(s?.start||""),[r,u]=w(Ws(s)),[h,l]=w(s?.costPer||"month"),[p,g]=w(String(s?be(s):20)),[d,$]=w(s?.emoji||"✨"),[m,v]=w(s?.color||"#5AC8FA"),[k,c]=w(s?.label||"");if(!s)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let b=Ye(ie(new Date,60)),y=s.kind==="other",S=n&&!Number.isNaN(We(n).getTime())&&n<=b&&!(parseFloat(r)<0)&&(!y||k.trim()),A=()=>{S&&(D(12),W(K=>{let X=K.quits.find(C=>C.id===e);X.start=n,X.emoji=d,X.color=m,y&&(X.label=At(k).slice(0,24)),X.monthly=Ot(parseFloat(r)||0,h),X.costPer=h;let I=parseFloat(p);Number.isFinite(I)&&I>=0&&(X.minutes=Math.min(1440,I))}),a())},N=()=>se({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{we(),W(K=>{K.quits=K.quits.filter(X=>X.id!==e)}),F(`${s.label} removed`)}});return t`
    <${T} title="Edit details" left=${t`<button class="link" onClick=${a}>Cancel</button>`} right=${t`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${m}">${d}</span><b>${y&&At(k)||s.label}</b></div>
      ${y&&t`<${E} header="Name"><${Y} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${K=>c(K.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${gn} emoji=${d} color=${m} onEmoji=${$} onColor=${v} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${Y} label="Quit at"><input type="datetime-local" value=${n} max=${b} onInput=${K=>i(K.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Qt} value=${r} per=${h} onValue=${u} onPer=${l} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${qt[s.kind]?` Usually ${qt[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${Y} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${p} onInput=${K=>g(K.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${N}>Remove ${s.label} from Renuvia</button>
    </div>`}function Ze(e){x(a=>t`<${ro} initial=${e} close=${a} />`,{tall:!0})}function ro({initial:e,close:a}){let s=B().quits.filter(p=>oe(p)),[n,i]=w(e),r=s.find(p=>p.id===n)||s[0];if(!r)return t`<${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let u=O(r)/36e5,h=oe(r)||[],l=p=>p===0?"Before you start":p<1?`${Math.round(p*60)} minutes`:p<48?`${p} hours`:p<336?`${Math.round(p/24)} days`:p<1440?`${Math.round(p/168)} weeks`:p<8760?`${Math.round(p/730)} months`:"1 year";return t`
    <${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&t`<div class="pad-b"><${H} small=${s.length>3} options=${s.map(p=>({value:p.id,label:`${p.emoji} ${p.label}`}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map(p=>{let g=u>=p.h;return t`<li class=${g?"done":""}>
            <span class="tl-dot">${g?f.check():""}</span>
            <div class="tl-when">${l(p.h)} · ${p.area}${g?"":t` <em>in ${me((p.h-u)/24)}</em>`}</div>
            <div class="tl-title">${p.title}</div>
            <div class="tl-text">${p.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ds}</p>
    </div>`}function ws(e){x(a=>t`<${lo} id=${e} close=${a} />`,{tall:!0})}function lo({id:e,close:a}){let o=B(),s=o.quits.filter(I=>V(I)<=new Date),[n,i]=w(e&&s.some(I=>I.id===e)?e:s[0]?.id),[r,u]=w("now"),[h,l]=w(Ye(new Date)),[p,g]=w([]),[d,$]=w(""),[m,v]=w(null),k=o.quits.find(I=>I.id===n);if(!k)return t`<${T} title="Slipped up" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(m)return t`
    <${T} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(m.best/_)}</b><span>best run (days)</span></div>
        <div><b>${P(m.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(ht,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m Okay</button>
    </div>`;let c=r==="now"?new Date:We(h),b=r==="now"||!Number.isNaN(c.getTime())&&c<=new Date&&c>=V(k),y=Math.max(0,(b?c:new Date)-V(k)),S=Math.max(k.best||0,y),A=js(k)-O(k),N=ee(k,A+y),K=I=>{D(6),g(p.includes(I)?p.filter(C=>C!==I):[...p,I])},X=()=>{b&&(Gs(k.id,{at:c,triggers:p,note:d.trim()}),D(15),v({best:S,life:N}))};return t`
    <${T} title="Slipped up" left=${t`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&t`<${E} header="Which one">
        <div class="pad"><${H} options=${s.map(I=>({value:I.id,label:`${I.emoji} ${I.label}`}))} value=${n} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${b?"":t`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${u} /></div>
        ${r==="earlier"&&t`<${Y} label="At"><input type="datetime-local" value=${h} max=${Ye(new Date)} onInput=${I=>l(I.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${qs.map(I=>t`<button class="chip big ${p.includes(I)?"on":""}" aria-pressed=${p.includes(I)} onClick=${()=>K(I)}>${I}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${d} onInput=${I=>$(I.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/_)} day${Math.floor(S/_)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&t`<div><span>💷</span><span>You’ve still saved <b>${P(N,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!b} onClick=${X}>Restart My Counter</button>
    </div>`}var Ae=864e5;function bn({s:e}){let[a,o]=w(0),s=Os(e.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/Ae),r=s[(i*7+a)%s.length];return t`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${f.sparkle()}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var co=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function uo(e,a,o=Date.now()){let s=o+a*Ae,n=e.quits.reduce((p,g)=>p+ee(g,O(g,o)),0),i=e.quits.reduce((p,g)=>p+ee(g,O(g,s)),0),r=[],u=[];for(let p of e.quits){let g=O(p,o),d=O(p,s);for(let m of oe(p)||[])m.h*36e5>g&&m.h*36e5<=d&&r.push({q:p,x:m});let $=Ee.filter(m=>m.days*Ae>g&&m.days*Ae<=d).pop();$&&u.push({q:p,m:$,days:Math.floor(d/Ae)})}let h=[...e.wishlist].sort((p,g)=>p.price-g.price).filter(p=>p.price>n&&p.price<=i),l=Math.max(0,...e.quits.map(p=>Math.floor(O(p,s)/Ae)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:r,milestones:u,wishes:h,days:l}}function vn({s:e}){let a=z(6e4),[o,s]=w(182);if(!e.quits.length)return null;let n=uo(e,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=n.unlocks.slice(-4);return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${co} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&t`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${f.pound()}</span>Saved</span><b>${P(n.savedThen,0)}</b><small>+${P(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${f.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&t`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:u,x:h})=>t`<div class="fy-row" key=${u.id+h.h}>
          <span class="fy-dot" style="--c:${u.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${n.unlocks.length>r.length&&t`<div class="fy-more">and ${n.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&t`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${f.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function yn(e,a=Date.now()){let o=e.quits.reduce((n,i)=>n+O(i,a)/Ae*be(i),0),s=e.quits.filter(n=>V(n).getTime()<=a).reduce((n,i)=>n+be(i),0);return{hours:o/60,perDay:s}}var wn=e=>e>=60?`${Math.floor(e/60)}h${e%60?` ${Math.round(e%60)}m`:""}`:`${Math.round(e)} min`;function kn(){D(),x(e=>t`<${po} close=${e} />`)}function po({close:e}){let a=B(),[o,s]=w(Object.fromEntries(a.quits.map(i=>[i.id,String(be(i))]))),n=()=>{D(12),W(i=>{i.quits.forEach(r=>{let u=parseFloat(o[r.id]);Number.isFinite(u)&&u>=0&&(r.minutes=Math.min(1440,u))})}),e()};return t`
    <${T} title="Time it took" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>t`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${r=>s({...o,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var $o=ue(()=>import("./c-DBV7Q6XL.js"),"startWorkout"),ho=ue(()=>import("./c-DBV7Q6XL.js"),"openLogger");function ks(e){let a=Date.now(),o=Math.min(...e.map(s=>O(s,a)/_));pt(ut(e,o,e.reduce((s,n)=>s+ee(n,O(n,a)),0)))}function mo(e){let a=Date.now(),o=n=>Math.floor(O(n,a)/_),s=Math.floor(Math.min(...e.map(n=>O(n,a)))/_);x(n=>t`<${T} title="Share a streak" right=${t`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${e.map(i=>t`<button class="row tap" key=${i.id} onClick=${()=>{n(),setTimeout(()=>ks([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}><${fe} q=${i} /></span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${o(i)} day${o(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${f.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>ks(e),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${f.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${f.chevron()}</span></button>
      </div>
    </div>`)}function Sn({s:e,go:a}){let o=e.fitness||{},s=o.active,n=g=>Math.max(0,...(o.workouts||[]).filter(d=>d.rid===g.id).map(d=>d.start)),i=[...o.routines||[]].sort((g,d)=>n(g)-n(d))[0],r=(o.workouts||[]).some(g=>G(new Date(g.start))===G()),[u,h,l,p]=s?[s.name,"Workout in progress","Resume",ho]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>$o(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return t`<button class="card fx-home tap ${s?"live":""}" onClick=${p}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!s?f.check():f.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${u}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${l}</span>
  </button>`}var Cn=new Set;function yr({s:e,go:a}){let o=z(6e4),s=G(),n=e.checkins[s],i=e.quits.reduce((S,A)=>S+(A.monthly||0),0),r=new Date(o).getHours(),u=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=e.goals.filter(S=>S.type==="habit"),l=e.quits.length>0,p=l&&e.quits.every(S=>S.start===e.quits[0].start),[g,d]=w(null),$=e.quits.find(S=>S.id===g)||e.quits[0],m=$?O($,o)/_:0,v=Math.ceil((Oe-o)/_),k=e.quits.filter(S=>oe(S)),c=e.quits.filter(S=>O(S,o)>0),b=()=>{D(),c.length===1?ks(c):mo(c)},y=()=>Promise.all([Promise.resolve(ae()).catch(()=>{}),Ie(),ce()]);return t`<${Ge} title=${t`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${tt} titleRight=${t`<${ln} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${ke} a=${e.social?.avatar} name=${lt()} size=${36} /></button><span>${u}${lt()?`, ${lt()}`:""}.</span></p>
    <${qa} />

    ${!l&&t`<section class="group first"><h2 class="group-h">Training</h2><${Sn} s=${e} go=${a} /></section>`}

    <section class="group ${l?"first":""}">
      ${c.length?t`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${b}>${f.share()} Share</button></div>`:t`<h2 class="group-h">${l?"Your streaks":"Get started"}</h2>`}
      ${l?t`<div class="stack">
        ${e.quits.map(S=>t`<${vo} key=${S.id} q=${S} />`)}
        ${e.quits.length<Me.length&&t`<${bo} />`}
      </div>`:t`<button class="card add-first tap" onClick=${Je}>
        <span class="row-ic" style="background:#3B9BFF">${f.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${n&&n.mood?t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${f.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${ge[n.mood-1].l}</b>
            <span>${e.quits.map(S=>`${S.label} craving ${n[S.id]??"–"}/10`).join(" · ")}</span></span>`:t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${f.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${f.chevron()}</span>
      </button>
      ${l&&t`<div class="mt8"><${Sn} s=${e} go=${a} /></div>`}
      ${h.map(S=>t`<div class="mt8" key=${S.id}><${yo} g=${S} /></div>`)}
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let A=O(S,o)/36e5,N=ha(S,A);return t`<button class="row tap body-row" onClick=${()=>Ze(S.id)}>
            <span class="row-ic tinted" style="--c:${S.color}" title=${N.current?N.current.area:"Getting started"}><${ga} area=${N.current?N.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${N.current?N.current.title:"Just getting started"}</span>
              <span class="row-sub">${N.current?N.current.text:"Your first changes start within hours."}</span>
              ${N.next&&t`<span class="row-next">Next: ${N.next.title.toLowerCase()} in ${me(N.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${f.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${l&&t`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ht}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${he} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>ws()}>
          <span class="row-ic tinted" style="--c:#30D158">${f.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${$t}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${f.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        ${e.reasons.length>0?t`<button class="sup-why" onClick=${_e}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${e.reasons[Math.floor(o/864e5)%e.reasons.length].text}”</span>
            </button>`:t`<button class="sup-why add" onClick=${_e}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${l&&t`<${Ga} s=${e} />`}

    <${ba} s=${e} />

    ${l&&t`<${bn} s=${e} />`}

    <${La} />

    ${l&&t`<${fo} s=${e} monthly=${i} now=${o} />`}

    ${l&&t`<${vn} s=${e} />`}

    ${l&&t`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!p&&t`<${H} small options=${e.quits.map(S=>({value:S.id,label:S.label}))} value=${$.id} onChange=${d} />`}
      </div>
      <div class="badges">
        ${Ee.map((S,A)=>{let N=m>=S.days,K=!N&&(A===0||m>=Ee[A-1].days);return t`<div class="badge ${N?"got":""} ${K?"next":""}">
            <div class="badge-medal">${N?f.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${N?"Earned":`in ${me(S.days-m)}`}</div>
          </div>`})}
      </div>
      ${p&&e.quits.length>1&&t`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${v>0?t`
      <button class="card ny-card tap" onClick=${Ct}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${v} day${v===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:t`<button class="card ny-card tap" onClick=${yt}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function fo({s:e,monthly:a,now:o}){let s=yn(e,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=e.quits.filter(u=>u.monthly>0),r=i.length>0&&i.every(u=>u.costPer==="week");return t`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&t`<button class="wb-col tap" onClick=${Dt}>
          <span class="kicker">${f.pound()} Money</span>
          <${go} quits=${e.quits} />
          <span class="mc-sub">${r?`${P(a/Ps,0)} a week`:`${P(a,0)} a month`} · ${P(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&t`<button class="wb-col tap" onClick=${kn}>
          <span class="kicker">${f.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${wn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&t`<button class="wb-wish tap" onClick=${Dt}><${So} s=${e} /></button>`}
    </div>
  </section>`}function go({quits:e}){let a=z(1e3);return t`<div class="mc-big">${P(e.reduce((o,s)=>o+ee(s,O(s,a)),0))}</div>`}function bo(){return t`<button class="card quit-card qc-add tap" onClick=${Je} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${f.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${f.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function vo({q:e}){let a=z(1e3),o=V(e).getTime();if(o>a){let{d:g,h:d,m:$}=xt(o-a);return t`<button class="card quit-card tap" onClick=${()=>Xe(e.id)} style="--qc:${e.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${fe} q=${e} /></span><span class="qc-label">${e.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${g}</b><small>${g===1?"day":"days"}</small></span><span><b>${ne(d)}</b><small>hrs</small></span><span><b>${ne($)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${V(e).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=O(e,a),{d:n,h:i,m:r,s:u}=xt(s),h=s/_,l=rt(h),p=!!l.prev&&h-l.prev.days<1&&!Cn.has(`${e.id}:${l.prev.days}`);return p&&Cn.add(`${e.id}:${l.prev.days}`),t`<button class="card quit-card tap" onClick=${()=>Xe(e.id)} style="--qc:${e.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${fe} q=${e} /></span><span class="qc-label">${e.label} free</span>
      ${e.monthly>0&&t`<span class="qc-saved">${P(ee(e,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ne(i)}</b><small>hrs</small></span>
        <span><b>${ne(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ne(u)}</b><small>sec</small></span>
      </div>
      <${ye} pct=${l.pct} size=${70} stroke=${8} color=${e.color} live className=${p?"ring-burst":""}>
        ${l.next?t`<span class="ring-txt" aria-label=${`Next milestone ${Ht[l.next.days]}, ${Kt(l.next.days-h)} to go`}><small>next</small><b>${Ht[l.next.days]}</b><small>in ${Kt(l.next.days-h)}</small></span>`:t`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${l.next?`Next milestone: ${l.next.label}, in ${me(l.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function yo({g:e}){let a=(e.ticks||[]).includes(G()),o=qe(e);return t`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${e.color}`}><${he} g=${e} /></span>
    <span class="cc-main"><b>${e.name}</b>
      <span>${o.value>0?`${o.value} ${o.unit} streak`:ct(e)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${e.color}" aria-pressed=${a} aria-label=${`Mark ${e.name} done today`}
      onClick=${s=>{s.stopPropagation(),xe(e.id)}}>${f.check()}</button>
  </div>`}var Et=(e,a=Date.now())=>e.quits.reduce((o,s)=>o+ee(s,O(s,a)),0),wo=(e,a=Date.now())=>e.quits.filter(o=>O(o,a)>0).reduce((o,s)=>o+(s.monthly||0),0)*12/52;function An(e=""){let a=e.toLowerCase();return/game|console|laptop|computer|pc\b/.test(a)?f.laptop():/phone/.test(a)?f.phone():/earbud|headphone|audio|speaker/.test(a)?f.headphones():/gym|weights|bike|fitness/.test(a)?f.dumbbell():/takeaway|meal|dinner|food|restaurant/.test(a)?f.heart():/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(a)?f.compass():/trainer|shoe|clothes|jacket|outfit/.test(a)?f.person():/gig|festival|ticket|concert|show/.test(a)?f.star():/camera/.test(a)?f.camera():f.gift()}var Dn=(e,a,o)=>a>0?new Date(o+e/a*7*_):null,En=e=>e.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function ko(e,a,o,s,n){let i=Math.max(0,...e.quits.map(h=>O(h,n)))/_,r=[...a].sort((h,l)=>h.price-l.price),u=[];for(let h of Ee.filter(l=>l.days>i&&l.days>=7).slice(0,5)){let l=o+s*(h.days-i)/7,p=r.findIndex(g=>g.price<=l);p>=0&&(u.push({m:h,w:r[p]}),r.splice(p,1))}return u}function So({s:e}){let a=z(6e4),o=Et(e,a),s=[...e.wishlist].sort((r,u)=>r.price-u.price);if(!s.length)return t`<div class="wish-line add"><span class="wish-ic">${f.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(r=>r.price<=o),i=s.find(r=>r.price>o);return t`<div class="wish-line">
    ${n.length>0&&t`<div class="wl-got">${f.check()} That’s ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&t`<div class="wl-next"><span>Next: ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function Dt(){x(e=>t`<${Co} close=${e} />`,{tall:!0})}function Co({close:e}){let[a,o]=w(B());j(()=>re(o),[]);let s=z(1e3),n=Et(a,s),i=wo(a,s),[r,u]=w(""),[h,l]=w(""),p=[...a.wishlist].sort((c,b)=>c.price-b.price),g=new Set(a.wishlist.map(c=>c.name.toLowerCase())),d=c=>{D(10),W(b=>{b.wishlist.push({id:$e(),emoji:"",name:c.name.trim().slice(0,40),price:+c.price})})},$=r.trim()&&parseFloat(h)>0,m=ko(a,p,n,i,s),v=p.find(c=>c.price>n),k=p.length?i?v?`At about ${P(i,0)} a week, you’ll have enough for ${v.name.charAt(0).toLowerCase()+v.name.slice(1)} by ${En(Dn(v.price-n,i,s))}.${m[0]?` At ${m[0].m.label}, treat yourself to ${m[0].w.name.charAt(0).toLowerCase()+m[0].w.name.slice(1)}?`:""}`:"You could buy everything on your list already. Time to add something bigger, or treat yourself.":"Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.":"Add something you’d love, and Renu works out when your savings get you there.";return t`
    <${T} title="What it could buy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${P(n)}</div>
        ${i>0&&t`<div class="wl-rate">About ${P(i,0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${f.sparkle()} Renu’s take</span><p>${k}</p></div>
      </div>

      ${p.length>0&&t`<${E} header="Saving for">
        ${p.map(c=>{let b=Math.min(1,n/c.price),y=b<1?Dn(c.price-n,i,s):null;return t`<div class="row wish-row" key=${c.id}>
            <span class="row-ic ai-ic">${An(c.name)}</span>
            <span class="row-main"><span class="row-title">${c.name}</span>
              <span class="row-sub">${b>=1?"You could buy this now":`${P(c.price-n,0)} to go${y?` · ready around ${En(y)}`:""}`}</span>
              <span class="wl-bar"><i style="width:${b*100}%"></i></span></span>
            <span class="row-detail">${P(c.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${c.name}`} onClick=${()=>W(S=>{S.wishlist=S.wishlist.filter(A=>A.id!==c.id)})}>${f.trash()}</button>
          </div>`})}
      <//>`}

      ${m.length>0&&t`<${E} header="Treat yourself at" footer="Renu matched your list to your next milestones, by what you’ll have saved by then.">
        ${m.map(({m:c,w:b})=>t`<div class="row wl-rw" key=${c.days}>
          <span class="row-ic ai-ic">${f.medal()}</span>
          <span class="row-main"><span class="row-title">${c.label}</span><span class="row-sub">${b.name}</span></span>
          <span class="row-detail">${P(b.price,0)}</span>
        </div>`)}
      <//>`}

      <${E} header="Add your own">
        <div class="wish-add">
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${r} onInput=${c=>u(c.target.value)} aria-label="What you’d like" />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${c=>l(c.target.value)} aria-label="Price" /></span>
          <button class="btn sm wl-add" disabled=${!$} onClick=${()=>{d({name:r,price:parseFloat(h)}),u(""),l("")}}>Add</button>
        </div>
      <//>
      ${Tt.some(c=>!g.has(c.name.toLowerCase()))&&t`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${Tt.filter(c=>!g.has(c.name.toLowerCase())).map(c=>t`<button key=${c.name} class="wl-idea" onClick=${()=>d(c)}>
          <span class="wl-idea-ic">${An(c.name)}</span><span>${c.name}</span><b>${P(c.price,0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`}var Ao="renuvia-dayone",Mn=()=>J()?.user?.id||"local";async function Ss(){if(!(typeof indexedDB>"u"))try{let e=await new Promise((o,s)=>{let n=indexedDB.open(Ao,1);n.onupgradeneeded=()=>{n.result.createObjectStore("full",{keyPath:"key"}),n.result.createObjectStore("thumbs",{keyPath:"key"})},n.onsuccess=()=>o(n.result),n.onerror=()=>s(n.error)}),a=IDBKeyRange.bound(`${Mn()}:`,`${Mn()}:￿`);await new Promise(o=>{let s=e.transaction(["full","thumbs"],"readwrite");s.objectStore("full").delete(a),s.objectStore("thumbs").delete(a),s.oncomplete=o,s.onerror=o,s.onabort=o}),e.close()}catch{}}var Do=ue(()=>import("./c-3TFSLSNL.js"),"openAdmin"),Eo=ue(()=>import("./c-OV7QZY3M.js"),"openPrivacy"),Mo=ue(()=>import("./c-RIPKWKXT.js"),"openCredits"),q={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function To(){let[e,a]=w(Ha());j(()=>Ka(a),[]),z(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],n={syncing:f.refresh,synced:f.cloud,offline:f.wifiOff,error:f.alert,idle:f.cloud}[e.state]();return t`<${R} icon=${n} tint=${e.state==="error"?q.danger:q.settings} title="Account sync" sub=${s} onClick=${()=>{D(),ae()}} />`}function Fn(){let[e,a]=w(B());return j(()=>re(o=>a(o)),[]),e}var Fo=(e,a)=>`${e} ${a}${e===1?"":"s"}`;function qo({s:e}){let a=z(6e4),o=e.quits.filter(r=>V(r).getTime()<=a),s=o.length?Math.max(...o.map(r=>Math.floor(O(r,a)/864e5))):0,n=Et(e,a),i=Hs(e);return t`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${P(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function No({s:e}){let a=Array.from({length:7},(u,h)=>{let l=ie(new Date,h-6);return{d:l,mood:e.checkins[G(l)]?.mood||0}}),o=a.map(u=>u.mood).filter(Boolean),s=o.length?ge[Math.round(o.reduce((u,h)=>u+h,0)/o.length)-1]:null,n=e.cravings.filter(u=>u.beaten&&u.t>Date.now()-7*864e5).length,i=[n&&`${n} ${n===1?"craving":"cravings"} beaten`,s&&`mood ${s.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind",r=i.charAt(0).toUpperCase()+i.slice(1);return t`<button class="card prog-card tap" onClick=${yt} aria-label="Progress">
    <div class="pc-top"><span class="row-ic pc-ic">${f.pulse()}</span><span class="pc-t"><b>Progress</b><small>Your last 7 days</small></span><span class="row-chev">${f.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${a.map(({d:u,mood:h},l)=>t`<div key=${l} class="pc-day ${l===6?"today":""}">
      <small>${u.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${h?"has":""} style=${h?`--c:${Ns[h-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function Kr({s:e}){let[a,o]=w(0),s=async()=>{await Promise.all([Promise.resolve(ae()).catch(()=>{}),Zs().catch(()=>{}),Ie(),ce()]),o(k=>k+1)},n=e.profile,i=J()?.user||{},r=Fe(n),u=at(r,n.heightCm),h=Bt(u),l=e.quits.filter(k=>oe(k)),p=Ra(),g=z(6e4),d=je(),$=Ve(),m=[...new Set($.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&g-k.at<7*864e5).map(k=>k.who.firstName))],v=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${jo}>${f.gear()}</button>`;return t`<${Ge} title="Profile" titleRight=${v} onRefresh=${s}>
    <${Ia} key=${a} s=${e} />
    ${e.quits.length>0&&t`<${qo} s=${e} />`}
    <section class="group"><${xa} s=${e} waterers=${m} /></section>
    ${rs()>.7&&t`<section class="group"><div class="card pad data-full"><b>Your saved data is ${Math.round(rs()*100)}% full</b>
      <p>Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History, or voice letters you don’t need. Nothing is lost until you choose.</p></div></section>`}
    <section class="group"><${No} s=${e} /></section>
    <section class="group">
      <button class="card ai-card find-card tap" onClick=${()=>Ba("discover")}>
        <span class="row-ic find-ic ai-ic">${f.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </section>
    <section class="group"><${Oa} earned=${Na(e,g)} mine s=${e} /></section>

    <${E} header="Your quits">
      ${e.quits.map(k=>{let c=V(k).getTime(),b=Math.floor((g-c)/864e5);return t`<${R} key=${k.id} icon=${t`<${fe} q=${k} />`} tint=${k.color} title=${k.label}
          detail=${c>g?"Quit day soon":Fo(b,"day")} chevron onClick=${()=>Xe(k.id)} />`})}
      ${e.quits.length<Me.length&&t`<${R} icon=${f.plus()} tint=${q.tools} title="Add something to quit" chevron onClick=${Je} />`}
    <//>

    <${E} header="Staying quit">
      <${R} icon=${f.heart()} tint=${q.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${_e} />
      <${R} icon=${f.mail()} tint=${q.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${va} />
      <${R} icon=${f.calendar()} tint=${q.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(k=>!k.outcome&&k.date>=G()).length||"Add"} chevron onClick=${$t} />
      ${e.quits.some(k=>k.monthly>0)&&t`<${R} icon=${f.gift()} tint=${q.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${Dt} />`}
    <//>

    <${E} header="Health">
      ${l.length>0&&t`<${R} icon=${f.pulse()} tint=${q.health} title="Recovery timeline" chevron onClick=${()=>Ze(l[0].id)} />`}
      <${R} icon=${f.person()} tint=${q.health} title="Body" chevron onClick=${xo}
        detail=${t`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${u&&t`<span class="pill sm ${h.tone}">BMI ${u.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${R} icon=${f.users()} tint=${q.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${Pa} />    <//>


    <${E} header="Settings">
      <${R} icon=${f.bell()} tint=${q.settings} title="Notifications" detail=${Ut()?d.enabled?"On":"Off":"Not set up"} chevron onClick=${Bo} />
      <${R} icon=${f.shield()} tint=${q.settings} title="Your data & privacy" chevron onClick=${Lo} />
      <${R} icon=${f.compass()} tint=${q.settings} title="Show the tour again" chevron onClick=${mn} />
      ${i.isAdmin&&t`<${R} icon=${f.sliders()} tint=${q.settings} title="Admin" chevron onClick=${Do} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${tt}</span>
      <${Oo} />
    </div>
  <//>`}var Tn=e=>/^\d+$/.test(e)?`v${Math.floor(e/100)}.${String(e%100).padStart(2,"0")}`:`Version ${e}`;function Oo(){let e=navigator.serviceWorker,[a,o]=w(!!e?.controller),[s,n]=w(""),[i,r]=w(!1);j(()=>{if(!e)return;let p=()=>{o(!!e.controller);try{e.controller?.postMessage("version")}catch{}},g=d=>{d.data?.swVersion&&n(String(d.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return e.addEventListener("message",g),e.addEventListener("controllerchange",p),p(),()=>{e.removeEventListener("message",g),e.removeEventListener("controllerchange",p)}},[]);let u="renuvia-v150".replace(/^(?:novum|renuvia)-v/,""),h=async()=>{if(!(i||!window.__novumCheckUpdate)){D(),r(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{r(!1)}}},l=a?s&&s!==u?`Offline copy ${Tn(s)}`:"Offline copy ready":"Offline copy not running";return t`<button class="tiny app-status" onClick=${h}>${Tn(u)} · ${l}<br />${i?"Checking…":"Tap to check for updates"}</button>`}function xo(){x(e=>t`<${Io} close=${e} />`,{tall:!0})}function Io({close:e}){let o=Fn().profile,s=Fe(o),n=at(s,o.heightCm),i=Bt(n),r=It(o),u=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return t`
    <${T} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${R} icon=${f.ruler()} tint=${q.health} title="Age and height" detail=${`${r??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${Yo} />
        <${R} icon=${f.scale()} tint=${q.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${bs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&t`<b style="left:${u}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Bo(){x(e=>t`<${Ro} close=${e} />`,{tall:!0})}function Ro({close:e}){let a=Fn();return t`
    <${T} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${si} s=${a} header=${null} /></div>`}function Lo(){x(e=>t`<${Po} close=${e} />`,{tall:!0})}function Po({close:e}){let a=De(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),r="";try{let u=JSON.parse(i);r=u.exportedAt?` from ${U(new Date(u.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}se({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{Ls(i),F("Backup restored")}catch(u){F(u.message)}}})};return t`
    <${T} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${To} />
        <${R} icon=${f.doc()} tint=${q.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Eo} />
        <${R} icon=${f.star()} tint=${q.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${Mo} />
      <//>
      <${E} header="Backups">
        <${R} icon=${f.share()} tint=${q.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${Wo} />
        <${R} icon=${f.download()} tint=${q.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${R} icon=${f.undo()} tint=${q.danger} title="Start over" danger onClick=${()=>se({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{we(),Ss(),st(Bs()),F("Fresh start")}})} />
      <//>
    </div>`}async function Wo(){let e=J()?.user||{},a=Rs({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""}),o=`renuvia-backup-${G()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Renuvia backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),F("Backup saved")}function Yo(){x(e=>t`<${Go} close=${e} />`)}function Go({close:e}){let a=B().profile,[o,s]=w(a.dob||""),[n,i]=w(a.heightCm?String(a.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(o)&&xs(o)<new Date,u=r&&+n>=100&&+n<=250,h=async()=>{if(o!==a.dob)try{await ot({dob:o})}catch(l){F(l.message);return}W(l=>{l.profile.dob=o,l.profile.heightCm=Math.round(+n)}),D(12),e()};return t`
    <${T} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!u} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${It({dob:o})} years old`:""}>
        <${Y} label="Date of birth"><input type="date" max=${G()} value=${o} onInput=${l=>s(l.target.value)} /><//>
        <${Y} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${l=>i(l.target.value)} /><//>
      <//>
    </div>`}function jo(){x(e=>t`<${_o} close=${e} />`,{tall:!0})}function _o({close:e}){let a=J()?.user||{},[o,s]=w({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=w(null),[r,u]=w(!1),h=Object.keys(o).some(d=>o[d].trim()!==(a[d]||"")),l=d=>$=>s({...o,[d]:$.target.value}),p=async()=>{u(!0),i(null);let d=Object.fromEntries(Object.keys(o).filter($=>o[$].trim()!==(a[$]||"")).map($=>[$,o[$].trim()]));try{await ot(d),D(15),F("Account updated"),i(null)}catch($){i({err:$.message})}u(!1)},g=()=>se({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Ho()}});return t`
    <${T} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!h||r} onClick=${p}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?t`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?U(new Date(a.createdAt)):"–"}`}>
        <${Y} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${d=>s({...o,firstName:jt(d.target.value)})} /><//>
        <${Y} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${d=>s({...o,lastName:jt(d.target.value)})} /><//>
        <${Y} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${l("username")} /><//>
        <${R} title="Email" detail=${a.email} chevron onClick=${Ko} />
      <//>
      <${E}>
        <${R} icon=${f.key()} tint=${q.settings} title="Change password" chevron onClick=${Qo} />
        <${R} icon=${f.phone()} tint=${q.settings} title="Logged-in devices" chevron onClick=${ei} />
        <${R} icon=${f.logout()} tint=${q.settings} title="Log out" chevron onClick=${g} />
      <//>
      <${E} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${R} icon=${f.trash()} tint=${q.danger} title="Delete account" danger onClick=${Vo} />
      <//>
    </div>`}async function Ho(){let e=J()?.user?.id;try{await Ua()}catch{}try{await dt()}catch{}Vt(),bt(),await Xs(),Nt({wipe:!0}),e&&ls(e)}function Ko(){x(e=>t`<${zo} close=${e} />`)}function zo({close:e}){let[a,o]=w(""),[s,n]=w("email"),[i,r]=w(""),[u,h]=w(0),[l,p]=w(""),[g,d]=w(!1),$=a.trim().toLowerCase(),m=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($)&&$!==(J()?.user?.email||"").toLowerCase(),v=async b=>{await ot({email:$,emailToken:b}),D(20),F("Email updated"),e()},k=async()=>{d(!0),p("");try{(await Vs($,J()?.user?.firstName)).skipped?await v():(h(Date.now()),n("code"))}catch(b){p(b.message)}d(!1)},c=async(b=i)=>{if(!(g||b.length!==6)){d(!0),p("");try{let y=await Js($,b);await v(y.emailToken)}catch(y){p(y.message),r(""),d(!1)}}};return t`
    <${T} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?t`
        <${E} footer=${l?t`<span class="err">${l}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${Y} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${b=>{p(""),o(b.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!m||g} onClick=${k}>${g?"Sending…":"Send Code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${$}</b>.</p>
        <${Jt} value=${i} onChange=${b=>{p(""),r(b)}} onComplete=${c} />
        ${l&&t`<p class="wiz-err">${l}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||g} onClick=${()=>c()}>${g?"Confirming…":"Confirm"}</button>
        <${Xt} sentAt=${u} onResend=${k} />`}
    </div>`}function Qo(){x(e=>t`<${Uo} close=${e} />`)}function Uo({close:e}){let[a,o]=w(""),[s,n]=w(""),[i,r]=w(""),[u,h]=w(!1),l=a&&s.length>=8,p=async()=>{h(!0),r("");try{await ea(a,s),D(15),F("Password changed"),e()}catch(g){r(g.message)}h(!1)};return t`
    <${T} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!l||u} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?t`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${Y} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${g=>o(g.target.value)} /><//>
        <${Y} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${g=>n(g.target.value)} /><//>
      <//>
    </div>`}function Vo(){x(e=>t`<${Jo} close=${e} />`)}function Jo({close:e}){let[a,o]=w(""),[s,n]=w(!1),[i,r]=w(""),[u,h]=w(!1),[l,p]=w(null),[g,d]=w(""),[$,m]=w(0),v=De();j(()=>{l&&setTimeout(()=>v.current?.focus({preventScroll:!0}),350)},[l]);let k=async()=>{let y=J()?.user?.id;Vt(),bt(),we(),Us(null),Nt({wipe:!0}),y&&(ls(y),sa(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},c=async(y=g)=>{if(!u){h(!0),r("");try{try{await dt()}catch{}await ta(a,y),await Ss(),D(20),await k()}catch(S){h(!1),d(""),r(S.message),S.data?.needsCode&&p(l||{emailHint:"your email"})}}},b=async()=>{if(!(u||!a)){h(!0),r("");try{let y=await Pt(a);if(y.skipped)return h(!1),c("");p({emailHint:y.emailHint}),m(Date.now()),d("")}catch(y){r(y.message)}h(!1)}};return t`
    <${T} title="Delete account" left=${t`<button class="link" onClick=${l?()=>{p(null),r(""),d("")}:e}>${l?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${l?t`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${l.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ea} email=${l.emailHint} />
          <${Jt} inputRef=${v} value=${g} onChange=${y=>{r(""),d(y)}} />
          <${Xt} sentAt=${$} onResend=${async()=>{try{await Pt(a),m(Date.now()),d(""),F("New code sent")}catch(y){r(y.message)}}} />
          ${i&&t`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${g.length!==6||u} onClick=${()=>c()}>${u?"Deleting…":"Delete My Account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?t`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${Y} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${y=>{r(""),o(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&b()} />
            <${Da} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||u} onClick=${b}>${u?"Checking…":"Continue"}</button>`}
    </div>`}function bs(){x(e=>t`<${Xo} close=${e} />`,{tall:!0})}function Xo({close:e}){let a=B(),[o,s]=w(""),[n,i]=w(G()),r=[...a.profile.weights].sort((h,l)=>l.date.localeCompare(h.date)),u=()=>{let h=parseFloat(o);h>20&&h<400&&(D(12),W(l=>{l.profile.weights=l.profile.weights.filter(p=>p.date!==n),l.profile.weights.push({date:n,kg:h})}),s(""),F("Weight logged"))};return t`
    <${T} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${Y} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${Fe(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${h=>s(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&u()} /><//>
        <${Y} label="Date"><input type="date" value=${n} max=${G()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${u}>Log Weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>t`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${U(h.date)}</span></span>
          <span class="row-detail">BMI ${at(h.kg,a.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>W(l=>{l.profile.weights=l.profile.weights.filter(p=>p.date!==h.date)})}>${f.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Zo=e=>{let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function ei(){x(e=>t`<${ti} close=${e} />`,{tall:!0})}function ti({close:e}){let[a,o]=w(null),[s,n]=w(""),i=async()=>{n("");try{o(await aa())}catch(l){n(l.message)}};j(()=>{i()},[]);let r=async l=>{D();try{await na(l.id),F(`Logged out of ${l.device}`),i()}catch(p){F(p.message)}},u=()=>se({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await oa(),F("Other devices logged out"),i()}catch(l){F(l.message)}}}),h=a?a.sessions.filter(l=>!l.current).length:0;return t`
    <${T} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&t`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&t`<${it} rows=${2} avatar />`}
      ${a&&t`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(l=>t`<div class="row" key=${l.id}>
          <span class="row-ic tinted" style="--c:${l.current?q.health:q.settings}">${/iPhone|Android|iPad/.test(l.device)?f.phone():f.laptop()}</span>
          <span class="row-main"><span class="row-title">${l.device}</span>
            <span class="row-sub">${l.current?"This device":`Last active ${Zo(l.lastSeen)}`} · since ${U(new Date(l.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!l.current&&t`<button class="link sm danger" onClick=${()=>r(l)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&t`<button class="btn btn-plain danger block" onClick=${u}>Log Out All Other Devices</button>`}`}
    </div>`}function si({s:e,header:a="Notifications"}){let o=e.notifyPrefs,[s,n]=w(je()),[i,r]=w(!1),[u,h]=w(""),l=m=>W(v=>{v.notifyPrefs={...v.notifyPrefs,...m}}),p=Ut(),[,g]=w(0);j(()=>{let m=()=>{document.visibilityState==="visible"&&(n(je()),g(v=>v+1))};return document.addEventListener("visibilitychange",m),()=>document.removeEventListener("visibilitychange",m)},[]);let d=async m=>{if(!i){h(""),r(!0);try{m?(await Aa(),F("Notifications on 🔔")):(await dt(),F("Notifications off"))}catch(v){h(v.message)}n(je()),r(!1)}},$;return p?ka()&&!wa()?$="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":ya()?Sa()==="denied"&&!s.enabled?$=Ca("denied"):$="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":$="This browser doesn’t support push notifications.":$="Notifications aren’t set up on the server yet.",t`<${E} header=${a} footer=${u?t`<span class="err">${u}</span>`:$}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&t`<span class="row-sub">Working…</span>`}</span>
      ${p?t`<${le} on=${s.enabled} label="Notifications" onChange=${d} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${Ta()&&t`<${R} icon=${f.phone()} tint=${q.tools} title=${Ma().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Fa} />`}
    ${s.enabled&&p&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${le} on=${o.milestones} label="Milestones" onChange=${m=>l({milestones:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&t`<input type="time" class="time-in" value=${o.checkinAt} onChange=${m=>m.target.value&&l({checkinAt:m.target.value})} />`}
        <${le} on=${o.checkin} label="Check-in reminder" onChange=${m=>l({checkin:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&t`<input type="time" class="time-in" value=${o.habitsAt} onChange=${m=>m.target.value&&l({habitsAt:m.target.value})} />`}
        <${le} on=${o.habits} label="Habit nudges" onChange=${m=>l({habits:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&t`<input type="time" class="time-in" value=${o.recapAt} onChange=${m=>m.target.value&&l({recapAt:m.target.value})} />`}
        <${le} on=${o.recap} label="Weekly recap" onChange=${m=>l({recap:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${le} on=${o.buddies} label="Buddy notifications" onChange=${m=>l({buddies:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${le} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${m=>l({nudges:m})} />
      </div>`}
  <//>`}export{ni as a,bt as b,yt as c,Ci as d,Ai as e,Ve as f,Di as g,hn as h,Fi as i,Kr as j,Pi as k,vs as l,yr as m};
