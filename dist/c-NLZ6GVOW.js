import{a as Vt,b as ba,c as ya,d as wa,e as ka,f as Sa,g as Ge,i as Ca,j as ut,l as Jt,m as Ea,n as Ma,r as Ta,t as Fa}from"./c-A7GANPRR.js";import{c as Aa,d as Xt,e as Zt,f as Da}from"./c-K6BSBLHB.js";import{f as Pa}from"./c-35JJZVJC.js";import{d as Wa}from"./c-MRD5VHNA.js";import{d as pt,i as $t}from"./c-2MHFWILA.js";import{b as va,c as ga,d as ht,e as Ya,f as mt,g as _e,j as ja}from"./c-Q2CLC7BZ.js";import{a as es,e as qa,g as Na,h as Oa,i as ke,m as Ia,n as xa,o as ts,p as Oe,q as Ba,u as La,v as Ra}from"./c-LZOD3Z7J.js";import{a as _,b as ne,c as qe,d as me,e as Kt,f as zt,g as lt,h as ct,i as $a,j as Qt,k as dt,l as Ne,m as se,n as Ut,p as ha,q as ma,t as fe,u as fa}from"./c-I7ULQJPK.js";import{A as aa,B as na,C as oa,F as Yt,H as ia,X as jt,aa as ra,ba as la,c as J,ca,d as Us,f as Pt,fa as Gt,j as Vs,k as Js,q as Xs,r as Zs,s as ot,t as ea,u as Wt,v as ta,z as sa}from"./c-HMICKZE2.js";import{a as pa,b as Fe,c as he}from"./c-NBXBRMUF.js";import{$ as Rs,A as Os,Aa as _t,Ba as D,Ca as z,Da as f,F as Nt,Fa as ye,G as ge,Ga as da,H as Y,Ha as I,I as Is,Ia as we,J as We,K as Ye,Ka as T,L as ie,La as je,Ma as H,N as xs,Na as re,O as U,Oa as E,P as j,Pa as L,Q as pe,Qa as W,R as Bs,Ra as Ht,S as B,Sa as ua,T as $e,Ta as it,Ua as F,V as Ot,Va as rt,W as P,X as st,Xa as de,_ as Ls,aa as V,b as y,ba as O,c as G,ca as Ps,d as Cs,da as It,e as Ae,ea as Ws,f as t,fa as Ys,ga as ee,h as tt,ha as xt,i as Pe,ia as js,j as De,ja as Gs,k as As,ka as _s,l as Ds,m as oe,ma as Hs,n as Ee,o as Es,oa as Me,p as Ms,pa as Bt,q as Ts,qa as at,r as Fs,ra as Lt,s as qs,sa as nt,ta as Te,ua as Ks,v as ve,va as zs,w as Ft,wa as be,x as Ns,xa as Qs,y as qt,za as Rt}from"./c-ZHCB3BZ3.js";var os=e=>`novum.sync:${e}`,ns=new Set,He={state:"idle",at:0,error:""},Ie=null,gt=null,ss=!1,ft=!1,vt=null,is=()=>{try{return JSON.parse(localStorage.getItem(os(Ie)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},rs=e=>{try{localStorage.setItem(os(Ie),JSON.stringify(e))}catch{}},as=e=>{He={...He,...e},ns.forEach(a=>a(He))},_a=()=>He,Ha=e=>(ns.add(e),()=>ns.delete(e));async function Ga(e){let a=await Pt("PUT","/data",{data:B(),baseVersion:e.version});rs({version:a.version,dirty:!1})}async function ae(){if(!(!Ie||!J())){if(ss){ft=!0;return}ss=!0,as({state:"syncing"});try{let e=is(),a=await Pt("GET","/data");if(a.version>e.version){let o=B();!e.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(st(a.data,{remote:!0}),e={version:a.version,dirty:!1},rs(e)):(e={version:a.version,dirty:!0},await Ga(e))}else(e.dirty||a.version===0)&&await Ga({...e,version:a.version});as({state:"synced",at:Date.now(),error:""})}catch(e){e.status===409?ft=!0:as({state:e.offline?"offline":"error",error:e.message})}finally{ss=!1,ft&&(ft=!1,setTimeout(ae,300))}}}var Ka=()=>{document.visibilityState==="visible"&&ae()};function Vo(e){return bt(),Ie=e,vt=$e((a,o)=>{if(o.remote)return;let s=is();s.dirty||rs({...s,dirty:!0}),clearTimeout(gt),gt=setTimeout(ae,2e3)}),window.addEventListener("online",ae),document.addEventListener("visibilitychange",Ka),ae()}function bt(){vt&&vt(),vt=null,clearTimeout(gt),window.removeEventListener("online",ae),document.removeEventListener("visibilitychange",Ka),Ie=null,He={state:"idle",at:0,error:""}}async function za(){clearTimeout(gt),Ie&&is().dirty&&await ae()}function ls(e){try{localStorage.removeItem(os(e)),localStorage.removeItem(`novum.activity.${e}`)}catch{}}var Dn=de(()=>import("./c-7MMYKPOM.js"),"openRecap"),yt=e=>e.length?e.reduce((a,o)=>a+o,0)/e.length:null;function En(e,a=Date.now()){let s=(g,k,m)=>g>=a-k*864e5&&g<a-m*864e5,n=[],i=(e.fitness?.workouts||[]).filter(g=>s(g.start,30,0)).length,r=(e.fitness?.workouts||[]).filter(g=>s(g.start,60,30)).length;(i||r)&&n.push({w:3,t:i>r?`${i} ${i===1?"workout":"workouts"} in the last 30 days, up from ${r}. That’s momentum.`:i===r?`${i} ${i===1?"workout":"workouts"} this month, steady with last month.`:`${i} ${i===1?"workout":"workouts"} this month, down from ${r}. One session this week gets you back on track.`});let d=(e.cravings||[]).filter(g=>g.beaten&&s(g.t,30,0)).length;d&&n.push({w:4,t:`You rode out ${d} ${d===1?"craving":"cravings"} this month. Each one makes the next a little weaker.`});let h=(g,k)=>Object.entries(e.checkins||{}).filter(([m])=>{let w=new Date(`${m}T12:00:00`).getTime();return s(w,g,k)}).map(([,m])=>m),l=yt(h(7,0).map(g=>g.mood).filter(Boolean)),$=yt(h(28,7).map(g=>g.mood).filter(Boolean));l!=null&&$!=null&&Math.abs(l-$)>=.4&&n.push({w:5,t:l>$?"Your mood’s been brighter this week than the weeks before.":"Your mood’s dipped this week. Go easy on yourself, and lean on SOS if cravings spike."});let v=yt(h(7,0).map(g=>g.sleep).filter(Boolean)),c=yt(h(28,7).map(g=>g.sleep).filter(Boolean));v!=null&&c!=null&&Math.abs(v-c)>=.5&&n.push({w:2,t:v>c?"You’re sleeping better than you were.":"Sleep’s been rougher lately. It tends to bring cravings with it."});let p=[...e.quits||[]].sort((g,k)=>O(k,a)-O(g,a))[0];if(p){let g=Math.floor(O(p,a)/864e5);g>=1&&n.push({w:1,t:`${g} ${g===1?"day":"days"} ${p.label.toLowerCase()} free and counting.`})}let u=h(30,0).length;return!n.length&&u&&n.push({w:0,t:`${u} check-in${u===1?"":"s"} this month. Keep going and I’ll start spotting patterns.`}),n.sort((g,k)=>k.w-g.w).slice(0,2).map(g=>g.t)}function Mn({s:e}){let a=En(e);return t`<div class="card ai-card rt">
    <div class="ai-k">${f.sparkle()} Renu’s take · last 30 days</div>
    ${a.length?a.map((o,s)=>t`<p class="rt-line" key=${s} style=${`--i:${s}`}>${o}</p>`):t`<p class="rt-line">Check in, log a workout or ride out a craving, and I’ll sum up how you’re doing here.</p>`}
    ${ja()&&e.bot?.agreedAt&&!e.bot?.blocked&&t`<button class="rt-go" onClick=${()=>{D(8),we(),location.hash="#bot"}}>Talk It Through with Renu ${f.chevron()}</button>`}
  </div>`}function wt(){I(e=>t`<${T} title="Progress" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${Tn} /></div>`,{tall:!0})}function Tn(){let[e,a]=y(B());return G(()=>$e(a),[]),t`<${Fn} s=${e} />`}function Fn({s:e}){let[a,o]=y(30),s=Date.now(),n=e.goals.filter(S=>S.period==="2027"),i=Ee.map(S=>{let M=n.filter(Z=>Z.category===S.id);return M.length?{...S,pct:M.reduce((Z,te)=>Z+be(te,e).pct,0)/M.length,n:M.length}:null}).filter(Boolean),r=n.length?n.reduce((S,M)=>S+be(M,e).pct,0)/n.length:0,d=qe.getTime(),h=s>=d?Math.min(365,Math.floor((s-d)/_)+1):0,l=Math.ceil((d-s)/_),v=e.goals.map(S=>be(S,e)).filter(S=>S.pct>=1).length,c=e.goals.filter(S=>S.type==="habit").reduce((S,M)=>Math.max(S,Te(M).value),0),p=e.quits.reduce((S,M)=>S+ee(M,O(M,s)),0),u=Array.from({length:a},(S,M)=>Y(ie(new Date,M-a+1))),g=u.map(S=>e.checkins[S]?.mood??null),k=e.quits.map(S=>({name:S.label,color:e.quits.length===1?"ai":S.color,values:u.map(M=>e.checkins[M]?.[S.id]??null)})),m=(()=>{let S=g.filter(Q=>Q!=null);if(S.length<3)return null;let M=S.reduce((Q,ce)=>Q+ce,0)/S.length,Z=Array.from({length:a},(Q,ce)=>e.checkins[Y(ie(new Date,ce-2*a+1))]?.mood).filter(Q=>Q!=null),te=Q=>(ve[Math.round(Q)-1]?.l||"").toLowerCase();if(Z.length<3)return`Your mood has averaged ${te(M)} over these ${a} days.`;let ue=Z.reduce((Q,ce)=>Q+ce,0)/Z.length;return Math.abs(M-ue)<.25?`Your mood has held steady around ${te(M)}.`:M>ue?`Your mood is up on the ${a} days before, averaging ${te(M)}.`:`Your mood is a little lower than the ${a} days before. Go gently.`})(),w=(()=>{let S=Object.keys(e.checkins).sort().filter(ce=>e.quits.some(et=>e.checkins[ce][et.id]!=null));if(S.length<6)return null;let M=ce=>{let et=ce.flatMap(Tt=>e.quits.map(Re=>e.checkins[Tt][Re.id]).filter(Re=>Re!=null));return et.reduce((Tt,Re)=>Tt+Re,0)/et.length},Z=Math.min(7,Math.floor(S.length/2)),te=M(S.slice(0,Z)),ue=M(S.slice(-Z));if(te===0)return null;let Q=Math.round((ue-te)/te*100);return Q<0?`Cravings are down ${-Q}% compared with your first check-ins.`:Q>0?`Cravings are up ${Q}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),b={};e.cravings.forEach(S=>(S.triggers||[]).forEach(M=>{b[M]=(b[M]||0)+1}));let C=Object.entries(b).sort((S,M)=>M[1]-S[1]).slice(0,6),A=Array(24).fill(0);e.cravings.forEach(S=>{A[new Date(S.t).getHours()]++});let N=A.indexOf(Math.max(...A)),K=`${ne(N)}:00–${ne((N+1)%24)}:00`,X=new Set([...Object.keys(e.checkins),...e.goals.flatMap(S=>S.ticks||[])]),x=Array.from({length:12},(S,M)=>{let Z=new Date(2027,M+1,0).getDate(),te=0;for(let ue=1;ue<=Z;ue++)X.has(`2027-${ne(M+1)}-${ne(ue)}`)&&te++;return{m:M,pct:te/Z,future:new Date(2027,M,1)>s}});return t`<div class="prog-sheet">
    <${Mn} s=${e} />
    <${Wa} s=${e} />
    ${e.quits.length>0&&t`<button class="card rc-card tap" onClick=${Dn}>
      <span class="row-ic tinted" style="--c:#AEB6C6">${f.calendar()}</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>`}
    ${n.length>0&&t`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${da} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(S=>({pct:S.pct,color:S.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(S=>t`<div class="gl-li"><i style="background:${S.color}"></i><span>${S.label}</span><b>${Math.round(S.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${l} day${l===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${x.map(S=>t`<div class="mo ${S.future?"future":""}" title=${`${Math.round(S.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(S.future?0:4,S.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[S.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Nn} items=${[...e.quits.map(S=>({k:S.id,q:S,c:S.color,l:`${S.label} free`,v:Math.floor(O(S,s)/_),u:"days"})),...e.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:j(p,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(e.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(e.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${v}/${e.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:c,u:c===1?"day":"days"},...e.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:e.cravings.filter(S=>S.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(e.cravings.reduce((S,M)=>S+(M.secs||0),0)/60),u:"min"}]:[]]} />

    <${Pa} s=${e} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Ht} keys=${u} series=${[{name:"Mood",color:"ai",values:g}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${S=>ve[Math.round(S)-1]?.l??S} height=${170} />
        ${m&&t`<p class="insight">${m}</p>`}
      </div>
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&t`<${ua} series=${k} />`}
        <${Ht} keys=${u} series=${k} ends=${k.length<2} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${w&&t`<p class="insight">${w}</p>`}
      </div>
    </section>`}

    <${On} s=${e} />
  </div>`}var Qa=!1,Ua=({x:e})=>t`<span class="row-ic tinted st-ic" style="--c:#AEB6C6">${e.q?t`<${fe} q=${e.q} />`:Fe({icon:e.i})?.s()}</span>`,Va=({x:e})=>t`<b>${e.v}${e.u&&t`<em>${e.u}</em>`}</b>`,qn=({x:e,i:a})=>t`<div class="st-item" style=${`--i:${a}`}><${Ua} x=${e} /><span class="st-t"><${Va} x=${e} /><small>${e.l}</small></span></div>`;function Nn({items:e}){let[a,o]=y(Qa),s=e.slice(0,3),n=e.slice(3);return t`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),Qa=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&t`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${f.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(r=>t`<span key=${r.k} class="st-big"><${Ua} x=${r} /><${Va} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&t`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((r,d)=>t`<${qn} key=${r.k} x=${r} i=${d} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var cs=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],ds=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function On({s:e}){let a=[...e.cravings.map(p=>new Date(p.t)),...e.quits.flatMap(p=>(p.resets||[]).map(u=>We(u.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach(p=>{o[(p.getDay()+6)%7][Math.floor(p.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach((p,u)=>p.forEach((g,k)=>{g&&(!n||g>n.n)&&(n={n:g,w:u,b:k})}));let i={};e.cravings.forEach(p=>(p.triggers||[]).forEach(u=>{i[u]=(i[u]||0)+1})),e.quits.forEach(p=>(p.resets||[]).forEach(u=>(u.triggers||[]).forEach(g=>{i[g]=(i[g]||0)+1})));let r=Object.entries(i).sort((p,u)=>u[1]-p[1]).slice(0,6),d={};a.forEach(p=>{let u=Y(p);d[u]=(d[u]||0)+1});let h=ha.map((p,u)=>{let g=Object.entries(e.checkins).filter(([,w])=>w.sleep===u+1),k=g.flatMap(([,w])=>e.quits.map(b=>w[b.id]).filter(b=>typeof b=="number")),m=g.reduce((w,[b])=>w+(d[b]||0),0);return{l:p,i:u,days:g.length,perDay:g.length?m/g.length:0,score:k.length?k.reduce((w,b)=>w+b,0)/k.length:null}}).filter(p=>p.days>0),l=h.length>=2,$=Math.max(0,...h.map(p=>p.perDay)),v=h.reduce((p,u)=>u.perDay>(p?.perDay??0)?u:p,null),c=l?$===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][v.i]} night. ${v.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!r.length&&!l?null:t`
    ${a.length>=3&&t`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${cs.map(p=>t`<span class="heat-h" key=${p}>${p}</span>`)}
          ${o.map((p,u)=>t`<span class="heat-w" key=${"w"+u}>${ds[u]}</span>${p.map((g,k)=>t`<i key=${u+"-"+k} title=${`${ds[u]} ${cs[k]}: ${g}`}
            style=${`--a:${g?.18+g/s*.82:0}`} class=${g?"on":""}>${g||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${ds[n.w]} ${cs[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${r.length>0&&t`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${r.map(([p,u])=>t`<div class="bar-row" key=${p}>
          <span class="bar-l">${p}</span>
          <span class="bar-t"><i style="width:${u/r[0][1]*100}%"></i></span>
          <b>${u}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${l&&t`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map(p=>t`<div class="sl-row" key=${p.l} style=${`--c:${ma[p.i]}`}>
          <span class="sl-ic">${Fe({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${p.l} night</span><span class="sl-v"><b>${+p.perDay.toFixed(1)}</b> craving${p.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${$?Math.max(3,p.perDay/$*100):3}%`}></i></span>
            <small>${p.days} day${p.days===1?"":"s"} logged${p.score!=null?` · check-in craving ${+p.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${c}</p>
      </div>
    </section>`}`}var hs=()=>{let e=J()?.user?.id;return e?`novum.activity.${e}`:""};function In(){try{let e=JSON.parse(localStorage.getItem(hs())||"null");return e&&Array.isArray(e.items)?e:null}catch{return null}}function tn(e){try{hs()&&localStorage.setItem(hs(),JSON.stringify({items:e.items,unread:e.unread,at:Date.now()}))}catch{}}var sn=()=>{let e=In();return e?{items:e.items,unread:e.unread,loaded:!0,cachedAt:e.at}:{items:[],unread:0,loaded:!1}},R=sn(),ze=new Set,Ue=0,Ke=null,kt=new Set,Be=()=>kt.forEach(e=>e(R));function le(){return Ke||(R={...R,refreshing:!0},Be(),Ke=(async()=>{try{let e=await ra(),a=e.items.filter(o=>!ze.has(o.id));R={...e,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},Ue=Date.now(),tn(R)}catch(e){R={...R,loaded:!0,error:e.offline?"You’re offline.":"Couldn’t load your activity right now."}}return R={...R,refreshing:!1},Ke=null,Be(),R})(),Ke)}function fi(){R={items:[],unread:0,loaded:!1},Ue=0,xe=null,Be()}function vi(){R=sn(),Ue=0,xe=null,Be()}var an=45e3,Ct=null,nn=()=>{document.visibilityState==="visible"&&Date.now()-Ue>5e3&&le()};function xn(){Ct||(Ct=setInterval(()=>{document.visibilityState==="visible"&&le()},an),document.addEventListener("visibilitychange",nn))}function Bn(){clearInterval(Ct),Ct=null,document.removeEventListener("visibilitychange",nn)}function Ve(){let[e,a]=y(R);return G(()=>(kt.add(a),xn(),Date.now()-Ue>an&&le(),()=>{kt.delete(a),kt.size||Bn()}),[]),e}var xe=null,ms=!1;function gi(){let e=Ve(),[a,o]=y(null);if(G(()=>{if(!e.loaded||e.error)return;if(xe===null){xe=new Set(e.items.map(r=>r.id));return}let i=e.items.filter(r=>!xe.has(r.id)&&!r.read);e.items.forEach(r=>xe.add(r.id)),i.length&&!ms&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[e.items]),G(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return t`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),pn()}}>
    <${ke} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${un(s)}${n>0&&t` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${f.plus()}</span>
  </button>`}function on(){let e=Ve();return t`<button class="icon-btn bell" aria-label=${`Activity${e.unread?`, ${e.unread} new`:""}`} onClick=${pn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${e.unread>0&&t`<i class="bell-dot">${e.unread>9?"9+":e.unread}</i>`}
  </button>`}var us=(e,a)=>{let o=Math.floor((a-e)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Ln={kind:"water",e:"💧",l:"Watered your garden"},rn=e=>e.data?.kind==="water"?Ln:qt.find(a=>a.kind===e.data?.kind)||qt[0],ln={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},cn=e=>e.kind==="milestone"&&e.data?.emoji==="💷";function dn(e){return e.kind==="cheer"&&e.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:cn(e)?{ic:"pound",c:"#30D158"}:ln[e.kind]||{ic:"bell",c:"#3B9BFF"}}var Rn=({x:e})=>{let a=dn(e);return t`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${f[a.ic]()}</i>`};function un(e){let a=t`<b>${e.who.firstName}</b>`;switch(e.kind){case"cheer":{if(e.data?.kind==="water")return t`${a} watered your garden 💧`;let o=rn(e);return t`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return t`${a} wants to be buddies`;case"buddy_accepted":return t`You and ${a} are now buddies`;case"follow":return t`${a} started following you`;case"follow_request":return t`${a} wants to follow you`;case"follow_accepted":return t`${a} accepted your follow request`;case"sos":return t`${a} was having a craving and asked for support`;case"milestone":return t`${a} hit <b class="act-hl">${e.data.label}</b> ${e.data.quit}`;default:return t`${a}`}}function Pn(e){let a=[...new Map(e.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?t`<b>${a[0]}</b>`:a.length===2?t`<b>${a[0]}</b> and <b>${a[1]}</b>`:t`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Wn(e,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return e>=s?"Today":e>=s-864e5?"Yesterday":e>=s-6*864e5?"This week":"Earlier"}var Yn={cheer:1,follow:1};function jn(e,a){let o=[];for(let s of e){let n=Wn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let r of s.rows)Yn[r.kind]&&s.rows.filter(d=>d.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${s.b}:${r.kind}`,items:[],at:r.at},n.push(i[r.kind])),i[r.kind].items.push(r)):n.push(r);s.rows=n}return o}var Gn=e=>e.filter(a=>!a.read).length;function Qe(e){R={...R,items:e,unread:Gn(e)},tn(R),Be()}var Ja=4500;function St(e,a){let o=R.items.filter(r=>e.includes(r.id));if(!o.length)return;e.forEach(r=>ze.add(r)),Qe(R.items.filter(r=>!e.includes(r.id)));let s=!1,n=!R.items.length&&e.length>1,i=Math.max(...o.map(r=>r.at));F(a,{ms:Ja,action:{label:"Undo",onClick:()=>{s=!0,e.forEach(r=>ze.delete(r)),Qe([...R.items,...o].sort((r,d)=>d.at-r.at))}}}),setTimeout(async()=>{if(!s){try{await(n?Gt(null,i):Promise.all(e.map(r=>Gt(r))))}catch(r){e.forEach(d=>ze.delete(d)),Qe([...R.items,...o].sort((d,h)=>h.at-d.at)),F(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}e.forEach(r=>ze.delete(r))}},Ja+200)}function _n(){se({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{D(15),St(R.items.map(e=>e.id),"All cleared")}})}async function ps(e){let a=R.items.filter(s=>e.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),Qe(R.items.map(s=>e.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(e.map(s=>ca(s,o)))}catch(s){Qe(R.items.map(n=>e.includes(n.id)?{...n,read:o}:n)),F(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Xa=88;function $s({onClear:e,onToggle:a,unread:o,children:s}){let[n,i]=y(0),[r,d]=y(!1),[h,l]=y(!1),$=Ae(null),v=Ae(0),c=w=>{v.current=w,i(w)},p=()=>{D(12),l(!0),setTimeout(e,260)},u=()=>{c(0),a()},g=w=>{let b=w.touches[0];$.current={x:b.clientX,y:b.clientY,base:v.current,dir:null}},k=w=>{let b=$.current;if(!b)return;let C=w.touches[0],A=C.clientX-b.x,N=C.clientY-b.y;b.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(N)?(b.dir="h",d(!0)):Math.abs(N)>8&&(b.dir="v")),b.dir==="h"&&c(Math.max(-220,Math.min(140,b.base+A)))},m=()=>{let w=$.current;$.current=null,d(!1),!(!w||w.dir!=="h")&&(v.current>70?u():v.current<-160?p():c(v.current<-Xa/2?-Xa:0))};return t`<div class="act-swipe ${h?"gone":""} ${n<0||r?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${p}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:n}px)`}
      onTouchStart=${g} onTouchMove=${k} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${w=>{v.current&&(w.stopPropagation(),w.preventDefault(),c(0))}}>
      ${s}
    </div>
  </div>`}var Za=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function pn(){I(e=>t`<${Hn} close=${e} />`,{tall:!0})}function Hn({close:e}){let a=Ve(),o=z(6e4),[s,n]=y({}),[i,r]=y("all"),[d,h]=y({});G(()=>(ms=!0,()=>{ms=!1}),[]),G(()=>{le().then(m=>{m.unread&&la().then(()=>{R={...R,unread:0},Be()}).catch(()=>{})})},[]);let l=async(m,w,b)=>{D(10);try{await w(),n(C=>({...C,[m.id]:b})),F(b),Oe()}catch(C){F(C.message),C.queued&&n(A=>({...A,[m.id]:"Will send when you’re back online"}))}},$=a.items.filter(m=>i==="all"||ln[m.kind]?.f===i),v=jn($,o),c=m=>s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?t`<${es} who=${m.who} small class="act-cheers"
        onSent=${(w,b)=>n(C=>({...C,[m.id]:b?"Will send when you’re back online":`Sent ${w.e} ${w.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?t`<button class="act-chip" onClick=${()=>l(m,()=>ia(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?t`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>l(m,()=>Yt(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>l(m,()=>Yt(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>l(m,()=>jt(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>l(m,()=>jt(m.who.username,!1),"Declined")}>Decline</button></div>`:null,p=m=>t`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>ts(m.who.username)}>
      <${ke} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Rn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${un(m)}</div>
      ${c(m)}
    </div>
    <span class="act-side"><span class="act-when">${us(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,u=m=>{let w=cn(m);return t`<div class="act-ms-card ${w?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>ts(m.who.username)}><${ke} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${us(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${dn(m).c}`} aria-hidden="true">${w?f.pound():f.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&t`<${es} who=${m.who} small class="ms-cheers"
          onSent=${(b,C)=>n(A=>({...A,[m.id]:C?"Will send when you’re back online":`Sent ${b.e} ${b.l.toLowerCase()}`}))} />`}
    </div>`},g=m=>{let w=d[m.id],b=m.items.some(A=>!A.read),C=[...new Set(m.items.map(A=>m.kind==="cheer"?rn(A).e:"👤"))].slice(0,3).join("");return t`<div class="act-group-row">
      <button class="act-item act-stack ${b?"new":""} ${w?"open":""}" aria-expanded=${!!w} onClick=${()=>{D(),h(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,N)=>t`<span class="stack-av" key=${A.id} style=${`z-index:${3-N}`}><${ke} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Pn(m.items)} ${m.kind==="cheer"?t`sent you ${m.items.length} cheers ${C}`:t`started following you`}</span>
          <span class="act-more">${w?"Hide":`Show all ${m.items.length}`}${f.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${us(m.items[0].at,o)}</span>${b&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${w&&t`<div class="stack-list">${m.items.map(A=>t`<${$s} key=${A.id} unread=${!A.read} onClear=${()=>St([A.id],"Cleared")} onToggle=${()=>ps([A.id])}>${p(A)}<//>`)}</div>`}
    </div>`},k=m=>m.rows.reduce((w,b)=>w+(b.group?b.items.filter(C=>!C.read).length:b.read?0:1),0);return t`
    <${T} title="Activity"
      left=${a.items.length>0?t`<button class="link act-clear-all" onClick=${_n}>Clear all</button>`:null}
      right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&t`<div class="act-filter"><${H} small options=${Za} value=${i} onChange=${r} /></div>`}
      ${a.error&&a.items.length>0&&t`<div class="act-stale" role="status">
        <span class="act-stale-t">${f.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),le()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${f.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),le()}}>${a.refreshing?"Trying…":"Try Again"}</button></div>`:a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${f.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:$.length===0?t`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${Za.find(m=>m.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:v.map(m=>t`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${k(m)>0&&t`<small>${k(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(w=>w.group?t`<${$s} key=${w.id} unread=${w.items.some(b=>!b.read)} onClear=${()=>St(w.items.map(b=>b.id),`Cleared ${w.items.length}`)} onToggle=${()=>ps(w.items.map(b=>b.id))}>${g(w)}<//>`:t`<${$s} key=${w.id} unread=${!w.read} onClear=${()=>St([w.id],"Cleared")} onToggle=${()=>ps([w.id])}>${w.kind==="milestone"?u(w):p(w)}<//>`)}
          </div>
        </section>`):t`<${rt} rows=${5} avatar />`}
      ${a.items.length>0&&t`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Le=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],fs=new Set,vs=!1;function $n(){vs=!0,fs.forEach(e=>e(!0))}function ki({s:e,go:a}){let[o,s]=y(!e.tourDone||vs),[n,i]=y(0),[r,d]=y(null);if(G(()=>{let c=p=>{i(0),s(p)};return fs.add(c),()=>fs.delete(c)},[]),G(()=>{o&&a(Le[n].tab,{quiet:!0})},[o,n]),Cs(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let c=()=>{let p=document.querySelector(`.tabbar .tab[data-tab="${Le[n].tab}"]`);if(p){let u=p.getBoundingClientRect();d(u.left+u.width/2)}};return c(),window.addEventListener("resize",c),()=>{window.removeEventListener("resize",c),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let h=Le[n],l=n===Le.length-1,$=()=>{D(15),vs=!1,s(!1),a("home",{quiet:!0}),B().tourDone||P(c=>{c.tourDone=!0})},v=()=>{D(),l?$():i(n+1)};return t`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${v}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${n+1} of ${Le.length}</span>
        ${!l&&t`<button class="link sm tour-skip" onClick=${$}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Le.map((c,p)=>t`<i class=${p===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&t`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${v}>${l?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&t`<i class="tour-arrow" key=${"a"+n} style=${`left:${r}px`}></i>`}
  </div>`}function qi({s:e}){let[a,o]=y("active"),n=e.goals.map(i=>({g:i,p:be(i,e)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return t`
    <button class="card ny-mini tap" onClick=${At}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>

    ${e.goals.length===0?t`<${it} icon=${f.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${t`<div class="empty-actions"><button class="btn btn-primary" onClick=${At}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>bs()}>Create Your Own</button></div>`} />`:t`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&t`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Ee.map(i=>{let r=n.filter(({g:d})=>d.category===i.id);return r.length?t`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:d,p:h})=>t`<${Kn} key=${d.id} g=${d} p=${h} />`)}
        <//>`:null})}`}`}function Kn({g:e,p:a}){let o=(e.ticks||[]).includes(Y());return t`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>hn(e.id)}>
    <${ye} pct=${a.pct} size=${46} stroke=${5} color=${e.color}><span class="ring-emoji ring-gi" style=${`color:${e.color}`}><${he} g=${e} /></span><//>
    <span class="row-main">
      <span class="row-title">${e.name}</span>
      <span class="row-sub">${Rt(e)?`Counts from ${U(nt(e).start,{day:"numeric",month:"short"})}`:a.label} · ${Qt(e)}</span>
    </span>
    ${e.type==="habit"?t`<button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Ne(e.id)}}>${f.check()}</button>`:t`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${f.chevron()}</span>`}
  </div>`}function hn(e){I(a=>t`<${zn} id=${e} close=${a} />`,{tall:!0})}function zn({id:e,close:a}){let o=B(),s=o.goals.find(c=>c.id===e),[n,i]=y("");if(!s)return t`<${T} title="Goal" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=be(s,o),d=Es(s.category),h=Y(),l=()=>se({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{a(),P(c=>{c.goals=c.goals.filter(p=>p.id!==e)}),F("Goal deleted")}}),$=()=>{let c=parseFloat(n);Number.isNaN(c)||(D(12),P(p=>{let u=p.goals.find(g=>g.id===e);u.entries=[...u.entries||[],{id:pe(),date:h,value:c}]}),i(""))},v=null;if(s.type==="habit"){let c=(s.ticks||[]).includes(h),p=Te(s),u=zs(s),g=u.filter(b=>b.done).length,k=xs(new Date),m=Array.from({length:12},(b,C)=>ie(k,-7*(11-C))),w=new Set(s.ticks||[]);v=t`
      <button class="btn block big ${c?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Ne(e)}>
        ${c?t`${f.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${p.value}</b><span>${p.unit} streak</span></div>
        ${s.perWeek>=7?t`<div><b>${Ks(s)}</b><span>best streak</span></div>`:t`<div><b>${g}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${u.map((b,C)=>t`<button class="wd ${b.done?"on":""} ${b.key===h?"today":""}" style="--c:${s.color}"
          disabled=${b.key>h} onClick=${()=>Ne(e,b.key)}><span>${"MTWTFSS"[C]}</span><i>${b.done?f.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(b=>t`<div class="heat-col">${Array.from({length:7},(C,A)=>{let N=Y(ie(b,A));return t`<i class="${w.has(N)?"on":""} ${N>h?"future":""}" title=${U(N)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")v=t`<div class="card pad info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${U(nt(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")v=t`<div class="card pad info">Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${gs}>Log Weight</button>`;else if(s.type==="numeric"){let c=[...s.entries||[]].reverse();v=t`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${p=>i(p.target.value)} onKeyDown=${p=>p.key==="Enter"&&$()} />
        <button class="btn btn-primary sm" disabled=${n===""} onClick=${$}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${c.length>0&&t`<${E} header="History">
        ${c.slice(0,30).map(p=>t`<div class="row" key=${p.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${p.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${U(p.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(u=>{let g=u.goals.find(k=>k.id===e);g.entries=g.entries.filter(k=>k.id!==p.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let c=o.quits.find(p=>p.id===s.quitId)||o.quits[0];v=t`<div class="card pad info">${c.emoji} Linked to your ${c.label.toLowerCase()} counter. Every day you stay ${c.label} free ${s.period==="2027"?`from ${U(Qs(s,c))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else v=t`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),P(c=>{let p=c.goals.find(u=>u.id===e);p.done=!p.done,p.doneDate=p.done?h:null}),s.done||F("Milestone complete")}}>
      ${s.done?t`${f.check()} Completed`:"Mark as Complete"}</button>`;return t`
    <${T} left=${t`<button class="link" onClick=${()=>bs(s)}>Edit</button>`}
      right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${ye} pct=${r.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${he} g=${s} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Rt(s)&&t`<div class="dh-note">Counts from ${U(nt(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${d.color}">${d.label}</span><span class="chip">${dt(s)}</span><span class="chip">${Qt(s)}</span></div>
      </div>
      ${v}
      <button class="btn btn-plain danger block mt16" onClick=${l}>Delete Goal</button>
    </div>`}function bs(e){I(a=>t`<${Qn} goal=${e} close=${a} />`,{tall:!0})}function Qn({goal:e={},close:a}){let o=!!e.id,[s,n]=y(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:B().quits[0]?.id||"",...e})),i=c=>n(p=>({...p,...c})),r=B(),d=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",h=c=>i(c==="money"?{auto:"",unit:"£",mode:"sum"}:c==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(Me(r.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:c,unit:s.auto||s.unit==="£"?"":s.unit}),l=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),$=s.name.trim()&&l&&(s.period==="2027"||s.end),v=()=>{if(!$)return;D(15);let c={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};P(p=>{if(o){let u=p.goals.findIndex(g=>g.id===e.id);u>=0&&(p.goals[u]={...p.goals[u],...c})}else p.goals.push({ticks:[],entries:[],...c,id:pe(),start:Y(),createdAt:new Date().toISOString()})}),a(),F(o?"Goal updated":"Goal added")};return t`
    <${T} title=${o?"Edit goal":"New goal"}
      left=${t`<button class="link" onClick=${a}>Cancel</button>`}
      right=${t`<button class="link b" disabled=${!$} onClick=${v}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${he} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${c=>i({name:c.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${pa.map(c=>t`<button key=${c.k} class="gi-btn ${Fe(s)?.k===c.k?"on":""}" aria-label=${c.l} aria-pressed=${Fe(s)?.k===c.k} onClick=${()=>{D(),i({icon:c.k,emoji:c.e})}}>${c.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Ms.map(c=>t`<button class="sw ${s.color===c?"on":""}" style="--c:${c}" aria-label=${c} onClick=${()=>{D(),i({color:c})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${Ee.map(c=>t`<button class="chip big ${s.category===c.id?"on":""}" style="--c:${c.color}" onClick=${()=>{D(),i({category:c.id})}}>${c.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...B().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${c=>i({type:c})} /></div>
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
          ${s.remindAt&&t`<input type="time" class="time-in" value=${s.remindAt} onChange=${c=>c.target.value&&i({remindAt:c.target.value})} />`}
          <${re} on=${!!s.remindAt} label="Reminder" onChange=${c=>i({remindAt:c?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&t`
          <div class="pad"><${H} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${d} onChange=${h} /></div>
          ${!s.auto&&d!=="money"&&t`<${W} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${c=>i({unit:c.target.value})} /><//>`}
          ${(d==="level"||d==="weight")&&t`<${W} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${c=>i({startValue:c.target.value})} /><//>`}
          <${W} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${d==="money"?"1000":"100"} value=${s.target} onInput=${c=>i({target:c.target.value})} /><//>
`}
        ${s.type==="quit"&&t`<div class="pad"><${H} options=${r.quits.map(c=>({value:c.id,label:`${c.emoji} ${c.label}`}))} value=${s.quitId} onChange=${c=>i({quitId:c})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${c=>i({period:c})} /></div>
        ${s.period==="date"&&t`<${W} label="Finish by"><input type="date" value=${s.end} min=${Y()} onInput=${c=>i({end:c.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!$} onClick=${v}>${o?f.check():f.plus()} ${o?"Save Changes":"Add Goal"}</button>
    </div>`}function At(){I(e=>t`<${Un} close=${e} />`,{tall:!0})}function Un({close:e}){let a=B(),o=Math.ceil((qe-Date.now())/_),s=new Set(a.goals.map(d=>d.preset).filter(Boolean)),n=d=>{D(15),P(h=>h.goals.push({ticks:[],entries:[],...d.make(h),preset:d.key,id:pe(),start:Y(),createdAt:new Date().toISOString()})),F("Added to your goals")},i=d=>{let h=B().goals.find($=>$.preset===d.key);if(!h)return;let l=()=>{D(10),P($=>{$.goals=$.goals.filter(v=>v.preset!==d.key)}),F("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?se({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:l}):l()},r=d=>d.type==="habit"?`${d.perWeek>=7?"Daily":d.perWeek+"× a week"} habit`:d.type==="numeric"?d.unit==="£"?`Log what you save · target £${Number(d.target).toLocaleString("en-GB")}`:d.auto==="weight"?`Target ${d.target} kg · edit to suit you`:`Target · ${d.target} ${d.unit}`:d.type==="quit"?"Linked to your quit counter":"One-off milestone";return t`
    <${T} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Ee.map(d=>{let h=[...Ts(a),...Fs].filter(l=>l.make(a).category===d.id);return h.length?t`<${E} key=${d.id} header=${d.label}>
          ${h.map(l=>{let $=l.make(a),v=s.has(l.key),c=a.goals.find(p=>p.preset===l.key);return t`<div class="row tap" key=${l.key} role="button" onClick=${()=>c?hn(c.id):bs({...$,preset:l.key})}>
              <span class="row-ic tinted" style=${`--c:${$.color}`}><${he} g=${$} /></span>
              <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${r($)}</span></span>
              <button class="add-pill ${v?"on":""}" aria-pressed=${v} aria-label=${v?`Remove ${$.name}`:`Add ${$.name}`}
                onClick=${p=>{p.stopPropagation(),v?i(l):n(l)}}>${v?f.check():f.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Dt=e=>{let a=e.trim();return a&&a[0].toUpperCase()+a.slice(1)},ys=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],Vn=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function mn({emoji:e,color:a,onEmoji:o,onColor:s}){let n=ys.includes(e)?ys:[e,...ys];return t`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>t`<button key=${i} role="radio" aria-checked=${i===e} class="ql-e ${i===e?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${Vn.map(i=>t`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function Je(){I(e=>t`<${Jn} close=${e} />`,{tall:!0})}function Jn({close:e}){let a=B(),o=new Set(a.quits.map(A=>A.kind)),s=De.filter(A=>A.custom||!o.has(A.kind)),[n,i]=y(null),[r,d]=y(""),[h,l]=y(Ye(new Date)),[$,v]=y(""),[c,p]=y("month"),[u,g]=y("✨"),[k,m]=y("#5AC8FA"),w=n?As(n):null,b=n&&h&&(n!=="other"||r.trim()),C=()=>{D(15),P(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${pe()}`:n,kind:n,label:n==="other"?Dt(r).slice(0,24):w.label,emoji:n==="other"?u:w.emoji,color:n==="other"?k:w.color,start:h,monthly:It(parseFloat($)||0,c),costPer:c,best:0,resets:[]})),e(),F(`${n==="other"?Dt(r):w.label} added`)};return t`
    <${T} title="Add something to quit" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!b} onClick=${C}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>t`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${f.check()}</span></button>`)}
      </div>
      ${n&&t`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${n==="other"&&t`<${W} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>d(A.target.value)} /><//>`}
          <${W} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>l(A.target.value)} /><//>
          <${Ut} value=${$} per=${c} onValue=${v} onPer=${p} />
        <//>
        ${n==="other"&&t`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${mn} emoji=${u} color=${k} onEmoji=${g} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!b} onClick=${C}>Add</button>`}
    </div>`}function Xe(e){I(a=>t`<${Zn} id=${e} close=${a} />`,{tall:!0})}function Xn(e){I(a=>t`<${eo} id=${e} close=${a} />`,{tall:!0})}function Zn({id:e,close:a}){let[o,s]=y(B());G(()=>$e(s),[]);let n=z(3e4),i=o.quits.find(u=>u.id===e);if(!i)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=O(i,n),d=r/_,h=V(i).getTime()>n,l=lt(d),$=Math.max(i.best||0,r),v=ee(i,r),c=Math.floor(r%_/36e5),p=(u,g,k)=>t`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${u}</span><small>${g}</small></button>`;return t`
    <${T} title=${`${i.emoji} ${i.label}`} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${ye} pct=${h?0:l.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?t`<b>${me(-d)}</b><span>until you start</span>`:t`<b>${Math.floor(d)}</b><span>${Math.floor(d)===1?"day":"days"} free</span><small>+ ${c} hr${c===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&l.next&&t`<p class="qv-next">${me(l.next.days-d)} to <b>${l.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor($/_)}</b><span>best run</span></div>
        <div><b>${j(v,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&t`<p class="muted center tiny">Saved overall, slips included: <b>${j(_s(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&p(f.share(),"Share",()=>$t(pt([i],d,v)))}
        ${oe(i)&&p(f.pulse(),"Timeline",()=>Ze(e))}
        ${!h&&p(f.undo(),"I slipped",()=>{a(),setTimeout(()=>ws(e),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>Xn(e)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${U(V(i),{day:"numeric",month:"short"})} · ${Ys(i)} · ${ge(i)} min a day</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </div>`}function eo({id:e,close:a}){let s=B().quits.find(K=>K.id===e),[n,i]=y(s?.start||""),[r,d]=y(Ws(s)),[h,l]=y(s?.costPer||"month"),[$,v]=y(String(s?ge(s):20)),[c,p]=y(s?.emoji||"✨"),[u,g]=y(s?.color||"#5AC8FA"),[k,m]=y(s?.label||"");if(!s)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let w=Ye(ie(new Date,60)),b=s.kind==="other",C=n&&!Number.isNaN(We(n).getTime())&&n<=w&&!(parseFloat(r)<0)&&(!b||k.trim()),A=()=>{C&&(D(12),P(K=>{let X=K.quits.find(S=>S.id===e);X.start=n,X.emoji=c,X.color=u,b&&(X.label=Dt(k).slice(0,24)),X.monthly=It(parseFloat(r)||0,h),X.costPer=h;let x=parseFloat($);Number.isFinite(x)&&x>=0&&(X.minutes=Math.min(1440,x))}),a())},N=()=>se({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{we(),P(K=>{K.quits=K.quits.filter(X=>X.id!==e)}),F(`${s.label} removed`)}});return t`
    <${T} title="Edit details" left=${t`<button class="link" onClick=${a}>Cancel</button>`} right=${t`<button class="link b" disabled=${!C} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${u}">${c}</span><b>${b&&Dt(k)||s.label}</b></div>
      ${b&&t`<${E} header="Name"><${W} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${K=>m(K.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${mn} emoji=${c} color=${u} onEmoji=${p} onColor=${g} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${W} label="Quit at"><input type="datetime-local" value=${n} max=${w} onInput=${K=>i(K.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Ut} value=${r} per=${h} onValue=${d} onPer=${l} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Nt[s.kind]?` Usually ${Nt[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${W} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${$} onInput=${K=>v(K.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${N}>Remove ${s.label} from Renuvia</button>
    </div>`}function Ze(e){I(a=>t`<${to} initial=${e} close=${a} />`,{tall:!0})}function to({initial:e,close:a}){let s=B().quits.filter($=>oe($)),[n,i]=y(e),r=s.find($=>$.id===n)||s[0];if(!r)return t`<${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let d=O(r)/36e5,h=oe(r)||[],l=$=>$===0?"Before you start":$<1?`${Math.round($*60)} minutes`:$<48?`${$} hours`:$<336?`${Math.round($/24)} days`:$<1440?`${Math.round($/168)} weeks`:$<8760?`${Math.round($/730)} months`:"1 year";return t`
    <${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&t`<div class="pad-b"><${H} small=${s.length>3} options=${s.map($=>({value:$.id,label:`${$.emoji} ${$.label}`}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map($=>{let v=d>=$.h;return t`<li class=${v?"done":""}>
            <span class="tl-dot">${v?f.check():""}</span>
            <div class="tl-when">${l($.h)} · ${$.area}${v?"":t` <em>in ${me(($.h-d)/24)}</em>`}</div>
            <div class="tl-title">${$.title}</div>
            <div class="tl-text">${$.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ds}</p>
    </div>`}function ws(e){I(a=>t`<${so} id=${e} close=${a} />`,{tall:!0})}function so({id:e,close:a}){let o=B(),s=o.quits.filter(x=>V(x)<=new Date),[n,i]=y(e&&s.some(x=>x.id===e)?e:s[0]?.id),[r,d]=y("now"),[h,l]=y(Ye(new Date)),[$,v]=y([]),[c,p]=y(""),[u,g]=y(null),k=o.quits.find(x=>x.id===n);if(!k)return t`<${T} title="Slipped up" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(u)return t`
    <${T} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(u.best/_)}</b><span>best run (days)</span></div>
        <div><b>${j(u.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(mt,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m Okay</button>
    </div>`;let m=r==="now"?new Date:We(h),w=r==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=V(k),b=Math.max(0,(w?m:new Date)-V(k)),C=Math.max(k.best||0,b),A=Gs(k)-O(k),N=ee(k,A+b),K=x=>{D(6),v($.includes(x)?$.filter(S=>S!==x):[...$,x])},X=()=>{w&&(js(k.id,{at:m,triggers:$,note:c.trim()}),D(15),g({best:C,life:N}))};return t`
    <${T} title="Slipped up" left=${t`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&t`<${E} header="Which one">
        <div class="pad"><${H} options=${s.map(x=>({value:x.id,label:`${x.emoji} ${x.label}`}))} value=${n} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${w?"":t`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${d} /></div>
        ${r==="earlier"&&t`<${W} label="At"><input type="datetime-local" value=${h} max=${Ye(new Date)} onInput=${x=>l(x.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${qs.map(x=>t`<button class="chip big ${$.includes(x)?"on":""}" aria-pressed=${$.includes(x)} onClick=${()=>K(x)}>${x}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${c} onInput=${x=>p(x.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(C/_)} day${Math.floor(C/_)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&t`<div><span>💷</span><span>You’ve still saved <b>${j(N,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!w} onClick=${X}>Restart My Counter</button>
    </div>`}var Ce=864e5;function fn({s:e}){let[a,o]=y(0),s=Os(e.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/Ce),r=s[(i*7+a)%s.length];return t`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${f.sparkle()}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var ao=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function no(e,a,o=Date.now()){let s=o+a*Ce,n=e.quits.reduce(($,v)=>$+ee(v,O(v,o)),0),i=e.quits.reduce(($,v)=>$+ee(v,O(v,s)),0),r=[],d=[];for(let $ of e.quits){let v=O($,o),c=O($,s);for(let u of oe($)||[])u.h*36e5>v&&u.h*36e5<=c&&r.push({q:$,x:u});let p=Pe.filter(u=>u.days*Ce>v&&u.days*Ce<=c).pop();p&&d.push({q:$,m:p,days:Math.floor(c/Ce)})}let h=[...e.wishlist].sort(($,v)=>$.price-v.price).filter($=>$.price>n&&$.price<=i),l=Math.max(0,...e.quits.map($=>Math.floor(O($,s)/Ce)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:r,milestones:d,wishes:h,days:l}}function vn({s:e}){let a=z(6e4),[o,s]=y(182);if(!e.quits.length)return null;let n=no(e,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=n.unlocks.slice(-4);return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${ao} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&t`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${f.pound()}</span>Saved</span><b>${j(n.savedThen,0)}</b><small>+${j(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${f.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&t`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:d,x:h})=>t`<div class="fy-row" key=${d.id+h.h}>
          <span class="fy-dot" style="--c:${d.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${n.unlocks.length>r.length&&t`<div class="fy-more">and ${n.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&t`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${f.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function gn(e,a=Date.now()){let o=e.quits.reduce((n,i)=>n+O(i,a)/Ce*ge(i),0),s=e.quits.filter(n=>V(n).getTime()<=a).reduce((n,i)=>n+ge(i),0);return{hours:o/60,perDay:s}}var bn=e=>e>=60?`${Math.floor(e/60)}h${e%60?` ${Math.round(e%60)}m`:""}`:`${Math.round(e)} min`;function yn(){D(),I(e=>t`<${oo} close=${e} />`)}function oo({close:e}){let a=B(),[o,s]=y(Object.fromEntries(a.quits.map(i=>[i.id,String(ge(i))]))),n=()=>{D(12),P(i=>{i.quits.forEach(r=>{let d=parseFloat(o[r.id]);Number.isFinite(d)&&d>=0&&(r.minutes=Math.min(1440,d))})}),e()};return t`
    <${T} title="Time it took" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>t`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${r=>s({...o,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var io=de(()=>import("./c-QXZUJ7MZ.js"),"startWorkout"),ro=de(()=>import("./c-QXZUJ7MZ.js"),"openLogger");function ks(e){let a=Date.now(),o=Math.min(...e.map(s=>O(s,a)/_));$t(pt(e,o,e.reduce((s,n)=>s+ee(n,O(n,a)),0)))}function lo(e){let a=Date.now(),o=n=>Math.floor(O(n,a)/_),s=Math.floor(Math.min(...e.map(n=>O(n,a)))/_);I(n=>t`<${T} title="Share a streak" right=${t`<button class="link b" onClick=${n}>Cancel</button>`} />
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
    </div>`)}function wn({s:e,go:a}){let o=e.fitness||{},s=o.active,n=v=>Math.max(0,...(o.workouts||[]).filter(c=>c.rid===v.id).map(c=>c.start)),i=[...o.routines||[]].sort((v,c)=>n(v)-n(c))[0],r=(o.workouts||[]).some(v=>Y(new Date(v.start))===Y()),[d,h,l,$]=s?[s.name,"Workout in progress","Resume",ro]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>io(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return t`<button class="card fx-home tap ${s?"live":""}" onClick=${$}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!s?f.check():f.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${d}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${l}</span>
  </button>`}var kn=new Set;function ur({s:e,go:a}){let o=z(6e4),s=Y(),n=e.checkins[s],i=e.quits.reduce((C,A)=>C+(A.monthly||0),0),r=new Date(o).getHours(),d=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=e.goals.filter(C=>C.type==="habit"),l=e.quits.length>0,$=l&&e.quits.every(C=>C.start===e.quits[0].start),[v,c]=y(null),p=e.quits.find(C=>C.id===v)||e.quits[0],u=p?O(p,o)/_:0,g=Math.ceil((qe-o)/_),k=e.quits.filter(C=>oe(C)),m=e.quits.filter(C=>O(C,o)>0),w=()=>{D(),m.length===1?ks(m):lo(m)},b=()=>Promise.all([Promise.resolve(ae()).catch(()=>{}),Oe(),le()]);return t`<${je} title=${t`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${tt} titleRight=${t`<${on} />`} onRefresh=${b}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${ke} a=${e.social?.avatar} name=${ct()} size=${36} /></button><span>${d}${ct()?`, ${ct()}`:""}.</span></p>
    <${Fa} />

    ${!l&&t`<section class="group first"><h2 class="group-h">Training</h2><${wn} s=${e} go=${a} /></section>`}

    <section class="group ${l?"first":""}">
      ${m.length?t`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${w}>${f.share()} Share</button></div>`:t`<h2 class="group-h">${l?"Your streaks":"Get started"}</h2>`}
      ${l?t`<div class="stack">
        ${e.quits.map(C=>t`<${$o} key=${C.id} q=${C} />`)}
        ${e.quits.length<De.length&&t`<${po} />`}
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
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${f.check()}</span>
          <span class="cc-main"><b>Checked in · feeling ${ve[n.mood-1].l.toLowerCase()}</b>
            <span>${e.quits.map(C=>`${C.label} craving ${n[C.id]??"–"}/10`).join(" · ")}</span></span>`:t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${f.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${f.chevron()}</span>
      </button>
      ${l&&t`<div class="mt8"><${wn} s=${e} go=${a} /></div>`}
      ${h.map(C=>t`<div class="mt8" key=${C.id}><${ho} g=${C} /></div>`)}
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(C=>{let A=O(C,o)/36e5,N=$a(C,A);return t`<button class="row tap body-row" onClick=${()=>Ze(C.id)}>
            <span class="row-ic tinted" style="--c:${C.color}" title=${N.current?N.current.area:"Getting started"}><${fa} area=${N.current?N.current.area:"Long term"} /></span>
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
        <button class="sup-sos" onClick=${mt}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${he} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>ws()}>
          <span class="row-ic tinted" style="--c:#30D158">${f.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ht}>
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

    ${l&&t`<${Ya} s=${e} />`}

    <${va} s=${e} />

    ${l&&t`<${fn} s=${e} />`}

    <${La} />

    ${l&&t`<${co} s=${e} monthly=${i} now=${o} />`}

    ${l&&t`<${vn} s=${e} />`}

    ${l&&t`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!$&&t`<${H} small options=${e.quits.map(C=>({value:C.id,label:C.label}))} value=${p.id} onChange=${c} />`}
      </div>
      <div class="badges">
        ${Pe.map((C,A)=>{let N=u>=C.days,K=!N&&(A===0||u>=Pe[A-1].days);return t`<div class="badge ${N?"got":""} ${K?"next":""}">
            <div class="badge-medal">${N?f.check():C.short}</div>
            <div class="badge-l">${C.label}</div>
            <div class="badge-s">${N?"Earned":`in ${me(C.days-u)}`}</div>
          </div>`})}
      </div>
      ${$&&e.quits.length>1&&t`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${g>0?t`
      <button class="card ny-card tap" onClick=${At}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${g} day${g===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:t`<button class="card ny-card tap" onClick=${wt}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function co({s:e,monthly:a,now:o}){let s=gn(e,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=e.quits.filter(d=>d.monthly>0),r=i.length>0&&i.every(d=>d.costPer==="week");return t`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&t`<button class="wb-col tap" onClick=${Et}>
          <span class="kicker">${f.pound()} Money</span>
          <${uo} quits=${e.quits} />
          <span class="mc-sub">${r?`${j(a/Ps,0)} a week`:`${j(a,0)} a month`} · ${j(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&t`<button class="wb-col tap" onClick=${yn}>
          <span class="kicker">${f.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${bn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&t`<button class="wb-wish tap" onClick=${Et}><${mo} s=${e} /></button>`}
    </div>
  </section>`}function uo({quits:e}){let a=z(1e3);return t`<div class="mc-big">${j(e.reduce((o,s)=>o+ee(s,O(s,a)),0))}</div>`}function po(){return t`<button class="card quit-card qc-add tap" onClick=${Je} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${f.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${f.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function $o({q:e}){let a=z(1e3),o=V(e).getTime();if(o>a){let{d:v,h:c,m:p}=xt(o-a);return t`<button class="card quit-card tap" onClick=${()=>Xe(e.id)} style="--qc:${e.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${fe} q=${e} /></span><span class="qc-label">${e.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${v}</b><small>${v===1?"day":"days"}</small></span><span><b>${ne(c)}</b><small>hrs</small></span><span><b>${ne(p)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${V(e).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=O(e,a),{d:n,h:i,m:r,s:d}=xt(s),h=s/_,l=lt(h),$=!!l.prev&&h-l.prev.days<1&&!kn.has(`${e.id}:${l.prev.days}`);return $&&kn.add(`${e.id}:${l.prev.days}`),t`<button class="card quit-card tap" onClick=${()=>Xe(e.id)} style="--qc:${e.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${fe} q=${e} /></span><span class="qc-label">${e.label} free</span>
      ${e.monthly>0&&t`<span class="qc-saved">${j(ee(e,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ne(i)}</b><small>hrs</small></span>
        <span><b>${ne(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ne(d)}</b><small>sec</small></span>
      </div>
      <${ye} pct=${l.pct} size=${70} stroke=${8} color=${e.color} live className=${$?"ring-burst":""}>
        ${l.next?t`<span class="ring-txt" aria-label=${`Next milestone ${Kt[l.next.days]}, ${zt(l.next.days-h)} to go`}><small>next</small><b>${Kt[l.next.days]}</b><small>in ${zt(l.next.days-h)}</small></span>`:t`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${l.next?`Next milestone: ${l.next.label}, in ${me(l.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function ho({g:e}){let a=(e.ticks||[]).includes(Y()),o=Te(e);return t`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${e.color}`}><${he} g=${e} /></span>
    <span class="cc-main"><b>${e.name}</b>
      <span>${o.value>0?`${o.value} ${o.unit} streak`:dt(e)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${e.color}" aria-pressed=${a} aria-label=${`Mark ${e.name} done today`}
      onClick=${s=>{s.stopPropagation(),Ne(e.id)}}>${f.check()}</button>
  </div>`}var Mt=(e,a=Date.now())=>e.quits.reduce((o,s)=>o+ee(s,O(s,a)),0);function mo({s:e}){let a=z(6e4),o=Mt(e,a),s=[...e.wishlist].sort((r,d)=>r.price-d.price);if(!s.length)return t`<div class="wish-line add"><span class="wish-ic">${f.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(r=>r.price<=o),i=s.find(r=>r.price>o);return t`<div class="wish-line">
    ${n.length>0&&t`<div class="wl-got">✓ That’s ${n[n.length-1].emoji} ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&t`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function Et(){I(e=>t`<${fo} close=${e} />`,{tall:!0})}function fo({close:e}){let a=B(),o=z(1e3),s=Mt(a,o),[n,i]=y("🎁"),[r,d]=y(""),[h,l]=y(""),$=[...a.wishlist].sort((u,g)=>u.price-g.price),v=new Set(a.wishlist.map(u=>u.name.toLowerCase())),c=u=>{D(10),P(g=>{g.wishlist.push({id:pe(),emoji:u.emoji||"🎁",name:u.name.trim().slice(0,40),price:+u.price})})},p=r.trim()&&parseFloat(h)>0;return t`
    <${T} title="What it could buy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${j(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${$.length===0&&t`<${it} icon=${f.gift()} color="#FFD60A" title="Nothing to save for yet" text="Pick something below, or add your own, and see how close your savings get you." />`}
      ${$.length>0&&t`<${E} header="Saving for">
        ${$.map(u=>{let g=Math.min(1,s/u.price);return t`<div class="row wish-row" key=${u.id}>
            <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
            <span class="row-main"><span class="row-title">${u.name}</span>
              <span class="row-sub">${g>=1?"✓ You could buy this now":`${j(u.price-s,0)} to go · ${Math.floor(g*100)}%`}</span>
              <span class="wl-bar"><i style="width:${g*100}%;${g>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${j(u.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${u.name}`} onClick=${()=>P(k=>{k.wishlist=k.wishlist.filter(m=>m.id!==u.id)})}>${f.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${n} onInput=${u=>i(u.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${r} onInput=${u=>d(u.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${u=>l(u.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!p} onClick=${()=>{c({emoji:n,name:r,price:parseFloat(h)}),d(""),l(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Ft.some(u=>!v.has(u.name.toLowerCase()))&&t`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Ft.filter(u=>!v.has(u.name.toLowerCase())).map(u=>t`<button class="row tap" key=${u.name} onClick=${()=>c(u)}>
          <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
          <span class="row-main"><span class="row-title">${u.name}</span></span>
          <span class="row-detail">${j(u.price,0)}</span>
          <span class="add-pill">${f.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var vo="renuvia-dayone",Sn=()=>J()?.user?.id||"local";async function Ss(){if(!(typeof indexedDB>"u"))try{let e=await new Promise((o,s)=>{let n=indexedDB.open(vo,1);n.onupgradeneeded=()=>{n.result.createObjectStore("full",{keyPath:"key"}),n.result.createObjectStore("thumbs",{keyPath:"key"})},n.onsuccess=()=>o(n.result),n.onerror=()=>s(n.error)}),a=IDBKeyRange.bound(`${Sn()}:`,`${Sn()}:￿`);await new Promise(o=>{let s=e.transaction(["full","thumbs"],"readwrite");s.objectStore("full").delete(a),s.objectStore("thumbs").delete(a),s.oncomplete=o,s.onerror=o,s.onabort=o}),e.close()}catch{}}var go=de(()=>import("./c-RA4MRMAC.js"),"openAdmin"),bo=de(()=>import("./c-D64N7GR7.js"),"openPrivacy"),yo=de(()=>import("./c-GV27S5YI.js"),"openCredits"),q={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function wo(){let[e,a]=y(_a());G(()=>Ha(a),[]),z(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],n={syncing:f.refresh,synced:f.cloud,offline:f.wifiOff,error:f.alert,idle:f.cloud}[e.state]();return t`<${L} icon=${n} tint=${e.state==="error"?q.danger:q.settings} title="Account sync" sub=${s} onClick=${()=>{D(),ae()}} />`}function An(){let[e,a]=y(B());return G(()=>$e(o=>a(o)),[]),e}var ko=(e,a)=>`${e} ${a}${e===1?"":"s"}`;function So({s:e}){let a=z(6e4),o=e.quits.filter(r=>V(r).getTime()<=a),s=o.length?Math.max(...o.map(r=>Math.floor(O(r,a)/864e5))):0,n=Mt(e,a),i=Hs(e);return t`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${j(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function Co({s:e}){let a=Array.from({length:7},(d,h)=>{let l=ie(new Date,h-6);return{d:l,mood:e.checkins[Y(l)]?.mood||0}}),o=a.map(d=>d.mood).filter(Boolean),s=o.length?ve[Math.round(o.reduce((d,h)=>d+h,0)/o.length)-1]:null,n=e.cravings.filter(d=>d.beaten&&d.t>Date.now()-7*864e5).length,i=[n&&`${n} ${n===1?"craving":"cravings"} beaten`,s&&`mood ${s.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind",r=i.charAt(0).toUpperCase()+i.slice(1);return t`<button class="card ai-card prog-card tap" onClick=${wt} aria-label="Progress">
    <div class="pc-top"><span class="row-ic ai-ic pc-ic">${f.pulse()}</span><span class="pc-t"><b>Progress</b><small>Your last 7 days</small></span><span class="row-chev">${f.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${a.map(({d,mood:h},l)=>t`<div key=${l} class="pc-day ${l===6?"today":""}">
      <small>${d.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${h?"has":""} style=${h?`--c:${Ns[h-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function Lr({s:e}){let[a,o]=y(0),s=async()=>{await Promise.all([Promise.resolve(ae()).catch(()=>{}),Zs().catch(()=>{}),Oe(),le()]),o(k=>k+1)},n=e.profile,i=J()?.user||{},r=Me(n),d=at(r,n.heightCm),h=Lt(d),l=e.quits.filter(k=>oe(k)),$=Ba(),v=z(6e4),c=Ge(),p=Ve(),u=[...new Set(p.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&v-k.at<7*864e5).map(k=>k.who.firstName))],g=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${xo}>${f.gear()}</button>`;return t`<${je} title="Profile" titleRight=${g} onRefresh=${s}>
    <${Ia} key=${a} s=${e} />
    ${e.quits.length>0&&t`<${So} s=${e} />`}
    <section class="group"><${Oa} s=${e} waterers=${u} /></section>
    <section class="group"><${Co} s=${e} /></section>
    <section class="group"><${Na} earned=${qa(e,v)} mine s=${e} /></section>
    <section class="group">
      <button class="card ai-card find-card tap" onClick=${()=>xa("discover")}>
        <span class="row-ic find-ic ai-ic">${f.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${e.quits.map(k=>{let m=V(k).getTime(),w=Math.floor((v-m)/864e5);return t`<${L} key=${k.id} icon=${t`<${fe} q=${k} />`} tint=${k.color} title=${k.label}
          detail=${m>v?"Quit day soon":ko(w,"day")} chevron onClick=${()=>Xe(k.id)} />`})}
      ${e.quits.length<De.length&&t`<${L} icon=${f.plus()} tint=${q.tools} title="Add something to quit" chevron onClick=${Je} />`}
    <//>

    <${E} header="Staying quit">
      <${L} icon=${f.heart()} tint=${q.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${_e} />
      <${L} icon=${f.mail()} tint=${q.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${ga} />
      <${L} icon=${f.calendar()} tint=${q.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(k=>!k.outcome&&k.date>=Y()).length||"Add"} chevron onClick=${ht} />
      ${e.quits.some(k=>k.monthly>0)&&t`<${L} icon=${f.gift()} tint=${q.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${Et} />`}
    <//>

    <${E} header="Health">
      ${l.length>0&&t`<${L} icon=${f.pulse()} tint=${q.health} title="Recovery timeline" chevron onClick=${()=>Ze(l[0].id)} />`}
      <${L} icon=${f.person()} tint=${q.health} title="Body" chevron onClick=${Do}
        detail=${t`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${d&&t`<span class="pill sm ${h.tone}">BMI ${d.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${L} icon=${f.users()} tint=${q.social} title="Buddies" detail=${$.loaded?$.incoming.length?`${$.incoming.length} new`:$.buddies.length||"Add":""} chevron onClick=${Ra} />    <//>


    <${E} header="Settings">
      <${L} icon=${f.bell()} tint=${q.settings} title="Notifications" detail=${Vt()?c.enabled?"On":"Off":"Not set up"} chevron onClick=${Mo} />
      <${L} icon=${f.shield()} tint=${q.settings} title="Your data & privacy" chevron onClick=${Fo} />
      <${L} icon=${f.compass()} tint=${q.settings} title="Show the tour again" chevron onClick=${$n} />
      ${i.isAdmin&&t`<${L} icon=${f.sliders()} tint=${q.settings} title="Admin" chevron onClick=${go} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${tt}</span>
      <${Ao} />
    </div>
  <//>`}var Cn=e=>/^\d+$/.test(e)?`v${Math.floor(e/100)}.${String(e%100).padStart(2,"0")}`:`Version ${e}`;function Ao(){let e=navigator.serviceWorker,[a,o]=y(!!e?.controller),[s,n]=y(""),[i,r]=y(!1);G(()=>{if(!e)return;let $=()=>{o(!!e.controller);try{e.controller?.postMessage("version")}catch{}},v=c=>{c.data?.swVersion&&n(String(c.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return e.addEventListener("message",v),e.addEventListener("controllerchange",$),$(),()=>{e.removeEventListener("message",v),e.removeEventListener("controllerchange",$)}},[]);let d="renuvia-v142".replace(/^(?:novum|renuvia)-v/,""),h=async()=>{if(!(i||!window.__novumCheckUpdate)){D(),r(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{r(!1)}}},l=a?s&&s!==d?`Offline copy ${Cn(s)}`:"Offline copy ready":"Offline copy not running";return t`<button class="tiny app-status" onClick=${h}>${Cn(d)} · ${l}<br />${i?"Checking…":"Tap to check for updates"}</button>`}function Do(){I(e=>t`<${Eo} close=${e} />`,{tall:!0})}function Eo({close:e}){let o=An().profile,s=Me(o),n=at(s,o.heightCm),i=Lt(n),r=Bt(o),d=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return t`
    <${T} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${L} icon=${f.ruler()} tint=${q.health} title="Age and height" detail=${`${r??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${Oo} />
        <${L} icon=${f.scale()} tint=${q.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${gs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&t`<b style="left:${d}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Mo(){I(e=>t`<${To} close=${e} />`,{tall:!0})}function To({close:e}){let a=An();return t`
    <${T} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${Qo} s=${a} header=${null} /></div>`}function Fo(){I(e=>t`<${qo} close=${e} />`,{tall:!0})}function qo({close:e}){let a=Ae(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),r="";try{let d=JSON.parse(i);r=d.exportedAt?` from ${U(new Date(d.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}se({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{Rs(i),F("Backup restored")}catch(d){F(d.message)}}})};return t`
    <${T} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${wo} />
        <${L} icon=${f.doc()} tint=${q.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${bo} />
        <${L} icon=${f.star()} tint=${q.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${yo} />
      <//>
      <${E} header="Backups">
        <${L} icon=${f.share()} tint=${q.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${No} />
        <${L} icon=${f.download()} tint=${q.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${L} icon=${f.undo()} tint=${q.danger} title="Start over" danger onClick=${()=>se({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{we(),Ss(),st(Bs()),F("Fresh start")}})} />
      <//>
    </div>`}async function No(){let e=J()?.user||{},a=Ls({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""}),o=`renuvia-backup-${Y()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Renuvia backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),F("Backup saved")}function Oo(){I(e=>t`<${Io} close=${e} />`)}function Io({close:e}){let a=B().profile,[o,s]=y(a.dob||""),[n,i]=y(a.heightCm?String(a.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(o)&&Is(o)<new Date,d=r&&+n>=100&&+n<=250,h=async()=>{if(o!==a.dob)try{await ot({dob:o})}catch(l){F(l.message);return}P(l=>{l.profile.dob=o,l.profile.heightCm=Math.round(+n)}),D(12),e()};return t`
    <${T} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!d} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${Bt({dob:o})} years old`:""}>
        <${W} label="Date of birth"><input type="date" max=${Y()} value=${o} onInput=${l=>s(l.target.value)} /><//>
        <${W} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${l=>i(l.target.value)} /><//>
      <//>
    </div>`}function xo(){I(e=>t`<${Bo} close=${e} />`,{tall:!0})}function Bo({close:e}){let a=J()?.user||{},[o,s]=y({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=y(null),[r,d]=y(!1),h=Object.keys(o).some(c=>o[c].trim()!==(a[c]||"")),l=c=>p=>s({...o,[c]:p.target.value}),$=async()=>{d(!0),i(null);let c=Object.fromEntries(Object.keys(o).filter(p=>o[p].trim()!==(a[p]||"")).map(p=>[p,o[p].trim()]));try{await ot(c),D(15),F("Account updated"),i(null)}catch(p){i({err:p.message})}d(!1)},v=()=>se({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Lo()}});return t`
    <${T} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!h||r} onClick=${$}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?t`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?U(new Date(a.createdAt)):"–"}`}>
        <${W} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${c=>s({...o,firstName:_t(c.target.value)})} /><//>
        <${W} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${c=>s({...o,lastName:_t(c.target.value)})} /><//>
        <${W} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${l("username")} /><//>
        <${L} title="Email" detail=${a.email} chevron onClick=${Ro} />
      <//>
      <${E}>
        <${L} icon=${f.key()} tint=${q.settings} title="Change password" chevron onClick=${Wo} />
        <${L} icon=${f.phone()} tint=${q.settings} title="Logged-in devices" chevron onClick=${Ko} />
        <${L} icon=${f.logout()} tint=${q.settings} title="Log out" chevron onClick=${v} />
      <//>
      <${E} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${L} icon=${f.trash()} tint=${q.danger} title="Delete account" danger onClick=${jo} />
      <//>
    </div>`}async function Lo(){let e=J()?.user?.id;try{await za()}catch{}try{await ut()}catch{}Jt(),bt(),await Xs(),Ot({wipe:!0}),e&&ls(e)}function Ro(){I(e=>t`<${Po} close=${e} />`)}function Po({close:e}){let[a,o]=y(""),[s,n]=y("email"),[i,r]=y(""),[d,h]=y(0),[l,$]=y(""),[v,c]=y(!1),p=a.trim().toLowerCase(),u=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)&&p!==(J()?.user?.email||"").toLowerCase(),g=async w=>{await ot({email:p,emailToken:w}),D(20),F("Email updated"),e()},k=async()=>{c(!0),$("");try{(await Vs(p,J()?.user?.firstName)).skipped?await g():(h(Date.now()),n("code"))}catch(w){$(w.message)}c(!1)},m=async(w=i)=>{if(!(v||w.length!==6)){c(!0),$("");try{let b=await Js(p,w);await g(b.emailToken)}catch(b){$(b.message),r(""),c(!1)}}};return t`
    <${T} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?t`
        <${E} footer=${l?t`<span class="err">${l}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${W} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${w=>{$(""),o(w.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!u||v} onClick=${k}>${v?"Sending…":"Send Code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${p}</b>.</p>
        <${Xt} value=${i} onChange=${w=>{$(""),r(w)}} onComplete=${m} />
        ${l&&t`<p class="wiz-err">${l}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||v} onClick=${()=>m()}>${v?"Confirming…":"Confirm"}</button>
        <${Zt} sentAt=${d} onResend=${k} />`}
    </div>`}function Wo(){I(e=>t`<${Yo} close=${e} />`)}function Yo({close:e}){let[a,o]=y(""),[s,n]=y(""),[i,r]=y(""),[d,h]=y(!1),l=a&&s.length>=8,$=async()=>{h(!0),r("");try{await ea(a,s),D(15),F("Password changed"),e()}catch(v){r(v.message)}h(!1)};return t`
    <${T} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!l||d} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?t`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${W} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${v=>o(v.target.value)} /><//>
        <${W} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${v=>n(v.target.value)} /><//>
      <//>
    </div>`}function jo(){I(e=>t`<${Go} close=${e} />`)}function Go({close:e}){let[a,o]=y(""),[s,n]=y(!1),[i,r]=y(""),[d,h]=y(!1),[l,$]=y(null),[v,c]=y(""),[p,u]=y(0),g=Ae();G(()=>{l&&setTimeout(()=>g.current?.focus({preventScroll:!0}),350)},[l]);let k=async()=>{let b=J()?.user?.id;Jt(),bt(),we(),Us(null),Ot({wipe:!0}),b&&(ls(b),sa(b,null));try{localStorage.removeItem(`novum.push:${b}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},m=async(b=v)=>{if(!d){h(!0),r("");try{try{await ut()}catch{}await ta(a,b),await Ss(),D(20),await k()}catch(C){h(!1),c(""),r(C.message),C.data?.needsCode&&$(l||{emailHint:"your email"})}}},w=async()=>{if(!(d||!a)){h(!0),r("");try{let b=await Wt(a);if(b.skipped)return h(!1),m("");$({emailHint:b.emailHint}),u(Date.now()),c("")}catch(b){r(b.message)}h(!1)}};return t`
    <${T} title="Delete account" left=${t`<button class="link" onClick=${l?()=>{$(null),r(""),c("")}:e}>${l?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${l?t`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${l.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Da} email=${l.emailHint} />
          <${Xt} inputRef=${g} value=${v} onChange=${b=>{r(""),c(b)}} />
          <${Zt} sentAt=${p} onResend=${async()=>{try{await Wt(a),u(Date.now()),c(""),F("New code sent")}catch(b){r(b.message)}}} />
          ${i&&t`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${v.length!==6||d} onClick=${()=>m()}>${d?"Deleting…":"Delete My Account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?t`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${W} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${b=>{r(""),o(b.target.value)}} onKeyDown=${b=>b.key==="Enter"&&w()} />
            <${Aa} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||d} onClick=${w}>${d?"Checking…":"Continue"}</button>`}
    </div>`}function gs(){I(e=>t`<${_o} close=${e} />`,{tall:!0})}function _o({close:e}){let a=B(),[o,s]=y(""),[n,i]=y(Y()),r=[...a.profile.weights].sort((h,l)=>l.date.localeCompare(h.date)),d=()=>{let h=parseFloat(o);h>20&&h<400&&(D(12),P(l=>{l.profile.weights=l.profile.weights.filter($=>$.date!==n),l.profile.weights.push({date:n,kg:h})}),s(""),F("Weight logged"))};return t`
    <${T} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${W} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${Me(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${h=>s(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&d()} /><//>
        <${W} label="Date"><input type="date" value=${n} max=${Y()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${d}>Log Weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>t`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${U(h.date)}</span></span>
          <span class="row-detail">BMI ${at(h.kg,a.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(l=>{l.profile.weights=l.profile.weights.filter($=>$.date!==h.date)})}>${f.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Ho=e=>{let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function Ko(){I(e=>t`<${zo} close=${e} />`,{tall:!0})}function zo({close:e}){let[a,o]=y(null),[s,n]=y(""),i=async()=>{n("");try{o(await aa())}catch(l){n(l.message)}};G(()=>{i()},[]);let r=async l=>{D();try{await na(l.id),F(`Logged out of ${l.device}`),i()}catch($){F($.message)}},d=()=>se({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await oa(),F("Other devices logged out"),i()}catch(l){F(l.message)}}}),h=a?a.sessions.filter(l=>!l.current).length:0;return t`
    <${T} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&t`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&t`<${rt} rows=${2} avatar />`}
      ${a&&t`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(l=>t`<div class="row" key=${l.id}>
          <span class="row-ic tinted" style="--c:${l.current?q.health:q.settings}">${/iPhone|Android|iPad/.test(l.device)?f.phone():f.laptop()}</span>
          <span class="row-main"><span class="row-title">${l.device}</span>
            <span class="row-sub">${l.current?"This device":`Last active ${Ho(l.lastSeen)}`} · since ${U(new Date(l.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!l.current&&t`<button class="link sm danger" onClick=${()=>r(l)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&t`<button class="btn btn-plain danger block" onClick=${d}>Log Out All Other Devices</button>`}`}
    </div>`}function Qo({s:e,header:a="Notifications"}){let o=e.notifyPrefs,[s,n]=y(Ge()),[i,r]=y(!1),[d,h]=y(""),l=u=>P(g=>{g.notifyPrefs={...g.notifyPrefs,...u}}),$=Vt(),[,v]=y(0);G(()=>{let u=()=>{document.visibilityState==="visible"&&(n(Ge()),v(g=>g+1))};return document.addEventListener("visibilitychange",u),()=>document.removeEventListener("visibilitychange",u)},[]);let c=async u=>{if(!i){h(""),r(!0);try{u?(await Ca(),F("Notifications on 🔔")):(await ut(),F("Notifications off"))}catch(g){h(g.message)}n(Ge()),r(!1)}},p;return $?wa()&&!ya()?p="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":ba()?ka()==="denied"&&!s.enabled?p=Sa("denied"):p="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":p="This browser doesn’t support push notifications.":p="Notifications aren’t set up on the server yet.",t`<${E} header=${a} footer=${d?t`<span class="err">${d}</span>`:p}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&t`<span class="row-sub">Working…</span>`}</span>
      ${$?t`<${re} on=${s.enabled} label="Notifications" onChange=${c} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${Ma()&&t`<${L} icon=${f.phone()} tint=${q.tools} title=${Ea().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ta} />`}
    ${s.enabled&&$&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${re} on=${o.milestones} label="Milestones" onChange=${u=>l({milestones:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&t`<input type="time" class="time-in" value=${o.checkinAt} onChange=${u=>u.target.value&&l({checkinAt:u.target.value})} />`}
        <${re} on=${o.checkin} label="Check-in reminder" onChange=${u=>l({checkin:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&t`<input type="time" class="time-in" value=${o.habitsAt} onChange=${u=>u.target.value&&l({habitsAt:u.target.value})} />`}
        <${re} on=${o.habits} label="Habit nudges" onChange=${u=>l({habits:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&t`<input type="time" class="time-in" value=${o.recapAt} onChange=${u=>u.target.value&&l({recapAt:u.target.value})} />`}
        <${re} on=${o.recap} label="Weekly recap" onChange=${u=>l({recap:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${re} on=${o.buddies} label="Buddy notifications" onChange=${u=>l({buddies:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${re} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${u=>l({nudges:u})} />
      </div>`}
  <//>`}export{Vo as a,bt as b,wt as c,fi as d,vi as e,Ve as f,gi as g,pn as h,ki as i,Lr as j,qi as k,bs as l,ur as m};
